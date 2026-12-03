import { pakete } from '../daten/pakete'
import { UPGRADE_PREIS, UPGRADE_TEXT, bedingungen } from '../daten/einstellungen'
import { euro } from '../komponenten/format'
import { Konfigurator } from '../komponenten/Konfigurator'
import { Paketkarte } from '../komponenten/Paketteile'

// Die Aktion blendet sich ab dem 1. April 2027 selbst aus.
const aktionsEnde = Date.parse('2027-04-01T00:00:00+02:00')

export function Pakete() {
  return (
    <main className="pakete-page">
      <div className="page-hero">
        <div className="section-wrap page-hero__inner">
          <span className="label">Unsere Pakete</span>
          <h1 className="page-title">Wähle dein Erlebnis.</h1>
          <p className="page-sub">Alle Flüge beinhalten ein Briefing, persönliche Begleitung im Cockpit und ein digitales Zertifikat. Du hast die Wahl zwischen 30 Minuten und 3 Stunden.</p>
        </div>
      </div>
      <section className="pakete-section">
        <div className="section-wrap">
          {Date.now() < aktionsEnde && (
            <section className="pakete-aktion" aria-labelledby="pakete-aktion-titel">
              <div>
                <p className="label">Early Boarding</p>
                <h2 id="pakete-aktion-titel">10 % Frühbucherrabatt</h2>
                <p>Für Classic Flight und Buddy Erlebnis.</p>
              </div>
              <p className="pakete-aktion__frist">Bis einschließlich <time dateTime="2027-03-31">31. März 2027</time></p>
            </section>
          )}
          <Konfigurator />
          <div className="pakete-grid">{pakete.map(p => <Paketkarte key={p.id} paket={p} />)}</div>
          <section className="pakete-sonderevent" aria-labelledby="nachtflug-titel">
            <p className="label">Sonderevent</p>
            <h2 id="nachtflug-titel">Nachtflug-Event</h2>
            <p>Erlebe Hamburg bei Nacht aus dem Cockpit. Die Termine werden separat angekündigt.</p>
          </section>
        </div>
      </section>
      <section className="pakete-info">
        <details className="section-wrap">
          <summary className="pakete-info__summary">Leistungen, Upgrades und Buchungsbedingungen</summary>
          <div className="pakete-info__grid">
            <div className="pakete-info__card">
              <span className="label">Gut zu wissen</span>
              <h3>Im Preis enthalten</h3>
              <ul>
                <li>Pre-Flight-Briefing</li>
                <li>Instruktor-Begleitung während des gesamten Flugs</li>
                <li>Digitales Zertifikat nach dem Flug</li>
                <li>Nutzung aller Simulatorfunktionen</li>
              </ul>
            </div>
            <div className="pakete-info__card">
              <h3>Business Upgrade</h3>
              <p>{UPGRADE_TEXT} Aufpreis: {euro.format(UPGRADE_PREIS)}.</p>
            </div>
            <div className="pakete-info__card">
              <h3>Buchungsbedingungen</h3>
              <ul>
                <li>Online buchbare Pakete sind direkt mit dem Kalender verlinkt</li>
                <li>Den After Work Flight per E-Mail anfragen</li>
                {bedingungen.map(b => <li key={b}>{b}</li>)}
                <li>Gutscheine erhältlich</li>
              </ul>
            </div>
          </div>
        </details>
      </section>
    </main>
  )
}
