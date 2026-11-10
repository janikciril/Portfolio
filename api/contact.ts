/**
 * Nimmt die Nachricht des Kontaktformulars entgegen und schickt sie per Resend
 * als E-Mail an Janik. Laeuft als Vercel Function unter /api/contact.
 *
 * Einstellungen kommen aus Umgebungsvariablen (Vercel, Project Settings,
 * Environment Variables; lokal in .env, siehe .env.example):
 * - RESEND_API_KEY: der API-Schluessel von Resend, Pflicht
 * - CONTACT_TO: Empfaenger, Standard info@janikhonegger.ch
 * - CONTACT_FROM: Absender. Muss eine bei Resend verifizierte Domain nutzen,
 *   sonst lehnt Resend ab. Der Standard onboarding@resend.dev funktioniert nur
 *   zum Ausprobieren und nur an die Adresse des Resend-Kontos.
 *
 * Es wird nichts gespeichert: Die Funktion prueft die Angaben, reicht sie an
 * Resend weiter und vergisst sie. Die Nachricht landet nur im Postfach.
 */

const TO = process.env.CONTACT_TO ?? 'info@janikhonegger.ch'
const FROM = process.env.CONTACT_FROM ?? 'Kontaktformular <onboarding@resend.dev>'

/** Obergrenzen, damit niemand ueber das Formular riesige Mails verschickt. */
const MAX_NAME = 80
const MAX_EMAIL = 120
const MAX_MESSAGE = 5000

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function respond(body: Record<string, unknown>, status: number) {
  return Response.json(body, { status })
}

/** Liest ein Feld als getrimmten Text, alles andere zaehlt als leer. */
function field(data: Record<string, unknown>, key: string) {
  const value = data[key]

  return typeof value === 'string' ? value.trim() : ''
}

/** Entfernt Zeilenumbrueche, damit aus einem Namen keine zweite Kopfzeile wird. */
function oneLine(text: string) {
  return text.replace(/[\r\n]+/g, ' ')
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.error('contact: RESEND_API_KEY fehlt')
    return respond({ error: 'not-configured' }, 500)
  }

  let data: Record<string, unknown>

  try {
    const parsed: unknown = await request.json()

    if (typeof parsed !== 'object' || parsed === null) {
      return respond({ error: 'invalid' }, 400)
    }

    data = parsed as Record<string, unknown>
  } catch {
    return respond({ error: 'invalid' }, 400)
  }

  // Das versteckte Feld "website" fuellt kein Mensch aus. Programme, die
  // jedes Feld befuellen, tun es. Sie bekommen ein "Erfolg" zurueck und
  // nichts wird verschickt, damit sie nicht merken, dass sie entdeckt sind.
  if (field(data, 'website') !== '') {
    return respond({ ok: true }, 200)
  }

  const firstName = field(data, 'firstName')
  const lastName = field(data, 'lastName')
  const email = field(data, 'email')
  const message = field(data, 'message')

  // Ein angehaktes Kontrollkästchen schickt der Browser als "on".
  const accepted = field(data, 'privacy') === 'on'

  const valid =
    accepted &&
    firstName !== '' &&
    firstName.length <= MAX_NAME &&
    lastName !== '' &&
    lastName.length <= MAX_NAME &&
    email.length <= MAX_EMAIL &&
    EMAIL_PATTERN.test(email) &&
    message !== '' &&
    message.length <= MAX_MESSAGE

  if (!valid) {
    return respond({ error: 'invalid' }, 400)
  }

  const name = oneLine(`${firstName} ${lastName}`)

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      // Mit "Antworten" im Postfach geht die Antwort direkt an die Person.
      reply_to: email,
      subject: `Kontaktformular: ${name}`,
      // Reiner Text statt HTML: Nichts, was jemand ins Formular schreibt,
      // kann dadurch als Markup in der Mail landen.
      text: `Name: ${name}\nE-Mail: ${email}\n\n${message}\n`,
    }),
  })

  if (!response.ok) {
    console.error('contact: Resend lehnt ab', response.status, await response.text())
    return respond({ error: 'send-failed' }, 502)
  }

  return respond({ ok: true }, 200)
}
