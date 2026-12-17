# Lamborghini Car Configurator (DE)

Originalgetreuer Nachbau des offiziellen deutschen **Automobili Lamborghini Fahrzeugkonfigurators** (`lang=deu&country=de`), entwickelt mit **React 18**, **TypeScript**, **Tailwind CSS** und **Vite**.

## Features & Funktionsumfang

- **Intro & Modellkarussell (`/intro`)**:
  - Alle aktuellen Modellreihen & Varianten:
    - **Temerario**: *Temerario Spyder* & *Temerario*
    - **Revuelto**: *Revuelto SV* & *Revuelto*
    - **Urus**: *URUS SE Performante*, *URUS SE* & *URUS SE Tettonero Capsule*
  - Originales Dark-Theme (`#000000` / `#181818`), Lamborghini Amber (`#ffc000`), Cookie-Policy-Dialog und WLTP-/Legal-Footer.
- **Modellübersicht**:
  - Performance-KPIs (`POWER`, `MAX SPEED`, `0-100 KM/H`), Schnellvorschau mit horizontalen Hexagon-Lackkacheln, Sprachauswahl-Modal (`Sprache ändern`) und `L-Code`-Loader.
- **Haupt-Konfigurator (`EXTERIEUR`, `INTERIEUR`, `OPTIONEN`)**:
  - **Exterieur**:
    - *Außenfarbe*: 11 hexagonale Farbfamilien-Filter, `SHINY` / `MATT` Umschalter, Raster- & Listenansicht, 3D-facettierte Hexagon-Lackmuster über alle Lamborghini-Paletten (*Standard&Optional, Sportiva, Contemporanea, Eclettica, Classica, Tecnica, Ad Personam*).
    - *Felgen*: Familienfilter (*Altanero*, *Triguero*, *Venancio*), *Reifen*, *Titan-Radschrauben / Carbon-Nabenkappen* sowie *Bremse und Bremssättel* (10 CCB-Farben mit automatischem Kamera-Zoom auf Rad & Bremssattel).
    - *Ansicht von oben* (automatischer Wechsel auf Draufsicht inkl. V12/Hybrid-Motorraum & Bi-Colore/Carbon-Dach), *Details / Style-Pakete*, *Carbon* (`shiny`/`matt`) und *Lackierungen & Aufkleber* (Kontraststreifen).
  - **Interieur**:
    - *Farbe und Ausstattung* (*CONTRAST COLOR*, *SPORTIVA Ad Personam*, *CLASSICA Ad Personam*, *Einfarbiges Leder & Corsa Tex*) mit Hauptfarbe, Zweitfarbe und Nähten in Echtzeit-Cockpit-Vorschau (inkl. Q-citura-Steppung, gesticktem Wappen und Beifahrer-Telemetriedisplay).
    - *Sitze und Gurte*, *Zusätzliche Polsterungen*, *Fußmatten*, *Lenkrad*, *Carbon Interieur*.
  - **Optionen**:
    - *Ausstattung* & *Accessori Originali* mit Kategorie-Filter-Pills und `MEHR INFORMATIONEN`-Detaildialogen.
  - **Undo / Redo / Reset**: Vollständiger Konfigurationsverlauf.
- **Zusammenfassung (`IHR FAHRZEUG`) & L-Code**:
  - Gruppierte Spezifikationsübersicht mit direktem `BEARBEITEN`-Sprung in die jeweilige Unterkategorie.
  - Deterministischer 6-stelliger **Lamborghini L-Code** (inkl. Kopieren, Druck-/PDF-Broschüre, Speichern & Laden über das `L-Code`-Modal, plus Demo-Codes `ALZCTT` und `SV1055`).
- **Zweistufiges Händler-Anfrageformular (`ANFRAGE STELLEN`)**:
  - Schritt `01 INFORMATIONEN` & Schritt `02 PRIVACY` mit Auswahl autorisierter deutscher Lamborghini-Händler.

## Lokale Ausführung

```bash
npm install
npm run dev
```

Produktions-Build erstellen:

```bash
npm run build
```
