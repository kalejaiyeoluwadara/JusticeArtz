import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { films, filmTypes, type Film, type FilmType } from '../data/films'
import { FilmPlayer, VideoFrame } from '../components/VideoFrame'
import { Modal } from '../components/Modal'
import { Segmented } from '../components/Segmented'
import { gridItem } from '../motion/presets'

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
      <header className="page-head enter">
        <img className="page-logo" src="/brand/justice-media.webp" alt="Justice Media" width={547} height={320} />
        <h1 className="headline-hero">Stories, in motion.</h1>
        <p className="subhead">Weddings, music videos, documentaries and brand films, shot and edited by Tosin.</p>
      </header>

      <section className="section section--tight" style={{ paddingTop: 0 }}>
        <div className="container--wide">
          <div className="rise" style={{ ['--rise-delay' as string]: '0.45s' }}>
            <VideoFrame film={featured} size="feature" onPlay={setPlaying} />
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container--wide">
          <h2 className="headline-sm center" style={{ marginBottom: 28 }}>
            All films
          </h2>
          <div className="segmented-wrap">
            <Segmented options={['All', ...filmTypes] as Filter[]} value={filter} onChange={setFilter} label="Filter films" />
          </div>
          <div className="reel-grid">
            <AnimatePresence mode="popLayout">
              {rest.map((f, i) => (
                <motion.div key={f.id} {...gridItem(i)}>
                  <VideoFrame film={f} onPlay={setPlaying} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {!rest.length && <p className="center muted">No {filter.toLowerCase()} films yet. Choose another category.</p>}
        </div>
      </section>

      <Modal open={!!playing} onClose={() => setPlaying(null)} label={playing?.title ?? 'Film'} wide>
        {playing && <FilmPlayer film={playing} />}
      </Modal>
    </>
  )
}
