import { useState } from 'react'
import type { Paket } from '../daten/pakete'
import { UPGRADE_HINWEIS, UPGRADE_PREIS, UPGRADE_TEXT } from '../daten/einstellungen'
import { euro, mailAnfrage, personenText } from './format'

export function Upgrade({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="business-upgrade">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="business-upgrade__details">
        <strong>Business-Upgrade hinzufügen</strong>
        <span>{UPGRADE_TEXT}</span>
      </span>
      <span className="business-upgrade__price">+ {euro.format(UPGRADE_PREIS)}</span>
    </label>
  )
}

export function Paketkarte({ paket }: { paket: Paket }) {
  const [upgrade, setUpgrade] = useState(false)
  const extra = upgrade ? UPGRADE_PREIS : 0
  const wochenende = paket.preisWochenende
  return (
    <article className={`paket-card${paket.featured ? ' paket-card--featured' : ''}`}>
      {paket.featured && <div className="paket-card__badge">Beliebt</div>}
      <div className="paket-card__header">
        <span className="label paket-card__label">{personenText(paket.personen)}</span>
        <h3 className="paket-card__name">{paket.name}</h3>
        <div className="paket-card__meta"><span className="paket-card__dauer">{paket.flugzeit} Min. Flugzeit</span></div>
      </div>
      <p className="paket-card__desc">{paket.beschreibung}</p>
      <details className="paket-card__details">
        <summary>Paketdetails</summary>
        <ul className="paket-card__highlights">
          {paket.highlights.map(h => <li key={h}><span className="paket-card__check">✦</span>{h}</li>)}
        </ul>
      </details>
      <div className="paket-card__price">
        <div className="paket-card__rates">
          <div>
            {wochenende !== undefined && <span className="paket-card__price-label">Mo–Fr</span>}
            <span className="paket-card__price-amount">{euro.format(paket.preis + extra)}</span>
          </div>
          {wochenende !== undefined && (
            <div>
              <span className="paket-card__price-label">Sa–So</span>
              <span className="paket-card__price-amount">{euro.format(wochenende + extra)}</span>
            </div>
          )}
        </div>
        <span className="paket-card__price-label">{upgrade ? 'inkl. Upgrade und MwSt.' : 'inkl. MwSt.'}</span>
      </div>
      <Upgrade checked={upgrade} onChange={setUpgrade} />
      {upgrade && paket.calendly && <p className="paket-card__desc">{UPGRADE_HINWEIS}</p>}
      <div className="paket-card__actions">
        {paket.calendly ? (
          <a href={paket.calendly} target="_blank" rel="noopener noreferrer" className="btn-primary paket-card__book">Jetzt buchen</a>
        ) : (
          <a href={mailAnfrage(paket.name, upgrade)} className="btn-primary paket-card__book">Termin anfragen</a>
        )}
      </div>
    </article>
  )
}

