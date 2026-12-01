import { useMemo, useState } from 'react'
import { films, filmTypes, type Film, type FilmType } from '../data/films'
import { FilmPlayer, VideoFrame } from '../components/VideoFrame'
import { Modal } from '../components/Modal'

type Filter = 'All' | FilmType

export default function Films() {
  const [filter, setFilter] = useState<Filter>('All')
  const [playing, setPlaying] = useState<Film | null>(null)
  const featured = films.find((f) => f.featured) ?? films[0]
  const rest = useMemo(
    () => films.filter((f) => f !== featured && (filter === 'All' || f.type === filter)),
    [filter, featured],
  )

  return (
    <>
      <header className="page-head">
        <p className="eyebrow eyebrow--rec">Films</p>
        <h1 className="display h1">Moving pictures</h1>
        <p className="lede">Weddings, music videos, documentaries and brand films, shot and edited by Tosin.</p>
      </header>

      <section className="section section--tight">
        <VideoFrame film={featured} size="feature" onPlay={setPlaying} />
      </section>

      <div className="chips" role="group" aria-label="Filter films">
        {(['All', ...filmTypes] as Filter[]).map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      <section className="section section--tight">
        {rest.length ? (
          <div className="reel-grid">
            {rest.map((f) => (
              <VideoFrame key={f.id} film={f} onPlay={setPlaying} />
            ))}
          </div>
        ) : (
          <p className="empty">No {filter.toLowerCase()} films yet. Pick another category above.</p>
        )}
      </section>

      <Modal open={!!playing} onClose={() => setPlaying(null)} label={playing?.title ?? 'Film'} wide>
        {playing && <FilmPlayer film={playing} />}
      </Modal>
    </>
  )
}
