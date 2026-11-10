/**
 * Die Kontaktdaten an einer Stelle. Kontaktseite, Footer, Datenschutzerklaerung
 * und Impressum ziehen sie von hier, damit eine neue Nummer oder Adresse nur
 * einmal geaendert werden muss.
 */
export const EMAIL = { label: 'info@janikhonegger.ch', href: 'mailto:info@janikhonegger.ch' }

export const PHONE = { label: '[Telefon entfernt]', href: 'tel:[entfernt]' }

export const WEBSITE = { label: 'www.janikhonegger.ch', href: 'https://www.janikhonegger.ch' }

/** Profile bei anderen Diensten. Kontaktseite und Footer zeigen sie in dieser Reihenfolge. */
export const PROFILES = [
  { label: 'instagram', href: 'https://www.instagram.com/framesbyjanik' },
  { label: 'youtube', href: 'https://www.youtube.com/@janikh' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/janik-honegger-ab1941181/' },
]

/** Postadresse, eine Zeile pro Eintrag. Nur im Impressum. */
export const ADDRESS = ['[Strasse entfernt]', '7000 Chur', 'Schweiz']

/**
 * Schalter fuer das Kontaktformular. Das Formular (ContactForm.tsx) und die
 * Funktion dahinter (api/contact.ts) brauchen auf Vercel die Variablen
 * RESEND_API_KEY und CONTACT_FROM (siehe .env.example) und eine bei Resend
 * bestaetigte Absender-Domain.
 *
 * Der Schalter aendert beides zugleich: die Kontaktseite zeigt das Formular,
 * und die Datenschutzerklaerung beschreibt es. Eine Erklaerung, die ein
 * Formular erwaehnt, das es nicht gibt, waere genauso falsch wie umgekehrt.
 * Zum Abschalten also einfach auf false stellen.
 */
export const CONTACT_FORM_ENABLED = true
