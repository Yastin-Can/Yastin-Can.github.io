/* ==========================================================================
   FOX RUNNER v20 — Terreno T1 (Planeta + Paralaje) & Descanso D1 (0-5s) + D2 (>5s)
   4 estilos (minimal | elegante | gamer/cyberpunk | pixel) × 2 modos (light | dark)
   ========================================================================== */

(() => {
  // 6 frames 48x32 de carrera (proporciones reales 1:1)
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

  // 2 frames 48x32 de descanso: Frame 0 = sentado atento (0-5s), Frame 1 = bolita durmiendo (>5s)
  const PIXEL_FOX_IDLE = [
    // Frame 0
    [
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '.............................OH.H...............',
      '.............................HHEH...............',
      '............................EHHSH...............',
      '............................EHOOOO..............',
      '............................OOOOEO..............',
      '...........................OOOHHHOOS............',
      '...........................OOHWWWWWW............',
      '...........................OOHWWH...............',
      '...........................OOHWWW...............',
      '..........................OOOHWWW...............',
      '..........................OOOOWWW...............',
      '.........................OOOOOHWW...............',
      '........................OOOOOOOWW...............',
      '......................OOOOOOOOHWH...............',
      '......................OOOOOOOOHH................',
      '.....................OOOOOOSOOHH................',
      '.....................OOOOOSSOHO.................',
      '....................OOOOOSHOOOO.................',
      '....................OOOOOHHOHSO.................',
      '....................OOOOOHSOOSS.................',
      '.............OOOOOO.OOOOOOSOSSS.................',
      '............OOOSSSOOOOOOOSO.SSD.................',
      '............OOOOOOHWWWOSSD..SSD.................',
      '............SOOOOHWWWWWHSSDD.SDDD...............',
      '............DSSOOHWWWWWW.....SD.................',
      '.............DSSSSHWWWHW........................',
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
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '................................................',
      '............................HH..................',
      '............................HH..................',
      '..................HHHHHHHHHHHHH.................',
      '...............OOOOOOOOOOOOOOOOO................',
      '..............OOOOOOOOOOOOOOOOOOOOOOO...........',
      '.............OOOOOOOOOOOOOOOOOOOOOOOO...........',
      '............OOOOOOOOOOOOOOOOOOOOOOOOO...........',
      '...........OOOOOOOOOOOOOOOOOOOOEEOOO............',
      '...........OOOOOOOOOOOOOOOOOOOOOOOO.............',
      '...........OOOOOOOOOOOOOOOOOOOOOOOO.............',
      '...........OOOOOOOSSSSOOOOOOOOOOOOO.............',
      '...........OOOOOOOOOOOSSSSSWOOOOOOO.............',
      '...........OOOOOOOOOOOOOOOOWWWW.................',
      '...........SSSSSSSSSSSSSSSWWWWWW................',
      '............SSSSSSSSSSSSSSWWWWW.................',
      '..............SSSSSSSSSSSSSWWW..................',
      '................SSSSSSSSSSWW....................',
      '................................................',
      '................................................'
    ]
  ];

  // Máscara 24x16 (bloques 4x4 px en pantalla) para la transición exclusiva al entrar/salir de 'pixel'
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

  // 3 obstáculos base compartidos que solo cambian de apariencia según el estilo
  const PIXEL_OBSTACLES = [
    [
      '..33333333..',
      '.3111111113.',
      '311222111113',
      '312211113313',
      '311111133313',
      '311111333333',
      '333333333333'
    ],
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

  // Paletas por estilo × modo (zorro pixel, obstáculos, superficie del planeta y paralaje)
  const PALETTES = {
    minimal: {
      light: {
        obs: { '1': '#6e6a63', '2': '#d95d24', '3': '#262421' },
        rim: '#1f1d1b',
        subRim: 'rgba(217, 93, 36, 0.35)',
        parallax: 'rgba(217, 93, 36, 0.13)',
        parallaxAlt: 'rgba(31, 29, 27, 0.08)',
        dust: 'rgba(217, 93, 36, 0.55)',
        shadow: 'rgba(17, 17, 17, 0.2)'
      },
      dark: {
        obs: { '1': '#7c7972', '2': '#f07238', '3': '#d4d0c7' },
        rim: '#f07238',
        subRim: 'rgba(244, 244, 239, 0.22)',
        parallax: 'rgba(240, 114, 56, 0.16)',
        parallaxAlt: 'rgba(244, 244, 239, 0.08)',
        dust: 'rgba(240, 114, 56, 0.6)',
        shadow: 'rgba(0, 0, 0, 0.45)'
      }
    },
    elegante: {
      dark: {
        obs: { '1': '#2d2622', '2': '#e5c07b', '3': '#8f7240' },
        rim: '#e5c07b',
        subRim: 'rgba(229, 192, 123, 0.32)',
        parallax: 'rgba(229, 192, 123, 0.16)',
        parallaxAlt: 'rgba(247, 241, 232, 0.08)',
        dust: 'rgba(229, 192, 123, 0.55)',
        shadow: 'rgba(0, 0, 0, 0.5)'
      },
      light: {
        obs: { '1': '#d8cbb8', '2': '#9a6e27', '3': '#4a3d31' },
        rim: '#9a6e27',
        subRim: 'rgba(154, 110, 39, 0.3)',
        parallax: 'rgba(154, 110, 39, 0.14)',
        parallaxAlt: 'rgba(74, 61, 49, 0.09)',
        dust: 'rgba(154, 110, 39, 0.5)',
        shadow: 'rgba(29, 24, 21, 0.2)'
      }
    },
    gamer: {
      dark: {
        obs: { '1': '#151e3d', '2': '#00f5d4', '3': '#d946ef' },
        rim: '#00f5d4',
        subRim: '#d946ef',
        parallax: 'rgba(168, 85, 247, 0.22)',
        parallaxAlt: 'rgba(0, 245, 212, 0.38)',
        dust: 'rgba(0, 245, 212, 0.65)',
        shadow: 'rgba(0, 245, 212, 0.24)'
      },
      light: {
        obs: { '1': '#dce6f5', '2': '#008b7d', '3': '#9333ea' },
        rim: '#008b7d',
        subRim: '#9333ea',
        parallax: 'rgba(147, 51, 234, 0.13)',
        parallaxAlt: 'rgba(0, 139, 125, 0.28)',
        dust: 'rgba(0, 139, 125, 0.55)',
        shadow: 'rgba(11, 18, 36, 0.2)'
      }
    },
    pixel: {
      dark: {
        fox: { O: '#ff9f1c', H: '#ffd166', S: '#d96b14', W: '#faf6eb', D: '#5c2e18', E: '#0f0d18' },
        obs: { '1': '#2ec4b6', '2': '#ff9f1c', '3': '#0d0d1a' },
        rim: '#ff9f1c',
        subRim: '#9c4a1a',
        parallax: 'rgba(46, 196, 182, 0.18)',
        parallaxAlt: 'rgba(255, 159, 28, 0.22)',
        dust: 'rgba(255, 159, 28, 0.72)',
        shadow: 'rgba(9, 9, 20, 0.45)'
      },
      light: {
        fox: { O: '#e87a14', H: '#ffb74d', S: '#b85609', W: '#fffaf0', D: '#2a1e26', E: '#11101d' },
        obs: { '1': '#2a9d8f', '2': '#d96b0b', '3': '#1c1b2e' },
        rim: '#d96b0b',
        subRim: '#8c4b18',
        parallax: 'rgba(42, 157, 143, 0.16)',
        parallaxAlt: 'rgba(217, 107, 11, 0.2)',
        dust: 'rgba(217, 107, 11, 0.62)',
        shadow: 'rgba(28, 27, 46, 0.22)'
      }
    }
  };

  const CANVAS_W = 820;
  const CANVAS_H = 220;
  const ARC_OFFSET_Y = CANVAS_H - 82; // 138px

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

  function createFoxRunner(canvas) {
    const ctx = canvas.getContext('2d');
    const reducedMotionMQ = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

    let theme = 'minimal';
    let mode = 'light';
    let facing = 1;

    // Mapa determinista acoplado al scroll (4 paradas en 0, 800, 1600, 2400)
    const WORLD_SPAN = 2400;
    let worldX = 0;
    let targetWorldX = 0;
    let isMoving = false;
    let idleMs = 0;
    let wasDeepIdle = false;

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

    const FOX_X = 410;
    const FOX_DRAW_W = 96;
    const FOX_DRAW_H = 64;
    const PIXEL_FOX_SCALE = 2;
    const OBS_SCALE = 2.2;

    let foxJumpY = 0;
    let foxVy = 0;
    let isJumping = false;
    let runFrameAcc = 0;
    let pixelTransition = null;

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

    // Precarga de sprite sheets de carrera (6 frames) y descanso (2 frames: 0=sentado, 1=reposo D2)
    const SHEET_FRAME_W = 192;
    const SHEET_FRAME_H = 128;
    const SHEET_FRAME_COUNT = 6;
    const runSheets = {};
    const idleSheets = {};
    ['minimal', 'elegante', 'gamer'].forEach((name) => {
      const rImg = new Image();
      rImg.src = `./assets/fox-run-${name}.png?v=20`;
      runSheets[name] = rImg;

      const iImg = new Image();
      iImg.src = `./assets/fox-idle-${name}.png?v=20`;
      idleSheets[name] = iImg;
    });

    // =========================================================================
    // TERRENO T1 — CAPA 0: PARALAJE LENTO (0.35x) DETRÁS DEL HORIZONTE CURVO
    // =========================================================================
    const CYBER_BUILDINGS = [
      { w: 18, h: 18, ant: true },
      { w: 24, h: 12, ant: false },
      { w: 14, h: 22, ant: true },
      { w: 26, h: 15, ant: false },
      { w: 16, h: 19, ant: true }
    ];

    function drawParallaxLayer(pal) {
      const pxShift = worldX * 0.35;
      ctx.save();

      if (theme === 'minimal') {
        // Colinas suaves minimalistas + pequeños pinos planos espaciados
        const period = 160;
        const off = ((pxShift % period) + period) % period;
        for (let x = -period - off; x < CANVAS_W + period; x += period) {
          const cx = x + period * 0.5;
          if (cx < 50 || cx > CANVAS_W - 50) continue;
          const fade = Math.sin(Math.PI * Math.max(0, Math.min(1, (cx - 40) / (CANVAS_W - 80))));
          const baseY = arcYAt(cx);
          const ang = arcAngleAt(cx);
          ctx.save();
          ctx.translate(cx, baseY);
          ctx.rotate(ang);
          ctx.globalAlpha = fade;
          ctx.fillStyle = pal.parallax;
          ctx.beginPath();
          ctx.moveTo(-58, 2);
          ctx.quadraticCurveTo(0, -24, 58, 2);
          ctx.closePath();
          ctx.fill();

          // Pequeño pino minimalista
          ctx.fillStyle = pal.parallaxAlt;
          ctx.beginPath();
          ctx.moveTo(24, 0);
          ctx.lineTo(29, -13);
          ctx.lineTo(34, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      } else if (theme === 'elegante') {
        // Balaustrada / arcos clásicos de terraza editorial en trazo dorado sutil
        const period = 84;
        const off = ((pxShift % period) + period) % period;
        for (let x = 36 - off; x < CANVAS_W - 36; x += period) {
          if (x < 55 || x > CANVAS_W - 55) continue;
          const fade = Math.sin(Math.PI * Math.max(0, Math.min(1, (x - 45) / (CANVAS_W - 90))));
          const baseY = arcYAt(x);
          const ang = arcAngleAt(x);
          ctx.save();
          ctx.translate(x, baseY);
          ctx.rotate(ang);
          ctx.globalAlpha = fade;
          ctx.strokeStyle = pal.parallax;
          ctx.lineWidth = 1.2;
          // Pilar fino y arco clásico bajo
          ctx.beginPath();
          ctx.moveTo(-18, 0);
          ctx.lineTo(-18, -11);
          ctx.quadraticCurveTo(0, -18, 18, -11);
          ctx.lineTo(18, 0);
          ctx.stroke();
          ctx.fillStyle = pal.parallax;
          ctx.beginPath();
          ctx.arc(0, -14, 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (theme === 'gamer') {
        // Skyline cyberpunk bajo con ventanitas/antenas neón en paralaje
        const step = 64;
        const idxBase = Math.floor(pxShift / step);
        const off = ((pxShift % step) + step) % step;
        for (let i = -1; i < Math.ceil(CANVAS_W / step) + 2; i++) {
          const x = i * step - off;
          if (x < 55 || x > CANVAS_W - 55) continue;
          const fade = Math.sin(Math.PI * Math.max(0, Math.min(1, (x - 45) / (CANVAS_W - 90))));
          const b = CYBER_BUILDINGS[(((i + idxBase) % CYBER_BUILDINGS.length) + CYBER_BUILDINGS.length) % CYBER_BUILDINGS.length];
          const baseY = arcYAt(x);
          const ang = arcAngleAt(x);
          ctx.save();
          ctx.translate(x, baseY + 1);
          ctx.rotate(ang);
          ctx.globalAlpha = fade;
          ctx.fillStyle = pal.parallax;
          ctx.fillRect(-b.w / 2, -b.h, b.w, b.h);
          ctx.strokeStyle = pal.parallaxAlt;
          ctx.lineWidth = 1;
          ctx.strokeRect(-b.w / 2, -b.h, b.w, b.h);
          if (b.ant) {
            ctx.beginPath();
            ctx.moveTo(0, -b.h);
            ctx.lineTo(0, -b.h - 6);
            ctx.stroke();
          }
          ctx.restore();
        }
      } else {
        // Pixel: montañitas escalonadas 8-bit en paralaje
        const period = 132;
        const off = Math.round(((pxShift % period) + period) % period);
        for (let x = -period - off; x < CANVAS_W + period; x += period) {
          const cx = x + 66;
          if (cx < 60 || cx > CANVAS_W - 60) continue;
          const fade = Math.sin(Math.PI * Math.max(0, Math.min(1, (cx - 50) / (CANVAS_W - 100))));
          const baseY = Math.round(arcYAt(cx));
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.fillStyle = pal.parallax;
          // Pirámide escalonada 8-bit (bloques de 4px)
          for (let stepRow = 0; stepRow < 4; stepRow++) {
            const halfW = (4 - stepRow) * 8;
            const yTop = baseY - (stepRow + 1) * 4;
            ctx.fillRect(Math.round(cx - halfW), yTop, halfW * 2, 4);
          }
          ctx.restore();
        }
      }

      ctx.restore();
    }

    // =========================================================================
    // TERRENO T1 — CAPA 1: SUPERFICIE DEL PLANETA POR ESTILO (1.0x worldX)
    // =========================================================================
    function strokeArcOffset(dyOffset, lineWidth, strokeStyle, glowColor = null, glowBlur = 0) {
      ctx.save();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      if (glowColor && glowBlur > 0) {
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = glowBlur;
      }
      ctx.beginPath();
      ctx.moveTo(10, ARC_OFFSET_Y + 82 + dyOffset);
      ctx.quadraticCurveTo(410, ARC_OFFSET_Y - 42 + dyOffset, 810, ARC_OFFSET_Y + 82 + dyOffset);
      ctx.stroke();
      ctx.restore();
    }

    function drawPlanetSurface(pal) {
      ctx.save();

      if (theme === 'minimal') {
        // Superficie limpia terracota/carbón + segunda hebra sutil y guijarros planos
        strokeArcOffset(0, 4, pal.rim);
        strokeArcOffset(5.5, 1.4, pal.subRim);

        const spacing = 64;
        const off = ((worldX % spacing) + spacing) % spacing;
        for (let x = 28 - off; x < CANVAS_W - 28; x += spacing) {
          if (x < 24 || x > CANVAS_W - 24) continue;
          const y = arcYAt(x);
          const ang = arcAngleAt(x);
          ctx.save();
          ctx.translate(x, y + 5.5);
          ctx.rotate(ang);
          ctx.fillStyle = pal.obs['2'];
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.roundRect(-5, -1.5, 10, 3, 1.5);
          ctx.fill();
          ctx.restore();
        }
      } else if (theme === 'elegante') {
        // Cornisa editorial con doble filete dorado y engastes en rombo
        strokeArcOffset(0, 3.2, pal.rim, mode === 'dark' ? 'rgba(229,192,123,0.35)' : null, 6);
        strokeArcOffset(6.5, 1.1, pal.subRim);

        const spacing = 68;
        const off = ((worldX % spacing) + spacing) % spacing;
        for (let x = 28 - off; x < CANVAS_W - 28; x += spacing) {
          if (x < 24 || x > CANVAS_W - 24) continue;
          const y = arcYAt(x);
          const ang = arcAngleAt(x);
          ctx.save();
          ctx.translate(x, y + 3.2);
          ctx.rotate(ang);
          ctx.fillStyle = pal.rim;
          ctx.globalAlpha = 0.85;
          ctx.beginPath();
          ctx.moveTo(0, -3);
          ctx.lineTo(4, 0);
          ctx.lineTo(0, 3);
          ctx.lineTo(-4, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      } else if (theme === 'gamer') {
        // Autopista cyberpunk: riel neón cian superior + sub-riel magenta con trazos de circuito
        strokeArcOffset(0, 3.4, pal.rim, mode === 'dark' ? pal.rim : null, 8);
        strokeArcOffset(7, 1.6, pal.subRim, mode === 'dark' ? pal.subRim : null, 5);

        const spacing = 52;
        const off = ((worldX % spacing) + spacing) % spacing;
        for (let x = 24 - off; x < CANVAS_W - 24; x += spacing) {
          if (x < 22 || x > CANVAS_W - 22) continue;
          const y = arcYAt(x);
          const ang = arcAngleAt(x);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(ang);
          // Conector diagonal estilo PCB entre riel cian y sub-riel magenta
          ctx.strokeStyle = pal.rim;
          ctx.globalAlpha = 0.75;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(-4, 0.5);
          ctx.lineTo(2, 6.8);
          ctx.stroke();
          ctx.fillStyle = pal.subRim;
          ctx.beginPath();
          ctx.arc(2, 6.8, 1.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        // Pixel: bloques retro 16-bit de plataforma (franja superior + dientecitos + ladrillos de tierra)
        const blockW = 16;
        const off = ((worldX % blockW) + blockW) % blockW;
        const stepIdxBase = Math.floor(worldX / blockW);
        for (let i = -1; i < Math.ceil(CANVAS_W / blockW) + 2; i++) {
          const x = Math.round(i * blockW - off);
          if (x < 12 || x > CANVAS_W - 12) continue;
          const y = Math.round(arcYAt(x));
          const isAlt = (((i + stepIdxBase) % 2) + 2) % 2 === 0;
          // Capa superior de pasto/ámbar 8-bit
          ctx.fillStyle = pal.rim;
          ctx.fillRect(x - 8, y - 2, blockW, 4);
          // Dientecito alternado + bloque de tierra debajo
          ctx.fillStyle = pal.obs['1'];
          ctx.fillRect(x - (isAlt ? 6 : 2), y + 2, 6, 2);
          ctx.fillStyle = pal.subRim;
          ctx.fillRect(x - 7, y + 4, blockW - 2, 4);
        }
      }

      ctx.restore();
    }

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

    // Ambientación extra cuando el zorro lleva > 5s descansando (Etapa D2)
    function drawDeepIdleAmbient(pal, groundY, now) {
      const t = now * 0.0022;
      ctx.save();
      if (theme === 'elegante') {
        // Destello dorado suave junto a la pose regia de esfinge
        const sx = FOX_X + facing * 36;
        const sy = groundY - 44 + Math.sin(t) * 2.5;
        ctx.globalAlpha = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.4));
        ctx.fillStyle = pal.rim;
        ctx.beginPath();
        ctx.moveTo(sx, sy - 4.5);
        ctx.quadraticCurveTo(sx, sy, sx + 4.5, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy + 4.5);
        ctx.quadraticCurveTo(sx, sy, sx - 4.5, sy);
        ctx.quadraticCurveTo(sx, sy, sx, sy - 4.5);
        ctx.fill();
      } else if (theme === 'gamer') {
        // Anillo de escaneo standby alternando cian y magenta bajo el zorro agazapado
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
        ctx.strokeStyle = pulse > 0.5 ? pal.rim : pal.subRim;
        ctx.globalAlpha = 0.22 + 0.26 * pulse;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(FOX_X, groundY - 1, 30 + pulse * 7, 3.5 + pulse * 1.2, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (theme === 'pixel') {
        // Dos 'z' 8-bit flotando sobre la bolita dormida
        for (let k = 0; k < 2; k++) {
          const cycle = ((t * 4.2 + k * 5) % 10) / 10;
          const zx = Math.round(FOX_X + facing * (14 + k * 8) + Math.sin(cycle * Math.PI * 2) * 2);
          const zy = Math.round(groundY - 34 - cycle * 18);
          ctx.globalAlpha = (1 - cycle) * 0.9;
          ctx.fillStyle = pal.rim;
          const z = ['1111', '..1.', '.1..', '1111'];
          for (let r = 0; r < z.length; r++) {
            for (let c = 0; c < z[r].length; c++) {
              if (z[r][c] === '1') ctx.fillRect(zx + c * 2, zy + r * 2, 2, 2);
            }
          }
        }
      }
      ctx.restore();
    }

    function triggerJump(strong = false) {
      idleMs = 0;
      wasDeepIdle = false;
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
      const elapsedMs = Number.isFinite(now - lastTime) ? Math.min(48, Math.max(0, now - lastTime)) : 16.667;
      const dt = elapsedMs / 16.667;
      if (Number.isFinite(now)) lastTime = now;

      const reduced = reducedMotionMQ && reducedMotionMQ.matches;

      // Transición exclusiva al entrar o salir de 'pixel'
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

      // Desplazamiento determinista del mapa acoplado al scroll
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
        idleMs = 0;
        wasDeepIdle = false;
        facing = deltaWorld >= 0 ? 1 : -1;
        runFrameAcc = (runFrameAcc + Math.min(0.55, 0.12 + speed * 0.042) * dt) % SHEET_FRAME_COUNT;
        if (!isJumping && Math.random() < 0.16 * dt) {
          spawnParticles(FOX_X - facing * 22, arcYAt(FOX_X) - 3, 1, false);
        }
      } else {
        isMoving = false;
        if (!isJumping) {
          idleMs += elapsedMs;
        }
      }

      // Detectar obstáculos fijos del mapa al desplazarse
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

      // Gravedad garantizada hasta aterrizar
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

      // Pequeño puff suave cuando pasa de sentado atento (D1, 0-5s) a descanso profundo (D2, >=5s)
      const isDeepIdle = !isMoving && !isJumping && idleMs >= 5000;
      if (isDeepIdle && !wasDeepIdle) {
        wasDeepIdle = true;
        if (!reduced) spawnParticles(FOX_X, arcYAt(FOX_X) - 4, 4, false);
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

      // 0. Capa de paralaje lento (0.35x) detrás del horizonte + superficie rica del planeta
      drawParallaxLayer(pal);
      drawPlanetSurface(pal);

      // 1. Obstáculos fijos del mapa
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
      const shadowW = (!isMoving && !isJumping && !isDeepIdle) ? 22 : 28;
      ctx.fillStyle = pal.shadow;
      ctx.beginPath();
      ctx.ellipse(FOX_X, groundY - 1, shadowW * shadowScale, 3.5 * shadowScale, 0, 0, Math.PI * 2);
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

      // 4. Zorro: Galope/Salto vs. Descanso D1 (0-5s sentado atento) -> D2 (>5s pose por estilo)
      const useIdlePose = !isMoving && !isJumping;
      const idlePoseIdx = isDeepIdle ? 1 : 0;

      if (!isPixelTheme) {
        const activeSheet = useIdlePose ? idleSheets[theme] : runSheets[theme];
        const fallbackSheet = runSheets[theme];
        const sheet = (activeSheet && activeSheet.complete && activeSheet.naturalWidth > 0)
          ? activeSheet
          : fallbackSheet;

        if (sheet && sheet.complete && sheet.naturalWidth > 0) {
          let frameIdx = 0;
          let tilt = 0;
          let breathScaleY = 1;

          if (useIdlePose && sheet === activeSheet) {
            frameIdx = idlePoseIdx;
            if (!reduced) {
              breathScaleY = 1 + Math.sin(now * (isDeepIdle ? 0.002 : 0.0032)) * 0.016;
            }
          } else if (isJumping) {
            frameIdx = foxVy < 0.6 ? 4 : 0;
            tilt = foxVy < 0.6 ? -0.14 : 0.08;
          } else {
            frameIdx = Math.floor(runFrameAcc) % SHEET_FRAME_COUNT;
          }

          ctx.save();
          ctx.translate(FOX_X, groundY + foxJumpY + 3);
          if (facing < 0) ctx.scale(-1, 1);
          if (tilt !== 0) ctx.rotate(tilt);
          if (breathScaleY !== 1) ctx.scale(1, breathScaleY);

          if (mode === 'dark' && theme === 'gamer') {
            // En D2 (>5s) de cyberpunk, el glow pulsa suavemente entre cian y magenta
            const cyberPulse = isDeepIdle ? (0.5 + 0.5 * Math.sin(now * 0.003)) : 0;
            ctx.shadowColor = cyberPulse > 0.55 ? 'rgba(217, 70, 239, 0.55)' : 'rgba(0, 245, 212, 0.48)';
            ctx.shadowBlur = isDeepIdle ? (7 + cyberPulse * 5) : 9;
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
        }
      } else {
        const pixelColors = PALETTES.pixel[mode] ? PALETTES.pixel[mode].fox : PALETTES.pixel.dark.fox;
        let pFrame;
        if (useIdlePose) {
          pFrame = PIXEL_FOX_IDLE[idlePoseIdx];
        } else if (isJumping) {
          pFrame = PIXEL_FOX_RUN[foxVy < 0.6 ? 4 : 0];
        } else {
          pFrame = PIXEL_FOX_RUN[Math.floor(runFrameAcc) % SHEET_FRAME_COUNT];
        }
        drawPixelMatrix(
          pFrame,
          pixelColors,
          FOX_X,
          Math.round(groundY + foxJumpY + 3),
          PIXEL_FOX_SCALE,
          facing < 0,
          true
        );
      }

      // 5. Detalle ambiental sutil en etapa D2 (>5s quieto)
      if (isDeepIdle && !reduced) {
        drawDeepIdleAmbient(pal, groundY, now);
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);

    return {
      setTheme(nextTheme, nextMode, immediate = false) {
        const targetTheme = nextTheme || theme;
        const targetMode = nextMode || mode;
        const reduced = reducedMotionMQ && reducedMotionMQ.matches;

        if (immediate || targetTheme === theme) {
          if (immediate) pixelTransition = null;
          theme = targetTheme;
          mode = targetMode;
          if (pixelTransition) pixelTransition.targetMode = targetMode;
          return;
        }

        const involvesPixel = theme === 'pixel' || targetTheme === 'pixel';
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
