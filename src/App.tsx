import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import Header from './components/Header'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Project from './pages/Project'
import Skills from './pages/Skills'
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
        <Route path="/kompetenzen" element={<Skills />} />
        <Route path="/arbeiten" element={<Work />} />
        <Route path="/arbeiten/:slug" element={<Project />} />
        <Route path="/kontakt" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
