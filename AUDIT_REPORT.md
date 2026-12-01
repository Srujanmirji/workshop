# WHAT THE CODE?! 2K26 — Final Presentation Audit & QA Report

**Repository:** `https://github.com/Srujanmirji/workshop`  
**Audit Date:** 1 December 2026  
**Scope:** Full architectural review, educational curriculum audit, interactive demonstrations, projector/responsive QA, accessibility, performance hardening, and documentation.

---

## 1. Existing Features Verified

Prior to enhancement, the existing repository (`main` at commit `69a101c`) was inspected (`index.html`, `README.md`, and Git history):

- **Preserved Visual Identity:** Swiss architectural dark-carbon canvas (`#09090B`), matte elevated surfaces (`#111116`), hairline framing, International Vermilion (`#FF4400`) accent, Steel (`#60A5FA`), Emerald (`#22D37A`), and editorial typography (`Syne`, `Space Grotesk`, `JetBrains Mono`) with zero emojis or generic AI-slop cards.
- **3D Wireframe Motion Graphics:** Native zero-dependency Canvas 2D 3D perspective-projection engine rendering rotating geodesic icosahedron, cube, octahedron, torus, and undulating wireframe grid meshes per slide, plus Slide 01 3D rotating gimbal, Slide 04 3D tensor gyroscope, Slide 08 3D PRD morph slabs, and Slide 15 3D orbital MCP hub.
- **Existing Interactive Demos:** Token stream, Bad-vs-Good prompt transformer, PRD acronym morph, Stitch canvas toggle, Client-Server architecture toggle, 9 Markdown file switcher, MCP pulse, build lifecycle animation, deploy pipeline simulator, and challenge checklist.

---

## 2. Issues Discovered During Audit & Browser QA

### Structural & Functional Gaps (Pre-Enhancement Audit)
1. **Monolithic Single File (`index.html`, ~153 KB):** Inline CSS, data, and JS made content edits and maintenance risky prior to a live event, and `README.md` contained only `# workshop`.
2. **Missing Controls:** No direct slide-number jump input, no slide persistence across refresh, no animation Pause/Resume (`P`), no manual Reduced-Motion toggle (`M`), no keyboard guard when inputs are focused, no Next-Slide preview in presenter notes, and no individual Reset controls on demos.
3. **Educational & Workshop Feature Gaps:**
   - Missing explicit `SIMULATED` badges on simulated demos.
   - Missing dedicated **Live Poll Project Selector** (8 poll-selectable projects with problem, MVP, stack, prompt, workflow, testing checklist).
   - Missing dedicated **Copyable Workshop Prompt Vault** (10 copyable stage prompts + official documentation links).
   - Missing interactive **MVP Prioritization board**, **PRD sample preview**, **clickable User Flow inspection**, **3-stage Stitch progression**, and **interactive Debugging Simulator** (Console / Network / Edge Case).
   - Missing explicit coverage of SDLC, model selection guidance, AuthN vs AuthZ, SQL vs NoSQL, destructive terminal command hygiene, submission requirements, evaluation rubric, and a Challenge Completion modal.
4. **Performance & Reliability Risks:** Uncapped `setInterval` steppers running on inactive slides, `devicePixelRatio` capped at `2` instead of `1.5`, no visibility-change pause (`document.hidden`), no timeout cancellation on rapid demo replay, and a simple `setInterval` countdown timer vulnerable to drift.
5. **Accessibility Gaps:** Clickable `<div>` cards lacked native `<button>` semantics and keyboard focus rings (`:focus-visible`).

### Browser QA Bugs Caught & Fixed During Testing
1. **Critical — `.tilt-3d` Hit-Testing Occlusion (Slides 07 & 17):** Applying `transform-style: preserve-3d` + `mousemove` rotation on `.stage-frame` containers holding clickable buttons caused Chromium hit-test shifting/occlusion on Slide 07's `Reset` button and Slide 17's `Network 404` / `Diagnose & Apply Fix` buttons.
2. **Slide 19 Prompt Box Clipping (`1024x768`, `1280x720`, `1366x768`):** An inline `max-height: 82px; overflow-y: auto;` cap truncated the lower lines of the PhotoBooth sample prompt even though vertical room was available.
3. **Mobile Bottom HUD Overflow (`375x667`):** Nine bottom control buttons spanned `403.5px` inside a `375px` viewport, pushing Fullscreen and Next Slide buttons offscreen.

---

## 3. Changes Implemented

- **Modular Offline-Safe Architecture:** Split cleanly into `index.html`, `styles.css`, `data.js`, and `app.js` using classic `<script defer>` tags (works offline via `file://` as well as Vercel/GitHub Pages).
- **Expanded 22-Slide Curriculum:**
  - Added SDLC strip (Slide 03), model selection matrix (Slide 04), interactive **MVP Prioritization Board** (Slide 07), **Simulated PRD.md preview toggle** (Slide 08), **clickable 5-step User Journey inspector** (Slide 09), **3-stage Google Stitch switcher** (Slide 11), architecture glossary for APIs/JSON/SQL-NoSQL/AuthN-AuthZ/Hosting (Slide 12), multi-line copyable **9 Markdown Files explorer** (Slide 14), **interactive DevTools Debugging Simulator** + destructive-command warning (Slide 17).
  - Added **Slide 19 — Poll-Selectable Live Project Hub** covering 8 achievable 1–2 hour builds (`PhotoBooth`, `Expense Tracker`, `Interactive Game`, `Music Beat Maker`, `Creative Design Tool`, `Interactive 3D Website`, `Utility Application`, `AI-Powered Application`) with copyable build prompts.
  - Added **Slide 20 — Copyable Workshop Prompt Vault & Official Docs** (10 ready-to-copy prompts with clipboard fallback + 8 verified official documentation links).
  - Upgraded **Slide 21 — Hands-On Build Challenge** with drift-free `Date.now()` 30-minute timer (`Start`/`Pause`/`Resume`/`Reset`, single-interval guard), `localStorage`-persisted 0/9 checklist, Submission Requirements, Evaluation Criteria, and a **9/9 Completion Screen modal**.
