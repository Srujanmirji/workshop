/* ============================================================================
   WHAT THE CODE?! 2K26 — Structured Workshop Data Module
   Plain global script (non-module) so the deck runs 100% offline via file://
   as well as on Vercel, GitHub Pages, or localhost without CORS restrictions.
   ============================================================================ */

window.WORKSHOP_DATA = {
  /* --------------------------------------------------------------------------
     9 Essential Context Engineering Markdown Files (Slide 14)
     -------------------------------------------------------------------------- */
  markdownFiles: [
    {
      name: 'README.md',
      role: 'Project overview & local setup',
      snippet: `# Campus ExpenseFlow\nTrack daily student spending in 10 seconds with offline LocalStorage.\n## Quick Start\nnpm install && npm run dev`
    },
    {
      name: 'PRD.md',
      role: 'Product requirements & MVP scope',
      snippet: `## Problem: Students lose track of small UPI expenses.\n## P0 MVP: 1. Add income/expense  2. Category filter  3. Monthly bar summary\n## Out of Scope (v1): Bank sync, login`
    },
    {
      name: 'ARCHITECTURE.md',
      role: 'System topology & data flow',
      snippet: `UI Layer (React Components) -> State Hook (useExpenses)\n-> Validation Guard -> LocalStorage Persistence\nFolder Map: src/components, src/hooks, src/utils`
    },
    {
      name: 'DESIGN_SYSTEM.md',
      role: 'Typography, palette & spacing rules',
      snippet: `Background: #09090B | Surface: #111115 | Primary Accent: #FF4400\nFonts: Syne (Display), Space Grotesk (UI), JetBrains Mono (Data)\nRadius: 10px | Spacing Scale: 8px base grid`
    },
    {
      name: 'TECH_STACK.md',
      role: 'Approved frameworks & packages',
      snippet: `Runtime: Browser-only (Vite + React 19 + Tailwind CSS)\nStorage: window.localStorage (v1)\nIcons: Lucide SVG | Hosting: Vercel static build`
    },
    {
      name: 'TASKS.md',
      role: 'Phase-by-phase build checklist',
      snippet: `- [x] Phase 1: Init Vite + Tailwind + layout shell\n- [x] Phase 2: Build validated Add Transaction form\n- [ ] Phase 3: Category filter + monthly chart\n- [ ] Phase 4: Mobile QA + Vercel deploy`
    },
    {
      name: 'AGENTS.md',
      role: 'Operating guardrails for AI agents',
      snippet: `1. Read PRD.md and DESIGN_SYSTEM.md before editing.\n2. Modify only files needed for the active task.\n3. Never hardcode API keys or run destructive shell commands.`
    },
    {
      name: 'TESTING.md',
      role: 'Functional, responsive & edge QA',
      snippet: `Verify before shipping:\n- Reject empty title or amount <= 0\n- Data persists after hard browser refresh\n- Zero horizontal scroll at 375px mobile width`
    },
    {
      name: 'DEPLOYMENT.md',
      role: 'GitHub push & Vercel launch steps',
      snippet: `1. Ensure .env is listed in .gitignore\n2. git add . && git commit -m "feat: mvp" && git push\n3. Import GitHub repo in Vercel -> verify live HTTPS URL`
    }
  ],

  /* --------------------------------------------------------------------------
     8 Poll-Selectable Live Workshop Projects (Slide 19)
     -------------------------------------------------------------------------- */
  liveProjects: [
    {
      id: 'photobooth',
      label: 'PhotoBooth',
      problem: 'College event attendees want instant branded photo strips with fun filters without installing bulky apps.',
      mvp: [
        'Live webcam preview with 3-second countdown shutter',
        '3 instant CSS/Canvas filters (B&W, Film Warm, High Contrast)',
        'Auto-composed 3-frame vertical strip with event watermark',
        'One-click PNG download to device'
      ],
      stack: 'Vite + React + HTML5 MediaDevices API + Canvas 2D + Tailwind CSS',
      workflow: '1. PRD & Strip Layout -> 2. Stitch UI -> 3. Webcam Hook -> 4. Canvas Composer & Export -> 5. Permission Error Fallback',
      testing: [
        'Graceful message when camera permission is denied',
        'Captured strip exports crisp PNG without stretched aspect ratio',
        'Works cleanly on both laptop webcam and mobile viewport'
      ],
      prompt: 'Build a browser-only Event PhotoBooth web app using React, Tailwind CSS, and Canvas 2D. Include webcam preview, a 3-second countdown timer, 3 visual filters (Original, Noir, Film), a 3-shot vertical photo strip with a "WHAT THE CODE?! 2K26" footer, and one-click PNG download. Handle denied camera permissions gracefully with a clear fallback state.'
    },
    {
      id: 'expense',
      label: 'Expense Tracker',
      problem: 'Students make dozens of small daily UPI payments and lose track of where their monthly allowance goes.',
      mvp: [
        'Quick add form for Income & Expense with category tags',
        'Live balance, total income, and total expense KPI cards',
        'Category filter bar and simple visual spending breakdown',
        'Automatic persistence in browser LocalStorage'
      ],
      stack: 'Vite + React + Tailwind CSS + LocalStorage (Zero Backend)',
      workflow: '1. PRD & Data Model -> 2. Stitch Dashboard -> 3. Form Validation -> 4. Filter & Chart State -> 5. Reload Persistence QA',
      testing: [
        'Rejects empty descriptions, zero, or negative amounts',
        'Deleting an entry recalculates totals and bars immediately',
        'All entries survive a full browser refresh'
      ],
      prompt: 'Build a responsive Student Expense Tracker using React and Tailwind CSS. Include income and expense logging, categories (Food, Travel, Study, Fun), category filters, a monthly category bar chart, delete support, input validation (reject empty or <= 0 amounts), and persistent LocalStorage. Use a clean dark architectural design system with accessible contrast.'
    },
    {
      id: 'game',
      label: 'Interactive Game',
      problem: 'Beginners think games require heavy engines, missing how fast playable arcade loops can ship on the web.',
      mvp: [
        '60fps Canvas arcade loop (e.g., Neon Dodge / Reflex Grid)',
        'Keyboard (WASD/Arrows) and touch/click controls',
        'Progressive difficulty curve + live score counter',
        'High score saved in LocalStorage with instant restart'
      ],
      stack: 'Vite + React + HTML5 Canvas 2D + requestAnimationFrame',
      workflow: '1. Core Mechanic Spec -> 2. HUD Layout -> 3. Game Loop & Collision -> 4. Score & Restart State -> 5. Frame-Rate Check',
      testing: [
        'Collision detection feels fair with no phantom hits',
        'Restart resets speed, obstacles, and score cleanly with zero duplicate loops',
        'Playable with keyboard only and on touch screens'
      ],
      prompt: 'Build a fast, playable browser arcade reflex game ("Signal Dodge") using React and HTML5 Canvas 2D. Include smooth keyboard and touch controls, escalating difficulty, crisp geometric visuals, pause/restart controls, game-over summary, and persistent LocalStorage high score. Ensure requestAnimationFrame cleans up properly on restart.'
    },
    {
      id: 'beatmaker',
      label: 'Music Beat Maker',
      problem: 'Making quick rhythmic loops usually requires expensive DAW software and complex audio plugins.',
      mvp: [
        '4-track × 8-step interactive drum grid (Kick, Snare, Hi-Hat, Synth)',
        'Synthesized sounds via Web Audio API (zero audio files needed)',
        'Play / Stop toggle + adjustable BPM slider (80–160 BPM)',
        '2 preset beat patterns + Clear Grid button'
      ],
      stack: 'Vite + React + Web Audio API + Tailwind CSS',
      workflow: '1. Sequencer Grid PRD -> 2. Tactile Pad UI -> 3. Web Audio Synth -> 4. Step Clock Sync -> 5. AudioContext Unlock QA',
      testing: [
        'Audio starts cleanly on first user click (browser autoplay policy)',
        'Stopping clears active timer cleanly with no ghost beats',
        'Active step column highlights accurately in sync with sound'
      ],
      prompt: 'Build a browser-based 4-track 8-step Drum Beat Maker using React, Tailwind CSS, and the Web Audio API (synthesize Kick, Snare, Hi-Hat, and Bass notes with oscillators/noise so zero external audio files are required). Include Play/Stop, BPM slider (80-160), highlighted playhead column, 2 starter presets, and a Clear button.'
    },
    {
      id: 'design-tool',
      label: 'Creative Design Tool',
      problem: 'Student clubs spend hours manually formatting event posters, social cards, and speaker badges.',
      mvp: [
        'Live event badge / poster canvas with real-time text editing',
        '3 curated color themes and layout presets',
        'Upload optional speaker photo or pick geometric accent',
        'Export crisp 1080×1080 PNG card in one click'
      ],
      stack: 'Vite + React + HTML5 Canvas 2D / SVG Export + Tailwind CSS',
      workflow: '1. Template Specs -> 2. Split Editor UI -> 3. Live Preview Binding -> 4. High-Res PNG Export -> 5. Text Overflow QA',
      testing: [
        'Long event titles wrap or truncate cleanly without clipping',
        'Downloaded PNG matches the on-screen preview accurately',
        'Theme switcher updates both preview and exported image'
      ],
      prompt: 'Build a Club Event Poster & Badge Generator using React, Tailwind CSS, and HTML5 Canvas. Provide a split layout with controls on the left (Event Title, Date, Speaker Name, 3 curated themes) and a live 1:1 preview on the right, plus a one-click high-resolution PNG export button.'
    },
    {
      id: 'interactive-3d',
      label: 'Interactive 3D Website',
      problem: 'Standard static portfolios blend together; interactive 3D showcases capture instant recruiter attention.',
      mvp: [
        'Interactive rotating 3D product/campus showcase scene',
        'Click/drag orbit rotation + camera preset buttons',
        '3 clickable hotspot callouts revealing feature details',
        'Reduced-motion toggle & crisp responsive fallback'
      ],
      stack: 'Vite + React + Canvas 3D / Three.js + Tailwind CSS',
      workflow: '1. Scene & Hotspot Spec -> 2. Overlay HUD -> 3. 3D Mesh + Camera Controls -> 4. Hotspot Info Panel -> 5. Low-End Laptop FPS QA',
      testing: [
        'Runs smoothly without lagging ordinary classroom laptops (capped DPR)',
        'Hotspot buttons work via both mouse click and keyboard Tab/Enter',
        'Displays clean static fallback if WebGL/Canvas is unavailable'
      ],
      prompt: 'Build an interactive 3D Product Showcase webpage using React and Canvas 3D (or lightweight Three.js). Include drag-to-rotate controls, 3 camera angle presets, 3 interactive hotspot callouts explaining features, capped devicePixelRatio for smooth performance, and a reduced-motion toggle.'
    },
    {
      id: 'utility',
      label: 'Utility Application',
      problem: 'Students juggle timers, lecture tasks, and study sprints across disconnected tabs and sticky notes.',
      mvp: [
        'Pomodoro Focus Timer (25m / 5m) with Start, Pause, Reset',
        'Prioritized study task list (Add, Complete, Delete)',
        'Daily completed session counter',
        'Persistent LocalStorage state across browser reloads'
      ],
      stack: 'Vite + React + Tailwind CSS + LocalStorage',
      workflow: '1. Focus Workflow PRD -> 2. Minimal Distraction-Free UI -> 3. Accurate Drift-Free Timer -> 4. Task State -> 5. Edge-Case QA',
      testing: [
        'Clicking Start twice never spawns duplicate countdown timers',
        'Empty tasks are blocked from submission',
        'Tasks and completed session counts persist after refresh'
      ],
      prompt: 'Build a distraction-free Student Focus Dashboard using React and Tailwind CSS. Combine a drift-free Pomodoro timer (25m Focus / 5m Break with Start, Pause, Reset), a clean prioritized task checklist with add/toggle/delete, a completed-sessions counter, and automatic LocalStorage persistence.'
    },
    {
      id: 'ai-app',
      label: 'AI-Powered Application',
      problem: 'Students paste messy lecture notes or resumes and need instant structured flashcards or feedback.',
      mvp: [
        'Text input panel for study notes with sample preset button',
        'Structured output cards (Key Concepts, Flashcards, Quiz Qs)',
        'Safe mock/offline demo mode + optional BYO API hook via .env',
        'Copy or export generated study sheet cleanly'
      ],
      stack: 'Vite + React + Tailwind CSS + .env Serverless / Local Mock Fallback',
      workflow: '1. Input/Output Schema PRD -> 2. Split Workspace UI -> 3. Loading/Error States -> 4. Safe Env Config -> 5. Empty Input QA',
      testing: [
        'Never exposes or hardcodes any API key in frontend source',
        'Handles empty input, loading spinner, and API failure cleanly',
        'Includes an offline demo mode so it always works during live demos'
      ],
      prompt: 'Build a Study Note-to-Flashcard Generator using React and Tailwind CSS. Accept pasted lecture notes (plus a "Load Sample Notes" button), include a built-in deterministic offline analyzer mode for demos AND a clean service abstraction for optional server-side AI API integration via environment variables (never hardcode API keys). Display interactive flip flashcards with loading and error states.'
    }
  ],

  /* --------------------------------------------------------------------------
     10 Copyable Practical Workshop Prompts (Slide 20)
     -------------------------------------------------------------------------- */
  prompts: [
    {
      id: 'ideation',
      label: '01 Ideation',
      title: 'Problem Identification & Idea Filter',
      text: `Act as a product mentor for college students with zero coding experience. Suggest 5 practical web app ideas that solve real weekly campus problems. For each idea, list: (1) Target user, (2) Current frustration, (3) 2-feature MVP buildable in 60 minutes without a backend, and (4) Why it is useful on day one.`
    },
    {
      id: 'prd',
      label: '02 PRD',
      title: 'Mini PRD Generator',
      text: `Create a concise PRD.md for [PROJECT NAME]. Include: Problem Statement, Target Persona, 3 Must-Have P0 MVP Features, Explicit Out-of-Scope items for v1, 3 User Stories ("As a... I want... so that..."), Non-Functional Requirements (mobile responsive, <2s load, accessible contrast), and testable Acceptance Criteria for each feature.`
    },
    {
      id: 'stitch',
      label: '03 Stitch UI',
      title: 'Google Stitch UI/UX Prompt',
      text: `Design a responsive desktop and mobile dashboard for [PROJECT NAME]. Aesthetic: high-contrast dark matte carbon (#09090B), crisp 1px subtle borders, single vermilion accent (#FF4400), clear typographic hierarchy, generous whitespace, and zero clutter. Include a top header, 2 summary metric cards, a primary creation form, and a filterable list with empty states.`
    },
    {
      id: 'architecture',
      label: '04 Architecture',
      title: 'System Architecture Planner',
      text: `Act as a senior frontend architect. Based on PRD.md, design the simplest reliable ARCHITECTURE.md for [PROJECT NAME]. Decide whether Browser-Only (React + LocalStorage) is sufficient for v1 or if a backend API is required. Provide a clean folder structure, component boundaries, state flow, and data schema in JSON.`
    },
    {
      id: 'markdown',
      label: '05 Context Docs',
      title: 'Generate the 9 Project Markdown Files',
      text: `Based on our approved scope for [PROJECT NAME], draft concise, practical starter files for: README.md, PRD.md, ARCHITECTURE.md, DESIGN_SYSTEM.md, TECH_STACK.md, TASKS.md, AGENTS.md, TESTING.md, and DEPLOYMENT.md. Keep each file short, concrete, and formatted with clear Markdown checklists so AI coding agents stay focused.`
    },
    {
      id: 'antigravity',
      label: '06 Antigravity',
      title: 'Antigravity + Stitch MCP Implementation',
      text: `Read PRD.md, DESIGN_SYSTEM.md, ARCHITECTURE.md, and AGENTS.md first, and inspect our connected Google Stitch screen via Stitch MCP. Before writing code, output a step-by-step implementation plan mapped to TASKS.md. Once approved, implement Phase 1 cleanly with reusable components, input validation, and LocalStorage persistence.`
    },
    {
      id: 'review',
      label: '07 Code Review',
      title: 'Surgical AI Code Review',
      text: `Review the current codebase against PRD.md and TESTING.md. Identify: (1) Bugs or broken edge cases, (2) Accessibility issues (contrast, keyboard navigation, ARIA labels), (3) Mobile overflow at 375px, and (4) Unnecessary complexity. List concrete findings by file and line before proposing minimal fixes.`
    },
    {
      id: 'debug',
      label: '08 Debugging',
      title: 'Root-Cause Debugging Prompt',
      text: `I encountered this exact error in Browser DevTools: [PASTE EXACT CONSOLE OR NETWORK ERROR]. Steps to reproduce: [1, 2, 3]. Expected behavior: [EXPECTED]. Actual behavior: [ACTUAL]. Diagnose the root cause first, explain it in plain beginner-friendly language, then apply the smallest safe fix without breaking surrounding features.`
    },
    {
      id: 'security',
      label: '09 Security',
      title: 'Pre-Launch Security Audit',
      text: `Audit this repository for beginner security risks before pushing to GitHub: check for hardcoded API keys or tokens, verify .env is in .gitignore, inspect user input handling for XSS/unsafe innerHTML, verify form validation, and flag any risky dependencies or commands. Output a short pass/fail checklist.`
    },
    {
      id: 'deploy',
      label: '10 Deploy',
      title: 'GitHub & Vercel Deployment Prep',
      text: `Prepare this project for production deployment on Vercel via GitHub. Verify the production build command succeeds cleanly, confirm .gitignore excludes node_modules and .env, list any required Vercel environment variables (names only, never values), and provide exact git commands to push and verify the live HTTPS URL.`
    }
  ],

  /* --------------------------------------------------------------------------
     Official Documentation & Tool Links (Slide 20)
     -------------------------------------------------------------------------- */
  officialLinks: [
    { name: 'Google Stitch', url: 'https://stitch.withgoogle.com/' },
    { name: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/' },
    { name: 'React Docs', url: 'https://react.dev/' },
    { name: 'Vite Docs', url: 'https://vite.dev/' },
    { name: 'Tailwind CSS', url: 'https://tailwindcss.com/docs' },
    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org/' },
    { name: 'GitHub Docs', url: 'https://docs.github.com/' },
    { name: 'Vercel Docs', url: 'https://vercel.com/docs' }
  ]
};
