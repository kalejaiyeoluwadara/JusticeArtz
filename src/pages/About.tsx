import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { MoreLink } from '../components/Compare'
import { processPhoto } from '../data/artworks'
import { artSrc } from '../components/media'

export default function About() {
  return (
    <>
      <section className="section">
        <div className="container--wide about">
          <div className="about__piece">
            <figure className="process-photo rise">
              <img
                src={artSrc(processPhoto.image, 800)}
                srcSet={`${artSrc(processPhoto.image, 800)} 800w, ${artSrc(processPhoto.image)} 1600w`}
                sizes="(max-width: 834px) 90vw, 400px"
                width={800}
                height={Math.round(800 / processPhoto.ratio)}
                alt={processPhoto.alt}
                fetchPriority="high"
              />
              <figcaption className="caption">At work on a commission.</figcaption>
            </figure>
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
              His drawings start with a photo and end hours later as charcoal and graphite on paper, layered until skin, fabric and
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
