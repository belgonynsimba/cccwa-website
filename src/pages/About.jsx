import { about, photos, scripture, site, sundayMass, values } from '../data/site.js'
import Photo from '../components/Photo.jsx'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { ButtonLink } from '../components/Link.jsx'
import { pageHref } from '../lib/links.js'
import { CtaBand } from '../components/Bands.jsx'
import { ValueCards } from '../components/Cards.jsx'
import { CrossMark } from '../components/Ornaments.jsx'

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={about.heading} intro={site.intro} />

      <Section id="mission" eyebrow="Our mission" title="A spiritual home in Washington State">
        <div className="split">
          <Reveal className="split__text prose">
            <p>{about.paragraphs[1]}</p>
          </Reveal>
          <Reveal className="split__aside" delay={120}>
            <figure className="verse-card">
              <CrossMark size={28} className="verse-card__cross" />
              <blockquote><p>“{scripture.text}”</p></blockquote>
              <figcaption>— {scripture.reference}</figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      <Section id="identity" tone="cream" eyebrow="Catholic identity" title="Rooted in the universal Catholic faith" center
        intro={`We gather each Sunday for Mass at ${sundayMass.displayTime}, and our choir sings hymns in French, Lingala, and Swahili — honoring Congolese tradition within the life of the Church.`}>
        <ValueCards values={values} />
      </Section>

      <Section id="story" eyebrow="Our story" title="A family far from home">
        <div className="split">
          <Reveal className="split__text prose">
            <p>{about.paragraphs[0]}</p>
            <p>{about.paragraphs[2]}</p>
          </Reveal>
          <Reveal className="split__aside" delay={120}><Photo photo={photos.afterMass} /></Reveal>
        </div>
      </Section>

      <CtaBand title="Come and see" text="Join us for Sunday Mass and fellowship, or reach out with any questions.">
        <ButtonLink href={`${pageHref('mass')}#first-visit`} variant="primary" arrow>Plan your visit</ButtonLink>
        <ButtonLink to="contact" variant="secondary">Contact Us</ButtonLink>
      </CtaBand>
    </>
  )
}
