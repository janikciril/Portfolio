# Technische Dokumentation – Portfolio Janik Honegger

Modul: Interaktive Medien V
Projekt: Persönliche Portfolio-Website (Multimediaproducer)
Live: [www.janikhonegger.ch](https://www.janikhonegger.ch)
Entwicklungszeitraum: 27. August – 12. November 2026 (54 Commits)

Inhalt:

1. Projektübersicht & Zielsetzung
2. Verwendete Technologien
3. Architektur & Dateistruktur
4. Technischer Umsetzungsprozess
5. Besondere technische Merkmale
6. Fazit & Ausblick

## 1. Projektübersicht & Zielsetzung

Die Website ist mein persönliches Portfolio. Ich bin Multimediaproducer und
studiere Multimedia Production an der FH Graubünden. Die Seite bündelt meine Film- und
Grafikprojekte an einem Ort und dient mir als Visitenkarte gegenüber potenziellen
Auftraggebern, Agenturen und Arbeitgebern. Die Gestaltung ist bewusst reduziert:
Die Arbeiten stehen im Vordergrund, die Oberfläche tritt zurück.

### 1.1 Kernfunktionen

- Landing Page: Zwei Sätze («Good story always wins. / So let's tell yours...») blenden Wort für Wort ein, danach erscheint der Button «Explore».
- Arbeiten-Übersicht: Responsives 16:9-Raster mit Titel-Overlay beim Hover bzw. beim ersten Tap auf Touch-Geräten.
- Kategoriefilter: Filterleiste «Alle / Video / Grafik», fest am unteren Bildrand.
- Projektseiten: Jedes Projekt hat eine eigene Adresse (`/arbeiten/:slug`) mit eingebettetem Film (YouTube, datensparend) oder Plakatserie.
- Über mich: Portrait und Text, umschaltbar zwischen Deutsch und Englisch.
- Kontaktformular: Formular mit serverseitiger Validierung und E-Mail-Versand über eine Vercel Function.
- Rechtliches: Impressum und Datenschutzerklärung, die sich automatisch an den Zustand des Formulars anpasst.
- Responsives Verhalten: Eigenes Burger-Menü, fluide Typografie und touch-taugliche Bedienelemente für Mobilgeräte.

### 1.2 Hinweis zum Projektstatus

Mein Portfolio ist ein fortlaufendes Projekt, das ich laufend aktualisiere. Künftig
kommen neue Projekte hinzu, und auch das Design wird sich weiterentwickeln. Der
jetzige, funktionierende Stand ist jedoch die «fertige» Version für die Abgabe im
Modul Interaktive Medien V. Sämtliche hier beschriebenen Funktionen sind
implementiert und produktiv einsetzbar.

Ich habe die Architektur auf genau diese Weiterentwicklung ausgelegt: Ein neues
Projekt ist ein einzelner Datensatz in `src/data/projects.ts` plus ein Bild, Code muss
ich dafür nicht anpassen.

## 2. Verwendete Technologien

### 2.1 Übersicht

- Sprache: TypeScript (~6.0). Typsicherheit in allen Komponenten, Daten und der serverseitigen Funktion.
- UI-Framework: React 19. Komponentenbasierter Aufbau der Oberfläche.
- Routing: React Router 7 (`react-router-dom`). Clientseitiges Routing mit Seitenwechsel ohne Neuladen.
- Build-Tool: Vite 8. Entwicklungsserver und Produktions-Build.
- Styling: Tailwind CSS v4 (`@tailwindcss/vite`). Utility-first-Styling, Design-Tokens über `@theme`.
- Animation: Motion (`motion/react`). Textanimation, Karten-Einblendung, Menü-Overlay.
- Schriften: Satoshi (über das Fontshare-CDN eingebunden) als Grundschrift, Baskervville (`@fontsource`) für die Startseite.
- Backend: Vercel Function (`api/contact.ts`). Entgegennahme und Prüfung des Kontaktformulars.
- E-Mail-Dienst: Resend (REST-API). Versand der Formular-Nachrichten.
- Hosting: Vercel. Deployment, Rewrites für die Single-Page-App, Serverless Functions.
- Qualitätssicherung: ESLint 10 mit `typescript-eslint`, `react-hooks`, `react-refresh`. Statische Codeprüfung.
- Versionierung: Git / GitHub. Verlauf mit Conventional Commits (`feat`, `fix`, `chore`).
- KI-Unterstützung: Cursor AI (siehe 2.2).

### 2.2 Einsatz von Cursor AI

Ich habe die Seite in der IDE Cursor entwickelt. In 52 der 54 Commits ist Cursor als
Co-Autor eingetragen. Ich habe Cursor eingesetzt für:

- das Setup (Vite, Tailwind, Motion) und das Grundgerüst der Komponenten,
- das iterative Verfeinern von Layout und Responsivität im Dialog («Prompt → Ergebnis prüfen → nachschärfen»),
- das Refactoring und Aufräumen (z. B. Entfernen des nicht mehr genutzten Dither-Hintergrunds),
- das Dokumentieren des Codes durch ausführliche Kommentare, die Begründungen für Entscheidungen festhalten.

Die gestalterischen Entscheidungen (Farbwelt, Schriftwahl, Textinhalte, Projektauswahl)
und die Kontrolle der Ergebnisse habe ich selbst getroffen.

## 3. Architektur & Dateistruktur

### 3.1 Ordnerstruktur

```text
Portfolio/
├── api/
│   └── contact.ts            # Vercel Function: Kontaktformular → Resend
├── public/
│   ├── favicon.svg
│   └── portfolio/            # Projekt-Stills, Plakate, Portrait (Über mich)
├── screenshots/              # Screenshots für die Dokumentation
├── src/
│   ├── main.tsx              # Einstiegspunkt (StrictMode, BrowserRouter)
│   ├── App.tsx               # Routen, Header, Footer, ScrollToHash
│   ├── index.css             # Tailwind, @font-face, Design-Tokens, Themes
│   ├── components/           # Header, Footer, ProjectCard, PortfolioFilter,
│   │                         # TextEffect, ContactForm, LegalSection, TextLink
│   ├── pages/                # Home, About, Work, Project, Contact,
│   │                         # Privacy, Impressum
│   ├── hooks/                # useLightTheme, useDocumentTitle
│   └── data/                 # projects.ts, contact.ts (Inhalte getrennt vom Code)
├── index.html                # HTML-Einstieg (lang="de")
├── vercel.json               # Rewrite aller Nicht-API-Pfade auf index.html
├── vite.config.ts            # React- und Tailwind-Plugin
├── .env.example              # Vorlage der Umgebungsvariablen (ohne Werte)
├── eslint.config.js
└── tsconfig*.json
```

### 3.2 Logischer Aufbau

- Markup und Logik: `src/pages/` und `src/components/`. Seiten setzen sich aus wiederverwendbaren Komponenten zusammen.
- Styles: `src/index.css` und Tailwind-Klassen. Globale Tokens, Schriften und Themes zentral, alles Weitere als Utility-Klassen im Markup.
- Inhalte: `src/data/`. Projekte und Kontaktdaten als typisierte Datensätze, getrennt von der Darstellung.
- Assets: `public/portfolio/`. Bilder werden direkt ausgeliefert; die Schrift Satoshi wird in `index.html` von Fontshare geladen.
- Server: `api/`. Einzige serverseitige Logik des Projekts.

Datenfluss am Beispiel Projekte: `projects.ts` definiert den Typ `Project` und
die Liste der Projekte. `Work.tsx` filtert sie, `ProjectCard.tsx` stellt sie dar,
`Project.tsx` rendert die Detailseite über den Parameter `:slug`. Eine Änderung
der Daten wirkt dadurch ohne weiteren Eingriff auf Übersicht, Filter und Detailseite.

### 3.3 Routing

- `/`: Landing Page
- `/ueber-mich`: Über mich (zuvor `/kompetenzen`, per Redirect weiter erreichbar)
- `/arbeiten`: Projektübersicht mit Filter
- `/arbeiten/:slug`: Projektseite
- `/kontakt`: Kontakt und Formular
- `/datenschutz` und `/impressum`: Rechtliches

## 4. Technischer Umsetzungsprozess

Ich zeichne den Ablauf anhand der Git-Historie in sechs Phasen nach.

### 4.1 Setup und Grundlagen (27.08. – 10.09.)

Ich habe das Projekt mit Vite, React und TypeScript aufgesetzt; Tailwind CSS v4 und
Motion kamen im zweiten Commit dazu (`feat: complete setup with vite, tailwind and motion`).
Danach habe ich die `.gitignore` bewusst gehärtet (Schlüssel, `.env`, lizenzierte
Schriften), bevor weiterer Code entstand. Als erste Schrift habe ich Inter als Variable
Font selbst gehostet.

### 4.2 Erstes Layout: Hero, Projektraster, Filter (10.09.)

Im Commit `feat: build portfolio site with hero, project grid and filter` entstanden
die Kernkomponenten `Header`, `ProjectCard`, `PortfolioFilter` und das Datenmodell
`projects.ts`. Noch am selben Tag habe ich Korrekturen vorgenommen: abgeschnittene
Unterlängen im Header, Mehrfach-Kategorien pro Projekt sowie die erste mobile Variante
mit Initialen und Burger-Menü.

![Früher Entwicklungsstand der Portfolio-Seite vom 14.09.2026: dunkles Layout mit Projektraster, Header «JH» und Filterleiste am unteren Bildrand](screenshots/Bildschirmfoto%202026-09-14%20um%2012.33.37.png)

Abbildung 1: Früher Stand der Live-Seite vom 14.09.2026. Header mit Initialen «JH»,
Projektraster mit zwei Spalten und die fest am unteren Rand positionierte Filterleiste.
Die Kategorien und die Navigation habe ich später überarbeitet; den aktuellen Stand
zeigt die Live-Seite.

### 4.3 Gestaltung und Typografie (14. – 17.09.)

- Farbwelt: Zuerst hatte ich einen olivfarbenen Hintergrund mit cremefarbener Schrift und rotem Akzent (`feat(theme)`), später nutzte ich ein dunkles Blaugrau (`#061319`) für die Landing Page.
- Typografie: Baskerville für die Headline, sonst Helvetica Neue (`feat(type)`). Die Headline skaliere ich mit `clamp()` fluid, damit sie nie überläuft.
- Dither-Hintergrund: Hinter der Headline lag zeitweise ein animierter Dither-Effekt (eigene Komponente, rund 470 Zeilen). Ich habe ihn im Oktober ausgeblendet und im Aufräum-Commit vom 09.11. entfernt; er ist nicht Teil des Endstands.
- Randausrichtung: Ich habe Header und Projektraster auf eine gemeinsame Kante gebracht (`fix(layout)`).

### 4.4 Seitenstruktur und Projektseiten (17. – 20.09.)

Aus der Ein-Seiten-Struktur habe ich eine Multi-Page-Anwendung mit React Router
gemacht: `/arbeiten`, `/kontakt` und eine Seite für die Kompetenzen. Die Arbeiten
habe ich in ein einheitliches 16:9-Raster mit Hover-Titel gesetzt, einen Filter
«Video / Grafik» ergänzt und eigene Projektseiten mit eingebetteten Filmen
(YouTube-nocookie) gebaut. Einen Fehler beim Wechsel zwischen den Filtern, bei dem das
Raster verschwand, habe ich behoben (`fix(work): keep the grid visible when switching`).
Auf Touch-Geräten habe ich den Hover durch ein Tap-to-Peek-Verhalten ersetzt.

### 4.5 Inhalte, Animation und Rechtliches (Oktober – 12.11.)

- Redesign der Startseite: Ich habe den Dither Anfang Oktober ausgeblendet und am 09.11. entfernt. An seine Stelle trat die Textanimation `TextEffect` (Wort-für-Wort-Blur-Einblendung).
- Neue Projekte: Ich habe Katerzmorga, Papa (mit «Coming soon»-Hinweis), Simons Kaffee Rösterei, Video Ads und zuletzt das Grafikprojekt Greenbite (Plakatkampagne mit eigenem Seitenlayout) ergänzt.
- Über mich: Ich habe die Kompetenzen-Seite zu einer zweisprachigen Über-mich-Seite mit Portrait umgebaut.
- Schriftwechsel: Ich habe die Grundschrift auf Satoshi gewechselt. Zunächst habe ich sie selbst gehostet; vor der Veröffentlichung des Repositorys habe ich auf das Fontshare-CDN umgestellt, weil die Lizenz keine Weitergabe der Schriftdatei erlaubt. Die Datenschutzerklärung nennt Fontshare entsprechend.
- Footer, Impressum, Datenschutz: Ich habe einen Footer mit eigenem Theme gebaut, die Profile verlinkt und am 12.11. private Angaben (Telefonnummer, Strasse) entfernt.

### 4.6 Kontaktformular und Feinschliff (07. – 12.11.)

Das Kontaktformular habe ich zunächst vorbereitet und am 09.11. per Schalter
(`CONTACT_FORM_ENABLED`) aktiviert. Danach habe ich die Datenschutz-Checkbox und das
LinkedIn-Profil ergänzt und das Projekt aufgeräumt (neues Favicon, `index.html` auf
Deutsch, Entfernen ungenutzter Dateien).

### 4.7 Responsiveness

Ich habe die Responsivität nicht nachträglich ergänzt, sondern in jeder Phase mitgedacht:

- Mobile-First-Breakpoints: `md:`-Präfixe in Tailwind; unter 768 px Burger-Menü statt Navigation.
- Fluide Typografie: `clamp()` für Headline und Footer-Name.
- Touch-Bedienung: Tap-to-Peek auf den Karten, 44-px-Tap-Flächen bei Menü und Filtern.
- Mobile Browser: `dvh` statt `vh` (iOS-Adressleiste), `safe-area-inset-bottom` für die Filterleiste.
- Formulare: 16 px Schriftgrösse, damit iOS nicht automatisch zoomt.
- Barrierefreiheit: `prefers-reduced-motion`, `aria-*`-Attribute, `sr-only`-Überschriften, `inert` für unsichtbare Bedienelemente.

## 5. Besondere technische Merkmale

### 5.1 Theme-Wechsel über Design-Tokens und useLayoutEffect

Meine Seite wechselt zwischen dunkler Landing Page und hellen Unterseiten. Statt Farben
in jeder Komponente zu überschreiben, habe ich die Farben als Tokens in `index.css`
definiert (`--color-canvas`, `--color-ink`). Der Hook `useLightTheme` setzt lediglich
`data-theme="light"` auf `<html>`; die CSS-Regel `[data-theme='light']` definiert die
Tokens neu. Header, Navigation, Menü, Filter und sogar der Footer (der sich invertiert)
folgen automatisch.

```tsx
// src/hooks/useLightTheme.ts
function useLightTheme() {
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.theme = 'light'
    return () => { delete root.dataset.theme }
  }, [])
}
```

Dabei sind mir zwei Details wichtig: Ich nutze `useLayoutEffect` statt `useEffect`, damit beim
Seitenwechsel kein dunkler Frame aufblitzt, und ich habe die Regel bewusst ausserhalb von
`@theme` platziert, weil Tailwind seine Tokens in einen CSS-Layer legt und layerlose Regeln
unabhängig von der Spezifität gewinnen.

### 5.2 Kontaktformular mit mehrschichtigem Schutz

Das Formular (`ContactForm.tsx` und `api/contact.ts`) schickt JSON an eine Vercel
Function, die Resend aufruft. Es wird nichts gespeichert. Die Absicherung ist
mehrstufig:

- Honeypot-Feld «website»: unsichtbar (aus dem Bild positioniert statt `display:none`). Bots, die es ausfüllen, erhalten ein vorgetäuschtes «Erfolg», ohne dass etwas verschickt wird.
- Serverseitige Validierung: Pflichtfelder, Längenlimits, E-Mail-Muster und Datenschutz-Zustimmung werden im Backend erneut geprüft, nicht nur im Browser.
- Header-Injection-Schutz: Zeilenumbrüche im Namen werden entfernt, die Mail wird als reiner Text statt HTML versendet.
- Zugänglichkeit: Statusmeldungen laufen über `role="status"` bzw. `role="alert"`.
- Konsistenz mit dem Recht: Der Schalter `CONTACT_FORM_ENABLED` steuert zugleich das Formular und den passenden Abschnitt der Datenschutzerklärung.

### 5.3 Header mit «zusammenfahrendem» Namen

Beim Scrollen schrumpft «Janik Honegger» zu «JH». Das passiert rein per CSS
ohne feste Breiten: Eine Grid-Spalte animiert von `1fr` auf `0fr` und fährt exakt auf
die natürliche Textbreite zusammen. Damit Unterlängen («gg») nicht abgeschnitten werden,
vergrössert `py-1` die Klippbox, während `-my-1` die Höhe für das Layout wieder
zurücknimmt. Das Mobile-Overlay liegt ausserhalb des Headers, weil `backdrop-filter`
sonst den Bezugsrahmen für `position: fixed` verändern würde.

### 5.4 Weitere Details

- Tap-to-Peek (`ProjectCard.tsx`): Der erste Tap zeigt das Overlay, der zweite öffnet das Projekt. Erkannt wird über `matchMedia('(hover: hover) and (pointer: fine)')`, geschlossen wird per `pointerdown` ausserhalb der Karte.
- `ScrollToHash` (`App.tsx`): Setzt bei jedem Routenwechsel die Scrollposition zurück oder springt zum Anker.
- Datengetriebene Projektseiten: Eine Komponente rendert je nach Datensatz Filme, Plakatserien oder «Coming soon».

## 6. Fazit & Ausblick

Mein Portfolio erfüllt zum Abgabezeitpunkt alle Ziele, die ich mir gesetzt habe: eine
responsive, barrierebewusste Präsentation meiner Projekte mit eigenem Kontaktkanal und
rechtlichen Grundlagen. Den Stand vom 12. November 2026 betrachte ich als
abgeschlossene Version für das Modul Interaktive Medien V.

Da es ein lebendes Projekt ist, habe ich die Weiterentwicklung bereits eingeplant:
Neue Projekte, ein weiterentwickeltes Design und eine überarbeitete Landing Page sind
geplant, ohne dass ich die Architektur dafür umbauen muss.
