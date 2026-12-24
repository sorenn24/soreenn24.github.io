/* ==========================================================================
   Carrusel 3D WebGL con Three.js + shader de ondas y aberración cromática
   Genera mockups UI de alta resolución (1200×760) con datos 100% ficticios.
   Incluye fallback CSS 3D automático si WebGL no está disponible.
   ========================================================================== */

(function () {
  const W = 1200;
  const H = 760;

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawWindowChrome(ctx, urlText) {
    // Fondo base grafito oscuro
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#131c18");
    bgGrad.addColorStop(1, "#0b100e");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Barra superior de ventana
    ctx.fillStyle = "#18221e";
    ctx.fillRect(0, 0, W, 62);
    ctx.fillStyle = "rgba(237,243,240,0.08)";
    ctx.fillRect(0, 61, W, 1);

    // Dots
    ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((color, idx) => {
      ctx.beginPath();
      ctx.arc(36 + idx * 24, 31, 7, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
    });

    // URL
    ctx.font = "500 18px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#9aa8a1";
    ctx.fillText(urlText, 128, 37);

    // Badge controlado
    roundRect(ctx, W - 404, 15, 374, 32, 16);
    ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
    ctx.fill();
    ctx.strokeStyle = "rgba(16, 185, 129, 0.55)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(W - 384, 31, 5, 0, Math.PI * 2);
    ctx.fillStyle = "#10b981";
    ctx.fill();

    ctx.font = "600 13px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#6ee7b7";
    ctx.fillText("VISTA CONTROLADA · DATOS FICTICIOS", W - 368, 36);
  }

  function makePosCanvas() {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    drawWindowChrome(ctx, "sandbox://pos-demo-norte.local/caja");

    // Header de app
    ctx.fillStyle = "#f0eeea";
    ctx.font = "700 32px 'Onest', sans-serif";
    ctx.fillText("Abarrotes Demo Norte", 48, 122);
    ctx.fillStyle = "#8a8882";
    ctx.font = "500 17px 'JetBrains Mono', monospace";
    ctx.fillText("CAJA 01 · PWA OFFLINE-FIRST · CATÁLOGO FICTICIO", 48, 152);

    // Pill Sync OK
    roundRect(ctx, W - 266, 98, 218, 42, 21);
    ctx.fillStyle = "rgba(74, 222, 128, 0.14)";
    ctx.fill();
    ctx.strokeStyle = "rgba(74, 222, 128, 0.5)";
    ctx.stroke();
    ctx.fillStyle = "#4ade80";
    ctx.font = "600 15px 'JetBrains Mono', monospace";
    ctx.fillText("● SYNC OK · INDEXEDDB", W - 246, 125);

    // Barra búsqueda
    roundRect(ctx, 48, 186, 530, 52, 10);
    ctx.fillStyle = "#16201c";
    ctx.fill();
    ctx.strokeStyle = "rgba(237,243,240,0.12)";
    ctx.stroke();
    ctx.fillStyle = "#6e7d76";
    ctx.font = "400 18px 'Onest', sans-serif";
    ctx.fillText("Buscar producto o SKU demo...", 70, 219);

    roundRect(ctx, 594, 186, 180, 52, 10);
    ctx.fillStyle = "#10b981";
    ctx.fill();
    ctx.fillStyle = "#04150e";
    ctx.font = "700 17px 'Onest', sans-serif";
    ctx.fillText("Escanear SKU", 628, 219);

    // Grid productos
    const items = [
      { sku: "7501001", name: "Leche Entera Demo 1 L", price: "$28.50", stock: "Stock: 18", low: false },
      { sku: "7501002", name: "Pan Integral 680 g", price: "$46.00", stock: "Bajo: 4", low: true },
      { sku: "7501003", name: "Huevo Blanco 12 pzas", price: "$42.00", stock: "Stock: 11", low: false },
      { sku: "7501004", name: "Café Soluble 90 g", price: "$79.50", stock: "Bajo: 3", low: true },
      { sku: "7501005", name: "Agua Natural 1.5 L", price: "$16.00", stock: "Stock: 34", low: false },
      { sku: "7501006", name: "Arroz Grano Largo", price: "$24.00", stock: "Stock: 15", low: false }
    ];

    items.forEach((it, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 48 + col * 370;
      const y = 262 + row * 144;
      roundRect(ctx, x, y, 354, 126, 12);
      ctx.fillStyle = "#141d19";
      ctx.fill();
      ctx.strokeStyle = i === 1 ? "rgba(16, 185, 129, 0.72)" : "rgba(237,243,240,0.10)";
      ctx.lineWidth = i === 1 ? 2 : 1;
      ctx.stroke();

      ctx.fillStyle = "#807e78";
      ctx.font = "500 14px 'JetBrains Mono', monospace";
      ctx.fillText(`SKU ${it.sku}`, x + 20, y + 32);

      roundRect(ctx, x + 236, y + 14, 98, 26, 6);
      ctx.fillStyle = it.low ? "rgba(251,191,36,0.16)" : "rgba(74,222,128,0.14)";
      ctx.fill();
      ctx.fillStyle = it.low ? "#fbbf24" : "#4ade80";
      ctx.font = "600 13px 'JetBrains Mono', monospace";
      ctx.fillText(it.stock, x + 249, y + 32);

      ctx.fillStyle = "#f0eeea";
      ctx.font = "600 20px 'Onest', sans-serif";
      ctx.fillText(it.name, x + 20, y + 72);

      ctx.fillStyle = "#f0eeea";
      ctx.font = "600 22px 'JetBrains Mono', monospace";
      ctx.fillText(it.price, x + 20, y + 106);

      ctx.fillStyle = "#10b981";
      ctx.font = "600 15px 'JetBrains Mono', monospace";
      ctx.fillText("+ Agregar", x + 250, y + 105);
    });

    // Ticket lateral
    roundRect(ctx, 814, 186, 338, 490, 14);
    ctx.fillStyle = "#181717";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#a8a6a1";
    ctx.font = "600 16px 'JetBrains Mono', monospace";
    ctx.fillText("TICKET DEMO (3)", 842, 226);

    const cartRows = [
      ["Leche Entera Demo", "1 × $28.50"],
      ["Pan Integral 680 g", "1 × $46.00"],
      ["Huevo Blanco 12 pzas", "1 × $42.00"]
    ];
    cartRows.forEach((r, idx) => {
      const y = 278 + idx * 78;
      ctx.fillStyle = "#f0eeea";
      ctx.font = "600 18px 'Onest', sans-serif";
      ctx.fillText(r[0], 842, y);
      ctx.fillStyle = "#8a8882";
      ctx.font = "500 15px 'JetBrains Mono', monospace";
      ctx.fillText(r[1], 842, y + 26);
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(842, y + 46, 282, 1);
    });

    ctx.fillStyle = "#a8a6a1";
    ctx.font = "600 16px 'JetBrains Mono', monospace";
    ctx.fillText("TOTAL DEMO", 842, 566);
    ctx.fillStyle = "#f0eeea";
    ctx.font = "700 38px 'JetBrains Mono', monospace";
    ctx.fillText("$116.50", 842, 608);

    roundRect(ctx, 842, 622, 282, 38, 19);
    ctx.fillStyle = "#10b981";
    ctx.fill();
    ctx.fillStyle = "#04150e";
    ctx.font = "700 16px 'Onest', sans-serif";
    ctx.fillText("Simular cobro →", 922, 647);

    return c;
  }

  function makeOpsCanvas() {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    drawWindowChrome(ctx, "sandbox://opscontrol.local/dashboard/ventas");

    ctx.fillStyle = "#f0eeea";
    ctx.font = "700 32px 'Onest', sans-serif";
    ctx.fillText("OpsControl · Ventas por Hora", 48, 122);
    ctx.fillStyle = "#8a8882";
    ctx.font = "500 17px 'JetBrains Mono', monospace";
    ctx.fillText("SUCURSAL CENTRO · TURNO MATUTINO · DATOS SIMULADOS", 48, 152);

    // 4 KPI boxes
    const kpis = [
      ["VENTA ACUMULADA", "$18,110", "8 h simuladas"],
      ["TICKETS", "192", "En turno"],
      ["TICKET PROM.", "$94", "Por operación"],
      ["HORA PICO", "12:00", "$3,180 demo"]
    ];
    kpis.forEach((k, i) => {
      const x = 48 + i * 281;
      roundRect(ctx, x, 186, 261, 120, 12);
      ctx.fillStyle = "#141d19";
      ctx.fill();
      ctx.strokeStyle = i === 3 ? "rgba(16,185,129,0.6)" : "rgba(237,243,240,0.1)";
      ctx.stroke();

      ctx.fillStyle = "#6e7d76";
      ctx.font = "600 13px 'JetBrains Mono', monospace";
      ctx.fillText(k[0], x + 22, yVal(218));
      ctx.fillStyle = i === 3 ? "#10b981" : "#edf3f0";
      ctx.font = "700 34px 'JetBrains Mono', monospace";
      ctx.fillText(k[1], x + 22, 264);
      ctx.fillStyle = "#8a8882";
      ctx.font = "400 14px 'Onest', sans-serif";
      ctx.fillText(k[2], x + 22, 290);
    });

    function yVal(v) { return v; }

    // Gráfica horaria
    roundRect(ctx, 48, 332, 704, 370, 14);
    ctx.fillStyle = "#181717";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.stroke();

    ctx.fillStyle = "#a8a6a1";
    ctx.font = "600 15px 'JetBrains Mono', monospace";
    ctx.fillText("DISTRIBUCIÓN POR HORA (MXN SIMULADO)", 78, 372);

    const bars = [
      { h: "08h", v: 44 },
      { h: "09h", v: 58 },
      { h: "10h", v: 82 },
      { h: "11h", v: 72 },
      { h: "12h", v: 100, peak: true },
      { h: "13h", v: 92 },
      { h: "14h", v: 64 },
      { h: "15h", v: 52 }
    ];
    bars.forEach((b, i) => {
      const bx = 86 + i * 80;
      const maxH = 228;
      const bh = (b.v / 100) * maxH;
      const by = 636 - bh;
      roundRect(ctx, bx, by, 54, bh, 8);
      ctx.fillStyle = b.peak ? "#10b981" : "rgba(237,243,240,0.22)";
      ctx.fill();

      ctx.fillStyle = b.peak ? "#34d399" : "#9aa8a1";
      ctx.font = "600 15px 'JetBrains Mono', monospace";
      ctx.fillText(b.h, bx + 11, 668);
    });

    // Panel de auditoría
    roundRect(ctx, 774, 332, 378, 370, 14);
    ctx.fillStyle = "#181717";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.stroke();

    ctx.fillStyle = "#a8a6a1";
    ctx.font = "600 15px 'JetBrains Mono', monospace";
    ctx.fillText("AUDITORÍA DE TICKETS", 802, 372);

    const audits = [
      ["TK-401 · Impresión masiva", "$640", "VALIDADO", true],
      ["TK-408 · Venta extraordinaria", "$410", "REVISIÓN", false],
      ["TK-415 · Servicio corporativo", "$520", "VALIDADO", true]
    ];
    audits.forEach((a, i) => {
      const ay = 406 + i * 94;
      roundRect(ctx, 800, ay, 326, 78, 10);
      ctx.fillStyle = "#222020";
      ctx.fill();
      ctx.fillStyle = "#f0eeea";
      ctx.font = "600 17px 'Onest', sans-serif";
      ctx.fillText(a[0], 818, ay + 32);
      ctx.fillStyle = "#8a8882";
      ctx.font = "500 15px 'JetBrains Mono', monospace";
      ctx.fillText(a[1], 818, ay + 58);

      roundRect(ctx, 1018, ay + 24, 92, 28, 14);
      ctx.fillStyle = a[3] ? "rgba(74,222,128,0.16)" : "rgba(251,191,36,0.18)";
      ctx.fill();
      ctx.fillStyle = a[3] ? "#4ade80" : "#fbbf24";
      ctx.font = "600 12px 'JetBrains Mono', monospace";
      ctx.fillText(a[2], 1030, ay + 43);
    });

    return c;
  }

  function makeLimpiezaCanvas() {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    drawWindowChrome(ctx, "sandbox://inspeccion-turno.local/checklist");

    ctx.fillStyle = "#f0eeea";
    ctx.font = "700 32px 'Onest', sans-serif";
    ctx.fillText("Control de Limpieza e Inspección", 48, 122);
    ctx.fillStyle = "#8a8882";
    ctx.font = "500 17px 'JetBrains Mono', monospace";
    ctx.fillText("TURNO VESPERTINO · VISTA EMPLEADO / VISTA LÍDER", 48, 152);

    // Barra progreso
    ctx.fillStyle = "#a8a6a1";
    ctx.font = "600 15px 'JetBrains Mono', monospace";
    ctx.fillText("CUMPLIMIENTO DEL TURNO", 48, 206);
    ctx.fillStyle = "#10b981";
    ctx.font = "700 22px 'JetBrains Mono', monospace";
    ctx.fillText("3 / 5 TAREAS · 60%", W - 300, 206);

    roundRect(ctx, 48, 222, W - 96, 16, 8);
    ctx.fillStyle = "#19221e";
    ctx.fill();
    roundRect(ctx, 48, 222, (W - 96) * 0.6, 16, 8);
    ctx.fillStyle = "#10b981";
    ctx.fill();

    // Tareas
    const tasks = [
      ["Desinfección de mostrador y terminal", "Área atención · 16:08", true],
      ["Limpieza de estaciones y periféricos", "Zona cómputo A · 16:22", true],
      ["Revisión y reposición en sanitarios", "Servicios · Pendiente", false],
      ["Barrido y trapeado de pasillos", "Área general · Pendiente", false],
      ["Vaciado de cestos y sellado", "Exterior · 16:40", true]
    ];
    tasks.forEach((t, i) => {
      const y = 268 + i * 86;
      roundRect(ctx, 48, y, 686, 72, 12);
      ctx.fillStyle = "#1c1b1b";
      ctx.fill();
      ctx.strokeStyle = t[2] ? "rgba(74,222,128,0.35)" : "rgba(255,255,255,0.1)";
      ctx.stroke();

      roundRect(ctx, 70, y + 20, 32, 32, 8);
      ctx.fillStyle = t[2] ? "#4ade80" : "transparent";
      ctx.fill();
      ctx.strokeStyle = t[2] ? "#4ade80" : "rgba(255,255,255,0.28)";
      ctx.lineWidth = 2;
      ctx.stroke();

      if (t[2]) {
        ctx.strokeStyle = "#04150e";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(78, y + 36);
        ctx.lineTo(84, y + 43);
        ctx.lineTo(95, y + 29);
        ctx.stroke();
      }

      ctx.fillStyle = t[2] ? "#a8a6a1" : "#f0eeea";
      ctx.font = "600 20px 'Onest', sans-serif";
      ctx.fillText(t[0], 122, y + 34);
      ctx.fillStyle = "#787672";
      ctx.font = "500 14px 'JetBrains Mono', monospace";
      ctx.fillText(t[1], 122, y + 57);
    });

    // Tarjeta de evidencia
    roundRect(ctx, 760, 268, 392, 416, 14);
    ctx.fillStyle = "#181717";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#a8a6a1";
    ctx.font = "600 15px 'JetBrains Mono', monospace";
    ctx.fillText("EVIDENCIA DEMO", 788, 308);

    roundRect(ctx, 788, 330, 336, 210, 12);
    ctx.fillStyle = "#222020";
    ctx.fill();
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#f0eeea";
    ctx.font = "600 19px 'JetBrains Mono', monospace";
    ctx.fillText("FOTO SIMULADA · ÁREA A", 826, 428);
    ctx.fillStyle = "#8a8882";
    ctx.font = "400 15px 'Onest', sans-serif";
    ctx.fillText("Optimizada en cliente (1280px)", 852, 458);

    roundRect(ctx, 788, 570, 160, 48, 24);
    ctx.fillStyle = "#10b981";
    ctx.fill();
    ctx.fillStyle = "#04150e";
    ctx.font = "700 17px 'Onest', sans-serif";
    ctx.fillText("Aprobar", 834, 600);

    roundRect(ctx, 964, 570, 160, 48, 24);
    ctx.fillStyle = "transparent";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.24)";
    ctx.stroke();
    ctx.fillStyle = "#f0eeea";
    ctx.fillText("Observar", 1004, 600);

    ctx.fillStyle = "#787672";
    ctx.font = "500 13px 'JetBrains Mono', monospace";
    ctx.fillText("SIN DATOS NI IMÁGENES REALES", 828, 656);

    return c;
  }

  function buildMockupCanvases() {
    return [makePosCanvas(), makeOpsCanvas(), makeLimpiezaCanvas()];
  }

  function initCarousel(stageEl, projects, onChange) {
    const canvases = buildMockupCanvases();
    const total = projects.length;
    let activeIdx = 0;

    function notify(idx) {
      activeIdx = ((idx % total) + total) % total;
      onChange(activeIdx);
    }

    // Intentar WebGL con Three.js
    const THREE = window.THREE;
    let useWebGL = false;
    if (THREE) {
      try {
        const testCanvas = document.createElement("canvas");
        const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
        useWebGL = Boolean(gl);
      } catch {
        useWebGL = false;
      }
    }

    if (!useWebGL) {
      return initCssFallback(stageEl, canvases, projects, notify);
    }

    // WebGL Wavy 3D Carousel
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    stageEl.innerHTML = "";
    stageEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.z = 5.4;

    const vertexShader = `
      uniform float uTime;
      uniform float uVelocity;
      uniform float uFocus;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float wave = sin(uv.x * 5.0 + uTime * 2.2) * 0.03 * (1.0 - uFocus * 0.4);
        float dragBend = sin(uv.y * 3.14159) * uVelocity * 0.35;
        float edgeCurve = pow(abs(uv.x - 0.5) * 2.0, 2.0) * abs(uVelocity) * 0.18;
        pos.z += wave - edgeCurve;
        pos.x += dragBend;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const fragmentShader = `
      uniform sampler2D uTexture;
      uniform float uAlpha;
      uniform float uDim;
      uniform float uShift;
      varying vec2 vUv;

      float roundedBoxSDF(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + vec2(r);
        return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
      }

      void main() {
        float dist = roundedBoxSDF(vUv - 0.5, vec2(0.5), 0.042);
        float mask = 1.0 - smoothstep(0.0, 0.008, dist);
        if (mask < 0.01) discard;

        float ca = uShift * 0.008;
        vec4 tR = texture2D(uTexture, vUv + vec2(ca, 0.0));
        vec4 tG = texture2D(uTexture, vUv);
        vec4 tB = texture2D(uTexture, vUv - vec2(ca, 0.0));
        vec3 color = vec3(tR.r, tG.g, tB.b) * uDim;

        // Sutil borde luminoso
        float border = smoothstep(-0.014, -0.002, dist) * (1.0 - smoothstep(-0.002, 0.004, dist));
        color += vec3(1.0) * border * 0.08 * uDim;

        gl_FragColor = vec4(color, mask * uAlpha);
      }
    `;

    const aspect = W / H;
    const planeW = 3.85;
    const planeH = planeW / aspect;
    const geo = new THREE.PlaneGeometry(planeW, planeH, 36, 24);

    const meshes = canvases.map((canvas, idx) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;

      const mat = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        uniforms: {
          uTexture: { value: tex },
          uTime: { value: 0 },
          uVelocity: { value: 0 },
          uFocus: { value: idx === 0 ? 1 : 0 },
          uAlpha: { value: 1 },
          uDim: { value: idx === 0 ? 1 : 0.45 },
          uShift: { value: 0 }
        }
      });

      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      return mesh;
    });

    function resize() {
      const rect = stageEl.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 6.2 : 5.35;
      camera.updateProjectionMatrix();
    }

    resize();
    window.addEventListener("resize", resize);

    let targetOffset = 0;
    let currentOffset = 0;
    let lastOffset = 0;
    let isDragging = false;
    let startX = 0;
    let dragStartOffset = 0;
    let movedDist = 0;
    const spacing = 4.35;

    function goTo(index) {
      const normalized = ((index % total) + total) % total;
      let delta = normalized - (((Math.round(targetOffset) % total) + total) % total);
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      targetOffset += delta;
      notify(normalized);
    }

    function next() {
      targetOffset += 1;
      notify(Math.round(targetOffset));
    }

    function prev() {
      targetOffset -= 1;
      notify(Math.round(targetOffset));
    }

    stageEl.addEventListener("pointerdown", (e) => {
      isDragging = true;
      startX = e.clientX;
      dragStartOffset = targetOffset;
      movedDist = 0;
      stageEl.setPointerCapture(e.pointerId);
    });

    stageEl.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      movedDist = Math.abs(dx);
      const sensitivity = Math.max(240, stageEl.clientWidth * 0.42);
      targetOffset = dragStartOffset - dx / sensitivity;
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (movedDist < 10) {
        const rect = stageEl.getBoundingClientRect();
        const rel = (e.clientX - rect.left) / rect.width;
        if (rel < 0.22) {
          prev();
          return;
        }
        if (rel > 0.78) {
          next();
          return;
        }
      }
      targetOffset = Math.round(targetOffset);
      notify(targetOffset);
    };

    stageEl.addEventListener("pointerup", endDrag);
    stageEl.addEventListener("pointercancel", endDrag);

    stageEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    });

    let rafId;
    const clock = new THREE.Clock();

    function animate() {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      currentOffset += (targetOffset - currentOffset) * (isDragging ? 0.25 : 0.11);
      const velocity = currentOffset - lastOffset;
      lastOffset = currentOffset;

      meshes.forEach((mesh, i) => {
        // Envoltura circular para que siempre haya carta a izquierda y derecha
        let diff = i - currentOffset;
        while (diff > total / 2) diff -= total;
        while (diff < -total / 2) diff += total;

        const absD = Math.abs(diff);
        const focus = Math.max(0, 1 - absD);

        mesh.position.x = diff * spacing;
        mesh.position.z = -absD * 1.15;
        mesh.rotation.y = -diff * 0.26;
        const scale = 1 - Math.min(absD, 1.5) * 0.14;
        mesh.scale.set(scale, scale, 1);

        const u = mesh.material.uniforms;
        u.uTime.value = t;
        u.uVelocity.value = Math.max(-0.6, Math.min(0.6, velocity * 7.5));
        u.uShift.value = Math.min(1.8, Math.abs(velocity) * 28);
        u.uFocus.value = focus;
        u.uDim.value = 0.45 + focus * 0.55;
        u.uAlpha.value = Math.max(0, 1 - Math.max(0, absD - 0.85) * 1.2);
      });

      renderer.render(scene, camera);
    }

    animate();
    notify(0);

    return {
      next,
      prev,
      goTo,
      getActive: () => activeIdx,
      destroy() {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        renderer.dispose();
      }
    };
  }

  function initCssFallback(stageEl, canvases, projects, notify) {
    const urls = canvases.map((c) => c.toDataURL("image/png"));
    stageEl.innerHTML = `<div class="css-carousel">${urls
      .map(
        (u, i) => `
        <div class="css-slide" data-slide-idx="${i}">
          <img src="${u}" alt="Vista controlada de ${projects[i].title}">
        </div>`
      )
      .join("")}</div>`;

    const slides = Array.from(stageEl.querySelectorAll(".css-slide"));
    const total = slides.length;
    let active = 0;

    function layout() {
      slides.forEach((el, i) => {
        let diff = i - active;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        const tx = diff * 68;
        const scale = diff === 0 ? 1 : 0.82;
        el.style.transform = `translateX(${tx}%) scale(${scale})`;
        el.style.opacity = diff === 0 ? "1" : "0.45";
        el.style.zIndex = diff === 0 ? "3" : "1";
      });
    }

    slides.forEach((el, i) => {
      el.addEventListener("click", () => {
        active = i;
        layout();
        notify(active);
      });
    });

    const next = () => {
      active = (active + 1) % total;
      layout();
      notify(active);
    };
    const prev = () => {
      active = (active - 1 + total) % total;
      layout();
      notify(active);
    };
    const goTo = (i) => {
      active = ((i % total) + total) % total;
      layout();
      notify(active);
    };

    layout();
    notify(0);
    return { next, prev, goTo, getActive: () => active, destroy() {} };
  }

  window.PORTFOLIO_CAROUSEL = { init: initCarousel };
})();
