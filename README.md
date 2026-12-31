# Being Brighter

A mobile-first planner with a daily check-in and a focus timer featuring Pip. Built with Next.js, React, TypeScript and original SVG illustrations.

## Run locally

Use Node.js 24 and npm. In a fresh checkout, run `npm ci`. Start with `npm run dev -- --hostname 127.0.0.1` and visit http://127.0.0.1:3000. In VS Code you can also choose **Terminal → Run Task → Being Brighter: Start app**. The Windows task includes a fallback to portable Node.js 24.24.0 under Local AppData/Programs.

## Try it

The first visit starts with Linda and three editable starter tasks. Click the initial in the header to change the name or clear all data. Click a task title to edit, prioritize or delete it.

Choose a face, select energy and save. Energy 1–2 suggests one priority and 10 minutes; 3 suggests two and 25 minutes; 4–5 suggests three and 45 minutes. If energy is skipped, mood supplies the default. Show all tasks or use Planner to see everything. The timer settings let you override the suggestion; a running session is never shortened by a check-in.

Use Planner to select another date, review notes or schedule tasks. Finished sessions count toward Pip’s totals even if the browser was closed when the timer ended.

## Privacy and scope

This is a local prototype, not a monitored or clinical service. Data is stored unencrypted in this browser profile’s local storage on the current origin. No account, remote database or backup is configured. Clearing site data loses the history. Test with fictional entries on shared devices.

## Verification

- `npm test` runs the model tests.
- `npx playwright test` runs desktop and mobile viewport tests on Edge (Windows) or Chromium (elsewhere; install with `npx playwright install chromium`). It starts the local server if needed.
- `npm run build` checks types and creates a production build.
