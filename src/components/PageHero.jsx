import { ArchOrnament } from './Ornaments.jsx'

// Banner at the top of each inner page.
export default function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="page-hero on-dark">
      <ArchOrnament className="page-hero__ornament" />
      <div className="container page-hero__inner">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {intro && <p className="page-hero__intro">{intro}</p>}
        {children && <div className="btn-row">{children}</div>}
      </div>
    </section>
  )
}
