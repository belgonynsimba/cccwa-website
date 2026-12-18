// Hand-drawn SVG religious motifs in the site's gold line style.

export function CrossMark({ size = 26, className }) {
  return (
    <svg className={className} width={size} height={size * 1.3} viewBox="0 0 40 52" aria-hidden="true" focusable="false">
      <path d="M17 2h6v14h14v6H23v28h-6V22H3v-6h14z" fill="currentColor" />
    </svg>
  )
}

// A Gothic lancet window with a cross and rays — used as a quiet background motif.
export function ArchOrnament({ className }) {
  const rays = Array.from({ length: 13 }, (_, i) => -90 + (i - 6) * 13)
  return (
    <svg className={className} viewBox="0 0 320 440" aria-hidden="true" focusable="false" fill="none" stroke="currentColor">
      <path d="M20 430V200C20 95 160 14 160 14s140 81 140 186v230" strokeWidth="1.5" />
      <path d="M44 430V206C44 118 160 48 160 48s116 70 116 158v224" strokeWidth="1" opacity=".7" />
      <g strokeWidth=".8" opacity=".55">
        {rays.map((a) => {
          const r = (a * Math.PI) / 180
          return <line key={a} x1={160 + Math.cos(r) * 58} y1={196 + Math.sin(r) * 58} x2={160 + Math.cos(r) * 118} y2={196 + Math.sin(r) * 118} />
        })}
      </g>
      <path d="M152 140h16v40h40v16h-40v92h-16v-92h-40v-16h40z" fill="currentColor" stroke="none" opacity=".9" />
      <path d="M44 330h232M44 360h232" strokeWidth=".8" opacity=".4" />
    </svg>
  )
}

export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span></span>
      <CrossMark size={12} />
      <span></span>
    </div>
  )
}
