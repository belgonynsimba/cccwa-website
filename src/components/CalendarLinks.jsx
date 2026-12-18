import { canAddToCalendar, googleCalendarUrl, icsDataUrl } from '../lib/dates.js'
import Icon from './Icon.jsx'

// "Add to Calendar" links for one event. Rendered only when the event has a
// confirmed start, length/end and address. `label` names the event for
// screen-reader users when several links appear on one page.
export default function CalendarLinks({ event, label = event.title, className = 'calendar-links' }) {
  if (!canAddToCalendar(event)) return null
  return (
    <div className={className}>
      <a className="text-link" href={googleCalendarUrl(event)} target="_blank" rel="noopener">
        <Icon name="calendar-plus" size={16} />Google Calendar
        <span className="visually-hidden"> — add {label} (opens in a new tab)</span>
      </a>
      <a className="text-link" href={icsDataUrl(event)} download={`${event.id}.ics`}>
        <Icon name="calendar-plus" size={16} />Apple / Outlook (.ics)
        <span className="visually-hidden"> — add {label}</span>
      </a>
    </div>
  )
}
