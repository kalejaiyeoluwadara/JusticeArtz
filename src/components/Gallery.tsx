import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Chevron } from './Icons'

/** Apple-style horizontal snap gallery with previous/next paddles. */
export function Gallery({ children, label, className = '' }: { children: ReactNode; label: string; className?: string }) {
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () =>
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const page = (dir: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="gallery">
      <div className={`gallery__track ${className}`} ref={track} role="region" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="gallery__controls">
        <button type="button" className="paddle" onClick={() => page(-1)} disabled={edge.start} aria-label="Previous">
          <Chevron dir="left" />
        </button>
        <button type="button" className="paddle" onClick={() => page(1)} disabled={edge.end} aria-label="Next">
          <Chevron />
        </button>
      </div>
    </div>
  )
}
