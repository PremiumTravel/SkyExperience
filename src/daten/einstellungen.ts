// Zentrale Einstellungen: Links und Schalter nur hier ändern.

const CALENDLY = 'https://calendly.com/skyexperience'
export const kalender = (endung: string) => `${CALENDLY}/${endung}`

// Erst auf true setzen, wenn die Weiterleitung zum Zahlungsanbieter wirklich eingerichtet ist.
export const ZAHLUNG_AKTIV = false

export const EMAIL = 'info@skyexperience.de'

export const rechtliches = [
  { label: 'Impressum', url: 'https://travel-reiseagentur.de/de/impressum/' },
  { label: 'AGB', url: 'https://travel-reiseagentur.de/de/agb/' },
  { label: 'Datenschutz', url: 'https://travel-reiseagentur.de/de/datenschutz/' },
]

export const UPGRADE_TEXT = 'Ein Getränk und ein Snack.'
export const UPGRADE_PREIS = 4.99
export const UPGRADE_HINWEIS = 'Bitte gib „Business-Upgrade“ im Notizfeld der Buchung an.'

export const bedingungen = [
  'Eine Stornierung ist nicht möglich.',
  'Du kannst deinen Termin einmalig bis spätestens 96 Stunden vor Beginn kostenlos verschieben.',
]
