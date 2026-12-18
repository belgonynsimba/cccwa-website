import { scripture } from '../data/site.js'
import { ArchOrnament, CrossMark } from './Ornaments.jsx'
import Reveal from './Reveal.jsx'

export function ScriptureBand() {
  return (
    <section className="scripture on-dark" aria-label="Scripture">
      <Reveal className="container container--narrow scripture__inner">
        <CrossMark size={22} className="scripture__cross" />
        <blockquote>
          <p>“{scripture.text}”</p>
          <footer><cite>{scripture.reference}</cite></footer>
        </blockquote>
      </Reveal>
    </section>
  )
}

export function CtaBand({ title, text, children }) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <ArchOrnament className="cta-band__ornament" />
      <Reveal className="container container--narrow cta-band__inner">
        <h2 id="cta-title">{title}</h2>
        {text && <p className="lead">{text}</p>}
        <div className="btn-row btn-row--center">{children}</div>
      </Reveal>
    </section>
  )
}
