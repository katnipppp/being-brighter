# Being Brighter

A mobile-first planner with a daily check-in and a focus timer featuring Pip. Built with Next.js, React, TypeScript and original SVG illustrations.

## Run locally

Use Node.js 24 and npm. In a fresh checkout, run `npm ci`. Start with `npm run dev -- --hostname 127.0.0.1` and visit http://127.0.0.1:3000. In VS Code you can also choose **Terminal → Run Task → Being Brighter: Start app**. The Windows task includes a fallback to portable Node.js 24.24.0 under Local AppData/Programs.

## Try it

The animated welcome offers account creation, sign-in and guest access. Guest mode retains the previous local profile and starter tasks. Accounts start with separate browser storage. Use the dashboard initial to sign out, leave guest mode, edit the local display name or clear that profile's local data.

The first check-in asks only “How was your day?” Choose a face to save and go straight to Home. Use **Add details** to add energy or notes. **Skip for now** opens Home without recording a mood and suppresses the prompt for the rest of that day in this tab. An existing check-in bypasses the prompt for that date.

Choose a face, select energy and save. Energy 1–2 suggests one priority and 10 minutes; 3 suggests two and 25 minutes; 4–5 suggests three and 45 minutes. If energy is skipped, mood supplies the default. Show all tasks or use Planner to see everything. The timer settings let you override the suggestion; a running session is never shortened by a check-in.

Use Planner to select another date, review notes or schedule tasks. Finished sessions count toward Pip’s totals even if the browser was closed when the timer ended.

## Progress, calendar and timer

Progress is a separate navigation destination. Insights covers rolling 7-day, 30-day and 12-month periods, plus all time. The arrows move one period. Mood and energy are averaged independently across answered ratings only. Older focus totals remain available, but per-session buddy, coin and finish-time records start with this version.

Achievements shows all 20 goals. Unlock dates reflect when this version first recognized the goal, including goals met using older records. Earned goals survive edits. You can mark a task as self-care in the task editor.

In Planner, switch between Week and Month without losing the selected date. In Focus, picking an unfinished task sets the session length to its estimated minutes. Use the minus and plus buttons before starting to adjust a minute at a time without editing the estimate. Free focus returns to the day's duration.

## Study buddies

New profiles meet Pip once after saving their first daily check-in. Skipping postpones the introduction. Existing profiles keep their history: previous completed minutes and sessions are credited to Pip once. Every completed focus minute earns 2.5 coins, with half coins saved toward the next session. Resetting an unfinished timer gives no reward. Every buddy earns at the same rate.

Open **Buddies → Shop** to welcome a new friend. Select a buddy in the pen or collection to see their history and choose them for future sessions. The current session keeps its original buddy until it finishes or resets. Under **Customize**, preview scenes by name and use coins to buy environments and decorations.

Friendship starts at level 1. The first level takes 30 minutes, then each step takes 1.5 times as long (rounded, up to 120 minutes per level). Rewards unlock at levels 3, 5, 10, 15 and 20. Accessories and glow settings live on each buddy's profile. Taking time off never costs friendship. Coins, buddies and customizations stay in the same browser profile as the planner and are erased with its local data.

## Privacy and scope

This is a local prototype, not a monitored or clinical service. The authentication API handles credentials and sessions only. Plans, focus history and check-ins are stored unencrypted in this browser profile’s local storage on the current origin. Sign-out does not erase or secure this local history. Clearing site data loses it. Use fictional entries on shared devices. Clearing local data does not delete the server account.

## Authentication and deployment

Better Auth handles email/password signup, login and cookie sessions under `/api/auth`. Development uses Node 24's SQLite support and creates a database and local signing secret under `%LOCALAPPDATA%\.being-brighter` on Windows or `~/.being-brighter` elsewhere. Browser tests create fictional accounts; use a separate `BRIGHTER_AUTH_DIR` on the test server to isolate them.

For a production server, configure `BETTER_AUTH_URL` (canonical HTTPS origin), `BETTER_AUTH_SECRET` (a strong random server-only secret) and `BRIGHTER_AUTH_DIR` (absolute, private, persistent writable directory). Schema setup runs on first auth request. SQLite requires durable local disk on one host; use a managed database adapter instead on ephemeral hosts. Before a public launch, configure email verification and account recovery, and review privacy and data retention. No email service or cross-device planner sync is configured.

## Verification

- `npm test` runs the model tests.
- `npx playwright test` runs desktop and mobile viewport tests on Edge (Windows) or Chromium (elsewhere; install with `npx playwright install chromium`). It starts the local server if needed.
- `npm run build` checks types and creates a production build.
