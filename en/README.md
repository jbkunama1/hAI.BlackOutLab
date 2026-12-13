# 🌍 Blackout Lab – Online Escape Game about the Energy Transition

<div align="center">

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](../LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-%23E34F26.svg?logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-%231572B6.svg?logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-%23F7DF1E.svg?logo=javascript&logoColor=black)](#)
[![Docker](https://img.shields.io/badge/Docker-%230db7ed.svg?logo=docker&logoColor=white)](#-docker--server-deployment)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](#-contributing)

> 🎮 A cooperative browser escape game for the classroom –  
> about blackouts, energy storage and the All Electric Society.

[🇩🇪 Deutsch (main README)](../README.md) · [🚀 Getting Started](#-getting-started)

</div>

---

## 📋 Table of Contents

- [What is Blackout Lab?](#-what-is-blackout-lab)
- [Key Features](#-key-features)
- [The Levels](#-the-levels-6-core--3-bonus)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Educational Use](#-educational-use)
- [Customizing Puzzles](#-customizing-puzzles)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🧠 What is Blackout Lab?

**Blackout Lab** is a lightweight, browser-based escape game designed for STEM
education (roughly grade 8 and up). Students solve six interconnected puzzles
about power outages, household energy demand, energy storage and solar panels –
directly in the browser, no login, no backend required.

```
💡 Scenario: A large-scale power outage has hit your city.
   Your team must restore energy house by house –
   before the last battery runs out! 🔋⏰
```

> 📝 Note: This is an independent adaptation for educational purposes and does
> not use original graphics or texts from other providers.

---

## 🌟 Key Features

| Feature | Details |
|---|---|
| 🏠 **6 core + 3 bonus levels** | Blackout · Powerbank · Household Demand · Storage · Solar · Backup · Grid |
| 🎛 **Differentiation** | *Support / Standard / Challenge* switcher, 3-step progressive hints & learning goals |
| ♿ **Accessible & mobile-ready** | Keyboard arrow navigation, ARIA live regions, font sizing (`A / A+ / A++`), high contrast |
| 🌐 **100% client-side** | Plain HTML, CSS & JavaScript – works via double-click (`file://`) & GitHub Pages |
| 🔐 **Anti-peek hashing** | Answers stored as SHA-256 hashes (with `file://` fallback) + offline `../tools/hash.html` |
| 👨‍🏫 **Teacher-friendly** | Puzzles, texts & hashes defined in `../js/levels-en.js` |
| 🤝 **Cooperative** | Works best with 3–5 students per device (teacher guide in `../doc/lehrerhandreichung.md`) |
| 🐳 **Docker-ready** | One-command deployment via Docker & nginx (headers guide in `../doc/nginx-security-headers.md`) |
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
│  └─ 📄 index.html               # 🇩🇪 German game entry point
├─ 📁 en/
│  ├─ 📄 index.html               # 🇬🇧 English game entry point  ← you are here
│  └─ 📄 README.md                # This file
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
├─ 📁 doc/                        # 👨‍🏫 Teaching materials, worksheet, QR, nginx security headers
├─ 📁 docs/
│  └─ MEMORY.md                   # 🗂 Original repository note (preserved untouched)
├─ 🐳 Dockerfile                  # Docker build for nginx
├─ 🐳 docker-compose.yml          # Compose configuration (Portainer)
├─ .github/workflows/             # 🚀 CI/CD (Docker image & GitHub Pages)
└─ 📜 LICENSE                     # MIT License
```

---

## 🚀 Getting Started

### 🔹 Local Setup

```bash
# Clone the repository
git clone https://github.com/jbkunama1/trt.BlackoutLab.git
cd trt.BlackoutLab

# Open en/index.html in your browser – done! 🎉
```

> ✅ **Perfect for quick testing** – no server or build step required!

---

### 🔹 Simple HTTP Server (Node)

```bash
npm install -g serve
serve .
```

🌐 Then open **`http://localhost:3000/en/`** in your browser.

---

### 🔹 Docker / Server Deployment

For deployment on a web server or via Docker, use the `Dockerfile` and
`docker-compose.yml` in the root directory:

```bash
# Build and run with Docker Compose
docker-compose up -d
```

🐳 The game will be available at **`http://localhost:8080`** by default.

### 🔹 Deployment via Portainer Stack

1. **Log in to the Portainer dashboard.**
2. **Select "Stacks" > "Add stack".**
3. **Give the stack a name** (e.g. `blackout-lab`).
4. **Paste the contents of `docker-compose.yml` into the "Web editor" field.**
5. **Click "Deploy the stack".**

### 🔹 GitHub Pages (automatic hosting)

Every push to `main` triggers the [CI/CD workflow](../.github/workflows/deploy.yml), which builds and
publishes the site for free on **GitHub Pages**:

```text
https://<YOUR-GITHUB-USERNAME>.github.io/trt.BlackoutLab/
```

> ✅ **No server required** – perfect for classroom use.
> The start page (`index.html`) offers a language choice: 🇩🇪 German at `/de/`, 🇬🇧 English at `/en/`.

> ⚠️ **Activation:** In *Repository → Settings → Pages*, the source must be set to
> **"GitHub Actions"** so the workflow is allowed to publish the page.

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
⏱  Duration:     approx. 45–60 minutes (incl. short debrief)
📚 Grade level:  Grade 8 and up
🖥  Devices:      PC, tablet, or smartphone (with a modern browser)
```

### ➕ Follow-up Activities

- 📋 Create a personal blackout preparedness checklist
- 📔 Keep an energy diary for one week
- ⚖️ Compare different energy storage types (pros & cons)
- 🗺  Research and evaluate local solar installations
- 🌱 Explore the concept of an "All Electric Society"

---

## 🧩 Customizing Puzzles

All levels are defined inside `../js/levels-en.js` (kept synchronized with `../js/levels-de.js`)—you do not need to modify `../js/engine.js`.

### 📝 Key fields

```js
{
  id:              1,
  optional:        false, // true = Bonus House (7–9)
  title:           "What still works?",
  competency:      "Curriculum learning goal ...",
  intro:           "Description of the puzzle / scenario ...",
  supportHelp:     "Helper box for 'Support' mode",
  hints:           ["Hint 1 (broad)", "Hint 2 (specific)", "Hint 3 (walkthrough)"],
  explanation:     "Short explanation shown after solving",
  solutionHash:    "<SHA-256 of canonical answer>",
  successCodeHash: "<SHA-256 of the house code>",
  encryptedCode:   "<hex value generated via tools/hash.html>"
}
```

### ✅ Answer Types & Teacher Workflow

| Type | Description | Canonical Input for `../tools/hash.html` |
|---|---|---|
| `multi-select` | Multiple correct answers | Sorted option IDs joined with `\|` (e.g. `bike\|crank`) |
| `single-choice` | Exactly one correct answer | Option ID directly (e.g. `heat`, `series`) |
| `text-quiz` | Structured text/number fields (`questionParts`) | Normalized numbers joined with `\|` (e.g. `6\|180`) |
| `number-grid` | Number-grid puzzle (`generateGrid()`) | Sorted `row,col` coordinates joined with `\|` |

1. Open [`../tools/hash.html`](../tools/hash.html) directly in your browser (no Node or server needed) to generate hashes and encrypted house codes.
2. Open [`../tests/index.html`](../tests/index.html) to verify DE/EN parity, hashes, and code decryption.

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

## 📦 License

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](../LICENSE)

This project is released under the **MIT License** – free to use, modify and
distribute for educational and personal purposes.

> Please make sure any additional graphics or texts you add are compatible with
> your chosen license.

- 🙌 Contributions, translations and new puzzle ideas are highly appreciated!
