import ContactForm from '../components/ContactForm'
import { CONTACT_FORM_ENABLED, EMAIL, PHONE } from '../data/contact'
import useDocumentTitle from '../hooks/useDocumentTitle'
import useLightTheme from '../hooks/useLightTheme'

/**
 * Die Kontaktdaten. Als Liste statt als fester Markup-Block, damit eine weitere
 * Zeile oder ein weiteres Profil nur ein Eintrag hier ist.
 *
 * Die beiden Gruppen stehen im Layout mit einem Abstand dazwischen: oben, wie
 * man Janik direkt erreicht, darunter, wo es die Arbeiten sonst noch gibt.
 */
const DIRECT = [EMAIL, PHONE]

const PROFILES = [
  { label: 'instagram', href: 'https://www.instagram.com/framesbyjanik' },
  { label: 'youtube', href: 'https://www.youtube.com/@janikh' },
]

/**
 * Ausrichtung der Kontaktdaten. Ohne Formular stehen sie allein rechts, mit
 * Formular rechts neben ihm und auf dem Telefon darunter, links.
 */
const ADDRESS_CLASS = CONTACT_FORM_ENABLED
  ? 'flex flex-col items-start gap-8 text-left text-sm font-medium not-italic md:items-end md:text-right md:text-base'
  : 'ml-auto flex flex-col items-end gap-8 text-right text-sm font-medium not-italic md:text-base'

const GROUP_CLASS = CONTACT_FORM_ENABLED
  ? 'flex flex-col items-start gap-1 md:items-end'
  : 'flex flex-col items-end gap-1'

function Contact() {
  useLightTheme()
  useDocumentTitle('Kontakt – Janik Honegger')

  const details = (
    // Rechts gesetzt und an derselben Kante wie die Navigation im Header: Die
    // Seite nutzt ueberall denselben Innenabstand, damit die Elemente auf
    // gemeinsamen Kanten liegen statt jedes auf einer eigenen.
    <address className={ADDRESS_CLASS}>
      <div className={GROUP_CLASS}>
        {DIRECT.map((entry) => (
          <a
            key={entry.href}
            href={entry.href}
            className="underline-offset-4 transition-colors duration-300 hover:underline"
          >
            {entry.label}
          </a>
        ))}
      </div>

      <div className={GROUP_CLASS}>
        {PROFILES.map((entry) => (
          <a
            key={entry.href}
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 transition-colors duration-300 hover:underline"
          >
            {entry.label}
          </a>
        ))}
      </div>
    </address>
  )

  if (CONTACT_FORM_ENABLED) {
    return (
      // Der Abstand oben richtet sich nach dem festen Header. Das Formular ist
      // hoch genug, dass der Block nicht auf Drittelshoehe schweben muss.
      // min-h-dvh haelt die helle Flaeche ueber den ganzen Viewport.
      <main className="min-h-dvh px-6 pt-28 pb-24 md:px-10 md:pt-40">
        <h1 className="sr-only">Kontakt</h1>

        {/* Links das Formular, rechts die direkten Wege. Unter md untereinander. */}
        <div className="grid gap-16 md:grid-cols-2">
          <ContactForm />
          {details}
        </div>
      </main>
    )
  }

  return (
    // pt in vh statt einer festen Zahl: Der Block soll auf jeder Hoehe im
    // oberen Drittel stehen und nicht an den Header stossen. min-h-dvh haelt
    // die helle Flaeche ueber den ganzen Viewport, auch wenn der Text kurz ist.
    <main className="flex min-h-dvh flex-col px-6 pt-[30vh] pb-24 md:px-10">
      <h1 className="sr-only">Kontakt</h1>

      {details}
    </main>
  )
}

export default Contact
