# Portfolio – Janik Honegger

Portfolio-Webseite von Janik Honegger, Multimediaproducer. Gebaut mit React 19, Vite, TypeScript und Tailwind CSS v4, gehostet auf Vercel.

## Entwickeln

```bash
npm install
npm run dev      # lokaler Entwicklungsserver
npm run build    # Typen pruefen und Produktions-Build nach dist/
npm run lint     # ESLint
npm run preview  # Build lokal ansehen
```

## Aufbau

| Pfad                  | Inhalt                                                                  |
| --------------------- | ----------------------------------------------------------------------- |
| `src/pages/`          | Seiten: Start, Über mich, Arbeiten, Projekt, Kontakt, Datenschutz        |
| `src/components/`     | Header, Footer, Projektkarte, Filterleiste, Textanimation, Kontaktformular |
| `src/data/projects.ts` | Alle Projekte (Titel, YouTube-IDs, Beschreibung, Vorschaubild)          |
| `src/data/contact.ts` | E-Mail, Telefon und der Schalter für das Kontaktformular                |
| `public/portfolio/`   | Vorschaubilder der Projekte und das Foto der Über-mich-Seite            |
| `api/contact.ts`      | Vercel Function für das Kontaktformular (Resend)                        |

Ein neues Projekt ist ein Eintrag in `src/data/projects.ts` plus ein Bild in `public/portfolio/`.

## Kontaktformular

Das Formular ist fertig, aber ausgeschaltet (`CONTACT_FORM_ENABLED` in `src/data/contact.ts`). Zum Einschalten:

1. Bei Resend ein Konto anlegen, einen API-Schlüssel erzeugen und die Absender-Domain bestätigen.
2. Auf Vercel die Variablen aus `.env.example` eintragen (`RESEND_API_KEY`, `CONTACT_FROM`, optional `CONTACT_TO`) und neu deployen.
3. `CONTACT_FORM_ENABLED` auf `true` setzen. Der Schalter blendet auch den passenden Abschnitt der Datenschutzerklärung ein.

## Schriften

- **Satoshi** (Variable Font) liegt in `src/assets/fonts/`, die Lizenz daneben. Sie erlaubt Self-Hosting, aber keine Weitergabe der Dateien. Das Repository bleibt deshalb privat.
- **Baskervville** (nur Startseite) kommt über `@fontsource/baskervville`.
