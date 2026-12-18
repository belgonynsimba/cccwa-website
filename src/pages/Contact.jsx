import { communityContact, gatheringPlace, site, sundayMass } from '../data/site.js'
import { DirectionsLink, telHref } from '../components/Gathering.jsx'
import { social } from '../config.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import ContactForm from '../components/ContactForm.jsx'
import Icon from '../components/Icon.jsx'

export default function Contact() {
  const socialLinks = [
    social.facebookUrl && { href: social.facebookUrl, label: 'Facebook', icon: 'facebook' },
    social.whatsappUrl && { href: social.whatsappUrl, label: 'WhatsApp', icon: 'whatsapp' },
  ].filter(Boolean)

  return (
    <>
      <PageHero eyebrow="Get in touch" title="We'd love to hear from you" intro="Questions about Mass, our ministries, or joining the community? Reach out." />
      <Section id="contact-details">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 id="contact-details-title">Contact details</h2>
            <ul className="contact-list">
              <li>
                <Icon name="phone" size={22} />
                <div>
                  <p className="contact-list__label">{communityContact.role}</p>
                  <p className="contact-list__name">{communityContact.name}</p>
                  <p><a href={telHref}>{communityContact.phone}</a></p>
                  <p><a href={`mailto:${communityContact.email}`}>{communityContact.email}</a></p>
                  <p className="contact-list__hint">{communityContact.note}</p>
                </div>
              </li>
              <li>
                <Icon name="pin" size={22} />
                <div>
                  <p className="contact-list__label">Usual gathering location</p>
                  <p className="contact-list__name">{gatheringPlace.name}</p>
                  <address>{gatheringPlace.address}</address>
                  <p className="contact-list__hint">{gatheringPlace.note}</p>
                  <DirectionsLink className="btn btn--secondary contact-list__btn" />
                </div>
              </li>
              <li>
                <Icon name="mail" size={22} />
                <div><p className="contact-list__label">Email</p><a href={`mailto:${site.email}`}>{site.email}</a></div>
              </li>
              <li>
                <Icon name="clock" size={22} />
                <div><p className="contact-list__label">{sundayMass.title}</p><p>Every Sunday at {sundayMass.displayTime}</p></div>
              </li>
              <li>
                <Icon name="message" size={22} />
                <div>
                  <p className="contact-list__label">Social</p>
                  {socialLinks.length ? (
                    <p className="social-links">
                      {socialLinks.map((s) => (
                        <a key={s.label} href={s.href} rel="noopener"><Icon name={s.icon} size={18} />{s.label}</a>
                      ))}
                    </p>
                  ) : (
                    <p>Find us on Facebook &amp; WhatsApp</p>
                  )}
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="form-title">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  )
}
