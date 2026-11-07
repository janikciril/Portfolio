import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MotionConfig, motion } from 'motion/react'

import TextEffect from '../components/TextEffect'
import useDocumentTitle from '../hooks/useDocumentTitle'

/**
 * Beide Saetze sind gleich gross und gleich gefaerbt. Die Groesse waechst mit
 * dem Bildschirm, von knapp 28 Pixeln auf dem Telefon bis 60 am Desktop.
 */
const LINE_CLASS = 'font-hero text-[clamp(1.75rem,6vw,3.75rem)] leading-[1.15]'

/** Sekunden nach dem Laden, bis das erste Wort erscheint. */
const FIRST_LINE_DELAY = 0.4

/**
 * Sekunden, bis die zweite Zeile beginnt. Die erste braucht etwa 1,3 Sekunden
 * zum Einblenden, die zweite setzt also gleich danach ein.
 */
const SECOND_LINE_DELAY = 1.8

/** Wie der Button erscheint: dieselbe Bewegung wie die Woerter der Saetze. */
const BUTTON_HIDDEN = { opacity: 0, y: 20, filter: 'blur(12px)' }
const BUTTON_VISIBLE = { opacity: 1, y: 0, filter: 'blur(0px)' }

/**
 * Startseite: zwei Saetze, die Zeile fuer Zeile einblenden, und danach der Weg
 * zu den Arbeiten.
 *
 * Alle Zeilen und der Button stehen von Anfang an im Layout und sind nur
 * unsichtbar: So rutscht nichts nach, wenn eine weitere Zeile erscheint.
 */
function Home() {
  // Wird wahr, sobald die zweite Zeile fertig ist. Erst dann blendet der Button ein.
  const [buttonReady, setButtonReady] = useState(false)

  useDocumentTitle('Janik Honegger')

  return (
    // dvh statt vh: Auf iOS meint vh die Hoehe ohne eingeblendete Adressleiste,
    // wodurch die Sektion beim Scrollen springt. Die Seite ist genau so hoch
    // wie der Viewport, es gibt hier nichts zu scrollen.
    <main className="relative z-10 flex h-dvh flex-col items-center justify-center px-6 text-center">
      <h1 className="sr-only">Janik Honegger</h1>

      {/* "user" nimmt Verschiebungen heraus, wenn das System weniger Bewegung
          verlangt. Das Einblenden bleibt, nur ohne Hochgleiten. */}
      <MotionConfig reducedMotion="user">
        <div className="flex max-w-3xl flex-col gap-3 md:gap-4">
          <TextEffect
            preset="fade-in-blur"
            speedReveal={1.1}
            speedSegment={0.3}
            delay={FIRST_LINE_DELAY}
            className={LINE_CLASS}
          >
            Good story always wins.
          </TextEffect>

          <TextEffect
            preset="fade-in-blur"
            speedReveal={1.1}
            speedSegment={0.3}
            delay={SECOND_LINE_DELAY}
            onAnimationComplete={() => setButtonReady(true)}
            className={LINE_CLASS}
          >
            {"Let's tell your story..."}
          </TextEffect>
        </div>

        {/* inert nimmt den Button bis zum Einblenden aus der Tab-Reihenfolge
            und vor Screenreadern heraus. Unsichtbar waere er sonst trotzdem
            anklickbar und fokussierbar. */}
        <motion.div
          inert={!buttonReady}
          initial={BUTTON_HIDDEN}
          animate={buttonReady ? BUTTON_VISIBLE : BUTTON_HIDDEN}
          transition={{ duration: 1 }}
          className="mt-10 md:mt-14"
        >
          <Link
            to="/arbeiten"
            className="inline-block border border-ink/50 px-9 py-3 text-sm font-medium tracking-wide transition-colors duration-300 hover:bg-ink hover:text-canvas"
          >
            Explore
          </Link>
        </motion.div>
      </MotionConfig>
    </main>
  )
}

export default Home
