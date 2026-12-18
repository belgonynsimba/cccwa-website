import { gatheringPlace, sundayMass } from '../data/site.js'
import { formatDate, nextWeekly } from '../lib/dates.js'
import { DirectionsLink } from './Gathering.jsx'
import { ButtonLink } from './Link.jsx'
import Icon from './Icon.jsx'

// "Next Sunday Mass" card, computed from the confirmed weekly schedule.
export default function NextMass({ compact = false }) {
  const next = nextWeekly(sundayMass)
  const loc = sundayMass.location
  return (
    <article className={`next-mass on-dark${compact ? ' next-mass--compact' : ''}`} aria-labelledby="next-mass-title">
      <p className="eyebrow" id="next-mass-title">{next.isToday ? 'Mass today' : 'Next Sunday Mass'}</p>
      <p className="next-mass__date">
        <time dateTime={`${next.date}T${sundayMass.time}`}>{formatDate(next.date)}</time>
      </p>
      <ul className="next-mass__meta">
        <li><Icon name="clock" size={18} />{sundayMass.displayTime} · {sundayMass.languages}</li>
        <li><Icon name="pin" size={18} /><span>{loc.name}<br />{loc.address}</span></li>
        <li className="next-mass__note"><Icon name="alert" size={18} /><span>{gatheringPlace.note}</span></li>
      </ul>
      <div className="btn-row">
        <DirectionsLink />
        {!compact && <ButtonLink to="mass" variant="light">Mass &amp; prayer times</ButtonLink>}
      </div>
    </article>
  )
}
