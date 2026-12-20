import { about, communityContact, homeWelcome, ministries, photos, values } from '../data/site.js'
import { choir } from '../data/choir.js'
import { allEvents } from '../lib/events.js'
import { pageHref } from '../lib/links.js'
import { ButtonLink } from '../components/Link.jsx'
import { ArchOrnament, CrossMark } from '../components/Ornaments.jsx'
import { telHref } from '../components/Gathering.jsx'
import NextMass from '../components/NextMass.jsx'
import NextChoir from '../components/NextChoir.jsx'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import EventCard from '../components/EventCard.jsx'
import Photo from '../components/Photo.jsx'
import { EmptyState, MinistryCard, ValueCards } from '../components/Cards.jsx'
import Icon from '../components/Icon.jsx'

const invitations = [
  {
    icon: 'user-plus',
    title: 'Join our community',
    text: 'Register with us and tell us which ministries interest you.',
    link: { to: 'join', label: 'Join Us' },
  },
  {
    icon: 'handshake',
    title: 'Volunteer & support',
    text: 'Share your time and talents, or ask how you can support the community.',
    link: { to: 'support', label: 'Ways to help' },
  },
  {
    icon: 'phone',
    title: 'Contact us',
    text: `Questions about Mass or the choir? Call ${communityContact.name}.`,
    link: { href: telHref, label: communityContact.phone },
  },
]

export default function Home() {
  const { upcoming } = allEvents()
  return (
    <>
      {/* 1. Welcome + main photograph */}
      <section className="hero on-dark" aria-labelledby="hero-title">
        <ArchOrnament className="hero__ornament" />
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="eyebrow">{homeWelcome.eyebrow}</p>
            <h1 id="hero-title" className="hero__title">
              {homeWelcome.headline.map(([lead, word]) => (
                <span key={word} className="hero__title-line">{lead}<em>{word}</em></span>
              ))}
            </h1>
            <p className="hero__lead">{homeWelcome.body}</p>
            <p className="hero__invite">{homeWelcome.invitation}</p>
            <div className="btn-row">
              <ButtonLink href={`${pageHref('mass')}#first-visit`} variant="primary" icon="pin">Plan Your Visit</ButtonLink>
              <ButtonLink href={`${pageHref('choir')}#schedule`} variant="light" icon="music">View Choir Schedule</ButtonLink>
            </div>
          </div>
          <figure className="hero__photo">
            <div className="hero__frame">
              <img
                src={photos.baptismMass.src}
                srcSet={photos.baptismMass.srcSet}
                sizes="(max-width: 960px) calc(100vw - 2.5rem), 640px"
                alt={photos.baptismMass.alt}
                width={photos.baptismMass.width}
                height={photos.baptismMass.height}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption><CrossMark size={11} className="hero__photo-cross" />{photos.baptismMass.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* 2. Weekly Mass, then the separate next choir appearance */}
      <Section id="this-week" tone="cream" eyebrow="Worship with us" title="Mass & choir" center
        intro={`Our community gathers for Sunday Mass every week at 11:00 AM. ${choir.usualPattern.split('. ')[0]}.`}>
        <div className="feature-grid">
          <NextMass headingLevel={3} />
          <NextChoir headingLevel={3} />
        </div>
      </Section>

      {/* 3. Community & mission */}
      <Section id="welcome">
        <div className="split">
          <Reveal className="split__text">
            <p className="eyebrow">Our community</p>
            <h2 id="welcome-title">{about.heading}</h2>
            {about.paragraphs.slice(0, 2).map((p) => <p key={p}>{p}</p>)}
            <ButtonLink to="about" variant="secondary" arrow>Our mission &amp; identity</ButtonLink>
          </Reveal>
          <Reveal className="split__aside" delay={120}>
            <ValueCards values={values} />
          </Reveal>
        </div>
      </Section>

      {/* 4. Ministries, including the choir */}
      <Section id="ministries" tone="cream" eyebrow="Serve & belong" title="Our Ministries" center
        intro="Every member has a place to pray, serve, and grow. Find the ministry that fits you.">
        <div className="card-grid">
          {ministries.map((m, i) => (
            <Reveal key={m.id} delay={(i % 3) * 80}><MinistryCard ministry={m} /></Reveal>
          ))}
        </div>
        <div className="btn-row btn-row--center section-actions">
          <ButtonLink to="ministries" variant="secondary" arrow>Explore all ministries</ButtonLink>
        </div>
      </Section>

      {/* 5. Upcoming confirmed events */}
      <Section id="events" eyebrow="Coming up" title="Upcoming Events" center>
        {upcoming.length ? (
          <div className="event-list">
            {upcoming.slice(0, 3).map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        ) : (
          <EmptyState title="No upcoming events are posted right now">
            <p>Sunday Mass is celebrated every week at 11:00 AM.</p>
          </EmptyState>
        )}
        <p className="section-actions center-text">
          <a className="text-link" href={pageHref('events')}>All events &amp; announcements <Icon name="arrow" size={16} /></a>
        </p>
      </Section>

      {/* 6. Christmas Mass + community moments */}
      <section className="christmas" aria-labelledby="christmas-title">
        <div className="container">
          <div className="christmas__grid">
            <Reveal className="christmas__media">
              <figure className="christmas__figure">
                <img
                  src={photos.christmasMass.src}
                  srcSet={photos.christmasMass.srcSet}
                  sizes="(max-width: 960px) calc(100vw - 2.5rem), 680px"
                  alt={photos.christmasMass.alt}
                  width={photos.christmasMass.width}
                  height={photos.christmasMass.height}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </Reveal>
            <Reveal className="christmas__text" delay={120}>
              <p className="eyebrow">Celebrating the Nativity</p>
              <h2 id="christmas-title">Christmas Mass</h2>
              <p className="lead">Our community gathered as one family to celebrate the birth of our Lord, with prayer, music, and joy.</p>
              <p className="christmas__verse">“For unto us a child is born, unto us a son is given.”<cite>Isaiah 9:6</cite></p>
              <div className="btn-row">
                <ButtonLink href={`${pageHref('gallery')}#christmas-party`} variant="secondary" icon="video">Watch the Christmas party</ButtonLink>
              </div>
            </Reveal>
          </div>

          <h3 className="moments__title">Community moments</h3>
          <div className="photo-trio">
            {[photos.afterMass, photos.gathering, photos.celebration].map((p, i) => (
              <Reveal key={p.src} delay={i * 80}><Photo photo={p} sizes="(max-width: 700px) 100vw, 33vw" /></Reveal>
            ))}
          </div>
          <div className="btn-row btn-row--center section-actions">
            <ButtonLink to="gallery" variant="secondary" icon="photo">Visit the gallery</ButtonLink>
          </div>
        </div>
      </section>

      {/* 7. Invitation */}
      <Section id="get-involved" eyebrow="You are welcome here" title="Join, volunteer, or reach out" center
        intro={about.paragraphs[2]}>
        <div className="card-grid">
          {invitations.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <article className="ministry-card">
                <span className="icon-badge icon-badge--dark"><Icon name={c.icon} size={24} /></span>
                <h3 className="ministry-card__title">{c.title}</h3>
                <p>{c.text}</p>
                <a className="text-link" href={c.link.href ?? pageHref(c.link.to)}>{c.link.label}<Icon name="arrow" size={16} /></a>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
