import type { Paket } from '../daten/pakete'
import { EMAIL, UPGRADE_PREIS, UPGRADE_TEXT } from '../daten/einstellungen'

export type Tag = 'werktag' | 'wochenende'
export const tagText: Record<Tag, string> = { werktag: 'Mo–Fr', wochenende: 'Sa–So' }
export const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })

export const personenText = ([von, bis]: [number, number]) =>
  von === bis ? (von === 1 ? '1 Person' : `${von} Personen`) : `${von}–${bis} Personen`

export const preisFuer = (p: Paket, tag: Tag) => (tag === 'wochenende' ? p.preisWochenende ?? p.preis : p.preis)

export function mailAnfrage(name: string, upgrade: boolean, tag?: Tag) {
  const betreff = encodeURIComponent(`Buchungsanfrage – ${name}`)
  const text = [
    `Ich möchte ${name}${upgrade ? ' mit Business-Upgrade' : ''} anfragen.`,
    upgrade ? `${UPGRADE_TEXT} Aufpreis: ${euro.format(UPGRADE_PREIS)}.` : '',
    tag ? `Bevorzugte Tage: ${tagText[tag]}.` : '',
    'Mein Wunschtermin: ',
  ].filter(Boolean).join('\r\n\r\n')
  return `mailto:${EMAIL}?subject=${betreff}&body=${encodeURIComponent(text)}`
}
