import { useState } from "react";
import {
  ChartNoAxesCombined,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Check,
  Timer,
  PawPrint,
} from "lucide-react";
import { type Data, shift } from "../model";
import {
  average,
  bounds,
  goals,
  periods,
  type Period,
  summarize,
} from "../progress";
import { moods } from "./art";
import { friendship } from "../pets";

const stamp = (
  day: string,
  options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  },
) => new Date(day + "T12:00:00").toLocaleDateString("en-US", options);
function duration(n: number) {
  return n < 60
    ? n + " min"
    : Math.floor(n / 60) + "h" + (n % 60 ? " " + (n % 60) + "m" : "");
}
function Stat({
  label,
  value,
  note,
}: {
  label: string;
  value: string | number;
  note?: string;
}) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
      {note && <small>{note}</small>}
    </div>
  );
}
function Trends({
  data,
  start,
  end,
  period,
}: {
  data: Data;
  start: string;
  end: string;
  period: Period;
}) {
  const [field, setField] = useState<"mood" | "energy">("mood");
  const span = Math.round((Date.parse(end) - Date.parse(start)) / 86400000) + 1;
  const count =
    period === "Week" || period === "Month" ? span : Math.min(span, 12);
  const buckets = Array.from({ length: count }, (_, i) => {
    const a = shift(start, Math.floor((i * span) / count)),
      b = shift(start, Math.floor(((i + 1) * span) / count) - 1);
    const group = Object.entries(data.days)
      .filter(([d]) => d >= a && d <= b)
      .map(([, v]) => v);
    return { a, b, ...average(group, field) };
  });
  const [point, setPoint] = useState<number>();
  const current = point === undefined ? undefined : buckets[point];
  const ratings = Object.entries(data.days)
    .filter(([d]) => d >= start && d <= end)
    .map(([, v]) => v.entry?.[field])
    .filter(Boolean);
  const labels =
    field === "mood"
      ? moods
      : ["Very low", "Low", "Medium", "High", "Very high"];
  return (
    <section className="card trend">
      <div className="row">
        <h2>Over time</h2>
        <div className="segment">
          {(["mood", "energy"] as const).map((f) => (
            <button
              key={f}
              aria-pressed={field === f}
              onClick={() => {
                setPoint(undefined);
                setField(f);
              }}
            >
              {f === "mood" ? "Mood" : "Energy"}
            </button>
          ))}
        </div>
      </div>
      {!ratings.length ? (
        <p>
          No {field} ratings in this period. Skipped answers don’t affect your
          average.
        </p>
      ) : (
        <>
          <div className="graph">
            <div className="axis">
              {[5, 4, 3, 2, 1].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
            {buckets.map(({ a, b, value }, i) => (
              <button
                key={a}
                title={
                  stamp(a) +
                  (b !== a ? " – " + stamp(b) : "") +
                  ": " +
                  (value?.toFixed(1) ?? "No rating")
                }
                aria-pressed={i === point}
                onClick={() => setPoint(i)}
              >
                {value && <i style={{ height: value * 20 + "%" }} />}
              </button>
            ))}
          </div>
          <div className="row scale">
            {buckets.map(({ a }, i) =>
              i === 0 ||
              i === count - 1 ||
              count === 7 ||
              i === Math.floor(count / 2) ? (
                <span key={a}>
                  {stamp(
                    a,
                    count === 7
                      ? { weekday: "short" }
                      : { month: "short", day: "numeric" },
                  )}
                </span>
              ) : null,
            )}
          </div>
          <small aria-live="polite">
            {current
              ? stamp(current.a) +
                (current.a !== current.b ? " – " + stamp(current.b) : "") +
                " · " +
                (current.value
                  ? current.value.toFixed(1) + " / 5"
                  : "No rating")
              : span > count
                ? "Select a bar to see its average and dates."
                : "Select a day to see its rating."}
          </small>
          <div className="distribution">
            {labels.map((label, i) => {
              const n = ratings.filter((r) => r === i + 1).length;
              return (
                <div key={label}>
                  <span>{label}</span>
                  <meter
                    min={0}
                    max={ratings.length}
                    value={n}
                    aria-label={label}
                  />
                  <b>{n}</b>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
function Insights({ data, today }: { data: Data; today: string }) {
  const [period, setPeriod] = useState<Period>("Week");
  const [back, setBack] = useState(0);
  const first =
    Object.keys(data.days)
      .filter((d) => d <= today)
      .sort()[0] || today;
  const { start, end } = bounds(today, period, back, first);
  const days = Object.entries(data.days)
    .filter(([d]) => d >= start && d <= end)
    .map(([, v]) => v);
  const s = summarize(days);
  const previous = bounds(today, period, back + 1, first);
  const prior = summarize(
    Object.entries(data.days)
      .filter(([d]) => d >= previous.start && d <= previous.end)
      .map(([, day]) => day),
  );
  const hours = [0, 0, 0, 0];
  for (const log of s.logs) hours[Math.floor(log.hour / 6)]++;
  const most = Math.max(...hours);
  const buddies = Object.entries(data.pen.friends)
    .filter(([, f]) => f.joined <= end)
    .map(([name, f]) => {
      const records = s.logs.filter((l) => l.buddy === name);
      return {
        name,
        level: friendship(f.minutes).level,
        minutes:
          period === "All time"
            ? f.minutes
            : records.reduce((n, r) => n + r.minutes, 0),
        sessions: period === "All time" ? f.sessions : records.length,
        coins:
          period === "All time"
            ? f.earned
            : records.reduce((n, r) => n + r.coins, 0),
      };
    })
    .sort((a, b) => b.sessions - a.sessions || b.minutes - a.minutes);
  return (
    <>
      <section className="card range">
        <div className="segment">
          {periods.map((p) => (
            <button
              key={p}
              aria-pressed={period === p}
              onClick={() => {
                setPeriod(p);
                setBack(0);
              }}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="row dates">
          <button
            className="icon"
            disabled={period === "All time" || start <= first}
            aria-label="Previous period"
            onClick={() => setBack(back + 1)}
          >
            <ChevronLeft />
          </button>
          <strong>
            {stamp(start)} – {stamp(end)}
          </strong>
          <button
            className="icon"
            aria-label="Next period"
            disabled={!back}
            onClick={() => setBack(back - 1)}
          >
            <ChevronRight />
          </button>
        </div>
        <div className="stats">
          {(["mood", "energy"] as const).map((f) => {
            const { value, count } = average(days, f);
            return (
              <Stat
                key={f}
                label={"Average " + f}
                value={value ? value.toFixed(1) + " / 5" : "—"}
                note={count + " rating" + (count === 1 ? "" : "s")}
              />
            );
          })}
          <Stat label="Days checked in" value={s.checks} />
        </div>
        {period !== "All time" && prior.checks > 0 && (
          <p>
            Check-in days: {s.checks} this period, compared with {prior.checks}{" "}
            in the previous {period.toLowerCase()}.
          </p>
        )}
      </section>
      <Trends
        key={period + back}
        data={data}
        start={start}
        end={end}
        period={period}
      />
      <section className="card">
        <h2>
          <Timer />
          Focus & productivity
        </h2>
        <div className="stats">
          <Stat label="Focused" value={duration(s.minutes)} />
          <Stat
            label="Sessions"
            value={s.sessions}
            note={
              s.sessions
                ? duration(Math.round(s.minutes / s.sessions)) + " average"
                : undefined
            }
          />
          <Stat label="Tasks done" value={s.done + " / " + s.tasks.length} />
        </div>
        {most > 1 && hours.filter((n) => n === most).length === 1 && (
          <p>
            Your most common finish time was between{" "}
            {
              [
                "midnight and 6 am",
                "6 am and noon",
                "noon and 6 pm",
                "6 pm and midnight",
              ][hours.indexOf(most)]
            }{" "}
            ({most} sessions).
          </p>
        )}
      </section>
      <section className="card">
        <h2>
          <PawPrint />
          Study buddies
        </h2>
        <p>
          {buddies.length} of 12 collected by the end of this period ·{" "}
          {buddies.reduce((n, b) => n + b.coins, 0)} coins{" "}
          {period !== "All time" && s.logs.length < s.sessions
            ? "recorded"
            : "earned"}
        </p>
        {buddies.length > 1 && buddies[0].sessions > buddies[1].sessions && (
          <p>You studied most often with {buddies[0].name}.</p>
        )}
        {buddies.map((b) => (
          <div className="buddy-stat" key={b.name}>
            <strong>{b.name}</strong>
            <small>Current level {b.level}</small>
            <span>
              {duration(b.minutes)} · {b.sessions}{" "}
              {b.sessions === 1 ? "session" : "sessions"}
            </span>
          </div>
        ))}
        {s.logs.length < s.sessions && (
          <p>
            Older sessions count toward focus totals. Finish times and
            short-session counts start with this update. Choose All time for
            complete buddy totals.
          </p>
        )}
      </section>
    </>
  );
}
function Achievements({ data, today }: { data: Data; today: string }) {
  const groups = goals(data, today),
    all = Object.values(groups).flat();
  return (
    <>
      <p>
        {
          all.filter(
            ([name, , value, target]) =>
              data.unlocked?.[name] || value >= target,
          ).length
        }{" "}
        of {all.length} earned · All time
      </p>
      {Object.entries(groups).map(([group, goals]) => (
        <section className="card awards" key={group}>
          <h2>{group}</h2>
          {goals.map(([name, description, value, target]) => {
            const date = data.unlocked?.[name],
              amount = date ? target : Math.min(target, value);
            return (
              <div key={name} className="award">
                <div className="row">
                  <strong>{name}</strong>
                  <span>
                    {date && <Check size={16} />}
                    {amount.toLocaleString()} / {target.toLocaleString()}
                    {group === "Productivity" ? " min" : ""}
                  </span>
                </div>
                <p>{description}</p>
                <progress aria-label={name} value={amount} max={target} />
                {date && <small>Earned {stamp(date)}</small>}
              </div>
            );
          })}
        </section>
      ))}
    </>
  );
}
export function Progress({
  data,
  today,
  achieve,
  setAchieve,
}: {
  data: Data;
  today: string;
  achieve: boolean;
  setAchieve: (value: boolean) => void;
}) {
  return (
    <div className="single reports">
      <h1>Progress</h1>
      <div className="pet-switch">
        <button aria-pressed={!achieve} onClick={() => setAchieve(false)}>
          <ChartNoAxesCombined size={19} />
          Insights
        </button>
        <button aria-pressed={achieve} onClick={() => setAchieve(true)}>
          <Trophy size={19} />
          Achievements
        </button>
      </div>
      {achieve ? (
        <Achievements data={data} today={today} />
      ) : (
        <Insights data={data} today={today} />
      )}
    </div>
  );
}
