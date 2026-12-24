/* ==========================================================================
   Datos centralizados — Soren Villagomez (sorenn24)
   Capturas reales de aplicaciones en producción cargadas con datos de prueba
   y demo offline real del sistema POS (sin datos privados ni credenciales).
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

  /* Tecnologías en exploración activa */
  exploring: [
    {
      name: "Rust",
      label: "Explorando actualmente",
      svg: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.2" stroke="var(--rust-ink)" stroke-width="1.6" stroke-dasharray="2.4 1.6"/><circle cx="12" cy="12" r="6.1" stroke="var(--rust-ink)" stroke-width="1.2"/><text x="12" y="15.2" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="9.5" fill="var(--rust-ink)">R</text></svg>`
    }
  ],

  /* 3 Sistemas reales con capturas reales + POS en modo demo offline */
  projects: [
    {
      id: "pos",
      num: "01",
      year: "2026",
      title: "Sistema POS e Inventario",
      context: "Comercio minorista · PWA offline-first",
      badge: "App real en modo demo",
      cover: "./assets/projects/pos-caja.png",
      liveDemoUrl: "./demos/pos/index.html",
      demoHint: "Demo real offline (IndexedDB local) · PIN Admin: 1234 · Cajero: 0000",
      description:
        "Punto de venta e inventario PWA offline-first con venta multi-ticket, escaneo de código de barras en cámara, cobro a crédito (fiado), cortes de turno y sincronización automática con Supabase.",
      stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Supabase", "Dexie.js", "PWA", "html5-qrcode", "Recharts", "Cloudflare Workers"],
      gallery: [
        {
          src: "./assets/projects/pos-caja.png",
          title: "Caja y Venta Multi-Ticket",
          caption: "Espacio principal con categorías rápidas, productos a granel, hasta 3 tickets en paralelo y botones de pago (Tarjeta, Fiado, Cobro Exacto y Cobrar)."
        },
        {
          src: "./assets/projects/pos-inventario.png",
          title: "Inventario y Resurtido",
          caption: "Control de existencias en tiempo real, costos, margen de utilidad, códigos de barras, importación CSV y alertas de stock bajo."
        },
        {
          src: "./assets/projects/pos-login.png",
          title: "Acceso por Perfil y PIN",
          caption: "Inicio seguro con teclado táctil, separación de permisos Admin / Cajero y operación offline local mediante IndexedDB (Dexie.js)."
        }
      ],
      caseStudy: {
        role: "Diseño, arquitectura frontend/backend y despliegue",
        status: "En operación privada · Demo pública 100% offline con catálogo semilla",
        privacyNote:
          "La demo en vivo corre completamente en tu navegador con IndexedDB y datos semilla genéricos («Abarrotes Demo Norte»), sin conectarse a la base de datos ni exponer información real de la tienda.",
        problem:
          "El cobro y control de existencias se realizaban de forma manual, provocando lentitud en fila, diferencias al cierre de caja y falta de alertas ante productos por agotarse.",
        solution:
          "Construí una PWA instalable con React + TypeScript que cobra incluso sin conexión mediante IndexedDB (Dexie.js), escanea códigos desde la cámara y sincroniza ventas e inventario con Supabase al recuperar red.",
        highlights: [
          "Estado reactivo de multi-venta y caja con Zustand, validando stock y granel.",
          "Persistencia offline-first con cola de sincronización hacia PostgreSQL (Supabase).",
          "Lectura de códigos de barras integrada con html5-qrcode e impresión térmica 58/80 mm.",
          "Módulos de proveedores, fiado/crédito, reportes y corte de turno."
        ]
      }
    },
    {
      id: "opscontrol",
      num: "02",
      year: "2026",
      title: "OpsControl — Panel Operativo y Ventas",
      context: "Plataforma interna · Administración de sucursales",
      badge: "Capturas reales",
      cover: "./assets/projects/ops-admin.png",
      liveDemoUrl: null,
      demoHint: null,
      description:
        "Sistema web interno para control de líderes, horarios semanales por sucursal, captura y auditoría de tickets de venta extraordinaria y reportes operativos centralizados.",
      stack: ["JavaScript (SPA)", "PWA", "Node.js", "Express", "MongoDB", "Mongoose", "express-session", "bcryptjs", "Sharp", "Render"],
      gallery: [
        {
          src: "./assets/projects/ops-admin.png",
          title: "Panel de Administración y Líderes",
          caption: "Gestión centralizada de cuentas de líderes por sucursal con control de acceso por PIN, pestañas de Reportes, Tickets i24, Horarios y Ventas Extraordinarias."
        },
        {
          src: "./assets/projects/ops-horarios.png",
          title: "Programación de Horarios Semanales",
          caption: "Matriz semanal por sucursal y turno (T1, T2, T3) para planeación y validación de cobertura operativa."
        },
        {
          src: "./assets/projects/ops-venta-extra.png",
          title: "Captura de Venta Extraordinaria",
          caption: "Formulario rápido móvil/escritorio para registrar tickets extraordinarios por sucursal, fecha y turno."
        },
        {
          src: "./assets/projects/ops-login.png",
          title: "Acceso Protegido para Líderes",
          caption: "Autenticación con selector de perfil y PIN respaldada por sesiones seguras en MongoDB (express-session + bcryptjs)."
        }
      ],
      caseStudy: {
        role: "Análisis operativo, desarrollo full-stack y despliegue",
        status: "Uso interno corporativo · Galería real con datos de demostración",
        privacyNote:
          "Por confidencialidad interna no se enlaza el servidor en producción ni se muestran datos reales de personal o ventas. Las capturas corresponden a la interfaz real cargada con perfiles ficticios.",
        problem:
          "El seguimiento de ventas extraordinarias, horarios y reportes entre sucursales dependía de capturas dispersas, retrasando la revisión gerencial y dificultando auditorías.",
        solution:
          "Desarrollé una SPA modular con backend REST en Node.js/Express y MongoDB que centraliza captura de tickets, administración de líderes, horarios semanales y reportes ejecutivos.",
        highlights: [
          "Backend REST en Node.js + Express + Mongoose con autenticación bcryptjs y sesiones persistentes.",
          "Optimización de comprobantes fotográficos en servidor mediante Sharp.",
          "Interfaz responsiva PWA para uso rápido desde celular o escritorio en sucursal.",
          "Despliegue automatizado con render.yaml."
        ]
      }
    },
    {
      id: "limpieza",
      num: "03",
      year: "2026",
      title: "Hub Operativo — Ventas por Hora y Limpieza",
      context: "Plataforma en sucursal · Cortes y auditoría",
      badge: "Capturas reales",
      cover: "./assets/projects/hub-inicio.png",
      liveDemoUrl: null,
      demoHint: null,
      description:
        "Centro web de control diario en sucursal que reúne captura de cortes y venta por hora, checklist fotográfico de auditoría de limpieza y panel de supervisión desplegado en Cloudflare Workers.",
      stack: ["HTML5", "CSS3", "JavaScript Modular", "PWA", "Supabase", "Cloudflare Workers"],
      gallery: [
        {
          src: "./assets/projects/hub-inicio.png",
          title: "Hub Operativo de Sucursal",
          caption: "Pantalla principal de acceso rápido a los módulos de Venta por Hora, Auditoría de Limpieza, dinámica de equipo y Panel de Liderazgo con NIP."
        },
        {
          src: "./assets/projects/hub-ventas.png",
          title: "Cortes y Venta por Hora",
          caption: "Control cronológico por turno con registro de monto, responsable, estado (reportado / no reportado) y evidencia fotográfica por franja horaria."
        },
        {
          src: "./assets/projects/hub-limpieza.png",
          title: "Auditoría Operativa de Limpieza",
          caption: "Acceso por sucursal y perfil de turno para ejecución guiada de tareas, captura optimizada en cliente y revisión en panel de liderazgo."
        }
      ],
      caseStudy: {
        role: "Diseño de flujo operativo, desarrollo web y despliegue en edge",
        status: "Uso interno en sucursal · Galería real con registros ficticios",
        privacyNote:
          "El módulo de venta por hora y limpieza se muestra con la interfaz real alimentada con registros simulados («Operador Demo») sin exponer fotos, montos reales ni credenciales.",
        problem:
          "Los cortes horarios y checklists de limpieza se reportaban manualmente en papel o mensajería, complicando verificar puntualidad y evidencia por turno.",
        solution:
          "Implementé una PWA ligera servida en Cloudflare Workers con Supabase como backend, agrupando cortes horarios, auditoría fotográfica de limpieza y panel de supervisión.",
        highlights: [
          "Control por franja horaria (T1, T2, T3) con detección automática de fecha operativa nocturna.",
          "Compresión y procesamiento de imágenes WebP del lado del cliente antes de subir.",
          "Separación entre vista operativa de empleados y panel de liderazgo protegido con NIP.",
          "Despliegue estático ultrarrápido en Cloudflare Workers."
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
        "Diseño y despliegue de OpsControl y Hub Operativo para registro de ventas por hora, horarios y auditoría de tickets.",
        "Desarrollo de sistema digital de inspección, limpieza y mantenimiento por turno con trazabilidad operativa.",
        "Digitalización de reportes ejecutivos y soporte correctivo en redes locales y estaciones de trabajo."
      ],
      tags: ["OpsControl", "Hub Operativo", "Node.js", "MongoDB", "Cloudflare"]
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
  ]
};
