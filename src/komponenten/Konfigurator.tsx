import { useState } from 'react'
import { Link } from 'react-router-dom'
import { pakete, type Paket } from '../daten/pakete'
import { euro, preisFuer, tagText, type Tag } from './format'

const maxPersonen = Math.max(...pakete.map(p => p.personen[1]))
const personenWahl = Array.from({ length: maxPersonen }, (_, i) => i + 1)

export function Konfigurator() {
  const [personen, setPersonen] = useState(1)
  const [wunschzeit, setZeit] = useState(60)
  const [tag, setTag] = useState<Tag>('werktag')
  const passend = pakete.filter(({ personen: [von, bis] }) => von <= personen && personen <= bis)
  const zeiten = [...new Set(passend.map(p => p.flugzeit))].sort((a, b) => a - b)
  const zeit = zeiten.includes(wunschzeit) ? wunschzeit : zeiten[0]
  const [erstes, ...weitere] = passend.filter(p => p.flugzeit === zeit).sort((a, b) => preisFuer(a, tag) - preisFuer(b, tag))
  const ziel = (p: Paket) => `/buchung?${new URLSearchParams({ paket: p.id, tag })}`
  return (
    <section className="flug-konfigurator" aria-labelledby="flug-finden">
      <div>
        <h2 id="flug-finden">Finde deinen Flug</h2>
        <div className="flug-konfigurator__auswahl">
          <label>Personen
            <select value={personen} onChange={e => setPersonen(Number(e.target.value))}>
              {personenWahl.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <label>Flugzeit
            <select value={zeit} onChange={e => setZeit(Number(e.target.value))}>
              {zeiten.map(n => <option key={n} value={n}>{n} Min.</option>)}
            </select>
          </label>
          <label>Wunschzeitraum
            <select value={tag} onChange={e => setTag(e.target.value as Tag)}>
              <option value="werktag">Montag–Freitag</option>
              <option value="wochenende">Samstag–Sonntag</option>
            </select>
          </label>
        </div>
      </div>
      <div className="flug-konfigurator__ergebnis" aria-live="polite">
        {erstes ? (
          <>
            <h3>{erstes.name}</h3>
            <p>{erstes.beschreibung}</p>
            <p className="flug-konfigurator__preis">{euro.format(preisFuer(erstes, tag))}<span>{tagText[tag]} · inkl. MwSt.</span></p>
            <Link to={ziel(erstes)} className="btn-primary">{erstes.calendly ? 'Termin auswählen' : 'Zur Terminanfrage'}</Link>
            {weitere.length > 0 && (
              <ul className="flug-konfigurator__alternativen" aria-label="Weitere passende Angebote">
                {weitere.map(p => <li key={p.id}><Link to={ziel(p)}>{p.name} · {euro.format(preisFuer(p, tag))}</Link></li>)}
              </ul>
            )}
          </>
        ) : <p>Für diese Gruppengröße ist aktuell kein Paket verfügbar.</p>}
      </div>
    </section>
  )
}
