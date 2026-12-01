import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { SocialIcon } from './Icons'

const year = new Date().getFullYear()

const links = [
  { to: '/art', label: 'Art' },
  { to: '/films', label: 'Films' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Reset scroll on navigation; the mobile menu closes via the nav's click handler.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <Link to="/" className="brand" aria-label={`${site.brand} — home`}>
          <span className="brand__mark" aria-hidden="true">JM</span>
          <span className="brand__name">{site.brand}</span>
        </Link>
        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav__bars" aria-hidden="true" />
        </button>
        <nav
          id="primary-nav"
          className={`nav__links${open ? ' is-open' : ''}`}
          aria-label="Main"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a')) setOpen(false)
          }}
        >
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav__link">
              {l.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="btn btn--small">
            Book Tosin
          </NavLink>
        </nav>
      </header>

      <main id="main">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <div>
            <p className="footer__brand">{site.brand}</p>
            <p className="footer__line">Pencil drawings &amp; films by {site.name}.</p>
          </div>
          <ul className="footer__socials">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.label} — ${s.handle}`}>
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="footer__fine">
          © {year} {site.name}. All artwork and footage remain the property of the artist.
        </p>
      </footer>
    </>
  )
}
