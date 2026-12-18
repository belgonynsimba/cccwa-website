import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import { pageHref } from '../lib/links.js'
import { communityContact } from '../data/site.js'
import { telHref } from './Gathering.jsx'

export function ValueCards({ values }) {
  return (
    <ul className="value-grid">
      {values.map((v, i) => (
        <Reveal as="li" className="value-card" key={v.title} delay={i * 80}>
          <span className="icon-badge"><Icon name={v.icon} size={26} /></span>
          <h3>{v.title}</h3>
          <p>{v.text}</p>
        </Reveal>
      ))}
    </ul>
  )
}

export function MinistryCard({ ministry, detailed = false, headingLevel = 3 }) {
  const H = `h${headingLevel}`
  return (
    <article className={`ministry-card${detailed ? ' ministry-card--detailed' : ''}`} id={detailed ? ministry.id : undefined}>
      <span className="icon-badge icon-badge--dark"><Icon name={ministry.icon} size={24} /></span>
      <H className="ministry-card__title">{ministry.title}</H>
      <p>{ministry.desc}</p>
      {detailed && (
        <p className="ministry-card__when"><Icon name="clock" size={18} /><span>{ministry.participation}</span></p>
      )}
      {detailed && ministry.contactPerson && (
        <p className="ministry-card__contact">
          <Icon name="phone" size={18} />
          <span>To join the choir, contact {communityContact.name} at <a href={telHref}>{communityContact.phone}</a>.</span>
        </p>
      )}
      {detailed && ministry.media && (
        <a className="text-link ministry-card__media" href={ministry.media.href}>
          <Icon name="music" size={16} />{ministry.media.label}
        </a>
      )}
      <a
        className="text-link"
        href={ministry.id === 'choir' && !detailed ? pageHref('choir') : detailed ? pageHref('join', { ministry: ministry.id }) : `${pageHref('ministries')}#${ministry.id}`}
      >
        {detailed ? <>Get involved<span className="visually-hidden"> in the {ministry.title}</span></> : <>Learn more<span className="visually-hidden"> about the {ministry.title}</span></>}
        <Icon name="arrow" size={16} />
      </a>
    </article>
  )
}

export function ScheduleList({ items }) {
  return (
    <ul className="schedule">
      {items.map((g) => (
        <li className="schedule__item" key={g.title}>
          <span className="icon-badge"><Icon name={g.icon} size={24} /></span>
          <div>
            <h3>{g.title}</h3>
            <p className="schedule__when">{g.when}</p>
            <p>{g.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function EmptyState({ icon = 'calendar', title, headingLevel = 3, children }) {
  const H = `h${headingLevel}`
  return (
    <div className="empty-state">
      <span className="icon-badge"><Icon name={icon} size={26} /></span>
      <H>{title}</H>
      {children}
    </div>
  )
}
