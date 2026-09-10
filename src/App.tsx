import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import Header from './components/Header'
import PortfolioFilter from './components/PortfolioFilter'
import ProjectCard from './components/ProjectCard'
import { projects, type Filter } from './data/projects'

const heroChars = Array.from('I make videos.')

const LETTER_DELAY = 80
const REVEAL_DURATION = 1000

// Der Pfeil folgt erst, wenn der letzte Buchstabe fertig eingeblendet ist.
const arrowDelay = (heroChars.length - 1) * LETTER_DELAY + REVEAL_DURATION

const hexToRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

const gradientFrom = hexToRgb('#030042')
const gradientTo = hexToRgb('#433bff')

// Farbe an Position t (0 = Zeilenanfang, 1 = Zeilenende).
const gradientColorAt = (t: number) =>
  `rgb(${gradientFrom.map((from, i) => Math.round(from + (gradientTo[i] - from) * t)).join(' ')})`

// Jeder Buchstabe bekommt nur seinen Abschnitt des Verlaufs. Weil das Endstueck
// eines Buchstabens exakt das Anfangsstueck des naechsten ist, entstehen keine
// Farbspruenge und der Verlauf wirkt durchgehend ueber die ganze Zeile.
const letterGradient = (index: number) =>
  `linear-gradient(to right, ${gradientColorAt(index / heroChars.length)}, ${gradientColorAt(
    (index + 1) / heroChars.length,
  )})`

function App() {
  const [revealed, setRevealed] = useState(false)
  const [filter, setFilter] = useState<Filter>('Alle')

  const visibleProjects = useMemo(
    () => (filter === 'Alle' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  )

  useEffect(() => {
    // Kurz warten, damit der Ausgangszustand einmal gerendert wird
    // und der Browser die Transition tatsächlich animiert.
    const timeout = setTimeout(() => setRevealed(true), 50)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <>
      <Header />

      {/* dvh statt vh: Auf iOS meint vh die Hoehe ohne eingeblendete
          Adressleiste, wodurch die Sektion beim Scrollen springt. */}
      <section className="relative flex h-dvh items-center justify-center">
        <h1 className="font-display text-4xl whitespace-pre md:text-5xl">
          {heroChars.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className={`inline-block bg-clip-text text-transparent transition-all duration-1000 ease-out ${
                revealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{
                transitionDelay: `${index * LETTER_DELAY}ms`,
                backgroundImage: letterGradient(index),
                WebkitBackgroundClip: 'text',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        <div
          className={`absolute bottom-10 transition-opacity duration-1000 ease-out ${
            revealed ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: `${arrowDelay}ms` }}
        >
          <a
            href="#portfolio"
            aria-label="Zum Portfolio scrollen"
            className="block animate-bounce text-white/40 transition-colors duration-300 hover:text-white"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
        </div>
      </section>

      <section id="portfolio" className="min-h-screen px-6 pt-24 pb-40 md:px-10">
        {/* Der Wechsel haengt am Filternamen: Die alte Auswahl blendet komplett
            aus, danach die neue ein. Das vermeidet die Sprünge, die entstehen,
            wenn einzelne Karten aus dem versetzten Raster herausfallen. */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-y-20 md:grid-cols-12 md:gap-y-24"
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}

            {visibleProjects.length === 0 && (
              <p className="text-sm text-white/40 md:col-span-12">
                In dieser Kategorie gibt es noch keine Projekte.
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      <PortfolioFilter active={filter} onChange={setFilter} />
    </>
  )
}

export default App
