import useDocumentTitle from '../hooks/useDocumentTitle'
import useLightTheme from '../hooks/useLightTheme'

/**
 * Der Text der Seite. Als Liste von Absaetzen statt als fester Markup-Block:
 * Ein weiterer Absatz ist nur ein Eintrag hier.
 *
 * Platzhalter, bis die echte Vorstellung steht.
 */
const INTRO = [
  'Hallo, ich bin Janik. Hier stelle ich mich in ein paar Sätzen vor: wer ich bin, woher ich komme und was mich antreibt.',
  'Hier steht, was ich mache: welche Arten von Projekten ich umsetze, womit ich arbeite und was mir dabei wichtig ist.',
]

/**
 * Ueber mich: ein Bild und ein Text.
 *
 * Aufbau und Abstaende entsprechen den Projektseiten: gleiche Seitenraender
 * und derselbe Abstand unter dem festen Header, damit der Inhalt auf den
 * gemeinsamen Kanten liegt.
 */
function About() {
  useLightTheme()
  useDocumentTitle('Über mich – Janik Honegger')

  return (
    <main className="min-h-dvh px-6 pt-28 pb-24 md:px-10">
      <h1 className="sr-only">Über mich</h1>

      {/* Unter md untereinander, darueber nebeneinander. Bild und Text teilen
          sich die Breite je zur Haelfte, der Text beginnt oben auf Hoehe des
          Bildes. */}
      <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
        {/* Das Portraet. Der Kasten ist 4:5, das Foto liegt quer: object-cover
            schneidet es mittig zu, das Gesicht sitzt in der Mitte und bleibt
            dabei ganz im Bild. */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink/5">
          <img
            src="/portfolio/ueber-mich.jpg"
            alt="Janik Honegger"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        <div className="flex flex-col gap-5 text-sm leading-relaxed md:pt-2 md:text-base">
          {INTRO.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </main>
  )
}

export default About