- **Presenter & Accessibility Upgrades:** Direct slide jump (`#` / `#hudJumpInput`), slide persistence (`localStorage` + `#slide-XX`), Pause/Resume (`P`), Reduced-Motion (`M`), Next-Up preview in Script drawer (`N`), Reset button on interactive demos, `SIMULATED` badges, native `<button>` semantics, `aria-pressed`/`aria-checked`, and crisp `:focus-visible` outlines.
- **Performance & Regression Fixes:** Capped canvas DPR to `1.5`, paused RAF & slide steppers when hidden/paused/inactive, added `try/catch` canvas fallback, removed `.tilt-3d` from button-hosting containers, removed Slide 19's `82px` prompt box cap, and compacted the mobile (`<= 600px`) bottom HUD to `[ ◀ | Script | Index | ▶ ]`.

---

## 4. Files Modified / Created

| File | Action | Purpose |
| :--- | :--- | :--- |
| `index.html` | Refactored | Semantic 22-slide markup, modals, HUD, accessible controls |
| `styles.css` | Created | Preserved Swiss architectural design system, responsive breakpoints, focus & print rules |
| `data.js` | Created | Structured datasets for 9 Markdown files, 8 poll projects, 10 prompts, 8 official docs |
| `app.js` | Created | Optimized 3D wireframe engine, deck controller, clipboard helper, drift-free timer, demos |
| `README.md` | Updated | Full project guide, setup, controls, deployment, offline usage, troubleshooting |
| `AUDIT_REPORT.md` | Created | This engineering audit and QA report |

---

## 5. Tests Performed & Results

All verification was executed in a live headless Chromium browser via Playwright against `http://localhost:8767/index.html` (HTTP 200 for all assets, **0 console errors**, **0 uncaught exceptions**):

| Test Category | Viewports / Scope | Result |
| :--- | :--- | :--- |
| Asset loading & Console errors | `index.html`, `styles.css`, `data.js`, `app.js` | **PASS** (HTTP 200, 0 console errors) |
| Desktop & Projector Fit | `1920x1080`, `1366x768`, `1280x720`, `1024x768` (all 22 slides) | **PASS** (0 clipping, 0 HUD overlap) |
| Mobile Responsiveness | `375x667` (Slides 1, 19, 20, 21 + bottom HUD) | **PASS** (0 horizontal overflow; bottom HUD width `351px <= 375px`) |
| Direct Slide Jump & Persistence | `#hudJumpInput` (`19` + Enter) + hard page reload | **PASS** (jumped & restored `#slide-19`) |
| Pause (`P`), Reduced-Motion (`M`), Script (`N`), Index (`G`/`Esc`) | 1280x720 | **PASS** (all states & modals verified) |
| Slide 07 MVP Prioritization + Reset | Toggle P2 item → scope creep warning → Reset | **PASS** (re-verified post-fix) |
| Slide 08 3D PRD Morph + PRD.md Preview | 1.5s unfold + sample toggle | **PASS** (0 clipping, text toggled cleanly) |
| Slide 09 User Flow & Slide 11 Stitch 3-Stage | Step clicks + Stage 1/2/3 + Reset | **PASS** |
| Slide 14 Markdown Explorer + Copy | Select `AGENTS.md` + `Copy Example` | **PASS** (`✓ Copied` feedback verified) |
| Slide 17 Debugging Simulator | Normal click `Network 404` → `Diagnose & Apply Fix` → `Reset` | **PASS** (re-verified post-fix, 0 occlusion) |
| Slide 19 Live Project Selector + Copy | Switch projects + full prompt visibility + `Copy Build Prompt` | **PASS** (0 truncation at `1024x768` & `1280x720`) |
| Slide 20 Prompt Vault + Official Docs | Switch `08 Debugging` + `Copy Prompt` + 8 `https://` links | **PASS** (`✓ Copied` + all 8 links verified) |
| Slide 21 Challenge Timer + Persistent 0/9 Checklist + Modal | Start/Pause/Reset timer + 9/9 modal + reload persistence + Reset | **PASS** (drift-free countdown, persisted across reload, clean reset) |

---

## 6. Remaining Limitations & Notes

- **External Google Fonts When Completely Offline:** When opened with zero internet access, the browser falls back gracefully from `Syne` / `Space Grotesk` / `JetBrains Mono` to local system sans/monospace fonts (`Avenir Next`, `Helvetica Neue`, `Menlo`). Spacing and layout remain intact.
- **Fullscreen API in Automated Headless Browsers:** `requestFullscreen()` requires a real user gesture in a desktop browser window; the `F` key and `⛶` button call the standard Fullscreen API with safe `.catch(() => {})` handling and should be tested once directly on the classroom projector browser before doors open.
- **Mobile Vertical Scrolling:** By design on screens `<= 900px`, slides switch from strict `100dvh` locking to `min-height: 100dvh` vertical flow so stacked multi-card slides remain readable without clipping; the fixed bottom pill stays centered and compact.
- **Git Push Held Pending Approval:** Per instructions, all changes remain local and uncommitted/unpushed on `main` until you review and approve pushing.
