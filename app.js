(() => {
  const html = document.documentElement;

  const PALETTES = {
    original: {
      heading: "الهوية الأصلية — بني ونحاسي",
      primaryHex: "#824127",
      secondaryHex: "#CE9567",
      lightCanvas: "#EFE1D8",
      darkCanvas: "#191A19",
      desc: "الهوية الأصلية لشدّة: البني العميق (#824127) مع النحاسي الدافئ (#CE9567) فوق الخلفية الكريمية (#EFE1D8) أو الفحمية (#191A19).",
      tokens: [
        { name: "الشعار", hex: "#824127" },
        { name: "النحاسي", hex: "#CE9567" },
        { name: "الخلفية", light: "#EFE1D8", dark: "#191A19" },
        { name: "النص", light: "#191A19", dark: "#EFE1D8" },
      ],
    },
    gold: {
      heading: "ذهبي — Gold",
      primaryHex: "#FCC86C",
      secondaryHex: "#FCC86C",
      lightCanvas: "#F2F2F0",
      darkCanvas: "#0B0B0C",
      desc: "تباين أبيض وأسود حاد مع لمسات مركّزة بالذهبي (#FCC86C) في الوضع الفاتح، وخلفية فحمية في الداكن.",
      tokens: [
        { name: "الشعار", hex: "#FCC86C" },
        { name: "الثانوي", hex: "#FCC86C" },
        { name: "الخلفية", light: "#F2F2F0", dark: "#0B0B0C" },
        { name: "الحبر", light: "#0A0A0A", dark: "#F4F4F5" },
      ],
    },
    crimson: {
      heading: "أحمر قرمزي — Crimson",
      primaryHex: "#BA3727",
      secondaryHex: "#BA3727",
      lightCanvas: "#F2F2F0",
      darkCanvas: "#0B0B0C",
      desc: "تباين أبيض وأسود حاد مع لمسات مركّزة بالأحمر القرمزي (#BA3727) في الوضع الفاتح، وخلفية فحمية في الداكن.",
      tokens: [
        { name: "الشعار", hex: "#BA3727" },
        { name: "الثانوي", hex: "#BA3727" },
        { name: "الخلفية", light: "#F2F2F0", dark: "#0B0B0C" },
        { name: "الحبر", light: "#0A0A0A", dark: "#F4F4F5" },
      ],
    },
    burgundy: {
      heading: "عنابي — Burgundy",
      primaryHex: "#7A1F31",
      secondaryHex: "#7A1F31",
      lightCanvas: "#EFEFF1",
      darkCanvas: "#0B0B0C",
      desc: "لون الشعار العنابي العميق (#7A1F31) على خلفية موحّدة لمقارنة مباشرة بين جميع الخيارات.",
      tokens: [
        { name: "الشعار", hex: "#7A1F31" },
        { name: "الثانوي", hex: "#7A1F31" },
        { name: "الخلفية", light: "#EFEFF1", dark: "#0B0B0C" },
        { name: "النص", light: "#09090B", dark: "#F4F4F5" },
      ],
    },
    teal: {
      heading: "فيروزي — Turquoise",
      primaryHex: "#32BFCA",
      secondaryHex: "#32BFCA",
      lightCanvas: "#EFEFF1",
      darkCanvas: "#1F1F1F",
      desc: "لون الشعار الفيروزي المشرق (#32BFCA) مع خلفية رمادي جرافيت داكن (#1F1F1F) في الوضع الداكن.",
      tokens: [
        { name: "الشعار", hex: "#32BFCA" },
        { name: "الثانوي", hex: "#32BFCA" },
        { name: "الخلفية", light: "#EFEFF1", dark: "#1F1F1F" },
        { name: "النص", light: "#09090B", dark: "#F4F4F5" },
      ],
    },
    terracotta: {
      heading: "برتقالي طيني — Terracotta",
      primaryHex: "#C56930",
      secondaryHex: "#C56930",
      lightCanvas: "#F2F2F0",
      darkCanvas: "#0B0B0C",
      desc: "تباين أبيض وأسود حاد مع لمسات مركّزة بالبرتقالي الطيني (#C56930) في الوضع الفاتح، وخلفية فحمية في الداكن.",
      tokens: [
        { name: "الشعار", hex: "#C56930" },
        { name: "الثانوي", hex: "#C56930" },
        { name: "الخلفية", light: "#F2F2F0", dark: "#0B0B0C" },
        { name: "الحبر", light: "#0A0A0A", dark: "#F4F4F5" },
      ],
    },
    lavender: {
      heading: "خزامى — Saudi Lavender",
      primaryHex: "#9767D2",
      secondaryHex: "#9767D2",
      lightCanvas: "#EFEFF1",
      darkCanvas: "#0B0B0C",
      desc: "لون الخزامى السعودي المستوحى من سجاد المراسم الملكية وصحاري المملكة في الربيع (#9767D2).",
      tokens: [
        { name: "الشعار", hex: "#9767D2" },
        { name: "الثانوي", hex: "#9767D2" },
        { name: "الخلفية", light: "#EFEFF1", dark: "#0B0B0C" },
        { name: "النص", light: "#09090B", dark: "#F4F4F5" },
      ],
    },
    pantone: {
      heading: "بانتون ٢٧ — Aqua Splash",
      primaryHex: "#85CED1",
      secondaryHex: "#85CED1",
      lightCanvas: "#EFEFF1",
      darkCanvas: "#1F1F1F",
      desc: "لون السنة الرسمي من Pantone لعام ٢٠٢٧ (PANTONE 14-4812 Aqua Splash — #85CED1) مع خلفية #1F1F1F في الوضع الداكن.",
      tokens: [
        { name: "الشعار", hex: "#85CED1" },
        { name: "الثانوي", hex: "#85CED1" },
        { name: "الخلفية", light: "#EFEFF1", dark: "#1F1F1F" },
        { name: "النص", light: "#09090B", dark: "#F4F4F5" },
      ],
    },
    "pantone-cloud": {
      heading: "بانتون ٢٧ سحابي — Cloud & Sea",
      primaryHex: "#85CED1",
      secondaryHex: "#85CED1",
      lightCanvas: "#F0EEE9",
      darkCanvas: "#1F1F1F",
      desc: "مزيج بين السحاب والبحر: لون بانتون ٢٠٢٧ (Aqua Splash #85CED1) فوق خلفية بانتون ٢٠٢٦ (Cloud Dancer #F0EEE9).",
      tokens: [
        { name: "البحر (٢٧)", hex: "#85CED1" },
        { name: "الثانوي", hex: "#85CED1" },
        { name: "السحاب (٢٦)", light: "#F0EEE9", dark: "#1F1F1F" },
        { name: "النص", light: "#122426", dark: "#F0EEE9" },
      ],
    },
    "burgundy-gold": {
      heading: "عنابي ذهبي — Burgundy & Gold",
      primaryHex: "#7A1F31",
      secondaryHex: "#FCC86C",
      lightCanvas: "#F4F1EE",
      darkCanvas: "#0B0B0C",
      desc: "العنابي (#7A1F31) للشعار والأزرار الرئيسية مع الذهبي (#FCC86C) كلون ثانوي للأزرار المساندة والشارات والمؤشرات.",
      tokens: [
        { name: "الشعار", hex: "#7A1F31" },
        { name: "الثانوي", hex: "#FCC86C" },
        { name: "الخلفية", light: "#F4F1EE", dark: "#0B0B0C" },
        { name: "النص", light: "#18080C", dark: "#F4F4F5" },
      ],
    },
    "gold-burgundy": {
      heading: "ذهبي عنابي — Gold & Burgundy",
      primaryHex: "#FCC86C",
      secondaryHex: "#7A1F31",
      lightCanvas: "#F4F1EE",
      darkCanvas: "#0B0B0C",
      desc: "الذهبي (#FCC86C) للشعار والأزرار الرئيسية مع العنابي (#7A1F31) كلون ثانوي للأزرار المساندة والشارات والمؤشرات.",
      tokens: [
        { name: "الشعار", hex: "#FCC86C" },
        { name: "الثانوي", hex: "#7A1F31" },
        { name: "الخلفية", light: "#F4F1EE", dark: "#0B0B0C" },
        { name: "النص", light: "#18080C", dark: "#F4F4F5" },
      ],
    },
    "burgundy-classic": {
      heading: "عنابي ١ — Classic Burgundy",
      primaryHex: "#7A1F31",
      secondaryHex: "#FCC86C",
      lightCanvas: "#E8DED2",
      darkCanvas: "#1B191C",
      desc: "العنابي الكلاسيكي (#7A1F31) للشعار والأزرار الرئيسية مع الأصفر الذهبي (#FCC86C) كلون ثانوي فوق خلفية #E8DED2 أو #1B191C.",
      tokens: [
        { name: "العنابي", hex: "#7A1F31" },
        { name: "الثانوي", hex: "#FCC86C" },
        { name: "الخلفية", light: "#E8DED2", dark: "#1B191C" },
        { name: "النص", light: "#1B191C", dark: "#F3ECE4" },
      ],
    },
    "burgundy-plum": {
      heading: "عنابي ٢ — Deep Plum Burgundy",
      primaryHex: "#6F1E3E",
      secondaryHex: "#FCC86C",
      lightCanvas: "#E8DED2",
      darkCanvas: "#1B191C",
      desc: "العنابي العميق المائل للبرقوقي (#6F1E3E) مع الأصفر الذهبي (#FCC86C) كلون ثانوي فوق خلفية #E8DED2 أو #1B191C.",
      tokens: [
        { name: "العنابي", hex: "#6F1E3E" },
        { name: "الثانوي", hex: "#FCC86C" },
        { name: "الخلفية", light: "#E8DED2", dark: "#1B191C" },
        { name: "النص", light: "#1B191C", dark: "#F3ECE4" },
      ],
    },
    "burgundy-vivid": {
      heading: "عنابي ٣ — Vivid Burgundy",
      primaryHex: "#AB2A46",
      secondaryHex: "#FCC86C",
      lightCanvas: "#E8DED2",
      darkCanvas: "#1B191C",
      desc: "العنابي الزاهي المشرق (#AB2A46) مع الأصفر الذهبي (#FCC86C) كلون ثانوي فوق خلفية #E8DED2 أو #1B191C.",
      tokens: [
        { name: "العنابي", hex: "#AB2A46" },
        { name: "الثانوي", hex: "#FCC86C" },
        { name: "الخلفية", light: "#E8DED2", dark: "#1B191C" },
        { name: "النص", light: "#1B191C", dark: "#F3ECE4" },
      ],
    },
    naqua: {
      heading: "نقوة — Naqua Emerald",
      primaryHex: "#00623A",
      secondaryHex: "#3ECF8E",
      lightCanvas: "#F2F5F3",
      darkCanvas: "#141414",
      desc: "هوية نقوة (trynaqua.com): الأخضر الزمردي العميق (#00623A) للأزرار والشعار مع الأخضر المضيء (#3ECF8E) للأيقونات واللمسات فوق خلفية كربونية داكنة (#141414) أو فاتحة (#F2F5F3).",
      tokens: [
        { name: "الأساسي", hex: "#00623A" },
        { name: "الزمردي", hex: "#3ECF8E" },
        { name: "الخلفية", light: "#F2F5F3", dark: "#141414" },
        { name: "النص", light: "#111815", dark: "#FAFAFA" },
      ],
    },
  };

  const TAB_CONTENT = {
    overview: {
      title: "حضور الهوية داخل الواجهة",
      body: "يُظهر هذا التبويب كيف ينسجم لون شعار شدّة مع الأسطح والحدود والعناوين بألوان صافية بدون أي تدرجات لونية.",
    },
    surface: {
      title: "الفرق بين الأنماط الثلاثة",
      body: "Normal (shadcn) بأسطح صلبة، وSea Glass بزجاج مصنفر وملمس Noise واضح، وAcrylic (CUSPAI) بألواح أكريليك مزدوجة الإطار فوق شبكة هندسية وقنوات زجاجية شفافة.",
    },
    contrast: {
      title: "خلفية موحّدة للمقارنة العادلة",
      body: "تم توحيد الخلفية الداكنة (#0B0B0C) والفاتحة (#EFEFF1) عبر جميع الخيارات اللونية الخمسة بحيث يظهر تأثير لون الشعار وحده بوضوح.",
    },
  };

  const state = {
    palette: "burgundy-plum",
    style: "acrylic",
    mode: "light",
    progress: 74,
    lightStep: 700,
    darkStep: 400,
    customPrimary: null,
    customSecondary: null,
    customCanvas: null,
  };

  const SHADE_STEPS = [100, 200, 300, 400, 500, 600, 700, 800, 900];

  const headingEl = document.getElementById("palette-heading");
  const descEl = document.getElementById("palette-description");
  const styleLabelEl = document.getElementById("active-style-label");
  const tokenStripEl = document.getElementById("token-strip");
  const toastEl = document.getElementById("copy-toast");
  const btnFeedbackEl = document.getElementById("btn-feedback");
  const tabPanelEl = document.getElementById("tab-panel");
  const progressValueEl = document.getElementById("progress-value");
  const progressFillEl = document.getElementById("progress-fill");
  const boostBtn = document.getElementById("boost-progress-btn");
  const gradientsGridEl = document.getElementById("gradients-grid");
  const shadeScaleEl = document.getElementById("shade-scale");
  const scaleModeSummaryEl = document.getElementById("scale-mode-summary");
  const bentoPosterEl = document.getElementById("shadda-bento-poster");
  const bentoActiveLabelEl = document.getElementById("bento-active-label");

  const pickPrimary = document.getElementById("pick-primary");
  const pickSecondary = document.getElementById("pick-secondary");
  const pickCanvas = document.getElementById("pick-canvas");
  const valPrimary = document.getElementById("val-primary");
  const valSecondary = document.getElementById("val-secondary");
  const valCanvas = document.getElementById("val-canvas");
  const resetBtn = document.getElementById("reset-colors-btn");

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16),
    };
  }

  function luminance({ r, g, b }) {
    const f = (c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }

  function shadeHex(hex, delta) {
    const { r, g, b } = hexToRgb(hex);
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return (
      "#" +
      [clamp(r + delta), clamp(g + delta), clamp(b + delta)]
        .map((v) => v.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase()
    );
  }

  function clearCustomVars() {
    const vars = [
      "--logo-bg",
      "--logo-fg",
      "--primary",
      "--primary-hover",
      "--primary-fg",
      "--accent",
      "--ring",
      "--secondary",
      "--secondary-hover",
      "--secondary-fg",
      "--secondary-soft",
      "--secondary-soft-border",
      "--primary-soft",
      "--primary-soft-border",
      "--canvas",
      "--surface",
      "--surface-subtle",
      "--surface-hover",
    ];
    vars.forEach((v) => html.style.removeProperty(v));
  }

  function renderGradients(primaryHex, secondaryHex, canvasHex) {
    if (!gradientsGridEl) return;
    const deeper = shadeHex(primaryHex, -26);
    const brighter = shadeHex(primaryHex, 28);
    const darkBase = "#1B191C";
    const lightBase = "#E8DED2";

    const pRgb = hexToRgb(primaryHex);
    const sRgb = hexToRgb(secondaryHex);

    const presets = [
      {
        name: "مخمل عنابي",
        tag: "عميق · هيرو",
        css: `linear-gradient(135deg, ${darkBase} 0%, ${primaryHex} 56%, ${brighter} 100%)`,
        stops: `${darkBase} → ${primaryHex} → ${brighter}`,
        light: false,
      },
      {
        name: "غروب ملكي",
        tag: "عنابي + أصفر",
        css: `linear-gradient(125deg, ${deeper} 0%, ${primaryHex} 48%, ${secondaryHex} 100%)`,
        stops: `${deeper} → ${primaryHex} → ${secondaryHex}`,
        light: false,
      },
      {
        name: "حرير دافئ",
        tag: "خلفية ناعمة",
        css: `radial-gradient(circle at 82% 18%, rgba(${sRgb.r}, ${sRgb.g}, ${sRgb.b}, 0.58) 0%, transparent 56%), radial-gradient(circle at 16% 88%, rgba(${pRgb.r}, ${pRgb.g}, ${pRgb.b}, 0.24) 0%, transparent 58%), ${lightBase}`,
        stops: `${lightBase} + ${primaryHex} + ${secondaryHex}`,
        light: true,
      },
    ];

    gradientsGridEl.innerHTML = "";
    presets.forEach((g) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `gradient-card${g.light ? " is-light-grad" : ""}`;
      card.style.background = g.css;
      card.title = "انقر لنسخ كود CSS";
      card.innerHTML = `
        <div class="gradient-card-top">
          <span class="gradient-tag">${g.tag}</span>
          <svg width="24" height="24" viewBox="0 0 106 106" aria-hidden="true">
            <rect x="0" y="0" width="106" height="106" rx="22" fill="${g.light ? primaryHex : "rgba(255,255,255,0.2)"}"/>
            <path fill="#FFFFFF" d="M72.32,35.83c2.56,3.65,4.2,9.31,4.2,14.06,0,9.68-6.94,18.44-14.06,18.44-6.39,0-10.59-7.12-10.23-12.05-1.46,6.39-6.21,13.88-13.88,13.88s-10.96-6.76-7.67-18.81l1.83-6.76h2.01c-1.46,8.95,1.46,12.24,6.94,12.24,8.22,0,11.87-7.67,13.88-14.06h1.83c-.55,7.85.55,12.24,9.13,12.78,0,0,5.3.37,6.76.55-1.83-3.29-4.75-7.31-7.49-10.41l4.93-9.86h1.83Z"/>
          </svg>
        </div>
        <div class="gradient-meta">
          <span class="gradient-name">${g.name}</span>
          <span class="gradient-stops">${g.stops}</span>
        </div>
      `;
      card.addEventListener("click", () => {
        const snippet = `background: ${g.css};`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(snippet).catch(() => {});
        }
        showToast(`تم نسخ تدرّج "${g.name}"`);
      });
      gradientsGridEl.appendChild(card);
    });
  }

  function rgbToHsl({ r, g, b }) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
      else if (max === gn) h = (bn - rn) / d + 2;
      else h = (rn - gn) / d + 4;
      h *= 60;
    }
    return { h, s: s * 100, l: l * 100 };
  }

  function hslToHex(h, s, l) {
    const hn = ((h % 360) + 360) % 360;
    const sn = Math.max(0, Math.min(100, s)) / 100;
    const ln = Math.max(0, Math.min(100, l)) / 100;
    const c = (1 - Math.abs(2 * ln - 1)) * sn;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = ln - c / 2;
    let r = 0, g = 0, b = 0;
    if (hn < 60) [r, g, b] = [c, x, 0];
    else if (hn < 120) [r, g, b] = [x, c, 0];
    else if (hn < 180) [r, g, b] = [0, c, x];
    else if (hn < 240) [r, g, b] = [0, x, c];
    else if (hn < 300) [r, g, b] = [x, 0, c];
    else [r, g, b] = [c, 0, x];
    return (
      "#" +
      [r + m, g + m, b + m]
        .map((v) => Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase()
    );
  }

  // Generate rich, jewel-saturated 100–900 HSL tonal ramp:
  // Step 700 = exact base hex; for #6F1E3E (عنابي ٢), step 400 = exact #AB2A46 (عنابي ٣ 700)
  // For #00623A (نقوة), preserve exact trynaqua.com stops: 400=#3ECF8E, 700=#00623A, 800=#005234
  function buildShadeScale(baseHex) {
    const clean = baseHex.toUpperCase();
    if (clean === "#00623A") {
      return {
        100: "#C7F5DF",
        200: "#96EAC3",
        300: "#67DDA7",
        400: "#3ECF8E",
        500: "#1FA96E",
        600: "#0E8553",
        700: "#00623A",
        800: "#005234",
        900: "#003B23",
      };
    }
    const { h, s, l } = rgbToHsl(hexToRgb(clean));
    const isPlum = clean === "#6F1E3E";

    const deltas = {
      100: { dl: 40, ds: -4, dh: isPlum ? 10.7 : 0 },
      200: { dl: 30, ds: 2, dh: isPlum ? 10.7 : 0 },
      300: { dl: 21, ds: 4, dh: isPlum ? 10.7 : 0 },
      400: { dl: 14.2, ds: 3.2, dh: isPlum ? 10.7 : 0 },
      500: { dl: 9.2, ds: 2.2, dh: isPlum ? 7.0 : 0 },
      600: { dl: 4.5, ds: 1.1, dh: isPlum ? 3.5 : 0 },
      700: { dl: 0, ds: 0, dh: 0 },
      800: { dl: -7.5, ds: 2, dh: 0 },
      900: { dl: -14.5, ds: 4, dh: 0 },
    };

    const scale = {};
    const isLightBase = l > 58;
    for (const step of SHADE_STEPS) {
      if (step === 700) {
        scale[step] = clean;
      } else if (isPlum && step === 400) {
        scale[step] = "#AB2A46";
      } else if (isLightBase) {
        // Keep already-bright hues (Gold, Aqua Splash) vibrant instead of washing out to white
        const lightMap = { 100: 18, 200: 12, 300: 6, 400: 0, 500: -6, 600: -12, 800: -18, 900: -28 };
        const dl = lightMap[step] ?? 0;
        const nextL = Math.min(90, Math.max(18, l + dl));
        scale[step] = dl === 0 ? clean : hslToHex(h, Math.min(88, Math.max(30, s + (dl < 0 ? 4 : -4))), nextL);
      } else {
        const { dl, ds, dh } = deltas[step];
        const nextS = Math.min(78, Math.max(25, s + ds));
        const nextL = Math.min(88, Math.max(9, l + dl));
        scale[step] = hslToHex(h + dh, nextS, nextL);
      }
    }
    return scale;
  }

  function getActiveStep() {
    return state.mode === "dark" ? state.darkStep : state.lightStep;
  }

  function renderShadeScale(baseHex, scale) {
    if (!shadeScaleEl) return;
    const currentStep = getActiveStep();

    if (scaleModeSummaryEl) {
      scaleModeSummaryEl.innerHTML = `فاتح: <strong>${state.lightStep}</strong> · داكن: <strong>${state.darkStep}</strong>`;
    }

    shadeScaleEl.innerHTML = "";
    SHADE_STEPS.forEach((step) => {
      const hex = scale[step];
      const isCurrent = step === currentStep;
      const isLightPick = step === state.lightStep;
      const isDarkPick = step === state.darkStep;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `shade-step-btn${isCurrent ? " is-current-mode" : ""}`;
      btn.setAttribute("aria-pressed", String(isCurrent));
      btn.title = `درجة ${step} (${hex}) — للوضع ${state.mode === "dark" ? "الداكن" : "الفاتح"}`;

      let badgesHtml = "";
      if (isLightPick || isDarkPick) {
        badgesHtml = `<span class="shade-badges">${
          isLightPick ? '<span class="shade-mode-pip is-light-pip" title="مختار للفاتح">ف</span>' : ""
        }${
          isDarkPick ? '<span class="shade-mode-pip is-dark-pip" title="مختار للداكن">د</span>' : ""
        }</span>`;
      }

      btn.innerHTML = `
        ${badgesHtml}
        <span class="shade-swatch" style="background:${hex}"></span>
        <span>${step}</span>
      `;

      btn.addEventListener("click", () => {
        if (state.mode === "dark") {
          state.darkStep = step;
        } else {
          state.lightStep = step;
        }
        syncControls();
        showToast(
          `تدرّج ${state.mode === "dark" ? "الداكن" : "الفاتح"}: ${step} (${hex})`
        );
      });

      shadeScaleEl.appendChild(btn);
    });
  }

  function syncBentoPoster(info, scale, activeSecondary, activeCanvas) {
    if (!bentoPosterEl) return;
    const lightPrimary = scale[state.lightStep] || info.primaryHex || "#6F1E3E";
    const darkPrimary = scale[state.darkStep] || lightPrimary;
    const deepPrimary = scale[800] || shadeHex(lightPrimary, -24);

    const lpRgb = hexToRgb(lightPrimary);
    const dpRgb = hexToRgb(darkPrimary);
    const secRgb = hexToRgb(activeSecondary);

    const isLightLP = luminance(lpRgb) > 0.42;
    const isLightDP = luminance(dpRgb) > 0.42;
    const isLightSec = luminance(secRgb) > 0.42;

    const lightCanvas = (state.mode === "light" && state.customCanvas) ? activeCanvas : (info.lightCanvas || "#E8DED2");
    const darkCanvas = (state.mode === "dark" && state.customCanvas) ? activeCanvas : (info.darkCanvas || "#1B191C");
    const lightCard = shadeHex(lightCanvas, 13);
    const darkSurface = shadeHex(darkCanvas, 12);

    const statHex = isLightLP ? shadeHex(lightPrimary, -52) : lightPrimary;
    const accentOnDark = luminance(secRgb) > 0.22 ? activeSecondary : darkPrimary;
    const isDualGoldBurgundy = state.palette === "gold-burgundy";

    const vars = {
      "--bp-canvas": lightCanvas,
      "--bp-light-card": lightCard,
      "--bp-dark-card": darkCanvas,
      "--bp-dark-surface": darkSurface,
      "--bp-dark-text": "#F3ECE4",
      "--bp-dark-muted": "#9B9188",
      "--bp-ink": darkCanvas,
      "--bp-ink-muted": "#5C5356",
      "--bp-primary": lightPrimary,
      "--bp-primary-deep": deepPrimary,
      "--bp-primary-fg": isLightLP ? "#1B191C" : "#FFFFFF",
      "--bp-primary-dark": darkPrimary,
      "--bp-primary-dark-fg": isLightDP ? "#1B191C" : "#FFFFFF",
      "--bp-accent-tile": activeSecondary,
      "--bp-accent-tile-fg": isLightSec ? "#1B191C" : "#FFFFFF",
      "--bp-accent-tile-sub": isLightSec ? "rgba(27,25,28,0.78)" : "rgba(255,255,255,0.84)",
      "--bp-accent-on-dark": isDualGoldBurgundy ? "#FCC86C" : accentOnDark,
      "--bp-stat": isDualGoldBurgundy ? activeSecondary : statHex,
      "--bp-pill-bg": `rgba(${lpRgb.r}, ${lpRgb.g}, ${lpRgb.b}, 0.12)`,
      "--bp-pill-fg": isDualGoldBurgundy ? activeSecondary : statHex,
      "--bp-bar-bg": shadeHex(lightCanvas, -10),
      "--bp-glow-1": `rgba(${secRgb.r}, ${secRgb.g}, ${secRgb.b}, 0.28)`,
      "--bp-glow-2": `rgba(${lpRgb.r}, ${lpRgb.g}, ${lpRgb.b}, 0.14)`,
      "--bp-hero-glow": `rgba(${dpRgb.r}, ${dpRgb.g}, ${dpRgb.b}, 0.36)`,
      "--bp-light-logo-bg": lightPrimary,
      "--bp-light-logo-fg": isLightLP ? "#1B191C" : "#FFFFFF",
      "--bp-phone-frame-bg": `linear-gradient(155deg, ${lightPrimary} 0%, ${deepPrimary} 100%)`,
    };

    Object.entries(vars).forEach(([k, v]) => bentoPosterEl.style.setProperty(k, v));
    if (bentoActiveLabelEl) {
      bentoActiveLabelEl.textContent = `${info.heading} · فاتح ${lightPrimary} / داكن ${darkPrimary} / ثانوي ${activeSecondary}`;
    }
  }

  function applyCustomOverrides() {
    clearCustomVars();
    const info = PALETTES[state.palette];
    const basePrimary = (state.customPrimary || info.primaryHex || "#7A1F31").toUpperCase();
    const scale = buildShadeScale(basePrimary);
    const activeStep = getActiveStep();
    const steppedPrimary = scale[activeStep] || basePrimary;

    const baseSecondary = (info.secondaryHex || "#FCC86C").toUpperCase();
    const baseCanvas = (state.mode === "dark" ? info.darkCanvas || "#1B191C" : info.lightCanvas || "#E8DED2").toUpperCase();

    const activeSecondary = (state.customSecondary || baseSecondary).toUpperCase();
    const activeCanvas = (state.customCanvas || baseCanvas).toUpperCase();

    // Always apply the active mode's chosen shade step (100-900)
    const pRgb = hexToRgb(steppedPrimary);
    const isLightPrimary = luminance(pRgb) > 0.42;
    html.style.setProperty("--logo-bg", steppedPrimary);
    html.style.setProperty("--logo-fg", isLightPrimary ? "#1B191C" : "#FFFFFF");
    html.style.setProperty("--primary", steppedPrimary);
    html.style.setProperty("--primary-hover", shadeHex(steppedPrimary, state.mode === "dark" ? 16 : -16));
    html.style.setProperty("--primary-fg", isLightPrimary ? "#1B191C" : "#FFFFFF");
    if (state.mode === "light") {
      html.style.setProperty("--accent", isLightPrimary ? shadeHex(steppedPrimary, -45) : steppedPrimary);
    }
    html.style.setProperty("--ring", `rgba(${pRgb.r}, ${pRgb.g}, ${pRgb.b}, 0.45)`);

    if (state.customSecondary) {
      const rgb = hexToRgb(activeSecondary);
      const isLightSec = luminance(rgb) > 0.42;
      html.style.setProperty("--secondary", activeSecondary);
      html.style.setProperty("--secondary-hover", shadeHex(activeSecondary, -16));
      html.style.setProperty("--secondary-fg", isLightSec ? "#1B191C" : "#FFFFFF");
      const softAlpha = state.mode === "dark" ? 0.18 : 0.28;
      const borderAlpha = state.mode === "dark" ? 0.4 : 0.48;
      html.style.setProperty("--secondary-soft", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${softAlpha})`);
      html.style.setProperty("--secondary-soft-border", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${borderAlpha})`);
      html.style.setProperty("--primary-soft", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${softAlpha})`);
      html.style.setProperty("--primary-soft-border", `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${borderAlpha})`);
      if (state.mode === "dark") {
        html.style.setProperty("--accent", activeSecondary);
      }
    }

    if (state.customCanvas) {
      const rgb = hexToRgb(activeCanvas);
      const isDarkBg = luminance(rgb) < 0.25;
      html.style.setProperty("--canvas", activeCanvas);
      html.style.setProperty("--surface", shadeHex(activeCanvas, isDarkBg ? 11 : 12));
      html.style.setProperty("--surface-subtle", shadeHex(activeCanvas, isDarkBg ? 20 : -11));
      html.style.setProperty("--surface-hover", shadeHex(activeCanvas, isDarkBg ? 30 : -20));
    }

    if (pickPrimary) {
      pickPrimary.value = basePrimary;
      valPrimary.textContent = steppedPrimary;
    }
    if (pickSecondary) {
      pickSecondary.value = activeSecondary;
      valSecondary.textContent = activeSecondary;
    }
    if (pickCanvas) {
      pickCanvas.value = activeCanvas;
      valCanvas.textContent = activeCanvas;
    }

    renderShadeScale(basePrimary, scale);
    renderGradients(steppedPrimary, activeSecondary, activeCanvas);
    syncBentoPoster(info, scale, activeSecondary, activeCanvas);
    return { steppedPrimary, activeSecondary, activeCanvas, activeStep };
  }

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 1800);
  }

  function renderTokens(resolved) {
    const info = PALETTES[state.palette];
    const activeStep = resolved ? resolved.activeStep : getActiveStep();
    headingEl.textContent = `${info.heading} · ${activeStep}`;
    descEl.textContent = info.desc;

    const styleLabels = {
      normal: "Normal (shadcn)",
      seaglass: "Sea Glass",
      acrylic: "Acrylic (CUSPAI)",
    };
    const styleName = styleLabels[state.style] || "Normal (shadcn)";
    const modeName = state.mode === "dark" ? "داكن" : "فاتح";
    styleLabelEl.textContent = `${styleName} · ${modeName} (${activeStep})`;

    tokenStripEl.innerHTML = "";
    info.tokens.forEach((t, idx) => {
      let hex = t.hex || t[state.mode];
      let label = t.name;
      if (idx === 0 && resolved) {
        hex = resolved.steppedPrimary;
        label = `${t.name} ${activeStep}`;
      }
      if (idx === 1 && resolved) hex = resolved.activeSecondary;
      if (idx === 2 && resolved) hex = resolved.activeCanvas;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "token-chip";
      btn.title = `نسخ ${hex}`;
      btn.innerHTML = `
        <span class="token-dot" style="background:${hex}"></span>
        <span class="token-info">
          <span class="token-name">${label}</span>
          <span class="token-hex">${hex}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hex).catch(() => {});
        }
        showToast(`تم نسخ اللون ${hex}`);
      });
      tokenStripEl.appendChild(btn);
    });

    const querySuffix = state.customPrimary
      ? `?color=${encodeURIComponent(state.customPrimary.replace("#", ""))}`
      : `?theme=${encodeURIComponent(state.palette)}`;
    const seaLink = document.getElementById("open-sea-preview");
    if (seaLink) seaLink.href = `./sea/${querySuffix}`;
    const dashLink = document.getElementById("open-dash-preview");
    if (dashLink) dashLink.href = `./dashboard/${querySuffix}`;
  }

  function syncControls() {
    html.setAttribute("data-palette", state.palette);
    html.setAttribute("data-style", state.style);
    html.setAttribute("data-mode", state.mode);

    document.querySelectorAll("[data-set-palette]").forEach((btn) => {
      const active = btn.getAttribute("data-set-palette") === state.palette;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-set-style]").forEach((btn) => {
      const active = btn.getAttribute("data-set-style") === state.style;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-set-mode]").forEach((btn) => {
      const active = btn.getAttribute("data-set-mode") === state.mode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const resolved = applyCustomOverrides();
    renderTokens(resolved);
  }

  // Palette buttons
  document.querySelectorAll("[data-set-palette]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.palette = btn.getAttribute("data-set-palette");
      state.customPrimary = null;
      state.customSecondary = null;
      state.customCanvas = null;
      if (state.palette === "pantone-cloud") {
        state.mode = "light";
      }
      syncControls();
    });
  });

  // Live color pickers
  if (pickPrimary) {
    pickPrimary.addEventListener("input", (e) => {
      state.customPrimary = e.target.value.toUpperCase();
      const resolved = applyCustomOverrides();
      renderTokens(resolved);
    });
  }
  if (pickSecondary) {
    pickSecondary.addEventListener("input", (e) => {
      state.customSecondary = e.target.value.toUpperCase();
      const resolved = applyCustomOverrides();
      renderTokens(resolved);
    });
  }
  if (pickCanvas) {
    pickCanvas.addEventListener("input", (e) => {
      state.customCanvas = e.target.value.toUpperCase();
      const resolved = applyCustomOverrides();
      renderTokens(resolved);
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.customPrimary = null;
      state.customSecondary = null;
      state.customCanvas = null;
      state.lightStep = 700;
      state.darkStep = 400;
      syncControls();
      showToast("تمت إعادة ضبط الألوان والتدرجات الافتراضية");
    });
  }

  // Style buttons (Normal vs Sea Glass)
  document.querySelectorAll("[data-set-style]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.style = btn.getAttribute("data-set-style");
      syncControls();
    });
  });

  // Mode buttons (Light vs Dark)
  document.querySelectorAll("[data-set-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.getAttribute("data-set-mode");
      state.customCanvas = null;
      syncControls();
    });
  });

  // Interactive Navbar links
  document.querySelectorAll("[data-nav-item]").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll("[data-nav-item]").forEach((el) => el.classList.remove("is-active"));
      link.classList.add("is-active");
    });
  });

  // Interactive Demo Buttons
  document.querySelectorAll("[data-demo-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btnFeedbackEl.textContent = btn.getAttribute("data-demo-btn");
    });
  });

  // Interactive Switch
  document.querySelectorAll(".ui-switch").forEach((sw) => {
    sw.addEventListener("click", () => {
      const checked = sw.getAttribute("aria-checked") === "true";
      sw.setAttribute("aria-checked", String(!checked));
    });
  });

  // Interactive Tabs
  document.querySelectorAll("[data-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-tab");
      document.querySelectorAll("[data-tab]").forEach((el) => {
        el.setAttribute("aria-selected", String(el === tab));
      });
      const content = TAB_CONTENT[key];
      tabPanelEl.innerHTML = `<strong>${content.title}</strong>${content.body}`;
    });
  });

  // Interactive Progress Card
  boostBtn.addEventListener("click", () => {
    const steps = [42, 64, 74, 88, 100];
    const nextIdx = (steps.indexOf(state.progress) + 1) % steps.length;
    state.progress = steps[nextIdx];
    progressValueEl.textContent = `${state.progress}%`;
    progressFillEl.style.width = `${state.progress}%`;
    progressFillEl.parentElement.setAttribute("aria-valuenow", String(state.progress));
  });

  // Keyboard shortcuts (1-3 for Burgundy shades, G for style, D for light/dark)
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "1") {
      state.palette = "burgundy-classic";
      state.customPrimary = null;
      syncControls();
    } else if (e.key === "2") {
      state.palette = "burgundy-plum";
      state.customPrimary = null;
      syncControls();
    } else if (e.key === "3") {
      state.palette = "burgundy-vivid";
      state.customPrimary = null;
      syncControls();
    } else if (e.key.toLowerCase() === "g") {
      const styles = ["normal", "seaglass", "acrylic"];
      const next = (styles.indexOf(state.style) + 1) % styles.length;
      state.style = styles[next];
      syncControls();
    } else if (e.key.toLowerCase() === "d") {
      state.mode = state.mode === "light" ? "dark" : "light";
      state.customCanvas = null;
      syncControls();
    }
  });

  syncControls();
})();
