import { test, expect } from "@playwright/test";
import { starter, reward, purchase, catalog } from "../src/pets.ts";
test("earn coins, welcome Moss, equip a scene and reload", async ({
  page,
}, info) => {
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.clock.install({ time: new Date(2026, 8, 10, 10, 0) });
  await page.goto("/");
  await click("Continue as guest");
  await click("Continue");
  await click("Skip for now");
  await click("Set focus duration");
  await page.getByLabel("Custom minutes").fill("120");
  await click("Set duration");
  await click("Start focus");
  await page.clock.fastForward(7201000);
  await expect(page.getByText("300 coins")).toBeVisible();
  await click("Done");
  await click("Buddies");
  await page.screenshot({
    path: ".playwright/pen-" + info.project.name + ".png",
    fullPage: true,
  });
  await click("Shop");
  await page.getByRole("button", { name: /Moss Turtle/ }).click();
  await click("Buy for 120 coins");
  await click("Choose Moss");
  await page.locator(".pet-switch").getByText("Customize").click();
  await page.getByText("180 coins", { exact: true }).last().click();
  await click("Buy for 180 coins");
  await page.reload();
  await click("Buddies");
  await expect(page.getByText("0 coins", { exact: true })).toBeVisible();
  await expect(page.getByText("Flower Garden")).toBeVisible();
  await click("Focus with Moss");
  await expect(page.getByLabel("Study buddy")).toHaveValue("Moss");
});
test("full pen layout", async ({ page }, info) => {
  let p = reward(starter("2026-01-01", {}, true), "Pip", 5000);
  for (const [name] of catalog) p = purchase(p, name, "2026-01-01");
  for (const name of [
    "Night Sky",
    "Cozy cottage",
    "Orchard",
    "Lily pond",
    "Reading bench",
  ])
    p = purchase(p, name, "2026-01-01");
  await page.addInitScript((pen) => {
    sessionStorage.setItem("brighter-guest", "yes");
    localStorage.setItem(
      "being-brighter-v1",
      JSON.stringify({ days: {}, name: "Test", pen }),
    );
  }, p);
  await page.goto("/");
  await page.getByText("Skip for now").click();
  await page.getByRole("button", { name: "Buddies" }).click();
  await expect(page.locator(".resident")).toHaveCount(12);
  await page.screenshot({
    path: ".playwright/full-" + info.project.name + ".png",
    fullPage: true,
  });
  await page.getByLabel("Visit Pip").click();
  await page.getByLabel("Accessory").selectOption("Bow");
});
