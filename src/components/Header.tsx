import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link, useLocation } from 'react-router-dom'

// Jeder Punkt ist eine eigene Seite. Die Reihenfolge ist die der Navigation.
const navLinks = [
  { label: 'Über mich', to: '/ueber-mich' },
  { label: 'Arbeiten', to: '/arbeiten' },
  { label: 'Kontakt', to: '/kontakt' },
]

const SCROLL_THRESHOLD = 50

function isCurrentPath(to: string, pathname: string) {
  return pathname === to || pathname.startsWith(`${to}/`)
}

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)

    // Einmal direkt prüfen, falls die Seite bereits gescrollt geladen wird.
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    // Solange das Overlay offen ist, soll die Seite dahinter still stehen.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [menuOpen])

  // 1fr -> 0fr faehrt exakt auf die natuerliche Breite des Textes zusammen,
  // ohne dass man eine feste Breite raten muss. Unter md bleiben die Teile
  // ausgeblendet: Dort ist zu wenig Platz fuer den ganzen Namen, und der
  // Flexbox-Druck der Navigation wuerde ihn mitten im Wort abschneiden.
  const collapsing = `hidden transition-all duration-500 ease-in-out md:grid ${
    scrolled ? 'grid-cols-[0fr] opacity-0' : 'grid-cols-[1fr] opacity-100'
  }`

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full px-6 transition-all duration-500 ease-in-out md:px-10 ${
          scrolled
            ? 'border-b border-ink/10 bg-canvas/70 py-3 backdrop-blur-md'
            : 'border-b border-transparent py-6'
        }`}
      >
        {/* Bewusst ohne Maxbreite: Logo und Navigation gehen bis an den Rand,
            nur der Innenabstand des Headers haelt sie davon weg. Das
            Projektraster nutzt denselben Innenabstand, damit Logo und
            Projektkarten auf derselben linken Kante liegen. */}
        <div className="flex w-full items-center justify-between">
          <Link
            to="/"
            aria-label="Janik Honegger – zum Seitenanfang"
            className="flex flex-col items-start"
          >
            <span className="flex items-center text-2xl leading-none font-bold sm:text-3xl">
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
            </span>

            {/* Die Funktion steht unter dem Namen, gleiche Schrift, aber leicht.
                Beim Scrollen faehrt sie mit dem Namen ein: Neben dem
                zusammengezogenen "JH" haette sie keinen Bezug mehr. Unter md
                fehlt der Platz, dort bleibt es beim "JH". */}
            <span
              className={`hidden transition-all duration-500 ease-in-out md:grid ${
                scrolled ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'
              }`}
            >
              <span className="overflow-hidden">
                <span className="block pt-1.5 text-[13px] leading-snug font-light">
                  Multimediaproducer
                </span>
              </span>
            </span>
          </Link>

          {/* Die Seite, auf der man steht, steht in voller Farbe. Projektseiten
              unter /arbeiten zaehlen zur selben Rubrik, deshalb reicht der
              Praefix. */}
          <nav className="hidden items-center gap-5 text-sm font-medium text-ink/60 sm:gap-8 md:flex">
            {navLinks.map((link) => {
              const current = isCurrentPath(link.to, pathname)

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={current ? 'page' : undefined}
                  className={`transition-colors duration-300 hover:text-ink ${
                    current ? 'text-ink' : ''
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Die beiden Striche drehen sich zum Kreuz, sobald das Menue offen
              ist. -mr-2 holt die 44px-Tap-Flaeche optisch an die Textkante
              zurueck, ohne sie zu verkleinern. */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Menü schliessen' : 'Menü öffnen'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="relative -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
          >
            <span
              className={`absolute h-0.5 w-6 rounded-full bg-ink transition-transform duration-300 ease-in-out ${
                menuOpen ? 'rotate-45' : '-translate-y-1'
              }`}
            />
            <span
              className={`absolute h-0.5 w-6 rounded-full bg-ink transition-transform duration-300 ease-in-out ${
                menuOpen ? '-rotate-45' : 'translate-y-1'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Bewusst neben dem Header und nicht darin: Der Header bekommt beim
          Scrollen backdrop-blur, und ein backdrop-filter macht das Element zum
          Bezugsrahmen fuer fixed positionierte Kinder. Das Overlay wuerde sich
          dann an der Header-Hoehe ausrichten statt am Viewport. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-canvas/95 backdrop-blur-md md:hidden"
          >
            {navLinks.map((link) => {
              const current = isCurrentPath(link.to, pathname)

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  aria-current={current ? 'page' : undefined}
                  className={`text-3xl font-medium transition-colors duration-300 hover:text-ink ${
                    current ? 'text-ink' : 'text-ink/70'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header
