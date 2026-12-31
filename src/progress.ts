import { type Data, type Day, key, shift } from "./model.ts";
import { friendship } from "./pets.ts";

export function moveMonth(date: string, delta: number) {
  const d = new Date(date + "T12:00:00"),
    original = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + delta);
  const last = new Date(d);
  last.setMonth(d.getMonth() + 1, 0);
  d.setDate(Math.min(original, last.getDate()));
  return key(d);
}
export function monthGrid(date: string) {
  const first = date.slice(0, 8) + "01",
    offset = (new Date(first + "T12:00:00").getDay() + 6) % 7;
  const count = Number(shift(moveMonth(first, 1), -1).slice(-2));
  return Array.from({ length: Math.ceil((offset + count) / 7) * 7 }, (_, i) =>
    shift(first, i - offset),
  );
}
export const periods = ["Week", "Month", "Year", "All time"] as const;
export type Period = (typeof periods)[number];
export function bounds(
  today: string,
  period: Period,
  back: number,
  first: string,
) {
  if (period === "All time") return { start: first, end: today };
  if (period === "Year")
    return {
      start: shift(moveMonth(today, -12 * (back + 1)), 1),
      end: moveMonth(today, -12 * back),
    };
  const size = period === "Week" ? 7 : 30;
  return {
    start: shift(today, 1 - size * (back + 1)),
    end: shift(today, -size * back),
  };
}
export function average(days: Day[], field: "mood" | "energy") {
  const values = days.map((d) => d.entry?.[field] || 0).filter(Boolean);
  return {
    value: values.length
      ? values.reduce((a, b) => a + b, 0) / values.length
      : null,
    count: values.length,
  };
}
export function summarize(days: Day[]) {
  const logs = days.flatMap((d) => d.focusLog ?? []);
  const minutes = days.reduce((s, d) => s + (d.focused || 0), 0);
  const sessions = days.reduce((s, d) => s + (d.sessions || 0), 0);
  const tasks = days.flatMap((d) => d.tasks);
  return {
    logs,
    minutes,
    sessions,
    tasks,
    done: tasks.filter((t) => t.done).length,
    checks: days.filter((d) => d.entry).length,
  };
}

type Goal = [string, string, number, number];
export function goals(data: Data, today: string): Record<string, Goal[]> {
  const dates = Object.keys(data.days)
    .filter((d) => d <= today)
    .sort();
  const days = dates.map((d) => data.days[d]);
  const { checks, done, minutes, sessions, logs, tasks } = summarize(days);
  const checked = dates.filter((d) => data.days[d].entry);
  const friends = Object.values(data.pen.friends);
  const highest = Math.max(...friends.map((f) => friendship(f.minutes).level));
  const returned = checked.some(
    (d, i) => i > 0 && shift(checked[i - 1], 7) <= d,
  );
  const plans = days.filter(
    (d) =>
      d.priorities?.length &&
      d.priorities.every((id) => d.tasks.some((t) => t.id === id && t.done)),
  ).length;
  return {
    "Getting started": [
      ["First Light", "Check in for the first time", checks, 1],
      ["Small Steps", "Complete a task", done, 1],
      ["Finding Focus", "Finish a focus session", sessions, 1],
      ["A New Friend", "Welcome a buddy after Pip", friends.length - 1, 1],
    ],
    "Self-awareness": [
      ["Checking In", "Check in on 7 days", checks, 7],
      ["Getting to Know Me", "Check in on 30 days", checks, 30],
      [
        "A Moment to Reflect",
        "Write reflections on 10 days",
        days.filter((d) => d.entry?.note.trim()).length,
        10,
      ],
      [
        "A Year of Growth",
        "Check in across 12 different months",
        new Set(checked.map((d) => d.slice(0, 7))).size,
        12,
      ],
    ],
    Productivity: [
      ["Getting Started", "Focus for 1 hour", minutes, 60],
      ["In the Zone", "Focus for 10 hours", minutes, 600],
      ["Dedicated", "Focus for 50 hours", minutes, 3000],
      ["Century Club", "Focus for 100 hours", minutes, 6000],
    ],
    Friendship: [
      ["Growing Closer", "Reach friendship level 3", highest, 3],
      ["Best Friends", "Reach friendship level 20", highest, 20],
      ["A Full House", "Collect 6 buddies", friends.length, 6],
      ["Everyone’s Here", "Collect all 12 buddies", friends.length, 12],
    ],
    "Balance and resilience": [
      [
        "Welcome Back",
        "Check in after a gap of at least 7 days",
        Number(returned),
        1,
      ],
      [
        "Every Bit Counts",
        "Finish 5 sessions of 10 minutes or less",
        logs.filter((l) => l.minutes <= 10).length,
        5,
      ],
      [
        "Making Space",
        "Complete a task marked as self-care",
        tasks.filter((t) => t.done && t.selfCare).length,
        1,
      ],
      [
        "At My Own Pace",
        "Finish all suggested priorities on 10 days",
        plans,
        10,
      ],
    ],
  };
}
export function recordAwards(data: Data, today: string) {
  const unlocked = { ...data.unlocked };
  let changed = false;
  for (const [name, , value, target] of Object.values(
    goals(data, today),
  ).flat()) {
    if (value >= target && !unlocked[name]) {
      unlocked[name] = today;
      changed = true;
    }
  }
  return changed ? { ...data, unlocked } : data;
}
