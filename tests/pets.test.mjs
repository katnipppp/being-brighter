import test from "node:test";
import assert from "node:assert/strict";
import { starter, friendship, reward, purchase, catalog } from "../src/pets.ts";
import { finish, initial } from "../src/model.ts";
test("legacy time carries forward and half coins survive spending", () => {
  const pen = starter(
    "2026-01-04",
    { "2026-01-01": { focused: 49, sessions: 2 } },
    true,
  );
  assert.equal(pen.balance, 122);
  assert.equal(pen.friends.Pip.sessions, 2);
  const p = purchase(pen, "Moss", "2026-01-04");
  assert.equal(p.balance, 2);
  assert.equal(purchase(p, "Moss", ""), p);
  assert.equal(purchase(p, "Honey", ""), p);
  const q = reward(p, "Moss", 1);
  assert.equal(q.balance, 5);
  assert.equal(q.friends.Moss.earned, 3);
  assert.equal(q.friends.Pip.minutes, 49);
});
test("completed sessions credit only the starting buddy and do not repeat", () => {
  const d = initial("2026-01-01");
  d.pen = purchase(reward(d.pen, "Pip", 60), "Moss", "2026-01-02");
  d.timer = { buddy: "Moss", duration: 10, end: 1 };
  const done = finish(d, 5000);
  assert.equal(done.pen.friends.Moss.minutes, 10);
  assert.equal(done.pen.balance, 55);
  assert.equal(finish(done, 6000), done);
});
test("levels, purchases and decoration ownership", () => {
  assert.equal(friendship(29).level, 1);
  assert.equal(friendship(30).level, 2);
  assert.equal(friendship(75).level, 3);
  assert.equal(friendship(99999).level, 20);
  let p = reward(starter("today", {}, false), "Pip", 5000);
  for (const [n] of catalog) p = purchase(p, n, "today");
  assert.equal(Object.keys(p.friends).length, 12);
  const q = purchase(p, "Night Sky", "today");
  assert.equal(q.scene, "Night Sky");
  assert.equal(purchase(q, "Night Sky", "today"), q);
  assert.deepEqual(purchase(q, "Orchard", "today").placed, ["Orchard"]);
});
