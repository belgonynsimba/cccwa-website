import { communityContact, gatheringPlace, pages, scripture, site, sundayMass } from '../data/site.js'
import { social } from '../config.js'
import { pageHref } from '../lib/links.js'
import { telHref, DirectionsLink } from './Gathering.jsx'
import { CrossMark } from './Ornaments.jsx'
import Icon from './Icon.jsx'

const columns = [
  { title: 'Explore', links: ['home', 'about', 'mass', 'ministries', 'choir', 'gallery'] },
  { title: 'Get Involved', links: ['join', 'events', 'archive', 'support', 'contact'] },
]

export default function Footer() {
  return (
    <footer className="site-footer on-dark">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <a className="brand" href={pageHref('home')}>
            <CrossMark size={20} className="brand__cross" />
            <span className="brand__text">
              <span className="brand__name">{site.shortName}</span>
              <span className="brand__region">{site.region}</span>
            </span>
          </a>
          <p>{site.intro}</p>
          <blockquote className="site-footer__verse">
            “{scripture.text}” <cite>— {scripture.reference}</cite>
          </blockquote>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="site-footer__col">
            <h2 className="site-footer__title">{col.title}</h2>
            <ul>
              {col.links.map((k) => <li key={k}><a href={pageHref(k)}>{k === 'join' ? 'Join Us' : k === 'support' ? 'Support Our Community' : pages[k].label}</a></li>)}
            </ul>
          </nav>
        ))}

        <div className="site-footer__col">
          <h2 className="site-footer__title">Visit &amp; Contact</h2>
          <ul className="site-footer__contact">
            <li><Icon name="clock" size={18} /><span>{sundayMass.title}: every Sunday, {sundayMass.displayTime}</span></li>
            <li>
              <Icon name="pin" size={18} />
              <span>
                {gatheringPlace.name}<br />{gatheringPlace.address}<br />
                <DirectionsLink className="site-footer__directions" />
              </span>
            </li>
            <li>
              <Icon name="phone" size={18} />
              <span>
                {communityContact.name} · <a href={telHref}>{communityContact.phone}</a><br />
                <a href={`mailto:${communityContact.email}`}>{communityContact.email}</a><br />
                <small>Community &amp; choir contact</small>
              </span>
            </li>
            <li><Icon name="mail" size={18} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            {social.facebookUrl && <li><Icon name="facebook" size={18} /><a href={social.facebookUrl} rel="noopener">Facebook</a></li>}
            {social.whatsappUrl && <li><Icon name="whatsapp" size={18} /><a href={social.whatsappUrl} rel="noopener">WhatsApp</a></li>}
          </ul>
          <p className="site-footer__note">{gatheringPlace.note}</p>
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
