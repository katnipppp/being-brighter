import { test } from "node:test";
import assert from "node:assert/strict";
import {
  average,
  bounds,
  monthGrid,
  moveMonth,
  recordAwards,
  goals,
} from "../src/progress.ts";
import { initial } from "../src/model.ts";
test("rolling ranges and months handle leap years and weekday offsets", () => {
  assert.deepEqual(bounds("2026-01-02", "Week", 1, ""), {
    start: "2025-12-20",
    end: "2025-12-26",
  });
  assert.deepEqual(bounds("2026-01-02", "Month", 0, ""), {
    start: "2025-12-04",
    end: "2026-01-02",
  });
  assert.deepEqual(bounds("2024-02-29", "Year", 0, ""), {
    start: "2023-03-01",
    end: "2024-02-29",
  });
  assert.equal(moveMonth("2024-01-31", 1), "2024-02-29");
  assert.equal(monthGrid("2024-02-14")[0], "2024-01-29");
  assert.equal(monthGrid("2026-03-01").length, 42);
});
test("unrated days are not zeroes", () => {
  const days = [
    { entry: { mood: 4, energy: 0 } },
    {},
    { entry: { mood: 2, energy: 5 } },
  ];
  assert.deepEqual(average(days, "mood"), { value: 3, count: 2 });
  assert.deepEqual(average(days, "energy"), { value: 5, count: 1 });
  assert.equal(average([], "energy").value, null);
});
test("earned goals stay earned after edits", () => {
  const today = "2026-02-01",
    d = initial(today);
  d.days[today].tasks[1].done = true;
  const earned = recordAwards(d, today);
  assert.equal(earned.unlocked["Making Space"], today);
  earned.days[today].tasks = [];
  assert.equal(
    recordAwards(earned, "2026-02-03").unlocked["Small Steps"],
    today,
  );
  assert.equal(Object.values(goals(d, today)).flat().length, 20);
});
