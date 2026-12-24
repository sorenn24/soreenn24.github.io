# Portafolio — Soren Villagomez (`sorenn24`)

Portafolio web minimalista de estilo editorial suizo, hecho en **HTML, CSS y JavaScript puro** (sin paso de compilación), listo para publicarse en **GitHub Pages**.

## Características principales
- **Vistas controladas interactivas** con datos 100% ficticios para proteger información real de clientes y operación:
  1. `01` **Sistema POS e Inventario** (búsqueda, escaneo simulado de código, carrito interactivo, modo offline-first y cobro simulado).
  2. `02` **OpsControl — Ventas por Hora** (selector de sucursal y turno, gráfica horaria clicable, KPIs dinámicos y auditoría de tickets).
  3. `03` **Control de Limpieza e Inspección** (cambio entre Vista Empleado y Vista Líder, checklist con progreso en tiempo real y revisión de evidencia).
- **Trayectoria completa** incluyendo **Ciber i24h**, **Bosch Rexroth** y las prácticas de sistemas en la **Torre Administrativa de Santa Catarina** (soporte TI, cableado, CCTV y sistema de inventarios).
- **Tema claro archival** por defecto y **modo estudio oscuro** persistente.
- **Rutas relativas (`./`)** y scripts diferidos clásicos: funciona en cualquier subruta de GitHub Pages e incluso abriendo `index.html` directamente.

## Estructura
```text
├── index.html          # Estructura semántica y SEO
├── css/styles.css      # Tokens de diseño, retícula editorial y sandboxes
└── js/
    ├── data.js         # Contenido editable y datasets ficticios
    ├── sandboxes.js    # Lógica interactiva de las 3 vistas controladas
    └── main.js         # Tema, reloj Monterrey, drawer de caso de estudio y navegación
```

## Cómo editar contenido
Todo el texto de proyectos, experiencia, educación, idiomas, capacidades y datos de prueba vive en `js/data.js`.

## Publicación en GitHub Pages
- Para la URL raíz limpia `https://sorenn24.github.io/`, el repositorio debe llamarse **`sorenn24.github.io`** (una sola `e`).
- También funciona si se publica en tu repositorio actual `soreenn24.github.io` (`https://sorenn24.github.io/soreenn24.github.io/`) porque todas las rutas son relativas.
- En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/ (root)`)**.
