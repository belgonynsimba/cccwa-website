import { gatheringPlace, sundayMass } from '../data/site.js'
import { formatDate, nextWeekly } from '../lib/dates.js'
import { DirectionsLink } from './Gathering.jsx'
import Icon from './Icon.jsx'

// Weekly community Mass: every Sunday at 11:00 AM, with the next date.
export default function NextMass({ headingLevel = 2 }) {
  const H = `h${headingLevel}`
  const next = nextWeekly(sundayMass)
  return (
    <article className="feature-card feature-card--dark on-dark" aria-labelledby="weekly-mass-title">
      <p className="eyebrow eyebrow--plain">Weekly Mass</p>
      <H id="weekly-mass-title" className="feature-card__title">Every Sunday at {sundayMass.displayTime}</H>
      <ul className="feature-card__meta">
        <li>
          <Icon name="calendar" size={18} />
          <span>{next.isToday ? 'Today' : 'Next'}: <time dateTime={`${next.date}T${sundayMass.time}`}>{formatDate(next.date)}</time></span>
        </li>
        <li><Icon name="pin" size={18} /><span>{gatheringPlace.name}<br />{gatheringPlace.address}</span></li>
        <li className="feature-card__note"><Icon name="alert" size={18} /><span>{gatheringPlace.note}</span></li>
      </ul>
      <div className="btn-row">
        <DirectionsLink />
      </div>
    </article>
  )
}
