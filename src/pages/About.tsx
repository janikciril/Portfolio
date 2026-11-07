import { useState } from 'react'

import useDocumentTitle from '../hooks/useDocumentTitle'
import useLightTheme from '../hooks/useLightTheme'

type Language = 'de' | 'en'

/**
 * Der Text der Seite in beiden Sprachen. Als Liste von Absaetzen statt als
 * fester Markup-Block: Ein weiterer Absatz ist nur ein Eintrag hier.
 *
 * Deutsch ist die Hauptsprache der Seite und steht beim Laden vorn. Die
 * englische Fassung ist dieselbe Geschichte, keine Kurzfassung.
 */
const CONTENT: Record<Language, { title: string; paragraphs: string[] }> = {
  de: {
    title: 'Über mich',
    paragraphs: [
      'Schon als kleiner Junge zogen mich Videorekorder und Kameras magisch an. In den Ferien jagte ich haufenweise Filmrollen durch die Kamera und bespielte die Kassetten mit meinen eigenen Aufnahmen. Meine Eltern fanden das eher mittelprächtig.',
      'Ich bin trotzdem drangeblieben. Im Gymnasium drehte ich Kurzfilme, Werbevideos und Lernvideos für meine Klassenkameraden. Danach wagte ich mich an ein Studium der Rechtswissenschaften, merkte aber ziemlich schnell, dass mir dort die Kreativität fehlte. Nebenher setzte ich immer wieder eigene Projekte um und half Freunden in ihren Startups bei deren Videoprojekten. Irgendwann war klar, wohin die Reise gehen sollte: Ich brach das Studium ab und meldete mich für Multimediaproduction an der FH Graubünden an.',
      'Vor Studienbeginn machte ich ein Praktikum bei der Mediafisch GmbH und sammelte dort erste Praxiserfahrung, und zwar gleich in voller Breite. Ich brachte Ideen für neue Videokonzepte ein, drehte, schnitt und plante Videos, unterstützte grosse TV-Produktionen als Produktions- und Setassistent und verantwortete die Produktion von «Stars for Life».',
      'Während meines Studiums habe ich gemerkt, dass ich mich auch vor der Kamera sehr wohlfühle, ob bei Social Media Videos, Moderationen oder Sketches. Ich mag beide Seiten gleich gerne.',
      'Heute weiss ich, dass ich in der Medienbranche meine Passion gefunden habe. Ich liebe es, Geschichten multimedial zu erzählen. Besonders packt mich die Kameraarbeit, doch auch der Schnitt hat es mir angetan. Mit Colorgrading den perfekten Look herauszuholen oder mit einem abgestimmten Sounddesign die Zuschauer mitten in die Szene zu ziehen, das sind die Momente, in denen aus Rohmaterial eine echte Geschichte wird.',
    ],
  },
  en: {
    title: 'About me',
    paragraphs: [
      'Even as a little boy, I was drawn to video recorders and cameras like a magnet. During the holidays I burned through rolls and rolls of film and filled the cassettes with my own recordings. My parents were, let’s say, not exactly thrilled.',
      'I stuck with it anyway. In high school, I shot short films, promo videos and educational videos for my classmates. After that, I gave law school a try, but I quickly realized that it left no room for my creativity. On the side, I kept working on my own projects and helped friends at their startups with their video productions. At some point it was clear where I was headed: I dropped out and enrolled in Multimedia Production at the FH Graubünden (University of Applied Sciences of the Grisons).',
      'Before my studies began, I did an internship at Mediafisch GmbH, where I gained my first hands-on experience and got to do a bit of everything. I contributed ideas for new video concepts, shot, edited and planned videos, supported large TV productions as a production and set assistant, and took charge of producing “Stars for Life”.',
      'During my studies, I discovered that I feel very much at home in front of the camera as well, whether it’s for social media videos, hosting or sketches. I enjoy both sides equally.',
      'Today I know that I have found my passion in the media industry. I love telling stories across different media. Camera work grips me the most, but editing has won me over just as much. Getting the perfect look through color grading, or pulling viewers right into a scene with well-matched sound design, are the moments when raw footage turns into a real story.',
    ],
  },
}

const LANGUAGES: Language[] = ['de', 'en']

/**
 * Ueber mich: ein Bild und ein Text, wahlweise auf Deutsch oder Englisch.
 *
 * Aufbau und Abstaende entsprechen den Projektseiten: gleiche Seitenraender
 * und derselbe Abstand unter dem festen Header, damit der Inhalt auf den
 * gemeinsamen Kanten liegt.
 */
function About() {
  const [language, setLanguage] = useState<Language>('de')
  const content = CONTENT[language]

  useLightTheme()
  useDocumentTitle(`${content.title} – Janik Honegger`)

  return (
    <main className="min-h-dvh px-6 pt-28 pb-24 md:px-10">
      <h1 className="sr-only">{content.title}</h1>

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
          {/* Die Sprachwahl steht ueber dem Text, die aktive Sprache in voller
              Farbe wie der aktive Punkt der Navigation. */}
          <div className="flex gap-4 text-[13px] font-medium" role="group" aria-label="Sprache / Language">
            {LANGUAGES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                aria-pressed={language === code}
                lang={code}
                className={`uppercase transition-colors duration-300 hover:text-ink ${
                  language === code ? 'text-ink' : 'text-ink/40'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* lang sorgt dafuer, dass Screenreader und Silbentrennung die
              englische Fassung richtig behandeln. */}
          <div lang={language} className="flex flex-col gap-5">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default About
