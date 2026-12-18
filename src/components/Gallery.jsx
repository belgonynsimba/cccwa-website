import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { communityContact } from '../data/site.js'
import { telHref } from './Gathering.jsx'
import { EmptyState } from './Cards.jsx'

// Photos keep their natural shape (no cropping) in a masonry layout and open
// in an accessible viewer; videos use native controls and never autoplay.

function Lightbox({ images, index, onClose, onMove }) {
  const ref = useRef(null)
  const img = images[index]

  useEffect(() => {
    const dlg = ref.current
    if (dlg && !dlg.open) dlg.showModal()
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onMove])

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) ref.current.close() }}
    >
      <div className="lightbox__frame">
        <figure className="lightbox__figure">
          <img src={img.src} alt={img.alt} width={img.width} height={img.height} />
          <figcaption>
            {img.caption && <span>{img.caption}</span>}
            <span className="lightbox__count" aria-live="polite">Photo {index + 1} of {images.length}</span>
          </figcaption>
        </figure>
        <button type="button" className="lightbox__close" onClick={() => ref.current.close()} autoFocus>
          <Icon name="close" size={24} label="Close photo viewer" />
        </button>
        {images.length > 1 && (
          <>
            <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => onMove(-1)}>
              <Icon name="prev" size={28} label="Previous photo" />
            </button>
            <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => onMove(1)}>
              <Icon name="next" size={28} label="Next photo" />
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}

function VideoItem({ item }) {
  return (
    <figure className="gallery__item gallery__video">
      <video controls preload="metadata" playsInline poster={item.poster} width={item.width} height={item.height}>
        <source src={item.src} />
        {item.captions && <track kind="captions" src={item.captions} srcLang="en" label="English" default />}
        Your browser cannot play this video. <a href={item.src}>Download the video</a>.
      </video>
      {(item.title || item.caption) && <figcaption>{item.title ?? item.caption}</figcaption>}
    </figure>
  )
}

function Album({ album }) {
  const images = album.items.filter((i) => i.type === 'image')
  const [open, setOpen] = useState(null)
  const triggers = useRef([])

  const move = useCallback((step) => setOpen((i) => (i + step + images.length) % images.length), [images.length])
  const close = () => {
    const i = open
    setOpen(null)
    requestAnimationFrame(() => triggers.current[i]?.focus())
  }

  let imgIndex = -1
  return (
    <section className="album" id={album.id} aria-labelledby={`album-${album.id}`}>
      <h2 id={`album-${album.id}`}>{album.title}</h2>
      {album.description && <p className="lead">{album.description}</p>}
      {album.contactPerson && (
        <p className="album__contact">
          <Icon name="phone" size={18} />
          <span>Interested in singing with us? Contact {communityContact.name} at <a href={telHref}>{communityContact.phone}</a>.</span>
        </p>
      )}
      <ul className="gallery">
        {album.items.map((item) => {
          if (item.type === 'video') return <li key={item.src}><VideoItem item={item} /></li>
          const i = ++imgIndex
          return (
            <li key={item.src}>
              <figure className="gallery__item">
                <button type="button" className="gallery__open" ref={(el) => { triggers.current[i] = el }} onClick={() => setOpen(i)}>
                  <img src={item.thumb ?? item.src} srcSet={item.srcSet} sizes="(max-width: 700px) 50vw, 33vw" alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
                  <span className="visually-hidden">, open larger view</span>
                </button>
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            </li>
          )
        })}
      </ul>
      {open !== null && <Lightbox images={images} index={open} onClose={close} onMove={move} />}
    </section>
  )
}

export default function Gallery({ albums }) {
  if (!albums.length) {
    return (
      <EmptyState icon="photo" title="Photos and videos are coming soon" headingLevel={2}>
        <p>Photos and videos from community life will be shared here.</p>
      </EmptyState>
    )
  }
  return albums.map((a) => <Album key={a.id} album={a} />)
}
