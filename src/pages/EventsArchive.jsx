import { events } from '../data/site.js'
import { splitEvents } from '../lib/dates.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import EventCard from '../components/EventCard.jsx'
import { ButtonLink } from '../components/Link.jsx'
import { EmptyState } from '../components/Cards.jsx'

export default function EventsArchive() {
  const { past } = splitEvents(events)
  return (
    <>
      <PageHero eyebrow="Events archive" title="Past events" intro="A record of celebrations and gatherings our community has shared.">
        <ButtonLink to="events" variant="light" icon="prev">Back to upcoming events</ButtonLink>
      </PageHero>
      <Section id="past" eyebrow="Archive" title="Earlier events">
        {past.length ? (
          <div className="event-list">{past.map((e) => <EventCard key={e.id} event={e} past />)}</div>
        ) : (
          <EmptyState icon="archive" title="No past events in the archive yet">
            <p>Events will be kept here after they take place.</p>
          </EmptyState>
        )}
      </Section>
    </>
  )
}
