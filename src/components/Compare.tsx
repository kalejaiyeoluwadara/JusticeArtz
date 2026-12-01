import { Link } from 'react-router-dom'
import type { Artwork, SketchVariant } from '../data/artworks'
import type { Film } from '../data/films'
import type { Service, ServiceGroup } from '../data/services'
import { Frame } from './Frame'
import { Chevron } from './Icons'

const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })

// Frames are drawn at their true relative paper size (A4 : A3 : A2 ≈ 1 : 1.41 : 2 by width, compressed to fit).
const paper: Record<string, { w: number; sketch: SketchVariant }> = {
  a4: { w: 84, sketch: 'profile' },
  a3: { w: 112, sketch: 'portrait' },
  a2: { w: 140, sketch: 'figure' },
}
const filmTone: Record<string, Film['tone']> = { event: 'rose', music: 'steel', brand: 'amber' }

function Visual({ s }: { s: Service }) {
  const p = paper[s.id]
  if (p) {
    const art: Artwork = { id: s.id, title: s.name, category: 'Commissions', medium: '', size: '', year: 0, sketch: p.sketch, orientation: 'portrait' }
    return (
      <div className="compare__visual" style={{ ['--w' as string]: `${p.w}px` }}>
        <Frame art={art} showLabel={false} />
      </div>
    )
  }
  return (
    <div className="compare__visual">
      <div className={`reel reel--${filmTone[s.id] ?? 'amber'}`}>
        <div className="reel__screen" aria-hidden="true">
          <span className="reel__placeholder" />
        </div>
      </div>
    </div>
  )
}

/** Apple "Which one is right for you?" comparison row. */
export function Compare({ group, className = '' }: { group: ServiceGroup; className?: string }) {
  return (
    <div className={`compare ${className}`}>
      {group.services.map((s) => (
        <article key={s.id} className="compare__col">
          <Visual s={s} />
          <h3 className="compare__name">{s.name}</h3>
          <p className="compare__summary">{s.summary}</p>
          <p className="compare__price">
            {s.price ? (
              <>
                From {naira.format(s.price)}
                {s.unit && <small> {s.unit}</small>}
              </>
            ) : (
              'Price on request'
            )}
          </p>
          <div className="compare__actions">
            <Link to={`/contact?service=${s.id}`} className="btn">
              Book
            </Link>
          </div>
          <ul className="compare__list">
            {s.includes.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="compare__time">Ready in {s.turnaround}</p>
        </article>
      ))}
    </div>
  )
}

export function MoreLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="link link--lg">
      {children}
      <Chevron />
    </Link>
  )
}
