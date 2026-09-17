import { useLayoutEffect } from 'react'

/**
 * Die Kontaktdaten. Als Liste statt als fester Markup-Block, damit eine weitere
 * Zeile oder ein weiteres Profil nur ein Eintrag hier ist.
 *
 * Die beiden Gruppen stehen im Layout mit einem Abstand dazwischen: oben, wie
 * man Janik direkt erreicht, darunter, wo es die Arbeiten sonst noch gibt.
 */
const DIRECT = [
  { label: 'janik.honegger@bluewin.ch', href: 'mailto:janik.honegger@bluewin.ch' },
  { label: '[Telefon entfernt]', href: 'tel:[entfernt]' },
]

const PROFILES = [
  { label: 'instagram', href: 'https://www.instagram.com/framesbyjanik' },
  { label: 'youtube', href: 'https://www.youtube.com/@janikh' },
]

function Contact() {
  // useLayoutEffect und nicht useEffect: Der Wechsel von der Startseite ist
  // ein Klick ohne Neuladen, und ein useEffect liefe erst nach dem Zeichnen.
  // Die Seite wuerde also fuer einen Frame dunkel aufblitzen, bevor sie weiss
  // wird. Das Attribut sitzt auf <html>, weil die Hintergrundfarbe von body
  // kommt und der Header fest im Viewport ausserhalb dieser Seite liegt --
  // beide erreicht nur eine Umdefinition ganz oben.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = 'light'

    return () => {
      delete root.dataset.theme
    }
  }, [])

  useLayoutEffect(() => {
    const previous = document.title
    document.title = 'Kontakt – Janik Honegger'

    return () => {
      document.title = previous
    }
  }, [])

  return (
    // pt in vh statt einer festen Zahl: Der Block soll auf jeder Hoehe im
    // oberen Drittel stehen und nicht an den Header stossen. min-h-dvh haelt
    // die helle Flaeche ueber den ganzen Viewport, auch wenn der Text kurz ist.
    <main className="flex min-h-dvh flex-col px-6 pt-[30vh] pb-24 md:px-10">
      <h1 className="sr-only">Kontakt</h1>

      {/* Rechts gesetzt und an derselben Kante wie die Navigation im Header:
          Die Seite nutzt ueberall denselben Innenabstand, damit die Elemente
          auf gemeinsamen Kanten liegen statt jedes auf einer eigenen. */}
      <address className="ml-auto flex flex-col items-end gap-8 text-right text-sm not-italic md:text-base">
        <div className="flex flex-col items-end gap-1">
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

        <div className="flex flex-col items-end gap-1">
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
    </main>
  )
}

export default Contact
