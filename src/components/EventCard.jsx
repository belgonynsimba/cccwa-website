import {
  canAddToCalendar, dateParts, directionsUrl, formatDate, formatTime, googleCalendarUrl,
  hasConfirmedLocation, icsDataUrl,
} from '../lib/dates.js'
import Icon from './Icon.jsx'

export default function EventCard({ event, past = false, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  const d = dateParts(event.date)
  const time = [formatTime(event.startTime), formatTime(event.endTime)].filter(Boolean).join(' – ')
  const loc = event.location
  return (
    <article className={`event-card${past ? ' event-card--past' : ''}`}>
      <div className="event-card__date" aria-hidden="true">
        <span className="event-card__day">{d.day}</span>
        <span className="event-card__month">{d.month}</span>
        <span className="event-card__year">{d.year}</span>
      </div>
      <div className="event-card__body">
        {event.category && <p className="tag">{event.category}</p>}
        <H className="event-card__title">{event.title}</H>
        <ul className="event-card__meta">
          <li><Icon name="calendar" size={18} /><time dateTime={event.date}>{formatDate(event.date)}</time></li>
          {time && <li><Icon name="clock" size={18} />{time}</li>}
          {loc && <li><Icon name="pin" size={18} />{[loc.name, loc.address].filter(Boolean).join(', ')}</li>}
        </ul>
        {event.description && <p>{event.description}</p>}
        {!past && (canAddToCalendar(event) || hasConfirmedLocation(loc)) && (
          <div className="event-card__actions">
            {canAddToCalendar(event) && (
              <>
                <a className="text-link" href={googleCalendarUrl(event)} rel="noopener" target="_blank">
                  <Icon name="calendar-plus" size={16} />Google Calendar<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
                <a className="text-link" href={icsDataUrl(event)} download={`${event.id}.ics`}>
                  <Icon name="calendar-plus" size={16} />Apple / Outlook (.ics)
                </a>
              </>
            )}
            {hasConfirmedLocation(loc) && (
              <a className="text-link" href={directionsUrl(loc)} rel="noopener" target="_blank">
                <Icon name="directions" size={16} />Directions<span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
