import { test, expect } from "@playwright/test";

test("check-in, adaptive plan, task, timer and privacy", async ({
  page,
}, info) => {
  const button = (name) => page.getByRole("button", { name, exact: true });
  const click = (name) => button(name).click();
  await page.goto("/");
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
  await click("Clear all data");
  await click("Yes, clear all data");
  await page.reload();
  await expect(button("Good")).toBeVisible();
  await expect(page.getByRole("checkbox")).toHaveCount(0);
});

test("custom session finishes and Pip remembers it", async ({ page }) => {
  await page.clock.install();
  await page.goto("/");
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
