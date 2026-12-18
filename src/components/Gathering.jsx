import { communityContact, gatheringPlace } from '../data/site.js'
import { directionsUrl } from '../lib/dates.js'
import { ButtonLink } from './Link.jsx'
import Icon from './Icon.jsx'

export const telHref = `tel:${communityContact.tel}`

export function DirectionsLink({ className = 'btn btn--primary', label = 'Get Directions' }) {
  return (
    <a className={className} href={directionsUrl(gatheringPlace)} target="_blank" rel="noopener">
      <Icon name="directions" size={18} />
      <span>{label}</span>
      <span className="visually-hidden"> to {gatheringPlace.name} (opens in a new tab)</span>
    </a>
  )
}

// Usual gathering location with directions and the "please confirm" note.
export function LocationCard({ headingLevel = 3, eyebrow = 'Usual gathering location' }) {
  const H = `h${headingLevel}`
  return (
    <article className="info-card">
      <span className="icon-badge icon-badge--dark"><Icon name="pin" size={24} /></span>
      <div className="info-card__body">
        <p className="eyebrow eyebrow--plain">{eyebrow}</p>
        <H className="info-card__title">{gatheringPlace.name}</H>
        <address className="info-card__address">{gatheringPlace.address}</address>
        <p className="info-card__note"><Icon name="alert" size={18} /><span>{gatheringPlace.note}</span></p>
        <div className="btn-row">
          <DirectionsLink />
        </div>
      </div>
    </article>
  )
}

// Community & choir contact person with a tap-to-call link.
export function ContactCard({ headingLevel = 3, note = communityContact.note, showButton = true }) {
  const H = `h${headingLevel}`
  return (
    <article className="info-card">
      <span className="icon-badge icon-badge--dark"><Icon name="phone" size={24} /></span>
      <div className="info-card__body">
        <p className="eyebrow eyebrow--plain">{communityContact.role}</p>
        <H className="info-card__title">{communityContact.name}</H>
        <p className="info-card__phone"><a href={telHref}>{communityContact.phone}</a></p>
        <p className="info-card__email"><a href={`mailto:${communityContact.email}`}>{communityContact.email}</a></p>
        <p className="info-card__text">{note}</p>
        {showButton && (
          <div className="btn-row">
            <ButtonLink href={telHref} variant="secondary" icon="phone">
              Call {communityContact.name.split(' ')[0]}
            </ButtonLink>
          </div>
        )}
      </div>
    </article>
  )
}
