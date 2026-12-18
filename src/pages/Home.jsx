import { about, events, ministries, photos, site, values, weeklyGatherings } from '../data/site.js'
import Photo from '../components/Photo.jsx'
import { splitEvents } from '../lib/dates.js'
import { ButtonLink } from '../components/Link.jsx'
import { pageHref } from '../lib/links.js'
import { ArchOrnament, CrossMark } from '../components/Ornaments.jsx'
import { ContactCard, LocationCard } from '../components/Gathering.jsx'
import NextMass from '../components/NextMass.jsx'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import EventCard from '../components/EventCard.jsx'
import { CtaBand, ScriptureBand } from '../components/Bands.jsx'
import { EmptyState, MinistryCard, ValueCards } from '../components/Cards.jsx'
import Icon from '../components/Icon.jsx'

export default function Home() {
  const { upcoming } = splitEvents(events)
  return (
    <>
      <section className="hero on-dark" aria-labelledby="hero-title">
        <ArchOrnament className="hero__ornament" />
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="eyebrow">Welcome to our community</p>
            <h1 id="hero-title">United in <em>Faith,</em><br />Rooted in <em>Heritage</em></h1>
            <p className="hero__lead">{site.intro}</p>
            <div className="btn-row">
              <ButtonLink to="join" variant="primary" arrow>Join Our Community</ButtonLink>
              <ButtonLink to="events" variant="light">View Events</ButtonLink>
              <ButtonLink to="contact" variant="light">Contact Us</ButtonLink>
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

      <div className="quick-strip">
        <div className="container"><ul className="quick-strip__list">
          {weeklyGatherings.slice(0, 3).map((g) => (
            <li key={g.title}>
              <Icon name={g.icon} size={22} />
              <span><strong>{g.title}</strong>{g.when}</span>
            </li>
          ))}
        </ul></div>
      </div>

      <section className="christmas" aria-labelledby="christmas-title">
        <div className="container christmas__grid">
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
              <ButtonLink to="mass" variant="primary" arrow>Mass &amp; prayer times</ButtonLink>
              <ButtonLink href={`${pageHref('gallery')}#worship`} variant="secondary" icon="photo">More photos</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <Section id="visit" tone="cream" eyebrow="Join us this Sunday" title="Mass, location & contact" center>
        <div className="visit-grid">
          <NextMass compact />
          <LocationCard />
          <ContactCard />
        </div>
      </Section>

      <Section id="welcome">
        <div className="split">
          <Reveal className="split__text">
            <p className="eyebrow">About us</p>
            <h2 id="welcome-title">{about.heading}</h2>
            {about.paragraphs.slice(0, 2).map((p) => <p key={p}>{p}</p>)}
            <ButtonLink to="about" variant="secondary" arrow>Our mission &amp; identity</ButtonLink>
          </Reveal>
          <Reveal className="split__aside" delay={120}>
            <ValueCards values={values} />
          </Reveal>
        </div>
      </Section>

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

      <Section id="events" eyebrow="Coming up" title="Upcoming Events" center>
        {upcoming.length ? (
          <div className="event-list">
            {upcoming.slice(0, 3).map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        ) : (
          <EmptyState title="No special events are posted right now">
            <p>Sunday Mass is celebrated every week. New events will be announced here.</p>
            <div className="btn-row btn-row--center">
              <ButtonLink to="mass" variant="secondary">See Mass &amp; prayer times</ButtonLink>
            </div>
          </EmptyState>
        )}
        <p className="section-actions center-text">
          <a className="text-link" href={pageHref('events')}>All events &amp; announcements <Icon name="arrow" size={16} /></a>
        </p>
      </Section>

      <Section id="life" eyebrow="Our life together" title="Worship, music & fellowship" center>
        <div className="photo-trio">
          {[photos.afterMass, photos.gathering, photos.celebration].map((p, i) => (
            <Reveal key={p.src} delay={i * 80}><Photo photo={p} sizes="(max-width: 700px) 100vw, 33vw" /></Reveal>
          ))}
        </div>
        <div className="btn-row btn-row--center section-actions">
          <ButtonLink to="gallery" variant="secondary" icon="photo">Visit the gallery</ButtonLink>
          <ButtonLink href={`${pageHref('gallery')}#choir`} variant="secondary" icon="music">Hear our choir</ButtonLink>
        </div>
      </Section>

      <ScriptureBand />

      <CtaBand title="You are warmly welcome here" text={about.paragraphs[2]}>
        <ButtonLink to="join" variant="primary" arrow>Join Our Community</ButtonLink>
        <ButtonLink to="contact" variant="secondary">Contact Us</ButtonLink>
      </CtaBand>
    </>
  )
}
