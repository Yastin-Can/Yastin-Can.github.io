/* ==========================================================================
   YASTIN VILLARROEL CANCINO — HORIZONTE CURVO + FOX RUNNER PIXEL ART (v7)
   ========================================================================== */

(() => {
  const THEME_ORDER = ['minimal', 'elegante', 'gamer', 'pixel'];
  const THEME_LABELS = {
    minimal: 'minimalista',
    elegante: 'elegante',
    gamer: 'cyberpunk',
    pixel: 'pixel'
  };

  const root = document.documentElement;
  const viewport = document.getElementById('viewport');
  const scenes = Array.from(document.querySelectorAll('.scene'));
  const navLinks = Array.from(document.querySelectorAll('[data-goto]'));
  const arcTrack = document.getElementById('horizon-ticks');
  const themeLabel = document.getElementById('horizon-label');
  const prevThemeBtn = document.getElementById('theme-prev');
  const nextThemeBtn = document.getElementById('theme-next');
  const horizonSvg = document.getElementById('horizon-svg');
  const prevSceneBtn = document.getElementById('scene-prev');
  const nextSceneBtn = document.getElementById('scene-next');
  const modeToggleBtn = document.getElementById('mode-toggle');
  const runnerCanvas = document.getElementById('fox-runner-canvas');
  const foxHitbox = document.getElementById('fox-hitbox');

  const runner = runnerCanvas && window.createFoxRunner
    ? window.createFoxRunner(runnerCanvas, { arcTrack })
    : null;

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
    if (runner) runner.setTheme(THEME_ORDER[themeIndex], currentMode);
    if (persist) {
      try { localStorage.setItem('yastin_portfolio_mode', currentMode); } catch {}
    }
  }

  if (modeToggleBtn) {
    modeToggleBtn.addEventListener('click', () => {
      applyMode(currentMode === 'dark' ? 'light' : 'dark', true);
    });
  }

  function applyThemeByIndex(idx, immediate = false) {
    themeIndex = ((idx % THEME_ORDER.length) + THEME_ORDER.length) % THEME_ORDER.length;
    const key = THEME_ORDER[themeIndex];
    root.setAttribute('data-theme', key);
    themeLabel.textContent = THEME_LABELS[key];
    if (runner) runner.setTheme(key, currentMode, immediate);
    try { localStorage.setItem('yastin_portfolio_theme', key); } catch {}
  }

  prevThemeBtn.addEventListener('click', () => applyThemeByIndex(themeIndex - 1));
  nextThemeBtn.addEventListener('click', () => applyThemeByIndex(themeIndex + 1));
  themeLabel.addEventListener('click', () => applyThemeByIndex(themeIndex + 1));

  if (foxHitbox && runner) {
    foxHitbox.addEventListener('click', () => runner.triggerJump(true));
  }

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

  // --- SCROLL HORIZONTAL SUAVE (alineado a breakpoint lg: 1024px) + SNAP SUAVE ---
  const isDesktop = () => window.innerWidth >= 1024;
  let targetScrollX = 0;
  let smoothScrollX = 0;
  let lastSceneIdx = 0;
  let snapTimer = null;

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
      clearTimeout(snapTimer);
      snapTimer = setTimeout(() => {
        if (!isDesktop()) return;
        const nearest = Math.round(targetScrollX / window.innerWidth);
        targetScrollX = Math.max(0, Math.min(scenes.length - 1, nearest)) * window.innerWidth;
      }, 220);
    },
    { passive: false }
  );

  function updateWorld(progress) {
    const clamped = Math.max(0, Math.min(1, progress));
    if (runner && runner.setProgress) {
      runner.setProgress(clamped);
    }

    const activeIdx = Math.round(clamped * (scenes.length - 1));
    if (activeIdx !== lastSceneIdx) {
      lastSceneIdx = activeIdx;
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
      updateWorld(smoothScrollX / maxScrollX());
    } else {
      const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      updateWorld(y / maxY);
    }
    requestAnimationFrame(animateLoop);
  }

  // --- COPIAR CORREO EN 1 CLIC ---
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    const emailText = copyEmailBtn.dataset.email || 'yastinvillarroel2005@gmail.com';
    const labelEl = copyEmailBtn.querySelector('.copy-label');
    let copyTimer = null;
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailText);
      } catch {
        const tmp = document.createElement('textarea');
        tmp.value = emailText;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      if (labelEl) labelEl.textContent = '¡Copiado!';
      copyEmailBtn.classList.add('copied');
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        if (labelEl) labelEl.textContent = emailText;
        copyEmailBtn.classList.remove('copied');
      }, 2000);
    });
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
    else if (e.key === ' ' && !lightbox.classList.contains('open') && runner) {
      e.preventDefault();
      runner.triggerJump(true);
    }
    else if (isDesktop() && !lightbox.classList.contains('open')) {
      if (e.key === 'ArrowRight') goToScene(lastSceneIdx + 1);
      if (e.key === 'ArrowLeft') goToScene(lastSceneIdx - 1);
    }
  });

  const savedMode = (() => { try { return localStorage.getItem('yastin_portfolio_mode'); } catch { return null; } })();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyMode(savedMode === 'light' || savedMode === 'dark' ? savedMode : (prefersDark ? 'dark' : 'light'), false);

  const saved = (() => { try { return localStorage.getItem('yastin_portfolio_theme'); } catch { return null; } })();
  const initIdx = THEME_ORDER.indexOf(saved);
  applyThemeByIndex(initIdx >= 0 ? initIdx : 0, true);

  if (window.matchMedia) {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemModeChange = (e) => {
      const manual = (() => { try { return localStorage.getItem('yastin_portfolio_mode'); } catch { return null; } })();
      if (!manual) applyMode(e.matches ? 'dark' : 'light', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onSystemModeChange);
  }

  requestAnimationFrame(animateLoop);
})();
