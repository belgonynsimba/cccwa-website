import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { ButtonLink } from '../components/Link.jsx'
import { pageHref } from '../lib/links.js'
import { CtaBand } from '../components/Bands.jsx'

const ways = [
  {
    icon: 'users',
    title: 'Serve in a ministry',
    text: 'Share your gifts through the choir, youth group, women’s and men’s groups, Bible study, or fellowship.',
    link: { to: 'ministries', label: 'See our ministries' },
  },
  {
    icon: 'handshake',
    title: 'Volunteer your time',
    text: 'Help our community gatherings and celebrations run smoothly. Tell us how you would like to help.',
    link: { to: 'contact', query: { topic: 'support' }, label: 'Offer to volunteer' },
  },
  {
    icon: 'heart',
    title: 'Make a contribution',
    text: 'If you would like to support the community financially, please contact us and we will share how to give.',
    link: { to: 'contact', query: { topic: 'support' }, label: 'Contact Us to Support' },
  },
]

export default function Support() {
  return (
    <>
      <PageHero eyebrow="Support our community" title="Ways to help" intro="Our community grows through the time, talents, and generosity of its members and friends." />

      <Section id="ways" eyebrow="Get involved" title="Service, volunteering & contributions" center>
        <div className="card-grid">
          {ways.map((w, i) => (
            <Reveal key={w.title} delay={i * 80}>
              <article className="ministry-card">
                <span className="icon-badge icon-badge--dark"><Icon name={w.icon} size={24} /></span>
                <h3 className="ministry-card__title">{w.title}</h3>
                <p>{w.text}</p>
                <a className="text-link" href={pageHref(w.link.to, w.link.query)}>{w.link.label}<Icon name="arrow" size={16} /></a>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand title="Contact us to support" text="We would be glad to hear from you about serving, volunteering, or contributing.">
        <ButtonLink to="contact" query={{ topic: 'support' }} variant="primary" arrow>Contact Us to Support</ButtonLink>
      </CtaBand>
    </>
  )
}
