import { useState } from "react";
import {
  Coins,
  Heart,
  Check,
  PawPrint,
  Store,
  Paintbrush,
  Shuffle,
  Lock,
} from "lucide-react";
import {
  catalog,
  decor,
  friendship,
  hats,
  items,
  milestoneNames,
  purchase,
  scenes,
  type Pen,
} from "../pets";
import { Portrait } from "./animals";
import { Habitat } from "./pen";
import { Dialog } from "./dialog";

function Coin({ amount }: { amount: number }) {
  return (
    <span className="coin">
      <Coins size={18} />
      {amount.toLocaleString("en-US")} coins
    </span>
  );
}
export function WelcomePet({ close }: { close: () => void }) {
  return (
    <Dialog title="Meet Pip!" close={close}>
      <div className="pet-intro">
        <Portrait name="Pip" />
        <p>
          Pip is your first study buddy. Focus together to grow your friendship,
          earn coins and welcome new friends to your pen.
        </p>
        <button className="primary" onClick={close}>
          Hi, Pip!
        </button>
      </div>
    </Dialog>
  );
}
export function Rewards({ pen }: { pen: Pen }) {
  const last = pen.last;
  if (!last) return null;
  const f = pen.friends[last.name],
    level = friendship(f.minutes).level;
  return (
    <div className="pet-intro">
      <Portrait name={last.name} friend={f} />
      <Coin amount={last.coins} />
      <p>
        Earned with {last.name} · Friendship level {level}
      </p>
      {level > last.before && (
        <strong>
          Level up!{" "}
          {Object.entries(milestoneNames)
            .filter(([n]) => +n > last.before && +n <= level)
            .map(([, title]) => title + " unlocked. ")
            .join("")}
        </strong>
      )}
    </div>
  );
}

