/* ==========================================================================
   سحابة شدّة — لوحة التحكم بأسلوب Vercel
   Interactive Tabs, Projects Grid, Deployments, Dark/Light & All Shadda Colors
   ========================================================================== */

(() => {
  'use strict';

  const THEMES = {
    sea: { name: 'بحري فيروزي', accent: '#32BFCA' },
    pantone: { name: 'بانتون ٢٧ — Aqua Splash', accent: '#85CED1' },
    'burgundy-classic': { name: 'عنابي ١', accent: '#7A1F31' },
    'burgundy-plum': { name: 'عنابي ٢', accent: '#6F1E3E' },
    'burgundy-vivid': { name: 'عنابي ٣', accent: '#AB2A46' },
    naqua: { name: 'نقوة زمردي', accent: '#3ECF8E' },
    original: { name: 'الأصلية — بني ونحاسي', accent: '#CE9567' },
    gold: { name: 'ذهبي', accent: '#FCC86C' },
    lavender: { name: 'خزامى', accent: '#9767D2' },
  };

  const ALIAS_MAP = {
    teal: 'sea',
    'pantone-cloud': 'pantone',
    burgundy: 'burgundy-classic',
    'burgundy-gold': 'burgundy-classic',
    'gold-burgundy': 'gold',
    crimson: 'burgundy-vivid',
    terracotta: 'original',
  };

  const projects = [
    {
      name: 'shadda-web',
      icon: 'ش',
      domain: 'shadda.sa',
      repo: 'alfaresof/shadda-web',
      branch: 'main',
      commit: 'تحديث واجهة الدخول البحرية بزجاج البحر',
      hash: '74c0216',
      time: 'منذ ٤ دقائق',
      status: 'ready',
      statusLabel: 'يعمل',
    },
    {
      name: 'shadda-api',
      icon: 'أ',
      domain: 'api.shadda.sa',
      repo: 'alfaresof/shadda-api',
      branch: 'main',
      commit: 'تحسين زمن استجابة نقاط الطرف في الرياض',
      hash: 'a91f402',
      time: 'منذ ١٨ دقيقة',
      status: 'ready',
      statusLabel: 'يعمل',
    },
    {
      name: 'sahabat-cdn',
      icon: 'س',
      domain: 'cloud.shadda.sa',
      repo: 'alfaresof/sahabat-cdn',
      branch: 'main',
      commit: 'تفعيل ضغط الصور التلقائي والتخزين المؤقت',
      hash: 'e38b119',
      time: 'منذ ساعة',
      status: 'ready',
      statusLabel: 'يعمل',
    },
    {
      name: 'shadda-auth',
      icon: 'د',
      domain: 'auth.shadda.sa',
      repo: 'alfaresof/shadda-auth',
      branch: 'staging',
      commit: 'إضافة تسجيل الدخول السريع عبر GitHub و Google',
      hash: '5c2d890',
      time: 'منذ ساعتين',
      status: 'building',
      statusLabel: 'قيد البناء',
    },
    {
      name: 'shadda-docs',
      icon: 'ت',
      domain: 'docs.shadda.sa',
      repo: 'alfaresof/shadda-docs',
      branch: 'main',
      commit: 'إضافة دليل الهوية والألوان وتكامل SDK',
      hash: '11d7fe4',
      time: 'منذ ٥ ساعات',
      status: 'ready',
      statusLabel: 'يعمل',
    },
    {
      name: 'shadda-edge',
      icon: 'ط',
      domain: 'edge.shadda.sa',
      repo: 'alfaresof/shadda-edge',
      branch: 'main',
      commit: 'توزيع تلقائي بين الرياض وجدة ودبي',
      hash: '89f0c21',
      time: 'أمس',
      status: 'ready',
      statusLabel: 'يعمل',
    },
  ];

  const deployments = [
    { project: 'shadda-web', env: 'Production', branch: 'main', hash: '74c0216', msg: 'تحديث واجهة الدخول البحرية بزجاج البحر', duration: '24s', region: 'riyadh-1', time: 'منذ ٤ دقائق' },
    { project: 'shadda-api', env: 'Production', branch: 'main', hash: 'a91f402', msg: 'تحسين زمن استجابة نقاط الطرف في الرياض', duration: '38s', region: 'riyadh-1', time: 'منذ ١٨ دقيقة' },
    { project: 'shadda-auth', env: 'Preview', branch: 'staging', hash: '5c2d890', msg: 'إضافة تسجيل الدخول السريع عبر GitHub و Google', duration: '41s', region: 'jeddah-1', time: 'منذ ساعتين' },
    { project: 'sahabat-cdn', env: 'Production', branch: 'main', hash: 'e38b119', msg: 'تفعيل ضغط الصور التلقائي والتخزين المؤقت', duration: '19s', region: 'riyadh-1', time: 'منذ ساعة' },
    { project: 'shadda-docs', env: 'Production', branch: 'main', hash: '11d7fe4', msg: 'إضافة دليل الهوية والألوان وتكامل SDK', duration: '29s', region: 'riyadh-1', time: 'منذ ٥ ساعات' },
  ];

  const html = document.documentElement;
  const gridEl = document.getElementById('projects-grid');
  const deployListEl = document.getElementById('deploy-list');
  const searchInput = document.getElementById('project-search');
  const swatchBtns = Array.from(document.querySelectorAll('.swatch[data-theme]'));
  const customColorInput = document.getElementById('dash-custom-color');
  const themeNameEl = document.getElementById('dash-theme-name');
  const modeToggleBtn = document.getElementById('mode-toggle');
  const iconSun = document.getElementById('mode-icon-sun');
  const iconMoon = document.getElementById('mode-icon-moon');
  const toastEl = document.getElementById('toast');
  const linkAuth = document.getElementById('link-auth');
  const linkHome = document.getElementById('dash-home-link');

  let currentThemeKey = 'sea';
  let currentAccent = '#32BFCA';
  let currentIsCustom = false;
  let toastTimer = null;

  function hexToRgb(hex) {
    const clean = hex.replace('#', '').trim();
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function luminance(r, g, b) {
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2600);
  }

  function syncNavThemeLinks() {
    const query = currentIsCustom
      ? `?color=${encodeURIComponent(currentAccent.replace('#', ''))}`
      : `?theme=${encodeURIComponent(currentThemeKey)}`;
    [linkAuth, linkHome].forEach((a) => {
      if (!a) return;
      const base = a.getAttribute('data-base') || a.getAttribute('href').split('?')[0];
      a.setAttribute('data-base', base);
      a.href = `${base}${query}`;
    });
  }

  function applyTheme(keyOrHex, isCustom = false) {
    let accent = '#32BFCA';
    let label = 'بحري فيروزي';

    if (isCustom) {
      currentIsCustom = true;
      currentThemeKey = 'custom';
      accent = keyOrHex.startsWith('#') ? keyOrHex : `#${keyOrHex}`;
      label = accent.toUpperCase();
    } else {
      currentIsCustom = false;
      const resolved = THEMES[keyOrHex] ? keyOrHex : ALIAS_MAP[keyOrHex] || 'sea';
      currentThemeKey = resolved;
      accent = THEMES[resolved].accent;
      label = THEMES[resolved].name;
    }

    currentAccent = accent;
    const [r, g, b] = hexToRgb(accent);
    // Boost dark burgundy slightly in dark mode for crisp legibility on pure black surfaces
    const lum = luminance(r, g, b);
    const fg = lum > 0.54 ? '#090d10' : '#ffffff';

    html.setAttribute('data-theme', currentThemeKey);
    html.style.setProperty('--accent', accent);
    html.style.setProperty('--accent-rgb', `${r}, ${g}, ${b}`);
    html.style.setProperty('--accent-fg', fg);

    if (themeNameEl) themeNameEl.textContent = label;
    if (customColorInput && !isCustom) customColorInput.value = accent;

    swatchBtns.forEach((btn) => {
      btn.classList.toggle('is-active', !isCustom && btn.dataset.theme === currentThemeKey);
    });

    syncNavThemeLinks();
  }

  function setMode(mode) {
    const isLight = mode === 'light';
    html.setAttribute('data-mode', isLight ? 'light' : 'dark');
    if (iconSun && iconMoon) {
      iconSun.style.display = isLight ? 'none' : 'block';
      iconMoon.style.display = isLight ? 'block' : 'none';
    }
  }

  function renderProjects(filter = '') {
    const q = filter.trim().toLowerCase();
    const list = q
      ? projects.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.domain.toLowerCase().includes(q) ||
            p.commit.toLowerCase().includes(q)
        )
      : projects;

    gridEl.innerHTML = '';
    list.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="proj-top">
          <div class="proj-identity">
            <div class="proj-icon">${p.icon}</div>
            <div class="proj-titles">
              <div class="proj-name">${p.name}</div>
              <div class="proj-domain">${p.domain}</div>
            </div>
          </div>
          <span class="proj-status ${p.status}">
            <span class="dot"></span>
            <span>${p.statusLabel}</span>
          </span>
        </div>
        <div class="proj-commit">
          <div class="commit-msg">${p.commit}</div>
          <div class="commit-meta">
            <span class="branch-pill">${p.branch}</span>
            <span>${p.hash}</span>
            <span>· ${p.time}</span>
          </div>
        </div>
        <div class="proj-foot">
          <span class="repo-tag">${p.repo}</span>
          <span>riyadh-1</span>
        </div>
      `;
      card.addEventListener('click', () => {
        showToast(`معاينة ${p.name} (${p.domain})`);
      });
      gridEl.appendChild(card);
    });
  }

  function renderDeployments() {
    deployListEl.innerHTML = '';
    deployments.forEach((d) => {
      const row = document.createElement('div');
      row.className = 'deploy-row';
      row.innerHTML = `
        <div class="deploy-main">
          <strong>${d.project}</strong>
          <span class="muted">${d.msg}</span>
        </div>
        <div class="deploy-meta">
          <span class="branch-pill">${d.branch} · ${d.hash}</span>
          <span>${d.region}</span>
          <span>${d.duration}</span>
          <span>${d.time}</span>
          <span class="status-pill ${d.env === 'Production' ? 'ready' : 'preview'}">${d.env}</span>
        </div>
      `;
      deployListEl.appendChild(row);
    });
  }

  // Tabs switching
  const tabs = Array.from(document.querySelectorAll('.subnav-tab'));
  const views = Array.from(document.querySelectorAll('.tab-view'));
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      views.forEach((v) => v.classList.toggle('is-active', v.id === `view-${id}`));
    });
  });

  // Grid / List toggle
  document.querySelectorAll('.vt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vt-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      gridEl.classList.toggle('is-list', btn.dataset.layout === 'list');
    });
  });

  // Live project search + '/' shortcut
  searchInput.addEventListener('input', (e) => renderProjects(e.target.value));
  window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Dark / Light toggle
  modeToggleBtn.addEventListener('click', () => {
    const cur = html.getAttribute('data-mode');
    setMode(cur === 'dark' ? 'light' : 'dark');
  });

  // Color swatches + custom color
  swatchBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.theme, false));
  });
  if (customColorInput) {
    customColorInput.addEventListener('input', (e) => applyTheme(e.target.value, true));
  }

  // New Project Modal
  const modal = document.getElementById('new-modal');
  const openModalBtn = document.getElementById('open-new-modal');
  const closeModalBtn = document.getElementById('close-new-modal');
  const cancelModalBtn = document.getElementById('cancel-new-modal');
  const newProjForm = document.getElementById('new-project-form');
  const newProjName = document.getElementById('new-proj-name');
  const newProjDomain = document.getElementById('new-proj-domain');

  function toggleModal(open) {
    modal.classList.toggle('open', open);
    modal.setAttribute('aria-hidden', String(!open));
    if (open) newProjName.focus();
  }

  openModalBtn.addEventListener('click', () => toggleModal(true));
  closeModalBtn.addEventListener('click', () => toggleModal(false));
  cancelModalBtn.addEventListener('click', () => toggleModal(false));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) toggleModal(false);
  });

  newProjForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = newProjName.value.trim();
    if (!name) return;
    const domain = newProjDomain.value.trim() || `${name.replace(/\s+/g, '-').toLowerCase()}.shadda.sa`;
    projects.unshift({
      name,
      icon: name.charAt(0).toUpperCase(),
      domain,
      repo: `alfaresof/${name}`,
      branch: 'main',
      commit: 'النشر الأولي للمشروع على سحابة شدّة',
      hash: 'f12a09c',
      time: 'الآن',
      status: 'ready',
      statusLabel: 'يعمل',
    });
    deployments.unshift({
      project: name,
      env: 'Production',
      branch: 'main',
      hash: 'f12a09c',
      msg: 'النشر الأولي للمشروع على سحابة شدّة',
      duration: '18s',
      region: 'riyadh-1',
      time: 'الآن',
    });
    renderProjects(searchInput.value);
    renderDeployments();
    newProjName.value = '';
    newProjDomain.value = '';
    toggleModal(false);
    showToast(`تم نشر ${name} بنجاح على ${domain}`);
  });

  // Trigger quick deploy button & settings save
  const triggerDeployBtn = document.getElementById('trigger-deploy-btn');
  if (triggerDeployBtn) {
    triggerDeployBtn.addEventListener('click', () => {
      deployments.unshift({
        project: 'shadda-web',
        env: 'Production',
        branch: 'main',
        hash: Math.random().toString(16).slice(2, 9),
        msg: 'نشر يدوي فوري من لوحة التحكم',
        duration: '21s',
        region: 'riyadh-1',
        time: 'الآن',
      });
      renderDeployments();
      showToast('تم تشغيل عملية نشر جديدة بنجاح');
    });
  }

  const saveSettingsBtn = document.getElementById('save-settings-btn');
  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener('click', () => showToast('تم حفظ إعدادات مساحة العمل'));
  }

  const notifBtn = document.getElementById('notif-btn');
  if (notifBtn) {
    notifBtn.addEventListener('click', () => showToast('جميع خدمات سحابة شدّة تعمل بكفاءة 99.99%'));
  }

  // Boot from URL parameters (?theme= / ?color= / ?mode=)
  const params = new URLSearchParams(window.location.search);
  const qColor = params.get('color');
  const qTheme = params.get('theme');
  const qMode = params.get('mode');
  if (qMode === 'light') setMode('light');
  if (qColor && /^#?[0-9a-fA-F]{6}$/.test(qColor)) {
    applyTheme(qColor, true);
  } else if (qTheme) {
    applyTheme(qTheme, false);
  } else {
    applyTheme('sea', false);
  }

  renderProjects();
  renderDeployments();
})();
