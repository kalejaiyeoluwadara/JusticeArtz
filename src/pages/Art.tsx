import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { artCategories, artworks, type ArtCategory, type Artwork } from '../data/artworks'
import { Frame } from '../components/Frame'
import { finishFor } from '../components/media'
import { Modal } from '../components/Modal'
import { Arrow } from '../components/Icons'

type Filter = 'All' | ArtCategory

export default function Art() {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState<Artwork | null>(null)
  const list = useMemo(() => (filter === 'All' ? artworks : artworks.filter((a) => a.category === filter)), [filter])

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Art</p>
        <h1 className="display h1">Pencil on paper</h1>
        <p className="lede">Portraits, commissions and studies, drawn by hand in graphite. Select a piece to see it up close.</p>
      </header>

      <div className="chips" role="group" aria-label="Filter drawings">
        {(['All', ...artCategories] as Filter[]).map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      <section className="section section--tight">
        <div className="hang hang--salon">
          {list.map((a) => (
            <Frame key={a.id} art={a} finish={finishFor(artworks.indexOf(a))} onOpen={setOpen} />
          ))}
        </div>
      </section>

      <section className="cta-band">
        <h2 className="display h2">Want a portrait like these?</h2>
        <Link to="/services#drawing" className="btn">
          Commission a drawing <Arrow />
        </Link>
      </section>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open?.title ?? 'Artwork'}>
        {open && (
          <div className="viewer">
            <Frame art={open} finish={finishFor(artworks.indexOf(open))} showLabel={false} className="viewer__frame" />
            <div className="viewer__info">
              <p className="eyebrow">{open.category}</p>
              <h2 className="display h2">{open.title}</h2>
              <dl className="specs">
                <dt>Medium</dt>
                <dd>{open.medium}</dd>
                <dt>Size</dt>
                <dd>{open.size}</dd>
                <dt>Year</dt>
                <dd>{open.year}</dd>
              </dl>
              {open.note && <p className="muted">{open.note}</p>}
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
