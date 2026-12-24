/* ==========================================================================
   Carrusel 3D WebGL con Three.js — Capturas reales de producción
   Carga los PNG reales de ./assets/projects/ con shader GLSL de ondas,
   esquinas redondeadas SDF y sutil aberración cromática al arrastrar.
   Incluye fallback CSS 3D automático si WebGL no está disponible.
   ========================================================================== */

(function () {
  function initCarousel(stageEl, projects, onChange) {
    const total = projects.length;
    let activeIdx = 0;

    function notify(idx) {
      activeIdx = ((idx % total) + total) % total;
      onChange(activeIdx);
    }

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
      return initCssFallback(stageEl, projects, notify);
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    stageEl.innerHTML = "";
    stageEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.z = 5.35;

    const vertexShader = `
      uniform float uTime;
      uniform float uVelocity;
      uniform float uFocus;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 pos = position;
        float wave = sin(uv.x * 4.5 + uTime * 2.0) * 0.025 * (1.0 - uFocus * 0.45);
        float dragBend = sin(uv.y * 3.14159) * uVelocity * 0.34;
        float edgeCurve = pow(abs(uv.x - 0.5) * 2.0, 2.0) * abs(uVelocity) * 0.16;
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

        float ca = uShift * 0.007;
        vec4 tR = texture2D(uTexture, vUv + vec2(ca, 0.0));
        vec4 tG = texture2D(uTexture, vUv);
        vec4 tB = texture2D(uTexture, vUv - vec2(ca, 0.0));
        vec3 color = vec3(tR.r, tG.g, tB.b) * uDim;

        float border = smoothstep(-0.012, -0.002, dist) * (1.0 - smoothstep(-0.002, 0.004, dist));
        color += vec3(0.93, 0.96, 0.95) * border * 0.12 * uDim;

        gl_FragColor = vec4(color, mask * uAlpha);
      }
    `;

    const aspect = 1280 / 800; // 16:10 real screenshot ratio
    const planeW = 3.92;
    const planeH = planeW / aspect;
    const geo = new THREE.PlaneGeometry(planeW, planeH, 36, 24);
    const loader = new THREE.TextureLoader();

    const meshes = projects.map((project, idx) => {
      const tex = loader.load(project.cover);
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
      camera.position.z = w < 640 ? 6.35 : 5.35;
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
    const spacing = 4.42;

    function goTo(index) {
      const normalized = ((index % total) + total) % total;
      if (total <= 2) {
        targetOffset = normalized;
        notify(normalized);
        return;
      }
      let delta = normalized - (((Math.round(targetOffset) % total) + total) % total);
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      targetOffset += delta;
      notify(normalized);
    }

    function next() {
      if (total <= 2) {
        goTo(activeIdx + 1);
        return;
      }
      targetOffset += 1;
      notify(Math.round(targetOffset));
    }

    function prev() {
      if (total <= 2) {
        goTo(activeIdx - 1);
        return;
      }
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
      const nextVal = dragStartOffset - dx / sensitivity;
      targetOffset = total <= 2 ? Math.max(-0.25, Math.min(total - 0.75, nextVal)) : nextVal;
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
      const snapped = total <= 2
        ? Math.max(0, Math.min(total - 1, Math.round(targetOffset)))
        : Math.round(targetOffset);
      targetOffset = snapped;
      notify(snapped);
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
        let diff = i - currentOffset;
        if (total > 2) {
          while (diff > total / 2) diff -= total;
          while (diff < -total / 2) diff += total;
        }

        const absD = Math.abs(diff);
        const focus = Math.max(0, 1 - absD);

        mesh.position.x = diff * spacing;
        mesh.position.z = -absD * 1.15;
        mesh.rotation.y = -diff * 0.25;
        const scale = 1 - Math.min(absD, 1.5) * 0.14;
        mesh.scale.set(scale, scale, 1);

        const u = mesh.material.uniforms;
        u.uTime.value = t;
        u.uVelocity.value = Math.max(-0.55, Math.min(0.55, velocity * 7.2));
        u.uShift.value = Math.min(1.6, Math.abs(velocity) * 26);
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

  function initCssFallback(stageEl, projects, notify) {
    stageEl.innerHTML = `<div class="css-carousel">${projects
      .map(
        (p, i) => `
        <div class="css-slide" data-slide-idx="${i}">
          <img src="${p.cover}" alt="Captura real de ${p.title}">
        </div>`
      )
      .join("")}</div>`;

    const slides = Array.from(stageEl.querySelectorAll(".css-slide"));
    const total = slides.length;
    let active = 0;

    function layout() {
      slides.forEach((el, i) => {
        let diff = i - active;
        if (total > 2) {
          if (diff > total / 2) diff -= total;
          if (diff < -total / 2) diff += total;
        }
        el.style.transform = `translateX(${diff * 68}%) scale(${diff === 0 ? 1 : 0.82})`;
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

    const next = () => { active = (active + 1) % total; layout(); notify(active); };
    const prev = () => { active = (active - 1 + total) % total; layout(); notify(active); };
    const goTo = (i) => { active = ((i % total) + total) % total; layout(); notify(active); };

    layout();
    notify(0);
    return { next, prev, goTo, getActive: () => active, destroy() {} };
  }

  window.PORTFOLIO_CAROUSEL = { init: initCarousel };
})();
