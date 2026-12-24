# Portafolio — Soren Villagomez (`sorenn24`)

Portafolio personal en **HTML, CSS, JavaScript y Three.js (WebGL)** sin paso de compilación, listo para **GitHub Pages**.

## Características
- **Tema Grafito Esmeralda por defecto** (`#0b100e`) con interruptor a **modo claro menta-papel** (`#f2f5f3`) y acento esmeralda (`#10b981` / `#059669`).
- **Navbar flotante reactiva** que se transforma en una cápsula de cristal al hacer scroll.
- **Chips `.glass-pill` especulares** con **18 skills reales** (`React`, `TypeScript`, `JavaScript`, `Python`, `Node.js`, `Express`, `React Native`, `TailwindCSS`, `Supabase`, `MongoDB`, `MySQL`, `PHP`, `HTML5`, `Docker`, `Git & GitHub`, `Cloudflare`, `Power Automate`, `Excel & VBA`) más etiqueta **Explorando actualmente: Rust**.
- **Carrusel 3D WebGL con Three.js** (shader GLSL con ondas y aberración cromática al arrastrar + mockups UI de alta resolución generados en canvas con datos ficticios + fallback CSS 3D).
- **Modal de vista controlada** con dos pestañas por proyecto: **Demo interactiva** (POS offline-first, OpsControl ventas por hora y Control de Limpieza por turno) y **Caso de estudio**.
- **Trayectoria completa** incluyendo **Ciber i24h**, **Bosch Rexroth** y las prácticas de sistemas en la **Torre Administrativa de Santa Catarina** (soporte TI, cableado estructurado, CCTV y sistema de inventarios).

## Estructura
```text
├── index.html          # Estructura semántica y modal
├── css/styles.css      # Sistema visual dark/light, glass-pill, timeline y sandboxes
└── js/
    ├── data.js         # Perfil, skills, proyectos, trayectoria y datos ficticios
    ├── carousel3d.js   # Mockups canvas 1200×760 y carrusel WebGL 3D (Three.js)
    ├── sandboxes.js    # Simuladores interactivos de los 3 sistemas
    └── main.js         # Tema, navbar scroll, modal, copia de correo y animaciones
```

## Publicación en GitHub Pages
Publicado en **`sorenn24/soreenn24.github.io`** (`main`): https://sorenn24.github.io/soreenn24.github.io/
