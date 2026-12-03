import { Link } from 'react-router-dom'
import { ZAHLUNG_AKTIV } from '../daten/einstellungen'

export function Start() {
  return (
    <main className="home">
      <section className="hero" aria-labelledby="starttitel">
        <div className="hero__backdrop" aria-hidden="true" />
        <div className="section-wrap hero__inner">
          <div className="hero__content">
            <p className="label hero__label">Airbus A320 Simulator · Hamburg</p>
            <h1 id="starttitel">Das Cockpit<br /><em>gehört dir.</em></h1>
            <p className="hero__description">Im Westfield Hamburg-Überseequartier hebst du im A320-Simulator ab und landest selbst. Ein Instruktor begleitet dich vom Briefing bis zur Landung. Vorkenntnisse brauchst du keine.</p>
            <div className="hero__actions">
              <Link to="/pakete" className="btn-primary">Passenden Flug finden</Link>
              <Link to="/erlebnis" className="btn-outline">Simulator entdecken</Link>
            </div>
          </div>
          <small className="hero__caption">Illustrative Cockpitansicht</small>
        </div>
      </section>
      <section className="home-location" aria-labelledby="standort">
        <div className="section-wrap home-location__inner">
          <div>
            <p className="label">Geplante Eröffnung am 1. Mai 2027</p>
            <h2 id="standort">Westfield Hamburg-Überseequartier</h2>
          </div>
          <a className="btn-outline" href="https://www.google.com/maps/dir/?api=1&destination=Westfield+Hamburg-%C3%9Cberseequartier%2C+Hamburg" target="_blank" rel="noopener noreferrer">Anfahrt planen</a>
        </div>
      </section>
      <section className="home-booking" aria-labelledby="buchungsablauf">
        <div className="section-wrap">
          <h2 id="buchungsablauf">So buchst du deinen Flug</h2>
          <ol className="home-booking__steps">
            <li><h3>Flugpaket wählen</h3><p>Vergleiche die Flugpakete und öffne die Buchung für dein Wunscherlebnis.</p></li>
            <li><h3>Termin auswählen</h3><p>Wähle im Buchungskalender einen freien Termin, der dir passt.</p></li>
            <li>
              <h3>{ZAHLUNG_AKTIV ? 'Bezahlen' : 'Buchung abschließen'}</h3>
              <p>{ZAHLUNG_AKTIV
                ? 'Nach der Terminauswahl wirst du direkt zum Zahlungsanbieter weitergeleitet.'
                : 'Gib deine Kontaktdaten ein und bestätige die Buchung im Kalender.'}</p>
            </li>
          </ol>
          <Link to="/pakete" className="btn-primary">Flugpaket wählen</Link>
        </div>
      </section>
    </main>
  )
}
