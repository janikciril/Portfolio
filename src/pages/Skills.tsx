import useDocumentTitle from '../hooks/useDocumentTitle'
import useLightTheme from '../hooks/useLightTheme'

/**
 * Noch ohne Inhalt. Die Seite existiert, damit der Punkt in der Navigation ein
 * Ziel hat statt auf einen Anker zu zeigen, den es nirgends gibt; die
 * Kompetenzen kommen als naechstes dazu.
 *
 * Aufbau und Abstaende entsprechen bewusst der Kontaktseite: Beide sind
 * Unterseiten auf weisser Flaeche, und der Inhalt kann sich spaeter an
 * denselben Kanten ausrichten.
 */
function Skills() {
  useLightTheme()
  useDocumentTitle('Kompetenzen – Janik Honegger')

  return (
    // min-h-dvh haelt die helle Flaeche ueber den ganzen Viewport, auch solange
    // die Seite noch leer ist.
    <main className="flex min-h-dvh flex-col px-6 pt-[30vh] pb-24 md:px-10">
      <h1 className="sr-only">Kompetenzen</h1>
    </main>
  )
}

export default Skills
