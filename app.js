(function () {
  const data = window.PORTFOLIO_DATA;
  const savedTheme = localStorage.getItem("portfolio-theme");
  const state = {
    lang: "zh",
    theme: savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark",
    projectFilter: "all",
    activeSkill: null,
    projectModes: {},
    cmdIndex: 0
  };

  const icons = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>',
    interactive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6.5h4"/><path d="M17.5 10v4"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M20 14v3h-3"/><path d="M14 20h7"/></svg>',
    sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>'
  };

  const t = () => data.uiText[state.lang];
  const pick = (obj) => (typeof obj === "string" ? obj : obj[state.lang]);

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const themeIcon = document.getElementById("themeIcon");
    themeIcon.innerHTML = state.theme === "dark" ? icons.sun : icons.moon;
    renderProjects();
  }

  function renderNav() {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.getElementById("brandName").textContent = pick(data.profile.name);
    document.getElementById("langToggle").textContent = state.lang === "zh" ? "EN" : "中文";
    document.getElementById("cmdBtnLabel").textContent = t().cmdButton;
    document.getElementById("cmdInput").placeholder = t().cmdPlaceholder;
    const navEl = document.getElementById("navLinks");
    navEl.innerHTML = data.nav[state.lang]
      .map((item) => `<a href="#${item.id}" data-nav-id="${item.id}">${item.label}</a>`)
      .join("");
  }

  let hasAnimatedMetrics = false;

  function renderHero() {
    const p = data.profile;
    document.getElementById("heroTerminal").textContent = pick(p.terminalLine);
    document.getElementById("heroName").textContent = pick(p.name);
    document.getElementById("heroRole").textContent = pick(p.role);
    document.getElementById("heroTagline").textContent = pick(p.tagline);
    document.getElementById("cardName").textContent = pick(p.name);
    document.getElementById("cardSub").textContent = pick(p.cardSub);
    document.getElementById("heroAvatar").src = p.avatar;

    document.getElementById("heroActions").innerHTML = `
      <a href="#projects" class="btn btn-primary">${t().viewProjects} ${icons.arrow}</a>
      <button type="button" class="btn btn-secondary" data-resume-preview="zh">${icons.file} ${t().downloadZh}</button>
      <button type="button" class="btn btn-ghost" data-resume-preview="en">${t().downloadEn}</button>
    `;

    document.getElementById("heroActions").querySelectorAll("[data-resume-preview]").forEach((btn) => {
      btn.addEventListener("click", () => openResumePreview(btn.dataset.resumePreview));
    });

    document.getElementById("heroMetrics").innerHTML = p.metrics
      .map((m, idx) => `
        <div class="metric-card">
          <div class="metric-value" data-metric-idx="${idx}">${state.lang === "en" && m.valueEn ? m.valueEn : m.value}</div>
          <div class="metric-label">${pick(m.label)}</div>
        </div>
      `)
      .join("");

    if (!hasAnimatedMetrics && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasAnimatedMetrics = true;
      animateHeroMetrics();
    }
  }

  function animateHeroMetrics() {
    const gpaEl = document.querySelector('[data-metric-idx="0"]');
    if (!gpaEl) return;
    const start = performance.now();
    const duration = 550;
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      gpaEl.textContent = `${(3.67 * eased).toFixed(2)} / 5.0`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function renderRoles() {
    document.getElementById("rolesTitle").textContent = t().rolesTitle;
    document.getElementById("rolesMeta").textContent = t().rolesMeta;
    document.getElementById("rolesFootnote").textContent = t().rolesNote;

    document.getElementById("pillarsGrid").innerHTML = data.rolePillars
      .map((pillar) => `
        <article class="pillar-card">
          <div class="pillar-badge">${pick(pillar.badge)}</div>
          <h3 class="pillar-title">${pick(pillar.title)}</h3>
          <p class="pillar-ref">${pick(pillar.targetRef)}</p>
          <div class="pillar-row">
            <div class="pillar-label">${t().demandLabel}</div>
            <p class="pillar-text">${pick(pillar.demand)}</p>
          </div>
          <div class="pillar-row">
            <div class="pillar-label">${t().evidenceLabel}</div>
            <p class="pillar-text">${pick(pillar.evidence)}</p>
          </div>
          <div class="tag-row">
            ${pillar.keywords.map((k) => `<span class="tag">${k}</span>`).join("")}
          </div>
          <div class="pillar-footer">
            <a href="#${pillar.projectId}" class="pillar-link">${t().jumpProject} ${icons.arrow}</a>
          </div>
        </article>
      `)
      .join("");
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderProjects() {
    document.getElementById("projectsTitle").textContent = t().projectsTitle;

    const filters = [
      { id: "all", label: t().filterAll },
      { id: "gui", label: t().filterGui },
      { id: "diagram", label: t().filterDiagram }
    ];

    const filterEl = document.getElementById("projectFilters");
    filterEl.innerHTML = filters
      .map((f) => `
        <button type="button" class="filter-btn"
          aria-pressed="${f.id === state.projectFilter && !state.activeSkill}"
          data-filter="${f.id}">${f.label}</button>
      `)
      .join("");

    filterEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeSkill = null;
        state.projectFilter = btn.dataset.filter;
        renderProjects();
        renderSkills();
      });
    });

    const bannerEl = document.getElementById("activeSkillBanner");
    if (state.activeSkill) {
      bannerEl.hidden = false;
      bannerEl.innerHTML = `
        <span>${t().skillFilterActive}: <strong class="mono">${state.activeSkill}</strong></span>
        <button type="button" class="btn btn-secondary btn-sm" id="clearSkillBtn">${t().clearFilter}</button>
      `;
      document.getElementById("clearSkillBtn").addEventListener("click", () => {
        state.activeSkill = null;
        renderProjects();
        renderSkills();
      });
    } else {
      bannerEl.hidden = true;
    }

    const visible = data.projects.filter((p) => {
      if (state.activeSkill) {
        return (p.stack || []).includes(state.activeSkill);
      }
      return state.projectFilter === "all" || p.kind === state.projectFilter;
    });

    const listEl = document.getElementById("projectList");
    listEl.innerHTML = visible
      .map((p) => {
        const mode = state.projectModes[p.id] || "visual";
        const imgSrc =
          mode === "alt" && p.imageAlt
            ? p.imageAlt
            : state.theme === "dark"
              ? p.imageDark
              : p.imageLight;
        const badgeText = p.kind === "gui" ? t().visualGui : t().visualDiagram;
        const windowChrome =
          p.kind === "gui"
            ? `<div class="window-chrome">
                 <span class="window-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                 <span class="window-title">${p.windowTitle || ""}</span>
                 <span class="window-runtime">${p.runtimeTag || ""}</span>
               </div>`
            : `<span class="media-badge">${badgeText}</span>`;

        const tabsHtml = `
          <div class="media-tabs" role="tablist">
            <button type="button" class="media-tab" role="tab" aria-selected="${mode === "visual"}"
              data-mode-pid="${p.id}" data-mode="visual">${p.imageAlt ? t().tabVisualResult : t().tabVisual}</button>
            ${
              p.imageAlt
                ? `<button type="button" class="media-tab" role="tab" aria-selected="${mode === "alt"}"
                    data-mode-pid="${p.id}" data-mode="alt">${t().tabVisualAlt}</button>`
                : ""
            }
            ${
              p.codePeek
                ? `<button type="button" class="media-tab" role="tab" aria-selected="${mode === "code"}"
                    data-mode-pid="${p.id}" data-mode="code">${t().tabCode}</button>`
                : ""
            }
          </div>
        `;

        const mediaBlock =
          mode === "code" && p.codePeek
            ? `<div class="code-peek">
                 <div class="code-peek-head">
                   <span>${p.codePeek.file}</span>
                   <span>${p.codePeek.lang}</span>
                 </div>
                 <pre><code>${escapeHtml(p.codePeek.snippet)}</code></pre>
               </div>`
            : `<div class="project-media ${p.kind === "gui" ? "is-gui" : ""}" tabindex="0" role="button"
                 aria-label="${pick(p.title)} - ${t().zoomImage}"
                 data-zoom-src="${imgSrc}" data-zoom-title="${pick(p.title)}">
                 ${windowChrome}
                 <img src="${imgSrc}" alt="${pick(p.title)}" loading="lazy" />
               </div>`;

        const deepDiveItems = p.deepDive ? pick(p.deepDive) : [];
        const deepDiveHtml = deepDiveItems.length
          ? `<details class="deep-dive">
               <summary>
                 <span>${t().deepDiveToggle}</span>
                 ${icons.chevron}
               </summary>
               <div class="deep-dive-body">
                 ${deepDiveItems
                   .map(
                     (qa) => `
                       <div>
                         <div class="qa-q">${qa.q}</div>
                         <p class="qa-a">${qa.a}</p>
                       </div>
                     `
                   )
                   .join("")}
               </div>
             </details>`
          : "";

        return `
          <article class="project-card" id="project-${p.id}">
            <div class="project-media-col">
              ${tabsHtml}
              ${mediaBlock}
            </div>
            <div class="project-body">
              <div class="project-meta">
                <span>${p.period}</span>
                <span>·</span>
                <span>${p.repoUrl ? "GitHub" : t().localProject}</span>
              </div>
              <h3 class="project-title">${pick(p.title)}</h3>
              <p class="project-summary">${pick(p.summary)}</p>
              <ul class="bullet-list">
                ${pick(p.highlights).map((item) => `<li>${item}</li>`).join("")}
              </ul>
              <div class="tag-row">
                ${p.stack
                  .map(
                    (s) =>
                      `<button type="button" class="skill-tag-btn" aria-pressed="${state.activeSkill === s}" data-card-skill="${s}">${s}</button>`
                  )
                  .join("")}
              </div>
              <div class="project-actions">
                ${
                  mode !== "code"
                    ? `<button type="button" class="btn btn-secondary btn-sm"
                        data-zoom-src="${imgSrc}" data-zoom-title="${pick(p.title)}">
                        ${icons.zoom} ${t().zoomImage}
                      </button>`
                    : ""
                }
                ${
                  p.interactiveUrl
                    ? `<button type="button" class="btn btn-secondary btn-sm"
                        data-embed-url="${p.interactiveUrl}" data-embed-title="${pick(p.title)}">
                        ${icons.interactive} ${t().openInteractive}
                      </button>`
                    : ""
                }
                ${
                  p.repoUrl
                    ? `<a class="btn btn-ghost btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${t().viewCode} ${icons.external}</a>`
                    : ""
                }
              </div>
              ${deepDiveHtml}
            </div>
          </article>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-mode-pid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projectModes[btn.dataset.modePid] = btn.dataset.mode;
        renderProjects();
      });
    });

    listEl.querySelectorAll("[data-card-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.cardSkill;
        state.activeSkill = state.activeSkill === key ? null : key;
        renderProjects();
        renderSkills();
      });
    });

    listEl.querySelectorAll("[data-zoom-src]").forEach((el) => {
      const open = () => openLightbox(el.dataset.zoomSrc, el.dataset.zoomTitle);
      el.addEventListener("click", open);
      if (el.getAttribute("role") === "button") {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      }
    });

    listEl.querySelectorAll("[data-embed-url]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openEmbedModal({
          url: btn.dataset.embedUrl,
          title: btn.dataset.embedTitle,
          downloadable: false
        });
      });
    });
  }

  function renderAwards() {
    document.getElementById("awardsTitle").textContent = t().awardsTitle;
    document.getElementById("awardsPrivacy").textContent = t().awardsPrivacy;

    const grid = document.getElementById("awardsGrid");
    grid.innerHTML = data.awards
      .map((a) => `
        <button type="button" class="award-card"
          data-zoom-src="${a.image}" data-zoom-title="${pick(a.title)} · ${pick(a.level)}">
          <img class="award-thumb" src="${a.image}" alt="${pick(a.title)}" loading="lazy" />
          <div class="award-info">
            <div class="award-top">
              <span class="award-level">${pick(a.level)}</span>
              <span class="award-date">${a.date}</span>
            </div>
            <div class="award-title">${pick(a.title)}</div>
            <div class="award-issuer">${pick(a.issuer)}</div>
          </div>
        </button>
      `)
      .join("");

    grid.querySelectorAll(".award-card").forEach((card) => {
      card.addEventListener("click", () => {
        openLightbox(card.dataset.zoomSrc, card.dataset.zoomTitle);
      });
    });
  }

  function renderSkills() {
    document.getElementById("skillsTitle").textContent = t().skillsTitle;
    document.getElementById("skillFilterHint").textContent = t().skillFilterHint;
    document.getElementById("eduCard").innerHTML = `
      <span class="edu-period">${t().eduPeriod}</span>
      <h3 class="edu-school">${t().eduSchool}</h3>
      <p class="edu-major">${t().eduMajor}</p>
      <p class="edu-courses">${t().eduCourses}</p>
    `;

    const skillCounts = {};
    data.projects.forEach((p) => {
      (p.stack || []).forEach((s) => {
        skillCounts[s] = (skillCounts[s] || 0) + 1;
      });
    });

    document.getElementById("skillGroups").innerHTML = data.skillGroups
      .map((g) => `
        <div class="skill-group">
          <h3 class="skill-group-title">${pick(g.title)}</h3>
          <div class="tag-row">
            ${g.items
              .map((item) =>
                skillCounts[item]
                  ? `<button type="button" class="skill-tag-btn" aria-pressed="${state.activeSkill === item}" data-skill-key="${item}">${item}<span class="skill-count">${skillCounts[item]}</span></button>`
                  : `<span class="tag">${item}</span>`
              )
              .join("")}
          </div>
        </div>
      `)
      .join("");

    document.querySelectorAll("[data-skill-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.skillKey;
        state.activeSkill = state.activeSkill === key ? null : key;
        renderProjects();
        renderSkills();
        if (state.activeSkill) {
          document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  function renderContact() {
    const p = data.profile;
    document.getElementById("contactTitle").textContent = t().contactTitle;
    document.getElementById("contactBar").innerHTML = `
      <div>
        <div class="contact-email">${p.email}</div>
        <div class="section-meta">${pick(p.location)} · GitHub @${p.githubHandle}</div>
      </div>
      <div class="contact-actions">
        <button type="button" class="btn btn-primary" id="copyEmailBtn">${icons.copy} ${t().copyEmail}</button>
        <button type="button" class="btn btn-secondary" id="openQrBtn">${icons.qr} ${t().qrButton}</button>
        <button type="button" class="btn btn-secondary" data-resume-preview="zh">${icons.file} ${t().downloadZh}</button>
        <button type="button" class="btn btn-secondary" data-resume-preview="en">${icons.file} ${t().downloadEn}</button>
      </div>
    `;

    document.getElementById("copyEmailBtn").addEventListener("click", copyEmail);
    document.getElementById("openQrBtn").addEventListener("click", openQrModal);
    document.getElementById("contactBar").querySelectorAll("[data-resume-preview]").forEach((btn) => {
      btn.addEventListener("click", () => openResumePreview(btn.dataset.resumePreview));
    });
  }

  async function copyEmail() {
    const copyBtn = document.getElementById("copyEmailBtn");
    try {
      await navigator.clipboard.writeText(data.profile.email);
      if (copyBtn) {
        copyBtn.innerHTML = `${icons.copy} ${t().copied}`;
        setTimeout(() => {
          copyBtn.innerHTML = `${icons.copy} ${t().copyEmail}`;
        }, 1800);
      }
    } catch {
      window.location.href = `mailto:${data.profile.email}`;
    }
  }

  // Image Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxClose.textContent = t().close;
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Embedded Modal (Archify Interactive HTML & PDF Resume Preview)
  const embedModal = document.getElementById("embedModal");
  const embedFrame = document.getElementById("embedFrame");
  const embedTitle = document.getElementById("embedTitle");
  const embedNewTab = document.getElementById("embedNewTab");
  const embedDownload = document.getElementById("embedDownload");
  const embedClose = document.getElementById("embedClose");

  function openEmbedModal({ url, title, downloadable }) {
    embedTitle.textContent = title;
    embedFrame.src = url;
    embedNewTab.href = url;
    embedNewTab.textContent = t().openNewTab;
    embedClose.textContent = t().close;
    if (downloadable) {
      embedDownload.href = url;
      embedDownload.textContent = t().downloadFile;
      embedDownload.hidden = false;
    } else {
      embedDownload.hidden = true;
    }
    embedModal.hidden = false;
    embedClose.focus();
  }

  function openResumePreview(langCode) {
    const isZh = langCode === "zh";
    openEmbedModal({
      url: isZh ? data.profile.resumeZh : data.profile.resumeEn,
      title: isZh ? t().previewZhTitle : t().previewEnTitle,
      downloadable: true
    });
  }

  function closeEmbedModal() {
    embedModal.hidden = true;
    embedFrame.src = "about:blank";
  }

  embedClose.addEventListener("click", closeEmbedModal);
  embedModal.addEventListener("click", (e) => {
    if (e.target === embedModal) closeEmbedModal();
  });

  // Mobile QR Code Modal
  const qrModal = document.getElementById("qrModal");
  const qrClose = document.getElementById("qrClose");

  function openQrModal() {
    document.getElementById("qrTitle").textContent = t().qrTitle;
    document.getElementById("qrSub").textContent = t().qrSub;
    qrClose.textContent = t().close;
    qrModal.hidden = false;
    qrClose.focus();
  }

  function closeQrModal() {
    qrModal.hidden = true;
  }

  qrClose.addEventListener("click", closeQrModal);
  qrModal.addEventListener("click", (e) => {
    if (e.target === qrModal) closeQrModal();
  });

  // Command Palette (Ctrl+K)
  const cmdModal = document.getElementById("cmdModal");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");

  function getCommands() {
    const isZh = state.lang === "zh";
    const items = [
      ...data.projects.map((p) => ({
        label: pick(p.title),
        hint: isZh ? "项目" : "Project",
        run: () => {
          state.projectFilter = "all";
          renderProjects();
          document.getElementById(`project-${p.id}`)?.scrollIntoView({ behavior: "smooth" });
        }
      })),
      {
        label: isZh ? "预览中文简历 PDF" : "Preview Chinese Resume PDF",
        hint: "PDF",
        run: () => openResumePreview("zh")
      },
      {
        label: isZh ? "预览英文简历 PDF" : "Preview English CV PDF",
        hint: "PDF",
        run: () => openResumePreview("en")
      },
      {
        label: isZh ? "切换深色 / 浅色主题" : "Toggle Dark / Light Theme",
        hint: "Theme",
        run: () => {
          state.theme = state.theme === "dark" ? "light" : "dark";
          localStorage.setItem("portfolio-theme", state.theme);
          applyTheme();
        }
      },
      {
        label: isZh ? "切换语言 (中文 / English)" : "Switch Language (ZH / EN)",
        hint: "Lang",
        run: () => {
          state.lang = state.lang === "zh" ? "en" : "zh";
          renderAll();
        }
      },
      {
        label: isZh ? `复制邮箱 (${data.profile.email})` : `Copy Email (${data.profile.email})`,
        hint: "Email",
        run: () => copyEmail()
      },
      {
        label: isZh ? "手机扫码浏览（二维码）" : "Show Mobile QR Code",
        hint: "QR",
        run: () => openQrModal()
      },
      {
        label: "GitHub (@wzsccy)",
        hint: "Link",
        run: () => window.open(data.profile.github, "_blank", "noopener,noreferrer")
      }
    ];
    return items;
  }

  let filteredCmds = [];

  function renderCmdList() {
    const q = cmdInput.value.trim().toLowerCase();
    const all = getCommands();
    filteredCmds = q
      ? all.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q))
      : all;

    if (state.cmdIndex >= filteredCmds.length) state.cmdIndex = 0;

    if (!filteredCmds.length) {
      cmdList.innerHTML = `<div class="cmd-empty">${t().cmdEmpty}</div>`;
      return;
    }

    cmdList.innerHTML = filteredCmds
      .map(
        (c, i) => `
          <button type="button" class="cmd-item ${i === state.cmdIndex ? "is-selected" : ""}" role="option" data-cmd-idx="${i}">
            <span>${c.label}</span>
            <span class="cmd-item-hint">${c.hint}</span>
          </button>
        `
      )
      .join("");

    cmdList.querySelectorAll(".cmd-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.cmdIdx);
        closeCmdModal();
        filteredCmds[idx]?.run();
      });
    });
  }

  function openCmdModal() {
    cmdInput.value = "";
    state.cmdIndex = 0;
    cmdModal.hidden = false;
    renderCmdList();
    cmdInput.focus();
  }

  function closeCmdModal() {
    cmdModal.hidden = true;
  }

  document.getElementById("cmdOpenBtn").addEventListener("click", openCmdModal);
  cmdInput.addEventListener("input", () => {
    state.cmdIndex = 0;
    renderCmdList();
  });
  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      state.cmdIndex = (state.cmdIndex + 1) % Math.max(filteredCmds.length, 1);
      renderCmdList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      state.cmdIndex = (state.cmdIndex - 1 + Math.max(filteredCmds.length, 1)) % Math.max(filteredCmds.length, 1);
      renderCmdList();
    } else if (e.key === "Enter" && filteredCmds[state.cmdIndex]) {
      e.preventDefault();
      const action = filteredCmds[state.cmdIndex];
      closeCmdModal();
      action.run();
    }
  });
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmdModal();
  });

  // Global keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal.hidden) openCmdModal();
      else closeCmdModal();
    } else if (e.key === "Escape") {
      if (!cmdModal.hidden) closeCmdModal();
      if (!lightbox.hidden) closeLightbox();
      if (!embedModal.hidden) closeEmbedModal();
      if (!qrModal.hidden) closeQrModal();
    }
  });

  // Scroll Progress + Active Nav Spy + Scroll Reveal
  function initScrollEnhancements() {
    const progressEl = document.getElementById("scrollProgress");
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      progressEl.style.width = `${(ratio * 100).toFixed(1)}%`;
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll("#navLinks a").forEach((a) => {
              a.classList.toggle("is-active", a.dataset.navId === id);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));

    const revealEls = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Interactive Sensor-Topology Canvas (Hero)
  function initHeroCanvas() {
    const canvas = document.getElementById("gridCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999 };
    const step = 44;
    let nodes = [];
    let rafId = null;

    function seedNodes() {
      const count = Math.min(Math.max(Math.floor((width * height) / 26000), 18), 38);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35
      }));
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
      drawFrame();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const styles = getComputedStyle(document.documentElement);
      const lineColor = styles.getPropertyValue("--grid-line").trim();
      const nodeDot = styles.getPropertyValue("--node-dot").trim();
      const nodeLink = styles.getPropertyValue("--node-link").trim();
      const nodeActive = styles.getPropertyValue("--node-active").trim();

      // Subtle architectural grid
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Update & draw topology nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }

        // Links between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 130) {
            ctx.strokeStyle = nodeLink;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Pointer proximity link
        const dp = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (dp < 150) {
          ctx.strokeStyle = nodeActive;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.fillStyle = dp < 150 ? nodeActive : nodeDot;
        ctx.beginPath();
        ctx.arc(n.x, n.y, dp < 150 ? 2.6 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      drawFrame();
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    }

    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      if (reducedMotion) drawFrame();
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      pointer.x = -999;
      pointer.y = -999;
      if (reducedMotion) drawFrame();
    });

    resize();
    if (!reducedMotion) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(loop);
    }
  }

  function renderAll() {
    renderNav();
    renderHero();
    renderRoles();
    renderProjects();
    renderAwards();
    renderSkills();
    renderContact();
  }

  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", state.theme);
    applyTheme();
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    renderAll();
  });

  applyTheme();
  renderAll();
  initScrollEnhancements();
  initHeroCanvas();
})();
