import { Link } from 'react-router-dom'
import { EMAIL } from '../daten/einstellungen'

export function Kontakt() {
  return (
    <main className="kontakt-page">
      <div className="page-hero">
        <div className="section-wrap page-hero__inner">
          <span className="label">Kontakt</span>
          <h1 className="page-title">Wie können wir helfen?</h1>
          <p className="page-sub">Für Buchungen nutze bitte direkt unseren Kalender. Für alle anderen Fragen — Corporate Events, Gutscheine, Presse — erreichst du uns hier.</p>
        </div>
      </div>
      <section className="kontakt-section">
        <div className="section-wrap kontakt-grid">
          <div className="kontakt-success">
            <h3>Schreib uns</h3>
            <p>Wir beantworten deine Fragen per E-Mail.</p>
            <a className="btn-primary" href={`mailto:${EMAIL}?subject=Kontaktanfrage`}>E-Mail schreiben</a>
          </div>
          <aside className="kontakt-info">
            <div className="kontakt-info__block">
              <span className="label">Adresse</span>
              <p>Westfield Hamburg-Überseequartier<br />San-Francisco-Straße / Ecke Überseeallee · Erdgeschoss<br />HafenCity · Hamburg<br />Geplante Eröffnung am 1. Mai 2027</p>
            </div>
            <div className="kontakt-info__block">
              <span className="label">E-Mail</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
            <div className="kontakt-info__block">
              <span className="label">Öffnungszeiten</span>
              <p>Täglich von 10 bis 22 Uhr</p>
            </div>
            <div className="kontakt-info__block">
              <span className="label">Schnellbuchung</span>
              <p>Direkt einen Termin buchen:</p>
              <Link to="/buchung" className="btn-outline">Zum Buchungskalender</Link>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}
