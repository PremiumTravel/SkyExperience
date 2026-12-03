import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/logo.webp'
import { EMAIL, rechtliches } from '../daten/einstellungen'

const navigation = [
  { to: '/', label: 'Start' },
  { to: '/erlebnis', label: 'Erlebnis' },
  { to: '/pakete', label: 'Pakete' },
  { to: '/kontakt', label: 'Kontakt' },
]

export function Kopf() {
  const { key } = useLocation()
  const [offenFuer, setOffenFuer] = useState<string>()
  const offen = offenFuer === key
  const zu = () => setOffenFuer(undefined)
  return (
    <header className="navbar">
      <div className="section-wrap navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="SkyExperience – Startseite">
          <span className="navbar__logo-wordmark" aria-hidden="true">
            <img src={logo} alt="" width="941" height="1671" />
          </span>
        </Link>
        <button className="navbar__burger" type="button" aria-controls="hauptnavigation" aria-expanded={offen}
          onClick={() => setOffenFuer(offen ? undefined : key)}>
          {offen ? 'Schließen' : 'Menü'}
          <span aria-hidden="true" />
        </button>
        <nav id="hauptnavigation" aria-label="Hauptnavigation"
          className={`navbar__nav${offen ? ' navbar__nav--open' : ''}`}
          onKeyDown={e => {
            if (e.key === 'Escape') { zu(); document.querySelector<HTMLButtonElement>('.navbar__burger')?.focus() }
          }}>
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} end className="navbar__link" onClick={zu}>{label}</NavLink>
          ))}
          <NavLink to="/buchung" className="btn-primary navbar__cta" onClick={zu}>Termin buchen</NavLink>
        </nav>
      </div>
    </header>
  )
}

export function Fuss() {
  return (
    <footer className="footer">
      <div className="section-wrap footer__brand">
        <div className="footer__logo">
          <img src={logo} alt="SkyExperience" width="941" height="1671" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="section-wrap footer__inner">
        <span>© {new Date().getFullYear()} SkyExperience · Hamburg</span>
        <nav className="footer__recht" aria-label="Rechtliches">
          {rechtliches.map(r => (
            <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer">{r.label}</a>
          ))}
        </nav>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
    </footer>
  )
}
