/* ==========================================================================
   Orquestación principal — Soren Villagomez
   Capturas reales + Carrusel 3D WebGL + Galería modal + Demo real POS
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  let activeIndex = 0;
  let activeGalleryIdx = 0;
  let lastFocused = null;
  let carouselApi = null;

  /* 1. Tema oscuro grafito-esmeralda por defecto */
  function initTheme() {
    const html = document.documentElement;
    const btn = document.getElementById("theme-toggle");
    const saved = localStorage.getItem("sv-theme-v2");
    if (saved === "light") html.classList.remove("dark");
    else html.classList.add("dark");

    btn.addEventListener("click", () => {
      const isDark = html.classList.toggle("dark");
      localStorage.setItem("sv-theme-v2", isDark ? "dark" : "light");
    });
  }

  /* 2. Header que se transforma en pill flotante */
  function initHeaderScroll() {
    const header = document.getElementById("header");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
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
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close();
    });
  }

  /* 4. Entrada por palabras en Hero */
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

  /* 6. Actualizar info y botones del proyecto activo bajo el carrusel 3D */
  function updateProjectInfo(idx, immediate = false) {
    activeIndex = idx;
    const p = DATA.projects[idx];
    const info = document.getElementById("gl-info");
    const titleEl = document.getElementById("project-title");
    const descEl = document.getElementById("project-desc");
    const tagsEl = document.getElementById("project-tags");
    const ctasEl = document.getElementById("project-ctas");
    const hintEl = document.getElementById("project-demo-hint");
    const counterEl = document.getElementById("carousel-counter");

    const apply = () => {
      titleEl.textContent = p.title;
      descEl.textContent = p.description;
      tagsEl.innerHTML = p.stack
        .slice(0, 6)
        .map((t) => `<span class="glass-pill tech-pill">${t}</span>`)
        .join("");

      if (p.liveDemoUrl) {
        ctasEl.innerHTML = `
          <a href="${p.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn-solid-pill">
            <span>Probar app real (Demo)</span>
            <span aria-hidden="true">&nearr;</span>
          </a>
          <button type="button" id="open-gallery-btn" class="glass-pill btn-case-pill">
            <span>Ver capturas y detalles (${p.gallery.length})</span>
          </button>`;
        hintEl.textContent = p.demoHint || "";
        hintEl.hidden = !p.demoHint;
      } else {
        ctasEl.innerHTML = `
          <button type="button" id="open-gallery-btn" class="btn-solid-pill">
            <span>Ver capturas y arquitectura (${p.gallery.length})</span>
            <span aria-hidden="true">&nearr;</span>
          </button>`;
        hintEl.hidden = true;
      }

      const galleryBtn = document.getElementById("open-gallery-btn");
      if (galleryBtn) {
        galleryBtn.addEventListener("click", () => openProjectModal(0));
      }

      counterEl.textContent = `${idx + 1} / ${DATA.projects.length}`;
      info.classList.remove("is-swapping");
    };

    if (immediate) apply();
    else {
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

  /* 8. Modal de Galería Real y Arquitectura */
  let openProjectModal = () => {};

  function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const backdrop = document.getElementById("modal-backdrop");
    const closeBtn = document.getElementById("modal-close");
    const titleEl = document.getElementById("modal-title");
    const badgeEl = document.getElementById("modal-badge");
    const bodyEl = document.getElementById("modal-body");

    function renderModal() {
      const p = DATA.projects[activeIndex];
      const slide = p.gallery[activeGalleryIdx] || p.gallery[0];
      titleEl.textContent = p.title;
      badgeEl.innerHTML = `<span class="badge-dot" aria-hidden="true"></span> ${p.badge.toUpperCase()} · ${p.year}`;

      bodyEl.innerHTML = `
        <div class="gallery-viewer">
          <div class="gallery-main-frame">
            <img src="${slide.src}" alt="${slide.title} — ${p.title}" class="gallery-main-img">
          </div>
          <div class="gallery-caption-bar">
            <div>
              <strong class="gallery-slide-title">${slide.title}</strong>
              <p class="gallery-slide-caption">${slide.caption}</p>
            </div>
            <span class="gallery-count tabular-nums">${activeGalleryIdx + 1} / ${p.gallery.length}</span>
          </div>

          <div class="gallery-thumbs" role="tablist" aria-label="Capturas del proyecto">
            ${p.gallery
              .map(
                (g, i) => `
              <button
                type="button"
                class="gallery-thumb ${i === activeGalleryIdx ? "is-active" : ""}"
                data-gallery-idx="${i}"
                role="tab"
                aria-selected="${i === activeGalleryIdx}"
                aria-label="Ver captura: ${g.title}"
              >
                <img src="${g.src}" alt="${g.title}">
                <span>${g.title}</span>
              </button>`
              )
              .join("")}
          </div>
        </div>

        ${
          p.liveDemoUrl
            ? `
          <div class="modal-demo-bar">
            <div>
              <span class="mono-text" style="color:var(--accent);">DEMO REAL DISPONIBLE</span>
              <div class="modal-demo-hint">${p.demoHint || "Prueba la aplicación real en tu navegador."}</div>
            </div>
            <a href="${p.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn-solid-pill">
              <span>Abrir app real (Demo)</span>
              <span aria-hidden="true">&nearr;</span>
            </a>
          </div>`
            : ""
        }

        <div class="case-privacy">
          <span>PRIVACIDAD Y DATOS</span>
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
          <span class="case-label">MÓDULOS Y DECISIONES TÉCNICAS</span>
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

      bodyEl.querySelectorAll("[data-gallery-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeGalleryIdx = Number(btn.getAttribute("data-gallery-idx"));
          renderModal();
        });
      });
    }

    openProjectModal = (slideIdx = 0) => {
      activeGalleryIdx = slideIdx;
      lastFocused = document.activeElement;
      renderModal();
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };

    const close = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    };

    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") {
        const len = DATA.projects[activeIndex].gallery.length;
        activeGalleryIdx = (activeGalleryIdx + 1) % len;
        renderModal();
      }
      if (e.key === "ArrowLeft") {
        const len = DATA.projects[activeIndex].gallery.length;
        activeGalleryIdx = (activeGalleryIdx - 1 + len) % len;
        renderModal();
      }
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

  /* 10. Copiar correo */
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
        setTimeout(() => { label.textContent = original; }, 2000);
      });
    };
    bind("hero-copy-email", "hero-email-label", DATA.profile.email);
    bind("contact-copy-email", "contact-email-label", DATA.profile.email);
  }

  /* 11. Scroll reveal + single-active scroll-spy */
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
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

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
  }

  /* 12. Navegación suave por anclas sin ensuciar el hash de la URL */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      if (link.classList.contains("skip-link")) return;
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href") || "";
        if (href.length <= 1 || href === "#visitas") return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        e.preventDefault();
        if (href === "#inicio") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const y = document.getElementById("current-year");
    if (y) y.textContent = String(new Date().getFullYear());

    initTheme();
    initHeaderScroll();
    initMobileMenu();
    initHeroWords();
    renderSkills();
    initProjectModal();
    initProjectsCarousel();
    renderProfileSections();
    initCopyEmail();
    initObservers();
    initSmoothAnchors();

    if (window.location.hash !== "#visitas") {
      try {
        window.scrollTo({ top: 0, behavior: "instant" });
      } catch {
        window.scrollTo(0, 0);
      }
    }
  });
})();
