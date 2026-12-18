import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/jost/latin-400.css'
import '@fontsource/jost/latin-500.css'
import '@fontsource/cinzel/latin-500.css'
import '@fontsource/cinzel/latin-600.css'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import './styles/main.css'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import MassPrayer from './pages/MassPrayer.jsx'
import Ministries from './pages/Ministries.jsx'
import Choir from './pages/Choir.jsx'
import Events from './pages/Events.jsx'
import EventsArchive from './pages/EventsArchive.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import Join from './pages/Join.jsx'
import Support from './pages/Support.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import { pages } from './data/site.js'

const views = {
  home: Home, about: About, mass: MassPrayer, ministries: Ministries, choir: Choir, events: Events,
  archive: EventsArchive, gallery: GalleryPage, join: Join, support: Support, contact: Contact,
  'not-found': NotFound,
}

// The original one-page site used #about, #ministries, #events and #contact.
// Send those old links to the new pages so shared links keep working.
const legacyHashes = { '#about': 'about', '#ministries': 'ministries', '#events': 'events', '#contact': 'contact' }

const page = document.body.dataset.page
if (page === 'home' && legacyHashes[window.location.hash]) {
  window.location.replace(pages[legacyHashes[window.location.hash]].file)
} else {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion-ok')
  const View = views[page] ?? NotFound
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Layout current={page}>
        <View />
      </Layout>
    </StrictMode>,
  )
}
