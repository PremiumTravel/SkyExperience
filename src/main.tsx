import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/inter/latin-300.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import './styles.css'
import { Fuss, Kopf } from './komponenten/Rahmen'
import { Start } from './seiten/Start'
import { Erlebnis } from './seiten/Erlebnis'
import { Pakete } from './seiten/Pakete'
import { Buchung } from './seiten/Buchung'
import { Kontakt } from './seiten/Kontakt'

function NachOben() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Kopf />
      <NachOben />
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/erlebnis" element={<Erlebnis />} />
        <Route path="/pakete" element={<Pakete />} />
        <Route path="/buchung" element={<Buchung />} />
        <Route path="/kontakt" element={<Kontakt />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Fuss />
    </HashRouter>
  </StrictMode>,
)
