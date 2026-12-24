/* ==========================================================================
   Sandboxes interactivos de vista controlada (datos 100% ficticios)
   1. POS e Inventario (Comercio minorista)
   2. OpsControl (Dashboard de ventas por hora)
   3. Limpieza e Inspección por Turno (Vista Empleado / Vista Líder)
   ========================================================================== */

(function () {
  const money = (value) =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: value % 1 === 0 ? 0 : 2
    }).format(value);

  const nowShort = () =>
    new Intl.DateTimeFormat("es-MX", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date());

  const state = {
    pos: {
      query: "",
      online: true,
      barcodeIdx: 0,
      cart: { p1: 1 },
      toast: null
    },
    opscontrol: {
      branch: "centro",
      shift: "matutino",
      selectedHourIdx: 4,
      auditFilter: "all"
    },
    limpieza: {
      role: "empleado",
      evidenceStatus: "pending",
      tasks: null
    }
  };

  function getLimpiezaTasks() {
    if (!state.limpieza.tasks) {
      state.limpieza.tasks = window.PORTFOLIO_DATA.sandboxData.limpieza.tasks.map((t) => ({ ...t }));
    }
    return state.limpieza.tasks;
  }

  /* ------------------------------------------------------------------------
     01 / POS e Inventario
     ------------------------------------------------------------------------ */
  function renderPosSandbox(root) {
    const data = window.PORTFOLIO_DATA.sandboxData.pos;
    const st = state.pos;
    const q = st.query.trim().toLowerCase();

    const filtered = data.products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );

    const cartEntries = Object.entries(st.cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = data.products.find((p) => p.id === id);
        return product ? { product, qty } : null;
      })
      .filter(Boolean);

    const total = cartEntries.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    const totalItems = cartEntries.reduce((sum, item) => sum + item.qty, 0);

    root.innerHTML = `
      <div class="sb-header">
        <div class="sb-title-group">
          <span class="sb-app-title">${data.storeName}</span>
          <span class="sb-app-sub">Caja 01 · Catálogo ficticio</span>
        </div>
        <button
          type="button"
          class="sb-pill-btn ${st.online ? "is-online" : "is-offline"}"
          data-pos-action="toggle-sync"
          title="Alternar simulación offline-first"
        >
          <span>${st.online ? "Offline-first · Sync OK" : "Sin red · Cola local activa"}</span>
        </button>
      </div>

      <div class="sb-toolbar">
        <input
          type="search"
          class="sb-input"
          id="pos-search-input"
          placeholder="Buscar producto o SKU demo..."
          value="${st.query.replace(/"/g, "&quot;")}"
          aria-label="Buscar producto ficticio"
        >
        <button type="button" class="sb-btn" data-pos-action="scan">
          <span>Escanear código</span>
        </button>
      </div>

      <div class="pos-layout">
        <div class="pos-grid" aria-label="Catálogo de productos ficticios">
          ${
            filtered.length
              ? filtered
                  .map(
                    (p) => `
                <button type="button" class="pos-item" data-pos-add="${p.id}">
                  <div class="pos-item-top">
                    <span class="pos-sku">SKU ${p.sku}</span>
                    <span class="stock-badge ${p.low ? "is-low" : ""}">
                      ${p.low ? `Bajo: ${p.stock}` : `Stock: ${p.stock}`}
                    </span>
                  </div>
                  <div class="pos-name">${p.name}</div>
                  <div class="pos-price-row">
                    <span class="pos-price">${money(p.price)}</span>
                    <span class="pos-add-hint">+ Agregar</span>
                  </div>
                </button>`
                  )
                  .join("")
              : `<div class="pos-empty">Sin coincidencias para «${st.query}».</div>`
          }
        </div>

        <aside class="pos-cart" aria-label="Ticket en curso">
          <div class="pos-cart-head">
            <span>TICKET DEMO (${totalItems})</span>
            ${
              cartEntries.length
                ? `<button type="button" class="qty-btn" data-pos-action="clear" title="Vaciar ticket" aria-label="Vaciar ticket">×</button>`
                : ""
            }
          </div>

          <div class="pos-cart-items">
            ${
              cartEntries.length
                ? cartEntries
                    .map(
                      ({ product, qty }) => `
                  <div class="cart-row">
                    <div>
                      <div class="cart-name">${product.name}</div>
                      <div class="cart-unit">${money(product.price)} c/u · ${money(product.price * qty)}</div>
                    </div>
                    <div class="cart-controls">
                      <button type="button" class="qty-btn" data-pos-dec="${product.id}" aria-label="Quitar una unidad de ${product.name}">−</button>
                      <span class="qty-val">${qty}</span>
                      <button type="button" class="qty-btn" data-pos-add="${product.id}" aria-label="Agregar una unidad de ${product.name}">+</button>
                    </div>
                  </div>`
                    )
                    .join("")
                : `<div class="pos-empty">Haz clic en un producto o usa «Escanear código» para probar el flujo.</div>`
            }
          </div>

          <div class="pos-cart-foot">
            <div class="pos-total-row">
              <span class="mono-text">TOTAL</span>
              <span class="pos-total-val" id="pos-total-val">${money(total)}</span>
            </div>
            <button
              type="button"
              class="sb-btn sb-btn-accent"
              style="width:100%; justify-content:center;"
              data-pos-action="checkout"
              ${cartEntries.length ? "" : "disabled"}
            >
              <span>Simular cobro</span>
            </button>
          </div>
        </aside>
      </div>

      ${
        st.toast
          ? `<div class="sb-toast ${st.toast.warn ? "is-warn" : ""}" role="status">
              <span>${st.toast.text}</span>
              <span class="mono-text">${st.toast.meta}</span>
            </div>`
          : ""
      }
    `;

    const input = root.querySelector("#pos-search-input");
    if (input) {
      input.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        st.query = e.target.value;
        renderPosSandbox(root);
        const refreshed = root.querySelector("#pos-search-input");
        if (refreshed) {
          refreshed.focus();
          refreshed.setSelectionRange(pos, pos);
        }
      });
    }

    root.querySelectorAll("[data-pos-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-pos-add");
        st.cart[id] = (st.cart[id] || 0) + 1;
        const prod = data.products.find((p) => p.id === id);
        st.toast = {
          text: `Agregado: ${prod.name}`,
          meta: st.online ? "SYNC LISTO" : "GUARDADO LOCAL",
          warn: !st.online
        };
        renderPosSandbox(root);
      });
    });

    root.querySelectorAll("[data-pos-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-pos-dec");
        st.cart[id] = Math.max(0, (st.cart[id] || 0) - 1);
        if (st.cart[id] === 0) delete st.cart[id];
        st.toast = null;
        renderPosSandbox(root);
      });
    });

    const scanBtn = root.querySelector('[data-pos-action="scan"]');
    if (scanBtn) {
      scanBtn.addEventListener("click", () => {
        const id = data.barcodePool[st.barcodeIdx % data.barcodePool.length];
        st.barcodeIdx += 1;
        st.cart[id] = (st.cart[id] || 0) + 1;
        const prod = data.products.find((p) => p.id === id);
        st.toast = {
          text: `Escaneo simulado SKU ${prod.sku} · ${prod.name}`,
          meta: nowShort(),
          warn: false
        };
        renderPosSandbox(root);
      });
    }

    const syncBtn = root.querySelector('[data-pos-action="toggle-sync"]');
    if (syncBtn) {
      syncBtn.addEventListener("click", () => {
        st.online = !st.online;
        st.toast = {
          text: st.online
            ? "Conexión restaurada: cola local sincronizada (simulación)."
            : "Modo offline activo: las ventas se guardan en IndexedDB.",
          meta: nowShort(),
          warn: !st.online
        };
        renderPosSandbox(root);
      });
    }

    const clearBtn = root.querySelector('[data-pos-action="clear"]');
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        st.cart = {};
        st.toast = null;
        renderPosSandbox(root);
      });
    }

    const checkoutBtn = root.querySelector('[data-pos-action="checkout"]');
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        const folio = `DM-${Math.floor(1000 + Math.random() * 8999)}`;
        const paid = money(total);
        st.cart = {};
        st.toast = {
          text: `Cobro simulado registrado (${folio}) por ${paid} — ${
            st.online ? "sincronizado con nube demo" : "en cola offline local"
          }.`,
          meta: nowShort(),
          warn: !st.online
        };
        renderPosSandbox(root);
      });
    }
  }

  /* ------------------------------------------------------------------------
     02 / OpsControl — Ventas por hora
     ------------------------------------------------------------------------ */
  function renderOpsSandbox(root) {
    const db = window.PORTFOLIO_DATA.sandboxData.opscontrol.branches;
    const st = state.opscontrol;
    const branch = db[st.branch];
    const shift = branch.shifts[st.shift];
    const hours = shift.hours;

    const totalSales = hours.reduce((acc, h) => acc + h.sales, 0);
    const totalTickets = hours.reduce((acc, h) => acc + h.tickets, 0);
    const avgTicket = totalSales / totalTickets;
    const maxHour = hours.reduce((best, h) => (h.sales > best.sales ? h : best), hours[0]);
    const maxSalesVal = maxHour.sales;
    const activeHour = hours[st.selectedHourIdx] || hours[0];

    const filteredAudits = shift.audits.filter((a) =>
      st.auditFilter === "all" ? true : a.status === st.auditFilter
    );

    root.innerHTML = `
      <div class="sb-header">
        <div class="sb-title-group">
          <span class="sb-app-title">OpsControl · Tablero de Ventas por Hora</span>
          <span class="sb-app-sub">${branch.label} · Turno ${shift.label} (cifras simuladas)</span>
        </div>

        <div class="ops-controls">
          <div class="segmented" role="group" aria-label="Seleccionar sucursal demo">
            <button type="button" class="seg-btn ${st.branch === "centro" ? "is-active" : ""}" data-ops-branch="centro">Centro</button>
            <button type="button" class="seg-btn ${st.branch === "poniente" ? "is-active" : ""}" data-ops-branch="poniente">Poniente</button>
          </div>
          <div class="segmented" role="group" aria-label="Seleccionar turno demo">
            <button type="button" class="seg-btn ${st.shift === "matutino" ? "is-active" : ""}" data-ops-shift="matutino">Matutino</button>
            <button type="button" class="seg-btn ${st.shift === "vespertino" ? "is-active" : ""}" data-ops-shift="vespertino">Vespertino</button>
          </div>
        </div>
      </div>

      <div class="kpi-strip">
        <div class="kpi-box">
          <div class="kpi-label">Venta acumulada</div>
          <div class="kpi-value" id="ops-kpi-sales">${money(totalSales)}</div>
          <div class="kpi-sub">8 horas simuladas</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Tickets</div>
          <div class="kpi-value" id="ops-kpi-tickets">${totalTickets}</div>
          <div class="kpi-sub">Registrados en turno</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Ticket promedio</div>
          <div class="kpi-value">${money(Math.round(avgTicket))}</div>
          <div class="kpi-sub">Por operación demo</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Hora pico</div>
          <div class="kpi-value">${maxHour.hour}</div>
          <div class="kpi-sub">${money(maxHour.sales)}</div>
        </div>
      </div>

      <div class="ops-grid">
        <div class="chart-card">
          <div class="card-head">
            <span class="mono-text">DISTRIBUCIÓN HORARIA (CLIC EN BARRA)</span>
            <span class="mono-text" style="color:var(--accent);">${activeHour.hour} HS</span>
          </div>

          <div class="bar-chart" role="group" aria-label="Gráfica de ventas por hora simuladas">
            ${hours
              .map((h, idx) => {
                const pct = Math.max(14, Math.round((h.sales / maxSalesVal) * 100));
                return `
                  <button
                    type="button"
                    class="bar-col ${idx === st.selectedHourIdx ? "is-active" : ""}"
                    data-ops-hour="${idx}"
                    aria-label="${h.hour}: ${money(h.sales)}, ${h.tickets} tickets"
                  >
                    <span class="bar-fill" style="height:${pct}%;"></span>
                    <span class="bar-label">${h.hour.slice(0, 2)}h</span>
                  </button>`;
              })
              .join("")}
          </div>

          <div class="chart-detail" id="ops-hour-detail">
            <span>Franja <strong>${activeHour.hour}</strong></span>
            <span>Venta: <strong>${money(activeHour.sales)}</strong></span>
            <span>Tickets: <strong>${activeHour.tickets}</strong></span>
            <span>Prom.: <strong>${money(Math.round(activeHour.sales / activeHour.tickets))}</strong></span>
          </div>
        </div>

        <div class="audit-card">
          <div class="card-head">
            <span class="mono-text">AUDITORÍA DE TICKETS</span>
            <div class="segmented" role="group" aria-label="Filtrar estado de auditoría">
              <button type="button" class="seg-btn ${st.auditFilter === "all" ? "is-active" : ""}" data-ops-audit="all">Todos</button>
              <button type="button" class="seg-btn ${st.auditFilter === "warn" ? "is-active" : ""}" data-ops-audit="warn">Revisión</button>
            </div>
          </div>

          <div class="audit-list">
            ${filteredAudits
              .map(
                (a) => `
              <div class="audit-row">
                <div class="audit-info">
                  <div class="audit-title">${a.title}</div>
                  <div class="audit-meta">${a.id} · ${a.time} · ${a.amount}</div>
                </div>
                <span class="status-chip ${a.status === "ok" ? "is-ok" : "is-warn"}">
                  ${a.status === "ok" ? "Validado" : "Revisión"}
                </span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-ops-branch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.branch = btn.getAttribute("data-ops-branch");
        renderOpsSandbox(root);
      });
    });

    root.querySelectorAll("[data-ops-shift]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.shift = btn.getAttribute("data-ops-shift");
        st.selectedHourIdx = 3;
        renderOpsSandbox(root);
      });
    });

    root.querySelectorAll("[data-ops-hour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.selectedHourIdx = Number(btn.getAttribute("data-ops-hour"));
        renderOpsSandbox(root);
      });
    });

    root.querySelectorAll("[data-ops-audit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.auditFilter = btn.getAttribute("data-ops-audit");
        renderOpsSandbox(root);
      });
    });
  }

  /* ------------------------------------------------------------------------
     03 / Limpieza e Inspección por Turno
     ------------------------------------------------------------------------ */
  function renderLimpiezaSandbox(root) {
    const tasks = getLimpiezaTasks();
    const st = state.limpieza;
    const doneCount = tasks.filter((t) => t.done).length;
    const pct = Math.round((doneCount / tasks.length) * 100);
    const isComplete = pct === 100;

    const evidenceLabelMap = {
      pending: { text: "Pendiente de revisión", cls: "is-warn" },
      approved: { text: "Aprobada por líder", cls: "is-ok" },
      flagged: { text: "Observación enviada", cls: "is-warn" }
    };
    const ev = evidenceLabelMap[st.evidenceStatus];

    root.innerHTML = `
      <div class="sb-header">
        <div class="sb-title-group">
          <span class="sb-app-title">Inspección y Limpieza por Turno</span>
          <span class="sb-app-sub">${window.PORTFOLIO_DATA.sandboxData.limpieza.shiftLabel}</span>
        </div>

        <div class="segmented" role="group" aria-label="Cambiar rol en la demostración">
          <button type="button" class="seg-btn ${st.role === "empleado" ? "is-active" : ""}" data-clean-role="empleado">Vista Empleado</button>
          <button type="button" class="seg-btn ${st.role === "lider" ? "is-active" : ""}" data-clean-role="lider">Vista Líder</button>
        </div>
      </div>

      <div class="clean-progress-wrap">
        <div class="clean-progress-head">
          <span class="mono-text">CUMPLIMIENTO DEL TURNO</span>
          <span class="mono-text" id="clean-progress-text" style="color:${isComplete ? "var(--ok)" : "var(--ink)"};">
            ${doneCount}/${tasks.length} TAREAS · ${pct}%
          </span>
        </div>
        <div class="clean-bar-track" aria-hidden="true">
          <div class="clean-bar-fill ${isComplete ? "is-complete" : ""}" style="width:${pct}%;"></div>
        </div>
      </div>

      <div class="clean-grid">
        <div class="check-list" aria-label="Checklist de limpieza simulado">
          ${tasks
            .map(
              (t) => `
            <button type="button" class="check-item ${t.done ? "is-done" : ""}" data-clean-toggle="${t.id}" aria-pressed="${t.done}">
              <span class="check-box" aria-hidden="true">${t.done ? "✓" : ""}</span>
              <span class="check-body">
                <span class="check-title" style="display:block;">${t.title}</span>
                <span class="check-meta">${t.zone} · ${t.time}</span>
              </span>
            </button>`
            )
            .join("")}
        </div>

        <aside class="evidence-card" aria-label="Auditoría de evidencia fotográfica simulada">
          <div class="card-head" style="margin-bottom:0;">
            <span class="mono-text">EVIDENCIA DEMO</span>
            <span class="status-chip ${ev.cls}" id="clean-evidence-chip">${ev.text}</span>
          </div>

          <div class="evidence-frame">
            <span class="evidence-frame-title">FOTO SIMULADA · ÁREA A</span>
            <span class="evidence-frame-sub">Sin imágenes reales del personal ni sucursal. Optimizada en cliente (1280px).</span>
          </div>

          ${
            st.role === "lider"
              ? `
            <div class="leader-actions">
              <button type="button" class="sb-btn sb-btn-accent" data-clean-ev="approved">Aprobar</button>
              <button type="button" class="sb-btn" data-clean-ev="flagged">Observar</button>
            </div>`
              : `
            <div style="font-size:12px; color:var(--ink-muted); line-height:1.5;">
              En <strong>Vista Empleado</strong> puedes marcar tareas para actualizar el cumplimiento. Cambia a <strong>Vista Líder</strong> para aprobar o devolver la evidencia.
            </div>`
          }
        </aside>
      </div>
    `;

    root.querySelectorAll("[data-clean-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.role = btn.getAttribute("data-clean-role");
        renderLimpiezaSandbox(root);
      });
    });

    root.querySelectorAll("[data-clean-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-clean-toggle");
        const target = tasks.find((t) => t.id === id);
        if (target) {
          target.done = !target.done;
          target.time = target.done ? nowShort() : "Pendiente";
        }
        renderLimpiezaSandbox(root);
      });
    });

    root.querySelectorAll("[data-clean-ev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.evidenceStatus = btn.getAttribute("data-clean-ev");
        renderLimpiezaSandbox(root);
      });
    });
  }

  window.PORTFOLIO_SANDBOXES = {
    render(projectId, root) {
      if (projectId === "pos") return renderPosSandbox(root);
      if (projectId === "opscontrol") return renderOpsSandbox(root);
      if (projectId === "limpieza") return renderLimpiezaSandbox(root);
    }
  };
})();
