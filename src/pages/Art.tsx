import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { artCategories, artworks, type ArtCategory, type Artwork } from '../data/artworks'
import { Frame } from '../components/Frame'
import { finishFor } from '../components/media'
import { Modal } from '../components/Modal'
import { MoreLink } from '../components/Compare'

type Filter = 'All' | ArtCategory

export default function Art() {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState<Artwork | null>(null)
  const list = useMemo(() => (filter === 'All' ? artworks : artworks.filter((a) => a.category === filter)), [filter])

  return (
    <>
      <header className="page-head enter">
        <p className="eyebrow">Art</p>
        <h1 className="headline-hero">Pencil on paper.</h1>
        <p className="subhead">Portraits, commissions and studies, drawn by hand in graphite.</p>
      </header>

      <section className="section section--tight light">
        <div className="container--wide">
          <div className="segmented-wrap">
            <div className="segmented" role="group" aria-label="Filter drawings">
              {(['All', ...artCategories] as Filter[]).map((c) => (
                <button key={c} type="button" className="segment" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="art-grid">
            {list.map((a) => (
              <div key={a.id} className="art-card">
                <Frame art={a} finish={finishFor(artworks.indexOf(a))} onOpen={setOpen} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="finale">
        <h2 className="headline reveal">Want one of your own?</h2>
        <div className="ctas reveal">
          <Link to="/contact?service=a3" className="btn">
            Commission a portrait
          </Link>
          <MoreLink to="/services#drawing">Compare sizes</MoreLink>
        </div>
      </section>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open?.title ?? 'Artwork'}>
        {open && (
          <div className="viewer">
            <Frame art={open} finish={finishFor(artworks.indexOf(open))} showLabel={false} className="viewer__frame" />
            <div>
              <p className="eyebrow">{open.category}</p>
              <h2 className="headline-sm">{open.title}</h2>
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
