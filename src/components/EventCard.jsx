import { dateParts, directionsUrl, formatDate, formatTime, hasConfirmedLocation } from '../lib/dates.js'
import CalendarLinks from './CalendarLinks.jsx'
import Icon from './Icon.jsx'

export default function EventCard({ event, past = false, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  const d = dateParts(event.date)
  // Show only confirmed times: the start, and the end if one was given.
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
        {event.kind !== 'choir' && event.description && <p>{event.description}</p>}
        {!past && (
          <div className="event-card__actions">
            <CalendarLinks event={event} label={`${event.title}, ${formatDate(event.date)}`} className="calendar-links" />
            {hasConfirmedLocation(loc) && (
              <a className="text-link" href={directionsUrl(loc)} rel="noopener" target="_blank">
                <Icon name="directions" size={16} />Directions<span className="visually-hidden"> to {loc.name} (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
