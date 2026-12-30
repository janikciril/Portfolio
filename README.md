# Portfolio – Janik Honegger

Meine persönliche Portfolio-Website als Abgabe im Modul Interaktive Medien V.
Live: [www.janikhonegger.ch](https://www.janikhonegger.ch)
Technische Details: [dokumentation.md](./dokumentation.md)

## 1. Kurzbeschreibung

Auf dieser Website präsentiere ich meine Film- und Grafikprojekte. Ich bin
Multimediaproducer und studiere Multimedia Production an der FH Graubünden.
Die Seite besteht aus einer animierten Landing Page, einer filterbaren Projektübersicht
mit eigenen Projektseiten, einer zweisprachigen Über-mich-Seite und einem
funktionsfähigen Kontaktformular. Ich habe sie mit React, TypeScript, Vite und
Tailwind CSS umgesetzt, gehostet wird sie auf Vercel.

Für die Modulabgabe habe ich die Seite finalisiert, der aktuelle Stand ist meine
«fertige» Version. Gleichzeitig ist das Portfolio ein lebendes Projekt: Ich ergänze
laufend neue Projekte, und auch das Design entwickle ich weiter.

### 1.1 Lokal starten

```bash
npm install
npm run dev       # Entwicklungsserver
npm run build     # Typprüfung und Produktions-Build
npm run lint      # ESLint
npm run preview   # Build lokal ansehen
```

Das Kontaktformular läuft lokal nur mit `npx vercel dev` und einer `.env.local`
(Vorlage: `.env.example`, bleibt ausserhalb von Git). Auf Vercel brauche ich
`RESEND_API_KEY`, `CONTACT_FROM` und optional `CONTACT_TO`.

Ein neues Projekt füge ich mit einem Eintrag in `src/data/projects.ts` plus einem Bild
in `public/portfolio/` hinzu.

## 2. Learnings

### 2.1 Design ist ein Prozess

Ich habe das Design während der Entwicklung mehrmals überarbeitet, bis ich bei einem
Ergebnis angekommen bin, das mir entspricht: schlicht und minimalistisch. Farbwelt,
Schriften und Startseite haben sich dabei mehrfach verändert. Der erste Entwurf war
selten der richtige, und erst das wiederholte Ausprobieren und Verwerfen hat die
passende Form hervorgebracht.

### 2.2 Mit Cursor AI arbeiten heisst präzise formulieren und kritisch prüfen

KI beschleunigt Setup, Refactoring und Detailarbeit stark. Gute Ergebnisse
entstanden für mich aber erst durch iteratives Nachschärfen: Layoutfehler, Randfälle und
gestalterische Feinheiten musste ich selbst erkennen und benennen. Die vielen
`fix`-Commits zeigen, dass ich das Ergebnis immer prüfen muss.

### 2.3 Datenschutz, Kontraste und Barrierefreiheit gehören dazu

Kontrastwerte, die YouTube-Einbettung im `nocookie`-Modus und eine
Datenschutzerklärung, die sich an das Kontaktformular koppelt, waren zu Beginn
überhaupt nicht auf meinem Radar. Durch die Recherche auf anderen Websites bin ich
auf diese Punkte aufmerksam geworden und wollte sie von dort inspiriert auch bei
meiner Seite umsetzen.

## 3. Schwierigkeiten

### 3.1 Abgeschnittene Texte und Layout-Kanten im Header

Problem: Beim animierten Zusammenfahren meines Namens wurden die Unterlängen
(«gg») abgeschnitten, und Logo und Projektraster lagen nicht auf einer Linie
(`fix(header)`, `fix(layout)`).

Lösung: Ich habe die Klippbox per `py-1` / `-my-1` vergrössert, ohne das Layout zu
verändern. Header und Raster nutzen jetzt denselben Innenabstand und liegen auf
gemeinsamen Kanten.

### 3.2 Bedienung auf Touch-Geräten und mobile Darstellung

Problem: Hover-Overlays funktionieren auf dem Telefon nicht, und die Filterleiste
ragte aus dem Bild (`feat(mobile)`, `feat(work): reveal the hover overlay on the first tap`).

Lösung: Ich habe Tap-to-Peek umgesetzt (erster Tap zeigt das Overlay, zweiter öffnet
das Projekt) und die Filterleiste umbrechen lassen, mit Safe-Area-Abstand. Dazu kam
ein Burger-Menü.

### 3.3 Zustand beim Seitenwechsel

Problem: Beim Wechsel zwischen Filtern verschwand zeitweise das Raster, und beim
Navigieren blieb die Scrollposition stehen (`fix(work)`).

Lösung: Ich habe die Einblend-Logik korrigiert und die Komponente `ScrollToHash`
ergänzt.

## 4. Ressourcen

### 4.1 Entwicklungsumgebung und KI

- [Cursor](https://cursor.com): KI-gestützte IDE für Setup, Umsetzung, Refactoring, Code-Kommentare und Dokumentation
- Git / GitHub: Versionsverwaltung (Conventional Commits)

### 4.2 Frameworks und Bibliotheken

- [React 19](https://react.dev): UI-Bibliothek
- [React Router 7](https://reactrouter.com): Routing
- [Vite 8](https://vite.dev): Build-Tool
- [TypeScript](https://www.typescriptlang.org): Typisierung
- [Tailwind CSS v4](https://tailwindcss.com): Styling
- [Motion](https://motion.dev): Animationen
- [motion-primitives (TextEffect)](https://motion-primitives.com): Vorlage für die Textanimation, angepasst
- [ESLint](https://eslint.org): Codeprüfung

### 4.3 Dienste und Hosting

- [Vercel](https://vercel.com): Hosting und Serverless Function
- [Resend](https://resend.com): E-Mail-Versand des Kontaktformulars
- [YouTube](https://www.youtube.com) (nocookie-Einbettung): Videos der Projekte

### 4.4 Schriften

- [Satoshi](https://www.fontshare.com/fonts/satoshi) (Indian Type Foundry, Variable Font, Self-Hosting): Grundschrift. Die Lizenz liegt neben der Datei in `src/assets/fonts/`. Sie erlaubt Self-Hosting, aber keine Weitergabe der Dateien, deshalb bleibt das Repository privat.
- [Baskervville](https://fontsource.org/fonts/baskervville) über `@fontsource`: Schrift der Startseite

### 4.5 Inhalte und Assets

- Projekt-Stills, Plakate (Greenbite) und Portrait: meine eigenen Arbeiten bzw. Produktionen aus meinem Studium an der FH Graubünden und für Infinity.swiss
- Favicon: von mir gestaltet
