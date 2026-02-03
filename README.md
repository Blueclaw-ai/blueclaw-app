# Blueclaw Dashboard (Frontend)

Developer-focused, minimal dashboard UI for controlling Blueclaw agents.

Key constraints:
- Next.js (App Router) + TypeScript
- Tailwind (dark theme)
- Wallet auth: Privy (assumed configured externally)
- Chain: Base
- No backend logic implemented in this repository (API routes are placeholders returning 501). Do NOT rely on them for production.

Getting started

1. Install dependencies:

   npm install

2. Run dev server:

   npm run dev

What to expect

- UI pages are in `src/app`.
- `src/components` contains a minimal, developer-focused dashboard: sidebar, topbar, agents list and agent controls.
- This frontend is intentionally UI-only; backend endpoints are expected to be provided by your Dockyard/Blueclaw services. The app will call the following endpoints (placeholders in repo return 501):
  - `GET /api/agents` to list agents
  - `POST /api/agents` to create agents
  - `POST /api/agents/:id/actions` to perform `start|stop|restart`
  - `GET /api/auth/status` to inspect auth state

Environment variables

- `NEXT_PUBLIC_DOCKYARD_URL` (optional): Base URL of your Dockyard backend. Used by `src/lib/api.ts` helpers (health, runAgent, fetchLogs).
- Privy Wallet: Wallet authentication is performed client-side using Privy (assumed configured in the browser). No server-side auth is implemented in this repo.

Run & development

- Install dependencies: `npm install`
- Run dev server: `npm run dev`

Notes

- All API routes included in `src/app/api` are placeholders returning HTTP 501 to avoid inventing backend logic. Wire real endpoints before using in production.
- Dark theme is enabled by default.
- ESLint and TypeScript strict mode are configured for developer workflows.

Notes

- This repo intentionally does not implement backend behavior. All API endpoints currently return HTTP 501 with an explanatory message.
- The interface is intentionally minimal and geared to developers who will wire backend logic.

If you want, I can:
- Add additional UI pages (logs, metrics) that call backend stubs
- Add tests for the UI
