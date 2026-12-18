import { galleryAlbums } from '../data/site.js'
import PageHero from '../components/PageHero.jsx'
import Section from '../components/Section.jsx'
import Gallery from '../components/Gallery.jsx'

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Our life together" title="Community Gallery" intro="Moments of worship, music, and fellowship from our community." />
      <Section id="gallery">
        <Gallery albums={galleryAlbums} />
      </Section>
    </>
  )
}
