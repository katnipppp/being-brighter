import { useState } from "react";
import {
  UserRound,
  ChartNoAxesCombined,
  Trophy,
  Palette,
  Settings,
  ShieldCheck,
  Heart,
  LogOut,
  ChevronRight,
  ArrowLeft,
  Check,
  Trash2,
} from "lucide-react";
import { Dialog } from "./dialog";
import type { Data } from "../model";
import "./profile.css";

const pages = [
  ["My profile", UserRound],
  ["My progress", ChartNoAxesCombined],
  ["Achievements", Trophy],
  ["Appearance", Palette],
  ["Settings", Settings],
  ["Privacy", ShieldCheck],
  ["Support Being Brighter", Heart],
] as const;
const themes = [
  "Soft sage",
  "Warm sand",
  "Ocean blue",
  "Lavender",
  "Sunset coral",
  "Forest",
  "Slate",
  "Rose",
];

export function ProfileMenu({
  data,
  email,
  update,
  close,
  clear,
  exit,
  progress,
}: {
  data: Data;
  email?: string;
  update: (changes: Partial<Data>) => void;
  close: () => void;
  clear: () => void;
  exit: () => Promise<void>;
  progress: (achievements: boolean) => void;
}) {
  const [page, setPage] = useState<string>("");
  const [name, setName] = useState(data.name);
  const [error, setError] = useState(false);
  const [thanks, setThanks] = useState(false);
  return (
    <Dialog key={page} title={page || data.name || "Profile"} close={close}>
      {page && (
        <button className="text back-profile" onClick={() => setPage("")}>
          <ArrowLeft size={16} /> Back to menu
        </button>
      )}
      {!page && (
        <>
          <p className="note">{email || "Guest profile"}</p>
          <div className="profile-links">
            {pages.map(([label, Icon]) => (
              <button
                key={label}
                onClick={() => {
                  if (label === "My progress" || label === "Achievements")
                    progress(label === "Achievements");
                  else setPage(label);
                }}
              >
                <Icon size={19} />
                {label}
                <ChevronRight size={17} />
              </button>
            ))}
            <button
              onClick={async () => {
                try {
                  await exit();
                } catch {
                  setError(true);
                }
              }}
            >
              <LogOut size={19} />
              {email ? "Sign out" : "Back to welcome"}
            </button>
          </div>
          {error && <p role="alert">Couldn’t sign out. Please try again.</p>}
        </>
      )}
      {page === "My profile" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            update({ name: name.trim() });
            close();
          }}
        >
          <p className="note">{email || "Guest profile"}</p>
          <label>
            First name
            <input
              value={name}
              maxLength={24}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <button className="primary">Save profile</button>
        </form>
      )}
      {page === "Appearance" && (
        <div className="themes">
          {themes.map((theme) => (
            <button
              key={theme}
              data-theme={theme}
              aria-pressed={(data.theme ?? themes[0]) === theme}
              onClick={() => update({ theme })}
            >
              <span />
              {theme}
              {(data.theme ?? themes[0]) === theme && <Check size={16} />}
            </button>
          ))}
        </div>
      )}
      {page === "Settings" && (
        <>
          <label>
            Daily check-in question
            <select
              value={data.presentPrompt ? "now" : "day"}
              onChange={(e) =>
                update({ presentPrompt: e.target.value === "now" })
              }
            >
              <option value="day">How was your day?</option>
              <option value="now">How are you feeling right now?</option>
            </select>
          </label>
          <label className="inline">
            <input
              type="checkbox"
              checked={!!data.reducedMotion}
              onChange={(e) => update({ reducedMotion: e.target.checked })}
            />
            Reduce motion
          </label>
          <small>Changes save automatically in this browser.</small>
        </>
      )}
      {page === "Privacy" && (
        <>
          <p>
            Check-ins, plans, buddies and preferences stay in this browser. They
            aren’t encrypted by the app or synced between devices. Anyone using
            this browser profile may be able to read them.
          </p>
          <button className="danger" onClick={clear}>
            <Trash2 size={16} /> Clear all data
          </button>
        </>
      )}
      {page === "Support Being Brighter" && (
        <>
          <p>Help keep the planner and daily check-ins free for everyone.</p>
          <p>Donation preview only. No payment will be taken.</p>
          <div className="choices">
            {[2, 5, 10].map((amount) => (
              <button key={amount} onClick={() => setThanks(true)}>
                ${amount}
              </button>
            ))}
          </div>
          {thanks && (
            <p role="status">
              Thank you for supporting Being Brighter! No money was collected.
            </p>
          )}
        </>
      )}
    </Dialog>
  );
}
