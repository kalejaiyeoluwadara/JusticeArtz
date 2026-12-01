import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { faqs, process, serviceGroups } from '../data/services'
import { Compare } from '../components/Compare'

export default function Services() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Services</p>
        <h1 className="headline-hero">Commission a piece.</h1>
        <p className="subhead">Pick a starting point. Every quote is confirmed after a short chat about what you need.</p>
      </header>

      {serviceGroups.map((g, i) => (
        <section key={g.id} id={g.id} className={`section${i % 2 === 0 ? ' light' : ''}`}>
          <div className="container">
            <div className="center section-head reveal">
              <p className="eyebrow">{g.id === 'drawing' ? 'Pencil commissions' : 'Video production'}</p>
              <h2 className="headline">{g.id === 'drawing' ? 'Which size is right for you?' : 'Which shoot is right for you?'}</h2>
              <p className="subhead">{g.intro}</p>
            </div>
            <div className="reveal">
              <Compare group={g} />
            </div>
          </div>
        </section>
      ))}

      <section className="section light">
        <div className="container--wide">
          <div className="center section-head reveal">
            <h2 className="headline">From brief to delivery.</h2>
          </div>
          <ol className="steps reveal">
            {process.map((p) => (
              <li key={p.title} className="step">
                <h3 className="step__title">{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>

          <h2 className="headline-sm center" style={{ margin: '120px 0 32px' }}>
            Questions? Answers.
          </h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="finale">
        <h2 className="headline">Not sure which fits?</h2>
        <div className="ctas">
          <Link to="/contact" className="btn">
            Describe your project
          </Link>
        </div>
      </section>
    </>
  )
}
