/**
 * Portfolio Application Module (./js/app.js)
 * ---------------------------------------------------------------------------
 * Handles state management (localStorage compatibility with admin.html),
 * bilingual rendering (EN / TR) with document.documentElement.lang sync,
 * WCAG-friendly dark/light theme toggling, real-time project filtering,
 * scroll-spy navigation, safe PDF preview modal (HEAD existence check),
 * and the static high-contrast Executive Summary card.
 */

(function () {
  "use strict";

  const STORAGE_KEY_DATA = "eren_portfolio_data_v2";
  const STORAGE_KEY_THEME = "eren_portfolio_theme";
  const STORAGE_KEY_LANG = "eren_portfolio_lang";

  const ICONS = {
    overview: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    about: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    experience: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
    education: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    skills: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    projects: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    certificates: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>',
    contact: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    database: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    chart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    linkedin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    github: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    mail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    phone: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    pin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    file: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
    download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
  };

  let state = {
    data: loadData(),
    lang: localStorage.getItem(STORAGE_KEY_LANG) === "tr" ? "tr" : "en",
    theme: localStorage.getItem(STORAGE_KEY_THEME) === "light" ? "light" : "dark",
    activeFilter: "ALL"
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadData() {
    const defaults = deepClone(window.DEFAULT_PORTFOLIO_DATA || {});
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.en && parsed.tr) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Could not parse saved portfolio data, using defaults.", e);
    }
    return defaults;
  }

  function saveData(newData) {
    state.data = deepClone(newData);
    try {
      localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(state.data));
    } catch (e) {
      console.warn("Failed to persist portfolio data in localStorage.", e);
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeRelativeUrl(url) {
    if (!url || !url.trim()) return "";
    const trimmed = url.trim();
    if (/^(https?:|mailto:|tel:|\.{1,2}\/)/i.test(trimmed)) return trimmed;
    return `./${trimmed.replace(/^\/+/, "")}`;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? "";
  }

  function applyTheme(theme, notify = false) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORAGE_KEY_THEME, state.theme);

    const isDark = state.theme === "dark";
    document.querySelectorAll("[data-theme-icon]").forEach((node) => {
      node.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    });
    const label = document.getElementById("themeToggleLabel");
    if (label) {
      label.textContent = state.lang === "tr" ? (isDark ? "Açık" : "Koyu") : (isDark ? "Light" : "Dark");
    }

    if (notify) {
      const t = state.data[state.lang].toasts;
      showToast(isDark ? t.themeDark : t.themeLight, "info");
    }
  }

  function applyLanguage(lang, notify = false) {
    state.lang = lang === "tr" ? "tr" : "en";
    state.activeFilter = "ALL";
    localStorage.setItem(STORAGE_KEY_LANG, state.lang);
    document.documentElement.setAttribute("lang", state.lang);
    render();
    applyTheme(state.theme, false);
    if (notify) {
      showToast(state.data[state.lang].toasts.langChanged, "info");
    }
  }

  function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  async function copyToClipboard(text, successMsg, failMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(successMsg, "success");
      return true;
    } catch (e) {
      showToast(failMsg, "error");
      return false;
    }
  }

  /* --------------------------------------------------------------------------
     Section Renderers
     -------------------------------------------------------------------------- */
  function render() {
    const d = state.data[state.lang];
    if (!d) return;

    document.documentElement.setAttribute("lang", state.lang);
    document.title = d.meta.pageTitle;

    // Sidebar & Mobile Header
    setText("sidebarAvatar", d.profile.initials || "EŞ");
    setText("mobileAvatar", d.profile.initials || "EŞ");
    setText("sidebarName", d.profile.name);
    setText("sidebarSub", state.lang === "tr" ? "YBS · Veri & ERP" : "MIS · Data & ERP");
    setText("mobileBrandName", d.profile.name);
    setText("statusText", d.nav.systemStatus);
    setText("langToggleLabel", d.meta.langLabel);
    setText("mobileLangToggle", d.meta.langLabel);
    setText("footerTopBtn", `${d.nav.backToTop} ↑`);
    setText("footerName", d.profile.name);
    setText("footerNote", state.lang === "tr" ? "YBS, veri analitiği ve ön yüz portfolyosu." : "MIS, data analytics, and front-end portfolio.");

    const navSections = [
      { id: "overview", label: d.nav.overview, icon: ICONS.overview },
      { id: "about", label: d.nav.about, icon: ICONS.about },
      { id: "experience", label: d.nav.experience, icon: ICONS.experience },
      { id: "education", label: d.nav.education, icon: ICONS.education },
      { id: "skills", label: d.nav.skills, icon: ICONS.skills },
      { id: "projects", label: d.nav.projects, icon: ICONS.projects },
      { id: "certificates", label: d.nav.certificates, icon: ICONS.certificates },
      { id: "contact", label: d.nav.contact, icon: ICONS.contact }
    ];

    const navEl = document.getElementById("sidebarNav");
    if (navEl) {
      navEl.innerHTML = navSections
        .map(
          (item, idx) => `
          <a href="#${item.id}" class="nav-link ${idx === 0 ? "active" : ""}" data-section="${item.id}">
            <span class="nav-icon">${item.icon}</span>
            <span>${escapeHtml(item.label)}</span>
          </a>`
        )
        .join("");

      navEl.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => closeMobileSidebar());
      });
    }

    const socialsEl = document.getElementById("sidebarSocials");
    if (socialsEl) {
      socialsEl.innerHTML = `
        <a href="${escapeHtml(d.profile.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-icon-btn" title="LinkedIn" aria-label="LinkedIn">${ICONS.linkedin}</a>
        <a href="${escapeHtml(d.profile.github)}" target="_blank" rel="noopener noreferrer" class="social-icon-btn" title="GitHub" aria-label="GitHub">${ICONS.github}</a>
        <a href="mailto:${escapeHtml(d.profile.email)}" class="social-icon-btn" title="Email" aria-label="Email">${ICONS.mail}</a>
      `;
    }

    // Hero
    setText("heroGreeting", d.hero.greeting);
    setText("heroAvailability", d.hero.availability);
    setText("heroName", d.profile.name);
    setText("heroRole", d.profile.role);
    setText("heroTagline", d.profile.tagline);
    setText("heroCvLabel", d.hero.quickActions.downloadCv);
    setText("heroCopyLabel", d.hero.quickActions.copyEmail);
    setText("heroProjectsLabel", d.hero.quickActions.viewProjects);

    const cvHref = encodeURI(normalizeRelativeUrl(d.profile.cvUrl));
    const heroCvBtn = document.getElementById("heroDownloadCv");
    if (heroCvBtn) heroCvBtn.setAttribute("href", cvHref);

    const roleBadgesEl = document.getElementById("heroRoleBadges");
    if (roleBadgesEl) {
      roleBadgesEl.innerHTML = (d.profile.roleBadges || [])
        .map((b) => `<span class="role-badge">${escapeHtml(b)}</span>`)
        .join("");
    }

    // Static High-Contrast Executive Summary Card
    setText("summaryBadge", d.hero.visualLabel || (state.lang === "tr" ? "Yönetici Özeti" : "Executive Snapshot"));
    setText("summaryDomain", "erensimsir.tr");
    setText(
      "summaryHeading",
      state.lang === "tr"
        ? "Öne Çıkan Odak Alanları & Doğrulanmış Yetkinlikler"
        : "Core Focus Areas & Verified Profile Snapshot"
    );

    const summaryRows =
      state.lang === "tr"
        ? [
            { label: "Eğitim", value: "YBS Lisans (KTÜ, 3.00/4.00) · Bilgisayar Programcılığı (İÜ)" },
            { label: "Teknik Odak", value: "HTML, CSS, JavaScript · SQL, Excel, Power BI · draw.io" },
            { label: "ERP & Otomasyon", value: "Akınsoft WOLVOX ERP · AI Ajan İş Akışları" },
            { label: "Son Deneyim", value: "ÇataltepeAuto24 (E-Ticaret & Veri) · SCA Social (23. Dönem)" }
          ]
        : [
            { label: "Education", value: "MIS B.Sc. (KTU, 3.00/4.00) · Computer Programming (IU)" },
            { label: "Core Stack", value: "HTML, CSS, JavaScript · SQL, Excel, Power BI · draw.io" },
            { label: "ERP & Automation", value: "Akınsoft WOLVOX ERP · AI Agent Workflows" },
            { label: "Recent Roles", value: "ÇataltepeAuto24 (E-Com & Data) · SCA Social (23rd Term)" }
          ];

    const summaryListEl = document.getElementById("summaryItems");
    if (summaryListEl) {
      summaryListEl.innerHTML = summaryRows
        .map(
          (row) => `
          <div class="summary-row">
            <span class="summary-row-label">${escapeHtml(row.label)}</span>
            <span class="summary-row-value">${escapeHtml(row.value)}</span>
          </div>`
        )
        .join("");
    }

    const summaryFooterEl = document.getElementById("summaryFooter");
    if (summaryFooterEl) {
      summaryFooterEl.innerHTML = (d.hero.visualStats || [])
        .map(
          (st) => `
          <div class="visual-stat">
            <span class="visual-stat-label">${escapeHtml(st.label)}</span>
            <span class="visual-stat-value">${escapeHtml(st.value)}</span>
          </div>`
        )
        .join("");
    }

    const metricsEl = document.getElementById("heroMetrics");
    if (metricsEl) {
      metricsEl.innerHTML = (d.hero.metrics || [])
        .map(
          (m) => `
          <div class="metric-card">
            <div class="metric-value">${escapeHtml(m.value)}</div>
            <div class="metric-label">${escapeHtml(m.label)}</div>
            <div class="metric-sub">${escapeHtml(m.sub)}</div>
          </div>`
        )
        .join("");
    }

    // About
    setText("aboutTitle", d.about.sectionTitle);
    setText("aboutSubtitle", d.about.sectionSubtitle);
    setText("aboutLead", d.about.lead);

    const aboutParaEl = document.getElementById("aboutParagraphs");
    if (aboutParaEl) {
      aboutParaEl.innerHTML = (d.about.paragraphs || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
    }

    const aboutHighlightsEl = document.getElementById("aboutHighlights");
    if (aboutHighlightsEl) {
      aboutHighlightsEl.innerHTML = (d.about.highlights || [])
        .map(
          (h) => `
          <div class="highlight-card">
            <div class="highlight-icon">${ICONS[h.icon] || ICONS.spark}</div>
            <h3 class="highlight-title">${escapeHtml(h.title)}</h3>
            <p class="highlight-desc">${escapeHtml(h.description)}</p>
          </div>`
        )
        .join("");
    }

    // Experience
    setText("experienceTitle", d.experience.sectionTitle);
    setText("experienceSubtitle", d.experience.sectionSubtitle);
    const expEl = document.getElementById("experienceTimeline");
    if (expEl) {
      expEl.innerHTML = (d.experience.items || [])
        .map(
          (exp) => `
          <article class="timeline-item">
            <span class="timeline-node" aria-hidden="true"></span>
            <div class="card timeline-card">
              <div class="timeline-header">
                <div>
                  <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
                  <p class="timeline-company">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</p>
                </div>
                <div class="timeline-meta">
                  <span class="period-chip">${escapeHtml(exp.period)}</span>
                </div>
              </div>
              <p class="timeline-summary">${escapeHtml(exp.summary)}</p>
              ${
                exp.highlights && exp.highlights.length
                  ? `<ul class="timeline-highlights">${exp.highlights.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>`
                  : ""
              }
              <div class="tag-row">
                ${(exp.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    // Education
    setText("educationTitle", d.education.sectionTitle);
    setText("educationSubtitle", d.education.sectionSubtitle);
    const eduEl = document.getElementById("educationGrid");
    if (eduEl) {
      eduEl.innerHTML = (d.education.items || [])
        .map(
          (edu) => `
          <article class="card edu-card">
            <div class="edu-top">
              <div>
                <h3 class="edu-school">${escapeHtml(edu.school)}</h3>
                <p class="edu-degree">${escapeHtml(edu.degree)}</p>
              </div>
              ${edu.badge ? `<span class="edu-badge">${escapeHtml(edu.badge)}</span>` : ""}
            </div>
            <div class="edu-period">${escapeHtml(edu.period)}</div>
            <p class="edu-details">${escapeHtml(edu.details)}</p>
          </article>`
        )
        .join("");
    }

    // Skills
    setText("skillsTitle", d.skills.sectionTitle);
    setText("skillsSubtitle", d.skills.sectionSubtitle);
    const skillsEl = document.getElementById("skillsGrid");
    if (skillsEl) {
      skillsEl.innerHTML = (d.skills.categories || [])
        .map(
          (cat) => `
          <div class="card">
            <div class="skill-cat-header">
              <div class="skill-cat-icon">${ICONS[cat.icon] || ICONS.layers}</div>
              <h3 class="skill-cat-title">${escapeHtml(cat.title)}</h3>
            </div>
            <div class="skill-list">
              ${(cat.items || [])
                .map(
                  (sk) => `
                  <div class="skill-row">
                    <span class="skill-name">${escapeHtml(sk.name)}</span>
                    <span class="skill-level">${escapeHtml(sk.level)}</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>`
        )
        .join("");
    }

    // Projects (with dynamic tool filter buttons)
    setText("projectsTitle", d.projects.sectionTitle);
    setText("projectsSubtitle", d.projects.sectionSubtitle);
    renderProjectFiltersAndGrid(d);

    // Certificates
    setText("certificatesTitle", d.certificates.sectionTitle);
    setText("certificatesSubtitle", d.certificates.sectionSubtitle);
    const certEl = document.getElementById("certificatesGrid");
    if (certEl) {
      certEl.innerHTML = (d.certificates.items || [])
        .map(
          (cert) => `
          <article class="card cert-card">
            <div class="cert-top">
              <span class="cert-cat">${escapeHtml(cert.category || "CERT")}</span>
              <span class="cert-year">${escapeHtml(cert.year)}</span>
            </div>
            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
            ${
              cert.pdfUrl
                ? `<button type="button" class="cert-link" data-pdf-title="${escapeHtml(cert.title)}" data-pdf-url="${escapeHtml(cert.pdfUrl)}">
                    ${ICONS.file}
                    <span>${escapeHtml(d.certificates.viewPdfLabel)}</span>
                  </button>`
                : `<span class="cert-issuer" style="margin-top:6px;font-family:var(--font-mono);font-size:0.7rem;color:var(--text-muted);">${state.lang === "tr" ? "CV'de kayıtlı (PDF eklenebilir)" : "Listed on CV (PDF pending)"}</span>`
            }
          </article>`
        )
        .join("");

      certEl.querySelectorAll("[data-pdf-url]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openPdfModal(btn.dataset.pdfTitle, btn.dataset.pdfUrl);
        });
      });
    }

    // Contact
    setText("contactTitle", d.contact.sectionTitle);
    setText("contactSubtitle", d.contact.sectionSubtitle);
    setText("contactCardTitle", d.contact.cardTitle);
    setText("contactCardText", d.contact.cardText);
    setText("contactCopyLabel", d.contact.copyBtn);
    setText("contactCvLabel", d.contact.cvBtn);
    const contactCvBtn = document.getElementById("contactCvBtn");
    if (contactCvBtn) contactCvBtn.setAttribute("href", cvHref);

    const contactListEl = document.getElementById("contactInfoList");
    if (contactListEl) {
      contactListEl.innerHTML = `
        <a href="mailto:${escapeHtml(d.profile.email)}" class="contact-item">
          <div class="contact-item-icon">${ICONS.mail}</div>
          <div>
            <div class="contact-item-label">${escapeHtml(d.contact.emailLabel)}</div>
            <div class="contact-item-value">${escapeHtml(d.profile.email)}</div>
          </div>
        </a>
        ${
          d.profile.phone
            ? `<a href="tel:${escapeHtml(d.profile.phone.replace(/\s+/g, ""))}" class="contact-item">
                <div class="contact-item-icon">${ICONS.phone}</div>
                <div>
                  <div class="contact-item-label">${escapeHtml(d.contact.phoneLabel || (state.lang === "tr" ? "Telefon" : "Phone"))}</div>
                  <div class="contact-item-value">${escapeHtml(d.profile.phone)}</div>
                </div>
              </a>`
            : ""
        }
        <div class="contact-item">
          <div class="contact-item-icon">${ICONS.pin}</div>
          <div>
            <div class="contact-item-label">${escapeHtml(d.contact.locationLabel)}</div>
            <div class="contact-item-value">${escapeHtml(d.profile.location)}</div>
          </div>
        </div>
        <a href="${escapeHtml(d.profile.linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-item">
          <div class="contact-item-icon">${ICONS.linkedin}</div>
          <div>
            <div class="contact-item-label">LinkedIn</div>
            <div class="contact-item-value">linkedin.com/in/eren-şimşir-474236215</div>
          </div>
        </a>
        <a href="${escapeHtml(d.profile.github)}" target="_blank" rel="noopener noreferrer" class="contact-item">
          <div class="contact-item-icon">${ICONS.github}</div>
          <div>
            <div class="contact-item-label">GitHub</div>
            <div class="contact-item-value">github.com/Ereniks</div>
          </div>
        </a>
      `;
    }

    const bttEl = document.getElementById("backToTop");
    if (bttEl) {
      bttEl.setAttribute("aria-label", d.nav.backToTop);
      bttEl.setAttribute("title", d.nav.backToTop);
    }
    const pfEl = document.getElementById("projectFilters");
    if (pfEl) {
      pfEl.setAttribute("aria-label", state.lang === "tr" ? "Projeleri araca göre filtrele" : "Filter projects by tool");
    }

    initScrollSpy();
  }

  function renderProjectFiltersAndGrid(d) {
    const filterEl = document.getElementById("projectFilters");
    const gridEl = document.getElementById("projectsGrid");
    if (!filterEl || !gridEl) return;

    const toolSet = new Set();
    (d.projects.items || []).forEach((p) => {
      (p.tools || []).forEach((t) => {
        if (t && t.trim()) toolSet.add(t.trim());
      });
    });

    const filters = ["ALL", ...Array.from(toolSet)];
    if (!filters.includes(state.activeFilter)) {
      state.activeFilter = "ALL";
    }

    filterEl.innerHTML = filters
      .map((f) => {
        const label = f === "ALL" ? d.projects.allFilterLabel : f;
        const active = f === state.activeFilter ? "active" : "";
        return `<button type="button" class="filter-btn ${active}" data-filter="${escapeHtml(f)}">${escapeHtml(label)}</button>`;
      })
      .join("");

    filterEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeFilter = btn.dataset.filter;
        renderProjectFiltersAndGrid(state.data[state.lang]);
      });
    });

    const filtered = (d.projects.items || []).filter((p) => {
      if (state.activeFilter === "ALL") return true;
      return (p.tools || []).includes(state.activeFilter);
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = `<div class="empty-state">${escapeHtml(d.projects.emptyState)}</div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((p) => {
        const safeUrl = normalizeRelativeUrl(p.pdfUrl || "");
        const hasPdf = Boolean(safeUrl);
        return `
        <article class="card project-card">
          <div class="project-top">
            <span class="project-cat">${escapeHtml(p.category || "Project")}</span>
            <span class="project-year">${escapeHtml(p.year || "")}</span>
          </div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          ${
            p.keyOutput
              ? `<div class="project-output"><strong>${escapeHtml(d.projects.outputLabel)}</strong>${escapeHtml(p.keyOutput)}</div>`
              : ""
          }
          <div class="tag-row">
            ${(p.tools || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-actions">
            ${
              hasPdf
                ? `<button type="button" class="btn btn-secondary btn-sm" data-pdf-title="${escapeHtml(p.title)}" data-pdf-url="${escapeHtml(p.pdfUrl)}">
                    ${ICONS.file}
                    <span>${escapeHtml(d.projects.viewPdfLabel)}</span>
                  </button>
                  <a href="${escapeHtml(encodeURI(safeUrl))}" download class="btn btn-ghost btn-sm">
                    ${ICONS.download}
                    <span>${escapeHtml(d.projects.downloadPdfLabel)}</span>
                  </a>`
                : `<span class="tag">${state.lang === "tr" ? "Belge hazırlanıyor" : "PDF pending"}</span>`
            }
          </div>
        </article>`;
      })
      .join("");

    gridEl.querySelectorAll("[data-pdf-url]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openPdfModal(btn.dataset.pdfTitle, btn.dataset.pdfUrl);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Hardened PDF Preview Modal (Real Existence Check + Fallback State)
     -------------------------------------------------------------------------- */
  async function openPdfModal(title, url) {
    const d = state.data[state.lang];
    const modal = document.getElementById("pdfModal");
    if (!modal) return;

    const normalized = normalizeRelativeUrl(url || "");
    const encodedUrl = normalized ? encodeURI(normalized) : "";

    setText("pdfModalTitle", title || d.pdfModal.fallbackTitle);
    setText("pdfModalPath", `${d.pdfModal.pathLabel}: ${normalized || "—"}`);
    setText("pdfModalNotice", d.pdfModal.fallbackNote);
    setText("pdfModalCloseBtn", d.pdfModal.closeBtn);
    setText("pdfModalOpenTab", d.pdfModal.openNewTab);
    setText("pdfModalDownload", d.projects.downloadPdfLabel);

    const frame = document.getElementById("pdfModalFrame");
    const noticeEl = document.getElementById("pdfModalNotice");
    const missingEl = document.getElementById("pdfMissingState");
    const dl = document.getElementById("pdfModalDownload");
    const tab = document.getElementById("pdfModalOpenTab");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (!encodedUrl) {
      if (noticeEl) noticeEl.hidden = true;
      if (frame) {
        frame.hidden = true;
        frame.src = "about:blank";
      }
      if (missingEl) {
        missingEl.hidden = false;
        missingEl.innerHTML =
          state.lang === "tr"
            ? "<strong>PDF dosyası henüz eklenmedi</strong>Bu kayıt için dosya yolu tanımlı değil."
            : "<strong>No PDF attached yet</strong>No file path is configured for this entry.";
      }
      if (dl) dl.style.display = "none";
      if (tab) tab.style.display = "none";
      return;
    }

    let exists = true;
    try {
      const res = await fetch(encodedUrl, { method: "HEAD" });
      exists = res.ok;
    } catch (e) {
      exists = false;
    }

    if (exists) {
      if (noticeEl) noticeEl.hidden = false;
      if (missingEl) missingEl.hidden = true;
      if (frame) {
        frame.hidden = false;
        frame.src = encodedUrl;
      }
      if (dl) {
        dl.style.display = "";
        dl.href = encodedUrl;
      }
      if (tab) {
        tab.style.display = "";
        tab.href = encodedUrl;
      }
    } else {
      if (noticeEl) noticeEl.hidden = true;
      if (frame) {
        frame.hidden = true;
        frame.src = "about:blank";
      }
      if (missingEl) {
        missingEl.hidden = false;
        missingEl.innerHTML =
          state.lang === "tr"
            ? `<strong>Dosya bulunamadı (404)</strong><code>${escapeHtml(normalized)}</code> henüz proje klasöründe mevcut değil. Güncel CV veya diğer belgeleri kullanabilirsiniz.`
            : `<strong>Document not found (404)</strong><code>${escapeHtml(normalized)}</code> is not present in the repository yet. You can download the main CV or check another verified certificate.`;
      }
      if (dl) dl.style.display = "none";
      if (tab) tab.style.display = "none";
    }
  }

  function closePdfModal() {
    const modal = document.getElementById("pdfModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    const frame = document.getElementById("pdfModalFrame");
    if (frame) frame.src = "about:blank";
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
     Scroll Spy & Mobile Sidebar
     -------------------------------------------------------------------------- */
  let spyObserver = null;
  function handleBottomScrollSpy() {
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
    if (nearBottom) {
      document.querySelectorAll(".sidebar-nav .nav-link").forEach((l) => {
        l.classList.toggle("active", l.dataset.section === "contact");
      });
    }
  }

  function initScrollSpy() {
    if (spyObserver) spyObserver.disconnect();
    const sections = document.querySelectorAll("main .section[id]");
    const links = document.querySelectorAll(".sidebar-nav .nav-link");
    if (!sections.length || !links.length) return;

    spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            links.forEach((l) => l.classList.toggle("active", l.dataset.section === id));
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
    window.removeEventListener("scroll", handleBottomScrollSpy);
    window.addEventListener("scroll", handleBottomScrollSpy, { passive: true });
  }

  function openMobileSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const menuBtn = document.getElementById("mobileMenuBtn");
    if (sidebar) sidebar.classList.add("open");
    if (overlay) overlay.classList.add("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const menuBtn = document.getElementById("mobileMenuBtn");
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  /* --------------------------------------------------------------------------
     Global Event Listeners & Boot
     -------------------------------------------------------------------------- */
  function bindEvents() {
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark", true);
    });
    document.getElementById("mobileThemeToggle")?.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark", true);
    });

    document.getElementById("langToggle")?.addEventListener("click", () => {
      applyLanguage(state.lang === "en" ? "tr" : "en", true);
    });
    document.getElementById("mobileLangToggle")?.addEventListener("click", () => {
      applyLanguage(state.lang === "en" ? "tr" : "en", true);
    });

    const handleCopyEmail = () => {
      const d = state.data[state.lang];
      copyToClipboard(d.profile.email, d.toasts.emailCopied, d.toasts.copyFailed);
    };
    document.getElementById("heroCopyEmail")?.addEventListener("click", handleCopyEmail);
    document.getElementById("contactCopyEmailBtn")?.addEventListener("click", handleCopyEmail);

    document.getElementById("mobileMenuBtn")?.addEventListener("click", openMobileSidebar);
    document.getElementById("sidebarClose")?.addEventListener("click", closeMobileSidebar);
    document.getElementById("sidebarOverlay")?.addEventListener("click", closeMobileSidebar);

    const btt = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
      if (!btt) return;
      btt.classList.toggle("visible", window.scrollY > 360);
    });
    btt?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("pdfModalClose")?.addEventListener("click", closePdfModal);
    document.getElementById("pdfModalCloseBtn")?.addEventListener("click", closePdfModal);
    document.getElementById("pdfModal")?.addEventListener("click", (e) => {
      if (e.target.id === "pdfModal") closePdfModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closePdfModal();
        closeMobileSidebar();
      }
    });
  }

  window.PortfolioApp = {
    getData: () => deepClone(state.data),
    setData: (newData) => {
      saveData(newData);
      render();
    },
    resetData: () => {
      localStorage.removeItem(STORAGE_KEY_DATA);
      state.data = deepClone(window.DEFAULT_PORTFOLIO_DATA || {});
      state.activeFilter = "ALL";
      render();
    },
    render,
    getLang: () => state.lang,
    toast: showToast,
    copyToClipboard,
    escapeHtml
  };

  function init() {
    applyTheme(state.theme, false);
    document.documentElement.setAttribute("lang", state.lang);
    render();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
