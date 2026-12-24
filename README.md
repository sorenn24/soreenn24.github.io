# Portafolio — Soren Villagomez (`sorenn24`)

Portafolio personal en **HTML, CSS, JavaScript y Three.js (WebGL)** listo para **GitHub Pages**.

## Características
- **Tema Grafito Esmeralda por defecto** (`#0b100e`) con interruptor a **modo claro menta-papel** (`#f2f5f3`) y acento esmeralda (`#10b981` / `#059669`).
- **Navbar flotante reactiva** que se transforma en una cápsula de cristal al hacer scroll.
- **18 Skills reales de CV** con iconos SVG a color + etiqueta **Explorando actualmente: Rust**.
- **Carrusel 3D WebGL con Three.js** que carga **capturas reales en alta resolución** (`1280×800`) de los **2 sistemas activos en operación** (**POS Abarrotes** y **Hub Operativo con Panel de Liderazgo**, en `./assets/projects/`), con shader GLSL de ondas y aberración cromática al arrastrar + fallback CSS 3D.
- **Galería real de capturas y arquitectura** en modal (navegación por miniaturas o flechas del teclado).
- **Demo real en vivo de POS Abarrotes** (`./demos/pos/`): build real compilado en React + TypeScript operando 100% offline con IndexedDB y datos semilla (`Admin: 1234` · `Cajero: 0000`), completamente aislado de Supabase.
- **Trayectoria completa** incluyendo **Ciber i24h**, **Bosch Rexroth** y prácticas de sistemas en la **Torre Administrativa de Santa Catarina**.

## Estructura
```text
├── index.html
├── css/styles.css
├── assets/projects/    # Capturas reales (1280×800 PNG) con datos de prueba
├── demos/pos/          # Build real offline-first de POS Abarrotes (sin .env)
└── js/
    ├── data.js         # Perfil, skills, proyectos, galerías y trayectoria
    ├── carousel3d.js   # Carrusel WebGL 3D (Three.js) con texturas reales
    └── main.js         # Tema, navbar scroll, galería modal y scroll-spy
```

## Publicación en GitHub Pages
Publicado en **`sorenn24/soreenn24.github.io`** (`main`): https://sorenn24.github.io/soreenn24.github.io/
