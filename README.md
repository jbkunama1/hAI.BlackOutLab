# ⚡️ Blackout Lab – Online-Escape-Game zur Energiewende
[![Buy me a coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/highfish)

<div align="center">

![Blackout Lab Logo](assets/logo.png)

> 🎮 Ein kooperatives Browser-Spiel für den Unterricht – inspiriert von Escape-Games rund um Stromausfall, Energiewende und TheRealTeacher - Technik

---

## 🧠 Was ist Blackout Lab?

**Blackout Lab** ist ein leichtgewichtiges Online-Escape-Game für den Einsatz im Unterricht (ab Klasse 8).
In sechs aufeinander aufbauenden Levels lösen Lernende Rätsel rund um Stromausfall, Energiespeicher,
Haushaltsverbrauch und Solartechnik – komplett im Browser, ohne Login und ohne Backend.

```
💡 Szenario: Ein großflächiger Stromausfall hat deine Stadt getroffen.
   Dein Team muss Haus für Haus die Energie wiederherstellen –
   bevor die letzte Batterie leer ist! 🔋⏰
```

---

## 🌟 Features auf einen Blick

| Feature | Details |
|---|---|
| 🏠 **6 Basis- + 3 Bonus-Level** | Stromausfall · Energiebedarf · Speicher · Solar · Notstrom · Netzstabilität |
| 🎛 **Differenzierung (Sek I)** | Umschalter *Unterstützung / Standard / Herausforderung*, 3-stufige Tipps & Lernziele |
| ♿ **Barrierefrei & mobil** | Tastatursteuerung, ARIA-Live-Hinweise, Schriftgröße (`A / A+ / A++`), Hochkontrast |
| 🌐 **100 % clientseitig** | Reines HTML, CSS & JavaScript – läuft per Doppelklick (`file://`) & GitHub Pages |
| 🔐 **Schutz gegen Spicken** | Lösungen per SHA-256-Hash (inkl. `file://`-Fallback) + Offline-Tool `tools/hash.html` |
| 👨‍🏫 **Unterrichtsfreundlich** | Texte & Hashes zentral in `js/levels-de.js` / `js/levels-en.js` anpassbar |
| 🤝 **Kooperativ** | Bestens geeignet für Gruppenarbeit (3–5 SuS pro Gerät), inkl. `doc/lehrerhandreichung.md` |
| 🐳 **Docker-ready** | Einfaches Deployment via Docker & nginx (Header-Vorlage in `doc/nginx-security-headers.md`) |
| 🔓 **Open Source** | MIT-lizenziert – frei für den Unterricht |

---

## 🏘 Die Level im Überblick (6 Basis + 3 Bonus)

```
🏠 Haus 1–6 (Basis, ca. 45 min)                  🏠 Haus 7–9 (Optionaler Bonus)
🔌 Blackout → 🔋 Powerbank → 🏠 Bedarf →         📻 Notfallradio → ⚡ Wh/kWh → 🌐 50-Hz-Netz
🪨 20-kg-Stein → 💡 Solar → 🔐 Zahlencode
```

| # | 🏠 Level | 🎯 Thema | 🧩 Rätseltyp |
|---|----------|----------|--------------|
| 1 | **Haus 1 – Was funktioniert noch?** 🔍 | Stromausfall & netzunabhängige Technik | Multi-Select |
| 2 | **Haus 2 – Akku & Powerbank** 🔋 | Energie (36 Wh) & Laufzeit berechnen | Text-Quiz |
| 3 | **Haus 3 – Bedarf im Haushalt** 🏠 | Wärme- vs. Stromverbrauch im Haushalt | Single-Choice |
| 4 | **Haus 4 – Der 20-kg-Stein** 🪨 | Lageenergie ($180\text{ m}, g = 10\text{ N/kg}$) in Wh | Single-Choice |
| 5 | **Haus 5 – Die Lampe muss leuchten** 💡 | Solarmodule: Reihen- vs. Parallelschaltung ($3\text{ V} \to 6\text{ V}$) | Single-Choice |
| 6 | **Haus 6 – Der geheime Zahlencode** 🔐 | Deterministisches 11×10-Zahlenraster | Number-Grid |
| 7 | **Haus 7 – Notstrom & Notfallradio** 📻 *(Bonus)* | Sichere 72-h-Vorsorge & CO-Gefahr | Multi-Select |
| 8 | **Haus 8 – Energieeinheiten: Wh & kWh** ⚡ *(Bonus)* | Umrechnung kWh/Wh & Kühlschrank-Laufzeit | Text-Quiz |
| 9 | **Haus 9 – Netzstabilität & Großspeicher** 🌐 *(Bonus)* | 50-Hz-Gleichgewicht & Lastausgleich | Single-Choice |

---

## 🏗 Projektstruktur

```text
trt.BlackoutLab/
├─ 📄 index.html                  # 🏠 Start-Seite (Sprachauswahl 🇩🇪/🇬🇧, Tools & Selbsttest)
├─ 📁 de/
│  └─ index.html                  # 🇩🇪 Einstieg ins Spiel (Deutsch)
├─ 📁 en/
│  ├─ index.html                  # 🇬🇧 English version entry point
│  └─ README.md                   # English documentation
├─ 📁 css/
│  └─ styles.css                  # 🎨 Layout, Haus-Design, Hochkontrast & A11y-Styles
├─ 📁 js/
│  ├─ crypto-utils.js             # 🔐 SHA-256 (Web Crypto + Fallback) & Code-Schutz
│  ├─ engine.js                   # ⚙️ Gemeinsame Spiel-Engine (A11y, Timer, Tipps, Storage)
│  ├─ levels-de.js                # 🇩🇪 Deutsche Level-Daten, Hashes & Differenzierung
│  ├─ levels-en.js                # 🇬🇧 Englische Level-Daten (synchron zu DE)
│  ├─ game.js                     # 🇩🇪 Einstiegsskript Deutsch
│  └─ game-en.js                  # 🇬🇧 Einstiegsskript Englisch
├─ 📁 tools/
│  ├─ hash.html                   # 🔐 Offline-Hash-Generator für Lehrkräfte (ohne Node)
│  └─ hash.js
├─ 📁 tests/
│  ├─ index.html                  # 🧪 Client-Side-Selbsttest (DE/EN-Sync, Hashes, Grid)
│  └─ tests.js
├─ 📁 assets/
│  ├─ logo.png                    # 🖼  Logo für Kopfzeile & README
│  └─ icons/                      # 🎨 Optionale Zusatzgrafiken
├─ 📁 doc/                        # 👨‍🏫 Alle Unterrichts- & Technik-Materialien:
│  ├─ lehrerhandreichung.md       # 📋 Lösungen, Rechenwege, Differenzierung & Bildungsplan BW
│  ├─ einstiegsszenario-blackout-lab.md
│  ├─ einsatzprotokoll.md         # 📝 Arbeitsblatt zum Ausdrucken (Häuser 1–6 + Bonus 7–9)
│  ├─ qr-vorlage-blackout-lab.md  # 🔗 QR-Code-Vorlage für die Klasse
│  ├─ reflexion-auswertung-blackout-lab.md
│  ├─ storybook-prompt-blackout-lab.md
│  └─ nginx-security-headers.md   # 🛡 Empfohlene nginx-Header (CSP, X-Content-Type-Options)
├─ 📁 docs/
│  └─ MEMORY.md                   # 🗂 Ursprüngliche Projektnotiz (unverändert beibehalten)
├─ 🐳 Dockerfile                  # Docker-Build für nginx
├─ 🐳 docker-compose.yml          # Compose-Konfiguration (Portainer)
├─ .github/workflows/             # 🚀 CI/CD (Docker-Image & GitHub Pages)
└─ 📜 LICENSE                     # MIT-Lizenz
```

> **Hinweis zu `doc/` vs. `docs/`:** Alle aktiven Unterrichtsmaterialien und Dokumentationen liegen gebündelt in `doc/`. Der Ordner `docs/MEMORY.md` stammt aus dem Ursprungsrepo und wurde unverändert beibehalten.

---

## 🚀 Schnellstart

### 🔹 Variante 1: Direkt lokal öffnen

```bash
# Repo klonen
git clone https://github.com/jbkunama1/trt.BlackoutLab.git
cd trt.BlackoutLab

# index.html einfach im Browser öffnen – fertig! 🎉
```

> ✅ **Perfekt zum schnellen Testen** auf deinem eigenen Rechner – kein Server nötig!

---

### 🔹 Variante 2: Einfacher HTTP-Server (Node)

```bash
npm install -g serve
serve .
```

🌐 Dann im Browser **`http://localhost:3000`** aufrufen.

---

### 🔹 Variante 3: GitHub Pages (automatisches Hosting)

Bei jedem Push auf `main` baut das [CI/CD-Workflow](.github/workflows/deploy.yml) die Seite automatisch
und veröffentlicht sie kostenlos auf **GitHub Pages**:

```text
https://<DEIN-GITHUB-USERNAME>.github.io/trt.BlackoutLab/
```

> ✅ **Kein Server nötig** – ideal zum direkten Einsatz im Klassenzimmer.
> Die Startseite (`index.html`) bietet eine Sprachauswahl: 🇩🇪 Deutsch unter `/de/`, 🇬🇧 Englisch unter `/en/`.

> ⚠️ **Aktivierung:** Unter *Repository → Settings → Pages* muss als Quelle
> **"GitHub Actions"** ausgewählt sein, damit der Workflow die Seite veröffentlichen darf.

---

### 🔹 Variante 4: Docker + nginx (manuell)

```bash
# Image bauen
docker build -t blackout-lab .

# Container starten
docker run -d -p 8080:80 --name blackout-lab blackout-lab
```

### 🔹 Variante 5: Docker Compose (empfohlen)

```bash
docker-compose up -d
```

### 🔹 Variante 6: Deployment via Portainer Stack

1.  **Im Portainer Dashboard anmelden.**
2.  **"Stacks" > "Add stack" auswählen.**
3.  **Einen Namen für den Stack vergeben** (z.B. `blackout-lab`).
4.  **Den Inhalt von `docker-compose.yml` in das "Web editor"-Feld kopieren.**
5.  **"Deploy the stack" klicken.**

🐳 Das Spiel ist dann unter **`http://localhost:8080`** erreichbar.

---

## 🎯 Pädagogischer Einsatz

### Themen & Unterrichtsideen

| Bereich | 💡 Idee für den Unterricht |
|---|---|
| 🔌 **Stromausfall** | Einstiegsszenario, Krisenvorsorge, Alltagsbezug |
| 🏠 **Haushalt & Energie** | Abschätzung von Energiebedarf und -verteilung |
| 🔋 **Speicher** | Diskussion geeigneter Energiespeicher (chemisch, Lage) |
| ☀️ **Solar** | Reihen-/Parallelschaltung von PV-Modulen |
| 🤔 **Reflexion** | „Was würde uns bei einem echten Blackout wirklich helfen?" |

### ⚙️ Empfohlene Rahmenbedingungen

```
👥 Gruppengröße:   3–5 SuS pro Gerät
⏱  Zeitbedarf:    45–60 Minuten (inkl. kurzer Auswertung)
📚 Klassenstufe:  ab Klasse 8
🖥  Geräte:        PC, Tablet oder Smartphone (mit Browser)
```

### ➕ Anschlussaufgaben

- 📋 Eigene Blackout-Checkliste für den Haushalt erstellen
- 📔 Energie-Tagebuch führen (eine Woche)
- ⚖️ Verschiedene Speicherformen vergleichen (Vor-/Nachteile)
- 🗺  Lokale Solar-Anlagen recherchieren und bewerten

---

## 🧩 Rätsel anpassen

Alle Level sind zentral in `js/levels-de.js` (und synchron in `js/levels-en.js`) definiert – die Spiel-Engine (`js/engine.js`) muss dafür nicht geändert werden.

### 📝 Aufbau eines Level-Eintrags

```js
{
  id:              1,
  optional:        false, // true = Bonus-Haus (7–9)
  title:           "Was funktioniert noch?",
  competency:      "Lernziel nach Bildungsplan ...",
  intro:           "Einstiegstext / Szenario ...",
  supportHelp:     "Hilfekasten für Niveau 'Unterstützung'",
  hints:           ["Tipp 1 (grob)", "Tipp 2 (konkret)", "Tipp 3 (Rechenweg)"],
  explanation:     "Kurze fachliche Erklärung nach richtiger Lösung",
  solutionHash:    "<SHA-256 der kanonischen Antwort>",
  successCodeHash: "<SHA-256 des Haus-Codes>",
  encryptedCode:   "<Hex-Wert aus tools/hash.html>"
}
```

### ✅ Lösungstypen & Workflow für Lehrkräfte

| Typ | Beschreibung | Kanonische Antwort für `tools/hash.html` |
|---|---|---|
| `multi-select` | Mehrere richtige Optionen | Sortierte Option-IDs mit `\|` (z. B. `bike\|crank`) |
| `single-choice` | Genau eine richtige Option | Option-ID direkt (z. B. `heat`, `series`) |
| `text-quiz` | Strukturierte Text-/Zahlenfelder (`questionParts`) | Normalisierte Werte mit `\|` (z. B. `6\|180`) |
| `number-grid` | Zahlenraster (`generateGrid()`) | Sortierte Koordinaten `zeile,spalte` mit `\|` |

1. Öffne [`tools/hash.html`](tools/hash.html) lokal im Browser (kein Node/Server nötig), gib Lösung und gewünschten Haus-Code ein und kopiere den erzeugten JS-Block in `js/levels-de.js` und `js/levels-en.js`.
2. Öffne danach [`tests/index.html`](tests/index.html), um alle Hashes, Code-Entschlüsselungen und die DE/EN-Synchronität sofort zu prüfen.
3. Hinweise zur Musterlösung stehen in [`doc/lehrerhandreichung.md`](doc/lehrerhandreichung.md).

> 👉 **Sicherheitshinweis:** Die clientseitigen SHA-256-Hashes verhindern beiläufiges Spicken im Quelltext, bieten bei kleinen Antwortmengen aber keinen Schutz gegen gezieltes Durchprobieren per Entwicklerkonsole.

---

## 🙌 Mitmachen & Beitragen

Beiträge sind herzlich willkommen! 🎉

```
🐛 Bug gefunden?         → Issue eröffnen
💡 Verbesserungsidee?    → Pull Request erstellen
🌍 Neue Sprache?         → Übersetzung einreichen
🧩 Neues Rätsel?         → Level zum Array hinzufügen
```

1. 🍴 Fork erstellen
2. 🌿 Feature-Branch anlegen: `git checkout -b feature/mein-feature`
3. 💾 Änderungen committen: `git commit -m "feat: mein-feature beschreiben"`
4. 📤 Branch pushen: `git push origin feature/mein-feature`
5. 🔁 Pull Request öffnen

---

## 📦 Lizenz & Hinweise

> Diese Umsetzung ist eine eigenständige, frei nutzbare Adaption für den Unterricht
> und verwendet keine Original-Grafiken oder -Texte anderer Anbieter.

[![License: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)

- 💼 **Lizenz:** MIT (siehe [LICENSE](LICENSE))
- 🙌 **Beiträge** (Pull Requests, Issues, neue Rätselideen) sind willkommen!
- 📖 **Story-Hintergrund:** [Gemini-Link](https://gemini.google.com/share/97996859cb2d)

---

---

# 🌍 Blackout Lab – Online Escape Game about the Energy Transition

<div align="center">

![Blackout Lab Logo](assets/logo.png)

> 🎮 A cooperative browser game for the classroom – inspired by escape games
> about blackouts, energy storage and TheRealTeacher - Technik

---

## 🧠 What is Blackout Lab?

**Blackout Lab** is a lightweight, browser-based escape game designed for STEM
education (roughly grade 8 and up). Students solve six interconnected puzzles
about power outages, household energy demand, storage and solar panels – directly
in the browser, no login, no backend.

```
💡 Scenario: A large-scale power outage has hit your city.
   Your team must restore energy house by house –
   before the last battery runs out! 🔋⏰
```

---

## 🌟 Key Features

| Feature | Details |
|---|---|
| 🏠 **6 core + 3 bonus levels** | Blackout · Powerbank · Household Demand · Storage · Solar · Backup · Grid |
| 🎛 **Differentiation** | *Support / Standard / Challenge* switcher, 3-step progressive hints & learning goals |
| ♿ **Accessible & mobile-ready** | Keyboard arrow navigation, ARIA live regions, font sizing (`A / A+ / A++`), high contrast |
| 🌐 **100% client-side** | Plain HTML, CSS & JavaScript – works via double-click (`file://`) & GitHub Pages |
| 🔐 **Anti-peek hashing** | Answers stored as SHA-256 hashes (with `file://` fallback) + offline `tools/hash.html` |
| 👨‍🏫 **Teacher-friendly** | Texts & hashes live in `js/levels-en.js` / `js/levels-de.js` |
| 🤝 **Cooperative** | Works best in groups (3–5 students per device), with `doc/lehrerhandreichung.md` |
| 🐳 **Docker-ready** | One-command deployment via Docker & nginx (see `doc/nginx-security-headers.md`) |
| 🔓 **Open Source** | MIT-licensed – free for educational use |

---

## 🏘 The Levels (6 Core + 3 Bonus)

```
🏠 Houses 1–6 (Core, ~45 min)                    🏠 Houses 7–9 (Optional Bonus)
🔌 Blackout → 🔋 Powerbank → 🏠 Demand →         📻 Emergency Radio → ⚡ Wh/kWh → 🌐 50 Hz Grid
🪨 20 kg Stone → 💡 Solar → 🔐 Number Grid
```

| # | 🏠 Level | 🎯 Topic | 🧩 Puzzle Type |
|---|----------|----------|----------------|
| 1 | **House 1 – What still works?** 🔍 | Power outages & grid-independent gear | Multi-Select |
| 2 | **House 2 – Battery & Powerbank** 🔋 | Stored energy (36 Wh) & device runtime | Text Quiz |
| 3 | **House 3 – Household Energy Demand** 🏠 | Heating vs. electricity shares | Single-Choice |
| 4 | **House 4 – The 20 kg Stone** 🪨 | Potential energy ($180\text{ m}, g = 10\text{ N/kg}$) in Wh | Single-Choice |
| 5 | **House 5 – Light It Up** 💡 | Solar modules: series vs. parallel ($3\text{ V} \to 6\text{ V}$) | Single-Choice |
| 6 | **House 6 – The Secret Number Code** 🔐 | Deterministic 11×10 number grid | Number Grid |
| 7 | **House 7 – Backup Power & Radio** 📻 *(Bonus)* | Safe 72-hour prep & CO hazards | Multi-Select |
| 8 | **House 8 – Energy Units: Wh & kWh** ⚡ *(Bonus)* | Converting kWh/Wh & fridge backup runtime | Text Quiz |
| 9 | **House 9 – Grid Stability & Storage** 🌐 *(Bonus)* | 50 Hz balance & utility storage | Single-Choice |

---

## 🏗 Project Structure

```text
trt.BlackoutLab/
├─ 📄 index.html                  # 🏠 Start page (language chooser 🇩🇪/🇬🇧, tools & self-test)
├─ 📁 de/
│  └─ index.html                  # 🇩🇪 German game entry point
├─ 📁 en/
│  ├─ index.html                  # 🇬🇧 English game entry point
│  └─ README.md                   # English documentation
├─ 📁 css/
│  └─ styles.css                  # 🎨 Layout, house design, high contrast & a11y styles
├─ 📁 js/
│  ├─ crypto-utils.js             # 🔐 SHA-256 (Web Crypto + fallback) & code protection
│  ├─ engine.js                   # ⚙️ Shared game engine (a11y, timer, hints, storage)
│  ├─ levels-de.js                # 🇩🇪 German level definitions & hashes
│  ├─ levels-en.js                # 🇬🇧 English level definitions (synced with DE)
│  ├─ game.js                     # 🇩🇪 German bootstrapper
│  └─ game-en.js                  # 🇬🇧 English bootstrapper
├─ 📁 tools/
│  ├─ hash.html                   # 🔐 Node-free offline SHA-256 hash generator
│  └─ hash.js
├─ 📁 tests/
│  ├─ index.html                  # 🧪 Client-side self-test suite (DE/EN sync, hashes, grid)
│  └─ tests.js
├─ 📁 assets/
│  ├─ logo.png                    # 🖼  Header / README logo
│  └─ icons/                      # 🎨 Optional icons & artwork
├─ 📁 doc/                        # 👨‍🏫 Teaching & deployment docs (incl. lehrerhandreichung.md)
├─ 📁 docs/
│  └─ MEMORY.md                   # 🗂 Original repository note (preserved untouched)
├─ 🐳 Dockerfile                  # Docker build for nginx
├─ 🐳 docker-compose.yml          # Compose configuration (Portainer)
├─ .github/workflows/             # 🚀 CI/CD (Docker image & GitHub Pages)
└─ 📜 LICENSE                     # MIT License
```

---

## 🚀 Getting Started

### 🔹 Option 1: Open locally

```bash
# Clone the repository
git clone https://github.com/jbkunama1/trt.BlackoutLab.git
cd trt.BlackoutLab

# Just open index.html in your browser – done! 🎉
```

> ✅ **Perfect for quick testing** on your own machine – no server needed!

---

### 🔹 Option 2: Simple HTTP server (Node)

```bash
npm install -g serve
serve .
```

🌐 Then open **`http://localhost:3000`** in your browser.

---

### 🔹 Option 3: GitHub Pages (automatic hosting)

Every push to `main` triggers the [CI/CD workflow](.github/workflows/deploy.yml), which builds and
publishes the site for free on **GitHub Pages**:

```text
https://<YOUR-GITHUB-USERNAME>.github.io/trt.BlackoutLab/
```

> ✅ **No server required** – perfect for classroom use.
> The start page (`index.html`) offers a language choice: 🇩🇪 German at `/de/`, 🇬🇧 English at `/en/`.

> ⚠️ **Activation:** In *Repository → Settings → Pages*, the source must be set to
> **"GitHub Actions"** so the workflow is allowed to publish the page.

---

### 🔹 Option 4: Docker + nginx (manual)

```bash
# Build the image
docker build -t blackout-lab .

# Run the container
docker run -d -p 8080:80 --name blackout-lab blackout-lab
```

### 🔹 Option 5: Docker Compose (recommended)

```bash
docker-compose up -d
```

### 🔹 Option 6: Deployment via Portainer Stack

1.  **Log in to the Portainer dashboard.**
2.  **Select "Stacks" > "Add stack".**
3.  **Give the stack a name** (e.g. `blackout-lab`).
4.  **Paste the contents of `docker-compose.yml` into the "Web editor" field.**
5.  **Click "Deploy the stack".**

🐳 The game will be available at **`http://localhost:8080`** by default.

---

## 🎯 Educational Use

### Topics & Classroom Ideas

| Area | 💡 Classroom Idea |
|---|---|
| 🔌 **Blackout** | Entry scenario, emergency preparedness, real-life relevance |
| 🏠 **Household Energy** | Estimating energy demand and distribution |
| 🔋 **Storage** | Discussing suitable energy storage types (chemical, potential) |
| ☀️ **Solar** | Series/parallel connection of PV modules |
| 🤔 **Reflection** | "What would really help us in a real blackout?" |

### ⚙️ Recommended Setup

```
👥 Group size:    3–5 students per device
⏱  Duration:     45–60 minutes (incl. short debrief)
📚 Grade level:  Grade 8 and up
🖥  Devices:      PC, tablet, or smartphone (with a modern browser)
```

### ➕ Follow-up Activities

- 📋 Create a personal blackout preparedness checklist
- 📔 Keep an energy diary for one week
- ⚖️ Compare different energy storage types (pros & cons)
- 🗺  Research and evaluate local solar installations

---

## 🧩 Customizing Levels

All levels are defined inside `js/levels-en.js` (kept in sync with `js/levels-de.js`)—you do not need to modify `js/engine.js`.

### 📝 Key Fields

```js
{
  id:              1,
  optional:        false, // true = Bonus House (7–9)
  title:           "What still works?",
  competency:      "Curriculum learning goal ...",
  intro:           "Scenario introduction text ...",
  supportHelp:     "Helper box for 'Support' mode",
  hints:           ["Hint 1 (broad)", "Hint 2 (specific)", "Hint 3 (walkthrough)"],
  explanation:     "Short explanation shown after solving",
  solutionHash:    "<SHA-256 of canonical answer>",
  successCodeHash: "<SHA-256 of the house code>",
  encryptedCode:   "<hex value generated via tools/hash.html>"
}
```

### ✅ Answer Types & Teacher Workflow

| Type | Description | Canonical Input for `tools/hash.html` |
|---|---|---|
| `multi-select` | Multiple correct answers | Sorted option IDs joined with `\|` (e.g. `bike\|crank`) |
| `single-choice` | Exactly one correct answer | Option ID directly (e.g. `heat`, `series`) |
| `text-quiz` | Structured text/number fields (`questionParts`) | Normalized numbers joined with `\|` (e.g. `6\|180`) |
| `number-grid` | Number-grid puzzle (`generateGrid()`) | Sorted `row,col` coordinates joined with `\|` |

1. Open [`tools/hash.html`](tools/hash.html) directly in your browser (no Node or server needed), enter the canonical answer and house code, and paste the generated snippet into `js/levels-en.js` and `js/levels-de.js`.
2. Open [`tests/index.html`](tests/index.html) to verify DE/EN parity, hashes, and code decryption.

> 👉 **Security note:** Client-side SHA-256 hashes deter casual peeking at the source code, but cannot prevent determined brute-force testing on small answer spaces.

---

## 🙌 Contributing

Contributions are very welcome! 🎉

```
🐛 Found a bug?           → Open an issue
💡 Have an idea?          → Submit a pull request
🌍 New language?          → Submit a translation
🧩 New puzzle idea?       → Add a level to the array
```

1. 🍴 Fork the repository
2. 🌿 Create a feature branch: `git checkout -b feature/my-feature`
3. 💾 Commit your changes: `git commit -m "feat: describe my feature"`
4. 📤 Push the branch: `git push origin feature/my-feature`
5. 🔁 Open a Pull Request

---

## 📦 License & Credits

> This project is meant as an open educational resource. Please make sure any
> additional graphics or texts you add are compatible with your chosen license.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

- 📜 **License:** MIT (see [LICENSE](LICENSE))
- 🙌 Contributions, translations and new puzzle ideas are highly appreciated!
- 📖 **Story background:** [Gemini Link](https://gemini.google.com/share/97996859cb2d)