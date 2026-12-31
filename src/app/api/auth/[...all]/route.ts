import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";
import { toNextJsHandler } from "better-auth/next-js";
import { DatabaseSync } from "node:sqlite";
import { randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

// Keep local credentials and sessions outside the source tree and OneDrive.
async function initialize() {
  const production = process.env.NODE_ENV === "production";
  const directory =
    process.env.BRIGHTER_AUTH_DIR ||
    join(process.env.LOCALAPPDATA || homedir(), ".being-brighter");
  if (
    production &&
    (!process.env.BETTER_AUTH_SECRET ||
      !process.env.BETTER_AUTH_URL ||
      !process.env.BRIGHTER_AUTH_DIR)
  ) {
    throw new Error(
      "Set BETTER_AUTH_SECRET, BETTER_AUTH_URL and BRIGHTER_AUTH_DIR on the server.",
    );
  }
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const file = join(directory, "secret");
  if (!process.env.BETTER_AUTH_SECRET && !existsSync(file)) {
    writeFileSync(file, randomBytes(48).toString("hex"), {
      flag: "wx",
      mode: 0o600,
    });
  }
  const auth = betterAuth({
    appName: "Being Brighter",
    baseURL: process.env.BETTER_AUTH_URL || "http://127.0.0.1:3000",
    trustedOrigins: production ? [] : ["http://localhost:3000"],
    secret: process.env.BETTER_AUTH_SECRET || readFileSync(file, "utf8"),
    database: new DatabaseSync(join(directory, "accounts.sqlite")),
    emailAndPassword: { enabled: true, minPasswordLength: 10 },
  });
  const migrations = await getMigrations(auth.options);
  await migrations.runMigrations();
  return auth;
}
let ready: ReturnType<typeof initialize> | undefined;
export const { GET, POST } = toNextJsHandler(async (request) => {
  ready ??= initialize().catch((error) => {
    ready = undefined;
    throw error;
  });
  return (await ready).handler(request);
});
