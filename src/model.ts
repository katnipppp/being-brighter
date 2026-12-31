import { starter, reward, type Pen } from "./pets.ts";
export type Task = {
  id: string;
  title: string;
  minutes: number;
  done: boolean;
  priority: boolean;
  selfCare?: boolean;
};
export type Entry = { mood: number; energy: number; note: string };
export type Day = {
  tasks: Task[];
  entry?: Entry;
  minutes?: number;
  focused?: number;
  sessions?: number;
  focusLog?: { minutes: number; buddy: string; coins: number; hour: number }[];
  priorities?: string[];
};
export type Timer = {
  buddy?: string;
  duration: number;
  left: number;
  end: number | null;
  task: string;
};
export type Data = {
  theme?:string;
  reducedMotion?:boolean;
  presentPrompt?:boolean;
  goals?: string[];
  name: string;
  days: Record<string, Day>;
  timer?: Timer;
  pen: Pen;
  unlocked?: Record<string, string>;
};

export function key(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function shift(day: string, n: number) {
  const date = new Date(day + "T12:00:00");
  date.setDate(date.getDate() + n);
  return key(date);
}
export function initial(today: string): Data {
  const tasks = [
    "Review class notes",
    "Take a short walk",
    "Read a chapter",
  ].map((title, i) => ({
    title,
    id: "first-" + i,
    minutes: [25, 10, 15][i],
    priority: i === 0,
    done: false,
    selfCare: i === 1,
  }));
  return {
    name: "Linda",
    days: { [today]: { tasks } },
    pen: starter(today, {}, false),
  };
}
export function suggestion(entry?: Entry) {
  const energy = entry?.energy || entry?.mood || 3;
  if (energy <= 2)
    return {
      minutes: 10,
      count: 1,
      label: "Gentle",
      message: "One small step is enough today.",
    };
  if (energy >= 4)
    return {
      minutes: 45,
      count: 3,
      label: "Energized",
      message: "Ready to tackle something together?",
    };
  return {
    minutes: 25,
    count: 2,
    label: "Steady",
    message: "Let’s take it one step at a time.",
  };
}
export function ordered(tasks: Task[]) {
  return [...tasks].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) ||
      Number(b.priority) - Number(a.priority),
  );
}
export function remaining(timer: Timer, now: number) {
  return timer.end === null
    ? timer.left
    : Math.max(0, Math.ceil((timer.end - now) / 1000));
}
export function finish(data: Data, now: number): Data {
  const timer = data.timer;
  if (!timer?.end || timer.end > now) return data;
  const date = key(new Date(timer.end));
  const day = data.days[date] ?? { tasks: [] };
  const pen = reward(
    data.pen ?? starter(date, data.days, true),
    timer.buddy ?? "Pip",
    timer.duration,
  );
  return {
    ...data,
    timer: undefined,
    pen,
    days: {
      ...data.days,
      [date]: {
        ...day,
        focused: (day.focused || 0) + timer.duration,
        sessions: (day.sessions || 0) + 1,
        focusLog: [
          ...(day.focusLog ?? []),
          {
            minutes: timer.duration,
            buddy: pen.last!.name,
            coins: pen.last!.coins,
            hour: new Date(timer.end).getHours(),
          },
        ],
      },
    },
  };
}
