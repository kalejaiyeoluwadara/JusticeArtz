import { useState } from 'react'
import { Link } from 'react-router-dom'
import { artworks } from '../data/artworks'
import { films, type Film } from '../data/films'
import { serviceGroups } from '../data/services'
import { site } from '../data/site'
import { Frame } from '../components/Frame'
import { finishFor } from '../components/media'
import { FilmPlayer, VideoFrame } from '../components/VideoFrame'
import { Modal } from '../components/Modal'
import { Arrow } from '../components/Icons'
import { useSpotlight } from '../components/useSpotlight'

export default function Home() {
  const spot = useSpotlight<HTMLElement>()
  const [playing, setPlaying] = useState<Film | null>(null)
  const heroArt = artworks[0]
  const selected = artworks.slice(1, 4)
  const featured = films.find((f) => f.featured) ?? films[0]

  return (
    <>
      <section className="hero wall" ref={spot}>
        <div className="hero__copy">
          <p className="eyebrow">{site.brand} — pencil artist &amp; filmmaker</p>
          <h1 className="display hero__title">
            Drawn in graphite.
            <br />
            <em>Shot in light.</em>
          </h1>
          <p className="lede">
            {site.name} draws portraits by hand, one layer of pencil at a time, and makes films for weddings, artists and
            brands.
          </p>
          <div className="hero__ctas">
            <Link to="/art" className="btn">
              See the drawings <Arrow />
            </Link>
            <Link to="/films" className="btn btn--ghost">
              Watch the films
            </Link>
          </div>
        </div>
        <div className="hero__piece">
          <Frame art={heroArt} finish="ebony" draw />
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <div>
            <p className="eyebrow">On the wall</p>
            <h2 className="display h2">Selected drawings</h2>
          </div>
          <Link to="/art" className="link-arrow">
            All drawings <Arrow />
          </Link>
        </div>
        <div className="hang hang--three">
          {selected.map((a, i) => (
            <Frame key={a.id} art={a} finish={finishFor(i + 1)} />
          ))}
        </div>
      </section>

      <section className="section section--screening">
        <div className="section__head">
          <div>
            <p className="eyebrow eyebrow--rec">Now screening</p>
            <h2 className="display h2">The showreel</h2>
          </div>
          <Link to="/films" className="link-arrow">
            All films <Arrow />
          </Link>
        </div>
        <VideoFrame film={featured} size="feature" onPlay={setPlaying} />
      </section>

      <section className="section">
        <div className="section__head">
          <div>
            <p className="eyebrow">Work with Tosin</p>
            <h2 className="display h2">Two crafts, one eye</h2>
          </div>
        </div>
        <div className="crafts">
          {serviceGroups.map((g) => (
            <Link key={g.id} to={`/services#${g.id}`} className={`craft craft--${g.id}`}>
              <span className="craft__kind">{g.id === 'drawing' ? 'Paper & graphite' : 'Camera & edit'}</span>
              <h3 className="craft__title">{g.title}</h3>
              <p>{g.intro}</p>
              <ul>
                {g.services.map((s) => (
                  <li key={s.id}>{s.name}</li>
                ))}
              </ul>
              <span className="link-arrow">
                Services &amp; pricing <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <h2 className="display h2">Have a photo worth drawing, or a day worth filming?</h2>
        <Link to="/contact" className="btn">
          Start a booking <Arrow />
        </Link>
      </section>

      <Modal open={!!playing} onClose={() => setPlaying(null)} label={playing?.title ?? 'Film'} wide>
        {playing && <FilmPlayer film={playing} />}
      </Modal>
    </>
  )
}
