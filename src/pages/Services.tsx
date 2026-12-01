import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { faqs, process, serviceGroups } from '../data/services'
import { Arrow } from '../components/Icons'

const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })

export default function Services() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Services &amp; pricing</p>
        <h1 className="display h1">Commission a piece</h1>
        <p className="lede">Choose a starting point below. Every quote is confirmed after a short chat about what you need.</p>
      </header>

      {serviceGroups.map((g) => (
        <section key={g.id} id={g.id} className="section section--tight service-group">
          <div className="section__head">
            <div>
              <p className={`eyebrow${g.id === 'film' ? ' eyebrow--rec' : ''}`}>{g.id === 'drawing' ? 'Paper & graphite' : 'Camera & edit'}</p>
              <h2 className="display h2">{g.title}</h2>
              <p className="muted">{g.intro}</p>
            </div>
          </div>
          <div className="tiers">
            {g.services.map((s) => (
              <article key={s.id} className="tier">
                <h3 className="tier__name">{s.name}</h3>
                <p className="tier__summary">{s.summary}</p>
                <p className="tier__price">
                  {s.price ? (
                    <>
                      <span className="tier__from">From</span> {naira.format(s.price)}
                      {s.unit && <span className="tier__unit"> {s.unit}</span>}
                    </>
                  ) : (
                    'Price on request'
                  )}
                </p>
                <ul className="tier__list">
                  {s.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <p className="tier__time">Turnaround: {s.turnaround}</p>
                <Link to={`/contact?service=${s.id}`} className="btn btn--ghost btn--block">
                  Ask about this
                </Link>
              </article>
            ))}
          </div>
        </section>
      ))}

      <section className="section">
        <div className="section__head">
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="display h2">From brief to delivery</h2>
          </div>
        </div>
        <ol className="steps">
          {process.map((p) => (
            <li key={p.title} className="step">
              <h3 className="step__title">{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section section--narrow">
        <h2 className="display h2">Questions</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <h2 className="display h2">Not sure which option fits?</h2>
        <Link to="/contact" className="btn">
          Describe your project <Arrow />
        </Link>
      </section>
    </>
  )
}
