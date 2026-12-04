/* ==========================================================================
   FOX RUNNER — Motor único (2D Sprite Sheet + Zorro Pixel 48x32)
   4 estilos (minimal | elegante | gamer | pixel) × 2 modos (light | dark)
   ========================================================================== */

(() => {
  // 6 frames 48x32 del zorro pixel-art con proporciones reales (derivados 1:1 del ciclo de galope)
  // '.' transparente | O pelaje | H brillo | S sombra | W crema | D patas/orejas | E ojo/nariz
  const PIXEL_FOX_RUN = [
    // Frame 0
    [
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '.......................................O........',
      '.......................................HE.......',
      '......................................SHS.......',
      '......................................OHOE......',
      '.....................................EOHOOO.....',
      '....................................OOOOOOO.....',
      '...................................SOOOOHOOO....',
      '.................................SOOOSHHWHHHHS..',
      '...............SOOOOOOOOOOOOOOOOOOOOOOHHWWWWW...',
      '............SOOOOOOOOOOOOOOOOOOOOOOOOOHW........',
      '..W.......OOOOOOOSSOOOOOOOOOOOOOOOOOOHW.........',
      '..WWWWWHOOOOOOOOSSOOOOOOOOOOOOOOOOOOOHW.........',
      '..WWWWHHOOOOOOSS.OOOOOOHHHHOOOOOOOOOOH..........',
      '...WWWWHOOOOOSS..OOOOOSSSOWHHHOOOOOOOO..........',
      '...WWWHOOOOSS...OOOOOSSSSS..WWHHHHOOOO..........',
      '....WWHOSSSS..SOOOOOS.SSSS....WOHH.OOO..........',
      '.......SS....DDSOOO...SSS......SS..OOOS.........',
      '............DD........SSS......DD...SODD........',
      '...........DD.........SS.......D......DDD.......',
      '...........D..........DD......DD.......DDD......',
      '..........DD..........DD......D..........DD.....',
      '..........D............DD...DD............DDD...',
      '........................DD..D..............DDD..',
      '.........................DD.....................',
      '................................................',
      '................................................'
    ],
    // Frame 1
    [
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '......................................OE........',
      '.....................................EHS........',
      '.....................................EHS........',
      '.....................................OHS........',
      '.....................OOOOOOOS.......OOHOOO......',
      '...................OOOOOOOOOOOS....OOOOOOO......',
      '.................OOOOOOOOOOOOOOOOOOOOOOOOOO.....',
      '...............OOOOOOOOOOOOOOOOOOOOOSHHHHHHHE...',
      '..............OOOSOOOOOOOOOOOOOOOOOOOHWWWWWH....',
      '.............OOOOSSOOOOOOHHOOOOOOOOHHWW.........',
      '...........OOOOOS.DSOOOOOOHHOOOOOOHWW...........',
      '...WWWW.OOOOOOOSS...SOOOOOWHHOOOOOHW............',
      '...WHWWWHOOOOOOS.....SOOOO.WHOOOOHWW............',
      '....WWWWHOOOOSS......SSOO...SOOSHOS.............',
      '....WWWWHOOOSS........SOO....OOSDSSD............',
      '.....WHHOSSSS.........SSS......DDDSDDD..........',
      '.......HHSS...........SDD.......DD...DD.........',
      '......................DDDDD.....DD....DD........',
      '......................DD..DDD..DD......DD.......',
      '.......................DD...D..D................',
      '........................D.......................',
      '........................DDD.....................',
      '................................................',
      '................................................'
    ],
    // Frame 2
    [
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................OE..............',
      '...............................EHS..............',
      '...............................EHO..............',
      '..............................SOOS..............',
      '..............................OOHOO.............',
      '.................OOOOOOO.....OOOOOOO............',
      '...............OOOOOOOOOO...SOOOOOSOO...........',
      '..............OOOOOOOOOOOOOOOOSHHHHHHH..........',
      '.............OOOOOOOOOOOOOOOOOOHWWWWWW..........',
      '............OOOOOOOOOOOOOOOOOOHHW...............',
      '...........OOSOOOOOOOOOOOOOOOOHW................',
      '..........OOOSOOOOOOOHOOOOOOOHWW................',
      '..........OOOSSOOOOOOOHHOOOOHHH.................',
      '..........OOOS..SOOOOSHOOOOOHWW.................',
      '..........OOOSS..SOOSSSOOOOHH...................',
      '..........OOOOS...OOS.OOSSO.....................',
      '..........OOOOOS.DSS..OODDD.....................',
      '..........SOOOOS.DSDD.DD.DD.....................',
      '...........OOOOS.DDDDDDD..D.....................',
      '...........HHHHO...DDDDDDDD.....................',
      '...........WWHHH....DDDDD.......................',
      '..........HWWWWW.....DDD........................',
      '..........WWWHH......D..........................',
      '..........WWWO.......DD.........................',
      '................................................',
      '................................................'
    ],
    // Frame 3
    [
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '.....................................EHE........',
      '.....................................EHS........',
      '....................................SOHS........',
      '....................................OOHOO.......',
      '....................................OOOOOO......',
      '.....................SOOOO.........OOOOOEO......',
      '.................SOOOOOOOOOOOO....OOOHHHHHOO....',
      '...............OOOOOOOOOOOOOOOOOOOOOSHHWWWHHE...',
      '.............OOOOOSOOOOOOOOOOOOOOOOOHHWW........',
      '............OOOOSSOOOOOOOOOOOOOOOOOHHW..........',
      '..........SOOOOOS.OOOOOOHHOOOOOOOOOHWW..........',
      '.........OOOOOOS..OOOOOSSOHHOOOOOOOHW...........',
      '...WWWWWHOOOOOSD..OOOOOSSSWHHOOOOOHHW...........',
      '...WWWWWHHOOOSSDDOOOOOSSS...HOOOOHHW............',
      '....WWWWHHOOSS.DDSOSSSSS....OOOSOW..............',
      '.....HHWHHSSS..D....DD......OOSSS...............',
      '......WWHOS...DD....DD......OS.DD...............',
      '..............DD.....DD....DD...DD..............',
      '.............DD.......DD...DD...DD..............',
      '.............DD.......DD..DD..DDD...............',
      '.......................D..D...D.................',
      '..........................D.....................',
      '..........................D.....................',
      '..........................D.....................',
      '................................................',
      '................................................'
    ],
    // Frame 4
    [
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '.....................................OE.........',
      '....................................EHS.........',
      '....................................SHS.........',
      '...................................OOOS.........',
      '...................................OOOOO........',
      '.......................OO.........OOOOOSO.......',
      '...................SOOOOOOOOO....OOOOHHOOO......',
      '.................OOOOOOOOOOOOOOOOOOSHHHHHHH.....',
      '...............OOOOOOOOOOOOOOOOOOOOOHWWWWWW.....',
      '.............SOOOSOOOOOOOOOOOOOOOOOHHW..........',
      '............OOOOSSOOOOOOOOOOOOOOOOHHW...........',
      '...........OOOOOS.SOOOOOOHOOOOOOOOHWW...........',
      '..........OOOOOSS..SOOOOOSHHSOOOOHWW............',
      '.........OOOOOOS....SOOOSSWOOOOOOHW.............',
      '.......WWHOOOOS......SOOS..SOOOHHW..............',
      '....WWWWHHHOOSS......OSD....OSSSD...............',
      '....WWWWWHOOSS......DSD.....DD.SDD..............',
      '.....WWWWHOSS.......DDDDDD...DD..DD.............',
      '......HWHHHS.........DDDDDD..DD..DD.............',
      '.......................DD.DDDDD.DD..............',
      '........................D..DD...D...............',
      '................................................',
      '................................................',
      '................................................',
      '................................................'
    ],
    // Frame 5
    [
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '.......................................OE.......',
      '......................................EHS.......',
      '......................................SHE.......',
      '.....................................SOHOO......',
      '.....................................OOOOOO.....',
      '....................................OOOOOSO.....',
      '...................................OOOHHHHHOO...',
      '.....................OOOOOOS....OOOOOSHWWWWHHS..',
      '..............SOOOOOOOOOOOOOOOOOOOOOOHHHW.......',
      '............OOOOOOSOOOOOOOOOOOOOOOOOHHHW........',
      '..........OOOOOOSSOOOOOOOOOOOOOOOOOOHWW.........',
      '..WWWWWHOOOOOOOSSSOOOOOOOOOOOOOOOOOOHWW.........',
      '..WWWWHHOOOOOOSS.OOOOOOOHHHHOOOOOOOHHW..........',
      '...WWWHHOOOOOSS..OOOOOSSSS.WHHHOOOOWHH..........',
      '...WWHHHOOOSSD..SOOOOSSSSS...WOOOOHOSS..........',
      '....WHHHSSSS...SOOOO..SSS.....OOS..SSS..........',
      '.......OS....DDDOOS...SSS.....OO...SSS..........',
      '.............DD.......SS......DD.....DD.........',
      '............DD........SS.....DD.......DD........',
      '............D.........DD.....DD........DD.......',
      '...........DD.........DD.....D..........DD......',
      '..........DD...........DD....D...........DD.....',
      '........................DD...D............DD....',
      '.........................DD..DD.................',
      '................................................',
      '................................................'
    ]
  ];

  // Máscara 24x16 (bloques 2x2 píxeles del sprite = 4x4 px en pantalla) para la transición
  // exclusiva al entrar o salir del estilo 'pixel'.
  const MASK_COLS = 24;
  const MASK_ROWS = 16;
  const MASK_COUNT = MASK_COLS * MASK_ROWS;
  const MASK_ORDER = Array.from({ length: MASK_COUNT }, (_, index) => index);
  let maskSeed = 0xF04F;
  for (let i = MASK_ORDER.length - 1; i > 0; i--) {
    maskSeed = (maskSeed * 1664525 + 1013904223) >>> 0;
    const swapIndex = maskSeed % (i + 1);
    [MASK_ORDER[i], MASK_ORDER[swapIndex]] = [MASK_ORDER[swapIndex], MASK_ORDER[i]];
  }
  const MASK_RANK = new Uint16Array(MASK_COUNT);
  MASK_ORDER.forEach((cellIndex, rank) => { MASK_RANK[cellIndex] = rank; });

  // 3 obstáculos base compartidos (0: roca/bloque, 1: pilar/tronco, 2: pincho/prisma).
  // En 'pixel' se dibujan con estas 3 matrices 8-bit; en los otros 3 estilos
  // son exactamente los mismos 3 objetos cambiando solo su apariencia.
  const PIXEL_OBSTACLES = [
    // 0: Bloque / roca
    [
      '..33333333..',
      '.3111111113.',
      '311222111113',
      '312211113313',
      '311111133313',
      '311111333333',
      '333333333333'
    ],
    // 1: Pilar / tronco
    [
      '333333333333',
      '322111111333',
      '322111111333',
      '333333333333',
      '.3221111333.',
      '.3221111333.',
      '.3221111333.',
      '.3221111333.'
    ],
    // 2: Pincho / prisma
    [
      '.....22.....',
      '....3223....',
      '...312213...',
      '..31122113..',
      '.3113223113.',
      '311332233113',
      '333333333333'
    ]
  ];

  // Paletas por estilo × modo (zorro + obstáculos + polvo)
  const PALETTES = {
    minimal: {
      light: {
        obs: { '1': '#6e6a63', '2': '#d95d24', '3': '#262421' },
        dust: 'rgba(217, 93, 36, 0.55)',
        shadow: 'rgba(17, 17, 17, 0.22)'
      },
      dark: {
        obs: { '1': '#7c7972', '2': '#f07238', '3': '#d4d0c7' },
        dust: 'rgba(240, 114, 56, 0.6)',
        shadow: 'rgba(0, 0, 0, 0.45)'
      }
    },
    elegante: {
      dark: {
        obs: { '1': '#2d2622', '2': '#e5c07b', '3': '#8f7240' },
        dust: 'rgba(229, 192, 123, 0.55)',
        shadow: 'rgba(0, 0, 0, 0.5)'
      },
      light: {
        obs: { '1': '#d8cbb8', '2': '#9a6e27', '3': '#4a3d31' },
        dust: 'rgba(154, 110, 39, 0.5)',
        shadow: 'rgba(29, 24, 21, 0.2)'
      }
    },
    gamer: {
      dark: {
        obs: { '1': '#151e3d', '2': '#00f5d4', '3': '#a855f7' },
        dust: 'rgba(0, 245, 212, 0.65)',
        shadow: 'rgba(0, 245, 212, 0.22)'
      },
      light: {
        obs: { '1': '#dce6f5', '2': '#008b7d', '3': '#6d28d9' },
        dust: 'rgba(0, 139, 125, 0.55)',
        shadow: 'rgba(11, 18, 36, 0.2)'
      }
    },
    pixel: {
      dark: {
        fox: { O: '#ff9f1c', H: '#ffd166', S: '#d96b14', W: '#faf6eb', D: '#5c2e18', E: '#0f0d18' },
        obs: { '1': '#2ec4b6', '2': '#ff9f1c', '3': '#0d0d1a' },
        dust: 'rgba(255, 159, 28, 0.72)',
        shadow: 'rgba(9, 9, 20, 0.45)'
      },
      light: {
        fox: { O: '#e87a14', H: '#ffb74d', S: '#b85609', W: '#fffaf0', D: '#2a1e26', E: '#11101d' },
        obs: { '1': '#2a9d8f', '2': '#d96b0b', '3': '#1c1b2e' },
        dust: 'rgba(217, 107, 11, 0.62)',
        shadow: 'rgba(28, 27, 46, 0.22)'
      }
    }
  };

  const CANVAS_W = 820;
  const CANVAS_H = 220;
  const ARC_OFFSET_Y = CANVAS_H - 82; // 138px (espacio libre superior para que nunca se corte al saltar)

  function arcYAt(x) {
    const t = Math.max(0, Math.min(1, (x - 10) / 800));
    const u = 1 - t;
    const ySvg = u * u * 82 + 2 * u * t * -42 + t * t * 82;
    return ARC_OFFSET_Y + ySvg;
  }

  function arcAngleAt(x) {
    const t = Math.max(0, Math.min(1, (x - 10) / 800));
    const dy = 248 * (2 * t - 1);
    return Math.atan2(dy, 800);
  }

  function createFoxRunner(canvas, options = {}) {
    const ctx = canvas.getContext('2d');
    const arcTrack = options.arcTrack || null;
    const reducedMotionMQ = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

    let theme = 'minimal';
    let mode = 'light';
    let facing = 1;

    // Mapa determinista acoplado al scroll (4 paradas en 0, 800, 1600, 2400)
    const WORLD_SPAN = 2400;
    let worldX = 0;
    let targetWorldX = 0;
    let isMoving = false;
    let idleTime = 0;

    // 6 obstáculos fijos ubicados ENTRE escenas (zonas seguras en 0, 800, 1600, 2400)
    const MAP_OBSTACLES = [
      { worldX: 280, variant: 0 },
      { worldX: 520, variant: 1 },
      { worldX: 1080, variant: 2 },
      { worldX: 1320, variant: 0 },
      { worldX: 1880, variant: 1 },
      { worldX: 2120, variant: 2 }
    ].map((item) => ({
      ...item,
      sprite: PIXEL_OBSTACLES[item.variant]
    }));

    // Dimensiones unificadas 1:1 entre zorro ilustrado (96x64) y zorro pixel (48x32 * 2 = 96x64)
    const FOX_X = 410;
    const FOX_DRAW_W = 96;
    const FOX_DRAW_H = 64;
    const PIXEL_FOX_SCALE = 2;
    const OBS_SCALE = 2.2;

    let foxJumpY = 0;
    let foxVy = 0;
    let isJumping = false;
    let runFrameAcc = 0;
    let pixelTransition = null; // Solo activo al entrar o salir de 'pixel'

    const particles = [];

    function getPalette(forTheme = theme, forMode = mode) {
      const tPal = PALETTES[forTheme] || PALETTES.minimal;
      return tPal[forMode] || tPal.dark || tPal.light;
    }

    function spawnParticles(x, y, count, burst = false, customColor = null) {
      const pal = getPalette();
      const color = customColor || pal.dust;
      for (let i = 0; i < count; i++) {
        const angle = burst ? Math.random() * Math.PI * 2 : Math.PI + (Math.random() - 0.5) * 0.9;
        const speed = burst ? 1.3 + Math.random() * 2.9 : 0.7 + Math.random() * 1.4;
        particles.push({
          x,
          y,
          vx: (burst ? Math.cos(angle) * speed : -facing * Math.abs(Math.cos(angle)) * speed),
          vy: burst ? Math.sin(angle) * speed - 1.1 : -0.4 - Math.random() * 1.1,
          size: burst ? 3.5 : 2.5,
          life: 1,
          decay: burst ? 0.034 : 0.045,
          color,
          pixelated: burst || theme === 'pixel'
        });
      }
    }

    // Precarga de sprite sheets 2D ilustrados (6 frames x 192x128) para minimal, elegante y gamer
    const SHEET_FRAME_W = 192;
    const SHEET_FRAME_H = 128;
    const SHEET_FRAME_COUNT = 6;
    const spriteSheets = {};
    ['minimal', 'elegante', 'gamer'].forEach((name) => {
      const img = new Image();
      img.src = `./assets/fox-run-${name}.png?v=19`;
      spriteSheets[name] = img;
    });

    // Mismos 3 obstáculos base cambiando solo de apariencia según el estilo
    function drawSmoothObstacle(ob, pal) {
      const c1 = pal.obs['1'];
      const c2 = pal.obs['2'];
      const c3 = pal.obs['3'];
      const strokeCol = theme === 'minimal' ? c3 : c2;
      const radius = theme === 'gamer' ? 2 : (theme === 'elegante' ? 3 : 6);

      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.fillStyle = c1;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = theme === 'elegante' ? 1.5 : 1.7;

      if (theme === 'gamer') {
        ctx.shadowColor = c2;
        ctx.shadowBlur = mode === 'dark' ? 8 : 3;
      } else if (theme === 'elegante' && mode === 'dark') {
        ctx.shadowColor = 'rgba(229, 192, 123, 0.35)';
        ctx.shadowBlur = 5;
      }

      if (ob.variant === 0) {
        ctx.beginPath();
        ctx.roundRect(-12, -15, 24, 15, [radius + 3, radius + 3, 2, 2]);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.roundRect(-7, -11, 14, 3, 2);
        ctx.fill();
      } else if (ob.variant === 1) {
        ctx.beginPath();
        ctx.roundRect(-8, -20, 16, 20, [radius, radius, 1, 1]);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.roundRect(-10, -21, 20, 3.5, 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(-11, 0);
        ctx.lineTo(0, -21);
        ctx.lineTo(11, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = c3;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -17);
        ctx.lineTo(0, -3);
        ctx.stroke();
      }

      ctx.restore();
    }

    // Textura sutil sobre la curva del arco acorde a cada estilo (acoplada a worldX)
    function drawTerrainAccent(pal) {
      const spacing = theme === 'pixel' ? 28 : 56;
      const offset = ((worldX % spacing) + spacing) % spacing;
      ctx.save();
      for (let x = 24 - offset; x < CANVAS_W - 24; x += spacing) {
        if (x < 22 || x > CANVAS_W - 22) continue;
        const y = arcYAt(x);
        const ang = arcAngleAt(x);
        ctx.save();
        ctx.translate(x, y + 1);
        ctx.rotate(ang);

        if (theme === 'pixel') {
          ctx.fillStyle = pal.obs['1'];
          ctx.fillRect(-5, -2, 10, 3);
          ctx.fillStyle = pal.obs['2'];
          ctx.fillRect(-3, -3, 6, 2);
        } else if (theme === 'gamer') {
          ctx.fillStyle = pal.obs['2'];
          ctx.globalAlpha = 0.8;
          if (mode === 'dark') {
            ctx.shadowColor = pal.obs['2'];
            ctx.shadowBlur = 6;
          }
          ctx.fillRect(-4, -1.5, 8, 2.5);
        } else if (theme === 'elegante') {
          ctx.fillStyle = pal.obs['2'];
          ctx.globalAlpha = 0.75;
          ctx.beginPath();
          ctx.moveTo(0, -3.5);
          ctx.lineTo(3.5, 0);
          ctx.lineTo(0, 3.5);
          ctx.lineTo(-3.5, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = pal.obs['2'];
          ctx.globalAlpha = 0.45;
          ctx.beginPath();
          ctx.roundRect(-4, -1.5, 8, 2.5, 1.5);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.restore();
    }

    // Micro-guiño sutil y distinto por estilo cuando el zorro está en reposo (sin distraer)
    function drawIdleDetail(pal, groundY, now) {
      const t = now * 0.0022;
      ctx.save();
      if (theme === 'elegante') {
        // Pequeño destello dorado suave flotando cerca de la cabeza
        const sx = FOX_X + facing * 34;
        const sy = groundY - 46 + Math.sin(t) * 2.5;
        const alpha = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.4));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pal.obs['2'];
        ctx.beginPath();
        ctx.moveTo(sx, sy - 4.5);
        ctx.quadraticCurveTo(sx, sy, sx + 4.5, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy + 4.5);
        ctx.quadraticCurveTo(sx, sy, sx - 4.5, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy - 4.5);
        ctx.fill();
      } else if (theme === 'gamer') {
        // Pulso holográfico muy sutil en el suelo bajo el zorro
        const pulse = 0.5 + 0.5 * Math.sin(t * 2);
        ctx.strokeStyle = pal.obs['2'];
        ctx.globalAlpha = 0.18 + 0.22 * pulse;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(FOX_X, groundY - 1, 28 + pulse * 6, 3.5 + pulse * 1.2, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (theme === 'pixel' && idleTime > 180) {
        // Diminuta 'z' 8-bit flotando suave tras unos segundos de calma
        const zx = Math.round(FOX_X + facing * 28);
        const zy = Math.round(groundY - 56 - ((t * 5) % 10));
        const alpha = 1 - ((t * 5) % 10) / 10;
        ctx.globalAlpha = alpha * 0.85;
        ctx.fillStyle = pal.obs['2'];
        // Letra 'z' pixelada 5x5 (escala 2px)
        const z = ['1111', '..1.', '.1..', '1111'];
        for (let r = 0; r < z.length; r++) {
          for (let c = 0; c < z[r].length; c++) {
            if (z[r][c] === '1') ctx.fillRect(zx + c * 2, zy + r * 2, 2, 2);
          }
        }
      }
      ctx.restore();
    }

    function triggerJump(strong = false) {
      if (isJumping) return;
      isJumping = true;
      foxVy = strong ? -7.6 : -6.6;
      const groundY = arcYAt(FOX_X);
      spawnParticles(FOX_X, groundY - 2, strong ? 9 : 5, false);
    }

    function triggerPixelBurst(forMode = mode) {
      const groundY = arcYAt(FOX_X);
      const pixelDust = getPalette('pixel', forMode).dust;
      spawnParticles(FOX_X, groundY - 24, 20, true, pixelDust);
    }

    function isPixelBlockVisible(row, col, rows, cols) {
      if (!pixelTransition) return true;
      const mr = Math.min(MASK_ROWS - 1, Math.floor((row * MASK_ROWS) / rows));
      const mc = Math.min(MASK_COLS - 1, Math.floor((col * MASK_COLS) / cols));
      const rank = MASK_RANK[mr * MASK_COLS + mc];
      const cutoff = Math.floor(pixelTransition.progress * MASK_COUNT);
      return pixelTransition.phase === 'out' ? rank >= cutoff : rank < cutoff;
    }

    function clipSmoothFoxByPixels(left, top, width, height) {
      if (!pixelTransition) return;
      const cutoff = Math.floor(pixelTransition.progress * MASK_COUNT);
      const first = pixelTransition.phase === 'out' ? cutoff : 0;
      const last = pixelTransition.phase === 'out' ? MASK_COUNT : cutoff;
      const cellW = width / MASK_COLS;
      const cellH = height / MASK_ROWS;
      ctx.beginPath();
      for (let i = first; i < last; i++) {
        const idx = MASK_ORDER[i];
        const r = Math.floor(idx / MASK_COLS);
        const c = idx % MASK_COLS;
        ctx.rect(left + c * cellW, top + r * cellH, Math.ceil(cellW), Math.ceil(cellH));
      }
      ctx.clip();
    }

    function drawPixelMatrix(grid, colorMap, x, y, scale, flipX = false, useTransitionMask = false) {
      const rows = grid.length;
      const cols = grid[0].length;
      ctx.save();
      ctx.translate(x, y);
      if (flipX) ctx.scale(-1, 1);
      const startX = -Math.round((cols * scale) / 2);
      const startY = -Math.round(rows * scale);
      for (let r = 0; r < rows; r++) {
        const row = grid[r];
        for (let c = 0; c < cols; c++) {
          const ch = row[c];
          if (ch === '.' || (useTransitionMask && !isPixelBlockVisible(r, c, rows, cols))) continue;
          const col = colorMap[ch];
          if (!col) continue;
          ctx.fillStyle = col;
          const x0 = Math.round(startX + c * scale);
          const x1 = Math.round(startX + (c + 1) * scale);
          const y0 = Math.round(startY + r * scale);
          const y1 = Math.round(startY + (r + 1) * scale);
          ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        }
      }
      ctx.restore();
    }

    let lastTime = performance.now();

    function tick(now) {
      const elapsedFrames = (now - lastTime) / 16.667;
      const dt = Number.isFinite(elapsedFrames) ? Math.min(2.2, Math.max(0, elapsedFrames)) : 0;
      if (Number.isFinite(now)) lastTime = now;

      const reduced = reducedMotionMQ && reducedMotionMQ.matches;

      // Avance de la animación de pixelado (SOLO activa al entrar o salir de 'pixel')
      if (pixelTransition) {
        pixelTransition.progress = Math.min(1, pixelTransition.progress + dt / 18);
        if (pixelTransition.progress >= 1) {
          if (pixelTransition.phase === 'out') {
            theme = pixelTransition.targetTheme;
            mode = pixelTransition.targetMode;
            pixelTransition.phase = 'in';
            pixelTransition.progress = 0;
            triggerPixelBurst(mode);
          } else {
            pixelTransition = null;
          }
        }
      }

      const pal = getPalette();

      // Desplazamiento determinista del mapa acoplado al scroll del usuario
      const prevWorldX = worldX;
      const diffWorld = targetWorldX - worldX;
      if (Math.abs(diffWorld) > 0.15) {
        worldX += diffWorld * Math.min(1, 0.28 * dt);
      } else {
        worldX = targetWorldX;
      }
      const deltaWorld = worldX - prevWorldX;
      const speed = Math.abs(deltaWorld) / Math.max(0.25, dt);

      if (!reduced && speed > 0.35) {
        isMoving = true;
        idleTime = 0;
        facing = deltaWorld >= 0 ? 1 : -1;
        runFrameAcc = (runFrameAcc + Math.min(0.55, 0.12 + speed * 0.042) * dt) % SHEET_FRAME_COUNT;
        if (!isJumping && Math.random() < 0.16 * dt) {
          spawnParticles(FOX_X - facing * 22, arcYAt(FOX_X) - 3, 1, false);
        }
      } else {
        isMoving = false;
        idleTime += dt;
      }

      if (arcTrack) {
        arcTrack.style.strokeDashoffset = `${worldX * 0.65}px`;
      }

      // Detección de obstáculos fijos del mapa al desplazarse (nunca en las paradas)
      if (!reduced && isMoving && !isJumping) {
        for (const ob of MAP_OBSTACLES) {
          const screenX = FOX_X + (ob.worldX - worldX);
          const distAhead = (screenX - FOX_X) * facing;
          if (distAhead > 24 && distAhead < 78) {
            triggerJump(false);
            break;
          }
        }
      }

      // La gravedad siempre completa el aterrizaje aunque el usuario frene el scroll a mitad de salto
      if (isJumping) {
        foxJumpY += foxVy * dt;
        foxVy += 0.46 * dt;
        if (foxJumpY >= 0) {
          foxJumpY = 0;
          foxVy = 0;
          isJumping = false;
          spawnParticles(FOX_X, arcYAt(FOX_X) - 2, 4, false);
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.05 * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) particles.splice(i, 1);
      }

      // --- RENDER ---
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      const isPixelTheme = theme === 'pixel';
      ctx.imageSmoothingEnabled = !isPixelTheme;
      if (!isPixelTheme) ctx.imageSmoothingQuality = 'high';

      // 0. Acabado sutil del terreno sobre el arco
      drawTerrainAccent(pal);

      // 1. Obstáculos fijos del mapa (persisten y solo cambian de apariencia al cambiar de estilo)
      for (const ob of MAP_OBSTACLES) {
        const screenX = FOX_X + (ob.worldX - worldX);
        if (screenX < 24 || screenX > CANVAS_W - 24) continue;
        const oy = arcYAt(screenX);
        const ang = arcAngleAt(screenX);
        ctx.save();
        ctx.translate(screenX, oy - 1);
        ctx.rotate(ang);
        if (isPixelTheme) {
          drawPixelMatrix(ob.sprite, pal.obs, 0, 0, OBS_SCALE, false, false);
        } else {
          drawSmoothObstacle(ob, pal);
        }
        ctx.restore();
      }

      // 2. Sombra del zorro
      const groundY = arcYAt(FOX_X);
      const shadowScale = Math.max(0.45, 1 + foxJumpY / 68);
      ctx.fillStyle = pal.shadow;
      ctx.beginPath();
      ctx.ellipse(FOX_X, groundY - 1, 28 * shadowScale, 3.5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3. Partículas
      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        if (p.pixelated || isPixelTheme) {
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // 4. Zorro (en reposo: pose idle tranquila + respiración 1px; al desplazarse: galope + salto)
      let frameIdx;
      let tilt = 0;
      let idleBreathY = 0;
      if (reduced) {
        frameIdx = 0;
      } else if (isJumping) {
        frameIdx = foxVy < 0.6 ? 4 : 0;
        tilt = foxVy < 0.6 ? -0.14 : 0.08;
      } else if (isMoving) {
        frameIdx = Math.floor(runFrameAcc) % SHEET_FRAME_COUNT;
      } else {
        frameIdx = 0;
        idleBreathY = Math.sin(now * 0.0028) * 1.1;
      }

      const sheet = !isPixelTheme ? spriteSheets[theme] : null;
      if (!isPixelTheme && sheet && sheet.complete && sheet.naturalWidth > 0) {
        ctx.save();
        ctx.translate(FOX_X, groundY + foxJumpY + idleBreathY + 3);
        if (facing < 0) ctx.scale(-1, 1);
        if (tilt !== 0) ctx.rotate(tilt);

        if (mode === 'dark' && theme === 'gamer') {
          ctx.shadowColor = 'rgba(0, 245, 212, 0.45)';
          ctx.shadowBlur = 9;
        } else if (mode === 'dark' && theme === 'elegante') {
          ctx.shadowColor = 'rgba(229, 192, 123, 0.35)';
          ctx.shadowBlur = 7;
        }

        clipSmoothFoxByPixels(-FOX_DRAW_W / 2, -FOX_DRAW_H, FOX_DRAW_W, FOX_DRAW_H);
        ctx.drawImage(
          sheet,
          frameIdx * SHEET_FRAME_W,
          0,
          SHEET_FRAME_W,
          SHEET_FRAME_H,
          -FOX_DRAW_W / 2,
          -FOX_DRAW_H,
          FOX_DRAW_W,
          FOX_DRAW_H
        );
        ctx.restore();
      } else {
        const pixelColors = PALETTES.pixel[mode] ? PALETTES.pixel[mode].fox : PALETTES.pixel.dark.fox;
        const pFrame = PIXEL_FOX_RUN[frameIdx];
        drawPixelMatrix(
          pFrame,
          pixelColors,
          FOX_X,
          Math.round(groundY + foxJumpY + Math.round(idleBreathY) + 3),
          PIXEL_FOX_SCALE,
          facing < 0,
          true
        );
      }

      // 5. Micro-guiño en reposo según estilo
      if (!isMoving && !isJumping && !reduced && idleTime > 20) {
        drawIdleDetail(pal, groundY, now);
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);

    return {
      setTheme(nextTheme, nextMode, immediate = false) {
        const targetTheme = nextTheme || theme;
        const targetMode = nextMode || mode;
        const reduced = reducedMotionMQ && reducedMotionMQ.matches;

        // Si se pide aplicar de inmediato (carga inicial) o solo cambia modo claro/oscuro
        if (immediate || targetTheme === theme) {
          if (immediate) pixelTransition = null;
          theme = targetTheme;
          mode = targetMode;
          if (pixelTransition) pixelTransition.targetMode = targetMode;
          return;
        }

        const involvesPixel = theme === 'pixel' || targetTheme === 'pixel';

        // El mapa determinista y sus obstáculos nunca se reinician al cambiar de estilo.
        // SOLO animar desintegración/armado por píxeles cuando entramos a 'pixel' o salimos de 'pixel'.
        if (involvesPixel && !reduced) {
          pixelTransition = {
            phase: 'out',
            progress: 0,
            targetTheme,
            targetMode
          };
          triggerPixelBurst(targetMode);
        } else {
          pixelTransition = null;
          theme = targetTheme;
          mode = targetMode;
        }
      },
      setProgress(progress) {
        if (Number.isFinite(progress)) {
          const clamped = Math.max(0, Math.min(1, progress));
          targetWorldX = clamped * WORLD_SPAN;
        }
      },
      triggerJump
    };
  }

  window.createFoxRunner = createFoxRunner;
})();
