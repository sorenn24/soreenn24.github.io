/* ==========================================================================
   Fondo animado de galaxia — Soren Villagomez
   Canvas 2D ligero (no interfiere con WebGL/Three.js del carrusel) con 3 capas
   de estrellas iluminadas, nebulosas sutiles, parallax suave y estrellas
   fugaces ocasionales adaptadas a modo oscuro y modo claro.
   ========================================================================== */

(function () {
  function initGalaxy() {
    const canvas = document.getElementById("galaxy-bg");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isDark = document.documentElement.classList.contains("dark");
    let stars = [];
    let nebulae = [];
    let shootingStar = null;
    let nextShootAt = performance.now() + 3200 + Math.random() * 3200;
    let lastArea = 0;

    // Parallax suavizado por puntero
    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };

    const PALETTES = {
      dark: {
        nebulae: [
          { r: 16, g: 185, b: 129, a: 0.085 }, // emerald
          { r: 52, g: 211, b: 153, a: 0.05 },  // mint
          { r: 56, g: 189, b: 248, a: 0.05 }   // celestial cyan
        ],
        stars: [
          { r: 244, g: 250, b: 247, w: 0.58 }, // starlight white
          { r: 52, g: 211, b: 153, w: 0.16 },  // emerald
          { r: 110, g: 231, b: 183, w: 0.11 }, // mint
          { r: 186, g: 230, b: 253, w: 0.15 }  // cool cyan-white
        ],
        haloBoost: 1.0,
        flareAlpha: 0.72,
        shootHead: "rgba(244, 250, 247, 0.95)",
        shootMid: "rgba(52, 211, 153, 0.48)",
        shootTail: "rgba(16, 185, 129, 0)"
      },
      light: {
        nebulae: [
          { r: 5, g: 150, b: 105, a: 0.075 },  // luminous emerald mist
          { r: 13, g: 148, b: 136, a: 0.055 }, // soft teal
          { r: 14, g: 165, b: 233, a: 0.05 }   // sky glow
        ],
        stars: [
          { r: 5, g: 150, b: 105, w: 0.45 },   // deep emerald
          { r: 13, g: 148, b: 136, w: 0.25 },  // bright teal
          { r: 2, g: 132, b: 199, w: 0.20 },   // celestial blue
          { r: 217, g: 119, b: 6, w: 0.10 }    // warm amber-gold
        ],
        haloBoost: 0.34,
        flareAlpha: 0.58,
        shootHead: "rgba(5, 150, 105, 0.85)",
        shootMid: "rgba(13, 148, 136, 0.42)",
        shootTail: "rgba(14, 165, 233, 0)"
      }
    };

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function pickColorIndex() {
      // Guardamos un valor estable [0..1) por estrella para cambiar de paleta instantáneamente
      return Math.random();
    }

    function resolveColor(bucket, palette) {
      let acc = 0;
      for (let i = 0; i < palette.stars.length; i++) {
        acc += palette.stars[i].w;
        if (bucket <= acc) return palette.stars[i];
      }
      return palette.stars[0];
    }

    function seedGalaxy() {
      const count = Math.min(220, Math.max(95, Math.round((width * height) / 6800)));
      stars = [];

      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        let layer = 0;
        let radius = rand(0.55, 1.15);
        let speed = rand(0.06, 0.14);
        let depth = rand(0.18, 0.38);

        if (roll > 0.88) {
          layer = 2; // Cercanas / brillantes con destello en cruz
          radius = rand(1.9, 3.1);
          speed = rand(0.24, 0.42);
          depth = rand(0.75, 1.0);
        } else if (roll > 0.58) {
          layer = 1; // Medias con halo suave
          radius = rand(1.15, 2.0);
          speed = rand(0.14, 0.25);
          depth = rand(0.42, 0.72);
        }

        const angle = -0.35 + rand(-0.22, 0.22); // Deriva diagonal suave
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: radius,
          layer,
          depth,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - speed * 0.15,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: rand(0.0012, 0.0032),
          baseAlpha: layer === 2 ? rand(0.72, 1.0) : layer === 1 ? rand(0.52, 0.88) : rand(0.32, 0.72),
          colorBucket: pickColorIndex()
        });
      }

      // 3 nebulosas suaves dispuestas en banda diagonal
      nebulae = [
        {
          nx: 0.18,
          ny: 0.22,
          radiusFactor: 0.48,
          driftX: 0.018,
          driftY: 0.012,
          phase: 0.3,
          colorIdx: 0
        },
        {
          nx: 0.54,
          ny: 0.48,
          radiusFactor: 0.54,
          driftX: -0.015,
          driftY: 0.016,
          phase: 2.1,
          colorIdx: 1
        },
        {
          nx: 0.84,
          ny: 0.76,
          radiusFactor: 0.46,
          driftX: 0.014,
          driftY: -0.014,
          phase: 4.0,
          colorIdx: 2
        }
      ];
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      if (!stars.length || Math.abs(area - lastArea) / Math.max(1, lastArea) > 0.22) {
        lastArea = area;
        seedGalaxy();
      }
      if (prefersReducedMotion) drawFrame(performance.now());
    }

    function spawnShootingStar(now) {
      const fromTop = Math.random() < 0.65;
      const startX = fromTop ? rand(width * 0.1, width * 0.92) : rand(-40, width * 0.35);
      const startY = fromTop ? rand(-30, height * 0.28) : rand(height * 0.05, height * 0.45);
      const angle = rand(0.42, 0.72); // Diagonal hacia abajo-derecha
      const speed = rand(7.5, 11.5);
      const length = rand(95, 165);
      const life = rand(750, 1150);

      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: length,
        born: now,
        life
      };
      nextShootAt = now + 4500 + Math.random() * 3500;
    }

    function wrap(val, max) {
      const margin = 12;
      const span = max + margin * 2;
      return ((((val + margin) % span) + span) % span) - margin;
    }

    function drawNebulae(now, palette) {
      const t = prefersReducedMotion ? 0 : now * 0.00018;
      const maxDim = Math.max(width, height);

      for (let i = 0; i < nebulae.length; i++) {
        const n = nebulae[i];
        const col = palette.nebulae[n.colorIdx];
        const cx = (n.nx + Math.sin(t + n.phase) * n.driftX) * width + pointer.x * 6;
        const cy = (n.ny + Math.cos(t * 0.8 + n.phase) * n.driftY) * height + pointer.y * 6;
        const radius = maxDim * n.radiusFactor;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${col.r}, ${col.g}, ${col.b}, ${col.a})`);
        grad.addColorStop(0.55, `rgba(${col.r}, ${col.g}, ${col.b}, ${col.a * 0.35})`);
        grad.addColorStop(1, `rgba(${col.r}, ${col.g}, ${col.b}, 0)`);

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }
    }

    function drawStarFlare(x, y, size, col, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.moveTo(0, -size);
      ctx.lineTo(0, size);
      ctx.stroke();

      // Destello diagonal aún más fino
      const diag = size * 0.45;
      ctx.strokeStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${alpha * 0.55})`;
      ctx.beginPath();
      ctx.moveTo(-diag, -diag);
      ctx.lineTo(diag, diag);
      ctx.moveTo(-diag, diag);
      ctx.lineTo(diag, -diag);
      ctx.stroke();
      ctx.restore();
    }

    function drawFrame(now) {
      ctx.clearRect(0, 0, width, height);
      const palette = isDark ? PALETTES.dark : PALETTES.light;

      drawNebulae(now, palette);

      const scrollOffset = window.scrollY || 0;

      // Suavizar parallax del puntero
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.x = wrap(s.x + s.vx, width);
          s.y = wrap(s.y + s.vy, height);
        }

        const px = wrap(s.x + pointer.x * 14 * s.depth, width);
        const py = wrap(s.y + pointer.y * 14 * s.depth - scrollOffset * s.depth * 0.08, height);

        const twinkle = prefersReducedMotion
          ? 0.85
          : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(now * s.twinkleSpeed + s.phase));
        const alpha = Math.min(1, s.baseAlpha * twinkle);
        const col = resolveColor(s.colorBucket, palette);

        // Halo luminoso para estrellas medias y cercanas
        if (s.layer >= 1) {
          const haloR = s.layer === 2 ? s.r * 5.2 : s.r * 3.4;
          const haloAlpha = (s.layer === 2 ? 0.32 : 0.22) * palette.haloBoost * twinkle;
          const grad = ctx.createRadialGradient(px, py, 0, px, py, haloR);
          grad.addColorStop(0, `rgba(${col.r}, ${col.g}, ${col.b}, ${haloAlpha})`);
          grad.addColorStop(1, `rgba(${col.r}, ${col.g}, ${col.b}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Núcleo de la estrella
        const coreAlpha = isDark ? alpha : Math.min(0.92, alpha * 0.82);
        ctx.fillStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${coreAlpha})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();

        // Destello en cruz de 4 puntas en estrellas cercanas
        if (s.layer === 2) {
          const flareSize = s.r * (2.6 + twinkle * 2.2);
          drawStarFlare(px, py, flareSize, col, palette.flareAlpha * twinkle);
        }
      }

      // Estrella fugaz ocasional
      if (!prefersReducedMotion) {
        if (!shootingStar && now >= nextShootAt) {
          spawnShootingStar(now);
        }
        if (shootingStar) {
          const age = now - shootingStar.born;
          const progress = age / shootingStar.life;
          if (progress >= 1) {
            shootingStar = null;
          } else {
            shootingStar.x += shootingStar.vx;
            shootingStar.y += shootingStar.vy;
            const fade = Math.sin(progress * Math.PI);
            const norm = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
            const tailX = shootingStar.x - (shootingStar.vx / norm) * shootingStar.len;
            const tailY = shootingStar.y - (shootingStar.vy / norm) * shootingStar.len;

            ctx.save();
            ctx.globalAlpha = fade;
            const grad = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
            grad.addColorStop(0, palette.shootHead);
            grad.addColorStop(0.28, palette.shootMid);
            grad.addColorStop(1, palette.shootTail);

            ctx.strokeStyle = grad;
            ctx.lineWidth = isDark ? 1.8 : 1.5;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(shootingStar.x, shootingStar.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();

            ctx.fillStyle = palette.shootHead;
            ctx.beginPath();
            ctx.arc(shootingStar.x, shootingStar.y, isDark ? 2.0 : 1.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }
    }

    function loop(now) {
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (prefersReducedMotion) {
        drawFrame(performance.now());
        return;
      }
      if (rafId == null) rafId = requestAnimationFrame(loop);
    }

    function stop() {
      if (rafId != null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    // Seguimiento sutil del mouse para parallax
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!width || !height) return;
        pointer.targetX = (e.clientX / width - 0.5) * 2;
        pointer.targetY = (e.clientY / height - 0.5) * 2;
      },
      { passive: true }
    );

    window.addEventListener("resize", resize);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
      else start();
    });

    // Sincronización inmediata al alternar modo claro/oscuro
    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains("dark");
      if (nextDark !== isDark) {
        isDark = nextDark;
        if (prefersReducedMotion) drawFrame(performance.now());
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });

    resize();
    start();
  }

  document.addEventListener("DOMContentLoaded", initGalaxy);
})();
