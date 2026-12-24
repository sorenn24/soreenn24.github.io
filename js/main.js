/* ==========================================================================
   Orquestación principal — Soren Villagomez
   Tema dark-first + floating glass navbar + carrusel 3D + modal controlado
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  const SANDBOXES = window.PORTFOLIO_SANDBOXES;
  let activeIndex = 0;
  let activeModalTab = "demo";
  let lastFocused = null;
  let carouselApi = null;

  /* 1. Tema dark-first con toggle persistente */
  function initTheme() {
    const html = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    const saved = localStorage.getItem("sv-theme-v2");
    if (saved === "light") {
      html.classList.remove("dark");
    } else {
      html.classList.add("dark");
    }

    btn.addEventListener("click", () => {
      const isDark = html.classList.toggle("dark");
      localStorage.setItem("sv-theme-v2", isDark ? "dark" : "light");
    });
  }

  /* 2. Header que se transforma en pill flotante al hacer scroll */
  function initHeaderScroll() {
    const header = document.getElementById("header");
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* 3. Menú móvil */
  function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-button");
    const menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;

    const close = () => {
      menu.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    };

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("click", (e) => {
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) {
        close();
      }
    });
  }

  /* 4. Animación de entrada por palabras en Hero (nunca parte palabras en móvil) */
  function initHeroWords() {
    let delay = 0.04;
    document.querySelectorAll("[data-animate-words]").forEach((el) => {
      const words = el.textContent.trim().split(/\s+/);
      el.innerHTML = words
        .map((w) => {
          const d = delay.toFixed(2);
          delay += 0.055;
          return `<span class="word-anim" style="animation-delay:${d}s">${w}</span>`;
        })
        .join(" ");
    });
  }

  /* 5. Skills grid + tecnologías en exploración */
  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (grid) {
      grid.innerHTML = DATA.skills
        .map(
          (s) => `
          <div class="glass-pill skill-pill">
            <span class="skill-icon" aria-hidden="true">${s.svg}</span>
            <span>${s.name}</span>
          </div>`
        )
        .join("");
    }

    const exp = document.getElementById("skills-exploring");
    if (exp && Array.isArray(DATA.exploring) && DATA.exploring.length) {
      exp.innerHTML = DATA.exploring
        .map(
          (e) => `
          <div class="glass-pill exploring-pill">
            <span class="exploring-dot" aria-hidden="true"></span>
            <span class="exploring-label">${e.label}:</span>
            <span class="skill-icon" aria-hidden="true">${e.svg}</span>
            <strong>${e.name}</strong>
          </div>`
        )
        .join("");
    }
  }

  /* 6. Actualizar info de proyecto bajo el carrusel 3D */
  function updateProjectInfo(idx, immediate = false) {
    activeIndex = idx;
    const p = DATA.projects[idx];
    const info = document.getElementById("gl-info");
    const titleEl = document.getElementById("project-title");
    const descEl = document.getElementById("project-desc");
    const tagsEl = document.getElementById("project-tags");
    const counterEl = document.getElementById("carousel-counter");

    const apply = () => {
      titleEl.textContent = p.title;
      descEl.textContent = p.description;
      tagsEl.innerHTML = p.stack
        .slice(0, 6)
        .map((t) => `<span class="glass-pill tech-pill">${t}</span>`)
        .join("");
      counterEl.textContent = `${idx + 1} / ${DATA.projects.length}`;
      info.classList.remove("is-swapping");
    };

    if (immediate) {
      apply();
    } else {
      info.classList.add("is-swapping");
      setTimeout(apply, 140);
    }
  }

  /* 7. Inicializar carrusel 3D */
  function initProjectsCarousel() {
    const stage = document.getElementById("gl-stage");
    updateProjectInfo(0, true);

    if (window.PORTFOLIO_CAROUSEL && stage) {
      carouselApi = window.PORTFOLIO_CAROUSEL.init(stage, DATA.projects, (idx) => {
        if (idx !== activeIndex) updateProjectInfo(idx);
      });
    }

    document.getElementById("carousel-prev").addEventListener("click", () => {
      if (carouselApi) carouselApi.prev();
    });
    document.getElementById("carousel-next").addEventListener("click", () => {
      if (carouselApi) carouselApi.next();
    });
  }

  /* 8. Modal de Vista Controlada (Demo interactiva + Caso de estudio) */
  function initSandboxModal() {
    const modal = document.getElementById("sandbox-modal");
    const backdrop = document.getElementById("modal-backdrop");
    const closeBtn = document.getElementById("modal-close");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const tabs = modal.querySelectorAll("[data-modal-tab]");

    function renderModalContent() {
      const p = DATA.projects[activeIndex];
      titleEl.textContent = p.title;

      tabs.forEach((tab) => {
        const isActive = tab.getAttribute("data-modal-tab") === activeModalTab;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
      });

      if (activeModalTab === "demo") {
        bodyEl.innerHTML = `<div id="modal-sandbox-mount"></div>`;
        const mount = document.getElementById("modal-sandbox-mount");
        SANDBOXES.render(p.id, mount);
      } else {
        bodyEl.innerHTML = `
          <div class="case-privacy">
            <span>POLÍTICA DE VISTA CONTROLADA</span>
            ${p.caseStudy.privacyNote}
          </div>

          <div class="case-grid">
            <div class="case-box">
              <span class="case-label">EL PROBLEMA</span>
              <p>${p.caseStudy.problem}</p>
            </div>
            <div class="case-box">
              <span class="case-label">LA SOLUCIÓN</span>
              <p>${p.caseStudy.solution}</p>
            </div>
          </div>

          <div class="case-box" style="margin-bottom:16px;">
            <span class="case-label">ASPECTOS TÉCNICOS CLAVE</span>
            <ul class="case-list">
              ${p.caseStudy.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
          </div>

          <div class="case-box">
            <span class="case-label">STACK COMPLETO · ${p.year}</span>
            <div class="case-tags">
              ${p.stack.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
            </div>
          </div>
        `;
      }
    }

    function open(tab) {
      activeModalTab = tab || "demo";
      lastFocused = document.activeElement;
      renderModalContent();
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    document.getElementById("open-demo-btn").addEventListener("click", () => open("demo"));
    document.getElementById("open-case-btn").addEventListener("click", () => open("case"));
    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeModalTab = tab.getAttribute("data-modal-tab");
        renderModalContent();
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) close();
    });
  }

  /* 9. Trayectoria, Educación e Idiomas */
  function renderProfileSections() {
    const timeline = document.getElementById("timeline-list");
    if (timeline) {
      timeline.innerHTML = DATA.experience
        .map(
          (item) => `
          <article class="timeline-item ${item.current ? "is-current" : ""}">
            <span class="timeline-dot" aria-hidden="true"></span>
            <div class="timeline-meta">
              <span class="timeline-period">${item.period}</span>
              <span>·</span>
              <span>${item.duration}</span>
            </div>
            <h3 class="timeline-role">${item.role}</h3>
            <div class="timeline-org">${item.org}</div>
            <ul class="timeline-bullets">
              ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
            <div class="timeline-tags">
              ${item.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    const edu = document.getElementById("education-list");
    if (edu) {
      edu.innerHTML = DATA.education
        .map(
          (e) => `
          <div>
            <span class="edu-period">${e.period}</span>
            <h4 class="edu-title">${e.title}</h4>
            <div class="edu-school">${e.school}</div>
          </div>`
        )
        .join("");
    }

    const langs = document.getElementById("languages-pills");
    if (langs) {
      langs.innerHTML = DATA.languages
        .map((l) => `<span class="glass-pill lang-pill"><strong>${l.name}</strong> · ${l.level}</span>`)
        .join("");
    }
  }

  /* 10. Copiar correo (Hero + Contacto) */
  function initCopyEmail() {
    const bind = (btnId, labelId, original) => {
      const btn = document.getElementById(btnId);
      const label = document.getElementById(labelId);
      if (!btn || !label) return;
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(DATA.profile.email);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = DATA.profile.email;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        label.textContent = "Correo copiado ✓";
        setTimeout(() => {
          label.textContent = original;
        }, 2000);
      });
    };

    bind("hero-copy-email", "hero-email-label", DATA.profile.email);
    bind("contact-copy-email", "contact-email-label", DATA.profile.email);
  }

  /* 11. Scroll reveal & link activo */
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
        { threshold: 0.1 }
      );
      reveals.forEach((el) => revObs.observe(el));

      const sections = Array.from(document.querySelectorAll("main section[id]"));
      const navLinks = Array.from(document.querySelectorAll(".header-nav .nav-link"));
      const updateActiveNav = () => {
        const marker = window.scrollY + window.innerHeight * 0.35;
        let currentId = sections[0] ? sections[0].id : "";
        for (const sec of sections) {
          if (sec.offsetTop <= marker) currentId = sec.id;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && sections.length) {
          currentId = sections[sections.length - 1].id;
        }
        navLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
        });
      };
      updateActiveNav();
      window.addEventListener("scroll", updateActiveNav, { passive: true });
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const y = document.getElementById("current-year");
    if (y) y.textContent = String(new Date().getFullYear());

    initTheme();
    initHeaderScroll();
    initMobileMenu();
    initHeroWords();
    renderSkills();
    initProjectsCarousel();
    initSandboxModal();
    renderProfileSections();
    initCopyEmail();
    initObservers();
  });
})();
