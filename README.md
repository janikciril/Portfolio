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

Das Formular (`src/components/ContactForm.tsx`) schickt die Eingaben per `fetch` an `/api/contact` (`api/contact.ts`), das über die Resend-API eine E-Mail verschickt. Es ist über `CONTACT_FORM_ENABLED` in `src/data/contact.ts` eingeschaltet. Der Schalter steuert auch den passenden Abschnitt der Datenschutzerklärung.

Auf Vercel (Settings > Environment Variables) braucht es:

- `RESEND_API_KEY`: API-Schlüssel von Resend (Pflicht)
- `CONTACT_FROM`: Absender mit bei Resend bestätigter Domain, z. B. `Kontaktformular <kontakt@janikhonegger.ch>`
- `CONTACT_TO`: Empfänger (optional, Standard `info@janikhonegger.ch`)

Nach Änderungen an den Variablen neu deployen. Lokal liefert `npm run dev` die Funktion nicht aus. Zum Testen mit `.env.local` (siehe `.env.example`, bleibt ausserhalb von Git) `npx vercel dev` verwenden.

## Schriften

- **Satoshi** (Variable Font) liegt in `src/assets/fonts/`, die Lizenz daneben. Sie erlaubt Self-Hosting, aber keine Weitergabe der Dateien. Das Repository bleibt deshalb privat.
- **Baskervville** (nur Startseite) kommt über `@fontsource/baskervville`.
