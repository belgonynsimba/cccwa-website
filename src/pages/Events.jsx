import { announcements } from '../data/site.js'
import { formatDate } from '../lib/dates.js'
import { allEvents } from '../lib/events.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import EventCard from '../components/EventCard.jsx'
import Icon from '../components/Icon.jsx'
import { ButtonLink } from '../components/Link.jsx'
import { pageHref } from '../lib/links.js'
import { EmptyState } from '../components/Cards.jsx'

export default function Events() {
  const { upcoming, past } = allEvents()
  return (
    <>
      <PageHero eyebrow="Events & announcements" title="What's happening" intro="Upcoming celebrations, gatherings, and news from our community." />

      {announcements.length > 0 && (
        <Section id="announcements" tone="cream" eyebrow="News" title="Announcements">
          <ul className="announcements">
            {[...announcements].sort((a, b) => b.date.localeCompare(a.date)).map((a) => (
              <li key={a.id} className="announcement">
                <time dateTime={a.date}>{formatDate(a.date)}</time>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="upcoming" eyebrow="Coming up" title="Upcoming events">
        {upcoming.length ? (
          <div className="event-list">{upcoming.map((e) => <EventCard key={e.id} event={e} />)}</div>
        ) : (
          <EmptyState title="No special events are posted right now">
            <p>Sunday Mass is celebrated every Sunday at 11:00 AM. New events will be announced here.</p>
            <div className="btn-row btn-row--center">
              <ButtonLink to="mass" variant="secondary">See the weekly schedule</ButtonLink>
            </div>
          </EmptyState>
        )}
        <p className="section-actions">
          <a className="text-link" href={pageHref('archive')}>
            <Icon name="archive" size={18} />Browse past events{past.length ? ` (${past.length})` : ''}
          </a>
        </p>
      </Section>
    </>
  )
}
