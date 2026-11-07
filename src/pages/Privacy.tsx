import type { ReactNode } from 'react'

import { CONTACT_FORM_ENABLED, EMAIL, PHONE } from '../data/contact'
import useDocumentTitle from '../hooks/useDocumentTitle'
import useLightTheme from '../hooks/useLightTheme'

/** Stand der Erklaerung. Bei jeder inhaltlichen Aenderung mitziehen. */
const LAST_UPDATED = '7. November 2026'

type ExternalLinkProps = {
  href: string
  children: ReactNode
}

/** Link nach aussen: neuer Tab, ohne dass die Gegenseite etwas ueber uns erfaehrt. */
function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-4 transition-opacity duration-300 hover:opacity-60"
    >
      {children}
    </a>
  )
}

type SectionProps = {
  title: string
  children: ReactNode
}

function Section({ title, children }: SectionProps) {
  return (
    <section className="mt-10 md:mt-12">
      <h2 className="text-base font-medium md:text-lg">{title}</h2>
      <div className="mt-3 flex flex-col gap-3">{children}</div>
    </section>
  )
}

/**
 * Datenschutzerklaerung. Sie beschreibt, was auf dieser Seite tatsaechlich
 * passiert: Die Seite setzt selbst keine Cookies und hat keine Analyse. Daten
 * fliessen nur ueber den Hoster (Vercel), die eingebetteten YouTube-Videos und
 * die direkte Kontaktaufnahme. Kommt ein Dienst dazu, etwa eine Statistik,
 * muss sie hier ergaenzt werden.
 *
 * Abschnitt 5 haengt am Schalter CONTACT_FORM_ENABLED (data/contact.ts): Mit
 * Formular beschreibt er auch Vercel Function und Resend, ohne bleibt es bei
 * der Kontaktaufnahme per E-Mail und Telefon.
 *
 * Gleiche Raender und Abstaende wie die Projektseiten. Ohne Adresse, wie
 * gewuenscht: Erreichbar ist der Verantwortliche per E-Mail und Telefon.
 */
