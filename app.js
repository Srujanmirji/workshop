/* ============================================================================
   WHAT THE CODE?! 2K26 — Presentation Controller & 3D Wireframe Engine
   Zero external dependencies. Runs cleanly on file://, localhost, Vercel, and
   GitHub Pages with strict memory/timer hygiene and full keyboard support.
   ============================================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. 3D ARCHITECTURAL WIREFRAME ENGINE (Canvas 2D perspective projection)
        - Capped DPR (<= 1.5) for smooth performance on student laptops
        - Pauses automatically on tab hide, user pause, or reduced-motion
        - Safe try/catch fallback if canvas is unsupported
     -------------------------------------------------------------------------- */
  class Architectural3DEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = null;
      this.rafId = null;
      this.paused = false;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.mouseX = 0;
      this.mouseY = 0;
      this.targetMouseX = 0;
      this.targetMouseY = 0;
      this.rotX = 0.4;
      this.rotY = 0.25;
      this.shapeName = 'icosahedron';
      this.toneColor = 'rgba(255, 68, 0, ';

      if (!canvas) return;
      try {
        this.ctx = canvas.getContext('2d');
      } catch (_) {
        this.ctx = null;
      }
      if (!this.ctx) {
        canvas.style.display = 'none';
        return;
      }

      this.mesh = this.buildMesh('icosahedron');
      this.resize();

      this._onResize = () => {
        this.resize();
        this.drawFrame();
      };
      this._onMouseMove = (e) => {
        if (this.paused || this.reducedMotion) return;
        this.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        this.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      this._onVisChange = () => {
        if (document.hidden) this.stopLoop();
        else this.syncLoop();
      };

      window.addEventListener('resize', this._onResize, { passive: true });
      window.addEventListener('mousemove', this._onMouseMove, { passive: true });
      document.addEventListener('visibilitychange', this._onVisChange);

      this.drawFrame();
      this.syncLoop();
    }

    resize() {
      if (!this.ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.canvas.width = Math.floor(this.w * dpr);
      this.canvas.height = Math.floor(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    setScene(shape, tone) {
      if (!this.ctx) return;
      if (shape && shape !== this.shapeName) {
        this.shapeName = shape;
        this.mesh = this.buildMesh(shape);
      }
      const tones = {
        signal: 'rgba(255, 68, 0, ',
        steel: 'rgba(96, 165, 250, ',
        emerald: 'rgba(34, 211, 122, '
      };
      this.toneColor = tones[tone] || tones.signal;
      if (this.paused || this.reducedMotion) this.drawFrame();
    }

    setPaused(paused) {
      this.paused = paused;
      this.syncLoop();
    }

    setReducedMotion(reduced) {
      this.reducedMotion = reduced;
      this.syncLoop();
      this.drawFrame();
    }

    syncLoop() {
      if (!this.ctx) return;
      if (this.paused || this.reducedMotion || document.hidden) {
        this.stopLoop();
      } else if (!this.rafId) {
        const tick = () => {
          this.rafId = null;
          if (this.paused || this.reducedMotion || document.hidden) return;
          this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
          this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;
          this.rotY += 0.0026;
          this.rotX += 0.0012;
          this.drawFrame();
          this.rafId = requestAnimationFrame(tick);
        };
        this.rafId = requestAnimationFrame(tick);
      }
    }

    stopLoop() {
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    buildMesh(type) {
      const verts = [];
      const edges = [];

      if (type === 'cube') {
        for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) verts.push([x, y, z]);
        for (let i = 0; i < 8; i++) {
          for (let j = i + 1; j < 8; j++) {
            const dist = Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]);
            if (Math.abs(dist - 2) < 0.05) edges.push([i, j]);
          }
        }
        const s = 0.52;
        for (const x of [-s, s]) for (const y of [-s, s]) for (const z of [-s, s]) verts.push([x, y, z]);
        for (let i = 8; i < 16; i++) {
          edges.push([i - 8, i]);
          for (let j = i + 1; j < 16; j++) {
            const dist = Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]);
            if (Math.abs(dist - 2 * s) < 0.05) edges.push([i, j]);
          }
        }
      } else if (type === 'octahedron') {
        verts.push([1.35, 0, 0], [-1.35, 0, 0], [0, 1.35, 0], [0, -1.35, 0], [0, 0, 1.35], [0, 0, -1.35]);
        [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]].forEach((p) => edges.push(p));
      } else if (type === 'torus') {
        const R = 1.15, r = 0.36, segU = 16, segV = 7;
        for (let i = 0; i < segU; i++) {
          const u = (i / segU) * Math.PI * 2;
          for (let j = 0; j < segV; j++) {
            const v = (j / segV) * Math.PI * 2;
            verts.push([(R + r * Math.cos(v)) * Math.cos(u), (R + r * Math.cos(v)) * Math.sin(u), r * Math.sin(v)]);
            const cur = i * segV + j;
            edges.push([cur, ((i + 1) % segU) * segV + j], [cur, i * segV + ((j + 1) % segV)]);
          }
        }
      } else if (type === 'grid') {
        const n = 5;
        for (let x = -n; x <= n; x++) {
          for (let z = -n; z <= n; z++) {
            verts.push([x * 0.38, Math.sin(x * 0.65) * Math.cos(z * 0.65) * 0.3, z * 0.38]);
          }
        }
        const stride = n * 2 + 1;
        for (let ix = 0; ix < stride; ix++) {
          for (let iz = 0; iz < stride; iz++) {
            const idx = ix * stride + iz;
            if (ix + 1 < stride) edges.push([idx, (ix + 1) * stride + iz]);
            if (iz + 1 < stride) edges.push([idx, idx + 1]);
          }
        }
      } else {
        const phi = (1 + Math.sqrt(5)) / 2;
        const raw = [
          [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
          [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
          [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
        ];
        raw.forEach(([x, y, z]) => {
          const len = Math.hypot(x, y, z);
          verts.push([(x / len) * 1.42, (y / len) * 1.42, (z / len) * 1.42]);
        });
        for (let i = 0; i < verts.length; i++) {
          for (let j = i + 1; j < verts.length; j++) {
            const d = Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]);
            if (d < 1.6) edges.push([i, j]);
          }
        }
      }
      return { verts, edges };
    }

    project([x, y, z], rx, ry) {
      const cy = Math.cos(ry), sy = Math.sin(ry);
      const cx = Math.cos(rx), sx = Math.sin(rx);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cx - z1 * sx;
      const z2 = y * sx + z1 * cx;
      const fov = Math.min(this.w, this.h) * 0.6;
      const scale = fov / (4.6 - z2);
      return [this.w * 0.78 - this.mouseX * 16 + x1 * scale, this.h * 0.34 - this.mouseY * 12 + y2 * scale, z2];
    }

    drawFrame() {
      if (!this.ctx || !this.mesh) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      const rx = this.rotX + this.mouseY * 0.2;
      const ry = this.rotY + this.mouseX * 0.25;
      const projected = this.mesh.verts.map((v) => this.project(v, rx, ry));

      ctx.lineWidth = 0.85;
      for (const [a, b] of this.mesh.edges) {
        const pa = projected[a];
        const pb = projected[b];
        const depth = (pa[2] + pb[2]) * 0.5;
        const alpha = Math.max(0.035, Math.min(0.21, (depth + 1.8) * 0.072));
        ctx.strokeStyle = this.toneColor + alpha.toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(pa[0], pa[1]);
        ctx.lineTo(pb[0], pb[1]);
        ctx.stroke();
      }

      for (const p of projected) {
        const alpha = Math.max(0.05, Math.min(0.28, (p[2] + 1.8) * 0.095));
        ctx.fillStyle = `rgba(242, 242, 238, ${alpha.toFixed(3)})`;
        ctx.fillRect(p[0] - 1.1, p[1] - 1.1, 2.2, 2.2);
      }
    }
  }

  /* --------------------------------------------------------------------------
     2. SAFE CLIPBOARD HELPER (Works on HTTPS, localhost, AND offline file://)
     -------------------------------------------------------------------------- */
  async function copyToClipboard(text, btn, defaultLabel) {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }

    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {
        copied = false;
      }
    }

    if (btn) {
      const prev = defaultLabel || btn.dataset.label || btn.textContent;
      btn.dataset.label = prev;
      btn.textContent = copied ? '✓ Copied' : 'Copy Failed';
      btn.classList.toggle('copied', copied);
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove('copied');
      }, 1700);
    }
    return copied;
  }

  /* --------------------------------------------------------------------------
     3. MAIN PRESENTATION CONTROLLER
     -------------------------------------------------------------------------- */
  class SlidePresentation {
    constructor() {
      document.documentElement.classList.remove('no-js');

      this.slides = Array.from(document.querySelectorAll('.slide'));
      this.total = this.slides.length;
      this.current = 0;
      this.animationsPaused = false;
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.demoTimers = new Map();

      // DOM Chrome
      this.engine3d = new Architectural3DEngine(document.getElementById('canvas3d'));
      this.progressBar = document.getElementById('progressBar');
      this.navDots = document.getElementById('navDots');
      this.hudSession = document.getElementById('hudSession');
      this.hudSpeaker = document.getElementById('hudSpeaker');
      this.hudJumpInput = document.getElementById('hudJumpInput');
      this.hudTotal = document.getElementById('hudTotal');
      this.notesDrawer = document.getElementById('notesDrawer');
      this.notesTitle = document.getElementById('notesTitle');
      this.notesBody = document.getElementById('notesBody');
      this.notesNext = document.getElementById('notesNext');
      this.overviewModal = document.getElementById('overviewModal');
      this.overviewGrid = document.getElementById('overviewGrid');
      this.completeModal = document.getElementById('completeModal');

      if (this.hudTotal) this.hudTotal.textContent = `/ ${String(this.total).padStart(2, '0')}`;
      if (this.reducedMotion) document.body.classList.add('reduced-motion');

      this.buildNavDots();
      this.buildOverviewGrid();
      this.setupTilt3D();
      this.setupControls();
      this.setupKeyboard();
      this.setupTouch();
      this.setupDemonstrations();
      this.setupObserver();
      this.setupActiveSlideTickers();

      // Restore saved slide from URL hash or localStorage
      const startIndex = this.resolveInitialSlide();
      this.onSlideActive(startIndex);
      if (startIndex > 0) {
        this.slides[startIndex].scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }

    resolveInitialSlide() {
      const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
      if (hashMatch) {
        const idx = parseInt(hashMatch[1], 10) - 1;
        if (idx >= 0 && idx < this.total) return idx;
      }
      try {
        const saved = parseInt(localStorage.getItem('wtc2k26_slide'), 10);
        if (!Number.isNaN(saved) && saved >= 0 && saved < this.total) return saved;
      } catch (_) {
        // Storage blocked in private/sandbox mode — safe fallback to slide 0
      }
      return 0;
    }

    persistSlide(index) {
      try {
        localStorage.setItem('wtc2k26_slide', String(index));
      } catch (_) {}
      const targetHash = `#slide-${String(index + 1).padStart(2, '0')}`;
      if (window.location.hash !== targetHash && history.replaceState) {
        history.replaceState(null, '', targetHash);
      }
    }

    scheduleDemo(key, fn, delay) {
      if (!this.demoTimers.has(key)) this.demoTimers.set(key, []);
      const id = setTimeout(fn, delay);
      this.demoTimers.get(key).push(id);
    }

    clearDemoTimers(key) {
      const list = this.demoTimers.get(key);
      if (list) {
        list.forEach((id) => clearTimeout(id));
        this.demoTimers.set(key, []);
      }
    }

    setupTilt3D() {
      document.querySelectorAll('.tilt-3d').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
          if (this.reducedMotion || this.animationsPaused) return;
          const rect = el.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          el.style.setProperty('--mx', `${px * 100}%`);
          el.style.setProperty('--my', `${py * 100}%`);
          el.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * 6).toFixed(2)}deg) rotateY(${((px - 0.5) * 6).toFixed(2)}deg) translateZ(3px)`;
        });
        el.addEventListener('mouseleave', () => {
          el.style.transform = '';
        });
      });
    }

    buildNavDots() {
      this.navDots.innerHTML = '';
      this.slides.forEach((slide, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav-dot' + (i === 0 ? ' active' : '');
        btn.setAttribute('aria-label', `Go to slide ${i + 1}: ${slide.dataset.title || ''}`);
        btn.title = `${String(i + 1).padStart(2, '0')} — ${slide.dataset.title || ''}`;
        btn.addEventListener('click', () => this.goTo(i));
        this.navDots.appendChild(btn);
      });
    }

    buildOverviewGrid() {
      this.overviewGrid.innerHTML = '';
      this.slides.forEach((slide, i) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'ov-card' + (i === 0 ? ' current' : '');
        card.innerHTML = `
          <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--signal);">SLIDE ${String(i + 1).padStart(2, '0')}</span>
          <strong style="font-size:0.88rem;">${slide.dataset.title || ''}</strong>
          <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--ink-muted);">${slide.dataset.speaker || ''}</span>
        `;
        card.addEventListener('click', () => {
          this.toggleOverview(false);
          this.goTo(i);
        });
        this.overviewGrid.appendChild(card);
      });
    }

    setupObserver() {
      if (!('IntersectionObserver' in window)) {
        this.slides.forEach((s) => s.classList.add('visible'));
        return;
      }
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = this.slides.indexOf(entry.target);
            entry.target.classList.add('visible');
            if (idx !== -1 && idx !== this.current) this.onSlideActive(idx);
          }
        });
      }, { threshold: 0.55 });
      this.slides.forEach((s) => observer.observe(s));
    }

    onSlideActive(index) {
      this.current = index;
      const slide = this.slides[index];
      slide.classList.add('visible');

      this.persistSlide(index);
      this.engine3d.setScene(slide.dataset.shape, slide.dataset.tone);

      if (this.progressBar) this.progressBar.style.width = `${((index + 1) / this.total) * 100}%`;
      if (this.hudSession) this.hudSession.textContent = slide.dataset.session || '';
      if (this.hudSpeaker) this.hudSpeaker.textContent = slide.dataset.speaker || '';
      if (this.hudJumpInput && document.activeElement !== this.hudJumpInput) {
        this.hudJumpInput.value = String(index + 1).padStart(2, '0');
      }

      if (this.notesTitle) {
        this.notesTitle.textContent = `SCRIPT // ${slide.dataset.speaker || ''} — ${slide.dataset.title || ''}`;
      }
      if (this.notesBody) this.notesBody.textContent = slide.dataset.notes || '';
      if (this.notesNext) {
        const nextSlide = this.slides[index + 1];
        this.notesNext.textContent = nextSlide
          ? `NEXT UP (${String(index + 2).padStart(2, '0')}): ${nextSlide.dataset.title} — ${nextSlide.dataset.speaker}`
          : 'FINAL SLIDE — Workshop Showcase & Closing';
      }

      Array.from(this.navDots.children).forEach((d, i) => d.classList.toggle('active', i === index));
      Array.from(this.overviewGrid.children).forEach((c, i) => c.classList.toggle('current', i === index));

      this.triggerSlideMotion(index);
    }

    goTo(index) {
      const clamped = Math.max(0, Math.min(this.total - 1, index));
      const behavior = this.reducedMotion ? 'auto' : 'smooth';
      this.slides[clamped].scrollIntoView({ behavior, block: 'start' });
      this.onSlideActive(clamped);
    }

    next() { this.goTo(this.current + 1); }
    prev() { this.goTo(this.current - 1); }

    toggleNotes(force) {
      const open = typeof force === 'boolean' ? force : !this.notesDrawer.classList.contains('open');
      this.notesDrawer.classList.toggle('open', open);
      document.getElementById('btnNotes')?.classList.toggle('active', open);
      document.getElementById('btnNotes')?.setAttribute('aria-expanded', String(open));
    }

    toggleOverview(force) {
      const open = typeof force === 'boolean' ? force : !this.overviewModal.classList.contains('open');
      this.overviewModal.classList.toggle('open', open);
      document.getElementById('btnOverview')?.classList.toggle('active', open);
    }

    togglePause(force) {
      this.animationsPaused = typeof force === 'boolean' ? force : !this.animationsPaused;
      document.body.classList.toggle('animations-paused', this.animationsPaused);
      this.engine3d.setPaused(this.animationsPaused);
      const btn = document.getElementById('btnPause');
      if (btn) {
        btn.classList.toggle('active', this.animationsPaused);
        btn.textContent = this.animationsPaused ? '▶ Resume' : '❚❚ Pause';
        btn.setAttribute('aria-pressed', String(this.animationsPaused));
      }
    }

    toggleReducedMotion(force) {
      this.reducedMotion = typeof force === 'boolean' ? force : !this.reducedMotion;
      document.body.classList.toggle('reduced-motion', this.reducedMotion);
      this.engine3d.setReducedMotion(this.reducedMotion);
      const btn = document.getElementById('btnMotion');
      if (btn) {
        btn.classList.toggle('active', this.reducedMotion);
        btn.textContent = this.reducedMotion ? 'Motion: Off' : 'Motion: On';
        btn.setAttribute('aria-pressed', String(this.reducedMotion));
      }
    }

    toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    }

    setupControls() {
      document.getElementById('btnPrev')?.addEventListener('click', () => this.prev());
      document.getElementById('btnNext')?.addEventListener('click', () => this.next());
      document.getElementById('btnReplay')?.addEventListener('click', () => this.replayCurrentSlide());
      document.getElementById('btnPause')?.addEventListener('click', () => this.togglePause());
      document.getElementById('btnMotion')?.addEventListener('click', () => this.toggleReducedMotion());
      document.getElementById('btnNotes')?.addEventListener('click', () => this.toggleNotes());
      document.getElementById('closeNotes')?.addEventListener('click', () => this.toggleNotes(false));
      document.getElementById('btnOverview')?.addEventListener('click', () => this.toggleOverview());
      document.getElementById('openOverviewBrand')?.addEventListener('click', () => this.toggleOverview());
      document.getElementById('closeOverview')?.addEventListener('click', () => this.toggleOverview(false));
      document.getElementById('btnPrint')?.addEventListener('click', () => window.print());
      document.getElementById('btnFull')?.addEventListener('click', () => this.toggleFullscreen());
      document.getElementById('backToStartBtn')?.addEventListener('click', () => this.goTo(0));
      document.getElementById('closeCompleteBtn')?.addEventListener('click', () => this.completeModal.classList.remove('open'));

      // Direct slide number jump input
      if (this.hudJumpInput) {
        const commitJump = () => {
          const num = parseInt(this.hudJumpInput.value, 10);
          if (!Number.isNaN(num) && num >= 1 && num <= this.total) {
            this.goTo(num - 1);
          } else {
            this.hudJumpInput.value = String(this.current + 1).padStart(2, '0');
          }
          this.hudJumpInput.blur();
        };
        this.hudJumpInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') { e.preventDefault(); commitJump(); }
          if (e.key === 'Escape') { this.hudJumpInput.value = String(this.current + 1).padStart(2, '0'); this.hudJumpInput.blur(); }
        });
        this.hudJumpInput.addEventListener('change', commitJump);
      }

      // Schedule row jump buttons
      document.querySelectorAll('.sched-row[data-jump]').forEach((row) => {
        row.addEventListener('click', () => this.goTo(Number(row.dataset.jump)));
      });

      // Keep reduced-motion button label synced on load
      const mBtn = document.getElementById('btnMotion');
      if (mBtn && this.reducedMotion) {
        mBtn.classList.add('active');
        mBtn.textContent = 'Motion: Off';
        mBtn.setAttribute('aria-pressed', 'true');
      }
    }

    setupKeyboard() {
      document.addEventListener('keydown', (e) => {
        const tag = e.target?.tagName;
        const isEditable = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable;

        if (e.key === 'Escape') {
          this.toggleOverview(false);
          this.toggleNotes(false);
          this.completeModal?.classList.remove('open');
          if (isEditable) e.target.blur();
          return;
        }

        // Never hijack shortcuts when user is typing in an input or modal is open
        if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;
        if (this.overviewModal.classList.contains('open') || this.completeModal?.classList.contains('open')) return;

        if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
          e.preventDefault();
          this.next();
        } else if (e.key === ' ') {
          if (tag === 'BUTTON' || tag === 'A') return;
          e.preventDefault();
          this.next();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
          e.preventDefault();
          this.prev();
        } else if (e.key === 'Home') {
          e.preventDefault();
          this.goTo(0);
        } else if (e.key === 'End') {
          e.preventDefault();
          this.goTo(this.total - 1);
        } else if (e.key === 'r' || e.key === 'R') {
          this.replayCurrentSlide();
        } else if (e.key === 'n' || e.key === 'N') {
          this.toggleNotes();
        } else if (e.key === 'g' || e.key === 'G') {
          this.toggleOverview();
        } else if (e.key === 'f' || e.key === 'F') {
          this.toggleFullscreen();
        } else if (e.key === 'p' || e.key === 'P') {
          this.togglePause();
        } else if (e.key === 'm' || e.key === 'M') {
          this.toggleReducedMotion();
        } else if (e.key === '#') {
          e.preventDefault();
          this.hudJumpInput?.focus();
          this.hudJumpInput?.select();
        }
      });
    }

    setupTouch() {
      let sx = 0, sy = 0;
      document.addEventListener('touchstart', (e) => {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }, { passive: true });
      document.addEventListener('touchend', (e) => {
        if (this.overviewModal.classList.contains('open')) return;
        const dx = sx - e.changedTouches[0].clientX;
        const dy = sy - e.changedTouches[0].clientY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 60) {
          dx > 0 ? this.next() : this.prev();
        }
      }, { passive: true });
    }

    /* Only run lightweight interval steppers when their exact slide is visible & active */
    setupActiveSlideTickers() {
      const coverRows = Array.from(document.querySelectorAll('#coverPipeline .rail-row'));
      const agentNodes = Array.from(document.querySelectorAll('#agentRing .agent-node'));
      let coverStep = 0;
      let agentStep = 0;

      setInterval(() => {
        if (document.hidden || this.animationsPaused || this.reducedMotion) return;
        if (this.current === 0 && coverRows.length) {
          coverStep = (coverStep + 1) % coverRows.length;
          coverRows.forEach((r, i) => r.classList.toggle('lit', i === coverStep));
        }
        if (this.current === 4 && agentNodes.length) {
          agentStep = (agentStep + 1) % agentNodes.length;
          agentNodes.forEach((n, i) => n.classList.toggle('pulse', i === agentStep));
        }
      }, 1500);
    }

    replayCurrentSlide() {
      const slide = this.slides[this.current];
      slide.classList.remove('visible');
      void slide.offsetWidth;
      slide.classList.add('visible');
      this.triggerSlideMotion(this.current);
    }

    triggerSlideMotion(index) {
      if (index === 3) this.runTokenStream();
      if (index === 7) this.runPrdMorph();
      if (index === 14) this.runMcpPulse();
      if (index === 15) this.runBuildSequence();
      if (index === 17) this.runDeploySim();
    }

    /* ------------------------------------------------------------------------
       4. INTERACTIVE DEMONSTRATIONS (Each has explicit Reset + Simulated badge)
       ------------------------------------------------------------------------ */
    setupDemonstrations() {
      const DATA = window.WORKSHOP_DATA || {};

      // Slide 04: Token Stream + Reset
      document.getElementById('replayTokens')?.addEventListener('click', () => this.runTokenStream());
      document.getElementById('resetTokens')?.addEventListener('click', () => {
        this.clearDemoTimers('tokens');
        document.querySelectorAll('#tokenStream .tok').forEach((t) => t.classList.remove('show'));
      });

      // Slide 06: Bad vs Good Prompt Transformer + Reset
      this.promptUpgraded = false;
      const setPromptState = (upgraded) => {
        this.promptUpgraded = upgraded;
        const card = document.getElementById('promptCard');
        const label = document.getElementById('promptStatusLabel');
        const box = document.getElementById('promptTextBox');
        const btn = document.getElementById('togglePromptBtn');
        const app = document.getElementById('mockAppPreview');
        const title = document.getElementById('mockTitle');
        const badge = document.getElementById('mockBadge');
        const inc = document.getElementById('mockInc');
        const exp = document.getElementById('mockExp');
        const foot = document.getElementById('mockFooter');

        card?.classList.toggle('upgraded', upgraded);
        app?.classList.toggle('good', upgraded);
        if (upgraded) {
          label.textContent = 'SURGICAL PROMPT // ROLE + CONTEXT + CONSTRAINTS';
          label.style.color = 'var(--emerald)';
          btn.textContent = 'Show Bad Prompt';
          box.innerHTML =
            `Act as a frontend engineer. Build a responsive expense tracker using <span class="p-hl stack">React &amp; Tailwind CSS</span>. ` +
            `Include <span class="p-hl feat">income, expenses, category filters, monthly charts &amp; LocalStorage</span>. ` +
            `Follow a <span class="p-hl rule">minimal design system &amp; validate all inputs</span>.`;
          title.textContent = 'SIMULATED OUTPUT // STRUCTURED APP';
          badge.textContent = 'PASS: Charts + Save';
          badge.style.color = 'var(--emerald)';
          inc.textContent = '₹ 24,000'; inc.style.color = 'var(--emerald)';
          exp.textContent = '₹ 11,550'; exp.style.color = 'var(--signal)';
          [78, 52, 92, 64, 85].forEach((h, i) => { const el = document.getElementById(`mb${i + 1}`); if (el) el.style.height = `${h}%`; });
          foot.textContent = 'Verified: Category filter active • Inputs validated • Persisted locally';
        } else {
          label.textContent = 'BAD PROMPT // UNDERSPECIFIED';
          label.style.color = 'var(--crimson)';
          btn.textContent = 'Upgrade Prompt →';
          box.textContent = '"Build me an expense tracker."';
          title.textContent = 'SIMULATED OUTPUT // GENERIC BOX';
          badge.textContent = 'FAIL: No Charts / No Save';
          badge.style.color = 'var(--crimson)';
          inc.textContent = '—'; inc.style.color = 'var(--ink-primary)';
          exp.textContent = '—'; exp.style.color = 'var(--ink-primary)';
          [22, 18, 25, 15, 20].forEach((h, i) => { const el = document.getElementById(`mb${i + 1}`); if (el) el.style.height = `${h}%`; });
          foot.textContent = 'Click "Upgrade Prompt" to compare structured output.';
        }
      };
      document.getElementById('togglePromptBtn')?.addEventListener('click', () => setPromptState(!this.promptUpgraded));
      document.getElementById('resetPromptBtn')?.addEventListener('click', () => setPromptState(false));

      // Slide 07: Interactive MVP Feature Prioritization Board + Reset
      const mvpItems = Array.from(document.querySelectorAll('#mvpBoard .mvp-item'));
      const mvpScore = document.getElementById('mvpScopeLabel');
      const updateMvpSummary = () => {
        const count = mvpItems.filter((b) => b.classList.contains('in-mvp')).length;
        if (!mvpScore) return;
        if (count <= 3) {
          mvpScore.textContent = `${count} P0 FEATURES — SHIPPABLE IN 60 MIN`;
          mvpScore.style.color = 'var(--emerald)';
        } else {
          mvpScore.textContent = `${count} FEATURES — WARNING: SCOPE CREEP! CUT TO ≤ 3`;
          mvpScore.style.color = 'var(--crimson)';
        }
      };
      mvpItems.forEach((btn) => {
        btn.addEventListener('click', () => {
          const active = btn.classList.toggle('in-mvp');
          btn.classList.toggle('deferred', !active);
          btn.setAttribute('aria-pressed', String(active));
          const pill = btn.querySelector('.mvp-pill');
          if (pill) pill.textContent = active ? 'P0 MVP' : 'P2 LATER';
          updateMvpSummary();
        });
      });
      document.getElementById('resetMvpBtn')?.addEventListener('click', () => {
        mvpItems.forEach((btn) => {
          const def = btn.dataset.default === 'mvp';
          btn.classList.toggle('in-mvp', def);
          btn.classList.toggle('deferred', !def);
          btn.setAttribute('aria-pressed', String(def));
          const pill = btn.querySelector('.mvp-pill');
          if (pill) pill.textContent = def ? 'P0 MVP' : 'P2 LATER';
        });
        updateMvpSummary();
      });
      updateMvpSummary();

      // Slide 08: 3D PRD Morph + Simulated PRD Preview Toggle
      document.getElementById('replayPrdBtn')?.addEventListener('click', () => this.runPrdMorph());
      const prdSampleText = document.getElementById('prdSampleText');
      const togglePrdSampleBtn = document.getElementById('togglePrdSampleBtn');
      let prdSampleMode = 0;
      const prdSamples = [
        'MVP RULE // v1: Core working flow today  →  v2: Charts & filters  →  v3: Cloud auth later',
        'SIMULATED PRD.md // Persona: Hostel Student | P0: Add Expense, Category Filter, Reload Save | Out-of-Scope: Bank API'
      ];
      togglePrdSampleBtn?.addEventListener('click', () => {
        prdSampleMode = (prdSampleMode + 1) % prdSamples.length;
        if (prdSampleText) prdSampleText.textContent = prdSamples[prdSampleMode];
        togglePrdSampleBtn.textContent = prdSampleMode === 1 ? 'Show MVP Rule' : 'Preview Generated PRD.md';
      });

      // Slide 09: Interactive Clickable User Flow Diagram + Reset
      const jNodes = Array.from(document.querySelectorAll('#journeyTrack .journey-node'));
      const jDetail = document.getElementById('journeyDetailText');
      const jCriteria = document.getElementById('journeyCriteriaBadge');
      const selectJourneyStep = (idx) => {
        jNodes.forEach((n, i) => {
          n.classList.toggle('active-step', i === idx);
          n.setAttribute('aria-pressed', String(i === idx));
        });
        const node = jNodes[idx];
        if (node && jDetail) jDetail.textContent = node.dataset.detail || '';
        if (node && jCriteria) jCriteria.textContent = node.dataset.criteria || '';
      };
      jNodes.forEach((node, i) => node.addEventListener('click', () => selectJourneyStep(i)));
      document.getElementById('resetJourneyBtn')?.addEventListener('click', () => selectJourneyStep(0));
      selectJourneyStep(0);

      // Slide 11: Google Stitch 3-Stage Transformation (Wireframe -> Prototype -> Styled UI) + Reset
      const stitchDesktop = document.getElementById('stitchDesktop');
      const stitchTokens = document.getElementById('stitchTokens');
      const stitchBadge = document.getElementById('stitchModeBadge');
      const stitchBtns = Array.from(document.querySelectorAll('[data-stitch-stage]'));
      const setStitchStage = (stage) => {
        [stitchDesktop, stitchTokens].forEach((el) => {
          el?.classList.remove('prototype', 'styled');
          if (stage === 'prototype') el?.classList.add('prototype');
          if (stage === 'styled') el?.classList.add('styled');
        });
        stitchBtns.forEach((b) => {
          const active = b.dataset.stitchStage === stage;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        if (stitchBadge) {
          const map = {
            wireframe: ['STAGE 1 // WIREFRAME SKELETON', 'var(--ink-secondary)'],
            prototype: ['STAGE 2 // INTERACTIVE PROTOTYPE', 'var(--signal)'],
            styled: ['STAGE 3 // FINAL STITCH DESIGN SYSTEM', 'var(--steel)']
          };
          stitchBadge.textContent = map[stage][0];
          stitchBadge.style.color = map[stage][1];
        }
      };
      stitchBtns.forEach((b) => b.addEventListener('click', () => setStitchStage(b.dataset.stitchStage)));
      document.getElementById('resetStitchBtn')?.addEventListener('click', () => setStitchStage('wireframe'));

      // Slide 12: Browser-Only vs Full-Stack Architecture Toggle + Reset
      let browserOnly = false;
      const archEls = ['archBack', 'archDb', 'pipe1', 'pipe2'].map((id) => document.getElementById(id));
      const archTitle = document.getElementById('archModeTitle');
      const applyArch = (isBrowserOnly) => {
        browserOnly = isBrowserOnly;
        archEls.forEach((el) => el?.classList.toggle('dimmed', browserOnly));
        if (archTitle) {
          archTitle.textContent = browserOnly
            ? 'TOPOLOGY: BROWSER-ONLY APP (REACT + LOCALSTORAGE — ZERO BACKEND)'
            : 'TOPOLOGY: FULL-STACK CLIENT ↔ REST API ↔ DATABASE';
        }
      };
      document.getElementById('toggleArchMode')?.addEventListener('click', () => applyArch(!browserOnly));
      document.getElementById('resetArchMode')?.addEventListener('click', () => applyArch(false));

      // Slide 14: 9 Markdown Files Explorer + Copy Example
      const mdGrid = document.getElementById('md9Grid');
      const mdCode = document.getElementById('md9PreviewCode');
      const mdCopyBtn = document.getElementById('copyMdBtn');
      if (mdGrid && DATA.markdownFiles) {
        mdGrid.innerHTML = '';
        let activeMd = DATA.markdownFiles[0];
        const selectMd = (file, idx) => {
          activeMd = file;
          if (mdCode) mdCode.textContent = file.snippet;
          Array.from(mdGrid.children).forEach((el, i) => {
            el.classList.toggle('selected', i === idx);
            el.setAttribute('aria-pressed', String(i === idx));
          });
        };
        DATA.markdownFiles.forEach((file, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'md9-card' + (idx === 0 ? ' selected' : '');
          btn.setAttribute('aria-pressed', String(idx === 0));
          btn.innerHTML = `<span class="md9-name">${file.name}</span><span style="font-size:var(--small-size);color:var(--ink-secondary);">${file.role}</span>`;
          btn.addEventListener('click', () => selectMd(file, idx));
          mdGrid.appendChild(btn);
        });
        selectMd(DATA.markdownFiles[0], 0);
        mdCopyBtn?.addEventListener('click', () => copyToClipboard(activeMd.snippet, mdCopyBtn, 'Copy Example'));
      }

      // Slide 15: MCP Handshake Pulse + Reset
      document.getElementById('pulseMcpBtn')?.addEventListener('click', () => this.runMcpPulse());
      document.getElementById('resetMcpBtn')?.addEventListener('click', () => {
        this.clearDemoTimers('mcp');
        document.querySelectorAll('#mcpServers .mcp-plug').forEach((p) => p.classList.remove('plugged'));
      });

      // Slide 16: Live Build Lifecycle Stepper + Reset
      document.getElementById('runBuildAnimBtn')?.addEventListener('click', () => this.runBuildSequence());
      document.getElementById('resetBuildAnimBtn')?.addEventListener('click', () => {
        this.clearDemoTimers('build');
        document.querySelectorAll('#buildSteps .build-card').forEach((c, i) => {
          c.classList.toggle('running', i === 0);
          c.classList.remove('done');
        });
      });

      // Slide 17: Interactive Debugging Simulator (Console / Network / Edge Case) + Reset
      const debugScenarios = {
        console: {
          err: `CONSOLE ERR: Uncaught TypeError: Cannot read properties of undefined (reading 'amount')\n  at ExpenseList.jsx:24`,
          fix: `ROOT CAUSE: Rendered item before guarding empty array.\nFIX APPLIED: Added optional chaining (item?.amount ?? 0) + empty-state fallback.`
        },
        network: {
          err: `NETWORK ERR: GET /api/expenses -> 404 Not Found (12ms)\n  Response: Cannot GET /api/expenses`,
          fix: `ROOT CAUSE: App called backend route in a browser-only Vite project.\nFIX APPLIED: Switched storage adapter to window.localStorage with try/catch.`
        },
        edge: {
          err: `EDGE CASE BUG: Submitting "-500" increased total balance instead of showing an error.`,
          fix: `ROOT CAUSE: Missing numeric bounds check on form submit.\nFIX APPLIED: Added validation: if (!title.trim() || Number(amount) <= 0) return setError(...).`
        }
      };
      let activeDebugKey = 'console';
      let debugFixed = false;
      const debugOut = document.getElementById('debugOutput');
      const debugStatus = document.getElementById('debugStatusBadge');
      const debugTabs = Array.from(document.querySelectorAll('[data-debug-tab]'));
      const renderDebug = () => {
        const sc = debugScenarios[activeDebugKey];
        if (!debugOut) return;
        debugOut.textContent = debugFixed ? `${sc.err}\n\n${sc.fix}` : sc.err;
        if (debugStatus) {
          debugStatus.textContent = debugFixed ? 'STATUS: RESOLVED (SIMULATED)' : 'STATUS: ERROR DETECTED';
          debugStatus.style.color = debugFixed ? 'var(--emerald)' : 'var(--crimson)';
        }
        debugTabs.forEach((b) => {
          const act = b.dataset.debugTab === activeDebugKey;
          b.classList.toggle('active', act);
          b.setAttribute('aria-pressed', String(act));
        });
      };
      debugTabs.forEach((b) => b.addEventListener('click', () => { activeDebugKey = b.dataset.debugTab; debugFixed = false; renderDebug(); }));
      document.getElementById('applyDebugFixBtn')?.addEventListener('click', () => { debugFixed = true; renderDebug(); });
      document.getElementById('resetDebugBtn')?.addEventListener('click', () => { debugFixed = false; renderDebug(); });
      renderDebug();

      // Slide 18: GitHub -> Vercel Deploy Simulator + Reset
      document.getElementById('deploySimBtn')?.addEventListener('click', () => this.runDeploySim());
      document.getElementById('resetDeployBtn')?.addEventListener('click', () => {
        this.clearDemoTimers('deploy');
        document.querySelectorAll('#deployRail .deploy-stage').forEach((s, i) => s.classList.toggle('lit', i === 0));
        const urlEl = document.getElementById('deployUrlText');
        const pill = document.getElementById('deployStatusPill');
        if (urlEl) { urlEl.textContent = 'Ready to simulate deploy → https://your-project.vercel.app'; urlEl.style.color = 'var(--ink-secondary)'; }
        if (pill) { pill.textContent = 'READY'; pill.style.color = 'var(--ink-secondary)'; }
      });

      // Slide 19: Poll-Selectable Live Project Selector (8 projects)
      this.setupLiveProjectSelector(DATA.liveProjects || []);

      // Slide 20: Copyable Workshop Prompt Vault (10 prompts) + Official Docs Links
      this.setupResourceVault(DATA.prompts || [], DATA.officialLinks || []);

      // Slide 21: Hands-On Challenge Timer + Persistent 0/9 Checklist + Completion Modal
      this.setupChallengeHub();
    }

    setupLiveProjectSelector(projects) {
      const pillsWrap = document.getElementById('projectPills');
      if (!pillsWrap || !projects.length) return;
      pillsWrap.innerHTML = '';

      let activeProject = projects[0];
      const renderProject = (proj, idx) => {
        activeProject = proj;
        Array.from(pillsWrap.children).forEach((b, i) => {
          b.classList.toggle('active', i === idx);
          b.setAttribute('aria-pressed', String(i === idx));
        });
        document.getElementById('projProblem').textContent = proj.problem;
        document.getElementById('projStack').textContent = proj.stack;
        document.getElementById('projWorkflow').textContent = proj.workflow;
        document.getElementById('projPromptPreview').textContent = proj.prompt;
        document.getElementById('projMvpList').innerHTML = proj.mvp.map((m) => `<li>${m}</li>`).join('');
        document.getElementById('projTestList').innerHTML = proj.testing.map((t) => `<li>${t}</li>`).join('');
      };

      projects.forEach((proj, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tab-btn' + (idx === 0 ? ' active' : '');
        btn.textContent = proj.label;
        btn.setAttribute('aria-pressed', String(idx === 0));
        btn.addEventListener('click', () => renderProject(proj, idx));
        pillsWrap.appendChild(btn);
      });

      const copyProjBtn = document.getElementById('copyProjPromptBtn');
      copyProjBtn?.addEventListener('click', () => copyToClipboard(activeProject.prompt, copyProjBtn, 'Copy Build Prompt'));
      renderProject(projects[0], 0);
    }

    setupResourceVault(prompts, links) {
      const tabsWrap = document.getElementById('promptVaultTabs');
      const titleEl = document.getElementById('vaultPromptTitle');
      const textEl = document.getElementById('vaultPromptText');
      const copyBtn = document.getElementById('copyVaultPromptBtn');
      const linksWrap = document.getElementById('officialDocsStrip');

      if (tabsWrap && prompts.length) {
        tabsWrap.innerHTML = '';
        let activePrompt = prompts[0];
        const selectPrompt = (p, idx) => {
          activePrompt = p;
          if (titleEl) titleEl.textContent = p.title;
          if (textEl) textEl.textContent = p.text;
          Array.from(tabsWrap.children).forEach((b, i) => {
            b.classList.toggle('active', i === idx);
            b.setAttribute('aria-pressed', String(i === idx));
          });
        };
        prompts.forEach((p, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tab-btn' + (idx === 0 ? ' active' : '');
          btn.textContent = p.label;
          btn.setAttribute('aria-pressed', String(idx === 0));
          btn.addEventListener('click', () => selectPrompt(p, idx));
          tabsWrap.appendChild(btn);
        });
        selectPrompt(prompts[0], 0);
        copyBtn?.addEventListener('click', () => copyToClipboard(activePrompt.text, copyBtn, 'Copy Prompt'));
      }

      if (linksWrap && links.length) {
        linksWrap.innerHTML = '<span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--ink-muted);margin-right:0.25rem;">OFFICIAL DOCS:</span>';
        links.forEach((item) => {
          const a = document.createElement('a');
          a.className = 'doc-link';
          a.href = item.url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = `${item.name} ↗`;
          linksWrap.appendChild(a);
        });
      }
    }

    setupChallengeHub() {
      const STORAGE_KEY = 'wtc2k26_checklist_v1';
      const items = Array.from(document.querySelectorAll('#challengeGrid .chk-item'));
      const label = document.getElementById('chkCountLabel');
      const fill = document.getElementById('chkMeterFill');
      const pctEl = document.getElementById('chkPercent');

      const saveState = () => {
        try {
          const flags = items.map((i) => i.classList.contains('checked'));
          localStorage.setItem(STORAGE_KEY, JSON.stringify(flags));
        } catch (_) {}
      };

      const renderChecklist = (triggerModal) => {
        const done = items.filter((i) => i.classList.contains('checked')).length;
        const pct = Math.round((done / items.length) * 100);
        if (label) label.textContent = done === items.length ? '9 / 9 COMPLETE — READY TO SHOWCASE' : `${done} / ${items.length} COMPLETED`;
        if (fill) fill.style.width = `${pct}%`;
        if (pctEl) pctEl.textContent = `${pct}%`;
        if (triggerModal && done === items.length && this.completeModal) {
          this.completeModal.classList.add('open');
        }
      };

      // Restore persisted state
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        if (Array.isArray(saved)) {
          items.forEach((item, idx) => {
            if (saved[idx]) {
              item.classList.add('checked');
              item.setAttribute('aria-checked', 'true');
              const box = item.querySelector('.chk-box');
              if (box) box.textContent = '✓';
            }
          });
        }
      } catch (_) {}
      renderChecklist(false);

      items.forEach((item) => {
        item.addEventListener('click', () => {
          const checked = item.classList.toggle('checked');
          item.setAttribute('aria-checked', String(checked));
          const box = item.querySelector('.chk-box');
          if (box) box.textContent = checked ? '✓' : '';
          saveState();
          renderChecklist(checked);
        });
      });

      const resetChecklist = () => {
        items.forEach((item) => {
          item.classList.remove('checked');
          item.setAttribute('aria-checked', 'false');
          const box = item.querySelector('.chk-box');
          if (box) box.textContent = '';
        });
        saveState();
        renderChecklist(false);
        this.completeModal?.classList.remove('open');
      };
      document.getElementById('resetChecklistBtn')?.addEventListener('click', resetChecklist);
      document.getElementById('resetFromModalBtn')?.addEventListener('click', resetChecklist);

      // Drift-free 30-Minute Countdown Timer (prevents duplicate timers)
      const TOTAL_MS = 30 * 60 * 1000;
      let remainingMs = TOTAL_MS;
      let endTimestamp = null;
      let timerInterval = null;
      const timerEl = document.getElementById('challengeTimer');
      const startBtn = document.getElementById('startTimerBtn');
      const resetBtn = document.getElementById('resetTimerBtn');

      const drawTimer = (ms) => {
        const totalSec = Math.max(0, Math.ceil(ms / 1000));
        const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
        const s = String(totalSec % 60).padStart(2, '0');
        if (timerEl) {
          timerEl.textContent = `${m}:${s}`;
          timerEl.style.color = totalSec <= 300 ? 'var(--signal)' : 'var(--bone)';
        }
      };

      const stopInterval = () => {
        if (timerInterval !== null) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
      };

      startBtn?.addEventListener('click', () => {
        if (timerInterval !== null) {
          // Pause
          remainingMs = Math.max(0, endTimestamp - Date.now());
          stopInterval();
          drawTimer(remainingMs);
          startBtn.textContent = '▶ Resume';
        } else {
          // Start / Resume (reset automatically if already finished)
          if (remainingMs <= 0) remainingMs = TOTAL_MS;
          endTimestamp = Date.now() + remainingMs;
          startBtn.textContent = '❚❚ Pause';
          stopInterval(); // Strict single-timer guard
          timerInterval = setInterval(() => {
            const left = Math.max(0, endTimestamp - Date.now());
            remainingMs = left;
            drawTimer(left);
            if (left <= 0) {
              stopInterval();
              startBtn.textContent = 'Time Up';
            }
          }, 250);
        }
      });

      resetBtn?.addEventListener('click', () => {
        stopInterval();
        remainingMs = TOTAL_MS;
        endTimestamp = null;
        drawTimer(remainingMs);
        if (startBtn) startBtn.textContent = '▶ Start 30m';
      });
      drawTimer(remainingMs);
    }

    /* ------------------------------------------------------------------------
       5. TIMED SLIDE SEQUENCES (Cancel-safe on rapid navigation or replay)
       ------------------------------------------------------------------------ */
    runTokenStream() {
      this.clearDemoTimers('tokens');
      const toks = Array.from(document.querySelectorAll('#tokenStream .tok'));
      toks.forEach((t) => t.classList.remove('show'));
      if (this.reducedMotion) {
        toks.forEach((t) => t.classList.add('show'));
        return;
      }
      toks.forEach((t, i) => this.scheduleDemo('tokens', () => t.classList.add('show'), 115 * i + 90));
    }

    runPrdMorph() {
      this.clearDemoTimers('prd');
      const slabs = Array.from(document.querySelectorAll('#prdGrid .prd-slab'));
      slabs.forEach((s) => s.classList.remove('expanded', 'unfolded'));
      if (this.reducedMotion) {
        slabs.forEach((s) => s.classList.add('expanded', 'unfolded'));
        return;
      }
      slabs.forEach((s, i) => this.scheduleDemo('prd', () => s.classList.add('expanded'), 95 * i + 70));
      slabs.forEach((s, i) => this.scheduleDemo('prd', () => s.classList.add('unfolded'), 430 + 200 * i));
    }

    runMcpPulse() {
      this.clearDemoTimers('mcp');
      const plugs = Array.from(document.querySelectorAll('#mcpServers .mcp-plug'));
      plugs.forEach((p) => p.classList.remove('plugged'));
      if (this.reducedMotion) {
        plugs.forEach((p) => p.classList.add('plugged'));
        return;
      }
      plugs.forEach((p, i) => this.scheduleDemo('mcp', () => p.classList.add('plugged'), 180 * i + 120));
    }

    runBuildSequence() {
      this.clearDemoTimers('build');
      const cards = Array.from(document.querySelectorAll('#buildSteps .build-card'));
      cards.forEach((c) => c.classList.remove('running', 'done'));
      if (this.reducedMotion) {
        cards.forEach((c, i) => c.classList.add(i === cards.length - 1 ? 'running' : 'done'));
        return;
      }
      cards.forEach((c, i) => {
        this.scheduleDemo('build', () => {
          if (i > 0) { cards[i - 1].classList.remove('running'); cards[i - 1].classList.add('done'); }
          c.classList.add('running');
        }, 360 * i + 100);
      });
    }

    runDeploySim() {
      this.clearDemoTimers('deploy');
      const stages = Array.from(document.querySelectorAll('#deployRail .deploy-stage'));
      const urlText = document.getElementById('deployUrlText');
      const pill = document.getElementById('deployStatusPill');
      const msgs = [
        'SIMULATED // git commit -m "feat: initial vibe build"',
        'SIMULATED // git push origin main → github.com/Srujanmirji/workshop',
        'SIMULATED // Vercel CI detected push → building static bundle...',
        'SIMULATED LIVE URL → https://what-the-code-2k26.vercel.app'
      ];
      stages.forEach((s) => s.classList.remove('lit'));
      if (pill) { pill.textContent = 'SIMULATING'; pill.style.color = 'var(--signal)'; }
      if (this.reducedMotion) {
        stages.forEach((s) => s.classList.add('lit'));
        if (urlText) { urlText.textContent = msgs[3]; urlText.style.color = 'var(--emerald)'; }
        if (pill) { pill.textContent = 'SIMULATED LIVE'; pill.style.color = 'var(--emerald)'; }
        return;
      }
      stages.forEach((s, i) => {
        this.scheduleDemo('deploy', () => {
          s.classList.add('lit');
          if (urlText) urlText.textContent = msgs[i];
          if (i === stages.length - 1) {
            if (urlText) urlText.style.color = 'var(--emerald)';
            if (pill) { pill.textContent = 'SIMULATED LIVE'; pill.style.color = 'var(--emerald)'; }
          }
        }, 460 * i + 100);
      });
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.__wtcDeck = new SlidePresentation();
  });
})();
