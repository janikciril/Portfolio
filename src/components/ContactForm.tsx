import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

import { EMAIL } from '../data/contact'

type Status = 'idle' | 'sending' | 'sent' | 'error'

/**
 * Die Linie der Felder. Nur eine Linie unter dem Feld, kein Kasten. Beim
 * Fokus wird sie dunkler und ein zweites Pixel kommt per Schatten dazu: So
 * bleibt die Hoehe des Feldes gleich, und die Linie ist trotzdem deutlich.
 *
 * text-base haelt die Schrift bei 16 Pixeln. Darunter zoomt iOS beim Antippen
 * eines Feldes die ganze Seite heran.
 */
const FIELD =
  'mt-1 w-full border-0 border-b border-ink/40 bg-transparent py-2 text-base outline-none transition-[border-color,box-shadow] duration-300 focus:border-ink focus:shadow-[0_1px_0_0_var(--color-ink)]'

const LABEL = 'block text-[13px]'

/**
 * Das Kontaktformular. Schickt die Eingaben an /api/contact (api/contact.ts),
 * das daraus eine E-Mail macht.
 *
 * Das Feld "website" ist ein Spamschutz: Es ist fuer Menschen unsichtbar und
 * bleibt leer. Programme, die jedes Feld ausfuellen, verraten sich damit.
 */
function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [accepted, setAccepted] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (status === 'sending') return

    // currentTarget gibt es nur waehrend des Ereignisses. Nach dem await waere
    // es leer, darum jetzt festhalten.
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))

    setStatus('sending')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })

      if (!response.ok) throw new Error(`Status ${response.status}`)

      form.reset()
      setAccepted(false)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className={LABEL}>
          Vorname
          <input
            type="text"
            name="firstName"
            autoComplete="given-name"
            required
            maxLength={80}
            className={FIELD}
          />
        </label>

        <label className={LABEL}>
          Nachname
          <input
            type="text"
            name="lastName"
            autoComplete="family-name"
            required
            maxLength={80}
            className={FIELD}
          />
        </label>
      </div>

      <label className={LABEL}>
        E-Mail-Adresse
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={120}
          className={FIELD}
        />
      </label>

      <label className={LABEL}>
        Nachricht
        <textarea
          name="message"
          rows={4}
          required
          maxLength={5000}
          className={`${FIELD} resize-y`}
        />
      </label>

      {/* Weit ausserhalb des Bildes statt display:none: Manche Programme
          ueberspringen versteckte Felder, dieses hier nicht. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Ohne Haken laesst sich das Formular nicht abschicken: Der Knopf ist
          gesperrt, das Feld ist required, und api/contact.ts prueft es noch
          einmal. */}
      <label className="flex items-start gap-3 text-[13px] leading-relaxed">
        <input
          type="checkbox"
          name="privacy"
          required
          checked={accepted}
          onChange={(event) => setAccepted(event.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
        />
        <span>
          Ich habe die{' '}
          <Link to="/datenschutz" className="underline underline-offset-4">
            Datenschutzerklärung
          </Link>{' '}
          gelesen und bin einverstanden, dass meine Angaben zur Beantwortung meiner Anfrage
          verwendet werden.
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={status === 'sending' || !accepted}
          className="group flex items-center gap-4 font-bold disabled:cursor-not-allowed disabled:opacity-50"
        >
          Senden
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/60 transition-colors duration-300 group-hover:bg-ink group-hover:text-canvas">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d="M4 12h16M14 6l6 6-6 6" />
            </svg>
          </span>
        </button>

        {/* Die Rueckmeldung steht neben dem Button. Der Bereich ist immer da,
            damit Screenreader die Aenderung melden. Ein Fehler ist dringender
            als eine Bestaetigung und wird deshalb als alert angekuendigt. */}
        <p
          role={status === 'error' ? 'alert' : 'status'}
          className="text-sm leading-relaxed"
        >
          {status === 'sending' && 'Wird gesendet …'}
          {status === 'sent' && 'Danke, deine Nachricht ist angekommen. Ich melde mich bei dir.'}
          {status === 'error' && (
            <>
              Das hat leider nicht geklappt. Schreib mir bitte direkt an{' '}
              <a href={EMAIL.href} className="underline underline-offset-4">
                {EMAIL.label}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  )
}

export default ContactForm
