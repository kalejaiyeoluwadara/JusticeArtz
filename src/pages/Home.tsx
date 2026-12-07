import { useRef } from 'react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { artById, artworks } from '../data/artworks'
import { serviceGroups } from '../data/services'
import { site } from '../data/site'
import { Frame } from '../components/Frame'
import { finishFor } from '../components/media'
import { Gallery } from '../components/Gallery'
import { Particles } from '../components/Particles'
import { Compare, MoreLink } from '../components/Compare'
import { ScrollWords, ScrollZoom } from '../motion/scroll'
import { useHeroScroll } from '../motion/hooks'

export default function Home() {
  const heroArt = artById('pizzle')!
  const tileArt = artById('the-graduate')!
  const latestArt = artById('the-guitarist')!
  const statementArt = artById('the-family')!
  const selected = artworks.filter((a) => a.category !== 'In progress')
  const drawing = serviceGroups.find((g) => g.id === 'drawing')!
  const hero = useRef<HTMLElement>(null)
  const heroMotion = useHeroScroll(hero)

  return (
    <>
      {/* Hero */}
      <section className="hero" ref={hero}>
        <Particles />
        <motion.div className="hero__copy enter" style={heroMotion.copy}>
          <p className="eyebrow hero__brand gradient-text">Justice Artz</p>
          <h1 className="headline-hero hero__title">
            <span className="line">
              <span>Drawn by hand</span>
            </span>
            <span className="line" style={{ ['--l' as string]: 1 }}>
              <span>in charcoal</span>
            </span>
            <span className="line" style={{ ['--l' as string]: 2 }}>
              <span>and graphite.</span>
            </span>
          </h1>
          <p className="subhead" style={{ margin: '0 auto' }}>
            Pencil portraits by {site.name}.
          </p>
          <div className="ctas">
            <Link to="/contact" className="btn">
              Book a commission
            </Link>
            <MoreLink to="/art">See the drawings</MoreLink>
          </div>
        </motion.div>
        <motion.div className="hero__stage" style={heroMotion.stage}>
          <Frame art={heroArt} finish="ebony" className="rise" priority sizes="(max-width: 734px) 90vw, 500px" />
        </motion.div>
      </section>

      {/* Highlights */}
      <section className="section section--tight">
        <div className="container--wide">
          <h2 className="headline reveal section-head">One craft. Every detail.</h2>
          <div className="bento">
            <div className="tile tile--wide tile--split reveal">
              <div>
                <p className="tile__kicker">Pencil portraits</p>
                <h3 className="tile__title">Every hair. Every crease. By hand.</h3>
                <p className="tile__text">
                  Built up in layers of charcoal and graphite, from a light sketch to deep, photographic shadows.
                </p>
                <MoreLink to="/art">Explore the art</MoreLink>
              </div>
              <div className="tile__art">
                <Frame art={tileArt} finish="oak" showLabel={false} sizes="260px" />
              </div>
            </div>
            <div className="tile tile--glow reveal">
              <p className="tile__kicker">Commissions</p>
              <h3 className="tile__title">Made from your photo.</h3>
              <p className="tile__text">A4 to A2. One face or the whole family.</p>
              <p className="tile__big gradient-text">A4–A2</p>
              <MoreLink to="/services#drawing">See sizes</MoreLink>
            </div>
            <div className="tile reveal">
              <p className="tile__kicker">The medium</p>
              <h3 className="tile__title">Nothing but pencil and patience.</h3>
              <ul className="tile__stack" aria-label="Materials">
                <li>Charcoal.</li>
                <li>Graphite.</li>
                <li>Pencil.</li>
                <li className="gradient-text">Paper.</li>
              </ul>
            </div>
            <div className="tile tile--wide tile--split reveal">
              <div>
                <p className="tile__kicker">Latest piece</p>
                <h3 className="tile__title">{latestArt.title}</h3>
                <p className="tile__text">{latestArt.medium}.</p>
                <MoreLink to="/art">See all drawings</MoreLink>
              </div>
              <div className="tile__art">
                <Frame art={latestArt} finish="ebony" showLabel={false} sizes="260px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Drawings gallery */}
      <section className="section light" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <div className="container--wide section-head section-head--row reveal" style={{ boxSizing: 'content-box', padding: '0 var(--gutter)' }}>
          <h2 className="headline">Selected drawings.</h2>
          <MoreLink to="/art">View all</MoreLink>
        </div>
        <Gallery label="Selected drawings" className="stagger stagger--x">
          {selected.map((a, i) => (
            <div key={a.id} className="gallery__card">
              <Frame art={a} finish={finishFor(i)} sizes="320px" />
            </div>
          ))}
        </Gallery>
      </section>

      {/* Statement piece */}
      <section className="section">
        <div className="container--wide">
          <div className="center section-head reveal">
            <p className="eyebrow">Statement piece</p>
            <h2 className="headline">A whole family, by hand.</h2>
          </div>
          <ScrollZoom className="statement">
            <Frame art={statementArt} finish="oak" sizes="(max-width: 834px) 90vw, 760px" />
          </ScrollZoom>
        </div>
      </section>

      {/* Compare */}
      <section className="section light">
        <div className="container">
          <div className="center section-head reveal">
            <h2 className="headline">Which portrait is right for you?</h2>
          </div>
          <Compare group={drawing} className="stagger" />
          <p className="center" style={{ marginTop: 56 }}>
            <MoreLink to="/services">See all sizes and pricing</MoreLink>
          </p>
        </div>
      </section>

      {/* Finale */}
      <section className="finale">
        <ScrollWords className="headline" parts={['Your story,', { text: 'in charcoal and graphite.', className: 'gradient-text' }]} />
        <div className="ctas reveal">
          <Link to="/contact" className="btn">
            Start a booking
          </Link>
          <MoreLink to="/services">See pricing</MoreLink>
        </div>
      </section>
    </>
  )
}
