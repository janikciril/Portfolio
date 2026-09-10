import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Kompetenzen', href: '#kompetenzen' },
  { label: 'Arbeiten', href: '#portfolio' },
  { label: 'Kontakt', href: '#kontakt' },
]

const SCROLL_THRESHOLD = 50

function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)

    // Einmal direkt prüfen, falls die Seite bereits gescrollt geladen wird.
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // 1fr -> 0fr faehrt exakt auf die natuerliche Breite des Textes zusammen,
  // ohne dass man eine feste Breite raten muss.
  const collapsing = `grid transition-all duration-500 ease-in-out ${
    scrolled ? 'grid-cols-[0fr] opacity-0' : 'grid-cols-[1fr] opacity-100'
  }`

  return (
    <header
      className={`fixed top-0 z-50 w-full px-6 transition-all duration-500 ease-in-out md:px-10 ${
        scrolled
          ? 'border-b border-white/10 bg-black/70 py-3 backdrop-blur-md'
          : 'border-b border-transparent py-6'
      }`}
    >
      {/* Aussen der Innenabstand, innen die Maxbreite - genau wie beim
          Projektraster. Nur so liegen Logo und Projektkarten auf derselben
          linken Kante. */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <a
          href="#"
          aria-label="Janik Honegger – zum Seitenanfang"
          className="font-display flex items-center text-2xl leading-none sm:text-3xl"
        >
          {/* overflow-hidden klippt nicht nur seitlich, sondern auch oben und
              unten an der Zeilenhoehe. Wegen leading-none ist die Box genau
              1em hoch, die Unterlaengen von "gg" ragen aber darueber hinaus.
              py-1 vergroessert die Klipp-Box, -my-1 nimmt die Hoehe fuer das
              Layout wieder zurueck. */}
          <span>J</span>
          <span className={collapsing}>
            <span className="-my-1 overflow-hidden py-1">anik&nbsp;</span>
          </span>
          <span>H</span>
          <span className={collapsing}>
            <span className="-my-1 overflow-hidden py-1">onegger</span>
          </span>
        </a>

        <nav className="flex items-center gap-5 text-sm text-white/60 sm:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
