import { sundayMass, weeklyGatherings } from '../data/site.js'
import { ContactCard, LocationCard } from '../components/Gathering.jsx'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import NextMass from '../components/NextMass.jsx'
import Reveal from '../components/Reveal.jsx'
import { ScheduleList } from '../components/Cards.jsx'
import { ScriptureBand } from '../components/Bands.jsx'

export default function MassPrayer() {
  return (
    <>
      <PageHero
        eyebrow="Mass & prayer"
        title="Worship with us"
        intro={`Sunday Mass is celebrated every week at ${sundayMass.displayTime} in ${sundayMass.languages}.`}
      />

      <Section id="schedule" eyebrow="Weekly schedule" title="Mass, prayer & gatherings">
        <div className="split split--top">
          <Reveal className="split__text"><ScheduleList items={weeklyGatherings} /></Reveal>
          <Reveal className="split__aside" delay={120}><NextMass compact /></Reveal>
        </div>
      </Section>

      <Section id="location" tone="cream" eyebrow="Location" title="Where we gather">
        <div className="info-grid">
          <LocationCard headingLevel={3} />
          <ContactCard />
        </div>
      </Section>

      <ScriptureBand />
    </>
  )
}
