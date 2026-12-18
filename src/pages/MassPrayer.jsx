import { communityContact, gatheringPlace, sundayMass, weeklyGatherings } from '../data/site.js'
import { choir } from '../data/choir.js'
import { pageHref } from '../lib/links.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import NextMass from '../components/NextMass.jsx'
import NextChoir from '../components/NextChoir.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { ScheduleList } from '../components/Cards.jsx'
import { ScriptureBand } from '../components/Bands.jsx'
import { DirectionsLink, telHref } from '../components/Gathering.jsx'

const firstVisit = [
  {
    icon: 'clock',
    title: 'When',
    body: <>{sundayMass.title} is celebrated every Sunday at {sundayMass.displayTime}.</>,
  },
  {
    icon: 'pin',
    title: 'Where',
    body: <>{gatheringPlace.name}, {gatheringPlace.address}.</>,
    action: <DirectionsLink className="text-link" />,
  },
  {
    icon: 'alert',
    title: 'Before you come',
    body: <>{gatheringPlace.note}</>,
  },
  {
    icon: 'music',
    title: 'Hearing the choir',
    body: <>{choir.usualPattern.split('. ')[0]}. Check the choir schedule for exact dates and times.</>,
    action: <a className="text-link" href={`${pageHref('choir')}#schedule`}>Choir schedule<Icon name="arrow" size={16} /></a>,
  },
  {
    icon: 'phone',
    title: 'Questions?',
    body: <>Call {communityContact.name}, our community &amp; choir contact, at <a href={telHref}>{communityContact.phone}</a>.</>,
  },
]

export default function MassPrayer() {
  return (
    <>
      <PageHero
        eyebrow="Mass & prayer"
        title="Worship with us"
        intro={`Our community gathers for Sunday Mass every week at ${sundayMass.displayTime} at ${gatheringPlace.name} in Tacoma.`}
      />

      <Section id="first-visit" eyebrow="Plan your visit" title="Visiting for the first time?"
        intro="You are warmly welcome. Here is what to know before you come.">
        <div className="split split--top">
          <ul className="visit-list">
            {firstVisit.map((v) => (
              <li key={v.title} className="visit-list__item">
                <span className="icon-badge"><Icon name={v.icon} size={22} /></span>
                <div>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                  {v.action}
                </div>
              </li>
            ))}
          </ul>
          <div className="split__aside"><NextMass headingLevel={3} /></div>
        </div>
      </Section>

      <Section id="schedule" tone="cream" eyebrow="Weekly schedule" title="Mass, prayer & gatherings">
        <div className="split split--top">
          <Reveal className="split__text"><ScheduleList items={weeklyGatherings} /></Reveal>
          <Reveal className="split__aside" delay={120}><NextChoir headingLevel={3} /></Reveal>
        </div>
      </Section>

      <ScriptureBand />
    </>
  )
}
