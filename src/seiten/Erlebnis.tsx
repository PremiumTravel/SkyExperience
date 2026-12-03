import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { phasen, technik } from '../daten/flug'

const ausloeser = () => Math.min(window.innerHeight * (window.innerWidth <= 760 ? 0.62 : 0.53), 530)

export function Erlebnis() {
  const [aktiv, setAktiv] = useState(0)
  const szenen = useRef<HTMLDivElement>(null)
  const schritte = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    let frame = 0
    function pruefen() {
      frame = 0
      const linie = ausloeser()
      let neu = 0
      schritte.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= linie) neu = i })
      setAktiv(neu)
      const anflug = schritte.current[2]?.getBoundingClientRect()
      if (anflug) {
        const anteil = Math.max(0, Math.min(1, (linie - anflug.top) / Math.max(1, anflug.height)))
        szenen.current?.style.setProperty('--approach-zoom', String(1 + anteil * 0.24))
      }
    }
    const planen = () => { frame ||= requestAnimationFrame(pruefen) }
    pruefen()
    window.addEventListener('scroll', planen, { passive: true })
    window.addEventListener('resize', planen)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', planen)
      window.removeEventListener('resize', planen)
    }
  }, [])

  function springen(i: number) {
    const el = schritte.current[i]
    if (!el) return
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - ausloeser() + 12, behavior: 'instant' })
    setAktiv(i)
  }

  return (
    <main className="erlebnis-page">
      <section className="flight-intro" aria-labelledby="erlebnis-titel">
        <div className="section-wrap flight-intro__inner">
          <p className="label">Airbus A320 Simulator · Hamburg</p>
          <h1 id="erlebnis-titel">Du sitzt vorne.</h1>
          <p>Vor dir die Startbahn. Neben dir dein Instruktor. Du hast die Kontrolle.</p>
        </div>
      </section>
      <section className="section-wrap flight" aria-labelledby="flugphasen">
        <h2 id="flugphasen" className="section-title">Vom Briefing bis zur Landung</h2>
        <div className="flight__layout">
          <figure className="flight__stage">
            <div className="flight__scenes" ref={szenen} aria-hidden="true">
              {phasen.map((p, i) => (
                <img key={p.name} src={p.image} alt="" loading="lazy" decoding="async" style={{ objectPosition: p.position }}
                  className={`flight__scene${i === 2 ? ' flight__scene--approach' : ''}${i === aktiv ? ' flight__scene--active' : ''}`} />
              ))}
              <span className="flight__scene-label">{phasen[aktiv].name}</span>
            </div>
            <div className="flight__controls" role="group" aria-label="Flugphase auswählen">
              {phasen.map((p, i) => (
                <button key={p.name} type="button" aria-current={i === aktiv ? 'step' : undefined} onClick={() => springen(i)}>{p.name}</button>
              ))}
            </div>
            <figcaption>Illustrative Szenen</figcaption>
          </figure>
          <ol className="flight__steps" aria-label="Ablauf deines Simulatorflugs" role="list">
            {phasen.map((p, i) => (
              <li key={p.name} ref={el => { schritte.current[i] = el }} className={i === aktiv ? 'flight__step flight__step--active' : 'flight__step'}>
                <p className="label">{p.name}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <Link to="/pakete" className="btn-primary flight__cta">Flugpaket wählen</Link>
      </section>
      <details className="section-wrap simulator-specs">
        <summary>Technische Daten zum Simulator</summary>
        <dl className="simulator-specs__grid">
          {technik.map(t => <div key={t.label}><dt>{t.label}</dt><dd>{t.value}</dd></div>)}
        </dl>
      </details>
    </main>
  )
}