export function Buddies({
  pen,
  change,
  today,
  busy,
  focus,
}: {
  pen: Pen;
  change: (p: Pen) => void;
  today: string;
  busy: boolean;
  focus: () => void;
}) {
  const [section, setSection] = useState("Collection");
  const [detail, setDetail] = useState("");
  const [confirm, setConfirm] = useState("");
  const [preview, setPreview] = useState("");
  const friends = Object.keys(pen.friends);
  const f = pen.friends[detail],
    level = friendship(f?.minutes || 0);
  const profile = catalog.find(([name]) => name === detail);
  const close = () => {
    setDetail("");
    setConfirm("");
  };
  const patch = (changes: Partial<Pen>) => change({ ...pen, ...changes });
  function dress(changes: Partial<typeof f>) {
    patch({ friends: { ...pen.friends, [detail]: { ...f, ...changes } } });
  }
  const cost = items.find((item) => item.name === confirm)?.cost;
  function switchTo(next: string) {
    setSection(next);
    setPreview("");
  }
  const active = pen.friends[pen.active];
  return (
    <div className="single buddies">
      <div className="row">
        <h1>My buddies</h1>
        <Coin amount={pen.balance} />
      </div>
      <section className="pen-frame">
        <Habitat
          pen={{ ...pen, scene: preview || pen.scene }}
          open={setDetail}
        />
        <div className="row">
          <strong>{preview ? "Preview: " + preview : pen.scene}</strong>
          {preview ? (
            <button className="text" onClick={() => setPreview("")}>
              End preview
            </button>
          ) : (
            <button
              className="text"
              onClick={() =>
                switchTo(section === "Customize" ? "Collection" : "Customize")
              }
            >
              <Paintbrush size={16} />{" "}
              {section === "Customize" ? "Done" : "Customize pen"}
            </button>
          )}
        </div>
      </section>
      <div className="row study-with">
        <Portrait name={pen.active} friend={active} />
        <div>
          <strong>
            {pen.active} · Level {friendship(active.minutes).level}
          </strong>
          <p>
            {active.minutes} {active.minutes === 1 ? "minute" : "minutes"}{" "}
            together
          </p>
        </div>
        <button className="add" onClick={focus}>
          {busy ? "View timer" : "Focus with " + pen.active}
        </button>
      </div>
      <div className="pet-switch">
        {[
          ["Collection", PawPrint],
          ["Shop", Store],
          ["Customize", Paintbrush],
        ].map(([label, Icon]) => (
          <button
            key={String(label)}
            aria-pressed={section === label}
            onClick={() => switchTo(String(label))}
          >
            <Icon size={17} />
            {String(label)}
          </button>
        ))}
      </div>
      {section !== "Customize" ? (
        <>
          <div className="row">
            <h2>{section === "Shop" ? "Buddy shop" : "My collection"}</h2>
            <strong>{friends.length} / 12</strong>
          </div>
          {section === "Shop" && (
            <p>
              Every 10 minutes of completed focus earns 25 coins. Half coins
              carry over between sessions.
            </p>
          )}
          <div className="pet-grid">
            {catalog
              .filter(([n]) =>
                section === "Shop" ? !pen.friends[n] : pen.friends[n],
              )
              .map(([name, species, price]) => {
                const buddy = pen.friends[name];
                return (
                  <button
                    key={name}
                    className={
                      "pet-card " + (name === pen.active ? "chosen" : "")
                    }
                    onClick={() => (buddy ? setDetail(name) : setConfirm(name))}
                  >
                    <Portrait name={name} friend={buddy} />
                    <strong>{name}</strong>
                    <small>{species}</small>
                    {buddy ? (
                      <span>
                        <Heart size={14} /> Level{" "}
                        {friendship(buddy.minutes).level}
                      </span>
                    ) : (
                      <Coin amount={price} />
                    )}
                    {name === pen.active && (
                      <Check size={18} className="selected-pet" />
                    )}
                  </button>
                );
              })}
          </div>
          {section === "Shop" && friends.length === 12 && (
            <p>All 12 buddies have joined you!</p>
          )}
        </>
      ) : (
        <>
          <div className="row">
            <h2>Environments</h2>
            <button
              className="text"
              onClick={() => patch({ layout: !pen.layout })}
            >
              <Shuffle size={16} /> Switch layout
            </button>
          </div>
          <div className="pet-options">
            {scenes.map(([name, price], i) => (
              <div className="row" key={name}>
                <button
                  onClick={() => setPreview(name === preview ? "" : name)}
                >
                  <i className={"swatch scene" + i} />
                  {name}
                </button>
                <button
                  className="add"
                  disabled={pen.scene === name}
                  onClick={() => {
                    if (!pen.owned.includes(name)) setConfirm(name);
                    else {
                      patch({ scene: name });
                      setPreview("");
                    }
                  }}
                >
                  {pen.scene === name ? (
                    "In use"
                  ) : pen.owned.includes(name) ? (
                    "Apply"
                  ) : (
                    <Coin amount={price} />
                  )}
                </button>
              </div>
            ))}
          </div>
          <p>Tap a scene name to preview it in your pen.</p>
          <h2>Decorations</h2>
          <div className="pet-options">
            {decor.map(([name, price]) => (
              <div className="row" key={name}>
                {name}
                <button
                  className="add"
                  onClick={() => {
                    if (!pen.owned.includes(name)) setConfirm(name);
                    else
                      patch({
                        placed: pen.placed.includes(name)
                          ? pen.placed.filter((n) => n !== name)
                          : [...pen.placed, name],
                      });
                  }}
                >
                  {pen.owned.includes(name) ? (
                    pen.placed.includes(name) ? (
                      "Remove"
                    ) : (
                      "Place"
                    )
                  ) : (
                    <Coin amount={price} />
                  )}
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      {confirm && cost !== undefined && (
        <Dialog title={confirm} close={close}>
          <div className="pet-intro">
            {catalog.some(([n]) => n === confirm) && (
              <Portrait name={confirm} />
            )}
            <p>
              Price: {cost} coins · Balance: {pen.balance}
            </p>
            {pen.balance < cost ? (
              <p>
                Earn {cost - pen.balance} more coins to unlock {confirm}.
              </p>
            ) : (
              <p>{pen.balance - cost} coins will remain.</p>
            )}
            <button
              className="primary"
              disabled={pen.balance < cost}
              onClick={() => {
                const next = purchase(pen, confirm, today);
                change(next);
                setPreview("");
                setConfirm("");
                if (next.friends[confirm]) {
                  setDetail(confirm);
                  switchTo("Collection");
                }
              }}
            >
              Buy for {cost} coins
            </button>
            <button className="guest" onClick={close}>
              Cancel
            </button>
          </div>
        </Dialog>
      )}
      {f && profile && (
        <Dialog title={detail + " the " + profile[1]} close={close}>
          <div className="pet-intro">
            <Portrait name={detail} friend={f} />
            <p>“{profile[3]}”</p>
          </div>
          <div className="row">
            <strong>Friendship level {level.level}</strong>
            <small>
              {level.left ? level.left + " min to next level" : "Best friends"}
            </small>
          </div>
          <progress aria-label="Friendship" max={100} value={level.percent} />
          <p>
            {f.minutes} min together · {f.sessions} sessions · {f.earned} coins
            earned
          </p>
          <p>
            Friends since{" "}
            {new Date(f.joined + "T12:00:00").toLocaleDateString("en-US", {
              dateStyle: "medium",
            })}
          </p>
          <button
            className="primary"
            disabled={busy || pen.active === detail}
            onClick={() => {
              patch({ active: detail });
              close();
            }}
          >
            {pen.active === detail
              ? "Current study buddy"
              : busy
                ? "Finish your session to switch"
                : "Choose " + detail}
          </button>
          <details className="milestones">
            <summary>Friendship rewards</summary>
            {Object.entries(milestoneNames).map(([n, label]) => (
              <p key={n}>
                {level.level >= +n ? <Check size={16} /> : <Lock size={15} />}{" "}
                Level {n} · {label}
              </p>
            ))}
          </details>
          {level.level >= 5 && (
            <label>
              Accessory
              <select
                value={f.hat || ""}
                onChange={(e) => dress({ hat: e.target.value })}
              >
                <option value="">None</option>
                <option>{hats[catalog.indexOf(profile)]}</option>
                <option>Bow</option>
              </select>
            </label>
          )}
          {level.level >= 15 && (
            <label className="inline">
              <input
                type="checkbox"
                checked={f.glow !== false}
                onChange={(e) => dress({ glow: e.target.checked })}
              />{" "}
              Golden glow
            </label>
          )}
        </Dialog>
      )}
    </div>
  );
}
