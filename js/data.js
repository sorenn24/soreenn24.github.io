/* ==========================================================================
   Datos centralizados del portafolio — Soren Villagomez (sorenn24)
   Todos los proyectos operativos usan exclusivamente datos ficticios en sus
   vistas controladas para proteger la información real de negocio y clientes.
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

  projects: [
    {
      id: "pos",
      num: "01",
      year: "2026",
      title: "Sistema POS e Inventario",
      shortTitle: "POS e Inventario",
      context: "Comercio minorista · Tienda de abarrotes",
      badge: "Demo offline-first",
      sandboxUrl: "sandbox://pos-demo-norte.local/caja",
      stack: [
        "React 18",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Zustand",
        "Supabase",
        "Dexie.js",
        "PWA",
        "html5-qrcode",
        "Recharts",
        "Cloudflare Workers"
      ],
      summary:
        "Punto de venta e inventario diseñado como PWA offline-first con escaneo de código de barras y sincronización automática.",
      caseStudy: {
        role: "Diseño, arquitectura frontend/backend y despliegue",
        status: "En operación privada — Vista controlada con catálogo ficticio",
        privacyNote:
          "Por confidencialidad del negocio, se omite el nombre comercial real, precios reales, proveedores y acceso a la base de datos en producción. Esta vista utiliza el catálogo ficticio «Abarrotes Demo Norte».",
        problem:
          "La tienda llevaba el cobro y control de existencias de forma manual, lo que generaba lentitud en fila, diferencias al cierre de caja y falta de alertas ante productos por agotarse.",
        solution:
          "Construí una aplicación web progresiva (PWA) instalable que permite cobrar incluso sin conexión mediante IndexedDB (Dexie.js), escanear códigos desde la cámara con html5-qrcode y sincronizar ventas e inventario con Supabase al recuperar red.",
        highlights: [
          "Estado reactivo de carrito y caja con Zustand, validando stock en tiempo real.",
          "Persistencia local offline-first con cola de sincronización hacia PostgreSQL (Supabase).",
          "Lectura de códigos de barras integrada en navegador móvil y escritorio.",
          "Gráficas de rotación y cortes de turno construidas con Recharts."
        ]
      }
    },
    {
      id: "opscontrol",
      num: "02",
      year: "2026",
      title: "OpsControl — Ventas por Hora",
      shortTitle: "OpsControl · Ventas",
      context: "Plataforma interna · Monitoreo de sucursales",
      badge: "Simulador interactivo",
      sandboxUrl: "sandbox://opscontrol.local/dashboard/ventas",
      stack: [
        "JavaScript (SPA)",
        "PWA",
        "Node.js",
        "Express",
        "MongoDB",
        "Mongoose",
        "express-session",
        "bcryptjs",
        "Sharp",
        "Render"
      ],
      summary:
        "Dashboard operativo en tiempo real para seguimiento de ventas por hora, auditoría de tickets y consolidación ejecutiva por turno.",
      caseStudy: {
        role: "Análisis operativo, desarrollo full-stack y puesta en marcha",
        status: "Uso interno corporativo — Vista controlada con cifras simuladas",
        privacyNote:
          "No se exponen nombres de sucursales, personal, ventas reales ni credenciales internas. Las cifras, gráficas y registros de auditoría en la vista previa son 100% sintéticos.",
        problem:
          "Los cortes de ventas extraordinarias y tickets se consolidaban manualmente al final del turno, provocando retrasos en la visibilidad gerencial y discrepancias al auditar incidencias.",
        solution:
          "Desarrollé una SPA modular con backend REST en Node.js/Express y MongoDB. Permite registrar operaciones por hora, visualizar picos de demanda por turno y auditar tickets extraordinarios con sesiones protegidas y optimización de imágenes (Sharp).",
        highlights: [
          "Tablero comparativo por sucursal y turno con detección de hora pico y ticket promedio.",
          "Módulo de auditoría de ventas extraordinarias y tickets con control de estados.",
          "Autenticación con sesiones seguras (express-session + MongoDB) y hash bcryptjs.",
          "Despliegue en Render y soporte de instalación móvil como PWA."
        ]
      }
    },
    {
      id: "limpieza",
      num: "03",
      year: "2026",
      title: "Control de Limpieza e Inspección",
      shortTitle: "Limpieza e Inspección",
      context: "Plataforma operativa · Evidencia por turno",
      badge: "Roles Empleado / Líder",
      sandboxUrl: "sandbox://inspeccion-turno.local/checklist",
      stack: [
        "HTML5",
        "CSS3",
        "JavaScript Modular",
        "PWA",
        "Procesamiento en cliente",
        "Cloudflare Workers"
      ],
      summary:
        "Sistema digital para asignación, ejecución y validación de tareas de limpieza y mantenimiento por turno con evidencia verificable.",
      caseStudy: {
        role: "Diseño de flujo operativo, desarrollo web y despliegue en edge",
        status: "Uso interno operativo — Vista controlada con tareas de ejemplo",
        privacyNote:
          "Se reemplazaron los checklists, horarios, nombres de responsables y fotografías reales por tareas y tarjetas simuladas para mantener la privacidad operativa.",
        problem:
          "El seguimiento de limpieza y mantenimiento en papel dificultaba comprobar qué tareas se completaron en cada turno y no dejaba trazabilidad clara para la supervisión.",
        solution:
          "Implementé una aplicación web ligera servida en Cloudflare Workers con vistas separadas para Empleado y Líder. El empleado marca avances y prepara evidencia optimizada desde el cliente; el líder audita el cumplimiento y aprueba o devuelve observaciones.",
        highlights: [
          "Separación clara entre Vista Empleado (ejecución) y Vista Líder (auditoría).",
          "Barra de cumplimiento en tiempo real calculada por turno y registro horario.",
          "Procesamiento de imagen del lado del cliente para reducir peso antes del envío.",
          "Interfaz rápida y tolerante a pantallas móviles en operación diaria."
        ]
      }
    }
  ],

  experience: [
    {
      period: "Jun 2026 – Presente",
      duration: "Actual",
      role: "Gerente de Sucursales / Operaciones y Digitalización",
      org: "Ciber i24h",
      bullets: [
        "Liderazgo y supervisión integral de sucursales: coordinación de turnos, atención a usuarios y cumplimiento administrativo.",
        "Diseño y despliegue de plataforma web interna con dashboard interactivo para registro, auditoría y control de ventas por hora y tickets.",
        "Desarrollo de sistema digital de inspección, limpieza y mantenimiento por turno con trazabilidad operativa.",
        "Digitalización de reportes ejecutivos a gerencia, reduciendo tiempos de consolidación y errores de captura manual.",
        "Soporte técnico y mantenimiento correctivo en redes locales, terminales de cómputo y estaciones de trabajo."
      ],
      tags: ["Operaciones", "OpsControl", "Limpieza PWA", "Node.js", "MongoDB", "Cloudflare Workers"]
    },
    {
      period: "Feb 2025 – Ene 2026",
      duration: "12 meses",
      role: "Analista de Datos y Automatización Jr.",
      org: "Bosch Rexroth",
      bullets: [
        "Implementación de bots y flujos en Microsoft Power Automate para gestión y control de cursos internos, eliminando tareas repetitivas.",
        "Diseño de dashboards en Excel avanzado (tablas dinámicas, segmentación y macros/VBA) para monitoreo de KPIs del área.",
        "Limpieza, depuración y modelado de datos para garantizar integridad en reportes y métricas operativas.",
        "Colaboración multidisciplinaria bajo marcos ágiles (Scrum/Kanban) para la digitalización de procesos internos."
      ],
      tags: ["Power Automate", "Excel / VBA", "Power Query", "KPIs", "Scrum / Kanban"]
    },
    {
      period: "Ene 2024 – Abr 2024",
      duration: "4 meses · Prácticas",
      role: "Prácticas de Sistemas — Soporte TI & Desarrollo",
      org: "Torre Administrativa de Santa Catarina",
      bullets: [
        "Soporte técnico e infraestructura TI en sitio: desde cableado estructurado hasta instalación y configuración de cámaras de seguridad (CCTV), red local y equipos de cómputo.",
        "Desarrollo de un sistema web de inventarios (HTML, CSS, JavaScript, PHP, MySQL) para control y trazabilidad de equipos del área de soporte."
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

  capabilities: [
    {
      index: "01 / FRONTEND & UI",
      title: "Interfaces & PWA",
      items: [
        "React",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5 & CSS3",
        "Tailwind CSS",
        "Progressive Web Apps (PWA)",
        "Diseño responsivo y accesible"
      ]
    },
    {
      index: "02 / BACKEND & DATOS",
      title: "APIs & Persistencia",
      items: [
        "Node.js & Express",
        "PHP",
        "Supabase (PostgreSQL)",
        "MongoDB & Mongoose",
        "MySQL",
        "Dexie.js / IndexedDB",
        "APIs REST & WebSockets"
      ]
    },
    {
      index: "03 / AUTOMATIZACIÓN & BI",
      title: "Procesos & Métricas",
      items: [
        "Microsoft Power Automate",
        "Excel Avanzado (Macros/VBA)",
        "Power Query",
        "Tablas dinámicas & KPIs",
        "Limpieza y modelado de datos",
        "Reportes ejecutivos"
      ]
    },
    {
      index: "04 / INFRAESTRUCTURA & TI",
      title: "Despliegue & Soporte",
      items: [
        "Cloudflare Workers",
        "Render & Docker",
        "Git & GitHub",
        "Redes locales",
        "Cableado estructurado",
        "Configuración CCTV",
        "Scrum / Kanban"
      ]
    }
  ],

  /* Datasets estrictamente sintéticos para las 3 vistas controladas */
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
