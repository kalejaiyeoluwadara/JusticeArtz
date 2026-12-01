import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { artCategories, artworks, type ArtCategory, type Artwork } from '../data/artworks'
import { Frame } from '../components/Frame'
import { finishFor } from '../components/media'
import { Modal } from '../components/Modal'
import { MoreLink } from '../components/Compare'
import { Segmented } from '../components/Segmented'
import { gridItem } from '../motion/presets'

type Filter = 'All' | ArtCategory

export default function Art() {
  const [filter, setFilter] = useState<Filter>('All')
  const [open, setOpen] = useState<Artwork | null>(null)
  const list = useMemo(() => (filter === 'All' ? artworks : artworks.filter((a) => a.category === filter)), [filter])

  return (
    <>
      <header className="page-head enter">
        <img className="page-logo" src="/brand/justice-art.webp" alt="Justice Art" width={575} height={320} />
        <h1 className="headline-hero">Pencil on paper.</h1>
        <p className="subhead">Portraits, children and families, drawn by hand in charcoal and graphite.</p>
      </header>

      <section className="section section--tight light">
        <div className="container--wide">
          <div className="segmented-wrap">
            <Segmented options={['All', ...artCategories] as Filter[]} value={filter} onChange={setFilter} label="Filter drawings" />
          </div>
          <div className="art-grid">
            <AnimatePresence mode="popLayout">
              {list.map((a, i) => (
                <motion.div key={a.id} className="art-card" {...gridItem(i)}>
                  <Frame art={a} finish={finishFor(artworks.indexOf(a))} onOpen={setOpen} sizes="(max-width: 734px) 80vw, 300px" />
                </motion.div>
              ))}
            </AnimatePresence>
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
            <Frame art={open} finish={finishFor(artworks.indexOf(open))} showLabel={false} className="viewer__frame" priority sizes="(max-width: 734px) 80vw, 520px" />
            <div>
              <p className="eyebrow">{open.category}</p>
              <h2 className="headline-sm">{open.title}</h2>
              <dl className="specs">
                <dt>Medium</dt>
                <dd>{open.medium}</dd>
                {open.size && (
                  <>
                    <dt>Size</dt>
                    <dd>{open.size}</dd>
                  </>
                )}
                {open.year && (
                  <>
                    <dt>Year</dt>
                    <dd>{open.year}</dd>
                  </>
                )}
              </dl>
              {open.note && <p className="muted">{open.note}</p>}
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}
