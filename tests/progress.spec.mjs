import { test, expect } from "@playwright/test";
test("calendar views, task estimate, insights and permanent achievements", async ({
  page,
}, info) => {
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.clock.install({ time: new Date(2026, 8, 10, 10, 0) });
  await page.goto("/");
  await click("Continue as guest");
  await click("Continue");
  await click("Okay");
  await click("Hi, Pip!");
  await click("Planner");
  await click("Month");
  await expect(page.locator(".month-grid button")).toHaveCount(35);
  await click("Next month");
  await expect(page.getByText("October 2026")).toBeVisible();
  await click("Previous month");
  await click("Week");
  await expect(page.locator(".weekdays button")).toHaveCount(7);
  await click("Focus");
  await page
    .getByLabel("What are you working on?")
    .selectOption({ label: "Read a chapter" });
  const timer = page.getByRole("timer");
  await expect(timer).toHaveText("15:00");
  await click("Increase by one minute");
  await expect(timer).toHaveText("16:00");
  await click("Decrease by one minute");
  await expect(timer).toHaveText("15:00");
  await click("Start focus");
  await page.clock.fastForward(901000);
  await click("Done");
  await click("Progress");
  await expect(page.getByText("3.0 / 5")).toBeVisible();
  await expect(page.getByText("15 min", { exact: true })).toBeVisible();
  await click("Month");
  await click("Year");
  await click("All time");
  await click("Week");
  await page.screenshot({
    path: ".playwright/insights-" + info.project.name + ".png",
    fullPage: true,
  });
  await click("Achievements");
  await expect(page.getByRole("progressbar")).toHaveCount(20);
  await expect(
    page.getByRole("progressbar", { name: "Getting Started" }),
  ).toHaveAttribute("value", "15");
  await expect(
    page.getByRole("progressbar", { name: "Finding Focus" }),
  ).toHaveAttribute("value", "1");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize().width);
});
