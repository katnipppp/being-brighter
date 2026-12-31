import { test, expect } from "@playwright/test";
import { randomUUID } from "node:crypto";

test("separate account, one-tap daily check-in and returning sign-in", async ({
  page,
}, info) => {
  const button = (name) => page.getByRole("button", { name, exact: true });
  const click = (name) => button(name).click();
  const email = randomUUID() + "@example.invalid";
  const password = randomUUID();
  await page.goto("/");
  await button("Create account").waitFor();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().map((a) => a.finished));
  });
  await page.screenshot({
    path: ".playwright/welcome-" + info.project.name + ".png",
    fullPage: true,
  });
  await click("Create account");
  await expect(page.getByText("How was your day?")).toHaveCount(0);
  await page.getByLabel("First name").fill("Mira");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await click("Create account");
  await click("Study with more focus");
  await click("Understand my moods");
  await click("Continue");
  await expect(button("Hi, Pip!")).toHaveCount(0);
  await expect(page.getByText("How was your day?")).toBeVisible({
    timeout: 10000,
  });
  await expect(page.getByRole("navigation")).toHaveCount(0);
  await click("Low");
  await click("Hi, Pip!");
  await expect(page.getByRole("timer")).toHaveText("10:00");
  await click("Add details");
  await click("Energy 5");
  await click("Save check-in");
  await expect(page.getByRole("timer")).toHaveText("45:00");
  await click("Profile and privacy");
  await expect(page.getByText("What would you like help with?")).toHaveCount(0);
  await click("My profile");
  await expect(button("Study with more focus")).toHaveCount(0);
  await click("Save profile");
  await click("Profile and privacy");
  await click("Achievements");
  await expect(page.getByRole("progressbar")).toHaveCount(20);
  await click("Profile and privacy");
  await click("My progress");
  await expect(button("Insights")).toHaveAttribute("aria-pressed", "true");
  await click("Profile and privacy");
  await click("Appearance");
  await click("Lavender");
  await page.reload();
  await click("Profile and privacy");
  await click("Appearance");
  await expect(button("Lavender")).toHaveAttribute("aria-pressed", "true");
  await click("Back to menu");
  await click("Sign out");
  await click("Sign in");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await click("Sign in");
  await expect(page.getByRole("timer")).toHaveText("45:00");
  await expect(page.getByRole("heading", { name: /Mira/ })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("timer")).toHaveText("45:00");
  await click("Profile and privacy");
  await click("Sign out");
  await click("Continue as guest");
  await click("Continue");
  await expect(page.getByText("How was your day?")).toBeVisible();
});

test("check-in, adaptive plan, task, timer and privacy", async ({
  page,
}, info) => {
  const button = (name) => page.getByRole("button", { name, exact: true });
  const click = (name) => button(name).click();
  await page.goto("/");
  await click("Continue as guest");
  await click("Continue");
  await expect(
    page.getByRole("heading", { name: "How was your day?" }),
  ).toBeVisible();
  await click("Skip for now");
  await expect(button("Hi, Pip!")).toHaveCount(0);
  await button("Good").waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: ".playwright/" + info.project.name + ".png",
    fullPage: true,
  });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize().width);
  await click("Good");
  await click("Energy 1");
  await page.locator("textarea").fill("Test reflection");
  await click("Save check-in");
  await click("Hi, Pip!");
  await expect(page.getByRole("timer")).toHaveText("10:00");
  await page.getByRole("checkbox", { name: "Review class notes" }).click();
  await expect(
    page.getByText("You finished your priorities.", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("checkbox")).toHaveCount(1);
  await click("Show all 3 tasks");
  await click("Add task");
  await page.getByLabel("Task", { exact: true }).fill("My test task");
  await click("Add to plan");
  await page.getByRole("checkbox", { name: "My test task" }).click();
  await click("Start focus");
  await page.reload();
  await click("Pause");
  await click("Planner");
  await expect(page.getByText("Test reflection")).toBeVisible();
  await expect(
    page.getByRole("checkbox", { name: "My test task" }),
  ).toBeChecked();
  await click("Next week");
  await expect(page.getByText("My test task")).toHaveCount(0);
  await click("Today");
  await click("Edit My test task");
  await click("Delete task");
  await click("Buddies");
  await click("View timer");
  await click("Resume");
  await click("Reset timer");
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Reset timer" })
    .click();
  await click("Profile and privacy");
  await click("Privacy");
  await click("Clear all data");
  await click("Yes, clear all data");
  await page.reload();
  await expect(button("Good")).toBeVisible();
  await expect(page.getByRole("checkbox")).toHaveCount(0);
});

test("custom session finishes and Pip remembers it", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
  await page.getByRole("button", { name: "Continue as guest" }).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await page.getByRole("button", { name: "Skip for now" }).click();
  await page.getByLabel("Set focus duration").click();
  await page.getByLabel("Custom minutes").fill("1");
  await page.getByText("Set duration", { exact: true }).click();
  await page.getByText("Start focus", { exact: true }).click();
  await page.clock.fastForward(62000);
  await expect(page.getByText("Session complete")).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Buddies" }).click();
  await expect(page.getByText(/1 minute.*together/)).toBeVisible();
});
