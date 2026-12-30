/**
 * Built-in Live Content Manager / Admin Drawer (js/admin.js)
 * ---------------------------------------------------------------------------
 * Allows adding, editing, reordering, and deleting items across Profile,
 * Experience, Education, Skills, Projects, and Certificates in both EN and TR.
 * Saves live edits to localStorage for instant preview and provides export
 * buttons to download or copy a complete updated `js/data.js` file.
 */

(function () {
  "use strict";

  const LOCK_KEY = "eren_portfolio_cms_locked";

  let activeTab = "profile";
  let editLang = "en";

  function app() {
    return window.PortfolioApp;
  }

  function esc(val) {
    return app() ? app().escapeHtml(val) : String(val ?? "");
  }

  function isLocked() {
    return false;
  }

  function setLocked() {
    localStorage.removeItem(LOCK_KEY);
    syncLockUI();
  }

  function syncLockUI() {
    const lockScreen = document.getElementById("adminLockScreen");
    const workspace = document.getElementById("adminWorkspace");
    if (lockScreen) lockScreen.hidden = true;
    if (workspace) workspace.hidden = false;
  }

  function openDrawer() {
    const drawer = document.getElementById("adminDrawer");
    const backdrop = document.getElementById("adminBackdrop");
    if (!drawer || !backdrop) return;

    editLang = app().getLang();
    syncLangTabs();
    syncLockUI();
    renderAdminBody();

    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    const drawer = document.getElementById("adminDrawer");
    const backdrop = document.getElementById("adminBackdrop");
    if (!drawer || !backdrop) return;

    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function syncLangTabs() {
    document.querySelectorAll("[data-admin-lang]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.adminLang === editLang);
    });
  }

  function syncSectionTabs() {
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.adminTab === activeTab);
    });
  }

  function flashSaved() {
    const el = document.getElementById("cmsSaveStatus");
    if (!el) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    el.textContent = `Saved ${now}`;
  }

  function commit(mutator) {
    const data = app().getData();
    mutator(data[editLang], data);
    app().setData(data);
    flashSaved();
  }

  function moveItem(arr, index, delta) {
    const target = index + delta;
    if (target < 0 || target >= arr.length) return;
    const temp = arr[index];
    arr[index] = arr[target];
    arr[target] = temp;
  }

  /* --------------------------------------------------------------------------
     Render Forms per Section
     -------------------------------------------------------------------------- */
  function renderAdminBody() {
    const body = document.getElementById("adminBody");
    if (!body || !app()) return;

    const data = app().getData()[editLang];
    if (!data) return;

    switch (activeTab) {
      case "profile":
        renderProfileForm(body, data);
        break;
      case "experience":
        renderExperienceForm(body, data);
        break;
      case "education":
        renderEducationForm(body, data);
        break;
      case "skills":
        renderSkillsForm(body, data);
        break;
      case "projects":
        renderProjectsForm(body, data);
        break;
      case "certificates":
        renderCertificatesForm(body, data);
        break;
      default:
        body.innerHTML = "";
    }
  }

  function renderProfileForm(body, d) {
    body.innerHTML = `
      <div class="admin-item-card">
        <div class="admin-item-head">
          <span class="admin-item-title">Profile &amp; Contact (${editLang.toUpperCase()})</span>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input class="form-input" data-p="name" value="${esc(d.profile.name)}" />
          </div>
          <div class="form-group">
            <label class="form-label">Initials</label>
            <input class="form-input" data-p="initials" value="${esc(d.profile.initials)}" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Role Headline</label>
          <input class="form-input" data-p="role" value="${esc(d.profile.role)}" />
        </div>
        <div class="form-group">
          <label class="form-label">Hero Tagline</label>
          <textarea class="form-textarea" data-p="tagline">${esc(d.profile.tagline)}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Role Badges (comma-separated)</label>
          <input class="form-input" data-p="roleBadges" value="${esc((d.profile.roleBadges || []).join(", "))}" />
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input class="form-input" data-p="email" value="${esc(d.profile.email)}" />
          </div>
          <div class="form-group">
            <label class="form-label">Phone</label>
            <input class="form-input" data-p="phone" value="${esc(d.profile.phone || "")}" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">Location</label>
            <input class="form-input" data-p="location" value="${esc(d.profile.location)}" />
          </div>
          <div class="form-group">
            <label class="form-label">Website</label>
            <input class="form-input" data-p="website" value="${esc(d.profile.website || "")}" />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">LinkedIn URL</label>
            <input class="form-input" data-p="linkedin" value="${esc(d.profile.linkedin)}" />
          </div>
          <div class="form-group">
            <label class="form-label">GitHub URL</label>
            <input class="form-input" data-p="github" value="${esc(d.profile.github)}" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">CV PDF Path</label>
          <input class="form-input" data-p="cvUrl" value="${esc(d.profile.cvUrl)}" />
        </div>
      </div>

      <div class="admin-item-card">
        <div class="admin-item-head">
          <span class="admin-item-title">About Me Lead</span>
        </div>
        <div class="form-group">
          <label class="form-label">Lead Statement</label>
          <textarea class="form-textarea" data-about="lead">${esc(d.about.lead)}</textarea>
        </div>
        <div class="form-group">
          <label class="form-label">Body Paragraphs (one per blank line)</label>
          <textarea class="form-textarea" style="min-height:110px" data-about="paragraphs">${esc((d.about.paragraphs || []).join("\n\n"))}</textarea>
        </div>
      </div>
    `;

    body.querySelectorAll("[data-p]").forEach((input) => {
      input.addEventListener("input", () => {
        const key = input.dataset.p;
        commit((langData) => {
          if (key === "roleBadges") {
            langData.profile.roleBadges = input.value.split(",").map((s) => s.trim()).filter(Boolean);
          } else {
            langData.profile[key] = input.value;
          }
        });
      });
    });

    body.querySelectorAll("[data-about]").forEach((input) => {
      input.addEventListener("input", () => {
        const key = input.dataset.about;
        commit((langData) => {
          if (key === "paragraphs") {
            langData.about.paragraphs = input.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
          } else {
            langData.about[key] = input.value;
          }
        });
      });
    });
  }

  function renderExperienceForm(body, d) {
    const items = d.experience.items || [];
    body.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" id="addExpBtn" style="width:fit-content">+ Add Experience</button>
      ${items
        .map(
          (exp, i) => `
          <div class="admin-item-card" data-idx="${i}">
            <div class="admin-item-head">
              <span class="admin-item-title">${i + 1}. ${esc(exp.role || "New Role")}</span>
              <div class="admin-item-actions">
                <button type="button" class="mini-btn" data-move="-1" ${i === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="mini-btn" data-move="1" ${i === items.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="mini-btn danger" data-del>Delete</button>
              </div>
            </div>
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label">Role</label><input class="form-input" data-f="role" value="${esc(exp.role)}" /></div>
              <div class="form-group"><label class="form-label">Company</label><input class="form-input" data-f="company" value="${esc(exp.company)}" /></div>
            </div>
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label">Location</label><input class="form-input" data-f="location" value="${esc(exp.location)}" /></div>
              <div class="form-group"><label class="form-label">Period</label><input class="form-input" data-f="period" value="${esc(exp.period)}" /></div>
            </div>
            <div class="form-group"><label class="form-label">Type</label><input class="form-input" data-f="type" value="${esc(exp.type || "")}" /></div>
            <div class="form-group"><label class="form-label">Summary</label><textarea class="form-textarea" data-f="summary">${esc(exp.summary)}</textarea></div>
            <div class="form-group"><label class="form-label">Highlights (one per line)</label><textarea class="form-textarea" data-f="highlights">${esc((exp.highlights || []).join("\n"))}</textarea></div>
            <div class="form-group"><label class="form-label">Tags (comma-separated)</label><input class="form-input" data-f="tags" value="${esc((exp.tags || []).join(", "))}" /></div>
          </div>`
        )
        .join("")}
    `;

    document.getElementById("addExpBtn")?.addEventListener("click", () => {
      commit((ld) => {
        ld.experience.items.unshift({
          id: `exp-${Date.now()}`,
          role: "New Role",
          company: "Company Name",
          location: "Istanbul",
          period: "2026",
          type: "",
          summary: "",
          highlights: [],
          tags: []
        });
      });
      renderAdminBody();
    });

    bindListControls(body, (ld) => ld.experience.items, ["highlights"], ["tags"]);
  }

  function renderEducationForm(body, d) {
    const items = d.education.items || [];
    body.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" id="addEduBtn" style="width:fit-content">+ Add Education</button>
      ${items
        .map(
          (edu, i) => `
          <div class="admin-item-card" data-idx="${i}">
            <div class="admin-item-head">
              <span class="admin-item-title">${i + 1}. ${esc(edu.school)}</span>
              <div class="admin-item-actions">
                <button type="button" class="mini-btn" data-move="-1" ${i === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="mini-btn" data-move="1" ${i === items.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="mini-btn danger" data-del>Delete</button>
              </div>
            </div>
            <div class="form-group"><label class="form-label">School</label><input class="form-input" data-f="school" value="${esc(edu.school)}" /></div>
            <div class="form-group"><label class="form-label">Degree</label><input class="form-input" data-f="degree" value="${esc(edu.degree)}" /></div>
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label">Period</label><input class="form-input" data-f="period" value="${esc(edu.period)}" /></div>
              <div class="form-group"><label class="form-label">Badge (e.g. GPA / Ongoing)</label><input class="form-input" data-f="badge" value="${esc(edu.badge)}" /></div>
            </div>
            <div class="form-group"><label class="form-label">Details</label><textarea class="form-textarea" data-f="details">${esc(edu.details)}</textarea></div>
          </div>`
        )
        .join("")}
    `;

    document.getElementById("addEduBtn")?.addEventListener("click", () => {
      commit((ld) => {
        ld.education.items.push({
          id: `edu-${Date.now()}`,
          school: "University Name",
          degree: "Degree Program",
          period: "2026",
          badge: "Ongoing",
          details: ""
        });
      });
      renderAdminBody();
    });

    bindListControls(body, (ld) => ld.education.items, [], []);
  }

  function renderSkillsForm(body, d) {
    const cats = d.skills.categories || [];
    body.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" id="addSkillCatBtn" style="width:fit-content">+ Add Skill Category</button>
      ${cats
        .map(
          (cat, i) => `
          <div class="admin-item-card" data-idx="${i}">
            <div class="admin-item-head">
              <span class="admin-item-title">${i + 1}. ${esc(cat.title)}</span>
              <div class="admin-item-actions">
                <button type="button" class="mini-btn" data-move="-1" ${i === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="mini-btn" data-move="1" ${i === cats.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="mini-btn danger" data-del>Delete</button>
              </div>
            </div>
            <div class="form-group"><label class="form-label">Category Title</label><input class="form-input" data-f="title" value="${esc(cat.title)}" /></div>
            <div class="form-group">
              <label class="form-label">Skills (format: Name | Level, one per line)</label>
              <textarea class="form-textarea" style="min-height:95px" data-skill-lines>${esc((cat.items || []).map((s) => `${s.name} | ${s.level}`).join("\n"))}</textarea>
            </div>
          </div>`
        )
        .join("")}
    `;

    document.getElementById("addSkillCatBtn")?.addEventListener("click", () => {
      commit((ld) => {
        ld.skills.categories.push({
          id: `skill-cat-${Date.now()}`,
          title: "New Category",
          icon: "layers",
          items: [{ name: "Skill Name", level: "Intermediate" }]
        });
      });
      renderAdminBody();
    });

    body.querySelectorAll(".admin-item-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      card.querySelectorAll("[data-move]").forEach((btn) => {
        btn.addEventListener("click", () => {
          commit((ld) => moveItem(ld.skills.categories, idx, Number(btn.dataset.move)));
          renderAdminBody();
        });
      });
      card.querySelector("[data-del]")?.addEventListener("click", () => {
        commit((ld) => ld.skills.categories.splice(idx, 1));
        renderAdminBody();
      });
      card.querySelector("[data-f='title']")?.addEventListener("input", (e) => {
        commit((ld) => {
          ld.skills.categories[idx].title = e.target.value;
        });
      });
      card.querySelector("[data-skill-lines]")?.addEventListener("input", (e) => {
        commit((ld) => {
          ld.skills.categories[idx].items = e.target.value
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => {
              const parts = line.split("|");
              return { name: (parts[0] || "").trim(), level: (parts[1] || "").trim() };
            });
        });
      });
    });
  }

  function renderProjectsForm(body, d) {
    const items = d.projects.items || [];
    body.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" id="addProjBtn" style="width:fit-content">+ Add Project</button>
      ${items
        .map(
          (p, i) => `
          <div class="admin-item-card" data-idx="${i}">
            <div class="admin-item-head">
              <span class="admin-item-title">${i + 1}. ${esc(p.title)}</span>
              <div class="admin-item-actions">
                <button type="button" class="mini-btn" data-move="-1" ${i === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="mini-btn" data-move="1" ${i === items.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="mini-btn danger" data-del>Delete</button>
              </div>
            </div>
            <div class="form-group"><label class="form-label">Project Title</label><input class="form-input" data-f="title" value="${esc(p.title)}" /></div>
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label">Category</label><input class="form-input" data-f="category" value="${esc(p.category)}" /></div>
              <div class="form-group"><label class="form-label">Year</label><input class="form-input" data-f="year" value="${esc(p.year)}" /></div>
            </div>
            <div class="form-group"><label class="form-label">Summary</label><textarea class="form-textarea" data-f="summary">${esc(p.summary)}</textarea></div>
            <div class="form-group"><label class="form-label">Key Output</label><input class="form-input" data-f="keyOutput" value="${esc(p.keyOutput)}" /></div>
            <div class="form-group"><label class="form-label">Tools / Filter Tags (comma-separated)</label><input class="form-input" data-f="tools" value="${esc((p.tools || []).join(", "))}" /></div>
            <div class="form-group"><label class="form-label">PDF Path</label><input class="form-input" data-f="pdfUrl" value="${esc(p.pdfUrl)}" /></div>
          </div>`
        )
        .join("")}
    `;

    document.getElementById("addProjBtn")?.addEventListener("click", () => {
      commit((ld) => {
        ld.projects.items.unshift({
          id: `proj-${Date.now()}`,
          title: "New Project",
          year: "2026",
          category: "Analytics",
          summary: "",
          keyOutput: "",
          tools: ["Excel", "SQL"],
          pdfUrl: "docs/project.pdf"
        });
      });
      renderAdminBody();
    });

    bindListControls(body, (ld) => ld.projects.items, [], ["tools"]);
  }

  function renderCertificatesForm(body, d) {
    const items = d.certificates.items || [];
    body.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" id="addCertBtn" style="width:fit-content">+ Add Certificate</button>
      ${items
        .map(
          (c, i) => `
          <div class="admin-item-card" data-idx="${i}">
            <div class="admin-item-head">
              <span class="admin-item-title">${i + 1}. ${esc(c.title)}</span>
              <div class="admin-item-actions">
                <button type="button" class="mini-btn" data-move="-1" ${i === 0 ? "disabled" : ""}>↑</button>
                <button type="button" class="mini-btn" data-move="1" ${i === items.length - 1 ? "disabled" : ""}>↓</button>
                <button type="button" class="mini-btn danger" data-del>Delete</button>
              </div>
            </div>
            <div class="form-group"><label class="form-label">Title</label><input class="form-input" data-f="title" value="${esc(c.title)}" /></div>
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label">Issuer</label><input class="form-input" data-f="issuer" value="${esc(c.issuer)}" /></div>
              <div class="form-group"><label class="form-label">Year</label><input class="form-input" data-f="year" value="${esc(c.year)}" /></div>
            </div>
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label">Category Badge</label><input class="form-input" data-f="category" value="${esc(c.category)}" /></div>
              <div class="form-group"><label class="form-label">PDF Path</label><input class="form-input" data-f="pdfUrl" value="${esc(c.pdfUrl)}" /></div>
            </div>
          </div>`
        )
        .join("")}
    `;

    document.getElementById("addCertBtn")?.addEventListener("click", () => {
      commit((ld) => {
        ld.certificates.items.unshift({
          id: `cert-${Date.now()}`,
          title: "New Certificate",
          issuer: "Issuer Name",
          year: "2026",
          category: "BI",
          pdfUrl: "certificates/certificate.pdf"
        });
      });
      renderAdminBody();
    });

    bindListControls(body, (ld) => ld.certificates.items, [], []);
  }

  function bindListControls(body, getArray, lineArrayFields, commaArrayFields) {
    body.querySelectorAll(".admin-item-card").forEach((card) => {
      const idx = Number(card.dataset.idx);
      card.querySelectorAll("[data-move]").forEach((btn) => {
        btn.addEventListener("click", () => {
          commit((ld) => moveItem(getArray(ld), idx, Number(btn.dataset.move)));
          renderAdminBody();
        });
      });
      card.querySelector("[data-del]")?.addEventListener("click", () => {
        commit((ld) => getArray(ld).splice(idx, 1));
        renderAdminBody();
      });
      card.querySelectorAll("[data-f]").forEach((input) => {
        const field = input.dataset.f;
        input.addEventListener("input", () => {
          commit((ld) => {
            const arr = getArray(ld);
            if (!arr[idx]) return;
            if (lineArrayFields.includes(field)) {
              arr[idx][field] = input.value.split("\n").map((s) => s.trim()).filter(Boolean);
            } else if (commaArrayFields.includes(field)) {
              arr[idx][field] = input.value.split(",").map((s) => s.trim()).filter(Boolean);
            } else {
              arr[idx][field] = input.value;
            }
          });
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Export Helpers (Download & Copy js/data.js)
     -------------------------------------------------------------------------- */
  function generateDataJsSource() {
    const data = app().getData();
    const json = JSON.stringify(data, null, 2);
    return `/**
 * Portfolio Data Module (Bilingual: EN / TR)
 * ---------------------------------------------------------------------------
 * Exported from the built-in Live Content Manager on ${new Date().toISOString().slice(0, 10)}.
 * Replace your existing \`js/data.js\` with this file to make changes permanent.
 */

window.DEFAULT_PORTFOLIO_DATA = ${json};
`;
  }

  function downloadDataJs() {
    const content = generateDataJsSource();
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    app().toast("Downloaded updated data.js!", "success");
  }

  function copyDataJs() {
    const content = generateDataJsSource();
    app().copyToClipboard(content, "data.js code copied to clipboard!", "Could not copy automatically.");
  }

  /* --------------------------------------------------------------------------
     Bind Admin Drawer Events
     -------------------------------------------------------------------------- */
  function initAdmin() {
    ["openAdminSidebarBtn", "heroEditData", "footerEditBtn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", openDrawer);
    });

    document.getElementById("adminCloseBtn")?.addEventListener("click", closeDrawer);
    document.getElementById("adminBackdrop")?.addEventListener("click", closeDrawer);

    document.getElementById("adminLockBtn")?.addEventListener("click", () => {
      app().toast("Local-only draft mode: edits stay in your browser until you export js/data.js.", "info");
    });

    document.querySelectorAll("[data-admin-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editLang = btn.dataset.adminLang;
        syncLangTabs();
        renderAdminBody();
      });
    });

    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.adminTab;
        syncSectionTabs();
        renderAdminBody();
      });
    });

    document.getElementById("adminDownloadDataJs")?.addEventListener("click", downloadDataJs);
    document.getElementById("adminCopyDataJs")?.addEventListener("click", copyDataJs);

    document.getElementById("adminResetDefaults")?.addEventListener("click", () => {
      if (window.confirm("Reset all portfolio content back to default data.js values? This clears localStorage edits.")) {
        app().resetData();
        renderAdminBody();
        app().toast("Portfolio reset to default data.js", "info");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAdmin);
  } else {
    initAdmin();
  }
})();
