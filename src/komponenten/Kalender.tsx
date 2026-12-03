import { useState } from 'react'
import { rechtliches } from '../daten/einstellungen'

// Calendly wird erst nach einem Klick geladen: vorher gehen keine Daten an Calendly.
export function Kalender({ url }: { url: string }) {
  const [geladen, setGeladen] = useState(false)
  const farben = 'background_color=161F2E&primary_color=DFC398&text_color=F5F0E8&embed_type=Inline&embed_domain=1'
  if (geladen) {
    return (
      <div className="buchung-calendly__widget">
        <iframe title="Calendly Terminkalender" src={`${url}?${farben}`} width="100%" height="700" style={{ border: 0 }} />
      </div>
    )
  }
  return (
    <div className="buchung-calendly__anfrage">
      <p>
        Der Terminkalender kommt von Calendly, einem Anbieter aus den USA. Mit dem Klick willigst du ein, dass
        der Kalender geladen wird und dabei Daten wie deine IP-Adresse an Calendly übertragen werden. Mehr dazu:{' '}
        <a className="textlink" href="https://calendly.com/de/privacy" target="_blank" rel="noopener noreferrer">Datenschutzhinweis von Calendly</a>
        {' · '}
        <a className="textlink" href={rechtliches[2].url} target="_blank" rel="noopener noreferrer">Datenschutz</a>.
      </p>
      <button type="button" className="btn-primary" onClick={() => setGeladen(true)}>Kalender laden</button>{' '}
      <a className="btn-outline" href={url} target="_blank" rel="noopener noreferrer">Bei Calendly öffnen</a>
    </div>
  )
}
