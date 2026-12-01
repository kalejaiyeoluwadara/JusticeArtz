import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { site } from '../data/site'
import { serviceGroups } from '../data/services'
import { SocialIcon } from '../components/Icons'

export default function Contact() {
  const [params] = useSearchParams()
  const [sent, setSent] = useState(false)
  const allServices = serviceGroups.flatMap((g) => g.services)
  const preset = allServices.some((s) => s.id === params.get('service')) ? params.get('service')! : ''

  // No backend yet: compose an email in the visitor's mail app.
  // TODO: swap for a form service (e.g. Formspree) or an API route when ready.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const service = allServices.find((s) => s.id === data.get('service'))?.name ?? 'Something else'
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || '—'}`,
      `Service: ${service}`,
      `Date needed: ${data.get('date') || '—'}`,
      '',
      String(data.get('message')),
    ].join('\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Booking enquiry — ${service}`)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <section className="section">
      <div className="container--wide contact">
      <div className="contact__intro">
        <p className="eyebrow">Contact</p>
        <h1 className="headline" style={{ marginBottom: 20 }}>
          Let's make something.
        </h1>
        <p className="subhead">Tell Tosin what you have in mind. You'll get a reply with availability and a quote.</p>
        <ul className="contact__direct">
          <li>
            <span className="label">Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <span className="label">Phone</span>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
          </li>
          {site.whatsapp && (
            <li>
              <span className="label">WhatsApp</span>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
                Message on WhatsApp
              </a>
            </li>
          )}
        </ul>
        <ul className="contact__socials">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer">
                <SocialIcon name={s.label} /> {s.handle}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" required autoComplete="name" />
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="phone">
              Phone <span className="optional">(optional)</span>
            </label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" />
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="service">What do you need?</label>
            <select id="service" name="service" defaultValue={preset}>
              <option value="">Something else</option>
              {serviceGroups.map((g) => (
                <optgroup key={g.id} label={g.title}>
                  {g.services.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="date">
              Date needed <span className="optional">(optional)</span>
            </label>
            <input id="date" name="date" type="date" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="message">Project details</label>
          <textarea id="message" name="message" rows={6} required placeholder="Who or what, size or length, location, and any references." />
        </div>
        <button type="submit" className="btn">
          Send enquiry
        </button>
        {sent && (
          <p className="form__note" role="status">
            Your email app should open with the enquiry filled in. If it doesn't, email {site.email} directly.
          </p>
        )}
      </form>
      </div>
    </section>
  )
}
