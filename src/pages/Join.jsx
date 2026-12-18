import { forms } from '../config.js'
import { about, gatheringPlace, sundayMass } from '../data/site.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import JoinForm from '../components/JoinForm.jsx'
import Icon from '../components/Icon.jsx'
import { ButtonLink } from '../components/Link.jsx'
import { ContactCard, LocationCard } from '../components/Gathering.jsx'

const steps = [
  { icon: 'user-plus', title: 'Register', text: 'Share your name and how to reach you. Let us know which ministries interest you.' },
  { icon: 'pin', title: 'Confirm before you come', text: `We usually gather at ${gatheringPlace.name} in Tacoma. Please confirm the location and schedule before attending.` },
  { icon: 'cross', title: 'Join us for Mass', text: `Sunday Mass is at ${sundayMass.displayTime} in ${sundayMass.languages}, followed by fellowship.` },
]

export default function Join() {
  return (
    <>
      <PageHero eyebrow="Join our community" title="You are warmly welcome here" intro={about.paragraphs[2]} />

      <Section id="how" eyebrow="Getting started" title="How to join" center>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step__num" aria-hidden="true">{i + 1}</span>
              <span className="icon-badge"><Icon name={s.icon} size={24} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="visit" eyebrow="Plan your visit" title="Where we gather">
        <div className="info-grid">
          <LocationCard />
          <ContactCard />
        </div>
      </Section>

      <Section id="register" tone="cream" eyebrow="Registration" title="Register with the community" narrow>
        {forms.registrationUrl ? (
          <div className="center-text">
            <p className="lead">Registration is handled through our online registration form.</p>
            <ButtonLink href={forms.registrationUrl} variant="primary" arrow rel="noopener" target="_blank">
              Open the registration form<span className="visually-hidden"> (opens in a new tab)</span>
            </ButtonLink>
          </div>
        ) : (
          <JoinForm />
        )}
      </Section>
    </>
  )
}
