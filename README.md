# Lamborghini Car Configurator (DE) — Official Cloud Renders & 360° Turntable

Originalgetreuer, modernisierter Nachbau des offiziellen deutschen **Automobili Lamborghini Fahrzeugkonfigurators** (`lang=deu&country=de`), entwickelt mit **React 18**, **TypeScript**, **Tailwind CSS** und **Vite** — angebunden an den offiziellen **Lamborghini Cloud-Render-Service** (`configuratormedia.lamborghini.com`).

## Highlights

- **Echte, fotorealistische Lamborghini-Cloud-Renders in Echtzeit**:
  - Jede Lackierung (*Shiny* & *Matt*, inkl. *Ad Personam*), jede Felge, Bremssattelfarbe, Carbon-Ausstattung und jedes Interieur-Farbschema (Hauptfarbe, Zweitfarbe, Ziernähte) wird live über die offiziellen Lamborghini-PR-Codes gerendert.
  - Offizielles Lamborghini-Stierwappen, originale Modell-Wortmarken-SVGs (*Temerario*, *Revuelto*, *Urus*) sowie echte Felgen-, Bremssattel- und Motorraum-Thumbnails.
- **Freie 360°-Rundum-Rotation in jeder Szene & Situation**:
  - **18-stufiger 360°-Exterieur-Turntable** (`0°` bis `340°` in `20°`-Schritten) — jederzeit per Maus-/Touch-Ziehen, Slider, Pfeiltasten oder **Auto-Spin** drehbar (auf Intro, Modellübersicht, im Haupt-Konfigurator, in allen Lichtumgebungen, bei geöffneten Scherentüren und auf der Zusammenfassungsseite).
  - **8-stufiger 360°-Cockpit-Innenraum-Orbit** (*Cockpit Seite, Fahrercockpit, Lenkrad & Instrumente, Mittelkonsole, Sportsitze Vorne, Sitze Frontal, Türverkleidung, Dachhimmel & Q-citura*).
- **5 Lichtumgebungen & Live-Fahrzeuganimationen**:
  - *Studio Nacht*, *Studio Tag*, *Atrium Nacht*, *Atrium Tag* und *Metropole Nacht* (`City`).
  - Live schaltbare **Fahrzeug-Animationen** (*Scherentüren öffnen*, *Haube/Kofferraum*, *aktiver Heckflügel*, *Fenster senken*, *Spyder-Verdeck*) — auch im geöffneten Zustand frei um 360° drehbar!
- **Kompletter deutscher Konfigurator-Flow**:
  - **Alle 7 Modellvarianten**: *Temerario Spyder*, *Temerario*, *Revuelto SV*, *Revuelto*, *URUS SE Performante*, *URUS SE* und *URUS SE Tettonero Capsule*.
  - **Undo / Redo / Reset**, **Zusammenfassung (`IHR FAHRZEUG`)**, deterministischer **6-stelliger L-Code** (Speichern & Laden) sowie zweistufiges **Händler-Anfrageformular** (`01 INFORMATIONEN` / `02 PRIVACY`).

## Lokale Ausführung

```bash
npm install
npm run dev
```

Produktions-Build erstellen:

```bash
npm run build
```
