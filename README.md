# WHAT THE CODE?! 2K26 — Vibe Coding Workshop Deck

Interactive, zero-dependency HTML/CSS/JS keynote presentation built for **WHAT THE CODE?! 2K26** (JCET Developers Club, Lab 112, JCET — 1 December 2026).

Designed with a Swiss architectural dark-carbon visual system, real-time 3D perspective wireframe motion graphics, classroom-readable typography, and hands-on teaching demonstrations covering the full journey from idea to deployed production URL.

---

## Workshop Objectives

Teach engineering students — including absolute beginners with zero prior coding experience — how to:

1. Identify real-world user problems and trim scope to a shippable **MVP**.
2. Author a concise **Product Requirements Document (PRD)**, user stories, user flows, and acceptance criteria.
3. Design consistent, accessible interfaces with **Google Stitch** and avoid generic AI-generated layouts.
4. Understand core web architecture (**Frontend, Backend/APIs, JSON, Databases, Auth, LocalStorage, Hosting**).
5. Practice **Context Engineering** using the 9 project Markdown files (`README.md` through `DEPLOYMENT.md`).
6. Connect **Google Antigravity** to **Google Stitch via MCP** to build, test, debug, and secure a live application.
7. Ship to production via **Git, GitHub, and Vercel** and complete a 30-minute hands-on build challenge.

---

## Project Structure

```text
workshop/
├── index.html       # Semantic 22-slide presentation markup & accessible modals
├── styles.css       # Swiss architectural design system, responsive breakpoints & print/PDF CSS
├── data.js          # Structured datasets (9 Markdown examples, 8 poll projects, 10 copyable prompts, official docs)
├── app.js           # 3D wireframe Canvas engine, slide controller, timers & interactive demos
├── README.md        # Setup, presenter controls, deployment & offline guide
└── AUDIT_REPORT.md  # Full engineering audit & browser QA verification report
```

All scripts load as classic non-module `<script defer>` files so the deck runs identically over `file://` (double-click offline), `localhost`, Vercel, and GitHub Pages without CORS issues or build steps.

---

## Local Setup

No Node.js, npm, or build toolchain is required to run the presentation.

### Option A — Instant Offline Open (Zero Setup)
Double-click `index.html` (or run `open index.html` on macOS) to launch directly in Chrome, Safari, Edge, or Firefox.

### Option B — Local Static Server (Recommended for Projector Presentations)
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.

---

## Presentation Controls & Keyboard Shortcuts

Keyboard shortcuts automatically disable whenever focus is inside a text input so typing a slide number never triggers slide actions.

| Key / Control | Action |
| :--- | :--- |
| `→` / `↓` / `PageDown` / `Space` | Next slide |
| `←` / `↑` / `PageUp` | Previous slide |
| `Home` / `End` | Jump to first or last slide |
| `#` or click slide number pill | Type a slide number (`1`–`22`) and press `Enter` |
| `R` / **↻ Replay** | Replay the active slide's entrance and concept animation |
| `P` / **❚❚ Pause** | Pause or resume 3D canvas rendering and slide animations |
| `M` / **Motion: On/Off** | Toggle reduced-motion mode manually |
| `N` / **Script** | Open presenter notes drawer (includes **Next Up** slide preview) |
| `G` / **Index** | Open 22-slide clickable overview navigator |
| `F` / **⛶** | Toggle fullscreen presentation mode |
| `Esc` | Close active modal, overview grid, or presenter notes |
| **PDF** button (`Cmd+P` / `Ctrl+P`) | Export clean 1-slide-per-landscape-page PDF |

Current slide position and Slide 21's 9-step Challenge Checklist automatically persist in `localStorage` across page refreshes.

---

## Deployment Instructions

### Vercel (Recommended)
1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Choose **Framework Preset: `Other`** and leave Build Command / Output Directory blank (root static files).
4. Click **Deploy** to publish the live HTTPS URL.

### GitHub Pages
1. Open **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select Branch **`main`** and Folder **`/ (root)`**, then save.

---

## Offline Usage Instructions

This deck is engineered to stay reliable even if classroom Wi-Fi drops:

- **Zero runtime CDN JavaScript dependencies:** All 3D wireframe projection math, interactive demos, copy buttons, timers, and slide data are self-contained locally in `data.js` and `app.js`.
- **Font fallbacks:** Google Fonts (`Syne`, `Space Grotesk`, `JetBrains Mono`) enhance typography when online and fall back cleanly to local system sans/monospace fonts when offline.
- **Clipboard fallback:** Copy buttons use the Async Clipboard API over HTTPS/localhost and automatically fall back to a hidden textarea `execCommand('copy')` when opened offline via `file://`.
- **Canvas fallback:** If Canvas 2D is unavailable or animations are paused/disabled, the subtle architectural CSS dot-grid background keeps every slide crisp and legible.

---

## Troubleshooting

- **Slide appears stuck on an old slide after refresh:** The deck intentionally remembers your last slide via `localStorage` and `#slide-XX`. Press `Home` or click **Back to Slide 01** to jump to Slide 01.
- **Animations feel choppy on an older classroom projector PC:** Press `P` to pause background 3D motion or `M` to enable **Reduced Motion** mode.
- **PDF export looks white or missing backgrounds:** In the browser Print dialog, enable **Background graphics** and choose **Landscape** orientation.
- **Challenge checklist still shows old checkmarks:** Click **Reset Tasks** on Slide 21 to clear persisted `localStorage` checklist items.
