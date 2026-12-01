import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { Frame } from '../components/Frame'
import { Arrow } from '../components/Icons'
import type { Artwork } from '../data/artworks'

// TODO: replace with a real photo of Tosin (set `image`).
const portrait: Artwork = {
  id: 'artist',
  title: site.name,
  category: 'Portraits',
  medium: 'Self-portrait',
  size: '',
  year: new Date().getFullYear(),
  sketch: 'portrait',
  orientation: 'portrait',
}

export default function About() {
  return (
    <>
      <section className="about">
        <div className="about__piece">
          <Frame art={portrait} finish="oak" showLabel={false} />
        </div>
        <div className="about__copy">
          <p className="eyebrow">About</p>
          <h1 className="display h1">{site.name}</h1>
          {/* TODO: replace with Tosin's own words */}
          <p className="lede">
            Tosin, known online as {site.brand}, works across two crafts: realistic pencil drawing and filmmaking.
          </p>
          <p>
            His drawings start with a photo and end hours later as graphite on paper, built up in layers until skin, fabric
            and light look real enough to touch. His films use the same patience, telling stories through framing, light
            and the small moments most people miss.
          </p>
          <p>
            He takes portrait commissions and films weddings, events, music videos and brand stories.
          </p>
          <dl className="specs specs--about">
            <dt>Drawing</dt>
            <dd>Graphite, charcoal, pencil on paper</dd>
            <dt>Film</dt>
            <dd>Directing, cinematography, editing, colour</dd>
            <dt>Based in</dt>
            <dd>{site.location}</dd>
          </dl>
          <Link to="/contact" className="btn">
            Work with Tosin <Arrow />
          </Link>
        </div>
      </section>
    </>
  )
}
