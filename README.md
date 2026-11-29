# Support Ticket Dashboard
**Live demo:** https://yadavshruti6.github.io/rsvr-ticket-dashboard/

A small support ticket dashboard built with **React + Vite** for the RSVR
Technologies ReactJS Development Internship take-home task.

Tickets are loaded from a **mock asynchronous API** (`src/mockApi.js`) that
lives in the same project — no real backend is needed. The app shows a
loading state, lets you filter tickets by status, change a ticket's status
from the list, and demonstrates a reproducible failed save with retry.

## How to run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build
npm run preview
```

## How to reproduce the failed save

The mock API is programmed so that **the very first status-update request
in a page session always fails** — deterministically, not randomly:

1. Reload the page (this resets the mock API).
2. Wait for the three tickets to load.
3. Change any ticket's status using its dropdown (for example, change
   ticket #101 from "Open" to "In progress").
4. The save fails: a red error banner appears ("Could not save the status
   change…"), and the ticket **keeps showing its last successfully saved
   status** ("Open"). The failed value is not applied.

## How to verify the retry

1. After the failed save above, click the **"Retry save"** button in the
   error banner.
2. The same change is attempted again — this time it succeeds.
3. The ticket now shows the new status, and switching the status filter
   (for example to "In progress") shows the ticket under its new status.

Reloading the page resets the demo: the first save will fail again, and
later saves will succeed.

## Keyboard use

All controls are native buttons and selects with visible focus rings:
Tab to move between the filter buttons, each ticket's status dropdown and
the Retry button; use arrow keys inside a dropdown and Enter/Space to
activate buttons.

## AI use disclosure

AI tools assisted with scaffolding and boilerplate for this project (project
setup, component structure and styling). The loading state, filters, failed
save and retry behaviour were verified with automated checks — 24/24 checks
passing (see `src/mockApi.js` and `src/App.jsx` for the behaviour).

## What I would finish next

- Persist ticket changes (for example with `localStorage` or a real API)
  so a reload keeps the saved statuses.
- Add a search box and a "new ticket" form.
- Add unit tests for the mock API and the status-change flow.
- Show a small "last saved at" timestamp per ticket.

---

Built by Shruti Yadav — B.Tech ECE, IIIT Kota (2027).
