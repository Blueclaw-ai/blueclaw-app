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
- Backend endpoints should be implemented externally. The app calls:
  - `GET /api/agents` to list agents
  - `POST /api/agents` to create agents
  - `POST /api/agents/:id/actions` to perform `start|stop|restart`
  - `GET /api/auth/status` to inspect auth state

Notes

- This repo intentionally does not implement backend behavior. All API endpoints currently return HTTP 501 with an explanatory message.
- The interface is intentionally minimal and geared to developers who will wire backend logic.

If you want, I can:
- Add additional UI pages (logs, metrics) that call backend stubs
- Add tests for the UI
