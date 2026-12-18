import { Divider } from './Ornaments.jsx'

// tone: light | cream | dark.  Heading levels default to h2.
export default function Section({ id, tone = 'light', eyebrow, title, intro, center = false, narrow = false, children, labelledBy }) {
  const headingId = labelledBy ?? (id ? `${id}-title` : undefined)
  return (
    <section
      id={id}
      className={`section section--${tone}${tone === 'dark' ? ' on-dark' : ''}`}
      aria-labelledby={title ? headingId : undefined}
    >
      <div className={`container${narrow ? ' container--narrow' : ''}`}>
        {title && (
          <header className={`section-heading${center ? ' section-heading--center' : ''}`}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id={headingId}>{title}</h2>
            {center && <Divider />}
            {intro && <p className="lead">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
