(function () {
  const data = typeof PORTFOLIO_DATA !== "undefined" ? PORTFOLIO_DATA : null;
  if (!data) return;

  const LANG_KEY = "portfolio_lang";
  const THEME_KEY = "portfolio_theme";

  let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "tr";
  let isDark = localStorage.getItem(THEME_KEY) === "dark";
  let activeProjectFilter = "ALL";

  function escapeHtml(value = "") {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTheme() {
    document.body.classList.toggle("dark-mode", isDark);
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && typeof text === "string") {
      el.textContent = text;
    }
  }

  function renderSidebar(sidebar, ui) {
    const el = document.getElementById("sidebar");
    if (!el || !sidebar) return;

    const linksHtml = (sidebar.links || [])
      .map(
        (link) =>
          `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)}</a>`
      )
      .join("");

    const themeIcon = isDark ? "☀️" : "🌙";
    const themeText = isDark ? ui.lightModeLabel : ui.darkModeLabel;
    const themeBtnHtml = `${themeIcon} ${escapeHtml(themeText)}`;

    el.innerHTML = `
      <div class="toolbar">
        <button type="button" class="tool-btn" id="langToggleBtn">${escapeHtml(ui.langSwitchLabel)}</button>
        <button type="button" class="tool-btn" id="themeToggleBtn">${themeBtnHtml}</button>
      </div>

      <h1>${escapeHtml(sidebar.name)}</h1>
      <p class="role">${escapeHtml(sidebar.role)}</p>

      <ul class="meta-list">
        <li>
          <span class="meta-label">${escapeHtml(ui.locationLabel)}</span>
          <span>${escapeHtml(sidebar.location)}</span>
        </li>
        <li>
          <span class="meta-label">${escapeHtml(ui.emailLabel)}</span>
          <div class="email-row">
            <a href="mailto:${escapeHtml(sidebar.email)}">${escapeHtml(sidebar.email)}</a>
            <button type="button" class="copy-btn" id="copyEmailBtn" data-email="${escapeHtml(sidebar.email)}">${escapeHtml(ui.copyEmail)}</button>
          </div>
        </li>
      </ul>

      ${
        sidebar.cvUrl
          ? `<a class="btn-cv" href="${escapeHtml(sidebar.cvUrl)}" download>${escapeHtml(ui.cvButton)}</a>`
          : ""
      }

      <div class="social-links">${linksHtml}</div>
    `;

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        currentLang = currentLang === "tr" ? "en" : "tr";
        localStorage.setItem(LANG_KEY, currentLang);
        activeProjectFilter = "ALL";
        renderAll();
      });
    }

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        isDark = !isDark;
        applyTheme();
        renderAll();
      });
    }

    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async function () {
        const emailText = copyBtn.getAttribute("data-email") || "";
        try {
          await navigator.clipboard.writeText(emailText);
        } catch (e) {
          const temp = document.createElement("textarea");
          temp.value = emailText;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        copyBtn.textContent = ui.copiedEmail;
        setTimeout(() => {
          copyBtn.textContent = ui.copyEmail;
        }, 1600);
      });
    }
  }

  function renderAbout(about) {
    const el = document.getElementById("about-content");
    if (!el) return;
    el.innerHTML = `<p>${escapeHtml(about)}</p>`;
  }

  function renderExperience(items = []) {
    const el = document.getElementById("experience-list");
    if (!el) return;

    el.innerHTML = items
      .map(
        (item) => `
        <article class="item-card">
          <div class="item-top">
            <span class="item-title">${escapeHtml(item.title)}</span>
            <span class="item-period">${escapeHtml(item.period)}</span>
          </div>
          <div class="item-sub">${escapeHtml(item.company)}</div>
          <p>${escapeHtml(item.summary)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderEducation(items = []) {
    const el = document.getElementById("education-list");
    if (!el) return;

    el.innerHTML = items
      .map(
        (item) => `
        <article class="item-card">
          <div class="item-top">
            <span class="item-title">${escapeHtml(item.degree)}</span>
            <span class="item-period">${escapeHtml(item.period)}</span>
          </div>
          <div class="item-sub">${escapeHtml(item.school)}</div>
        </article>
      `
      )
      .join("");
  }

  function renderSkills(skills = []) {
    const el = document.getElementById("skills-list");
    if (!el) return;

    el.innerHTML = skills.map((skill) => `<span class="tag">${escapeHtml(skill)}</span>`).join("");
  }

  function renderLanguages(languages = []) {
    const el = document.getElementById("languages-list");
    if (!el) return;

    el.innerHTML = languages
      .map(
        (lang) => `
        <div class="item-card">
          <div class="item-top">
            <span class="item-title">${escapeHtml(lang.language)}</span>
            <span class="item-period">${escapeHtml(lang.level)}</span>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderProjects(projects = [], ui) {
    const filtersEl = document.getElementById("project-filters");
    const listEl = document.getElementById("projects-list");
    if (!listEl) return;

    const uniqueTools = [];
    projects.forEach((proj) => {
      (proj.tools || []).forEach((tool) => {
        if (tool && !uniqueTools.includes(tool)) {
          uniqueTools.push(tool);
        }
      });
    });

    if (activeProjectFilter !== "ALL" && !uniqueTools.includes(activeProjectFilter)) {
      activeProjectFilter = "ALL";
    }

    if (filtersEl) {
      const allLabel = ui.allFilterLabel || (currentLang === "en" ? "All" : "Tümü");
      const buttonsHtml = [
        `<button type="button" class="filter-btn ${activeProjectFilter === "ALL" ? "active" : ""}" data-filter="ALL">${escapeHtml(allLabel)}</button>`,
        ...uniqueTools.map(
          (tool) =>
            `<button type="button" class="filter-btn ${activeProjectFilter === tool ? "active" : ""}" data-filter="${escapeHtml(tool)}">${escapeHtml(tool)}</button>`
        )
      ].join("");

      filtersEl.innerHTML = buttonsHtml;

      filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", function () {
          activeProjectFilter = btn.getAttribute("data-filter") || "ALL";
          renderProjects(projects, ui);
        });
      });
    }

    const filtered =
      activeProjectFilter === "ALL"
        ? projects
        : projects.filter((proj) => (proj.tools || []).includes(activeProjectFilter));

    listEl.innerHTML = filtered
      .map((proj) => {
        const toolsText = (proj.tools || []).join(" · ");
        return `
          <article class="item-card">
            <div class="item-title">${escapeHtml(proj.title)}</div>
            <p style="margin-top:6px;">${escapeHtml(proj.summary)}</p>
            <div class="pdf-meta">
              ${toolsText ? `<div><strong>${escapeHtml(ui.toolsLabel)}:</strong> ${escapeHtml(toolsText)}</div>` : ""}
              ${proj.output ? `<div><strong>${escapeHtml(ui.outputLabel)}:</strong> ${escapeHtml(proj.output)}</div>` : ""}
            </div>
            ${
              proj.pdfUrl
                ? `<div class="pdf-actions">
                     <a href="${escapeHtml(proj.pdfUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.viewPdf)}</a>
                     <a href="${escapeHtml(proj.pdfUrl)}" download>${escapeHtml(ui.downloadPdf)}</a>
                   </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");
  }

  function renderCertificates(certificates = [], ui) {
    const el = document.getElementById("certificates-list");
    if (!el) return;

    el.innerHTML = certificates
      .map(
        (cert) => `
        <article class="item-card">
          <div class="item-top">
            <span class="item-title">${escapeHtml(cert.title)}</span>
            <span class="item-period">${escapeHtml(cert.year || "")}</span>
          </div>
          <div class="item-sub">${escapeHtml(cert.issuer || "")}</div>
          ${
            cert.pdfUrl
              ? `<div class="pdf-actions">
                   <a href="${escapeHtml(cert.pdfUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui.viewCert)}</a>
                   <a href="${escapeHtml(cert.pdfUrl)}" download>${escapeHtml(ui.downloadCert)}</a>
                 </div>`
              : ""
          }
        </article>
      `
      )
      .join("");
  }

  function renderFooter(ui) {
    const el = document.getElementById("site-footer");
    if (!el) return;

    const note = ui.footerNote || "Eren Şimşir";
    const topLabel = ui.backToTop || (currentLang === "en" ? "Back to Top ↑" : "Yukarı Çık ↑");

    el.innerHTML = `
      <span>${escapeHtml(note)}</span>
      <a class="back-to-top" href="#top">${escapeHtml(topLabel)}</a>
    `;
  }

  function renderAll() {
    const content = data[currentLang] || data.tr;
    const ui = (data.ui && (data.ui[currentLang] || data.ui.tr)) || {};

    document.documentElement.lang = currentLang;
    document.title = ui.pageTitle || "Portfolio";

    setText("about-title", ui.aboutTitle);
    setText("experience-title", ui.experienceTitle);
    setText("education-title", ui.educationTitle);
    setText("skills-title", ui.skillsTitle);
    setText("languages-title", ui.languagesTitle);
    setText("projects-title", ui.projectsTitle);
    setText("certificates-title", ui.certificatesTitle);

    renderSidebar(content.sidebar, ui);
    renderAbout(content.about);
    renderExperience(content.experience);
    renderEducation(content.education);
    renderSkills(content.skills);
    renderLanguages(content.languages);
    renderProjects(content.projects, ui);
    renderCertificates(content.certificates, ui);
    renderFooter(ui);
  }

  applyTheme();
  renderAll();
})();