function Privacy() {
  useLightTheme()
  useDocumentTitle('Datenschutz – Janik Honegger')

  return (
    <main className="min-h-dvh px-6 pt-28 pb-24 md:px-10">
      <div className="mx-auto w-full max-w-2xl text-sm leading-relaxed md:text-base">
        <h1 className="text-2xl font-medium md:text-3xl">Datenschutzerklärung</h1>
        <p className="mt-2 text-[13px] text-ink/40">Stand: {LAST_UPDATED}</p>

        <p className="mt-10">
          Diese Erklärung zeigt, wie ich beim Besuch dieser Webseite mit personenbezogenen Daten
          umgehe. Sie richtet sich nach dem Schweizer Datenschutzgesetz (DSG) und, soweit es auf
          Besucherinnen und Besucher aus der EU anwendbar ist, nach der Datenschutz-Grundverordnung
          (DSGVO).
        </p>

        <Section title="1. Verantwortlicher">
          <p>
            Verantwortlich für die Datenbearbeitung auf dieser Webseite ist Janik Honegger. Du
            erreichst mich per E-Mail unter{' '}
            <a
              href={EMAIL.href}
              className="underline underline-offset-4 transition-opacity duration-300 hover:opacity-60"
            >
              {EMAIL.label}
            </a>{' '}
            oder telefonisch unter{' '}
            <a
              href={PHONE.href}
              className="underline underline-offset-4 transition-opacity duration-300 hover:opacity-60"
            >
              {PHONE.label}
            </a>
            .
          </p>
        </Section>

        <Section title="2. Hosting und Server-Logfiles">
          <p>
            Die Webseite wird bei Vercel Inc. (USA) gehostet. Beim Aufruf übermittelt dein Browser
            technische Daten an den Server, die dieser kurzzeitig verarbeitet, um die Seite
            auszuliefern und den Betrieb sicher zu halten. Das sind insbesondere deine IP-Adresse,
            Datum und Uhrzeit des Zugriffs, die aufgerufene Seite, die zuvor besuchte Seite sowie
            Angaben zu Browser und Betriebssystem.
          </p>
          <p>
            Ich nutze diese Daten nicht, um dich zu identifizieren, und führe sie nicht mit anderen
            Daten zusammen. Die Bearbeitung ist für den Betrieb der Webseite nötig und beruht auf
            meinem berechtigten Interesse an einer sicheren und fehlerfreien Darstellung. Da der
            Anbieter Daten in die USA übermitteln kann, stützt er sich dafür auf geeignete
            Garantien, etwa Standardvertragsklauseln oder das Swiss-US Data Privacy Framework.
          </p>
        </Section>

        <Section title="3. Cookies und Tracking">
          <p>
            Diese Webseite setzt selbst keine Cookies und verwendet keine Analyse- oder
            Tracking-Dienste. Auch die Schriften werden von der Webseite selbst ausgeliefert und
            nicht bei einem Drittanbieter nachgeladen.
          </p>
        </Section>

        <Section title="4. Eingebettete Videos von YouTube">
          <p>
            Auf den Projektseiten unter «Arbeiten» sind Videos von YouTube eingebettet, einem
            Dienst von Google. Ich verwende dafür den erweiterten Datenschutzmodus
            (youtube-nocookie.com). Beim Aufruf einer Projektseite verbindet sich dein Browser mit
            den Servern von YouTube. Dabei erhält YouTube mindestens deine IP-Adresse und technische
            Angaben zu deinem Browser.
          </p>
          <p>
            Spielst du ein Video ab, kann YouTube weitere Daten erheben und Cookies oder ähnliche
            Technologien einsetzen. Bist du gleichzeitig bei Google angemeldet, kann dein Besuch
            deinem Konto zugeordnet werden. Zweck der Einbettung ist die Präsentation meiner
            Arbeiten, die rechtliche Grundlage ist mein berechtigtes Interesse daran. Wie Google
            Daten bearbeitet, steht in der{' '}
            <ExternalLink href="https://policies.google.com/privacy">
              Datenschutzerklärung von Google
            </ExternalLink>
            . Wenn du die Verbindung zu YouTube vermeiden möchtest, rufst du die einzelnen
            Projektseiten nicht auf.
          </p>
        </Section>

        {CONTACT_FORM_ENABLED ? (
          <Section title="5. Kontaktformular und Kontaktaufnahme">
            <p>
              Wenn du das Formular auf der Seite «Kontakt» abschickst, bearbeite ich die Angaben,
              die du eingibst: Vorname, Nachname, E-Mail-Adresse und deine Nachricht. Alle Felder
              sind Pflichtfelder, ohne sie lässt sich eine Anfrage nicht beantworten.
            </p>
            <p>
              Die Angaben gehen verschlüsselt an eine Funktion bei meinem Hoster Vercel, die daraus
              eine E-Mail an mich macht. Den Versand übernimmt der Dienst Resend (Resend, Inc.,
              USA). Dabei können Daten in die USA gelangen, auch hier stützt sich der Anbieter auf
              geeignete Garantien. Auf der Webseite selbst speichere ich die Angaben nicht, sie
              liegen danach nur in meinem E-Mail-Postfach. Als Schutz vor automatisch ausgefüllten
              Formularen enthält die Seite ein verstecktes Feld, das nur Programme ausfüllen.
              Cookies oder ein CAPTCHA-Dienst kommen dafür nicht zum Einsatz.
            </p>
            <p>
              Ich verwende die Angaben ausschliesslich, um deine Anfrage zu beantworten. Das ist
              mein berechtigtes Interesse. Geht es um einen Auftrag, kommt die Anbahnung eines
              Vertrags dazu. Ich gebe die Angaben nicht an weitere Dritte weiter und lösche sie,
              sobald die Anfrage erledigt ist und keine gesetzliche Aufbewahrungspflicht
              entgegensteht.
            </p>
            <p>
              Schreibst du mir direkt per E-Mail oder rufst du mich an, bearbeite ich die Angaben,
              die du mir dabei mitteilst, auf dieselbe Weise und zu demselben Zweck.
            </p>
          </Section>
        ) : (
          <Section title="5. Kontaktaufnahme">
            <p>
              Wenn du mir schreibst oder mich anrufst, bearbeite ich die Angaben, die du mir
              mitteilst, etwa Name, Kontaktdaten und den Inhalt deiner Nachricht, um deine Anfrage
              zu beantworten. Ich gebe sie nicht an Dritte weiter. Ich lösche sie, sobald die
              Anfrage erledigt ist und keine gesetzliche Aufbewahrungspflicht entgegensteht.
            </p>
          </Section>
        )}

        <Section title="6. Links zu anderen Seiten">
          <p>
            Diese Webseite verlinkt auf meine Profile bei Instagram und YouTube. Sobald du einem
            Link folgst, gelten die Datenschutzbestimmungen des jeweiligen Anbieters. Auf deren
            Datenbearbeitung habe ich keinen Einfluss.
          </p>
        </Section>

        <Section title="7. Deine Rechte">
          <p>
            Du hast das Recht auf Auskunft über die Daten, die ich über dich bearbeite, sowie auf
            Berichtigung, Löschung und Einschränkung der Bearbeitung. Du kannst der Bearbeitung
            widersprechen, eine Einwilligung jederzeit widerrufen und dir deine Daten in einem
            gängigen Format herausgeben lassen. Schreib mir dazu eine kurze Nachricht an die oben
            genannte E-Mail-Adresse.
          </p>
          <p>
            Du kannst dich ausserdem bei einer Datenschutzbehörde beschweren. In der Schweiz ist das
            der{' '}
            <ExternalLink href="https://www.edoeb.admin.ch">
              Eidgenössische Datenschutz- und Öffentlichkeitsbeauftragte (EDÖB)
            </ExternalLink>
            , in der EU die Aufsichtsbehörde an deinem Wohnort.
          </p>
        </Section>

        <Section title="8. Datensicherheit">
          <p>
            Die Webseite wird verschlüsselt über HTTPS übertragen. Ich treffe zumutbare technische
            und organisatorische Massnahmen, um deine Daten zu schützen. Eine vollständige
            Sicherheit lässt sich bei der Übertragung im Internet aber nicht garantieren.
          </p>
        </Section>

        <Section title="9. Änderungen">
          <p>
            Ich kann diese Erklärung anpassen, zum Beispiel wenn sich die Webseite ändert oder neue
            rechtliche Vorgaben gelten. Es gilt die Fassung, die hier zum Zeitpunkt deines Besuchs
            steht.
          </p>
        </Section>
      </div>
    </main>
  )
}

export default Privacy
