import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import Header from './components/Header'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Work from './pages/Work'

/**
 * Springt zu dem Abschnitt, auf den die Adresse zeigt.
 *
 * Der Browser macht das von selbst, solange ein Anker im gleichen Dokument
 * liegt. Ein Klick auf "Arbeiten" von der Kontaktseite aus wechselt aber die
 * Route, und der Abschnitt entsteht erst mit dem Rendern der Startseite --
 * zu dem Zeitpunkt hat der Browser den Sprung schon aufgegeben.
 */
function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      // Ohne Anker faengt jede Seite oben an. Ohne das behielte ein Wechsel
      // den Scrollstand der vorherigen Seite.
      window.scrollTo(0, 0)
      return
    }

    document.querySelector(hash)?.scrollIntoView()
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <>
      <ScrollToHash />
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/arbeiten" element={<Work />} />
        <Route path="/kontakt" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
