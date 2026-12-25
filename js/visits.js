/* ==========================================================================
   Registro privado de visitas — Soren Villagomez
   Totalmente invisible para visitantes. Guarda visitas y clics clave en
   Cloudflare Worker + D1. El panel privado se abre con:
     - URL hash: #visitas
     - Doble clic en el año del footer (2026)
     - Atajo de teclado: Alt + Shift + V
   El PIN se valida únicamente en el servidor (secreto ADMIN_PIN en Cloudflare).
   ========================================================================== */

(function () {
  const ENDPOINT = "https://portfolio-visits.srnvillagomez.workers.dev";
  const SESSION_VISIT_KEY = "sv-visit-logged";
  const SESSION_PIN_KEY = "sv-admin-pin";
  const IGNORE_KEY = "sv-ignore-analytics";

  const EVENT_META = {
    visit: { label: "Visita", cls: "is-visit" },
    cv_pdf: { label: "CV PDF", cls: "is-cv" },
    pos_demo: { label: "Demo POS", cls: "is-pos" },
    linkedin: { label: "LinkedIn", cls: "is-social" },
    github: { label: "GitHub", cls: "is-social" },
    copy_email: { label: "Copió correo", cls: "is-email" },
    mailto: { label: "Correo", cls: "is-email" },
  };

  function isIgnoredBrowser() {
    try {
      return localStorage.getItem(IGNORE_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setIgnoredBrowser(val) {
    try {
      if (val) localStorage.setItem(IGNORE_KEY, "1");
      else localStorage.removeItem(IGNORE_KEY);
    } catch {
      /* ignore storage errors */
    }
  }

  function getSavedPin() {
    try {
      return sessionStorage.getItem(SESSION_PIN_KEY) || "";
    } catch {
      return "";
    }
  }

  function setSavedPin(pin) {
    try {
      if (pin) sessionStorage.setItem(SESSION_PIN_KEY, pin);
      else sessionStorage.removeItem(SESSION_PIN_KEY);
    } catch {
      /* ignore storage errors */
    }
  }

  function escHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    if (!iso) return "—";
    try {
      return new Intl.DateTimeFormat("es-MX", {
        timeZone: "America/Monterrey",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date(iso));
    } catch {
      return iso.slice(0, 16).replace("T", " ");
    }
  }

  function track(eventType) {
    if (isIgnoredBrowser() || window.location.hash === "#visitas") return;
    try {
      fetch(`${ENDPOINT}/api/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: eventType,
          referrer: document.referrer || "",
          path: window.location.pathname || "/",
        }),
        keepalive: true,
        mode: "cors",
      }).catch(() => {});
    } catch {
      /* silent */
    }
  }

  function initTracking() {
    if (!isIgnoredBrowser() && window.location.hash !== "#visitas") {
      let alreadyLogged = false;
      try {
        alreadyLogged = sessionStorage.getItem(SESSION_VISIT_KEY) === "1";
      } catch {
        alreadyLogged = false;
      }
      if (!alreadyLogged) {
        try {
          sessionStorage.setItem(SESSION_VISIT_KEY, "1");
        } catch {
          /* ignore */
        }
        track("visit");
      }
    }

    document.addEventListener(
      "click",
      (e) => {
        const el = e.target && e.target.closest ? e.target.closest("a, button") : null;
        if (!el) return;

        if (el.id === "hero-copy-email" || el.id === "contact-copy-email") {
          track("copy_email");
          return;
        }
        if (el.tagName === "A") {
          const href = el.getAttribute("href") || "";
          if (href.includes("CV-Soren-Villagomez.pdf")) track("cv_pdf");
          else if (href.includes("demos/pos")) track("pos_demo");
          else if (href.includes("linkedin.com")) track("linkedin");
          else if (href.includes("github.com")) track("github");
          else if (href.startsWith("mailto:")) track("mailto");
        }
      },
      { capture: true, passive: true }
    );
  }

  function initPrivateModal() {
    const modal = document.getElementById("visits-modal");
    if (!modal) return;

    let lastFocused = null;
    let isLoading = false;

    function buildShell() {
      modal.innerHTML = `
        <div class="modal-backdrop" id="visits-backdrop"></div>
        <div class="modal-card visits-modal-card" role="document">
          <div class="modal-head">
            <div class="modal-head-left">
              <span class="controlled-badge">
                <span class="badge-dot" aria-hidden="true"></span>
                PANEL PRIVADO · CLOUDFLARE D1
              </span>
              <h3 id="visits-modal-title" class="modal-title">Registro de visitas</h3>
            </div>
            <div class="modal-head-right">
              <button type="button" id="visits-close" class="icon-btn modal-close-btn" aria-label="Cerrar panel privado">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12"></path>
                </svg>
              </button>
            </div>
          </div>
          <div id="visits-body" class="modal-body visits-body"></div>
        </div>
      `;

      modal.querySelector("#visits-close").addEventListener("click", close);
      modal.querySelector("#visits-backdrop").addEventListener("click", close);
    }

    function renderLock(errorMsg = "") {
      const body = modal.querySelector("#visits-body");
      if (!body) return;
      body.innerHTML = `
        <form id="visits-pin-form" class="visits-pin-form" autocomplete="off">
          <p class="visits-pin-desc">Ingresa tu PIN privado para consultar el resumen de visitas y acciones registradas en tu portafolio.</p>
          <div class="visits-pin-row">
            <input
              type="password"
              id="visits-pin-input"
              class="visits-pin-input"
              inputmode="numeric"
              maxlength="12"
              placeholder="PIN privado"
              aria-label="PIN privado"
              required
            >
            <button type="submit" class="btn-solid-pill visits-submit-btn" id="visits-pin-submit">Desbloquear</button>
          </div>
          <p id="visits-pin-error" class="visits-pin-error" ${errorMsg ? "" : "hidden"}>${escHtml(errorMsg)}</p>
        </form>
      `;

      const form = body.querySelector("#visits-pin-form");
      const input = body.querySelector("#visits-pin-input");
      setTimeout(() => input && input.focus(), 40);

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (isLoading) return;
        const pin = (input.value || "").trim();
        if (!pin) return;
        await loadStats(pin, true);
      });
    }

    function renderRankList(items, emptyText) {
      if (!items || !items.length) {
        return `<p class="visits-empty">${escHtml(emptyText)}</p>`;
      }
      return `<ul class="visits-rank-list">${items
        .map(
          (item) => `
          <li>
            <span>${escHtml(item.name)}</span>
            <strong class="tabular-nums">${Number(item.count || 0)}</strong>
          </li>`
        )
        .join("")}</ul>`;
    }

    function renderDashboard(data) {
      const body = modal.querySelector("#visits-body");
      if (!body) return;

      const s = data.summary || {};
      const recent = data.recent || [];
      const ignored = isIgnoredBrowser();

      body.innerHTML = `
        <div class="visits-kpi-grid">
          <div class="visits-kpi">
            <span class="visits-kpi-label">Visitas totales</span>
            <strong class="visits-kpi-val tabular-nums">${Number(s.totalVisits || 0)}</strong>
            <span class="visits-kpi-sub tabular-nums">${Number(s.uniqueVisitors || 0)} únicos</span>
          </div>
          <div class="visits-kpi">
            <span class="visits-kpi-label">Últimos 7 días</span>
            <strong class="visits-kpi-val tabular-nums">${Number(s.visits7d || 0)}</strong>
            <span class="visits-kpi-sub tabular-nums">${Number(s.visitsToday || 0)} hoy</span>
          </div>
          <div class="visits-kpi">
            <span class="visits-kpi-label">CV (PDF)</span>
            <strong class="visits-kpi-val tabular-nums">${Number(s.cvClicks || 0)}</strong>
            <span class="visits-kpi-sub">clics al archivo</span>
          </div>
          <div class="visits-kpi">
            <span class="visits-kpi-label">Demo POS</span>
            <strong class="visits-kpi-val tabular-nums">${Number(s.posClicks || 0)}</strong>
            <span class="visits-kpi-sub">aperturas</span>
          </div>
        </div>

        <div class="visits-chips">
          <span class="visits-chip">LinkedIn <strong class="tabular-nums">${Number(s.linkedinClicks || 0)}</strong></span>
          <span class="visits-chip">GitHub <strong class="tabular-nums">${Number(s.githubClicks || 0)}</strong></span>
          <span class="visits-chip">Correo <strong class="tabular-nums">${Number(s.emailClicks || 0)}</strong></span>
        </div>

        <div class="visits-rank-grid">
          <div class="case-box visits-box">
            <span class="case-label">TOP PAÍSES</span>
            ${renderRankList(data.topCountries, "Aún sin registros de visitas.")}
          </div>
          <div class="case-box visits-box">
            <span class="case-label">TOP ORÍGENES</span>
            ${renderRankList(data.topReferrers, "Aún sin registros de visitas.")}
          </div>
        </div>

        <div class="case-box visits-box">
          <div class="visits-recent-head">
            <span class="case-label" style="margin:0;">ACTIVIDAD RECIENTE (${recent.length})</span>
          </div>
          ${
            recent.length
              ? `
            <div class="visits-table-wrap">
              <table class="visits-table">
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Evento</th>
                    <th>Ubicación</th>
                    <th>Equipo</th>
                    <th>Origen</th>
                  </tr>
                </thead>
                <tbody>
                  ${recent
                    .map((row) => {
                      const meta = EVENT_META[row.event_type] || { label: row.event_type, cls: "is-visit" };
                      const loc = [row.city, row.country].filter(Boolean).join(", ") || "—";
                      const dev = [row.device, row.browser].filter(Boolean).join(" · ") || "—";
                      return `
                      <tr>
                        <td class="visits-td-date tabular-nums">${escHtml(formatDate(row.created_at))}</td>
                        <td><span class="visits-badge ${meta.cls}">${escHtml(meta.label)}</span></td>
                        <td>${escHtml(loc)}</td>
                        <td>${escHtml(dev)}</td>
                        <td>${escHtml(row.referrer || "Directo")}</td>
                      </tr>`;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>`
              : `<p class="visits-empty">Todavía no hay actividad registrada.</p>`
          }
        </div>

        <div class="visits-toolbar">
          <label class="visits-ignore-label">
            <input type="checkbox" id="visits-ignore-toggle" ${ignored ? "checked" : ""}>
            <span>No contar mis visitas en este navegador</span>
          </label>
          <div class="visits-toolbar-actions">
            <button type="button" id="visits-refresh" class="glass-pill btn-case-pill">Actualizar</button>
            <button type="button" id="visits-logout" class="glass-pill btn-case-pill">Cerrar sesión</button>
          </div>
        </div>
      `;

      body.querySelector("#visits-ignore-toggle").addEventListener("change", (e) => {
        setIgnoredBrowser(Boolean(e.target.checked));
      });
      body.querySelector("#visits-refresh").addEventListener("click", () => {
        const pin = getSavedPin();
        if (pin) loadStats(pin, false);
        else renderLock();
      });
      body.querySelector("#visits-logout").addEventListener("click", () => {
        setSavedPin("");
        renderLock();
      });
    }

    async function loadStats(pin, fromForm) {
      isLoading = true;
      const submitBtn = modal.querySelector("#visits-pin-submit");
      const refreshBtn = modal.querySelector("#visits-refresh");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Verificando...";
      }
      if (refreshBtn) {
        refreshBtn.disabled = true;
        refreshBtn.textContent = "Cargando...";
      }

      try {
        const res = await fetch(`${ENDPOINT}/api/stats`, {
          method: "POST",
          headers: { "X-Admin-Pin": pin },
          mode: "cors",
        });

        if (res.status === 401) {
          setSavedPin("");
          renderLock("PIN incorrecto");
          return;
        }
        if (!res.ok) {
          renderLock("No se pudo cargar el registro. Intenta de nuevo.");
          return;
        }

        const data = await res.json();
        setSavedPin(pin);
        renderDashboard(data);
      } catch {
        if (fromForm) renderLock("Error de conexión con Cloudflare.");
        else renderLock("No se pudo conectar para actualizar los datos.");
      } finally {
        isLoading = false;
      }
    }

    function open() {
      if (!modal.hidden) return;
      lastFocused = document.activeElement;
      buildShell();
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      const savedPin = getSavedPin();
      if (savedPin) loadStats(savedPin, false);
      else renderLock();
    }

    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
      if (window.location.hash === "#visitas" && history.replaceState) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    }

    // Atajos secretos
    if (window.location.hash === "#visitas") {
      open();
    }
    window.addEventListener("hashchange", () => {
      if (window.location.hash === "#visitas") open();
    });

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.addEventListener("dblclick", open);
    }

    document.addEventListener("keydown", (e) => {
      if (!modal.hidden && e.key === "Escape") {
        close();
        return;
      }
      if (e.altKey && e.shiftKey && (e.key === "V" || e.key === "v")) {
        e.preventDefault();
        if (modal.hidden) open();
        else close();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTracking();
    initPrivateModal();
  });
})();
