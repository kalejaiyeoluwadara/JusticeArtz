import type { Film } from '../data/films'
import { isPlayable } from './media'

interface Props {
  film: Film
  onPlay?: (film: Film) => void
  size?: 'feature' | 'card'
}

const posterFor = (f: Film) =>
  f.poster ?? (f.youtubeId ? `https://i.ytimg.com/vi/${f.youtubeId}/maxresdefault.jpg` : undefined)

/** Video template card: a letterboxed "monitor" with timecode, REC mark and play control. */
export function VideoFrame({ film, onPlay, size = 'card' }: Props) {
  const poster = posterFor(film)
  const playable = isPlayable(film)

  return (
    <article className={`reel reel--${size} reel--${film.tone}`}>
      <button
        type="button"
        className="reel__screen"
        onClick={() => onPlay?.(film)}
        aria-label={playable ? `Play ${film.title}` : `${film.title} — coming soon`}
      >
        {poster ? <img src={poster} alt="" loading="lazy" /> : <span className="reel__placeholder" aria-hidden="true" />}
        <span className="reel__hud" aria-hidden="true">
          <span className="reel__rec">{playable ? 'PLAY' : 'SOON'}</span>
          <span className="reel__tc">00:00:00 / {film.runtime}</span>
        </span>
        <span className="reel__corners" aria-hidden="true" />
        <span className="reel__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
          </svg>
        </span>
      </button>
      <div className="reel__meta">
        <h3 className="reel__title">{film.title}</h3>
        <p className="reel__info">
          {film.type} · {film.client} · {film.year}
        </p>
      </div>
    </article>
  )
}

/** Player shown inside the modal. Falls back to a "coming soon" slate. */
export function FilmPlayer({ film }: { film: Film }) {
  if (film.youtubeId) {
    return (
      <div className="player">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
          title={film.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    )
  }
  if (film.src) {
    return (
      <div className="player">
        <video src={film.src} poster={film.poster} controls autoPlay playsInline />
      </div>
    )
  }
  return (
    <div className={`player player--slate reel--${film.tone}`}>
      <span className="reel__placeholder" aria-hidden="true" />
      <div className="slate">
        <p className="eyebrow">{film.type} · {film.year}</p>
        <p className="slate__title">{film.title}</p>
        <p className="slate__note">This film is being prepared for the web. Watch more on YouTube in the meantime.</p>
      </div>
    </div>
  )
}
