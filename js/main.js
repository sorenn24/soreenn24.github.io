/* ==========================================================================
   Orquestación principal — Portafolio Soren Villagomez
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  const SANDBOXES = window.PORTFOLIO_SANDBOXES;
  let activeProjectId = DATA.projects[0].id;
  let lastFocusedBeforeModal = null;

  /* 1. Tema claro / oscuro persistente (claro editorial por defecto) */
  function initTheme() {
    const html = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    const label = document.getElementById("theme-label");

    const saved = localStorage.getItem("sv-theme");
    const initial = saved === "dark" ? "dark" : "light";
    applyTheme(initial);

    btn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("sv-theme", next);
    });

    function applyTheme(theme) {
      html.setAttribute("data-theme", theme);
      label.textContent = theme === "dark" ? "CLARO" : "OSCURO";
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );
    }
  }

  /* 2. Reloj local de Monterrey */
  function initClock() {
    const clock = document.getElementById("mty-clock");
    const clockMobile = document.getElementById("mty-clock-mobile");

    const update = () => {
      const fmt = new Intl.DateTimeFormat("es-MX", {
        timeZone: DATA.profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });
      const text = `${fmt.format(new Date())} MTY`;
      if (clock) clock.textContent = text;
      if (clockMobile) clockMobile.textContent = text;
    };

    update();
    setInterval(update, 30000);
  }

  /* 3. Menú móvil */
  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      menu.hidden = expanded;
    });

    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  }

  /* 4. Render del workbench de proyectos */
  function renderProjectIndex() {
    const tablist = document.getElementById("project-tablist");
    if (!tablist) return;

    tablist.innerHTML = DATA.projects
      .map(
        (p) => `
        <button
          type="button"
          class="index-tab ${p.id === activeProjectId ? "is-active" : ""}"
          role="tab"
          aria-selected="${p.id === activeProjectId}"
          data-project-id="${p.id}"
        >
          <span class="tab-top">
            <span class="tab-num mono-text">${p.num}</span>
            <span class="tab-year mono-text">${p.year}</span>
          </span>
          <span class="tab-title">${p.title}</span>
          <span class="tab-context">${p.context}</span>
          <span class="tab-tag">● ${p.badge}</span>
        </button>`
      )
      .join("");

    tablist.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextId = btn.getAttribute("data-project-id");
        if (nextId !== activeProjectId) {
          selectProject(nextId);
        }
      });
    });
  }

  function selectProject(projectId, immediate = false) {
    activeProjectId = projectId;
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    document.querySelectorAll(".index-tab").forEach((tab) => {
      const isActive = tab.getAttribute("data-project-id") === projectId;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    const urlEl = document.getElementById("sandbox-url");
    const stackEl = document.getElementById("preview-stack");
    const summaryEl = document.getElementById("preview-summary");
    const viewport = document.getElementById("sandbox-viewport");

    const mount = () => {
      urlEl.textContent = project.sandboxUrl;
      stackEl.textContent = project.stack.slice(0, 6).join(" · ");
      summaryEl.textContent = project.summary;
      SANDBOXES.render(project.id, viewport);
      viewport.classList.remove("is-swapping");
    };

    if (immediate) {
      mount();
    } else {
      viewport.classList.add("is-swapping");
      setTimeout(mount, 130);
    }
  }

  /* 5. Drawer de Caso de Estudio */
  function initCaseStudyDrawer() {
    const modal = document.getElementById("case-modal");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");
    const openBtn = document.getElementById("open-case-btn");
    const body = document.getElementById("drawer-body");
    const kicker = document.getElementById("drawer-kicker");

    const open = () => {
      const project = DATA.projects.find((p) => p.id === activeProjectId);
      if (!project) return;

      lastFocusedBeforeModal = document.activeElement;
      kicker.textContent = `CASO DE ESTUDIO · ${project.num} / ${project.year}`;

      body.innerHTML = `
        <h3 class="drawer-title" id="drawer-title">${project.title}</h3>
        <p class="drawer-subtitle">${project.caseStudy.role} — ${project.caseStudy.status}</p>

        <div class="drawer-privacy">
          <span class="mono-text">POLÍTICA DE VISTA CONTROLADA</span>
          ${project.caseStudy.privacyNote}
        </div>

        <div class="drawer-section">
          <span class="mono-text">EL PROBLEMA</span>
          <p>${project.caseStudy.problem}</p>
        </div>

        <div class="drawer-section">
          <span class="mono-text">LA SOLUCIÓN</span>
          <p>${project.caseStudy.solution}</p>
        </div>

        <div class="drawer-section">
          <span class="mono-text">ASPECTOS TÉCNICOS CLAVE</span>
          <ul class="drawer-list">
            ${project.caseStudy.highlights.map((h) => `<li>${h}</li>`).join("")}
          </ul>
        </div>

        <div class="drawer-section">
          <span class="mono-text">STACK COMPLETO</span>
          <div class="drawer-tags">
            ${project.stack.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>
      `;

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    const close = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus();
      }
    };

    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) close();
    });
  }

  /* 6. Render de Trayectoria, Educación, Idiomas y Capacidades */
  function renderStaticSections() {
    const expLedger = document.getElementById("experience-ledger");
    if (expLedger) {
      expLedger.innerHTML = DATA.experience
        .map(
          (item) => `
          <article class="ledger-row reveal">
            <div class="ledger-period">
              <span class="ledger-dates mono-text">${item.period}</span>
              <span class="ledger-duration mono-text">${item.duration}</span>
            </div>
            <div>
              <h3 class="ledger-role">${item.role}</h3>
              <div class="ledger-org">${item.org}</div>
              <ul class="ledger-desc">
                ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
              </ul>
            </div>
            <div class="ledger-tags">
              ${item.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    const eduList = document.getElementById("education-list");
    if (eduList) {
      eduList.innerHTML = DATA.education
        .map(
          (e) => `
          <div class="edu-item">
            <span class="edu-period mono-text">${e.period}</span>
            <h3 class="edu-title">${e.title}</h3>
            <div class="edu-school">${e.school}</div>
          </div>`
        )
        .join("");
    }

    const langList = document.getElementById("languages-list");
    if (langList) {
      langList.innerHTML = DATA.languages
        .map(
          (l) => `
          <div class="lang-row">
            <strong>${l.name}</strong>
            <span class="lang-level">${l.level}</span>
          </div>`
        )
        .join("");
    }

    const capGrid = document.getElementById("capabilities-grid");
    if (capGrid) {
      capGrid.innerHTML = DATA.capabilities
        .map(
          (c) => `
          <article class="matrix-col reveal">
            <span class="matrix-idx mono-text">${c.index}</span>
            <h3 class="matrix-title">${c.title}</h3>
            <ul class="matrix-items">
              ${c.items.map((i) => `<li>${i}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }
  }

  /* 7. Copiar correo en un clic */
  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const label = document.getElementById("copy-email-label");
    if (!btn || !label) return;

    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
        label.textContent = "Correo copiado ✓";
      } catch {
        const temp = document.createElement("textarea");
        temp.value = DATA.profile.email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
        label.textContent = "Correo copiado ✓";
      }
      setTimeout(() => {
        label.textContent = "Copiar correo";
      }, 2200);
    });
  }

  /* 8. Scroll reveal + estado activo en navegación */
  function initObservers() {
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const revObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => revObs.observe(el));

      const sections = document.querySelectorAll("main section[id]");
      const navLinks = document.querySelectorAll(".site-nav .nav-link");
      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => navObs.observe(s));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* Inicialización */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initTheme();
    initClock();
    initMobileMenu();
    renderProjectIndex();
    selectProject(activeProjectId, true);
    initCaseStudyDrawer();
    renderStaticSections();
    initCopyEmail();
    initObservers();
  });
})();
