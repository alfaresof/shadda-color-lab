/* ==========================================================================
   شدّة — معك شدّة بشدة
   Realistic Studio Ghibli / Makoto Shinkai Anime Seascape
   with Ultra-Light Pixel Finish, Multi-Color Shadda Themes & Seamless Loop
   ========================================================================== */

(() => {
  'use strict';

  const sceneCanvas = document.getElementById('scene-canvas');
  const ctx = sceneCanvas.getContext('2d', { alpha: false });
  const bloomCanvas = document.getElementById('bloom-canvas');
  const bCtx = bloomCanvas.getContext('2d');
  const stage = document.getElementById('stage');

  const authForm = document.getElementById('auth-form');
  const nameInput = document.getElementById('name-input');
  const emailInput = document.getElementById('email-input');
  const passwordInput = document.getElementById('password-input');
  const submitBtn = document.getElementById('submit-btn');
  const togglePassBtn = document.getElementById('toggle-pass');
  const forgotBtn = document.getElementById('forgot-btn');
  const authTabs = Array.from(document.querySelectorAll('[data-auth-tab]'));
  const oauthBtns = Array.from(document.querySelectorAll('[data-oauth]'));
  const openDashLink = document.getElementById('open-dashboard-link');
  const formStatus = document.getElementById('form-status');
  const swatchBtns = Array.from(document.querySelectorAll('.swatch[data-theme]'));
  const customColorInput = document.getElementById('custom-color-input');
  const activeThemeNameEl = document.getElementById('active-theme-name');

  // =========================================================================
  // Color Utility Helpers (for Custom Color Harmony Generation)
  // =========================================================================
  function hexToRgb(hex) {
    const clean = hex.replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0');
    const num = parseInt(full, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
      else if (max === g) h = ((b - r) / d + 2) / 6;
      else h = ((r - g) / d + 4) / 6;
    }
    return [h * 360, s * 100, l * 100];
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = Math.max(0, Math.min(100, s)) / 100;
    l = Math.max(0, Math.min(100, l)) / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }

  function rgbStr(rgb) {
    return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  }

  // =========================================================================
  // Shadda Art-Directed Ghibli Seascape Color Themes
  // =========================================================================
  const THEMES = {
    sea: {
      name: 'بحري فيروزي',
      accent: '#32BFCA',
      ink: '#0d2f3f',
      statusColor: '#0b3446',
      statusShadow: '0 1px 10px rgba(255, 255, 255, 0.72)',
      sky: ['#2a80b8', '#47a3d2', '#78c9e0', '#b4e7ec', '#d9f6f2', '#ecfcf8'],
      sea: ['#9ae4e4', '#5ac4cf', '#34a7ba', '#1f849f', '#14627e', '#0d4660'],
      cloud: [
        [255, 254, 247],
        [245, 252, 252],
        [208, 235, 245],
        [146, 194, 218],
        [102, 155, 188],
        [118, 178, 198],
      ],
      headland: 'rgba(72, 146, 170, 0.72)',
      waveLight: [218, 254, 251],
      waveDark: [10, 66, 88],
      rippleTint: [148, 246, 240],
      stoneMain: '#36c2cc',
      stoneHighlight: '#e6fffd',
      hullTrim: '#8be8e2',
      ribbon: '#32bfca',
      scarf: '#dbfaf7',
      glowRgb: [124, 244, 238],
      stars: false,
    },
    pantone: {
      name: 'بانتون ٢٧ — Aqua Splash',
      accent: '#85CED1',
      ink: '#122426',
      statusColor: '#122426',
      statusShadow: '0 1px 10px rgba(255, 255, 255, 0.78)',
      sky: ['#5ea8b4', '#7fc4cb', '#a5d8da', '#ceeae7', '#e9f2ec', '#f2f0ea'],
      sea: ['#bfe5e3', '#85ced1', '#5eb3bb', '#3e8e9b', '#266c7a', '#164b58'],
      cloud: [
        [255, 254, 249],
        [246, 248, 245],
        [218, 236, 237],
        [164, 204, 210],
        [124, 170, 180],
        [146, 198, 202],
      ],
      headland: 'rgba(94, 156, 166, 0.68)',
      waveLight: [236, 252, 250],
      waveDark: [18, 66, 78],
      rippleTint: [182, 242, 240],
      stoneMain: '#85ced1',
      stoneHighlight: '#f5fffe',
      hullTrim: '#a8e2e4',
      ribbon: '#85ced1',
      scarf: '#f0eee9',
      glowRgb: [164, 236, 236],
      stars: false,
    },
    'burgundy-classic': {
      name: 'عنابي ١',
      accent: '#7A1F31',
      ink: '#faf0e8',
      statusColor: '#faeae0',
      statusShadow: '0 1px 10px rgba(28, 8, 16, 0.72)',
      sky: ['#3d1120', '#691c30', '#9c3a4c', '#cf6e72', '#eab09b', '#f8d7be'],
      sea: ['#dea098', '#a64d5b', '#7a1f31', '#571828', '#3c1120', '#240b15'],
      cloud: [
        [255, 238, 224],
        [248, 212, 200],
        [218, 154, 156],
        [156, 86, 102],
        [102, 42, 62],
        [134, 62, 78],
      ],
      headland: 'rgba(84, 26, 44, 0.78)',
      waveLight: [255, 222, 206],
      waveDark: [36, 10, 20],
      rippleTint: [252, 202, 188],
      stoneMain: '#d46a7c',
      stoneHighlight: '#fff0e8',
      hullTrim: '#f2c4a8',
      ribbon: '#7a1f31',
      scarf: '#fce6d8',
      glowRgb: [252, 194, 174],
      stars: true,
    },
    'burgundy-plum': {
      name: 'عنابي ٢',
      accent: '#6F1E3E',
      ink: '#faf0f2',
      statusColor: '#faeef2',
      statusShadow: '0 1px 10px rgba(22, 8, 18, 0.75)',
      sky: ['#2b0f24', '#561938', '#833256', '#b86280', '#dfa2ae', '#f4ced0'],
      sea: ['#d294a6', '#944364', '#6f1e3e', '#4d1632', '#331024', '#1d0917'],
      cloud: [
        [255, 236, 238],
        [246, 208, 218],
        [206, 146, 170],
        [142, 78, 112],
        [88, 38, 68],
        [118, 56, 90],
      ],
      headland: 'rgba(72, 24, 52, 0.78)',
      waveLight: [254, 218, 228],
      waveDark: [30, 9, 24],
      rippleTint: [248, 194, 212],
      stoneMain: '#c86088',
      stoneHighlight: '#fff0f4',
      hullTrim: '#eab8c8',
      ribbon: '#6f1e3e',
      scarf: '#fbe8ee',
      glowRgb: [246, 182, 206],
      stars: true,
    },
    'burgundy-vivid': {
      name: 'عنابي ٣',
      accent: '#AB2A46',
      ink: '#fff2ee',
      statusColor: '#fff2ee',
      statusShadow: '0 1px 10px rgba(42, 10, 20, 0.70)',
      sky: ['#58142b', '#8e223d', '#c1455c', '#e57e82', '#f7b9a4', '#fde0c4'],
      sea: ['#f0ae9e', '#c65466', '#ab2a46', '#7a1f36', '#521527', '#320d1a'],
      cloud: [
        [255, 244, 230],
        [255, 218, 208],
        [232, 160, 164],
        [176, 90, 108],
        [118, 42, 64],
        [152, 64, 84],
      ],
      headland: 'rgba(104, 28, 48, 0.75)',
      waveLight: [255, 228, 216],
      waveDark: [50, 12, 26],
      rippleTint: [255, 206, 198],
      stoneMain: '#e86882',
      stoneHighlight: '#fff4f0',
      hullTrim: '#fbd0be',
      ribbon: '#ab2a46',
      scarf: '#ffece6',
      glowRgb: [255, 198, 186],
      stars: false,
    },
    naqua: {
      name: 'نقوة زمردي',
      accent: '#3ECF8E',
      ink: '#07291c',
      statusColor: '#07291c',
      statusShadow: '0 1px 10px rgba(255, 255, 255, 0.72)',
      sky: ['#1b7c68', '#38a489', '#6ecba9', '#ace6cc', '#d8f6e6', '#eefcf4'],
      sea: ['#8ee4be', '#3ecf8e', '#1fa16d', '#0f7a50', '#00623a', '#053b25'],
      cloud: [
        [254, 255, 248],
        [240, 253, 246],
        [198, 236, 220],
        [132, 194, 170],
        [82, 148, 124],
        [102, 178, 148],
      ],
      headland: 'rgba(26, 108, 82, 0.72)',
      waveLight: [218, 255, 238],
      waveDark: [6, 56, 36],
      rippleTint: [152, 248, 208],
      stoneMain: '#3ecf8e',
      stoneHighlight: '#ecfff6',
      hullTrim: '#8cf0c2',
      ribbon: '#00623a',
      scarf: '#e2fcf0',
      glowRgb: [122, 246, 192],
      stars: false,
    },
    original: {
      name: 'الأصلية — بني ونحاسي',
      accent: '#CE9567',
      ink: '#1f1612',
      statusColor: '#1f1612',
      statusShadow: '0 1px 10px rgba(255, 248, 240, 0.78)',
      sky: ['#785648', '#a6765c', '#ce9567', '#e5be9e', '#f2dac6', '#f7ebe0'],
      sea: ['#dfc0a6', '#b88362', '#8e573b', '#6d3c25', '#4f2a1a', '#331b11'],
      cloud: [
        [255, 251, 244],
        [249, 237, 224],
        [229, 200, 176],
        [182, 138, 110],
        [132, 88, 66],
        [162, 114, 88],
      ],
      headland: 'rgba(104, 64, 46, 0.72)',
      waveLight: [254, 238, 222],
      waveDark: [48, 24, 14],
      rippleTint: [248, 218, 192],
      stoneMain: '#ce9567',
      stoneHighlight: '#fff6ee',
      hullTrim: '#efe1d8',
      ribbon: '#824127',
      scarf: '#f7ebe0',
      glowRgb: [246, 208, 172],
      stars: false,
    },
    gold: {
      name: 'ذهبي',
      accent: '#FCC86C',
      ink: '#162129',
      statusColor: '#162129',
      statusShadow: '0 1px 10px rgba(255, 252, 238, 0.80)',
      sky: ['#3c7ea8', '#68a4c2', '#a8cbd2', '#dfddb8', '#f6e7bd', '#fdf3d2'],
      sea: ['#f2dfa6', '#9cc8c2', '#529da4', '#2c7688', '#1b556b', '#10394d'],
      cloud: [
        [255, 252, 238],
        [254, 244, 218],
        [232, 218, 188],
        [178, 174, 162],
        [124, 132, 138],
        [164, 162, 144],
      ],
      headland: 'rgba(84, 118, 128, 0.68)',
      waveLight: [255, 244, 204],
      waveDark: [18, 56, 74],
      rippleTint: [254, 224, 152],
      stoneMain: '#fcc86c',
      stoneHighlight: '#fffbe8',
      hullTrim: '#fde09e',
      ribbon: '#fcc86c',
      scarf: '#fff8e2',
      glowRgb: [254, 224, 146],
      stars: false,
    },
    lavender: {
      name: 'خزامى',
      accent: '#9767D2',
      ink: '#faf6ff',
      statusColor: '#f6f0ff',
      statusShadow: '0 1px 10px rgba(34, 18, 66, 0.72)',
      sky: ['#342061', '#5a3b96', '#845ec2', '#b08ee0', '#d8c2f2', '#efe2fa'],
      sea: ['#cab4ea', '#9767d2', '#6e45a8', '#4d2d80', '#341e5c', '#1f123b'],
      cloud: [
        [255, 248, 255],
        [244, 232, 255],
        [208, 186, 238],
        [148, 118, 194],
        [98, 68, 148],
        [126, 94, 178],
      ],
      headland: 'rgba(72, 46, 122, 0.75)',
      waveLight: [242, 228, 255],
      waveDark: [30, 16, 60],
      rippleTint: [224, 198, 255],
      stoneMain: '#b588eb',
      stoneHighlight: '#faf5ff',
      hullTrim: '#dec8f8',
      ribbon: '#9767d2',
      scarf: '#f4ecff',
      glowRgb: [212, 182, 255],
      stars: true,
    },
  };

  function buildCustomTheme(hex) {
    const rgb = hexToRgb(hex);
    const [h, s, l] = rgbToHsl(rgb[0], rgb[1], rgb[2]);
    const sat = Math.max(22, Math.min(72, s));
    const isDarkSky = l < 44;

    return {
      name: hex.toUpperCase(),
      accent: hex,
      ink: isDarkSky ? '#f8f8fa' : rgbStr(hslToRgb(h, Math.min(sat, 55), 14)),
      statusColor: isDarkSky ? '#f6f6fa' : rgbStr(hslToRgb(h, Math.min(sat, 55), 14)),
      statusShadow: isDarkSky
        ? '0 1px 10px rgba(0, 0, 0, 0.72)'
        : '0 1px 10px rgba(255, 255, 255, 0.78)',
      sky: [
        rgbStr(hslToRgb(h, sat * 0.85, isDarkSky ? 20 : 38)),
        rgbStr(hslToRgb(h, sat * 0.82, isDarkSky ? 32 : 52)),
        rgbStr(hslToRgb(h, sat * 0.72, isDarkSky ? 46 : 66)),
        rgbStr(hslToRgb(h, sat * 0.60, isDarkSky ? 62 : 79)),
        rgbStr(hslToRgb((h + 10) % 360, sat * 0.45, 88)),
        rgbStr(hslToRgb((h + 15) % 360, sat * 0.35, 94)),
      ],
      sea: [
        rgbStr(hslToRgb(h, sat * 0.58, 76)),
        rgbStr(hslToRgb(h, sat * 0.72, 56)),
        rgbStr(hslToRgb(h, sat * 0.78, 42)),
        rgbStr(hslToRgb(h, sat * 0.82, 31)),
        rgbStr(hslToRgb(h, sat * 0.85, 22)),
        rgbStr(hslToRgb(h, sat * 0.88, 14)),
      ],
      cloud: [
        [255, 253, 248],
        hslToRgb(h, sat * 0.25, 95),
        hslToRgb(h, sat * 0.38, 84),
        hslToRgb(h, sat * 0.45, 66),
        hslToRgb(h, sat * 0.52, 46),
        hslToRgb(h, sat * 0.48, 56),
      ],
      headland: `rgba(${hslToRgb(h, sat * 0.6, 36).join(',')}, 0.74)`,
      waveLight: hslToRgb(h, sat * 0.45, 92),
      waveDark: hslToRgb(h, sat * 0.78, 16),
      rippleTint: hslToRgb(h, sat * 0.65, 84),
      stoneMain: rgbStr(hslToRgb(h, Math.min(82, sat + 12), 62)),
      stoneHighlight: '#ffffff',
      hullTrim: rgbStr(hslToRgb(h, sat * 0.55, 82)),
      ribbon: hex,
      scarf: rgbStr(hslToRgb(h, sat * 0.3, 95)),
      glowRgb: hslToRgb(h, Math.min(85, sat + 15), 78),
      stars: isDarkSky,
    };
  }

  // =========================================================================
  // Scene State
  // =========================================================================
  const state = {
    themeKey: 'sea',
    theme: THEMES.sea,
    time: 0,
    width: window.innerWidth,
    height: window.innerHeight,
    cw: 880,
    ch: 550,
    horizonY: 314,
    boatX: 672,
    boatY: 406,

    loopDuration: 5.2,
    loopTimer: 4.95,
    throwAnim: 0,

    stones: [],
    ripples: [],
    contactPoints: [],
    splashes: [],
    trailPts: [],
    glowRings: [],
    bubbles: [],
    gulls: [],
    waves: [],
    glints: [],
    stars: [],
    wisps: [],
    backClouds: [],
    midClouds: [],
    backdropCache: null,
  };

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // =========================================================================
  // Apply Theme Tokens to CSS & Re-bake Sky/Clouds
  // =========================================================================
  function applyTheme(keyOrHex, isCustom = false) {
    let theme;
    if (isCustom) {
      state.themeKey = 'custom';
      theme = buildCustomTheme(keyOrHex);
    } else {
      // Map shadda-color-lab palette IDs cleanly too!
      const aliasMap = {
        teal: 'sea',
        'pantone-cloud': 'pantone',
        burgundy: 'burgundy-classic',
        'burgundy-gold': 'burgundy-classic',
        'gold-burgundy': 'gold',
        crimson: 'burgundy-vivid',
        terracotta: 'original',
      };
      const resolved = THEMES[keyOrHex] ? keyOrHex : aliasMap[keyOrHex] || 'sea';
      state.themeKey = resolved;
      theme = THEMES[resolved];
    }

    state.theme = theme;
    const accentRgb = hexToRgb(theme.accent);
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--ink', theme.ink);
    rootStyle.setProperty('--accent', theme.accent);
    rootStyle.setProperty('--accent-rgb', `${accentRgb[0]}, ${accentRgb[1]}, ${accentRgb[2]}`);
    rootStyle.setProperty('--status-color', theme.statusColor);
    rootStyle.setProperty('--status-shadow', theme.statusShadow);

    document.body.setAttribute('data-theme', state.themeKey);

    if (activeThemeNameEl) {
      activeThemeNameEl.textContent = theme.name;
    }
    if (customColorInput && !isCustom) {
      customColorInput.value = theme.accent;
    }

    swatchBtns.forEach((btn) => {
      btn.classList.toggle('is-active', !isCustom && btn.dataset.theme === state.themeKey);
    });

    if (openDashLink) {
      const base = openDashLink.getAttribute('data-base') || openDashLink.getAttribute('href').split('?')[0];
      openDashLink.setAttribute('data-base', base);
      openDashLink.href = isCustom
        ? `${base}?color=${encodeURIComponent(theme.accent.replace('#', ''))}`
        : `${base}?theme=${encodeURIComponent(state.themeKey)}`;
    }

    if (state.backdropCache) {
      buildBackdropCache();
      buildClouds();
    }
  }

  // =========================================================================
  // Pre-bake Painterly Anime Sky & Sea Gradient
  // =========================================================================
  function buildBackdropCache() {
    const th = state.theme;
    const w = state.cw;
    const h = state.ch;
    const hY = state.horizonY;

    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const oCtx = off.getContext('2d', { alpha: false });

    const skyGrad = oCtx.createLinearGradient(0, 0, 0, hY);
    const skyStops = [0.0, 0.24, 0.52, 0.76, 0.92, 1.0];
    th.sky.forEach((col, i) => skyGrad.addColorStop(skyStops[i], col));
    oCtx.fillStyle = skyGrad;
    oCtx.fillRect(0, 0, w, hY);

    const sunWash = oCtx.createRadialGradient(w * 0.48, hY * 0.25, 0, w * 0.48, hY * 0.25, w * 0.52);
    sunWash.addColorStop(0.0, 'rgba(255, 254, 245, 0.22)');
    sunWash.addColorStop(0.55, `rgba(${th.glowRgb.join(',')}, 0.08)`);
    sunWash.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    oCtx.fillStyle = sunWash;
    oCtx.fillRect(0, 0, w, hY);

    const seaGrad = oCtx.createLinearGradient(0, hY, 0, h);
    const seaStops = [0.0, 0.06, 0.22, 0.48, 0.76, 1.0];
    th.sea.forEach((col, i) => seaGrad.addColorStop(seaStops[i], col));
    oCtx.fillStyle = seaGrad;
    oCtx.fillRect(0, hY, w, h - hY);

    const waterGlow = oCtx.createRadialGradient(w * 0.48, hY + 8, 4, w * 0.48, hY + (h - hY) * 0.35, w * 0.42);
    waterGlow.addColorStop(0.0, 'rgba(255, 250, 244, 0.24)');
    waterGlow.addColorStop(0.45, `rgba(${th.glowRgb.join(',')}, 0.12)`);
    waterGlow.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
    oCtx.fillStyle = waterGlow;
    oCtx.fillRect(0, hY, w, h - hY);

    state.backdropCache = off;
  }

  // =========================================================================
  // Realistic Volumetric Painterly Ghibli / Shinkai Cumulus Cloud Generator
  // =========================================================================
  function createAnimeCloudSprite(width, height, puffs, seed, flatBaseRatio = 0.86) {
    const cloudPalette = state.theme.cloud;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const oCtx = canvas.getContext('2d');
    const img = oCtx.createImageData(width, height);
    const data = img.data;
    const rand = mulberry32(seed);

    const allPuffs = [];
    for (let i = 0; i < puffs.length; i++) {
      const p = puffs[i];
      allPuffs.push({
        cx: p.x * width,
        cy: p.y * height,
        rx: p.rx * width,
        ry: p.ry * height,
        litBias: p.litBias || 0,
      });
      for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + rand() * 1.4;
        const dist = 0.48 + rand() * 0.32;
        const subScale = 0.46 + rand() * 0.22;
        allPuffs.push({
          cx: (p.x + Math.cos(ang) * p.rx * dist) * width,
          cy: (p.y + Math.sin(ang) * p.ry * dist * 0.85) * height,
          rx: p.rx * subScale * width,
          ry: p.ry * subScale * height,
          litBias: (p.litBias || 0) + (Math.sin(ang) < 0 ? 0.06 : -0.05),
        });
      }
    }

    const baseCutY = height * flatBaseRatio;
    const stopTs = [0.0, 0.22, 0.48, 0.72, 0.90, 1.0];

    function sampleCloudColor(norm) {
      const clamped = Math.max(0, Math.min(1, norm));
      for (let i = 0; i < stopTs.length - 1; i++) {
        if (clamped >= stopTs[i] && clamped <= stopTs[i + 1]) {
          const f = (clamped - stopTs[i]) / (stopTs[i + 1] - stopTs[i]);
          const s = f * f * (3 - 2 * f);
          const a = cloudPalette[i];
          const b = cloudPalette[i + 1];
          return [
            a[0] + (b[0] - a[0]) * s,
            a[1] + (b[1] - a[1]) * s,
            a[2] + (b[2] - a[2]) * s,
          ];
        }
      }
      return cloudPalette[cloudPalette.length - 1];
    }

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const baseWave =
          Math.sin(x * 0.065 + seed) * 3.8 +
          Math.cos(x * 0.14 + seed * 1.3) * 1.8;
        const baseLine = baseCutY + baseWave;
        if (flatBaseRatio < 0.96 && y > baseLine + 3) continue;

        let maxField = 0;
        let bestLight = -999;
        let bestEdge = 0;
        let puffHits = 0;

        for (let i = 0; i < allPuffs.length; i++) {
          const p = allPuffs[i];
          const dx = (x - p.cx) / p.rx;
          const dy = (y - p.cy) / p.ry;
          const d2 = dx * dx + dy * dy;
          if (d2 < 1.08) {
            const d = Math.sqrt(d2);
            const field = Math.max(0, 1.0 - d);
            if (field > 0) {
              puffHits++;
              const sunDot = dx * -0.34 + dy * -0.92;
              const altLift = (1.0 - y / Math.max(1, baseCutY)) * 0.58;
              const volume = Math.pow(field, 0.5) * 0.28;
              const light = sunDot * 0.50 + altLift + volume + p.litBias;
              if (light > bestLight) bestLight = light;
              if (field > maxField) maxField = field;
              if (field > bestEdge) bestEdge = field;
            }
          }
        }

        if (maxField <= 0.001) continue;

        let alpha = Math.min(1, maxField * 8.5);
        if (flatBaseRatio < 0.96 && y > baseLine - 4) {
          const baseFade = 1 - Math.max(0, (y - (baseLine - 4)) / 7);
          alpha *= Math.max(0, baseFade);
        }
        if (alpha <= 0.01) continue;

        const baseProx = Math.max(0, (y - (baseCutY - height * 0.28)) / (height * 0.28));
        let shadeVal = bestLight - baseProx * 0.70;
        const brush =
          Math.sin(x * 0.11 + y * 0.08 + seed) * 0.032 +
          Math.cos(x * 0.19 - y * 0.15) * 0.022;
        shadeVal += brush;

        if (bestEdge < 0.14 && y < baseCutY * 0.76 && shadeVal > 0.26) {
          shadeVal += 0.24;
        }
        if (puffHits >= 3 && bestEdge < 0.16 && y > height * 0.34) {
          shadeVal -= 0.06;
        }

        const norm = 1.0 - (shadeVal + 0.32) / 1.18;
        const [r, g, b] = sampleCloudColor(norm);

        const idx4 = (y * width + x) * 4;
        data[idx4] = r | 0;
        data[idx4 + 1] = g | 0;
        data[idx4 + 2] = b | 0;
        data[idx4 + 3] = Math.round(alpha * 255);
      }
    }

    oCtx.putImageData(img, 0, 0);
    return canvas;
  }

  function buildClouds() {
    const w = state.cw;
    const hY = state.horizonY;

    const towerPuffsLeft = [
      { x: 0.22, y: 0.78, rx: 0.18, ry: 0.20 },
      { x: 0.39, y: 0.75, rx: 0.22, ry: 0.24 },
      { x: 0.56, y: 0.73, rx: 0.23, ry: 0.26 },
      { x: 0.75, y: 0.78, rx: 0.19, ry: 0.20 },
      { x: 0.32, y: 0.55, rx: 0.18, ry: 0.23, litBias: 0.06 },
      { x: 0.48, y: 0.46, rx: 0.21, ry: 0.27, litBias: 0.13 },
      { x: 0.64, y: 0.58, rx: 0.16, ry: 0.20, litBias: 0.04 },
      { x: 0.44, y: 0.28, rx: 0.15, ry: 0.20, litBias: 0.20 },
      { x: 0.55, y: 0.34, rx: 0.13, ry: 0.17, litBias: 0.16 },
      { x: 0.48, y: 0.17, rx: 0.10, ry: 0.13, litBias: 0.24 },
    ];

    const towerPuffsRight = [
      { x: 0.18, y: 0.79, rx: 0.16, ry: 0.19 },
      { x: 0.36, y: 0.75, rx: 0.21, ry: 0.24 },
      { x: 0.58, y: 0.71, rx: 0.24, ry: 0.28 },
      { x: 0.79, y: 0.77, rx: 0.18, ry: 0.21 },
      { x: 0.44, y: 0.53, rx: 0.17, ry: 0.23, litBias: 0.08 },
      { x: 0.61, y: 0.44, rx: 0.20, ry: 0.26, litBias: 0.15 },
      { x: 0.74, y: 0.58, rx: 0.15, ry: 0.19, litBias: 0.05 },
      { x: 0.58, y: 0.26, rx: 0.14, ry: 0.19, litBias: 0.22 },
      { x: 0.68, y: 0.33, rx: 0.11, ry: 0.15, litBias: 0.16 },
      { x: 0.33, y: 0.62, rx: 0.14, ry: 0.17, litBias: 0.06 },
    ];

    const lowBankPuffs = [
      { x: 0.24, y: 0.72, rx: 0.19, ry: 0.26 },
      { x: 0.46, y: 0.56, rx: 0.23, ry: 0.34, litBias: 0.12 },
      { x: 0.68, y: 0.64, rx: 0.21, ry: 0.28, litBias: 0.06 },
      { x: 0.82, y: 0.74, rx: 0.14, ry: 0.20 },
      { x: 0.52, y: 0.38, rx: 0.16, ry: 0.24, litBias: 0.18 },
    ];

    const midPuffsA = [
      { x: 0.24, y: 0.66, rx: 0.18, ry: 0.25 },
      { x: 0.46, y: 0.52, rx: 0.23, ry: 0.33, litBias: 0.14 },
      { x: 0.68, y: 0.62, rx: 0.20, ry: 0.27, litBias: 0.08 },
      { x: 0.38, y: 0.40, rx: 0.14, ry: 0.21, litBias: 0.20 },
    ];

    const midPuffsB = [
      { x: 0.28, y: 0.64, rx: 0.20, ry: 0.26 },
      { x: 0.52, y: 0.50, rx: 0.24, ry: 0.33, litBias: 0.16 },
      { x: 0.74, y: 0.66, rx: 0.17, ry: 0.23, litBias: 0.06 },
    ];

    const tW1 = Math.max(220, Math.round(w * 0.39));
    const tH1 = Math.max(150, Math.round(hY * 0.78));
    const tW2 = Math.max(240, Math.round(w * 0.43));
    const tH2 = Math.max(162, Math.round(hY * 0.83));
    const lW = Math.max(200, Math.round(w * 0.33));
    const lH = Math.max(76, Math.round(hY * 0.34));

    const sTowerL = createAnimeCloudSprite(tW1, tH1, towerPuffsLeft, 107, 0.86);
    const sTowerR = createAnimeCloudSprite(tW2, tH2, towerPuffsRight, 211, 0.86);
    const sLow = createAnimeCloudSprite(lW, lH, lowBankPuffs, 317, 0.85);

    // Preserve current drift positions when switching colors live!
    const prevBack = state.backClouds;
    state.backClouds = [
      { sprite: sTowerL, x: prevBack[0] ? prevBack[0].x : -tW1 * 0.15, y: hY - Math.round(tH1 * 0.83), speed: 2.6, reflect: true },
      { sprite: sTowerR, x: prevBack[1] ? prevBack[1].x : w - tW2 * 0.82, y: hY - Math.round(tH2 * 0.83), speed: 2.6, reflect: true },
      { sprite: sLow, x: prevBack[2] ? prevBack[2].x : w * 0.34, y: hY - Math.round(lH * 0.78), speed: 1.9, reflect: true },
    ];

    const mW1 = Math.max(115, Math.round(w * 0.17));
    const mH1 = Math.max(54, Math.round(hY * 0.22));
    const mW2 = Math.max(92, Math.round(w * 0.13));
    const mH2 = Math.max(44, Math.round(hY * 0.18));

    const sMidA = createAnimeCloudSprite(mW1, mH1, midPuffsA, 421, 0.92);
    const sMidB = createAnimeCloudSprite(mW2, mH2, midPuffsB, 527, 0.94);

    const prevMid = state.midClouds;
    state.midClouds = [
      { sprite: sMidA, x: prevMid[0] ? prevMid[0].x : w * 0.06, y: Math.round(hY * 0.18), speed: 6.4, bobPhase: 0.5 },
      { sprite: sMidB, x: prevMid[1] ? prevMid[1].x : w * 0.76, y: Math.round(hY * 0.15), speed: 5.5, bobPhase: 2.2 },
      { sprite: sMidB, x: prevMid[2] ? prevMid[2].x : w * 0.88, y: Math.round(hY * 0.36), speed: 7.2, bobPhase: 4.1 },
    ];

    if (state.wisps.length === 0) {
      const rand = mulberry32(811);
      for (let i = 0; i < 8; i++) {
        state.wisps.push({
          x: rand() * w,
          y: Math.round(14 + rand() * (hY * 0.36)),
          len: Math.round(52 + rand() * 88),
          thick: 1.4 + rand() * 1.8,
          speed: 3.8 + rand() * 3.5,
          alpha: 0.22 + rand() * 0.24,
        });
      }
    }
  }

  function initAmbient() {
    const w = state.cw;
    const h = state.ch;
    const hY = state.horizonY;
    const seaH = h - hY;
    const rand = mulberry32(919);

    state.waves = [];
    for (let i = 0; i < 140; i++) {
      const depth = Math.pow(rand(), 1.38);
      const y = hY + 3 + depth * (seaH - 8);
      state.waves.push({
        x: rand() * w,
        y,
        depth,
        len: 10 + depth * 46 + rand() * 18,
        speed: (5 + depth * 15) * (rand() > 0.28 ? -1 : 1),
        phase: rand() * Math.PI * 2,
        isLight: rand() > 0.38,
      });
    }

    state.glints = [];
    for (let i = 0; i < 36; i++) {
      const depth = Math.pow(rand(), 1.25);
      state.glints.push({
        x: rand() * w,
        y: hY + 6 + depth * (seaH - 18),
        size: 1.6 + depth * 2.6,
        phase: rand() * Math.PI * 2,
        speed: 2.0 + rand() * 2.6,
      });
    }

    state.gulls = [];
    for (let i = 0; i < 5; i++) {
      state.gulls.push({
        x: (i / 5) * w + rand() * 90,
        y: hY * (0.14 + rand() * 0.44),
        speed: 14 + rand() * 11,
        flapSpeed: 4.2 + rand() * 1.8,
        phase: rand() * Math.PI * 2,
        scale: 0.72 + rand() * 0.55,
      });
    }

    state.stars = [];
    for (let i = 0; i < 52; i++) {
      state.stars.push({
        x: rand() * w,
        y: rand() * (hY * 0.58),
        r: 0.7 + rand() * 1.1,
        phase: rand() * Math.PI * 2,
        speed: 1.4 + rand() * 2.2,
      });
    }
  }

  // =========================================================================
  // Stone-Skipping Physics & Water Contact Points (نقاط التماس مع الماء)
  // =========================================================================
  function spawnContactEffect(x, y, strength, contactIndex) {
    const ringCount = strength > 0.55 ? 3 : 2;
    for (let i = 0; i < ringCount; i++) {
      state.ripples.push({
        x,
        y,
        delay: i * 0.16,
        age: 0,
        maxAge: 3.1 + strength * 0.9,
        maxRx: (40 + strength * 38) * (1 - i * 0.17),
        strength: strength * (1 - i * 0.18),
      });
    }

    state.contactPoints.push({
      x,
      y,
      age: 0,
      maxAge: 3.15 + strength * 0.6,
      strength,
      contactIndex,
    });

    state.glowRings.push({
      x,
      y,
      age: 0,
      maxAge: 2.1 + strength * 0.7,
      maxR: 46 + strength * 42,
      strength,
    });

    const dropCount = Math.round(9 + strength * 10);
    for (let i = 0; i < dropCount; i++) {
      const spread = (i / Math.max(1, dropCount - 1) - 0.5) * 2.2;
      const vx = spread * (34 + Math.random() * 28) - 16 * strength;
      const vy = -(46 + Math.random() * 52) * (0.58 + strength * 0.56);
      state.splashes.push({
        x: x + (Math.random() - 0.5) * 4,
        y: y - 1,
        vx,
        vy,
        gravity: 175,
        r: 1.0 + Math.random() * 1.4,
        age: 0,
        maxAge: 0.48 + Math.random() * 0.30,
        bright: Math.random() > 0.32,
      });
    }

    state.splashes.push({
      x,
      y,
      isCrown: true,
      age: 0,
      maxAge: 0.34,
      strength,
    });
  }

  function spawnSettleBubbles(x, y) {
    for (let i = 0; i < 6; i++) {
      state.bubbles.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + 1 + Math.random() * 4,
        vy: -(8 + Math.random() * 10),
        r: 1.0 + Math.random() * 1.1,
        age: 0,
        maxAge: 0.75 + Math.random() * 0.45,
      });
    }
  }

  function launchSkippingStone(options = {}) {
    const w = state.cw;
    const boatX = state.boatX;
    const boatY = state.boatY;

    if (!options.customStart) {
      state.throwAnim = 0.55;
    }

    const startX = options.customStart ? options.startX : boatX - 36;
    const startY = options.customStart ? options.startY : boatY - 15;
    const baseWaterY = options.customStart ? options.waterY : boatY + 10;

    const reach = options.customStart
      ? Math.min(w * 0.50, Math.max(170, startX - 45))
      : Math.max(260, Math.min(w * 0.62, boatX - w * 0.12));

    const p0 = { x: startX, y: startY };
    const p1 = { x: startX - reach * 0.30, y: baseWaterY + 5 };
    const p2 = { x: startX - reach * 0.59, y: baseWaterY };
    const p3 = { x: startX - reach * 0.83, y: baseWaterY - 6 };
    const p4 = { x: startX - reach * 1.00, y: baseWaterY - 10 };

    const segments = [
      { from: { ...p0 }, to: { ...p1 }, apex: 38, dur: 0.66, strength: 1.0, contactIdx: 0 },
      { from: { ...p1 }, to: { ...p2 }, apex: 44, dur: 0.62, strength: 0.92, contactIdx: 1 },
      { from: { ...p2 }, to: { ...p3 }, apex: 30, dur: 0.50, strength: 0.76, contactIdx: 2 },
      { from: { ...p3 }, to: { ...p4 }, apex: 14, dur: 0.38, strength: 0.48, contactIdx: 3, isFinal: true },
    ];

    state.stones.push({
      segments,
      segIdx: 0,
      segT: 0,
      x: startX,
      y: startY,
      trailAccum: 0,
    });
  }

  // =========================================================================
  // Update Seamless Loop Simulation
  // =========================================================================
  function update(dt) {
    state.time += dt;

    if (state.throwAnim > 0) state.throwAnim = Math.max(0, state.throwAnim - dt);

    state.loopTimer += dt;
    if (state.loopTimer >= state.loopDuration) {
      state.loopTimer -= state.loopDuration;
      launchSkippingStone();
    }

    for (let i = 0; i < state.backClouds.length; i++) {
      const c = state.backClouds[i];
      c.x += c.speed * dt;
      if (c.x > state.cw + 30) c.x = -c.sprite.width - 30;
    }

    for (let i = 0; i < state.midClouds.length; i++) {
      const c = state.midClouds[i];
      c.x += c.speed * dt;
      if (c.x > state.cw + 36) c.x = -c.sprite.width - 36;
    }

    for (let i = 0; i < state.wisps.length; i++) {
      const ws = state.wisps[i];
      ws.x += ws.speed * dt;
      if (ws.x > state.cw + 30) ws.x = -ws.len - 30;
    }

    for (let i = 0; i < state.waves.length; i++) {
      const wv = state.waves[i];
      wv.x += wv.speed * dt;
      if (wv.x < -wv.len - 8) wv.x = state.cw + 8;
      if (wv.x > state.cw + 8) wv.x = -wv.len - 8;
    }

    for (let i = 0; i < state.gulls.length; i++) {
      const g = state.gulls[i];
      g.x -= g.speed * dt;
      if (g.x < -30) g.x = state.cw + 30;
    }

    for (let i = state.stones.length - 1; i >= 0; i--) {
      const s = state.stones[i];
      const seg = s.segments[s.segIdx];
      s.segT += dt / seg.dur;

      const u = Math.min(1, s.segT);
      const prevX = s.x;
      const prevY = s.y;
      s.x = seg.from.x + (seg.to.x - seg.from.x) * u;
      const baseLineY = seg.from.y + (seg.to.y - seg.from.y) * u;
      s.y = baseLineY - 4 * u * (1 - u) * seg.apex;

      s.trailAccum += Math.hypot(s.x - prevX, s.y - prevY);
      if (s.trailAccum >= 4.2) {
        s.trailAccum = 0;
        state.trailPts.push({
          x: s.x,
          y: s.y,
          age: 0,
          maxAge: s.segIdx === 0 ? 2.2 : 2.75,
          r: s.segIdx >= 1 && s.segIdx <= 2 ? 1.45 : 1.05,
        });
      }

      if (s.segT >= 1) {
        spawnContactEffect(seg.to.x, seg.to.y, seg.strength, seg.contactIdx);
        if (seg.isFinal) {
          spawnSettleBubbles(seg.to.x, seg.to.y);
          state.stones.splice(i, 1);
        } else {
          s.segIdx++;
          s.segT = 0;
        }
      }
    }

    for (let i = state.ripples.length - 1; i >= 0; i--) {
      const r = state.ripples[i];
      if (r.delay > 0) r.delay -= dt;
      else {
        r.age += dt;
        if (r.age >= r.maxAge) state.ripples.splice(i, 1);
      }
    }

    for (let i = state.contactPoints.length - 1; i >= 0; i--) {
      const cp = state.contactPoints[i];
      cp.age += dt;
      if (cp.age >= cp.maxAge) state.contactPoints.splice(i, 1);
    }

    for (let i = state.glowRings.length - 1; i >= 0; i--) {
      const gr = state.glowRings[i];
      gr.age += dt;
      if (gr.age >= gr.maxAge) state.glowRings.splice(i, 1);
    }

    for (let i = state.splashes.length - 1; i >= 0; i--) {
      const sp = state.splashes[i];
      sp.age += dt;
      if (sp.age >= sp.maxAge) {
        state.splashes.splice(i, 1);
        continue;
      }
      if (!sp.isCrown) {
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += sp.gravity * dt;
      }
    }

    for (let i = state.trailPts.length - 1; i >= 0; i--) {
      const tp = state.trailPts[i];
      tp.age += dt;
      if (tp.age >= tp.maxAge) state.trailPts.splice(i, 1);
    }

    for (let i = state.bubbles.length - 1; i >= 0; i--) {
      const b = state.bubbles[i];
      b.age += dt;
      b.y += b.vy * dt;
      if (b.age >= b.maxAge) state.bubbles.splice(i, 1);
    }
  }

  // =========================================================================
  // Realistic Anime Drawing Routines
  // =========================================================================
  function drawHorizonLandmarks(th) {
    const hY = state.horizonY;
    const w = state.cw;
    const lx = w * 0.055;

    ctx.save();
    ctx.fillStyle = th.headland;
    ctx.beginPath();
    ctx.moveTo(lx, hY);
    ctx.quadraticCurveTo(lx + 16, hY - 12, lx + 34, hY - 11);
    ctx.quadraticCurveTo(lx + 48, hY - 10, lx + 64, hY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f5fcfb';
    ctx.fillRect(Math.round(lx + 28), Math.round(hY - 22), 3, 12);
    ctx.fillStyle = th.accent;
    ctx.fillRect(Math.round(lx + 27.5), Math.round(hY - 24), 4, 2);

    const rx = w * 0.89;
    ctx.fillStyle = th.headland;
    ctx.beginPath();
    ctx.moveTo(rx, hY);
    ctx.quadraticCurveTo(rx + 14, hY - 10, rx + 24, hY - 7);
    ctx.quadraticCurveTo(rx + 32, hY - 5, rx + 40, hY);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawCloudReflections() {
    const hY = state.horizonY;
    const t = state.time;

    ctx.save();
    ctx.globalAlpha = 0.24;
    for (let i = 0; i < state.backClouds.length; i++) {
      const c = state.backClouds[i];
      if (!c.reflect) continue;
      const sw = c.sprite.width;
      const sh = c.sprite.height;
      const reflH = Math.min(58, Math.round(sh * 0.36));
      for (let row = 0; row < reflH; row += 2) {
        const shift = Math.sin(t * 2.0 + row * 0.32) * (1.4 + row * 0.08);
        const srcRow = Math.max(0, sh - 10 - Math.round((row / reflH) * (sh * 0.78)));
        ctx.drawImage(c.sprite, 0, srcRow, sw, 2, c.x + shift, hY + 2 + row, sw, 2);
      }
    }
    ctx.restore();
  }

  function drawSeagull(g) {
    const t = state.time;
    const x = g.x;
    const y = g.y + Math.sin(t * 1.4 + g.phase) * 4.5;
    const flap = Math.sin(t * g.flapSpeed + g.phase);
    const s = g.scale * 7.5;

    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.strokeStyle = 'rgba(42, 64, 82, 0.42)';
    ctx.lineWidth = 1.6 * g.scale;
    ctx.beginPath();
    ctx.moveTo(-s, -flap * s * 0.45 + 0.8);
    ctx.quadraticCurveTo(-s * 0.42, -s * 0.35 - flap * s * 0.2 + 0.8, 0, 0.8);
    ctx.quadraticCurveTo(s * 0.42, -s * 0.35 - flap * s * 0.2 + 0.8, s, -flap * s * 0.45 + 0.8);
    ctx.stroke();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.45 * g.scale;
    ctx.beginPath();
    ctx.moveTo(-s, -flap * s * 0.45);
    ctx.quadraticCurveTo(-s * 0.42, -s * 0.35 - flap * s * 0.2, 0, 0);
    ctx.quadraticCurveTo(s * 0.42, -s * 0.35 - flap * s * 0.2, s, -flap * s * 0.45);
    ctx.stroke();
    ctx.restore();
  }

  function drawStillBoat(th) {
    const t = state.time;
    const bob = Math.sin(t * 1.75) * 2.1;
    const tilt = Math.sin(t * 1.2 + 0.6) * 0.018;
    const bx = state.boatX;
    const by = state.boatY + bob;

    const rp1 = (t * 0.38) % 1;
    const rp2 = (t * 0.38 + 0.5) % 1;
    ctx.save();
    [rp1, rp2].forEach((p, idx) => {
      const rx = 28 + p * 22;
      const ry = 4.5 + p * 4.5;
      ctx.strokeStyle = idx === 0
        ? `rgba(${th.waveLight.join(',')}, ${(1 - p) * 0.46})`
        : `rgba(${th.rippleTint.join(',')}, ${(1 - p) * 0.34})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(bx, state.boatY + 8, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.28;
    const reflY = state.boatY + 10;
    for (let row = 0; row < 14; row += 2) {
      const shift = Math.sin(t * 2.5 + row * 0.7) * (1.4 + row * 0.15);
      const rw = Math.max(14, 52 - row * 2.6);
      ctx.fillStyle = row < 5 ? '#5e3824' : `rgb(${th.waveDark.join(',')})`;
      ctx.fillRect(bx - rw / 2 + shift, reflY + row, rw, 1.6);
    }
    ctx.fillStyle = 'rgba(255, 240, 186, 0.75)';
    ctx.fillRect(bx - 33 + Math.sin(t * 3.2) * 1.6, reflY + 4, 4, 1.5);
    ctx.fillRect(bx - 32 - Math.sin(t * 2.9) * 1.8, reflY + 8, 2.5, 1.5);
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = `rgba(${th.waveDark.join(',')}, 0.58)`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx - 24, by + 5);
    ctx.lineTo(bx - 24, by + 15);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(tilt);

    const fx = 5;
    const fy = -20;

    // Fluttering scarf
    const wave1 = Math.sin(t * 4.8) * 2.4;
    const wave2 = Math.cos(t * 4.8 - 1.1) * 3.0;
    ctx.save();
    ctx.strokeStyle = th.scarf;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(fx + 5, fy + 9);
    ctx.quadraticCurveTo(fx + 12, fy + 8 + wave1, fx + 20, fy + 10 + wave2);
    ctx.stroke();
    ctx.restore();

    // Tunic / seated torso
    ctx.fillStyle = '#223846';
    ctx.beginPath();
    ctx.moveTo(fx - 3, fy + 9);
    ctx.quadraticCurveTo(fx + 2, fy + 7, fx + 7, fy + 10);
    ctx.lineTo(fx + 9, fy + 19);
    ctx.lineTo(fx - 5, fy + 19);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#3a5c6e';
    ctx.beginPath();
    ctx.moveTo(fx - 3, fy + 9);
    ctx.lineTo(fx + 2, fy + 9);
    ctx.lineTo(fx + 1, fy + 18);
    ctx.lineTo(fx - 4.5, fy + 18);
    ctx.closePath();
    ctx.fill();

    // Head & straw hat with theme-colored ribbon
    ctx.fillStyle = '#f2d3b6';
    ctx.beginPath();
    ctx.arc(fx + 1.5, fy + 5.2, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3d2a22';
    ctx.beginPath();
    ctx.arc(fx + 3.2, fy + 5.6, 2.4, -0.4, Math.PI * 0.9);
    ctx.fill();

    ctx.fillStyle = '#e8cc8e';
    ctx.beginPath();
    ctx.ellipse(fx + 1.5, fy + 2.4, 9.5, 2.2, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f5dea9';
    ctx.beginPath();
    ctx.ellipse(fx + 1.5, fy + 0.8, 5.4, 3.5, 0, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = th.ribbon;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(fx - 3.6, fy + 1.4);
    ctx.lineTo(fx + 6.6, fy + 1.4);
    ctx.stroke();

    // Stone-casting arm
    ctx.strokeStyle = '#325264';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (state.throwAnim > 0) {
      const p = 1 - state.throwAnim / 0.55;
      if (p < 0.35) {
        ctx.moveTo(fx - 1, fy + 11);
        ctx.lineTo(fx - 7, fy + 13);
        ctx.stroke();
        ctx.fillStyle = th.stoneHighlight;
        ctx.beginPath();
        ctx.arc(fx - 8.5, fy + 13, 1.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.moveTo(fx - 1, fy + 11);
        ctx.lineTo(fx - 10, fy + 9.5);
        ctx.stroke();
        ctx.fillStyle = '#f2d3b6';
        ctx.beginPath();
        ctx.arc(fx - 10.5, fy + 9.3, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.moveTo(fx - 1, fy + 11);
      ctx.lineTo(fx - 5.5, fy + 15);
      ctx.stroke();
      ctx.fillStyle = '#f2d3b6';
      ctx.beginPath();
      ctx.arc(fx - 6, fy + 15.2, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Wooden Rowboat Hull
    ctx.fillStyle = '#4e2c1a';
    ctx.beginPath();
    ctx.moveTo(-33, -4);
    ctx.quadraticCurveTo(0, -2, 31, -4);
    ctx.lineTo(27, 2);
    ctx.lineTo(-29, 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#9c6642';
    ctx.fillRect(-13, -3.5, 25, 2.5);

    const hullGrad = ctx.createLinearGradient(0, -6, 0, 10);
    hullGrad.addColorStop(0.0, '#d8a579');
    hullGrad.addColorStop(0.32, '#b67950');
    hullGrad.addColorStop(0.68, '#874f30');
    hullGrad.addColorStop(1.0, '#522e1b');
    ctx.fillStyle = hullGrad;
    ctx.beginPath();
    ctx.moveTo(-37, -7);
    ctx.quadraticCurveTo(-24, -2, 0, -2);
    ctx.quadraticCurveTo(22, -2, 34, -6);
    ctx.quadraticCurveTo(30, 6, 19, 9);
    ctx.lineTo(-22, 9);
    ctx.quadraticCurveTo(-33, 6, -37, -7);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = th.hullTrim;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-33.5, -1.2);
    ctx.quadraticCurveTo(0, 1.2, 31, -1.2);
    ctx.stroke();

    ctx.strokeStyle = '#f2cea8';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-37, -7);
    ctx.quadraticCurveTo(-22, -2.5, 0, -2.5);
    ctx.quadraticCurveTo(22, -2.5, 34, -6);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(64, 34, 18, 0.36)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-30, 3.2);
    ctx.quadraticCurveTo(0, 5.2, 27, 3.2);
    ctx.stroke();

    ctx.strokeStyle = '#deb185';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(8, -2);
    ctx.lineTo(31, -3.5);
    ctx.stroke();
    ctx.fillStyle = '#c48d5e';
    ctx.beginPath();
    ctx.ellipse(34, -3.8, 5, 2.2, -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Bow Lantern
    ctx.strokeStyle = '#5a3420';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-32, -5);
    ctx.lineTo(-32, -15);
    ctx.quadraticCurveTo(-34, -17, -37, -15);
    ctx.stroke();

    ctx.fillStyle = th.accent;
    ctx.fillRect(-39, -15, 4, 1.6);
    ctx.fillStyle = '#fff5c8';
    ctx.fillRect(-38.6, -13.4, 3.2, 3.8);
    ctx.fillStyle = th.accent;
    ctx.fillRect(-39, -9.6, 4, 1.4);

    ctx.strokeStyle = `rgba(${th.waveLight.join(',')}, 0.85)`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-24, 9.2);
    ctx.quadraticCurveTo(0, 10.6, 22, 9.2);
    ctx.stroke();

    ctx.restore();
  }

  // =========================================================================
  // Render Main Realistic Anime Scene (#scene-canvas)
  // =========================================================================
  function renderScene() {
    const th = state.theme;
    const w = state.cw;
    const h = state.ch;
    const hY = state.horizonY;
    const t = state.time;

    if (state.backdropCache) {
      ctx.drawImage(state.backdropCache, 0, 0);
    }

    // Subtle twilight stars on deep/dusk themes
    if (th.stars) {
      ctx.save();
      for (let i = 0; i < state.stars.length; i++) {
        const st = state.stars[i];
        const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * st.speed + st.phase));
        ctx.fillStyle = `rgba(255, 248, 244, ${tw * 0.75})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // High painted cirrus wisps
    ctx.save();
    for (let i = 0; i < state.wisps.length; i++) {
      const ws = state.wisps[i];
      const grad = ctx.createLinearGradient(ws.x, ws.y, ws.x + ws.len, ws.y);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      grad.addColorStop(0.35, `rgba(255, 252, 248, ${ws.alpha})`);
      grad.addColorStop(0.70, `rgba(${th.waveLight.join(',')}, ${ws.alpha * 0.7})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(ws.x, ws.y, ws.len, ws.thick);
    }
    ctx.restore();

    // Towering Ghibli Cumulonimbus Clouds
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w, hY);
    ctx.clip();

    for (let i = 0; i < state.backClouds.length; i++) {
      const c = state.backClouds[i];
      ctx.drawImage(c.sprite, Math.round(c.x), Math.round(c.y));
    }

    for (let i = 0; i < state.midClouds.length; i++) {
      const c = state.midClouds[i];
      const bobY = Math.sin(t * 0.45 + c.bobPhase) * 2.2;
      ctx.drawImage(c.sprite, Math.round(c.x), Math.round(c.y + bobY));
    }

    drawHorizonLandmarks(th);
    ctx.restore();

    for (let i = 0; i < state.gulls.length; i++) {
      drawSeagull(state.gulls[i]);
    }

    // Luminous horizon mist
    const mistGrad = ctx.createLinearGradient(0, hY - 8, 0, hY + 6);
    mistGrad.addColorStop(0, `rgba(${th.waveLight.join(',')}, 0)`);
    mistGrad.addColorStop(0.55, `rgba(${th.waveLight.join(',')}, 0.56)`);
    mistGrad.addColorStop(1, `rgba(${th.waveLight.join(',')}, 0)`);
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, hY - 8, w, 14);

    drawCloudReflections();

    // Ocean swells & diamond glints
    ctx.save();
    for (let i = 0; i < state.waves.length; i++) {
      const wv = state.waves[i];
      const shimmer = 0.5 + 0.5 * Math.sin(t * 2.2 + wv.phase);
      const alpha = wv.isLight ? 0.14 + shimmer * 0.24 : 0.10 + shimmer * 0.14;
      ctx.fillStyle = wv.isLight
        ? `rgba(${th.waveLight.join(',')}, ${alpha})`
        : `rgba(${th.waveDark.join(',')}, ${alpha})`;
      ctx.fillRect(wv.x, wv.y, wv.len, 0.9 + wv.depth * 1.1);
    }

    for (let i = 0; i < state.glints.length; i++) {
      const gl = state.glints[i];
      const pulse = Math.pow(0.5 + 0.5 * Math.sin(t * gl.speed + gl.phase), 4);
      if (pulse < 0.25) continue;
      const r = gl.size * pulse;
      ctx.fillStyle = `rgba(255, 255, 255, ${pulse * 0.92})`;
      ctx.fillRect(gl.x - r * 1.6, gl.y - 0.5, r * 3.2, 1.1);
      ctx.fillRect(gl.x - 0.5, gl.y - r, 1.1, r * 2);
    }
    ctx.restore();

    // Water contact ripples
    ctx.save();
    for (let i = 0; i < state.ripples.length; i++) {
      const r = state.ripples[i];
      if (r.delay > 0) continue;
      const p = r.age / r.maxAge;
      const ease = 1 - Math.pow(1 - p, 2.2);
      const rx = 5 + ease * r.maxRx;
      const ry = rx * 0.27;
      const fade = Math.pow(1 - p, 1.3);

      ctx.strokeStyle = `rgba(${th.waveDark.join(',')}, ${fade * 0.36})`;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y + 1.4, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = p < 0.28
        ? `rgba(255, 253, 250, ${fade * 0.94})`
        : `rgba(${th.rippleTint.join(',')}, ${fade * 0.84})`;
      ctx.lineWidth = p < 0.25 ? 1.8 : 1.3;
      ctx.beginPath();
      ctx.ellipse(r.x, r.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Contact point shimmer nodes
    for (let i = 0; i < state.contactPoints.length; i++) {
      const cp = state.contactPoints[i];
      const p = cp.age / cp.maxAge;
      const fade = Math.pow(1 - p, 1.35);
      const rx = 5.5 + (1 - p) * 2.5;
      const ry = rx * 0.34;

      ctx.fillStyle = `rgba(${th.waveLight.join(',')}, ${fade * 0.72})`;
      ctx.beginPath();
      ctx.ellipse(cp.x, cp.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 255, 255, ${fade * 0.95})`;
      ctx.beginPath();
      ctx.ellipse(cp.x, cp.y, rx * 0.45, ry * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    drawStillBoat(th);

    // Skipping arc trail
    ctx.save();
    for (let i = 0; i < state.trailPts.length; i++) {
      const tp = state.trailPts[i];
      const fade = Math.pow(1 - tp.age / tp.maxAge, 1.35);
      ctx.fillStyle = `rgba(255, 252, 248, ${fade * 0.78})`;
      ctx.beginPath();
      ctx.arc(tp.x, tp.y, tp.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Active skipping stones
    ctx.save();
    for (let i = 0; i < state.stones.length; i++) {
      const s = state.stones[i];
      const seg = s.segments[s.segIdx];
      const u = Math.min(1, s.segT);
      const shadowY = seg.from.y + (seg.to.y - seg.from.y) * u;

      ctx.fillStyle = `rgba(${th.waveDark.join(',')}, 0.34)`;
      ctx.beginPath();
      ctx.ellipse(s.x, shadowY, 4.2, 1.4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = th.stoneMain;
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, 4.2, 2.2, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = th.stoneHighlight;
      ctx.beginPath();
      ctx.ellipse(s.x - 0.6, s.y - 0.5, 2.6, 1.1, -0.15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Splash crowns & droplets
    ctx.save();
    for (let i = 0; i < state.splashes.length; i++) {
      const sp = state.splashes[i];
      const p = sp.age / sp.maxAge;
      const fade = Math.max(0, 1 - p * p);

      if (sp.isCrown) {
        const crownW = (10 + p * 14) * (0.65 + sp.strength * 0.5);
        const crownH = (12 + Math.sin(p * Math.PI) * 14) * (0.65 + sp.strength * 0.5);
        ctx.strokeStyle = `rgba(255, 253, 250, ${fade * 0.88})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sp.x - crownW * 0.6, sp.y);
        ctx.quadraticCurveTo(sp.x - crownW * 0.4, sp.y - crownH * 0.8, sp.x - crownW * 0.85, sp.y - crownH);
        ctx.moveTo(sp.x, sp.y);
        ctx.quadraticCurveTo(sp.x - 2, sp.y - crownH * 0.9, sp.x - 4, sp.y - crownH * 1.15);
        ctx.moveTo(sp.x + crownW * 0.5, sp.y);
        ctx.quadraticCurveTo(sp.x + crownW * 0.35, sp.y - crownH * 0.7, sp.x + crownW * 0.75, sp.y - crownH * 0.9);
        ctx.stroke();
      } else {
        ctx.fillStyle = sp.bright
          ? `rgba(255, 255, 255, ${fade * 0.92})`
          : `rgba(${th.rippleTint.join(',')}, ${fade * 0.84})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < state.bubbles.length; i++) {
      const b = state.bubbles[i];
      const fade = (1 - b.age / b.maxAge) * 0.74;
      ctx.strokeStyle = `rgba(255, 252, 248, ${fade})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // =========================================================================
  // Soft Anime Light Bloom & Contact Glows (#bloom-canvas)
  // =========================================================================
  function renderBloom() {
    const th = state.theme;
    const W = bloomCanvas.width;
    const H = bloomCanvas.height;
    const sx = W / state.cw;
    const sy = H / state.ch;
    const t = state.time;

    bCtx.clearRect(0, 0, W, H);

    // Warm lantern halo
    const bob = Math.sin(t * 1.75) * 2.1;
    const lx = (state.boatX - 37) * sx;
    const ly = (state.boatY + bob - 11.5) * sy;
    const lRad = (th.stars ? 34 : 24) * (0.9 + 0.1 * Math.sin(t * 3.8));
    const lGrad = bCtx.createRadialGradient(lx, ly, 0, lx, ly, lRad);
    lGrad.addColorStop(0, 'rgba(255, 242, 186, 0.58)');
    lGrad.addColorStop(0.5, `rgba(${th.glowRgb.join(',')}, 0.16)`);
    lGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    bCtx.fillStyle = lGrad;
    bCtx.beginPath();
    bCtx.arc(lx, ly, lRad, 0, Math.PI * 2);
    bCtx.fill();

    // Contact-point water halos
    for (let i = 0; i < state.glowRings.length; i++) {
      const gr = state.glowRings[i];
      const p = gr.age / gr.maxAge;
      const ease = 1 - Math.pow(1 - p, 2);
      const cx = gr.x * sx;
      const cy = gr.y * sy;
      const rx = (10 + ease * gr.maxR) * sx;
      const alpha = Math.pow(1 - p, 1.5) * (0.48 + gr.strength * 0.32);

      bCtx.save();
      bCtx.translate(cx, cy);
      bCtx.scale(1, 0.30);

      const rg = bCtx.createRadialGradient(0, 0, rx * 0.12, 0, 0, rx);
      rg.addColorStop(0, `rgba(255, 253, 250, ${alpha * 0.55})`);
      rg.addColorStop(0.58, `rgba(${th.glowRgb.join(',')}, ${alpha * 0.38})`);
      rg.addColorStop(1, `rgba(${th.glowRgb.join(',')}, 0)`);

      bCtx.fillStyle = rg;
      bCtx.beginPath();
      bCtx.arc(0, 0, rx, 0, Math.PI * 2);
      bCtx.fill();
      bCtx.restore();
    }

    // Active airborne skipping stone gleam
    for (let i = 0; i < state.stones.length; i++) {
      const s = state.stones[i];
      const cx = s.x * sx;
      const cy = s.y * sy;
      const sg = bCtx.createRadialGradient(cx, cy, 0, cx, cy, 16);
      sg.addColorStop(0, 'rgba(255, 253, 250, 0.55)');
      sg.addColorStop(0.55, `rgba(${th.glowRgb.join(',')}, 0.22)`);
      sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
      bCtx.fillStyle = sg;
      bCtx.beginPath();
      bCtx.arc(cx, cy, 16, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  // =========================================================================
  // Resize Handling
  // =========================================================================
  function resize() {
    const prevW = state.cw;
    const prevH = state.ch;
    const hadPrev = Boolean(state.backdropCache);

    state.width = window.innerWidth;
    state.height = window.innerHeight;

    const pixelRatioScale = state.width < 640 ? 1.35 : state.width > 1600 ? 1.85 : 1.65;
    state.cw = Math.max(320, Math.min(960, Math.round(state.width / pixelRatioScale)));
    state.ch = Math.max(240, Math.round(state.cw * (state.height / state.width)));

    sceneCanvas.width = state.cw;
    sceneCanvas.height = state.ch;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bloomCanvas.width = Math.round(state.width * dpr);
    bloomCanvas.height = Math.round(state.height * dpr);

    state.horizonY = Math.round(state.ch * 0.57);
    state.boatX = Math.round(state.cw * (state.width < 640 ? 0.74 : 0.76));
    state.boatY = Math.round(state.horizonY + (state.ch - state.horizonY) * 0.42);

    if (hadPrev && (prevW !== state.cw || prevH !== state.ch)) {
      const rx = state.cw / prevW;
      const ry = state.ch / prevH;
      const scalePt = (o) => { o.x *= rx; o.y *= ry; };
      state.ripples.forEach(scalePt);
      state.contactPoints.forEach(scalePt);
      state.glowRings.forEach(scalePt);
      state.trailPts.forEach(scalePt);
      state.splashes.forEach(scalePt);
      state.bubbles.forEach(scalePt);
      state.stones.forEach((s) => {
        s.x *= rx;
        s.y *= ry;
        s.segments.forEach((seg) => {
          seg.from.x *= rx;
          seg.from.y *= ry;
          seg.to.x *= rx;
          seg.to.y *= ry;
        });
      });
    }

    buildBackdropCache();
    buildClouds();
    initAmbient();
  }

  // =========================================================================
  // Interactions: Login / Signup Tabs, Auth Form, Theme Swatches & Tap-on-Water
  // =========================================================================
  let statusTimer = null;
  let authMode = 'login';

  function getDashboardHref() {
    if (openDashLink) return openDashLink.href;
    return './dashboard/';
  }

  function showStatus(htmlContent, isError = false, keepLonger = false) {
    formStatus.innerHTML = htmlContent;
    formStatus.classList.toggle('error', isError);
    formStatus.classList.add('visible');
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      formStatus.classList.remove('visible');
    }, keepLonger ? 7000 : 4200);
  }

  function setAuthMode(mode) {
    authMode = mode === 'signup' ? 'signup' : 'login';
    document.body.setAttribute('data-auth-mode', authMode);
    authTabs.forEach((tab) => {
      const active = tab.dataset.authTab === authMode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    if (submitBtn) {
      submitBtn.textContent = authMode === 'signup' ? 'إنشاء حساب جديد' : 'تسجيل الدخول';
    }
    if (passwordInput) {
      passwordInput.setAttribute('autocomplete', authMode === 'signup' ? 'new-password' : 'current-password');
    }
    formStatus.classList.remove('visible');
  }

  authTabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.stopPropagation();
      setAuthMode(tab.dataset.authTab);
    });
  });

  if (togglePassBtn && passwordInput) {
    togglePassBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const hidden = passwordInput.type === 'password';
      passwordInput.type = hidden ? 'text' : 'password';
    });
  }

  if (forgotBtn) {
    forgotBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showStatus('أدخل بريدك الإلكتروني وسنرسل رابط الاستعادة');
      if (emailInput) emailInput.focus();
    });
  }

  oauthBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const provider = btn.dataset.oauth;
      state.loopTimer = 0;
      launchSkippingStone();
      showStatus(
        `<span>تم التحقق عبر ${provider} —</span> <a class="status-dash-link" href="${getDashboardHref()}">فتح لوحة التحكم ←</a>`,
        false,
        true
      );
    });
  });

  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const pass = passwordInput ? passwordInput.value : '';

      if (authMode === 'signup' && name.length < 2) {
        showStatus('يرجى إدخال الاسم الكامل', true);
        if (nameInput) nameInput.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showStatus('يرجى إدخال بريد إلكتروني صحيح', true);
        if (emailInput) emailInput.focus();
        return;
      }

      if (pass.length < 6) {
        showStatus('كلمة المرور يجب أن تكون ٦ أحرف على الأقل', true);
        if (passwordInput) passwordInput.focus();
        return;
      }

      state.loopTimer = 0;
      launchSkippingStone();
      const welcome = authMode === 'signup' ? `أهلاً ${name}!` : 'تم تسجيل دخولك بنجاح —';
      showStatus(
        `<span>${welcome}</span> <a class="status-dash-link" href="${getDashboardHref()}">فتح لوحة التحكم ←</a>`,
        false,
        true
      );
    });
  }

  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyTheme(btn.dataset.theme, false);
    });
  });

  if (customColorInput) {
    customColorInput.addEventListener('input', (e) => {
      e.stopPropagation();
      applyTheme(e.target.value, true);
    });
  }

  stage.addEventListener('click', (e) => {
    if (e.target.closest('.auth-panel') || e.target.closest('.color-bar-wrap')) return;
    const rect = stage.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * state.cw;
    const clickY = ((e.clientY - rect.top) / rect.height) * state.ch;

    if (clickY >= state.horizonY + 8) {
      if (clickX < state.boatX - 40) {
        state.loopTimer = 0;
        launchSkippingStone();
      } else {
        launchSkippingStone({
          customStart: true,
          startX: Math.min(state.cw - 24, clickX + 42),
          startY: clickY - 20,
          waterY: clickY,
        });
      }
    }
  });

  window.addEventListener('resize', resize);

  // =========================================================================
  // Main Loop & Boot
  // =========================================================================
  let lastTs = performance.now();

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;

    update(dt);
    renderScene();
    renderBloom();
    requestAnimationFrame(frame);
  }

  // Read optional ?theme= or ?color= URL parameter (e.g. from Shadda Color Lab!)
  const params = new URLSearchParams(window.location.search);
  const qColor = params.get('color');
  const qTheme = params.get('theme');
  if (qColor && /^#?[0-9a-fA-F]{6}$/.test(qColor)) {
    applyTheme(qColor.startsWith('#') ? qColor : `#${qColor}`, true);
  } else if (qTheme) {
    applyTheme(qTheme, false);
  } else {
    applyTheme('sea', false);
  }

  resize();
  for (let i = 0; i < 100; i++) {
    update(1 / 60);
  }
  renderScene();
  renderBloom();
  requestAnimationFrame(() => {
    document.body.classList.add('theme-ready');
    requestAnimationFrame(frame);
  });
})();
