import type { Artwork } from '../data/artworks'
import { Sketch } from './Sketch'
import { artSrc, type FrameFinish } from './media'

interface Props {
  art: Artwork
  finish?: FrameFinish
  draw?: boolean
  showLabel?: boolean
  onOpen?: (art: Artwork) => void
  className?: string
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean
  /** Rendered width hint for responsive image selection. */
  sizes?: string
}

/** A framed-art mockup: moulding, paper mat, artwork (or placeholder sketch) and a gallery wall label. */
export function Frame({ art, finish = 'ebony', draw, showLabel = true, onOpen, className = '', priority, sizes = '(max-width: 734px) 80vw, 400px' }: Props) {
  const meta = [art.medium, art.size, art.year].filter(Boolean).join(' · ')
  const inner = (
    <div className={`frame frame--${finish} frame--${art.orientation}`}>
      <div className="frame__mat">
        <div className="frame__art" style={art.image && art.ratio ? { aspectRatio: String(art.ratio) } : undefined}>
          {art.image ? (
            <img
              src={artSrc(art.image, 800)}
              srcSet={`${artSrc(art.image, 800)} 800w, ${artSrc(art.image)} 1600w`}
              sizes={sizes}
              width={800}
              height={art.ratio ? Math.round(800 / art.ratio) : 1000}
              alt={`${art.title}, ${art.medium.toLowerCase()} by Oyegunle Tosin`}
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : undefined}
              decoding="async"
            />
          ) : (
            <Sketch variant={art.sketch ?? 'portrait'} draw={draw} title={art.title} />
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
          {meta && <span className="wall-label__meta">{meta}</span>}
        </figcaption>
      )}
    </figure>
  )
}
