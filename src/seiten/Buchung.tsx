import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { pakete } from '../daten/pakete'
import { EMAIL, UPGRADE_HINWEIS, UPGRADE_PREIS, ZAHLUNG_AKTIV, bedingungen } from '../daten/einstellungen'
import { euro, mailAnfrage, preisFuer, tagText } from '../komponenten/format'
import { Kalender } from '../komponenten/Kalender'
import { Upgrade } from '../komponenten/Paketteile'

export function Buchung() {
  const [params, setParams] = useSearchParams()
  const [upgrade, setUpgrade] = useState(false)
  const paket = pakete.find(p => p.id === params.get('paket')) ?? pakete[0]
  const roh = params.get('tag')
  const tag = roh === 'werktag' || roh === 'wochenende' ? roh : undefined

  function waehlen(id: string) {
    const neu = new URLSearchParams(params)
    neu.set('paket', id)
    setParams(neu, { replace: true })
  }

  return (
    <main className="buchung-page">
      <div className="page-hero">
        <div className="section-wrap page-hero__inner">
          <span className="label">Jetzt buchen</span>
          <h1 className="page-title">Dein Termin im Cockpit.</h1>
          <p className="page-sub">Wähle dein Flugpaket. Termine sind ab dem 1. Mai 2027 vorgesehen.</p>
          {ZAHLUNG_AKTIV && <p className="page-sub">Nach der Terminauswahl wirst du direkt zum Zahlungsanbieter weitergeleitet.</p>}
          <p className="page-sub buchung-bedingungen">{bedingungen.join(' ')}</p>
        </div>
      </div>
      <section className="buchung-calendly" aria-labelledby="terminbuchung">
        <div className="section-wrap">
          <div className="buchung-calendly__card">
            <div className="buchung-calendly__header">
              <h2 id="terminbuchung" className="buchung-calendly__title">{paket.calendly ? 'Wähle deinen Termin' : 'Frag deinen Wunschtermin an'}</h2>
              <div className="buchung-calendly__options">
                <div className="buchung-calendly__package">
                  <label htmlFor="buchung-paket">Flugpaket</label>
                  <select id="buchung-paket" value={paket.id} onChange={e => waehlen(e.target.value)}>
                    {pakete.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <Upgrade checked={upgrade} onChange={setUpgrade} />
              </div>
              {tag && (
                <p className="buchung-calendly__preis">
                  {euro.format(preisFuer(paket, tag) + (upgrade ? UPGRADE_PREIS : 0))} inkl. MwSt. · {tagText[tag]}
                  {paket.calendly && ' · Wähle im Kalender einen Termin an einem dieser Tage.'}
                </p>
              )}
              {upgrade && paket.calendly && <p className="buchung-calendly__preis">{UPGRADE_HINWEIS}</p>}
            </div>
            {paket.calendly ? (
              <Kalender key={paket.id} url={paket.calendly} />
            ) : (
              <div className="buchung-calendly__anfrage">
                <p>Dieses Angebot kannst du mit deinem Wunschtermin per E-Mail anfragen.</p>
                <a className="btn-primary" href={mailAnfrage(paket.name, upgrade, tag)}>Termin per E-Mail anfragen</a>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="buchung-alt">
        <div className="section-wrap buchung-alt__inner">
          <div>
            <span className="label">Alternative</span>
            <h3 className="buchung-alt__title">Lieber per E-Mail buchen?</h3>
            <p className="buchung-alt__text">Weitere Flugpakete, Gruppenbuchungen und Sonderwünsche kannst du per E-Mail anfragen.</p>
          </div>
          <a href={`mailto:${EMAIL}?subject=Buchungsanfrage`} className="btn-outline">E-Mail schreiben</a>
        </div>
      </section>
    </main>
  )
}
