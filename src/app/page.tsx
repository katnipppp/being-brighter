"use client";

import { useState, useEffect, useRef } from "react";
import {
  House,
  CalendarDays,
  Timer,
  PawPrint,
  Heart,
  HeartPulse,
  Check,
  Plus,
  CircleCheckBig,
  SlidersHorizontal,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  X,
  Star,
  Trash2,
  ArrowUpRight,
  Leaf,
  Pencil,
  Sprout,
  BookOpen,
  Coffee,
  Clock3,
} from "lucide-react";
import { Face, Logo, Meadow, moods, Books, Pip } from "./art";
import {
  key,
  shift,
  suggestion,
  ordered,
  remaining,
  finish,
  initial,
  type Task,
  type Data,
  type Day,
  type Entry,
} from "../model";

import { AccountGate, Opening } from "./opening";
const tabs = [
  ["Home", House],
  ["Planner", CalendarDays],
  ["Focus", Timer],
  ["Buddies", PawPrint],
] as const;
type Tab = (typeof tabs)[number][0];
type Modal =
  "check" | "task" | "duration" | "profile" | "clear" | "complete" | "stop";
const blank = { mood: 0, energy: 0, note: "" };
const localDate = (day: string) => new Date(day + "T12:00:00");
const format = (
  day: string,
  options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric",
  },
) => localDate(day).toLocaleDateString("en-US", options);
const digits = (n: number) => String(n).padStart(2, "0");

