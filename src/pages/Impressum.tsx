import LegalSection from '../components/LegalSection'
import TextLink from '../components/TextLink'
import { ADDRESS, EMAIL, PHONE, WEBSITE } from '../data/contact'
import useDocumentTitle from '../hooks/useDocumentTitle'
import useLightTheme from '../hooks/useLightTheme'

/**
 * Impressum. Gleiche Raender, Breite und Abschnitte wie die
 * Datenschutzerklaerung. Die Angaben kommen aus data/contact.ts.
 */
function Impressum() {
  useLightTheme()
  useDocumentTitle('Impressum – Janik Honegger')

  return (
    <main className="min-h-dvh px-6 pt-28 pb-24 md:px-10">
      <div className="mx-auto w-full max-w-2xl text-sm leading-relaxed md:text-base">
        <h1 className="text-2xl font-medium md:text-3xl">Impressum</h1>

        <LegalSection title="Verantwortlich für den Inhalt">
          <address className="not-italic">
            Janik Honegger
            {ADDRESS.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </LegalSection>

        <LegalSection title="Kontakt">
          <p>
            E-Mail: <TextLink href={EMAIL.href}>{EMAIL.label}</TextLink>
            <br />
            Telefon: <TextLink href={PHONE.href}>{PHONE.label}</TextLink>
            <br />
            Website: <TextLink href={WEBSITE.href}>{WEBSITE.label}</TextLink>
          </p>
        </LegalSection>

        <LegalSection title="Haftungsausschluss">
          <p>
            Ich erstelle die Inhalte dieser Webseite mit grösster Sorgfalt. Für die Richtigkeit,
            Vollständigkeit und Aktualität der Inhalte kann ich dennoch keine Gewähr übernehmen.
          </p>
          <p>
            Diese Webseite verlinkt auf externe Seiten, etwa meine Profile bei Instagram und
            YouTube. Auf deren Inhalte habe ich keinen Einfluss. Verantwortlich dafür sind die
            jeweiligen Betreiber.
          </p>
        </LegalSection>

        <LegalSection title="Urheberrecht">
          <p>
            Die Urheber- und alle anderen Rechte an Inhalten, Bildern, Fotos, Videos oder anderen
            Dateien auf dieser Webseite gehören ausschliesslich Janik Honegger oder den speziell
            genannten Rechteinhabern. Für die Reproduktion jeglicher Elemente ist die schriftliche
            Zustimmung der Urheberrechtsträger im Voraus einzuholen.
          </p>
          <p>
            Die Fotos und Videos auf dieser Webseite stammen, soweit nicht anders angegeben, von
            Janik Honegger.
          </p>
        </LegalSection>
      </div>
    </main>
  )
}

export default Impressum
