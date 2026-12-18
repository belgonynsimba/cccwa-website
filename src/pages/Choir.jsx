import { choir } from '../data/choir.js'
import { galleryAlbums, sundayMass } from '../data/site.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import NextChoir from '../components/NextChoir.jsx'
import ChoirSchedule from '../components/ChoirSchedule.jsx'
import Gallery from '../components/Gallery.jsx'
import Icon from '../components/Icon.jsx'
import { ButtonLink } from '../components/Link.jsx'
import { ContactCard } from '../components/Gathering.jsx'

export default function Choir() {
  const choirAlbum = galleryAlbums.filter((a) => a.id === 'choir').map((a) => ({ ...a, title: 'Hear the choir', contactPerson: false }))
  return (
    <>
      <PageHero eyebrow="Ministries" title={choir.name} intro={choir.purpose}>
        <ButtonLink href="#schedule" variant="primary" icon="calendar">2027 schedule</ButtonLink>
        <ButtonLink href="#join-choir" variant="light" icon="phone">Join the choir</ButtonLink>
      </PageHero>

      <Section id="about-choir" eyebrow="When the choir sings" title="Choir appearances & weekly Mass">
        <div className="split split--top">
          <div className="split__text prose">
            <p>Our community gathers for {sundayMass.title} every Sunday at {sundayMass.displayTime}.</p>
            <p>{choir.usualPattern}</p>
            <p className="info-callout">
              <Icon name="alert" size={18} />
              <span>Choir appearances follow their own schedule, including some Saturday evenings and different Mass times. Please check the date and time below rather than assuming the 11:00 AM Sunday Mass.</span>
            </p>
          </div>
          <div className="split__aside"><NextChoir showScheduleLink={false} /></div>
        </div>
      </Section>

      <Section id="schedule" tone="cream" eyebrow="Our Lady Queen of Heaven" title="2027 choir schedule"
        intro="All times are local to Washington State (Pacific time). Past appearances move to the archive automatically.">
        <ChoirSchedule />
      </Section>

      <Section id="join-choir" eyebrow="Sing with us" title="Join the choir">
        <div className="info-grid">
          <div className="prose">
            <p>{choir.rehearsals}</p>
            <p>New voices are welcome. To ask about joining, contact our community &amp; choir contact.</p>
          </div>
          <ContactCard note="Contact Belgony about choir participation or community information." />
        </div>
      </Section>

      <Section id="choir-videos" tone="cream">
        <Gallery albums={choirAlbum} />
      </Section>
    </>
  )
}
