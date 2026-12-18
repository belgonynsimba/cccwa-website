import { choir } from '../data/choir.js'
import { choirTimeline } from '../lib/events.js'
import { formatDate, formatTime } from '../lib/dates.js'
import { pageHref } from '../lib/links.js'
import { communityContact } from '../data/site.js'
import { telHref } from './Gathering.jsx'
import { ButtonLink } from './Link.jsx'
import CalendarLinks from './CalendarLinks.jsx'
import Icon from './Icon.jsx'

// Next scheduled choir appearance, picked automatically from choir.js.
export default function NextChoir({ headingLevel = 2, showScheduleLink = true }) {
  const H = `h${headingLevel}`
  const next = choirTimeline().upcoming[0]
  return (
    <article className="feature-card feature-card--light" aria-labelledby="next-choir-title">
      <p className="eyebrow eyebrow--plain">Next choir appearance</p>
      {next ? (
        <>
          <H id="next-choir-title" className="feature-card__title">
            <time dateTime={`${next.date}T${next.startTime}`}>{formatDate(next.date)}</time>
          </H>
          <ul className="feature-card__meta">
            <li><Icon name="clock" size={18} /><span>{formatTime(next.startTime)}{next.note ? ` · ${next.note}` : ''}</span></li>
            <li><Icon name="music" size={18} /><span>{choir.name}</span></li>
            <li><Icon name="pin" size={18} /><span>{next.location.name}</span></li>
          </ul>
          <CalendarLinks event={next} label={`the choir appearance on ${formatDate(next.date)}`} />
        </>
      ) : (
        <>
          <H id="next-choir-title" className="feature-card__title">No upcoming appearances listed</H>
          <p>For choir dates, contact {communityContact.name} at <a href={telHref}>{communityContact.phone}</a>.</p>
        </>
      )}
      {showScheduleLink && (
        <div className="btn-row">
          <ButtonLink href={`${pageHref('choir')}#schedule`} variant="secondary" icon="music">View choir schedule</ButtonLink>
        </div>
      )}
    </article>
  )
}
