import test from "node:test";
import assert from "node:assert/strict";
import {
  suggestion,
  shift,
  initial,
  finish,
  remaining,
  ordered,
} from "../src/model.ts";
test("energy controls pace, mood provides a fallback", () => {
  assert.equal(suggestion({ energy: 1, mood: 5 }).count, 1);
  assert.equal(suggestion({ energy: 0, mood: 2 }).minutes, 10);
  assert.equal(suggestion({ energy: 5, mood: 3 }).minutes, 45);
  assert.equal(suggestion().minutes, 25);
});
test("local day rollover and sorting without mutations", () => {
  assert.equal(shift("2026-12-31", 1), "2027-01-01");
  const tasks = initial("day").days.day.tasks;
  tasks[0].done = true;
  assert.equal(ordered(tasks)[2], tasks[0]);
});
test("timer credits exactly once to original finish date after reload", () => {
  const end = new Date(2026, 11, 31, 23, 59).getTime();
  const data = {
    ...initial("2026-12-31"),
    timer: { duration: 10, end, left: 600, task: "" },
  };
  assert.equal(remaining(data.timer, end - 1500), 2);
  assert.equal(remaining({ ...data.timer, end: null }, end + 1), 600);
  const done = finish(data, end + 120000);
  assert.equal(done.days["2026-12-31"].focused, 10);
  assert.equal(finish(done, end + 200000), done);
});
