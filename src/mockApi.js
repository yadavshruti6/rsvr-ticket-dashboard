// mockApi.js — a fake asynchronous API for the support ticket dashboard.
//
// It behaves like a tiny backend: data lives in an in-memory "database"
// (the `store` array below) and every call waits a short time, exactly like
// a real network request. Nothing here touches the network or localStorage,
// so the app works fully offline and resets to the three starting tickets
// on every page reload.

export const STATUSES = ['Open', 'In progress', 'Resolved']

// The three starting tickets, exactly as given in the brief.
const store = [
  { id: 101, title: 'Invoice PDF fails to download', status: 'Open' },
  { id: 102, title: 'Update billing contact', status: 'In progress' },
  { id: 103, title: 'Duplicate confirmation email', status: 'Resolved' },
]

// Counts how many times updateTicketStatus has been called in this page
// session. The FIRST status-update request is programmed to fail on
// purpose, so the failure is deterministic and easy to reproduce:
// reload the page, change any ticket's status once, and it will fail.
// Every attempt after the first one succeeds.
let updateAttempts = 0

// Small helper that waits `ms` milliseconds, like network latency.
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Fetch all tickets.
 * Resolves after ~700 ms with a fresh copy of the tickets, so the UI
 * can show a loading state while it waits.
 */
export async function fetchTickets() {
  await wait(700)
  // Return copies so the UI can never mutate the "server" data directly.
  return store.map((ticket) => ({ ...ticket }))
}

/**
 * Save a new status for one ticket.
 * - The very first call in a page session REJECTS with an error
 *   (simulating, for example, a dropped request / server 500).
 * - Later calls succeed after ~500 ms and update the stored ticket.
 */
export async function updateTicketStatus(id, newStatus) {
  await wait(500)

  updateAttempts += 1
  if (updateAttempts === 1) {
    throw new Error(
      'Could not save the status change (simulated network error on the first save attempt). Please try again.',
    )
  }

  const ticket = store.find((t) => t.id === id)
  if (!ticket) {
    throw new Error(`Ticket ${id} was not found.`)
  }
  ticket.status = newStatus
  return { ...ticket }
}
