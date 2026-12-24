/* ==========================================================================
   Datos centralizados — Soren Villagomez (sorenn24)
   Todas las vistas controladas usan exclusivamente datos ficticios.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Soren Villagomez",
    email: "srnvillagomez@gmail.com",
    phone: "+52 81 4108 2955",
    github: "https://github.com/sorenn24",
    linkedin: "https://www.linkedin.com/in/s-villagomez-245b942a6",
    cv: "https://www.canva.com/d/QsrRHKSRHywgPYZ",
    timezone: "America/Monterrey"
  },

  /* 18 Skills verificadas con iconos SVG de marca a color */
  skills: [
    {
      name: "React",
      svg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.2" fill="#61DAFB"/><g stroke="#61DAFB" stroke-width="1.3"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></g></svg>`
    },
    {
      name: "TypeScript",
      svg: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6"/><path d="M10.4 11.4H8.1v7.2H6.2v-7.2H3.9V9.8h6.5v1.6zm1.5 5.4c.5.3 1.4.6 2.3.6 1 0 1.6-.4 1.6-1 0-.6-.5-.9-1.6-1.3-1.6-.5-2.6-1.3-2.6-2.6 0-1.5 1.3-2.7 3.4-2.7 1 0 1.8.2 2.3.5l-.4 1.5c-.4-.2-1-.5-1.9-.5-.9 0-1.4.4-1.4.9 0 .6.5.8 1.7 1.3 1.7.6 2.5 1.4 2.5 2.7 0 1.5-1.2 2.7-3.6 2.7-1.1 0-2.1-.3-2.6-.6l.3-1.5z" fill="#fff"/></svg>`
    },
    {
      name: "JavaScript",
      svg: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E"/><path d="M11.6 16.9c0 1.7-1 2.5-2.5 2.5-1.3 0-2.1-.7-2.5-1.5l1.4-.8c.3.5.5.8 1.1.8.6 0 .9-.2.9-1.1v-5.7h1.6v5.8zm4.3 2.5c-1.6 0-2.7-.8-3.2-1.8l1.4-.8c.4.6.8 1.1 1.7 1.1.7 0 1.2-.4 1.2-.9 0-.6-.5-.8-1.3-1.2l-.4-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.3 2.6-2.3 1.1 0 1.9.4 2.5 1.4l-1.3.9c-.3-.5-.6-.7-1.1-.7s-.8.3-.8.7c0 .5.3.7 1.1 1.1l.4.2c1.5.6 2.3 1.3 2.3 2.7 0 1.6-1.2 2.4-2.9 2.4z" fill="#111"/></svg>`
    },
    {
      name: "Python",
      svg: `<svg viewBox="0 0 24 24"><path d="M11.9 2C8.3 2 8.5 3.6 8.5 3.6v2.1h3.5v.8H6.1S3 6.2 3 9.9c0 3.7 2.7 3.6 2.7 3.6h1.6v-2s-.1-2.7 2.6-2.7h4.5s2.5 0 2.5-2.4V4.5S17.3 2 11.9 2zm-2 1.6a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="#3776AB"/><path d="M12.1 22c3.6 0 3.4-1.6 3.4-1.6v-2.1H12v-.8h5.9s3.1.3 3.1-3.4c0-3.7-2.7-3.6-2.7-3.6h-1.6v2s.1 2.7-2.6 2.7H9.6s-2.5 0-2.5 2.4v1.9S6.7 22 12.1 22zm2-1.6a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="#FFD43B"/></svg>`
    },
    {
      name: "Node.js",
      svg: `<svg viewBox="0 0 24 24"><path d="M12 2.2 20.5 7v10L12 21.8 3.5 17V7L12 2.2z" fill="#5FA04E"/><path d="M12 5.8 17.4 9v6L12 18.2 6.6 15V9L12 5.8z" fill="#3D7D32"/><text x="12" y="14.6" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="7" fill="#fff">JS</text></svg>`
    },
    {
      name: "Express",
      svg: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="4" fill="#2A3430" stroke="#6E7D76" stroke-width="1"/><text x="12" y="15.2" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="8.5" fill="#EDF3F0">ex</text></svg>`
    },
    {
      name: "React Native",
      svg: `<svg viewBox="0 0 24 24" fill="none"><rect x="6.5" y="2" width="11" height="20" rx="2.2" stroke="#61DAFB" stroke-width="1.5"/><circle cx="12" cy="11.5" r="1.4" fill="#61DAFB"/><g stroke="#61DAFB" stroke-width="0.9"><ellipse cx="12" cy="11.5" rx="4.2" ry="1.8"/><ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" transform="rotate(60 12 11.5)"/><ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" transform="rotate(120 12 11.5)"/></g><circle cx="12" cy="18.8" r="0.8" fill="#61DAFB"/></svg>`
    },
    {
      name: "TailwindCSS",
      svg: `<svg viewBox="0 0 24 24"><path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.65 14.5 6.5 12 6.5zM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35-.98-1-2.09-2.15-4.59-2.15z" fill="#38BDF8"/></svg>`
    },
    {
      name: "Supabase",
      svg: `<svg viewBox="0 0 24 24"><path d="M13.5 21.3c-.4.5-1.2.2-1.2-.4V13h7.3c.9 0 1.4 1 .8 1.7l-6.9 6.6z" fill="#3ECF8E"/><path d="M10.5 2.7c.4-.5 1.2-.2 1.2.4V11H4.4c-.9 0-1.4-1-.8-1.7l6.9-6.6z" fill="#249361"/></svg>`
    },
    {
      name: "MongoDB",
      svg: `<svg viewBox="0 0 24 24"><path d="M12.2 2s5.2 4.6 5.2 10.6c0 4.6-2.9 7.3-4.6 8.3l-.6 1.2-.6-1.2c-1.7-1-4.6-3.7-4.6-8.3C7 6.6 12.2 2 12.2 2z" fill="#47A248"/><path d="M12.2 4v16.7c1.4-.9 3.7-3.2 3.7-7.4C15.9 8.7 12.2 4 12.2 4z" fill="#3E8A3E"/></svg>`
    },
    {
      name: "MySQL",
      svg: `<svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="4" fill="#00758F"/><path d="M6.5 15.5v-7h1.6l2 4.1 2-4.1h1.6v7h-1.4v-4.5l-1.6 3.3h-1.2L7.9 11v4.5H6.5zm10.8 0v-2.8l-2-4.2h1.6l1.1 2.7 1.1-2.7h1.6l-2 4.2v2.8h-1.4z" fill="#F29111"/></svg>`
    },
    {
      name: "PHP",
      svg: `<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10.2" ry="6.2" fill="#777BB4"/><text x="12" y="14.5" text-anchor="middle" font-family="system-ui,sans-serif" font-style="italic" font-weight="800" font-size="7.6" fill="#fff">php</text></svg>`
    },
    {
      name: "HTML5",
      svg: `<svg viewBox="0 0 24 24"><path d="M3.5 3h17l-1.5 16.5L12 21.5 5 19.5 3.5 3z" fill="#E34F26"/><path d="M12 4.5v15.4l5.6-1.6 1.2-13.8H12z" fill="#EF652A"/><path d="M7.4 7.3h9.2l-.2 2.1H9.6l.2 2h6.4l-.5 5.3-3.7 1-3.7-1-.3-2.9h2.1l.1 1.3 1.9.5 1.9-.5.2-2.2H7.9l-.5-5.6z" fill="#fff"/></svg>`
    },
    {
      name: "Docker",
      svg: `<svg viewBox="0 0 24 24"><g fill="#2496ED"><rect x="4" y="10" width="3" height="2.6" rx=".4"/><rect x="7.6" y="10" width="3" height="2.6" rx=".4"/><rect x="11.2" y="10" width="3" height="2.6" rx=".4"/><rect x="7.6" y="6.8" width="3" height="2.6" rx=".4"/><rect x="11.2" y="6.8" width="3" height="2.6" rx=".4"/><path d="M2 13.5h15.2c.9-.1 1.8-.4 2.4-1.2-.5-.8-.4-2 .4-2.5.8.5 1.1 1.4 1 2.3.8-.1 1.5.1 2 .5-.7 1-1.7 1.4-2.9 1.3-.9 3.6-3.9 5.6-8.4 5.6C6.2 19.5 2.5 17.4 2 13.5z"/></g></svg>`
    },
    {
      name: "Git & GitHub",
      svg: `<svg viewBox="0 0 24 24"><path d="M12 2.3a9.7 9.7 0 0 0-3.1 18.9c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-1.9 1-2.6-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.5 1 2.6 0 3.8-2.3 4.6-4.5 4.9.4.3.7.9.7 1.9v2.7c0 .3.2.6.7.5A9.7 9.7 0 0 0 12 2.3z" fill="currentColor"/></svg>`
    },
    {
      name: "Cloudflare",
      svg: `<svg viewBox="0 0 24 24"><path d="M16.9 16.8H6.3a3.3 3.3 0 0 1-.4-6.5 4.9 4.9 0 0 1 9.4-1.2 3.2 3.2 0 0 1 1.6 7.7z" fill="#F38020"/><path d="M19.3 16.8h-2.5a3.2 3.2 0 0 0-.2-6.2 2.6 2.6 0 0 1 3.7 2.4c0 1.4-.4 3.8-1 3.8z" fill="#FAAE40"/></svg>`
    },
    {
      name: "Power Automate",
      svg: `<svg viewBox="0 0 24 24"><path d="M2.5 5.5h9.5l5.5 6.5-5.5 6.5H2.5L8 12 2.5 5.5z" fill="#0066FF"/><path d="M11 5.5h5.5L22 12l-5.5 6.5H11L16.5 12 11 5.5z" fill="#38BDF8" fill-opacity="0.9"/></svg>`
    },
    {
      name: "Excel & VBA",
      svg: `<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="#1D6F42"/><path d="M7.8 8h2.3l1.9 3.1L13.9 8h2.3l-3 4.3 3.1 4.7H14l-2-3.4L10 17H7.7l3.1-4.7L7.8 8z" fill="#fff"/></svg>`
    }
  ],

  /* Tecnologías en exploración activa (presentación honesta) */
  exploring: [
    {
      name: "Rust",
      label: "Explorando actualmente",
      svg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.2" stroke="var(--rust-ink)" stroke-width="1.6" stroke-dasharray="2.4 1.6"/><circle cx="12" cy="12" r="6.1" stroke="var(--rust-ink)" stroke-width="1.2"/><text x="12" y="15.2" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="9.5" fill="var(--rust-ink)">R</text></svg>`
    }
  ],

  /* 3 Sistemas reales en vista controlada (sin datos privados) */
  projects: [
    {
      id: "pos",
      num: "01",
      year: "2026",
      title: "Sistema POS e Inventario",
      context: "Comercio minorista · Tienda de abarrotes",
      badge: "Demo offline-first",
      description:
        "Punto de venta e inventario PWA offline-first con escaneo de código de barras en cámara, control de stock y sincronización automática con nube.",
      stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Supabase", "Dexie.js", "PWA", "html5-qrcode", "Recharts", "Cloudflare Workers"],
      caseStudy: {
        role: "Diseño, arquitectura frontend/backend y despliegue",
        status: "En operación privada — Vista controlada con catálogo ficticio",
        privacyNote:
          "Por confidencialidad del negocio se omiten el nombre comercial real, precios reales, proveedores y base de datos en producción. Esta vista usa el catálogo ficticio «Abarrotes Demo Norte».",
        problem:
          "El cobro y control de existencias se realizaban de forma manual, provocando filas lentas, diferencias al cierre de caja y falta de alertas ante productos por agotarse.",
        solution:
          "Construí una PWA instalable que cobra incluso sin internet con IndexedDB (Dexie.js), lee códigos de barras desde la cámara y sincroniza ventas e inventario con Supabase al recuperar red.",
        highlights: [
          "Estado reactivo de carrito y caja con Zustand y validación de stock.",
          "Persistencia offline-first con cola de sincronización hacia PostgreSQL (Supabase).",
          "Escaneo de código de barras integrado en móvil y escritorio (html5-qrcode).",
          "Gráficas de rotación y cortes de turno con Recharts."
        ]
      }
    },
    {
      id: "opscontrol",
      num: "02",
      year: "2026",
      title: "OpsControl — Ventas por Hora",
      context: "Plataforma interna · Monitoreo de sucursales",
      badge: "Simulador interactivo",
      description:
        "Dashboard operativo en tiempo real para monitorear ventas por hora, detectar picos de demanda, auditar tickets extraordinarios y consolidar reportes por turno.",
      stack: ["JavaScript (SPA)", "PWA", "Node.js", "Express", "MongoDB", "Mongoose", "express-session", "bcryptjs", "Sharp", "Render"],
      caseStudy: {
        role: "Análisis operativo, desarrollo full-stack y despliegue",
        status: "Uso interno corporativo — Vista controlada con cifras simuladas",
        privacyNote:
          "No se exponen nombres de sucursales, empleados, ventas reales ni credenciales internas. Las cifras, gráficas y tickets mostrados son 100% sintéticos.",
        problem:
          "Los cortes de ventas extraordinarias y tickets se consolidaban manualmente al final de cada turno, retrasando la visibilidad gerencial y generando errores de captura.",
        solution:
          "Desarrollé una SPA modular con backend REST en Node.js/Express y MongoDB. Registra ventas por hora, grafica picos por turno y permite auditar tickets con sesiones seguras y compresión de imágenes (Sharp).",
        highlights: [
          "Tablero comparativo por sucursal y turno con detección de hora pico y ticket promedio.",
          "Auditoría de ventas extraordinarias y tickets con control de estados.",
          "Sesiones protegidas (express-session + MongoDB) y contraseñas con bcryptjs.",
          "Instalable como PWA y desplegado en Render."
        ]
      }
    },
    {
      id: "limpieza",
      num: "03",
      year: "2026",
      title: "Control de Limpieza e Inspección",
      context: "Plataforma operativa · Evidencia por turno",
      badge: "Roles Empleado / Líder",
      description:
        "Sistema digital para asignación, ejecución y validación de tareas de limpieza y mantenimiento por turno con barra de cumplimiento y revisión de evidencia.",
      stack: ["HTML5", "CSS3", "JavaScript Modular", "PWA", "Procesamiento en cliente", "Cloudflare Workers"],
      caseStudy: {
        role: "Diseño de flujo operativo, desarrollo web y despliegue en edge",
        status: "Uso interno operativo — Vista controlada con tareas de ejemplo",
        privacyNote:
          "Los checklists, horarios, responsables y fotografías reales fueron reemplazados por registros simulados para proteger la privacidad operativa.",
        problem:
          "El control de limpieza y mantenimiento en papel dificultaba validar qué tareas se completaban en cada turno y no dejaba trazabilidad clara para la supervisión.",
        solution:
          "Implementé una app web ultraligera servida en Cloudflare Workers con vistas separadas para Empleado y Líder, actualización instantánea de cumplimiento y optimización de imágenes desde el cliente.",
        highlights: [
          "Separación entre Vista Empleado (ejecución) y Vista Líder (auditoría).",
          "Barra de cumplimiento en tiempo real calculada por turno con registro de hora.",
          "Procesamiento de imagen del lado del cliente antes del envío.",
          "Diseño móvil ágil para operación diaria."
        ]
      }
    }
  ],

  experience: [
    {
      period: "Jun 2026 – Presente",
      duration: "Actual",
      current: true,
      role: "Gerente de Sucursales / Operaciones y Digitalización",
      org: "Ciber i24h",
      bullets: [
        "Liderazgo y supervisión integral de sucursales: turnos, atención a usuarios y cumplimiento administrativo.",
        "Diseño y despliegue de plataforma web interna con dashboard interactivo para ventas por hora y auditoría de tickets.",
        "Desarrollo de sistema digital de inspección, limpieza y mantenimiento por turno con trazabilidad operativa.",
        "Digitalización de reportes ejecutivos y soporte correctivo en redes locales y estaciones de trabajo."
      ],
      tags: ["OpsControl", "Limpieza PWA", "Node.js", "MongoDB", "Cloudflare"]
    },
    {
      period: "Feb 2025 – Ene 2026",
      duration: "12 meses",
      current: false,
      role: "Analista de Datos y Automatización Jr.",
      org: "Bosch Rexroth",
      bullets: [
        "Implementación de bots y flujos en Power Automate para gestión y control de cursos internos.",
        "Diseño de dashboards en Excel avanzado (tablas dinámicas, segmentación y macros/VBA) para monitoreo de KPIs.",
        "Limpieza, depuración y modelado de datos bajo marcos ágiles (Scrum/Kanban)."
      ],
      tags: ["Power Automate", "Excel / VBA", "Power Query", "Scrum / Kanban"]
    },
    {
      period: "Ene 2024 – Abr 2024",
      duration: "4 meses · Prácticas",
      current: false,
      role: "Prácticas de Sistemas — Soporte TI & Desarrollo",
      org: "Torre Administrativa de Santa Catarina",
      bullets: [
        "Soporte técnico e infraestructura TI en sitio: desde cableado estructurado hasta instalación y configuración de cámaras de seguridad (CCTV), red local y equipos de cómputo.",
        "Desarrollo de un sistema web de inventarios para el área de soporte, mejorando el seguimiento y trazabilidad de equipos."
      ],
      tags: ["Soporte TI", "Cableado", "CCTV", "PHP", "MySQL", "JavaScript"]
    }
  ],

  education: [
    {
      period: "2024 – 2026",
      title: "Ingeniería en Desarrollo y Gestión de Software",
      school: "Universidad Tecnológica de Santa Catarina"
    },
    {
      period: "2022 – 2024",
      title: "TSU en TI Desarrollo de Software Multiplataforma",
      school: "Universidad Tecnológica de Santa Catarina"
    }
  ],

  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Técnico / Profesional" },
    { name: "Portugués", level: "Básico" }
  ],

  /* Datasets estrictamente sintéticos para las vistas controladas */
  sandboxData: {
    pos: {
      storeName: "Abarrotes Demo Norte",
      products: [
        { id: "p1", sku: "7501001", name: "Leche Entera Demo 1 L", price: 28.5, stock: 18, low: false },
        { id: "p2", sku: "7501002", name: "Pan de Caja Integral 680 g", price: 46.0, stock: 4, low: true },
        { id: "p3", sku: "7501003", name: "Huevo Blanco 12 pzas", price: 42.0, stock: 11, low: false },
        { id: "p4", sku: "7501004", name: "Café Soluble Frasco 90 g", price: 79.5, stock: 3, low: true },
        { id: "p5", sku: "7501005", name: "Agua Natural 1.5 L", price: 16.0, stock: 34, low: false },
        { id: "p6", sku: "7501006", name: "Arroz Grano Largo 900 g", price: 24.0, stock: 15, low: false }
      ],
      barcodePool: ["p3", "p1", "p4", "p5", "p2", "p6"]
    },

    opscontrol: {
      branches: {
        centro: {
          label: "Sucursal Centro",
          shifts: {
            matutino: {
              label: "Matutino",
              hours: [
                { hour: "08:00", sales: 1420, tickets: 16 },
                { hour: "09:00", sales: 1890, tickets: 21 },
                { hour: "10:00", sales: 2640, tickets: 28 },
                { hour: "11:00", sales: 2310, tickets: 24 },
                { hour: "12:00", sales: 3180, tickets: 33 },
                { hour: "13:00", sales: 2940, tickets: 30 },
                { hour: "14:00", sales: 2050, tickets: 22 },
                { hour: "15:00", sales: 1680, tickets: 18 }
              ],
              audits: [
                { id: "TK-401", title: "Impresión masiva — Folio demo", time: "10:24", amount: "$640", status: "ok" },
                { id: "TK-408", title: "Ajuste de venta extraordinaria", time: "12:11", amount: "$410", status: "warn" },
                { id: "TK-415", title: "Recarga y servicio corporativo", time: "13:45", amount: "$520", status: "ok" }
              ]
            },
            vespertino: {
              label: "Vespertino",
              hours: [
                { hour: "16:00", sales: 1920, tickets: 19 },
                { hour: "17:00", sales: 2480, tickets: 26 },
                { hour: "18:00", sales: 3420, tickets: 36 },
                { hour: "19:00", sales: 3860, tickets: 41 },
                { hour: "20:00", sales: 2910, tickets: 29 },
                { hour: "21:00", sales: 2140, tickets: 23 },
                { hour: "22:00", sales: 1580, tickets: 15 },
                { hour: "23:00", sales: 1120, tickets: 11 }
              ],
              audits: [
                { id: "TK-512", title: "Paquete nocturno de estaciones", time: "19:06", amount: "$890", status: "ok" },
                { id: "TK-519", title: "Cancelación de ticket duplicado", time: "20:33", amount: "$215", status: "warn" },
                { id: "TK-523", title: "Cierre parcial validado", time: "22:50", amount: "$1,120", status: "ok" }
              ]
            }
          }
        },
        poniente: {
          label: "Sucursal Poniente",
          shifts: {
            matutino: {
              label: "Matutino",
              hours: [
                { hour: "08:00", sales: 980, tickets: 11 },
                { hour: "09:00", sales: 1340, tickets: 15 },
                { hour: "10:00", sales: 1920, tickets: 20 },
                { hour: "11:00", sales: 2190, tickets: 23 },
                { hour: "12:00", sales: 2410, tickets: 26 },
                { hour: "13:00", sales: 1850, tickets: 19 },
                { hour: "14:00", sales: 1520, tickets: 17 },
                { hour: "15:00", sales: 1290, tickets: 14 }
              ],
              audits: [
                { id: "TK-204", title: "Venta de insumos oficina", time: "11:18", amount: "$380", status: "ok" },
                { id: "TK-209", title: "Diferencia en fondo inicial", time: "08:15", amount: "$150", status: "warn" },
                { id: "TK-214", title: "Paquete de horas prepago", time: "12:52", amount: "$460", status: "ok" }
              ]
            },
            vespertino: {
              label: "Vespertino",
              hours: [
                { hour: "16:00", sales: 1510, tickets: 16 },
                { hour: "17:00", sales: 2110, tickets: 21 },
                { hour: "18:00", sales: 2690, tickets: 27 },
                { hour: "19:00", sales: 3150, tickets: 31 },
                { hour: "20:00", sales: 2720, tickets: 28 },
                { hour: "21:00", sales: 1980, tickets: 20 },
                { hour: "22:00", sales: 1390, tickets: 13 },
                { hour: "23:00", sales: 960, tickets: 9 }
              ],
              audits: [
                { id: "TK-301", title: "Reservación grupal demo", time: "18:40", amount: "$720", status: "ok" },
                { id: "TK-307", title: "Revisión de comprobante", time: "21:12", amount: "$290", status: "warn" },
                { id: "TK-311", title: "Entrega de turno verificada", time: "23:02", amount: "$960", status: "ok" }
              ]
            }
          }
        }
      }
    },

    limpieza: {
      shiftLabel: "Turno Vespertino · Zona Demostración",
      tasks: [
        { id: "t1", title: "Desinfección de mostrador y terminal", zone: "Área de atención", done: true, time: "16:08" },
        { id: "t2", title: "Limpieza de estaciones y periféricos", zone: "Zona de cómputo A", done: true, time: "16:22" },
        { id: "t3", title: "Revisión y reposición en sanitarios", zone: "Servicios", done: false, time: "Pendiente" },
        { id: "t4", title: "Barrido y trapeado de pasillos", zone: "Área general", done: false, time: "Pendiente" },
        { id: "t5", title: "Vaciado de cestos y sellado de bolsas", zone: "Exterior / patio", done: true, time: "16:40" }
      ]
    }
  }
};
