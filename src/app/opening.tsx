import { useState, useEffect, type ReactNode } from "react";
import { createAuthClient } from "better-auth/react";
import { ArrowLeft, ArrowRight, HeartPulse, Eye, EyeOff } from "lucide-react";
import { Logo, Pip } from "./art";

const auth = createAuthClient();
const guestKey = "brighter-guest";
type Account = { id: string; name: string; email: string };

function Landscape() {
  return (
    <div className="landscape" aria-hidden>
      <svg
        className="clouds"
        viewBox="0 0 1200 500"
        preserveAspectRatio="xMidYMin slice"
      >
        <defs>
          <path
            id="cloud"
            fill="#fffef6"
            d="M0 47Q7 28 32 31C39-1 83-17 107 25Q137 15 148 39Q169 37 177 47Z"
          />
        </defs>
        <use href="#cloud" x="97" y="121" />
        <use href="#cloud" transform="translate(927 194) scale(1.23)" />
        <use href="#cloud" transform="translate(263 315) scale(.55)" />
        <use href="#cloud" transform="translate(819 91) scale(.54)" />
        <g fill="none" stroke="#70947e" strokeWidth="2.7" strokeLinecap="round">
          <path d="M263 218q11-2 17 7 1-11 15-15m-6 28q9-1 12 5 2-7 10-9m568 32q10-1 14 7 4-9 14-12" />
        </g>
      </svg>
      <svg className="hills" viewBox="0 0 1200 300" preserveAspectRatio="none">
        <path
          fill="#dbe8c8"
          d="M0 42Q125 8 308 115T718 139Q1041 29 1200 68V300H0Z"
        />
        <path
          fill="#bfd9b3"
          d="M0 123Q163 73 459 155T840 161Q1070 58 1200 100V300H0Z"
        />
        <path
          fill="#a5c99e"
          d="M0 106Q191 99 414 186T854 193Q1070 142 1200 129V300H0Z"
        />
        <path fill="#d4e6aa" d="M0 203Q315 119 572 194T1200 164V300H0Z" />
        <path
          fill="#b5d68d"
          d="M0 267Q198 224 453 236T821 203Q1044 146 1200 192V300H0Z"
        />
        <path
          fill="#99c083"
          d="M0 210Q190 201 427 300H0ZM765 300Q1049 213 1200 240V300Z"
        />
      </svg>
      <svg className="reader" viewBox="0 0 248 200">
        <Pip />
        <g
          transform="translate(212 161)"
          stroke="#745132"
          strokeWidth="2.4"
          strokeLinejoin="round"
        >
          <path d="M-5 15v7m10-7v7" />
          <path
            fill="#ffcf59"
            d="M-20 4a19 19 0 0 1 36-10l10-2q-1 28-31 26-16-1-15-14Z"
          />
          <path fill="#f29841" d="m-19-2-8 4 8 2Z" />
          <circle cx="-10" cy="-3" r="2.4" fill="#493927" stroke="none" />
          <path d="M1 4q7 10 15-1" fill="#f7ad44" />
        </g>
      </svg>
      {[false, true].map((right) => (
        <svg
          className={right ? "flowers right" : "flowers"}
          viewBox="0 0 380 190"
          key={String(right)}
        >
          <g stroke="#53885f" fill="none" strokeWidth="4" strokeLinecap="round">
            <path d="M16 190Q30 88 114 41M5 190Q20 90 0 22M51 190Q93 134 161 126" />
          </g>
          {[
            [25, 132, -25],
            [44, 108, 68],
            [61, 77, -14],
            [93, 70, 66],
            [107, 44, 40],
            [17, 64, 14],
            [23, 163, 62],
            [85, 146, 15],
            [115, 149, 78],
            [151, 128, 55],
          ].map(([x, y, r], i) => (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="14"
              ry="30"
              transform={`rotate(${r} ${x} ${y})`}
              fill={["#518463", "#659965", "#7ba563"][i % 3]}
            />
          ))}
          {[
            [51, 141, 1.25],
            [146, 89, 0.8],
            [208, 143, 1.12],
            [286, 164, 0.72],
            [351, 141, 0.52],
            [103, 175, 0.9],
          ].map(([x, y, s], i) => (
            <g
              key={i}
              transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 12})`}
            >
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse
                  key={a}
                  transform={`rotate(${a})`}
                  cy="-10"
                  rx="6"
                  ry="10"
                  fill={i % 3 === 1 ? "#ffcd66" : "#fffdf0"}
                />
              ))}
              <circle r="6" fill="#f1ad40" />
            </g>
          ))}
          <path
            d="m223 111-8-11m14 11 4-16m61 91 2-10m5 10 9-7m-146-20-6-10m12 10 4-13"
            fill="none"
            stroke="#639660"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      ))}
    </div>
  );
}

export function Opening({
  children,
  help,
}: {
  children: ReactNode;
  help: () => void;
}) {
  return (
    <main className="opening">
      <Landscape />
      <button className="help" onClick={help}>
        <HeartPulse size={19} />
        Support
      </button>
      {children}
    </main>
  );
}

type Mode = "welcome" | "signup" | "signin";
export function AccountGate({
  children,
  help,
}: {
  children: (user: Account | null, exit: () => Promise<void>) => ReactNode;
  help: () => void;
}) {
  const { data: session, isPending, refetch } = auth.useSession();
  const [guest, setGuest] = useState(false);
  const [mode, setMode] = useState<Mode>("welcome");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const signup = mode === "signup";
  useEffect(() => {
    try {
      setGuest(sessionStorage.getItem(guestKey) === "yes");
    } catch {}
  }, []);
  function switchTo(next: Mode) {
    setMode(next);
    setError("");
    setShow(false);
  }
  async function exit() {
    if (session) {
      const result = await auth.signOut();
      if (result.error) throw new Error("Sign-out failed");
    }
    try {
      sessionStorage.removeItem(guestKey);
    } catch {}
    setGuest(false);
    switchTo("welcome");
  }
  async function submit(form: FormData) {
    setBusy(true);
    setError("");
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    const name = String(form.get("name")).trim();
    try {
      if (signup && !name) {
        setError("Please enter your first name.");
        return;
      }
      const result = signup
        ? await auth.signUp.email({ name, email, password })
        : await auth.signIn.email({ email, password });
      if (result.error) {
        setError(
          result.error.status >= 500
            ? "Accounts are unavailable right now. Try again or continue as a guest."
            : signup
              ? "Couldn’t create this account. Check your details or try signing in."
              : "Check your email and password and try again.",
        );
        return;
      }
      await refetch();
      switchTo("welcome");
    } catch {
      setError("Couldn’t connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (isPending && !guest)
    return (
      <main className="loading">
        <Logo />
      </main>
    );
  if (session || guest) return children(session?.user ?? null, exit);
  return (
    <Opening help={help}>
      {mode === "welcome" ? (
        <section className="welcome">
          <Logo />
          <h1>
            <span>Welcome to</span> <strong>Being Brighter</strong>
          </h1>
          <svg className="flourish" viewBox="0 0 260 18" aria-hidden>
            <path
              d="M4 14 Q121 -4 255 10"
              stroke="#ecb056"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <div className="invitation">
            <p>
              A calm place to check in with yourself,
              <br />
              one day at a time.
            </p>
            <button className="primary" onClick={() => switchTo("signup")}>
              Create account <ArrowRight size={19} />
            </button>
            <p>
              Already have an account?{" "}
              <button className="text" onClick={() => switchTo("signin")}>
                Sign in
              </button>
            </p>
            <button
              className="guest"
              onClick={() => {
                try {
                  sessionStorage.setItem(guestKey, "yes");
                } catch {}
                setGuest(true);
              }}
            >
              Continue as guest
            </button>
          </div>
        </section>
      ) : (
        <section className="account card">
          <button
            className="text"
            disabled={busy}
            onClick={() => switchTo("welcome")}
          >
            <ArrowLeft size={16} /> Back
          </button>
          <h1>{signup ? "Create account" : "Sign in"}</h1>
          <form
            key={mode}
            onSubmit={(e) => {
              e.preventDefault();
              void submit(new FormData(e.currentTarget));
            }}
          >
            {signup && (
              <label>
                First name
                <input
                  name="name"
                  autoComplete="given-name"
                  maxLength={24}
                  required
                />
              </label>
            )}
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label htmlFor="password">Password</label>
            <div className="password">
              <input
                id="password"
                name="password"
                type={show ? "text" : "password"}
                autoComplete={signup ? "new-password" : "current-password"}
                minLength={signup ? 10 : 1}
                maxLength={128}
                required
              />
              <button
                className="icon"
                type="button"
                aria-label={show ? "Hide password" : "Show password"}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            {signup && <small>Use at least 10 characters.</small>}
            {error && <p role="alert">{error}</p>}
            <button className="primary" disabled={busy}>
              {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}
            </button>
          </form>
          <p>
            {signup ? "Already have an account?" : "New to Being Brighter?"}{" "}
            <button
              className="text"
              disabled={busy}
              onClick={() => switchTo(signup ? "signin" : "signup")}
            >
              {signup ? "Sign in" : "Create account"}
            </button>
          </p>
          <small>
            Plans and check-ins stay in this browser. Signing in won’t sync them
            across devices.
          </small>
        </section>
      )}
    </Opening>
  );
}
