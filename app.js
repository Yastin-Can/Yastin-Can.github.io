/* ==========================================================================
   YASTIN VILLARROEL — MOTOR INTERACTIVO
   1. Scroll horizontal suave con rueda del mouse y flechas (Desktop)
   2. Rueda radial estilo GTA V (Tab o botón flotante)
   3. Zorro compañero reactivo + Zorro Pixel con desintegración píxel a píxel
   4. Spotlight en tarjetas + Lightbox de capturas
   ========================================================================== */

(() => {
  const THEMES = {
    minimal: {
      name: 'Minimalista',
      desc: 'Limpio, editorial y directo',
      foxNote: 'Zorro geométrico en línea fina'
    },
    elegante: {
      name: 'Elegante',
      desc: 'Carbón, grano fino y oro',
      foxNote: 'Zorro de traje y corbatín dorado'
    },
    gamer: {
      name: 'Gamer / Cyber',
      desc: 'HUD táctico y estela neón',
      foxNote: 'Zorro en sprint con rastro luminoso'
    },
    pixel: {
      name: 'Indie-Pixel',
      desc: 'Retro suave sin bordes 90°',
      foxNote: 'Haz clic en el zorro para desintegrarlo'
    }
  };

  const root = document.documentElement;
  const viewport = document.getElementById('viewport');
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const navLinks = Array.from(document.querySelectorAll('[data-goto]'));
  const foxRailFill = document.getElementById('fox-rail-fill');
  const foxRunner = document.getElementById('fox-runner');

  // --- 1. SISTEMA DE TEMAS + RUEDA GTA V ---
  const wheelOverlay = document.getElementById('gta-overlay');
  const wheelTrigger = document.getElementById('wheel-trigger');
  const triggerLabel = document.getElementById('trigger-theme-label');
  const hubTitle = document.getElementById('gta-hub-title');
  const hubDesc = document.getElementById('gta-hub-desc');
  const wedges = Array.from(document.querySelectorAll('.gta-wedge'));
  let currentTheme = 'minimal';

  function applyTheme(themeKey) {
    const key = THEMES[themeKey] ? themeKey : 'minimal';
    currentTheme = key;
    root.setAttribute('data-theme', key);
    triggerLabel.textContent = THEMES[key].name;
    hubTitle.textContent = THEMES[key].name;
    hubDesc.textContent = THEMES[key].desc;
    wedges.forEach((w) => w.classList.toggle('is-active', w.dataset.theme === key));
    try { localStorage.setItem('yastin_portfolio_theme', key); } catch {}
    if (key === 'pixel') triggerPixelDisintegrate();
  }

  function openWheel() {
    wheelOverlay.classList.add('open');
    wheelTrigger.classList.remove('first-pulse');
  }

  function closeWheel() {
    wheelOverlay.classList.remove('open');
  }

  function toggleWheel() {
    wheelOverlay.classList.contains('open') ? closeWheel() : openWheel();
  }

  wheelTrigger.addEventListener('click', toggleWheel);
  wheelOverlay.addEventListener('click', (e) => {
    if (e.target === wheelOverlay) closeWheel();
  });

  wedges.forEach((wedge) => {
    wedge.addEventListener('mouseenter', () => {
      const t = THEMES[wedge.dataset.theme];
      if (t) {
        hubTitle.textContent = t.name;
        hubDesc.textContent = t.desc;
      }
    });
    wedge.addEventListener('click', () => {
      applyTheme(wedge.dataset.theme);
      closeWheel();
    });
  });

  // --- 2. SCROLL HORIZONTAL SUAVE (DESKTOP >= 960px) ---
  const isDesktop = () => window.innerWidth >= 960;
  let targetScrollX = 0;
  let smoothScrollX = 0;
  let lastScrollX = 0;
  let moveTimeout = null;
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

  navLinks.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      goToScene(Number(btn.dataset.goto));
    });
  });

  window.addEventListener(
    'wheel',
    (e) => {
      if (!isDesktop()) return;
      if (wheelOverlay.classList.contains('open') || lightbox.classList.contains('open')) return;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      e.preventDefault();
      targetScrollX = Math.max(0, Math.min(maxScrollX(), targetScrollX + delta * 1.4));
    },
    { passive: false }
  );

  // Botones laterales prev/next
  const prevBtn = document.getElementById('scene-prev');
  const nextBtn = document.getElementById('scene-next');
  if (prevBtn) prevBtn.addEventListener('click', () => goToScene(lastSceneIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToScene(lastSceneIdx + 1));

  function updateProgressUI(progress, velocity) {
    const clamped = Math.max(0, Math.min(1, progress));
    const pct = clamped * 100;
    foxRailFill.style.width = `${pct}%`;
    foxRunner.style.left = `${Math.max(2, Math.min(98, pct))}%`;

    if (Math.abs(velocity) > 0.6) {
      foxRunner.classList.add('moving');
      foxRunner.classList.toggle('facing-left', velocity < 0);
      clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => foxRunner.classList.remove('moving'), 160);
    }

    const activeIdx = Math.round(clamped * (scenes.length - 1));
    if (activeIdx !== lastSceneIdx) {
      lastSceneIdx = activeIdx;
      if (currentTheme === 'pixel') triggerPixelDisintegrate();
    }

    navLinks.forEach((l) => {
      l.classList.toggle('active', Number(l.dataset.goto) === activeIdx);
    });
    if (prevBtn) prevBtn.style.opacity = activeIdx === 0 ? '0.25' : '1';
    if (nextBtn) nextBtn.style.opacity = activeIdx === scenes.length - 1 ? '0.25' : '1';
  }

  function animateLoop() {
    if (isDesktop()) {
      const diff = targetScrollX - smoothScrollX;
      if (Math.abs(diff) > 0.35) {
        smoothScrollX += diff * 0.12;
        viewport.scrollLeft = smoothScrollX;
      }
      const velocity = smoothScrollX - lastScrollX;
      lastScrollX = smoothScrollX;
      updateProgressUI(smoothScrollX / maxScrollX(), velocity);
    } else {
      const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      updateProgressUI(y / maxY, y - lastScrollX);
      lastScrollX = y;
    }
    requestAnimationFrame(animateLoop);
  }

  // --- 3. ZORRO PIXEL-ART EN CANVAS CON DESINTEGRACIÓN PÍXEL A PÍXEL ---
  const pCanvas = document.getElementById('pixel-fox-canvas');
  const ctx = pCanvas.getContext('2d');
  // Matriz 12x10 de un zorro pixel-art visto de perfil (O=naranja, W=blanco, D=oscuro, E=ojo)
  const FOX_GRID = [
    '..O....O....',
    '.OO...OO....',
    '.OOOOOOO....',
    '.OEOOEOO...O',
    '.OWWWWWW..OO',
    '..OOOOOO.OO.',
    '..OOOOOOOO..',
    '..OOWWWOO...',
    '..O....O....',
    '.DD...DD....'
  ];
  const COLORS = { O: '#ff9f1c', W: '#faf6eb', D: '#2b2d42', E: '#11111a' };
  const CELL = 4;
  const particles = [];

  for (let r = 0; r < FOX_GRID.length; r++) {
    for (let c = 0; c < FOX_GRID[r].length; c++) {
      const ch = FOX_GRID[r][c];
      if (ch === '.') continue;
      const hx = 6 + c * CELL;
      const hy = 6 + r * CELL;
      particles.push({
        hx, hy,
        x: hx, y: hy,
        vx: 0, vy: 0,
        color: COLORS[ch],
        alpha: 1,
        delay: (r * 12 + c) * 0.008
      });
    }
  }

  let pixelState = 'idle'; // idle | scatter | reform
  let pixelTimer = 0;

  function triggerPixelDisintegrate() {
    pixelState = 'scatter';
    pixelTimer = 0;
    particles.forEach((p) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 2.8;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed - 1.2;
      p.alpha = 1;
    });
  }

  function renderPixelFox() {
    ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    const isMoving = foxRunner.classList.contains('moving');
    const bob = isMoving ? Math.sin(performance.now() * 0.022) * 1.6 : 0;

    if (pixelState === 'scatter') {
      pixelTimer += 1;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.alpha = Math.max(0.12, p.alpha - 0.032);
      });
      if (pixelTimer > 26) {
        pixelState = 'reform';
        pixelTimer = 0;
      }
    } else if (pixelState === 'reform') {
      pixelTimer += 1;
      let allHome = true;
      particles.forEach((p) => {
        p.x += (p.hx - p.x) * 0.16;
        p.y += (p.hy - p.y) * 0.16;
        p.alpha = Math.min(1, p.alpha + 0.07);
        if (Math.hypot(p.hx - p.x, p.hy - p.y) > 0.35) allHome = false;
      });
      if (allHome || pixelTimer > 42) {
        particles.forEach((p) => { p.x = p.hx; p.y = p.hy; p.alpha = 1; });
        pixelState = 'idle';
      }
    }

    particles.forEach((p) => {
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      // Píxeles con esquinas ligeramente suavizadas (sin 90° duros)
      const px = p.x;
      const py = p.y + (pixelState === 'idle' ? bob : 0);
      ctx.beginPath();
      ctx.roundRect(px, py, CELL - 0.4, CELL - 0.4, 1.1);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(renderPixelFox);
  }

  foxRunner.addEventListener('click', () => {
    if (currentTheme === 'pixel') {
      triggerPixelDisintegrate();
    } else {
      openWheel();
    }
  });

  // --- 4. SPOTLIGHT + LIGHTBOX + ATAJOS DE TECLADO ---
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
    if (e.key === 'Escape') {
      closeLightbox();
      closeWheel();
    } else if (e.key === 'Tab') {
      e.preventDefault();
      toggleWheel();
    } else if (wheelOverlay.classList.contains('open')) {
      const map = { '1': 'minimal', '2': 'elegante', '3': 'gamer', '4': 'pixel' };
      if (map[e.key]) { applyTheme(map[e.key]); closeWheel(); }
    } else if (isDesktop() && !lightbox.classList.contains('open')) {
      if (e.key === 'ArrowRight') goToScene(lastSceneIdx + 1);
      if (e.key === 'ArrowLeft') goToScene(lastSceneIdx - 1);
    }
  });

  // Inicialización
  const saved = (() => { try { return localStorage.getItem('yastin_portfolio_theme'); } catch { return null; } })();
  applyTheme(saved || 'minimal');
  requestAnimationFrame(animateLoop);
  requestAnimationFrame(renderPixelFox);
})();