function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog-body">
        <div className="row">
          <h2 id="modal-title">{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

function Faces({
  value,
  select,
}: {
  value: number;
  select: (m: number) => void;
}) {
  return (
    <div className="faces">
      {moods.map((m, i) => (
        <button
          key={m}
          aria-pressed={i + 1 === value}
          onClick={() => select(i + 1)}
        >
          <Face value={i + 1} />
          {m}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [support, setSupport] = useState(false);
  const help = () => setSupport(true);
  return (
    <>
      <AccountGate help={help}>
        {(user, exit) => (
          <Dashboard
            key={user?.id ?? "guest"}
            user={user}
            exit={exit}
            help={help}
          />
        )}
      </AccountGate>
      {support && (
        <Dialog title="Support" close={() => setSupport(false)}>
          <p>
            Being Brighter is a planning tool, not a crisis service. Nobody
            monitors your check-ins.
          </p>
          <p>
            If you’re in immediate danger, contact your local emergency
            services. If you’d like to talk to someone, you can find support by
            country.
          </p>
          <a
            className="primary"
            href="https://findahelpline.com/"
            target="_blank"
            rel="noreferrer"
          >
            Find a Helpline <ArrowUpRight size={17} />
          </a>
        </Dialog>
      )}
    </>
  );
}

function Dashboard({
  user,
  exit,
  help,
}: {
  user: { id: string; name: string; email: string } | null;
  exit: () => Promise<void>;
  help: () => void;
}) {
  const storage = "being-brighter-v1" + (user ? ":" + user.id : "");
  const [skipped, setSkipped] = useState("");
  const [exitError, setExitError] = useState(false);

  const [data, setData] = useState<Data>();
  const [error, setError] = useState(false);
  const [now, setNow] = useState(0);
  const [tab, setTab] = useState<Tab>("Home");
  const [selected, setSelected] = useState("");
  const [modal, setModal] = useState<Modal>();
  const [draft, setDraft] = useState<Entry>(blank);
  const [task, setTask] = useState<Task>();
  const [all, setAll] = useState(false);
  const [focusTask, setFocusTask] = useState("");
  const [name, setName] = useState("");
  const today = key(new Date(now));
  const date = tab === "Planner" && selected ? selected : today;
  const day: Day = data?.days[date] ?? { tasks: [] };
  const entry = day.entry;
  const plan = suggestion(entry);
  const timer = data?.timer;
  const duration = timer?.duration ?? day.minutes ?? plan.minutes;
  const left = timer ? remaining(timer, now) : duration * 60;
  const running = !!timer?.end;
  const close = () => setModal(undefined);

  useEffect(() => {
    const time = Date.now();
    const start = initial(key(new Date(time)));
    if (user) start.name = user.name;
    try {
      setSkipped(sessionStorage.getItem(storage + ":skip") ?? "");
    } catch {}
    setNow(time);
    try {
      const saved = localStorage.getItem(storage);
      setData(saved ? JSON.parse(saved) : start);
    } catch {
      setError(true);
      setData(start);
    }
    const tick = () => setNow(Date.now());
    function sync(event: StorageEvent) {
      if (event.key !== storage) return;
      try {
        setData(
          event.newValue ? JSON.parse(event.newValue) : { name: "", days: {} },
        );
      } catch {
        setError(true);
      }
    }
    window.addEventListener("storage", sync);
    const interval = setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("storage", sync);
    };
  }, []);
  useEffect(() => {
    if (!data || error) return;
    try {
      localStorage.setItem(storage, JSON.stringify(data));
    } catch {
      setError(true);
    }
  }, [data, error]);
  useEffect(() => {
    if (timer?.end && now >= timer.end) {
      setData((d) => d && finish(d, now));
      setFocusTask("");
      setModal((m) => (!m || m === "stop" ? "complete" : m));
    }
  }, [timer, now]);

  if (!data)
    return (
      <main className="loading">
        <Logo /> Being Brighter
      </main>
    );
  const profile = data;
  function update(changes: Partial<Data>) {
    setData({ ...profile, ...changes });
  }
  function save(changes: Partial<Day>) {
    update({ days: { ...profile.days, [date]: { ...day, ...changes } } });
  }
  function go(next: Tab, when = "") {
    setTab(next);
    setSelected(when);
    setAll(false);
    close();
    window.scrollTo(0, 0);
  }
  function check(mood: number) {
    setDraft({ ...(entry ?? blank), mood });
    setModal("check");
  }
  function edit(t?: Task) {
    setTask(
      t ?? { id: "", title: "", priority: false, minutes: 15, done: false },
    );
    setModal("task");
  }
  function commit(t: Task) {
    const tasks = t.id
      ? day.tasks.map((x) => (x.id === t.id ? t : x))
      : [...day.tasks, { ...t, id: crypto.randomUUID() }];
    const priorityChanged =
      day.tasks.find((x) => x.id === t.id)?.priority !== t.priority;
    save({ tasks, priorities: priorityChanged ? undefined : day.priorities });
  }
  function toggle() {
    const time = Date.now();
    setNow(time);
    const seconds = timer ? remaining(timer, time) : duration * 60;
    if (!seconds) return;
    update({
      timer: {
        duration,
        left: seconds,
        end: running ? null : time + seconds * 1000,
        task: timer?.task ?? focusTask,
      },
    });
  }
  const tasks = ordered(day.tasks);
  const completed = tasks.filter((t) => t.done).length;
  // Keep the agreed priorities in view when completed instead of assigning more work.
  const priorities = day.priorities?.length
    ? tasks.filter((t) => day.priorities?.includes(t.id))
    : tasks.slice(0, plan.count);
  const compact =
    tab === "Home" &&
    entry &&
    !all &&
    priorities.length > 0 &&
    priorities.length < tasks.length;
  const visible = compact ? priorities : tasks;
  const hour = new Date(now).getHours();
  const weekStart = shift(date, -((localDate(date).getDay() + 6) % 7));
  const days = Object.values(data.days);
  const total = days.reduce((n, d) => n + (d.focused || 0), 0);
  const preview = suggestion(draft);
  const greeting = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";
  const firstName = data.name.trim().split(/\s+/)[0];
  const focusPage = tab === "Focus";

  function saveCheckin(answer: Entry) {
    save({
      entry: answer,
      minutes: undefined,
      priorities: tasks
        .filter((t) => !t.done)
        .slice(0, suggestion(answer).count)
        .map((t) => t.id),
    });
    setAll(false);
    close();
  }
  if (tab === "Home" && !entry && skipped !== today && !timer && !modal) {
    return (
      <Opening help={help}>
        <section className="question">
          <Logo />
          <h1>How was your day?</h1>
          <Faces value={0} select={(mood) => saveCheckin({ ...blank, mood })} />
          <button
            className="guest"
            onClick={() => {
              setSkipped(today);
              try {
                sessionStorage.setItem(storage + ":skip", today);
              } catch {}
            }}
          >
            Skip for now
          </button>
        </section>
      </Opening>
    );
  }
  const checkin = (
    <section className="card checkin">
      <div className="row">
        <h2>
          <span className="badge">
            <Heart size={21} />
          </span>
          Daily check-in
        </h2>
        {entry && (
          <button className="text" onClick={() => check(entry.mood)}>
            <Pencil size={15} />{" "}
            {entry.energy || entry.note ? "Edit" : "Add details"}
          </button>
        )}
      </div>
      {entry ? (
        <div className="summary">
          {entry.mood ? <Face value={entry.mood} /> : <Leaf />}
          <div>
            <strong>
              {[
                moods[entry.mood - 1],
                entry.energy ? "Energy " + entry.energy + "/5" : "",
              ]
                .filter(Boolean)
                .join(" · ") || "Checked in"}
            </strong>
            <p>
              {plan.label} pace ·{" "}
              {plan.count === 1 ? "One priority" : plan.count + " priorities"}{" "}
              and a suggested {plan.minutes}-minute focus.
            </p>
          </div>
        </div>
      ) : (
        <>
          <p>How are you feeling right now?</p>
          <Faces value={0} select={check} />
        </>
      )}
    </section>
  );

  const list = (
    <section className="card plan">
      <div className="row">
        <h2>
          <span className="badge">
            <CircleCheckBig size={20} />
          </span>
          {date === today ? "Today’s plan" : "Day plan"}
        </h2>
        <button className="add" onClick={() => edit()}>
          <Plus size={17} /> Add task
        </button>
      </div>
      {tasks.length > 0 && (
        <div className="progress">
          <div>
            <span style={{ width: (completed / tasks.length) * 100 + "%" }} />
          </div>
          {completed} of {tasks.length} done
        </div>
      )}
      {!tasks.length && <p>What’s one thing you’d like to do?</p>}
      {visible.map((t) => (
        <div className={"task" + (t.done ? " done" : "")} key={t.id}>
          <button
            className="checkbox"
            role="checkbox"
            aria-checked={t.done}
            aria-label={t.title}
            onClick={() => commit({ ...t, done: !t.done })}
          >
            {t.done && <Check size={15} />}
          </button>
          <button
            className="edit"
            aria-label={"Edit " + t.title}
            onClick={() => edit(t)}
          >
            <span>{t.title}</span>
            {t.priority && (
              <Star
                aria-label="Priority"
                size={16}
                fill="#f8cc68"
                color="#d99926"
              />
            )}
            <small>
              <Clock3 size={14} />
              {t.minutes} min
            </small>
          </button>
        </div>
      ))}
      {compact && visible.every((t) => t.done) && (
        <p>You finished your priorities. It’s okay to stop here.</p>
      )}
      {compact && (
        <button className="text more" onClick={() => setAll(true)}>
          Show all {tasks.length} tasks <ChevronRight size={16} />
        </button>
      )}
      {!!tasks.length && completed === tasks.length && (
        <p>All done. Take a moment for yourself.</p>
      )}
    </section>
  );

  const focus = (
    <section className={"card focus" + (focusPage ? " full" : "")}>
      <div className="row">
        <h2>
          <span className="badge">
            <Timer size={21} />
          </span>
          Focus timer
        </h2>
        {!timer && (
          <button
            className="icon"
            aria-label="Set focus duration"
            onClick={() => setModal("duration")}
          >
            <SlidersHorizontal size={19} />
          </button>
        )}
      </div>
      {focusPage && (
        <svg
          className="companion"
          viewBox="0 0 190 200"
          aria-label="Pip reading"
        >
          <Pip />
        </svg>
      )}
      <div className="clock">
        <div>
          <strong role="timer">
            {digits(Math.floor(left / 60))}:{digits(left % 60)}
          </strong>
          <p>
            {timer?.task ||
              (!timer
                ? "Focus with Pip"
                : running
                  ? "Pip’s focusing with you"
                  : "Paused")}
          </p>
        </div>
        {!focusPage && <Books />}
      </div>
      {focusPage && !timer && (
        <label>
          What are you working on?
          <select
            value={focusTask}
            onChange={(e) => setFocusTask(e.target.value)}
          >
            <option value="">Free focus</option>
            {tasks
              .filter((t) => !t.done)
              .map((t) => (
                <option key={t.id}>{t.title}</option>
              ))}
          </select>
        </label>
      )}
      <div className="actions">
        <button className="primary" onClick={toggle}>
          {running ? (
            <Pause size={17} fill="currentColor" />
          ) : (
            <Play size={16} fill="currentColor" />
          )}
          {running ? "Pause" : timer ? "Resume" : "Start focus"}
        </button>
        {timer && (
          <button
            className="icon"
            aria-label="Reset timer"
            onClick={() => setModal("stop")}
          >
            <RotateCcw size={20} />
          </button>
        )}
      </div>
      {focusPage && (
        <p>
          {day.focused || 0} {day.focused === 1 ? "minute" : "minutes"} focused
          today
        </p>
      )}
    </section>
  );

  const week = (
    <section className="card week">
      <div className="row">
        <h2>
          <span className="badge">
            <CalendarDays size={20} />
          </span>
          {tab === "Planner"
            ? format(date, { month: "long", year: "numeric" })
            : "This week"}
        </h2>
        {tab === "Planner" ? (
          <div className="arrows">
            {[-7, 7].map((n) => (
              <button
                className="icon"
                aria-label={n < 0 ? "Previous week" : "Next week"}
                key={n}
                onClick={() => setSelected(shift(date, n))}
              >
                {n < 0 ? <ChevronLeft /> : <ChevronRight />}
              </button>
            ))}
          </div>
        ) : (
          <button
            className="icon"
            aria-label="View planner"
            onClick={() => go("Planner")}
          >
            <ChevronRight size={21} />
          </button>
        )}
      </div>
      <div className="weekdays">
        {Array.from({ length: 7 }, (_, i) => {
          const d = shift(weekStart, i),
            record = data.days[d],
            m = record?.entry?.mood;
          return (
            <button
              key={d}
              aria-label={format(d) + (m ? " " + moods[m - 1] : "")}
              aria-current={date === d ? "date" : undefined}
              onClick={() => go("Planner", d)}
            >
              {format(d, { weekday: tab === "Planner" ? "short" : "narrow" })}
              <span>
                {m && tab !== "Planner" ? (
                  <Face value={m} />
                ) : (
                  localDate(d).getDate()
                )}
              </span>
              <i
                className={
                  record?.entry
                    ? "logged"
                    : record?.tasks.length
                      ? "planned"
                      : ""
                }
              />
            </button>
          );
        })}
      </div>
      {tab === "Home" && (
        <p>
          <Sprout size={18} />
          {
            Array.from(
              { length: 7 },
              (_, i) => data.days[shift(weekStart, i)]?.entry,
            ).filter(Boolean).length
          }{" "}
          of 7 days checked in
        </p>
      )}
    </section>
  );

  return (
    <>
      <header>
        <div className="bar">
          <button className="logo" onClick={() => go("Home")}>
            <Logo />
            Being Brighter
          </button>
          <nav>
            {tabs.map(([label, Icon]) => (
              <button
                key={label}
                aria-current={label === tab ? "page" : undefined}
                onClick={() => go(label)}
              >
                <Icon size={19} />
                {label}
                {label === "Focus" && running && <i />}
              </button>
            ))}
          </nav>
          <div className="utilities">
            <button className="help" onClick={help}>
              <HeartPulse size={19} />
              Support
            </button>
            <button
              className="avatar"
              aria-label="Profile and privacy"
              onClick={() => {
                setName(data.name);
                setModal("profile");
              }}
            >
              {firstName[0]?.toUpperCase() || <Sprout />}
            </button>
          </div>
        </div>
      </header>
      <main>
        {error && (
          <p role="alert">
            Browser storage is unavailable. Changes won’t be saved.
          </p>
        )}
        {tab === "Home" && (
          <>
            <section className="hero">
              <Meadow />
              <div className="intro">
                <div className="date">
                  <CalendarDays size={16} />
                  {format(today)}
                </div>
                <h1>
                  Good {greeting}
                  {firstName ? ", " + firstName : ""}!
                </h1>
                <p>{plan.message}</p>
              </div>
            </section>
            <div className="grid">
              <div>
                {checkin}
                {list}
              </div>
              <div>
                {focus}
                {week}
              </div>
            </div>
          </>
        )}
        {tab === "Planner" && (
          <div className="single">
            <div className="row">
              <h1>Planner</h1>
              <button className="add" onClick={() => setSelected("")}>
                Today
              </button>
            </div>
            {week}
            <div className="row">
              <h2>{format(date)}</h2>
              <input
                aria-label="Choose date"
                type="date"
                value={date}
                onChange={(e) => setSelected(e.target.value)}
              />
            </div>
            {list}
            {date <= today && (
              <section className="card">
                <h2>
                  <Leaf size={21} />
                  Day in review
                </h2>
                <p>
                  {entry
                    ? [
                        moods[entry.mood - 1],
                        entry.energy ? "Energy " + entry.energy + "/5" : "",
                        "Checked in",
                      ]
                        .filter(Boolean)
                        .join(" · ")
                    : "No check-in for this day."}
                </p>
                {entry?.note && <p className="note">{entry.note}</p>}
                <p>
                  {day.focused ?? 0} {day.focused === 1 ? "minute" : "minutes"}{" "}
                  focused
                </p>
                {date === today && (
                  <button
                    className="text"
                    onClick={() => check(entry?.mood || 0)}
                  >
                    {entry ? "Edit check-in" : "Check in"}
                  </button>
                )}
              </section>
            )}
          </div>
        )}
        {focusPage && <div className="single narrow">{focus}</div>}
        {tab === "Buddies" && (
          <div className="single">
            <h1>Study buddies</h1>
            <section className="hero buddy">
              <Meadow />
              <div className="intro">
                <div className="date">
                  <PawPrint size={18} />
                  Your buddy
                </div>
                <h1>Pip</h1>
                <p>Here for every little step.</p>
              </div>
            </section>
            <section className="card">
              <h2>
                <BookOpen />
                Your time with Pip
              </h2>
              <p>
                {total} {total === 1 ? "minute" : "minutes"} together ·{" "}
                Sessions: {days.reduce((n, d) => n + (d.sessions || 0), 0)}
              </p>
              <p>
                Pip joins you for every focus session. Take breaks whenever you
                need them. Your progress stays right here.
              </p>
              <button className="primary" onClick={() => go("Focus")}>
                {timer ? "View timer" : "Focus with Pip"}
              </button>
            </section>
          </div>
        )}
      </main>

      {modal === "check" && (
        <Dialog title="Daily check-in" close={close}>
          <p>How are you feeling right now?</p>
          <Faces
            value={draft.mood}
            select={(m) =>
              setDraft({ ...draft, mood: m === draft.mood ? 0 : m })
            }
          />
          <p>How’s your energy?</p>
          <div className="choices">
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                key={i}
                aria-label={"Energy " + i}
                aria-pressed={draft.energy === i}
                onClick={() =>
                  setDraft({ ...draft, energy: i === draft.energy ? 0 : i })
                }
              >
                {i}
              </button>
            ))}
          </div>
          <div className="row hints">
            <span>Very low</span>
            <span>Very high</span>
          </div>
          <label>
            Anything on your mind? (optional)
            <textarea
              rows={2}
              maxLength={1200}
              value={draft.note}
              onChange={(e) => setDraft({ ...draft, note: e.target.value })}
            />
          </label>
          <p className="tip">
            <Leaf size={18} />
            {preview.label} pace:{" "}
            {preview.count === 1
              ? "one priority"
              : preview.count + " priorities"}
            , {preview.minutes} min focus.{" "}
            {timer
              ? "Your current timer won’t change."
              : "You can adjust this anytime."}
          </p>
          <button className="primary" onClick={() => saveCheckin(draft)}>
            Save check-in
          </button>
          <small>All questions are optional. Saved in this browser only.</small>
        </Dialog>
      )}
      {modal === "task" && task && (
        <Dialog title={task.id ? "Edit task" : "Add task"} close={close}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (task.title.trim()) {
                commit({ ...task, title: task.title.trim() });
                setAll(true);
                close();
              }
            }}
          >
            <label>
              Task
              <input
                required
                maxLength={120}
                value={task.title}
                onChange={(e) => setTask({ ...task, title: e.target.value })}
                placeholder="What would you like to do?"
              />
            </label>
            <label>
              Estimated minutes
              <input
                type="number"
                min="1"
                max="1440"
                required
                value={task.minutes || ""}
                onChange={(e) =>
                  setTask({ ...task, minutes: Number(e.target.value) })
                }
              />
            </label>
            <label className="inline">
              <input
                type="checkbox"
                checked={task.priority}
                onChange={(e) =>
                  setTask({ ...task, priority: e.target.checked })
                }
              />{" "}
              Prioritize this task
            </label>
            <button className="primary" disabled={!task.title.trim()}>
              {task.id ? "Save changes" : "Add to plan"}
            </button>
            {task.id && (
              <button
                className="danger"
                type="button"
                onClick={() => {
                  save({ tasks: day.tasks.filter((t) => t.id !== task.id) });
                  close();
                }}
              >
                <Trash2 size={16} /> Delete task
              </button>
            )}
          </form>
        </Dialog>
      )}
      {modal === "duration" && (
        <Dialog title="Focus duration" close={close}>
          <p>Choose a session length in minutes.</p>
          <div className="choices">
            {[5, 10, 15, 25, 45].map((m) => (
              <button
                key={m}
                aria-pressed={duration === m}
                onClick={() => {
                  save({ minutes: m });
                  close();
                }}
              >
                {m}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save({
                minutes: Number(new FormData(e.currentTarget).get("minutes")),
              });
              close();
            }}
          >
            <label>
              Custom minutes
              <input
                name="minutes"
                type="number"
                required
                min={1}
                max={180}
                defaultValue={duration}
              />
            </label>
            <button className="primary">Set duration</button>
          </form>
        </Dialog>
      )}
      {modal === "profile" && (
        <Dialog title="Profile & privacy" close={close}>
          <p className="note">{user ? user.email : "Guest profile"}</p>
          <button
            className="text"
            onClick={async () => {
              try {
                await exit();
              } catch {
                setExitError(true);
              }
            }}
          >
            {user ? "Sign out" : "Back to welcome"}
          </button>
          {exitError && (
            <p role="alert">Couldn?t sign out. Please try again.</p>
          )}
          <label>
            First name
            <input
              value={name}
              maxLength={24}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <button
            className="primary"
            onClick={() => {
              update({ name: name.trim() });
              close();
            }}
          >
            Save profile
          </button>
          <p>
            Tasks, check-ins and focus history are saved only in this browser,
            not synced or encrypted by the app. Other people using this browser
            profile can see them.
          </p>
          <button className="danger" onClick={() => setModal("clear")}>
            <Trash2 size={16} /> Clear all data
          </button>
        </Dialog>
      )}
      {modal === "clear" && (
        <Dialog title="Clear all data?" close={close}>
          <p>
            This permanently removes your name, plans, check-ins and timer
            history from this browser.{" "}
            {user && "Your sign-in account will remain."}
          </p>
          <button
            className="danger"
            onClick={() => {
              setData({ name: "", days: {} });
              setFocusTask("");
              setDraft(blank);
              setTask(undefined);
              setName("");
              go("Home");
            }}
          >
            Yes, clear all data
          </button>
          <button className="primary" onClick={close}>
            Cancel
          </button>
        </Dialog>
      )}
      {modal === "complete" && (
        <Dialog title="Session complete" close={close}>
          <p>
            <Coffee /> Nice work. How about a stretch or a glass of water?
          </p>
          <button className="primary" onClick={close}>
            Done
          </button>
        </Dialog>
      )}
      {modal === "stop" && (
        <Dialog title="Reset focus timer?" close={close}>
          <p>This unfinished session won’t count toward your focus time.</p>
          <button className="primary" onClick={close}>
            Keep session
          </button>
          <button
            className="danger"
            onClick={() => {
              update({ timer: undefined });
              close();
            }}
          >
            Reset timer
          </button>
        </Dialog>
      )}
    </>
  );
}
