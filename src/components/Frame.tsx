import type { Artwork } from '../data/artworks'
import { Sketch } from './Sketch'
import type { FrameFinish } from './media'

interface Props {
  art: Artwork
  finish?: FrameFinish
  draw?: boolean
  showLabel?: boolean
  onOpen?: (art: Artwork) => void
  className?: string
}

/** A framed-art mockup: moulding, paper mat, artwork (or placeholder sketch) and a gallery wall label. */
export function Frame({ art, finish = 'ebony', draw, showLabel = true, onOpen, className = '' }: Props) {
  const inner = (
    <div className={`frame frame--${finish} frame--${art.orientation}`}>
      <div className="frame__mat">
        <div className="frame__art">
          {art.image ? (
            <img src={art.image} alt={`${art.title}, ${art.medium}`} loading="lazy" />
          ) : (
            <Sketch variant={art.sketch} draw={draw} title={art.title} />
          )}
        </div>
      </div>
    </div>
  )

  return (
    <figure className={`framed ${className}`}>
      {onOpen ? (
        <button type="button" className="framed__btn" onClick={() => onOpen(art)} aria-label={`View ${art.title}`}>
          {inner}
        </button>
      ) : (
        inner
      )}
      {showLabel && (
        <figcaption className="wall-label">
          <span className="wall-label__title">{art.title}</span>
          <span className="wall-label__meta">
            {art.medium} · {art.size} · {art.year}
          </span>
        </figcaption>
      )}
    </figure>
  )
}
