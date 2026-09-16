import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import DitherBackground from './components/DitherBackground'
import Header from './components/Header'
import PortfolioFilter from './components/PortfolioFilter'
import ProjectCard from './components/ProjectCard'
import { projects, type Filter } from './data/projects'

const heroChars = Array.from('I make videos.')

const LETTER_DELAY = 80
const REVEAL_DURATION = 1000

// Der Pfeil folgt erst, wenn der letzte Buchstabe fertig eingeblendet ist.
const arrowDelay = (heroChars.length - 1) * LETTER_DELAY + REVEAL_DURATION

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
      <section className="relative z-10 flex h-dvh items-center justify-center">
        {/* Der Dither sitzt nur in diesem Kasten, nicht auf der ganzen Seite.
            Quer hinter dem Satz: breiter als hoch, in der Mitte der Hero.
            overflow-hidden schneidet die Formen an seinem Rand ab. */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[min(70vh,24rem)] w-[min(92vw,54rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden"
          aria-hidden="true"
        >
          <DitherBackground />
        </div>

        {/* Fluide Groesse statt der ueblichen Stufen: whitespace-pre verbietet
            einen Umbruch, die Zeile muss auf schmalen Displays also selbst
            mitschrumpfen, damit sie nicht seitlich aus dem Viewport laeuft.
            Der Satz liegt ueber dem Kasten; der Schatten haelt ihn lesbar,
            wenn eine helle Form dahinter durchlaeuft. */}
        <h1 className="relative font-hero text-[clamp(2.25rem,11vw,5rem)] font-normal whitespace-pre [text-shadow:0_0_28px_var(--color-canvas)]">
          {heroChars.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className={`inline-block transition-all duration-1000 ease-out ${
                revealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{ transitionDelay: `${index * LETTER_DELAY}ms` }}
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
            className="block animate-bounce text-ink/40 transition-colors duration-300 hover:text-ink"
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

      <section id="portfolio" className="relative z-10 min-h-screen px-6 pt-24 pb-40 md:px-10">
        {/* Der Wechsel haengt am Filternamen: Die alte Auswahl blendet komplett
            aus, danach die neue ein. Das vermeidet die Sprünge, die entstehen,
            wenn einzelne Karten aus dem versetzten Raster herausfallen. */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="grid w-full grid-cols-1 gap-y-20 md:grid-cols-12 md:gap-y-24"
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}

            {visibleProjects.length === 0 && (
              <p className="text-sm text-ink/40 md:col-span-12">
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
