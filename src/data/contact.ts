/**
 * Die Kontaktdaten an einer Stelle. Kontaktseite, Footer und
 * Datenschutzerklaerung ziehen sie von hier, damit eine neue Nummer oder
 * Adresse nur einmal geaendert werden muss.
 */
export const EMAIL = { label: 'info@janikhonegger.ch', href: 'mailto:info@janikhonegger.ch' }

export const PHONE = { label: '[Telefon entfernt]', href: 'tel:[entfernt]' }

/**
 * Schalter fuer das Kontaktformular. Das Formular (ContactForm.tsx) und die
 * Funktion dahinter (api/contact.ts) sind fertig, bleiben aber ausgeschaltet,
 * bis der Versand eingerichtet ist.
 *
 * Auf true stellen, sobald alles bereitsteht:
 * 1. Resend-Konto angelegt, API-Schluessel erzeugt, Absender-Domain bestaetigt
 * 2. Auf Vercel RESEND_API_KEY und CONTACT_FROM eingetragen (siehe
 *    .env.example) und neu deployt
 *
 * Der Schalter aendert beides zugleich: die Kontaktseite zeigt das Formular,
 * und die Datenschutzerklaerung beschreibt es. Eine Erklaerung, die ein
 * Formular erwaehnt, das es nicht gibt, waere genauso falsch wie umgekehrt.
 */
export const CONTACT_FORM_ENABLED = false
