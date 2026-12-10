(function () {
  const data = window.PORTFOLIO_DATA;
  const state = {
    lang: "zh",
    theme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
    selectedRole: data.targetRoles[0].id,
    projectFilter: "all"
  };

  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    state.theme = savedTheme;
  }

  const icons = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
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
    const navEl = document.getElementById("navLinks");
    navEl.innerHTML = data.nav[state.lang]
      .map((item) => `<a href="#${item.id}">${item.label}</a>`)
      .join("");
  }

  function renderHero() {
    const p = data.profile;
    document.getElementById("heroLocation").textContent = pick(p.location);
    document.getElementById("heroName").textContent = pick(p.name);
    document.getElementById("heroRole").textContent = pick(p.role);
    document.getElementById("heroTagline").textContent = pick(p.tagline);

    document.getElementById("heroActions").innerHTML = `
      <a href="#projects" class="btn btn-primary">${t().viewProjects} ${icons.arrow}</a>
      <a href="${p.resumeZh}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">${icons.download} ${t().downloadZh}</a>
      <a href="${p.resumeEn}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${t().downloadEn}</a>
    `;

    document.getElementById("heroMetrics").innerHTML = p.metrics
      .map((m) => `
        <div class="metric-card">
          <div class="metric-value">${state.lang === "en" && m.valueEn ? m.valueEn : m.value}</div>
          <div class="metric-label">${pick(m.label)}</div>
        </div>
      `)
      .join("");
  }

  function renderRoles() {
    document.getElementById("rolesTitle").textContent = t().rolesTitle;
    document.getElementById("rolesMeta").textContent = t().rolesMeta;
    document.getElementById("rolesFootnote").textContent = t().rolesNote;

    const listEl = document.getElementById("roleList");
    listEl.innerHTML = data.targetRoles
      .map((r) => `
        <button type="button" class="role-item" role="tab"
          aria-selected="${r.id === state.selectedRole}"
          data-role-id="${r.id}">
          <div class="role-item-top">
            <span class="role-company">${r.company} · #${r.id}</span>
            <span class="role-score">${t().matchScore} ${r.score.toFixed(1)}</span>
          </div>
          <div class="role-item-title">${r.title}</div>
          <div class="role-item-cat">${pick(r.category)}</div>
        </button>
      `)
      .join("");

    listEl.querySelectorAll(".role-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedRole = btn.dataset.roleId;
        renderRoles();
      });
    });

    const role = data.targetRoles.find((r) => r.id === state.selectedRole) || data.targetRoles[0];
    document.getElementById("roleDetail").innerHTML = `
      <div class="role-detail-head">
        <div>
          <h3 class="role-detail-title">${role.title}</h3>
          <div class="role-detail-sub">
            <span class="mono">${role.company}</span>
            <span>·</span>
            <span>${pick(role.category)}</span>
            <span>·</span>
            <span class="mono">${role.directions.join(" / ")}</span>
          </div>
        </div>
        <a class="btn btn-secondary btn-sm" href="${role.url}" target="_blank" rel="noopener noreferrer">
          ${t().openJd} ${icons.external}
        </a>
      </div>

      <div class="role-block">
        <div class="role-block-label">${t().matchedKeywords}</div>
        <div class="tag-row">
          ${role.matchedTerms.map((term) => `<span class="tag tag-accent">${term}</span>`).join("")}
        </div>
      </div>

      <div class="role-block">
        <div class="role-block-label">${t().jdHighlights}</div>
        <ul class="bullet-list">
          ${pick(role.responsibilities).map((line) => `<li>${line}</li>`).join("")}
        </ul>
      </div>

      <div class="role-block">
        <div class="role-block-label">${t().projectMapping}</div>
        <div class="mapping-box">${pick(role.mapping)}</div>
      </div>
    `;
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
          aria-pressed="${f.id === state.projectFilter}"
          data-filter="${f.id}">${f.label}</button>
      `)
      .join("");

    filterEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projectFilter = btn.dataset.filter;
        renderProjects();
      });
    });

    const visible = data.projects.filter(
      (p) => state.projectFilter === "all" || p.kind === state.projectFilter
    );

    const listEl = document.getElementById("projectList");
    listEl.innerHTML = visible
      .map((p) => {
        const imgSrc = state.theme === "dark" ? p.imageDark : p.imageLight;
        const badgeText = p.kind === "gui" ? t().visualGui : t().visualDiagram;
        return `
          <article class="project-card">
            <div class="project-media" tabindex="0" role="button"
              aria-label="${pick(p.title)} - ${t().zoomImage}"
              data-zoom-src="${imgSrc}" data-zoom-title="${pick(p.title)}">
              <span class="media-badge">${badgeText}</span>
              <img src="${imgSrc}" alt="${pick(p.title)}" loading="lazy" />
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
                ${p.stack.map((s) => `<span class="tag">${s}</span>`).join("")}
              </div>
              <div class="project-actions">
                <button type="button" class="btn btn-secondary btn-sm"
                  data-zoom-src="${imgSrc}" data-zoom-title="${pick(p.title)}">
                  ${icons.zoom} ${t().zoomImage}
                </button>
                ${
                  p.interactiveUrl
                    ? `<a class="btn btn-secondary btn-sm" href="${p.interactiveUrl}" target="_blank" rel="noopener noreferrer">${t().openInteractive} ${icons.external}</a>`
                    : ""
                }
                ${
                  p.repoUrl
                    ? `<a class="btn btn-ghost btn-sm" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${t().viewCode} ${icons.external}</a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");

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
    document.getElementById("eduCard").innerHTML = `
      <span class="edu-period">${t().eduPeriod}</span>
      <h3 class="edu-school">${t().eduSchool}</h3>
      <p class="edu-major">${t().eduMajor}</p>
      <p class="edu-courses">${t().eduCourses}</p>
    `;

    document.getElementById("skillGroups").innerHTML = data.skillGroups
      .map((g) => `
        <div class="skill-group">
          <h3 class="skill-group-title">${pick(g.title)}</h3>
          <div class="tag-row">
            ${g.items.map((item) => `<span class="tag">${item}</span>`).join("")}
          </div>
        </div>
      `)
      .join("");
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
        <a class="btn btn-secondary" href="${p.resumeZh}" target="_blank" rel="noopener noreferrer">${icons.download} ${t().downloadZh}</a>
        <a class="btn btn-secondary" href="${p.resumeEn}" target="_blank" rel="noopener noreferrer">${icons.download} ${t().downloadEn}</a>
      </div>
    `;

    const copyBtn = document.getElementById("copyEmailBtn");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(p.email);
        copyBtn.innerHTML = `${icons.copy} ${t().copied}`;
        setTimeout(() => {
          copyBtn.innerHTML = `${icons.copy} ${t().copyEmail}`;
        }, 1800);
      } catch {
        window.location.href = `mailto:${p.email}`;
      }
    });
  }

  // Lightbox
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
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  // Subtle interactive grid canvas inspired by SimonAKing/HomePage
  function initGridCanvas() {
    const canvas = document.getElementById("gridCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999 };
    const step = 40;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const styles = getComputedStyle(document.documentElement);
      const lineColor = styles.getPropertyValue("--grid-line").trim();
      const accentColor = styles.getPropertyValue("--grid-accent").trim();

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

      if (!reducedMotion && pointer.x > 0) {
        const gx = Math.round(pointer.x / step) * step;
        const gy = Math.round(pointer.y / step) * step;
        ctx.fillStyle = accentColor;
        for (let dx = -step; dx <= step; dx += step) {
          for (let dy = -step; dy <= step; dy += step) {
            const dist = Math.hypot(gx + dx - pointer.x, gy + dy - pointer.y);
            if (dist < 72) {
              ctx.beginPath();
              ctx.arc(gx + dx + 0.5, gy + dy + 0.5, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
    }

    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      draw();
    });
    canvas.parentElement.addEventListener("mouseleave", () => {
      pointer.x = -999;
      pointer.y = -999;
      draw();
    });

    const observer = new MutationObserver(draw);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    resize();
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
  initGridCanvas();
})();
