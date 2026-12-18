import { useEffect } from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function Layout({ current, children }) {
  // Pages are rendered by JavaScript, so the browser's own jump to a #section
  // happens too early. Scroll to the target once the content exists.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    const el = id && document.getElementById(id)
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header current={current} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer />
    </>
  )
}
