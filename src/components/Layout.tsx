import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { SocialIcon } from './Icons'
import { useMotion } from '../motion/useMotion'

const year = new Date().getFullYear()

const links = [
  { to: '/art', label: 'Art' },
  { to: '/films', label: 'Films' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  useMotion()

  // Lock page scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <div className="nav__inner">
          <Link to="/" className="brand" aria-label={`${site.brand} home`}>
            <img className="brand__logo" src="/brand/justice-art.webp" alt="" width={575} height={320} />
            <span className="brand__rule" aria-hidden="true" />
            <img className="brand__logo" src="/brand/justice-media.webp" alt="" width={547} height={320} />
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
            <Link to="/contact" className="btn btn--small">
              Book
            </Link>
          </nav>
        </div>
      </header>

      <main id="main">
        <div className="page" key={pathname}>
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__top">
            <ul className="footer__nav">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
            <ul className="footer__socials">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.label}: ${s.handle}`}>
                    <SocialIcon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="footer__fine">
            Copyright © {year} {site.name} · {site.brand}. All artwork and footage remain the property of the artist.
          </p>
        </div>
      </footer>
    </>
  )
}
