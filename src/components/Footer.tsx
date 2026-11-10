import { Link, useLocation } from 'react-router-dom'

import { EMAIL, PHONE } from '../data/contact'

/** Die Kontaktdaten stehen als Kapseln unter dem Namen. */
const CONTACTS = [EMAIL, PHONE]

const LEGAL_LINKS = [
  { label: 'Impressum', to: '/impressum' },
  { label: 'Datenschutz', to: '/datenschutz' },
]

/**
 * Der Footer: Name gross und fett, darunter die Kontaktdaten als Kapseln,
 * unten Copyright und Datenschutz.
 *
 * Die Farben kommen aus den Tokens --color-footer und --color-footer-ink. Sie
 * kehren die Seite um: weiss auf den dunklen Seiten, dunkel auf den hellen.
 * Das Umschalten passiert in index.css hinter [data-theme='light'], hier ist
 * dafuer nichts noetig.
 */
function Footer() {
  const { pathname } = useLocation()

  // Auf der Arbeiten-Seite liegt die Filterleiste fest am unteren Rand und
  // deckt sonst die letzte Zeile des Footers ab.
  const clearsFilterBar = pathname === '/arbeiten'

  return (
    <footer
      className={`relative z-10 bg-footer px-6 pt-14 text-footer-ink md:px-10 md:pt-20 ${
        clearsFilterBar ? 'pb-28' : 'pb-8'
      }`}
    >
      {/* clamp laesst den Namen mit dem Bildschirm wachsen, von 40 Pixeln auf dem
          Telefon bis 128 am Desktop. Auf dem Telefon bricht er in zwei Zeilen. */}
      <p className="text-[clamp(2.5rem,11vw,8rem)] leading-[0.95] font-bold tracking-tight">
        Janik Honegger
      </p>

      <div className="mt-8 flex flex-wrap gap-3 text-sm md:mt-10">
        {CONTACTS.map((contact) => (
          <a
            key={contact.href}
            href={contact.href}
            className="rounded-full border border-footer-ink/60 px-4 py-1.5 transition-colors duration-300 hover:bg-footer-ink hover:text-footer"
          >
            {contact.label}
          </a>
        ))}
      </div>

      <div className="mt-16 flex flex-col gap-3 text-[13px] sm:flex-row sm:items-end sm:justify-between md:mt-24">
        <p>© {new Date().getFullYear()} Janik Honegger</p>

        <nav aria-label="Rechtliches" className="flex gap-6">
          {LEGAL_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="underline-offset-4 transition-opacity duration-300 hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export default Footer
