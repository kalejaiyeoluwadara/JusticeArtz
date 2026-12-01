import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { Frame } from '../components/Frame'
import { MoreLink } from '../components/Compare'
import type { Artwork } from '../data/artworks'

// TODO: replace with a real photo of Tosin (set `image`).
const portrait: Artwork = {
  id: 'artist',
  title: site.name,
  category: 'Portraits',
  medium: 'Self-portrait',
  size: '',
  year: 0,
  sketch: 'portrait',
  orientation: 'portrait',
}

export default function About() {
  return (
    <>
      <section className="section">
        <div className="container--wide about">
          <div className="about__piece">
            <Frame art={portrait} finish="gesso" showLabel={false} draw className="rise" />
          </div>
          <div className="about__copy enter">
            <p className="eyebrow">About</p>
            <h1 className="headline" style={{ marginBottom: 28 }}>
              Patience, <span className="gradient-text">in two mediums.</span>
            </h1>
            {/* TODO: replace with Tosin's own words */}
            <p>
              <strong>{site.name}, known online as {site.brand},</strong> works in two crafts: realistic pencil drawing and
              filmmaking.
            </p>
            <p>
              His drawings start with a photo and end hours later as graphite on paper, layered until skin, fabric and
              light look real enough to touch. His films bring the same patience to framing, light and the small moments
              most people miss.
            </p>
            <div className="ctas" style={{ justifyContent: 'flex-start' }}>
              <Link to="/contact" className="btn">
                Work with Tosin
              </Link>
              <MoreLink to="/art">See the work</MoreLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <dl className="container--wide facts stagger">
          <div className="fact">
            <dt>Drawing</dt>
            <dd>Graphite, charcoal and pencil on paper</dd>
          </div>
          <div className="fact">
            <dt>Film</dt>
            <dd>Directing, camera, editing and colour</dd>
          </div>
          <div className="fact">
            <dt>Based in</dt>
            <dd>{site.location}</dd>
          </div>
        </dl>
      </section>
    </>
  )
}
