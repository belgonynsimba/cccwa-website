import { useEffect, useRef, useState } from 'react'
import { mainNav, pages, site } from '../data/site.js'
import { ButtonLink } from './Link.jsx'
import { pageHref } from '../lib/links.js'
import { CrossMark } from './Ornaments.jsx'
import Icon from './Icon.jsx'

export default function Header({ current }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const active = pages[current]?.parent ?? current

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus() } }
    const onResize = () => { if (window.matchMedia('(min-width: 1181px)').matches) setOpen(false) }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.body.classList.add('menu-open')
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  return (
    <header className="site-header on-dark">
      <div className="container site-header__inner">
        <a className="brand" href={pageHref('home')} aria-label={`${site.name} — home`}>
          <CrossMark size={30} className="brand__cross" />
          <span className="brand__text">
            <span className="brand__name brand__name--header">
              <span className="brand__line">Congolese Catholic</span>{' '}
              <span className="brand__line">Community</span>
            </span>
            <span className="brand__region">{site.region}</span>
          </span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
          <span className="nav-toggle__label">{open ? 'Close' : 'Menu'}</span>
        </button>

        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
          <ul className="site-nav__list">
            {mainNav.map((key) => (
              <li key={key}>
                <a href={pageHref(key)} aria-current={key === active ? 'page' : undefined}>{pages[key].label}</a>
              </li>
            ))}
          </ul>
          <ButtonLink to="join" variant="primary" icon="user-plus" aria-current={current === 'join' ? 'page' : undefined}>
            Join Us
          </ButtonLink>
        </nav>
      </div>
    </header>
  )
}
