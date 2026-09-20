import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import DitherBackground from '../components/DitherBackground'
import useDocumentTitle from '../hooks/useDocumentTitle'

const heroChars = Array.from('I make stuff.')

const LETTER_DELAY = 80
const REVEAL_DURATION = 1000

// Der Pfeil folgt erst, wenn der letzte Buchstabe fertig eingeblendet ist.
const arrowDelay = (heroChars.length - 1) * LETTER_DELAY + REVEAL_DURATION

function Home() {
  const [revealed, setRevealed] = useState(false)

  useDocumentTitle('I make stuff.')

  useEffect(() => {
    // Kurz warten, damit der Ausgangszustand einmal gerendert wird
    // und der Browser die Transition tatsächlich animiert.
    const timeout = setTimeout(() => setRevealed(true), 50)

    return () => clearTimeout(timeout)
  }, [])

  return (
    // dvh statt vh: Auf iOS meint vh die Hoehe ohne eingeblendete Adressleiste,
    // wodurch die Sektion beim Scrollen springt. Die Seite ist genau so hoch
    // wie der Viewport, es gibt hier nichts zu scrollen.
    <main className="relative z-10 flex h-dvh items-center justify-center">
      {/* Der Dither sitzt nur in diesem Kasten, nicht auf der ganzen Seite.
          Quer hinter dem Satz: breiter als hoch, in der Mitte der Hero.
          overflow-hidden schneidet die Formen an seinem Rand ab. */}
      {/* Mobil kleiner und weich auslaufend: Ein hartes Rechteck voller
          grober Rasterpunkte fuellt sonst fast den ganzen Schirm. Ab md
          bleibt der bisherige, scharf beschnittene Kasten. */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[min(56vh,20rem)] w-[min(100vw,26rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden [mask-image:radial-gradient(ellipse_at_center,black_46%,transparent_76%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_46%,transparent_76%)] md:h-[min(70vh,24rem)] md:w-[min(92vw,54rem)] md:[mask-image:none] md:[-webkit-mask-image:none]"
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
        {/* Fuehrt jetzt auf die Arbeiten statt zu einem Abschnitt weiter unten:
            Diese Seite endet mit dem Viewport. Der Pfeil bleibt der Weg
            hinein, damit die Landingpage keine Sackgasse ist. */}
        <Link
          to="/arbeiten"
          aria-label="Zu den Arbeiten"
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
        </Link>
      </div>
    </main>
  )
}

export default Home
