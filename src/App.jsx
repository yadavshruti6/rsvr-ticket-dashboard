import { useEffect, useState } from 'react'
import { fetchTickets, updateTicketStatus, STATUSES } from './mockApi.js'
import './App.css'

const FILTERS = ['All', ...STATUSES]

export default function App() {
  // `tickets` always holds the LAST SUCCESSFULLY SAVED state. A failed
  // save never touches it, so the list keeps showing the saved status.
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [filter, setFilter] = useState('All')

  // Id of the ticket whose status is currently being saved (shows "Saving…").
  const [savingId, setSavingId] = useState(null)
  // Details of a save that failed: which ticket, and which status the user
  // tried to set. Kept so the Retry button can attempt the same change.
  const [failedSave, setFailedSave] = useState(null)

  // Load the tickets once, from the mock async API.
  useEffect(() => {
    let cancelled = false
    fetchTickets()
      .then((data) => {
        if (!cancelled) {
          setTickets(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError('Could not load the tickets. Please reload the page.')
          setLoading(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Try to save a new status for a ticket. On success the saved list is
  // updated; on failure the saved list is left untouched and the error
  // (with a Retry button) is shown for that ticket.
  async function handleStatusChange(ticket, newStatus) {
    if (newStatus === ticket.status) return
    setSavingId(ticket.id)
    setFailedSave(null)
    try {
      const saved = await updateTicketStatus(ticket.id, newStatus)
      setTickets((prev) =>
        prev.map((t) => (t.id === saved.id ? saved : t)),
      )
    } catch (err) {
      setFailedSave({
        ticketId: ticket.id,
        attemptedStatus: newStatus,
        message: err.message,
      })
    } finally {
      setSavingId(null)
    }
  }

  // Retry the exact change that failed last time.
  function handleRetry() {
    if (!failedSave) return
    const ticket = tickets.find((t) => t.id === failedSave.ticketId)
    if (ticket) handleStatusChange(ticket, failedSave.attemptedStatus)
  }

  const visibleTickets =
    filter === 'All'
      ? tickets
      : tickets.filter((ticket) => ticket.status === filter)

  return (
    <main className="dashboard">
      <h1>Support Ticket Dashboard</h1>
      <p className="subtitle">
        ReactJS Development Internship — take-home task (RSVR Technologies)
      </p>

      {loading && (
        <p className="loading" aria-live="polite">
          Loading tickets…
        </p>
      )}

      {loadError && (
        <p className="error" role="alert">
          {loadError}
        </p>
      )}

      {!loading && !loadError && (
        <>
          {/* Status filter — native buttons, keyboard accessible, the
              active filter is announced via aria-pressed. */}
          <div
            className="filters"
            role="group"
            aria-label="Filter tickets by status"
          >
            {FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                className={filter === status ? 'filter-btn active' : 'filter-btn'}
                aria-pressed={filter === status}
                onClick={() => setFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Save failure banner: error message + Retry. The ticket list
              below still shows the last successfully saved status. */}
          {failedSave && (
            <div className="error" role="alert">
              <p>{failedSave.message}</p>
              <p>
                Ticket #{failedSave.ticketId} still shows its last saved
                status. The change to “{failedSave.attemptedStatus}” was not
                saved.
              </p>
              <button type="button" onClick={handleRetry}>
                Retry save
              </button>
            </div>
          )}

          {visibleTickets.length === 0 ? (
            <p className="empty" aria-live="polite">
              No tickets with status “{filter}”.
            </p>
          ) : (
            <ul className="ticket-list">
              {visibleTickets.map((ticket) => (
                <li key={ticket.id} className="ticket">
                  <div className="ticket-info">
                    <span className="ticket-id">#{ticket.id}</span>
                    <span className="ticket-title">{ticket.title}</span>
                    <span
                      className={`badge badge-${ticket.status
                        .toLowerCase()
                        .replace(' ', '-')}`}
                    >
                      {ticket.status}
                    </span>
                  </div>

                  {/* Native <select> with a real <label>: fully usable
                      with Tab / arrow keys / Enter, and announced by
                      screen readers. */}
                  <label className="status-control">
                    Change status for ticket #{ticket.id}
                    <select
                      value={ticket.status}
                      disabled={savingId === ticket.id}
                      onChange={(e) =>
                        handleStatusChange(ticket, e.target.value)
                      }
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </label>

                  {savingId === ticket.id && (
                    <span className="saving" aria-live="polite">
                      Saving…
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  )
}
