import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'

import Footer from './components/Footer'
import Header from './components/Header'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Impressum from './pages/Impressum'
import Privacy from './pages/Privacy'
import Project from './pages/Project'
import Work from './pages/Work'

/**
 * Setzt bei jedem Seitenwechsel die Scrollposition.
 *
 * Ein Wechsel tauscht nur den Inhalt aus und laesst den Scrollstand stehen. Wer
 * unten in den Arbeiten steht und auf "Kontakt" klickt, landet sonst mitten in
 * der neuen Seite.
 *
 * Ein Anker in der Adresse wird beruecksichtigt, auch wenn kein Link der Seite
 * mehr einen setzt: Ein Aufruf von aussen kann es, und dann versagt der
 * Browser, weil das Ziel erst mit dem Rendern der Route entsteht.
 */
function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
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
        <Route path="/ueber-mich" element={<About />} />
        {/* Alte Adresse der Seite, falls irgendwo noch darauf verlinkt wird. */}
        <Route path="/kompetenzen" element={<Navigate to="/ueber-mich" replace />} />
        <Route path="/arbeiten" element={<Work />} />
        <Route path="/arbeiten/:slug" element={<Project />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/datenschutz" element={<Privacy />} />
        <Route path="/impressum" element={<Impressum />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
