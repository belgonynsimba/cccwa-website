// A responsive, uncropped photo with optional caption.
export default function Photo({ photo, sizes = '(max-width: 960px) 100vw, 50vw', className = '', eager = false }) {
  return (
    <figure className={`photo ${className}`}>
      <img
        src={photo.thumb ?? photo.src}
        srcSet={photo.srcSet}
        sizes={sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  )
}
