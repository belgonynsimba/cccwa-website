import { choirTimeline } from '../lib/events.js'
import { formatDate, formatTime } from '../lib/dates.js'
import CalendarLinks from './CalendarLinks.jsx'

// Full choir schedule from choir.js: upcoming appearances (next one marked)
// and an archive of past appearances.
function Rows({ items, past = false, nextId }) {
  return items.map((a) => (
    <tr key={a.id} className={a.id === nextId ? 'is-next' : undefined}>
      <th scope="row">
        <time dateTime={a.date}>{formatDate(a.date)}</time>
        {a.id === nextId && <span className="badge">Next</span>}
      </th>
      <td><time dateTime={`${a.date}T${a.startTime}`}>{formatTime(a.startTime)}</time></td>
      <td>{a.note ?? '—'}</td>
      {!past && <td><CalendarLinks event={a} label={`the choir appearance on ${formatDate(a.date)}`} className="calendar-links calendar-links--table" /></td>}
    </tr>
  ))
}

export default function ChoirSchedule() {
  const { upcoming, past } = choirTimeline()
  return (
    <>
      {upcoming.length > 0 ? (
        <div className="table-wrap" role="region" aria-labelledby="choir-upcoming-caption" tabIndex={0}>
          <table className="schedule-table">
            <caption id="choir-upcoming-caption">Upcoming choir appearances at Our Lady Queen of Heaven (Pacific time)</caption>
            <thead><tr><th scope="col">Date</th><th scope="col">Time</th><th scope="col">Notes</th><th scope="col">Add to calendar</th></tr></thead>
            <tbody><Rows items={upcoming} nextId={upcoming[0].id} /></tbody>
          </table>
        </div>
      ) : (
        <p className="lead">There are no upcoming choir appearances on the schedule.</p>
      )}
      {past.length > 0 && (
        <details className="archive">
          <summary>Past appearances ({past.length})</summary>
          <div className="table-wrap">
            <table className="schedule-table schedule-table--past">
              <caption className="visually-hidden">Past choir appearances</caption>
              <thead><tr><th scope="col">Date</th><th scope="col">Time</th><th scope="col">Notes</th></tr></thead>
              <tbody><Rows items={past} past /></tbody>
            </table>
          </div>
        </details>
      )}
    </>
  )
}
