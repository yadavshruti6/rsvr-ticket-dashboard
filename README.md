# Support Ticket Dashboard

A small support ticket dashboard built with **React + Vite** for the RSVR Technologies ReactJS Development Internship take-home task.

**Live demo:** https://yadavshruti6.github.io/rsvr-ticket-dashboard/

![Screenshot](docs/screenshots/rsvr-ticket-dashboard-screenshot.png)

## What it does

Tickets are loaded from a **mock asynchronous API** (`src/mockApi.js`) that lives in the same project — no real backend is needed. The app shows a loading state, lets you filter tickets by status, change a ticket's status from the list, and demonstrates a reproducible failed save with retry.

## Features

- Ticket list with loading state
- Filter tickets by status (All / Open / In progress / Resolved)
- Change a ticket's status from the list
- Deterministic failed save on the first status update, with a retry button
- Keyboard-accessible controls (native buttons and selects with visible focus rings)

## Tech stack

- React + Vite
- JavaScript (mock async API in `src/mockApi.js`)

## How to run

```bash
git clone https://github.com/yadavshruti6/rsvr-ticket-dashboard.git
cd rsvr-ticket-dashboard
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

```bash
npm run build     # production build
npm run preview   # preview the production build
```

## How to reproduce the failed save

The mock API is programmed so that **the very first status-update request in a page session always fails** — deterministically, not randomly:

1. Reload the page (this resets the mock API).
2. Wait for the three tickets to load.
3. Change any ticket's status using its dropdown (for example, change ticket #101 from "Open" to "In progress").
4. The save fails: a red error banner appears ("Could not save the status change…"), and the ticket **keeps showing its last successfully saved status** ("Open"). The failed value is not applied.

## How to verify the retry

1. After the failed save above, click the **"Retry save"** button in the error banner.
2. The same change is attempted again — this time it succeeds.
3. The ticket now shows the new status, and switching the status filter (for example to "In progress") shows the ticket under its new status.

Reloading the page resets the demo: the first save will fail again, and later saves will succeed.

## AI use disclosure

AI tools assisted with scaffolding and boilerplate for this project (project setup, component structure and styling). The loading state, filters, failed save and retry behaviour were verified with automated checks — 24/24 checks passing (see `src/mockApi.js` and `src/App.jsx` for the behaviour).

## What I would finish next

- Persist ticket changes (for example with `localStorage` or a real API) so a reload keeps the saved statuses.
- Add a search box and a "new ticket" form.
- Add unit tests for the mock API and the status-change flow.
- Show a small "last saved at" timestamp per ticket.

## Author

Built by **Shruti Yadav** — B.Tech ECE, IIIT Kota (Class of 2027). [GitHub](https://github.com/yadavshruti6) · [LinkedIn](https://www.linkedin.com/in/shruti-yadav-57108a2a3/)
