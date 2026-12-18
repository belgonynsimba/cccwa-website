import { ministries } from '../data/site.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { ButtonLink } from '../components/Link.jsx'
import { CtaBand } from '../components/Bands.jsx'
import { MinistryCard } from '../components/Cards.jsx'

export default function Ministries() {
  return (
    <>
      <PageHero
        eyebrow="Serve & belong"
        title="Our Ministries"
        intro="From the choir to Bible study, our ministries are where faith becomes friendship and service. Everyone is welcome to take part."
      />
      <Section id="all-ministries" eyebrow="Get involved" title="Find your place" center>
        <div className="card-grid">
          {ministries.map((m, i) => (
            <Reveal key={m.id} delay={(i % 3) * 80}><MinistryCard ministry={m} detailed /></Reveal>
          ))}
        </div>
      </Section>
      <CtaBand title="Not sure where to start?" text="Tell us a little about yourself and we will help you find the right ministry.">
        <ButtonLink to="join" variant="primary" arrow>Join Our Community</ButtonLink>
        <ButtonLink to="contact" variant="secondary">Contact Us</ButtonLink>
      </CtaBand>
    </>
  )
}
