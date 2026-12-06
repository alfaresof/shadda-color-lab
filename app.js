(() => {
  const html = document.documentElement;

  const PALETTES = {
    gold: {
      heading: "ذهبي — Gold",
      desc: "تباين أبيض وأسود حاد مع لمسات مركّزة بالذهبي (#FCC86C) في الوضع الفاتح، وخلفية فحمية في الداكن.",
      tokens: [
        { name: "الشعار", hex: "#FCC86C" },
        { name: "الرمز", hex: "#0A0A0A" },
        { name: "الخلفية", light: "#F2F2F0", dark: "#0B0B0C" },
        { name: "الحبر", light: "#0A0A0A", dark: "#F4F4F5" },
      ],
    },
    crimson: {
      heading: "أحمر قرمزي — Crimson",
      desc: "تباين أبيض وأسود حاد مع لمسات مركّزة بالأحمر القرمزي (#BA3727) في الوضع الفاتح، وخلفية فحمية في الداكن.",
      tokens: [
        { name: "الشعار", hex: "#BA3727" },
        { name: "الرمز", hex: "#FFFFFF" },
        { name: "الخلفية", light: "#F2F2F0", dark: "#0B0B0C" },
        { name: "الحبر", light: "#0A0A0A", dark: "#F4F4F5" },
      ],
    },
    burgundy: {
      heading: "عنابي — Burgundy",
      desc: "لون الشعار العنابي العميق (#7A1F31) على خلفية موحّدة لمقارنة مباشرة بين جميع الخيارات.",
      tokens: [
        { name: "الشعار", hex: "#7A1F31" },
        { name: "الرمز", hex: "#FFFFFF" },
        { name: "الخلفية", light: "#EFEFF1", dark: "#0B0B0C" },
        { name: "النص", light: "#09090B", dark: "#F4F4F5" },
      ],
    },
    teal: {
      heading: "فيروزي — Turquoise",
      desc: "لون الشعار الفيروزي المشرق (#32BFCA) مع خلفية رمادي جرافيت داكن (#1F1F1F) في الوضع الداكن.",
      tokens: [
        { name: "الشعار", hex: "#32BFCA" },
        { name: "الرمز", hex: "#FFFFFF" },
        { name: "الخلفية", light: "#EFEFF1", dark: "#1F1F1F" },
        { name: "النص", light: "#09090B", dark: "#F4F4F5" },
      ],
    },
    terracotta: {
      heading: "برتقالي طيني — Terracotta",
      desc: "تباين أبيض وأسود حاد مع لمسات مركّزة بالبرتقالي الطيني (#C56930) في الوضع الفاتح، وخلفية فحمية في الداكن.",
      tokens: [
        { name: "الشعار", hex: "#C56930" },
        { name: "الرمز", hex: "#FFFFFF" },
        { name: "الخلفية", light: "#F2F2F0", dark: "#0B0B0C" },
        { name: "الحبر", light: "#0A0A0A", dark: "#F4F4F5" },
      ],
    },
    lavender: {
      heading: "خزامى — Saudi Lavender",
      desc: "لون الخزامى السعودي المستوحى من سجاد المراسم الملكية وصحاري المملكة في الربيع (#9767D2).",
      tokens: [
        { name: "الشعار", hex: "#9767D2" },
        { name: "الرمز", hex: "#FFFFFF" },
        { name: "الخلفية", light: "#EFEFF1", dark: "#0B0B0C" },
        { name: "النص", light: "#09090B", dark: "#F4F4F5" },
      ],
    },
    pantone: {
      heading: "بانتون ٢٧ — Aqua Splash",
      desc: "لون السنة الرسمي من Pantone لعام ٢٠٢٧ (PANTONE 14-4812 Aqua Splash — #85CED1) مع خلفية #1F1F1F في الوضع الداكن.",
      tokens: [
        { name: "الشعار", hex: "#85CED1" },
        { name: "الرمز", light: "#0B0B0C", dark: "#1F1F1F" },
        { name: "الخلفية", light: "#EFEFF1", dark: "#1F1F1F" },
        { name: "النص", light: "#09090B", dark: "#F4F4F5" },
      ],
    },
    "pantone-cloud": {
      heading: "بانتون ٢٧ سحابي — Cloud & Sea",
      desc: "مزيج بين السحاب والبحر: لون بانتون ٢٠٢٧ (Aqua Splash #85CED1) فوق خلفية بانتون ٢٠٢٦ (Cloud Dancer #F0EEE9).",
      tokens: [
        { name: "البحر (٢٧)", hex: "#85CED1" },
        { name: "الرمز", hex: "#0F2426" },
        { name: "السحاب (٢٦)", light: "#F0EEE9", dark: "#1F1F1F" },
        { name: "النص", light: "#122426", dark: "#F0EEE9" },
      ],
    },
    "burgundy-gold": {
      heading: "عنابي ذهبي — Burgundy & Gold",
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
      desc: "الذهبي (#FCC86C) للشعار والأزرار الرئيسية مع العنابي (#7A1F31) كلون ثانوي للأزرار المساندة والشارات والمؤشرات.",
      tokens: [
        { name: "الشعار", hex: "#FCC86C" },
        { name: "الثانوي", hex: "#7A1F31" },
        { name: "الخلفية", light: "#F4F1EE", dark: "#0B0B0C" },
        { name: "النص", light: "#18080C", dark: "#F4F4F5" },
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
    palette: "gold-burgundy",
    style: "acrylic",
    mode: "light",
    progress: 74,
  };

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

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 1800);
  }

  function renderTokens() {
    const info = PALETTES[state.palette];
    headingEl.textContent = info.heading;
    descEl.textContent = info.desc;

    const styleLabels = {
      normal: "Normal (shadcn)",
      seaglass: "Sea Glass",
      acrylic: "Acrylic (CUSPAI)",
    };
    const styleName = styleLabels[state.style] || "Normal (shadcn)";
    const modeName = state.mode === "dark" ? "داكن" : "فاتح";
    styleLabelEl.textContent = `${styleName} · ${modeName}`;

    tokenStripEl.innerHTML = "";
    info.tokens.forEach((t) => {
      const hex = t.hex || t[state.mode];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "token-chip";
      btn.title = `نسخ ${hex}`;
      btn.innerHTML = `
        <span class="token-dot" style="background:${hex}"></span>
        <span class="token-info">
          <span class="token-name">${t.name}</span>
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

    renderTokens();
  }

  // Palette buttons (8 colors)
  document.querySelectorAll("[data-set-palette]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.palette = btn.getAttribute("data-set-palette");
      // Automatically show the Cloud Dancer (#F0EEE9) sky canvas when selecting "بانتون ٢٧ سحابي"
      if (state.palette === "pantone-cloud") {
        state.mode = "light";
      }
      syncControls();
    });
  });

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

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (e.key === "1") {
      state.palette = "gold";
      syncControls();
    } else if (e.key === "2") {
      state.palette = "crimson";
      syncControls();
    } else if (e.key === "3") {
      state.palette = "burgundy";
      syncControls();
    } else if (e.key === "4") {
      state.palette = "teal";
      syncControls();
    } else if (e.key === "5") {
      state.palette = "terracotta";
      syncControls();
    } else if (e.key === "6") {
      state.palette = "lavender";
      syncControls();
    } else if (e.key === "7") {
      state.palette = "pantone";
      syncControls();
    } else if (e.key === "8") {
      state.palette = "pantone-cloud";
      state.mode = "light";
      syncControls();
    } else if (e.key === "9") {
      state.palette = "burgundy-gold";
      syncControls();
    } else if (e.key === "0") {
      state.palette = "gold-burgundy";
      syncControls();
    } else if (e.key.toLowerCase() === "g") {
      const styles = ["normal", "seaglass", "acrylic"];
      const next = (styles.indexOf(state.style) + 1) % styles.length;
      state.style = styles[next];
      syncControls();
    } else if (e.key.toLowerCase() === "d") {
      state.mode = state.mode === "light" ? "dark" : "light";
      syncControls();
    }
  });

  syncControls();
})();
