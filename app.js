/* ==========================================================================
   YASTIN VILLARROEL CANCINO — HORIZONTE CURVO + ZORRO PIXEL HD (24x16)
   ========================================================================== */

(() => {
  const THEME_ORDER = ['minimal', 'elegante', 'gamer', 'pixel'];
  const THEME_LABELS = {
    minimal: 'minimalista',
    elegante: 'elegante',
    gamer: 'gamer',
    pixel: 'pixel'
  };

  const root = document.documentElement;
  const viewport = document.getElementById('viewport');
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const navLinks = Array.from(document.querySelectorAll('[data-goto]'));
  const foxStage = document.getElementById('fox-stage');
  const arcTrack = document.getElementById('horizon-ticks');
  const themeLabel = document.getElementById('horizon-label');
  const prevThemeBtn = document.getElementById('theme-prev');
  const nextThemeBtn = document.getElementById('theme-next');
  const horizonSvg = document.getElementById('horizon-svg');
  const prevSceneBtn = document.getElementById('scene-prev');
  const nextSceneBtn = document.getElementById('scene-next');
  const modeToggleBtn = document.getElementById('mode-toggle');

  let themeIndex = 0;
  let currentMode = 'light';

  function applyMode(mode, persist = true) {
    currentMode = mode === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-mode', currentMode);
    if (modeToggleBtn) {
      const isDark = currentMode === 'dark';
      modeToggleBtn.setAttribute('aria-pressed', String(isDark));
      modeToggleBtn.setAttribute('title', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
      modeToggleBtn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    }
    if (persist) {
      try { localStorage.setItem('yastin_portfolio_mode', currentMode); } catch {}
    }
  }

  if (modeToggleBtn) {
    modeToggleBtn.addEventListener('click', () => {
      applyMode(currentMode === 'dark' ? 'light' : 'dark', true);
    });
  }

  function applyThemeByIndex(idx) {
    themeIndex = ((idx % THEME_ORDER.length) + THEME_ORDER.length) % THEME_ORDER.length;
    const key = THEME_ORDER[themeIndex];
    root.setAttribute('data-theme', key);
    themeLabel.textContent = THEME_LABELS[key];
    try { localStorage.setItem('yastin_portfolio_theme', key); } catch {}
    if (key === 'pixel') triggerPixelDisintegrate();
  }

  prevThemeBtn.addEventListener('click', () => applyThemeByIndex(themeIndex - 1));
  nextThemeBtn.addEventListener('click', () => applyThemeByIndex(themeIndex + 1));
  themeLabel.addEventListener('click', () => applyThemeByIndex(themeIndex + 1));

  let dragStartX = null;
  horizonSvg.addEventListener('pointerdown', (e) => { dragStartX = e.clientX; });
  window.addEventListener('pointerup', (e) => {
    if (dragStartX === null) return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (Math.abs(dx) > 42) {
      applyThemeByIndex(dx < 0 ? themeIndex + 1 : themeIndex - 1);
    }
  });

  // Easter Egg al hacer clic en el zorro
  foxStage.addEventListener('click', () => {
    const key = THEME_ORDER[themeIndex];
    if (key === 'pixel') {
      triggerPixelDisintegrate();
      setTimeout(() => applyThemeByIndex(themeIndex + 1), 650);
    } else {
      foxStage.classList.remove('easter-hop');
      void foxStage.offsetWidth;
      foxStage.classList.add('easter-hop');
      setTimeout(() => applyThemeByIndex(themeIndex + 1), 220);
    }
  });

  // --- SCROLL HORIZONTAL SUAVE + ROTACIÓN DEL TERRENO ---
  const isDesktop = () => window.innerWidth >= 960;
  let targetScrollX = 0;
  let smoothScrollX = 0;
  let lastPos = 0;
  let dashOffset = 0;
  let moveTimer = null;
  let lastSceneIdx = 0;

  function maxScrollX() {
    return Math.max(1, viewport.scrollWidth - viewport.clientWidth);
  }

  function goToScene(index) {
    const idx = Math.max(0, Math.min(scenes.length - 1, index));
    if (isDesktop()) {
      targetScrollX = idx * window.innerWidth;
    } else {
      scenes[idx].scrollIntoView({ behavior: 'smooth' });
    }
  }

  navLinks.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      goToScene(Number(el.dataset.goto));
    });
  });

  if (prevSceneBtn) prevSceneBtn.addEventListener('click', () => goToScene(lastSceneIdx - 1));
  if (nextSceneBtn) nextSceneBtn.addEventListener('click', () => goToScene(lastSceneIdx + 1));

  window.addEventListener(
    'wheel',
    (e) => {
      if (!isDesktop()) return;
      if (lightbox.classList.contains('open')) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      e.preventDefault();
      targetScrollX = Math.max(0, Math.min(maxScrollX(), targetScrollX + delta * 1.35));
    },
    { passive: false }
  );

  function updateWorld(progress, velocity) {
    const clamped = Math.max(0, Math.min(1, progress));

    if (Math.abs(velocity) > 0.35) {
      dashOffset += velocity * 0.45;
      if (arcTrack) arcTrack.style.strokeDashoffset = `${dashOffset}px`;

      foxStage.classList.add('moving');
      foxStage.classList.toggle('facing-left', velocity < 0);
      clearTimeout(moveTimer);
      moveTimer = setTimeout(() => foxStage.classList.remove('moving'), 160);
    }

    const activeIdx = Math.round(clamped * (scenes.length - 1));
    if (activeIdx !== lastSceneIdx) {
      lastSceneIdx = activeIdx;
      if (THEME_ORDER[themeIndex] === 'pixel') triggerPixelDisintegrate();
    }

    navLinks.forEach((l) => l.classList.toggle('active', Number(l.dataset.goto) === activeIdx));
    if (prevSceneBtn) prevSceneBtn.style.opacity = activeIdx === 0 ? '0.25' : '1';
    if (nextSceneBtn) nextSceneBtn.style.opacity = activeIdx === scenes.length - 1 ? '0.25' : '1';
  }

  function animateLoop() {
    if (isDesktop()) {
      const diff = targetScrollX - smoothScrollX;
      if (Math.abs(diff) > 0.3) {
        smoothScrollX += diff * 0.12;
        viewport.scrollLeft = smoothScrollX;
      }
      const velocity = smoothScrollX - lastPos;
      lastPos = smoothScrollX;
      updateWorld(smoothScrollX / maxScrollX(), velocity);
    } else {
      const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      updateWorld(y / maxY, y - lastPos);
      lastPos = y;
    }
    requestAnimationFrame(animateLoop);
  }

  // --- ZORRO PIXEL-ART HD (24x16 píxeles, 4 tonos + desintegración píxel a píxel) ---
  const pCanvas = document.getElementById('pixel-fox-canvas');
  const ctx = pCanvas.getContext('2d');
  // O=naranja vivo, S=sombra terracota, W=crema, D=patas oscuras, E=ojo/nariz
  const FOX_GRID = [
    '................O..O....',
    '...............OO.OO....',
    '...............OWOOWO...',
    '..............OOOOOOO...',
    '..............OOEOOOOO..',
    '.............OOOOOOOOWW.',
    '...WWW......OOOOOOOOWWW.',
    '..WWWOO....OOOOOOOOOWW..',
    '.WWOOOOO..OOOOOOOOOOW...',
    '.WOOOOOO.OOOOOOOOOOO....',
    '..OOOOOSSOOOOOOOOO......',
    '...SSSSSSOOOWWWOO.......',
    '.......SOO....OO........',
    '.......SO.....SO........',
    '......DD......DD........',
    '.....DD.......DD........'
  ];
  const PALETTE = {
    O: '#ff9f1c',
    S: '#d96b14',
    W: '#faf6eb',
    D: '#1a1829',
    E: '#0c0b14'
  };
  const CELL = 3.2;
  const particles = [];

  for (let r = 0; r < FOX_GRID.length; r++) {
    for (let c = 0; c < FOX_GRID[r].length; c++) {
      const ch = FOX_GRID[r][c];
      if (ch === '.') continue;
      const hx = 10 + c * CELL;
      const hy = 4 + r * CELL;
      particles.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, color: PALETTE[ch], alpha: 1 });
    }
  }

  let pixelState = 'idle';
  let pixelTimer = 0;

  function triggerPixelDisintegrate() {
    pixelState = 'scatter';
    pixelTimer = 0;
    particles.forEach((p) => {
      const angle = Math.random() * Math.PI * 2;
      const spd = 1.3 + Math.random() * 2.8;
      p.vx = Math.cos(angle) * spd;
      p.vy = Math.sin(angle) * spd - 1.1;
      p.alpha = 1;
    });
  }

  function renderPixelFox() {
    ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    const moving = foxStage.classList.contains('moving');
    const t = performance.now() * 0.022;
    const bob = moving ? Math.sin(t) * 2.0 : 0;

    if (pixelState === 'scatter') {
      pixelTimer++;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.alpha = Math.max(0.08, p.alpha - 0.032);
      });
      if (pixelTimer > 26) { pixelState = 'reform'; pixelTimer = 0; }
    } else if (pixelState === 'reform') {
      pixelTimer++;
      let done = true;
      particles.forEach((p) => {
        p.x += (p.hx - p.x) * 0.16;
        p.y += (p.hy - p.y) * 0.16;
        p.alpha = Math.min(1, p.alpha + 0.07);
        if (Math.hypot(p.hx - p.x, p.hy - p.y) > 0.35) done = false;
      });
      if (done || pixelTimer > 42) {
        particles.forEach((p) => { p.x = p.hx; p.y = p.hy; p.alpha = 1; });
        pixelState = 'idle';
      }
    }

    particles.forEach((p) => {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.roundRect(p.x, p.y + (pixelState === 'idle' ? bob : 0), CELL - 0.25, CELL - 0.25, 0.85);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(renderPixelFox);
  }

  // --- SPOTLIGHT + LIGHTBOX + TECLADO ---
  document.querySelectorAll('.studio-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  const closeLightbox = () => lightbox.classList.remove('open');

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      lbImg.src = el.dataset.lightbox;
      lbCap.textContent = el.dataset.caption || '';
      lightbox.classList.add('open');
    });
  });
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'Tab') { e.preventDefault(); applyThemeByIndex(themeIndex + 1); }
    else if (isDesktop() && !lightbox.classList.contains('open')) {
      if (e.key === 'ArrowRight') goToScene(lastSceneIdx + 1);
      if (e.key === 'ArrowLeft') goToScene(lastSceneIdx - 1);
    }
  });

  const saved = (() => { try { return localStorage.getItem('yastin_portfolio_theme'); } catch { return null; } })();
  const initIdx = THEME_ORDER.indexOf(saved);
  applyThemeByIndex(initIdx >= 0 ? initIdx : 0);

  const savedMode = (() => { try { return localStorage.getItem('yastin_portfolio_mode'); } catch { return null; } })();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyMode(savedMode === 'light' || savedMode === 'dark' ? savedMode : (prefersDark ? 'dark' : 'light'), false);

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemModeChange = (e) => {
      const manual = (() => { try { return localStorage.getItem('yastin_portfolio_mode'); } catch { return null; } })();
      if (!manual) applyMode(e.matches ? 'dark' : 'light', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onSystemModeChange);
  }

  requestAnimationFrame(animateLoop);
  requestAnimationFrame(renderPixelFox);
})();
