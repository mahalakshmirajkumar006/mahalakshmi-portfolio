/**
 * EXACT Three.js r170 Tilted Helical Cylinder Paper Roll (matching abilash-portfolio PaperRollStage.js)
 * - PerspectiveCamera(64, aspect, 0.1, 30) at (0, 0, 2.35)
 * - PlaneGeometry(1.18, 0.74, 36, 24) matching 1024x640 CanvasTexture
 * - Exact GLSL helical curl (uLead=0.88, uRadius=0.92, uStep=1.38, uFlatScale=1.48)
 * - Left-to-right hover peel wave + matte dark backface (tex.rgb * 0.15) + uDim=0.36
 */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uVelocity;
  uniform float uLead;
  uniform float uRadius;
  uniform float uOffset;
  uniform float uHover;
  uniform float uFlatScale;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    float along = position.x + uOffset + uVelocity * 0.22 * pow(position.x * 2.0, 2.0);
    float rWave = uRadius + sin(uTime * 1.7 + along * 3.4) * 0.025 + abs(uVelocity) * 0.035;
    float axial = along * cos(uLead) - position.y * sin(uLead);
    float around = along * sin(uLead) + position.y * cos(uLead);
    float angle = around / rWave;
    vec3 rolled = vec3(axial, sin(angle) * rWave, cos(angle) * rWave - rWave * 0.45);

    float peel = smoothstep(0.0, 1.0, clamp(uHover * 1.45 - uv.x * 0.45, 0.0, 1.0));
    vec3 flatPos = vec3(position.x * uFlatScale, position.y * uFlatScale, 0.72);
    vec3 finalPos = mix(rolled, flatPos, peel);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(finalPos, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform float uDim;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (!gl_FrontFacing) {
      gl_FragColor = vec4(tex.rgb * 0.15, 1.0);
      return;
    }
    float brightness = mix(uDim, 1.0, max(uHover, 0.0));
    gl_FragColor = vec4(tex.rgb * brightness, 1.0);
  }
`;

function drawProjectTexture(canvas, item, idx, total) {
  const W = 1024;
  const H = 640;
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext("2d");
  const isBeige = idx % 2 === 1;

  // Base alternating dark (#141414) & beige (#f1eee6)
  c.fillStyle = isBeige ? "#f1eee6" : "#141414";
  c.fillRect(0, 0, W, H);

  // Outer 2px border inset 24px
  c.strokeStyle = isBeige ? "rgba(17,16,15,0.22)" : "rgba(241,238,230,0.22)";
  c.lineWidth = 2;
  c.strokeRect(24, 24, W - 48, H - 48);

  // Top vermilion accent bar (48, 52, 84, 5)
  c.fillStyle = "#ff3b12";
  c.fillRect(48, 52, 84, 5);

  // Status label (Chillax 18px)
  c.fillStyle = isBeige ? "#11100f" : "#f1eee6";
  c.font = '500 18px "Chillax", sans-serif';
  c.fillText(`${String(idx + 1).padStart(2, "0")} / 0${total}  ·  ${item.year}`, 152, 61);

  // Right patent/project code
  c.textAlign = "right";
  c.fillStyle = isBeige ? "#66625b" : "#aaa79f";
  c.font = '500 15px "JetBrains Mono", monospace';
  c.fillText(item.label, W - 48, 60);
  c.textAlign = "left";

  // Monumental Kenoky Title (66px, adaptive for long names)
  c.fillStyle = isBeige ? "#11100f" : "#f1eee6";
  const titleSize = item.shortTitle.length > 18 ? 52 : 66;
  c.font = `300 ${titleSize}px "Kenoky", Georgia, serif`;
  c.fillText(item.shortTitle.toUpperCase(), 48, 152);

  // Red Coffekan Subtitle (36px)
  c.fillStyle = isBeige ? "#d42604" : "#ff3b12";
  c.font = '400 34px "Coffekan", cursive, serif';
  c.fillText(item.subtitle, 48, 206);

  // Divider hairline
  c.strokeStyle = isBeige ? "rgba(17,16,15,0.16)" : "rgba(241,238,230,0.16)";
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(48, 240);
  c.lineTo(W - 48, 240);
  c.stroke();

  // Left 560x270 box with 8px red left stripe
  const bx = 48;
  const by = 276;
  const bw = 560;
  const bh = 270;
  c.fillStyle = isBeige ? "rgba(17,16,15,0.04)" : "rgba(241,238,230,0.04)";
  c.fillRect(bx, by, bw, bh);
  c.strokeStyle = isBeige ? "rgba(17,16,15,0.18)" : "rgba(241,238,230,0.18)";
  c.lineWidth = 1.5;
  c.strokeRect(bx, by, bw, bh);
  c.fillStyle = "#ff3b12";
  c.fillRect(bx, by, 8, bh);

  c.save();
  c.beginPath();
  c.rect(bx + 12, by + 12, bw - 24, bh - 24);
  c.clip();

  c.fillStyle = isBeige ? "#d42604" : "#ff3b12";
  c.font = '600 13px "JetBrains Mono", monospace';
  c.fillText("STACK ARCHITECTURE", bx + 28, by + 38);

  // Wrap domain stack cleanly inside left box width (zero bleed into INTERACTION box!)
  c.fillStyle = isBeige ? "#11100f" : "#f1eee6";
  c.font = '500 19px "Chillax", sans-serif';
  const stackLine = item.domain.slice(0, 4).join("  ·  ");
  const stackWords = stackLine.split(" ");
  let sLine = "";
  let sY = by + 80;
  let sLines = 0;
  for (let i = 0; i < stackWords.length; i++) {
    const test = sLine ? `${sLine} ${stackWords[i]}` : stackWords[i];
    if (c.measureText(test).width > bw - 56 && sLine) {
      c.fillText(sLine, bx + 28, sY);
      sLine = stackWords[i];
      sY += 28;
      sLines++;
      if (sLines >= 2) break;
    } else {
      sLine = test;
    }
  }
  if (sLine && sLines < 2) c.fillText(sLine, bx + 28, sY);

  c.fillStyle = isBeige ? "#4a4640" : "#aaa79f";
  c.font = '400 16.5px "Chillax", sans-serif';
  const hlStartY = Math.max(by + 150, sY + 42);
  item.highlights.slice(0, 2).forEach((hl, i) => {
    const maxChars = 48;
    const line = hl.length > maxChars ? `${hl.slice(0, maxChars - 1)}…` : hl;
    c.fillText(`→  ${line}`, bx + 28, hlStartY + i * 38);
  });

  c.restore();

  // Two 344x126 right boxes
  const rx = 632;
  const rw = 344;
  const rh = 126;

  // Top right box
  c.fillStyle = isBeige ? "rgba(17,16,15,0.03)" : "rgba(241,238,230,0.03)";
  c.fillRect(rx, by, rw, rh);
  c.strokeStyle = isBeige ? "rgba(17,16,15,0.18)" : "rgba(241,238,230,0.18)";
  c.strokeRect(rx, by, rw, rh);
  c.fillStyle = isBeige ? "#66625b" : "#aaa79f";
  c.font = '500 12px "JetBrains Mono", monospace';
  c.fillText("INTERACTION", rx + 24, by + 38);
  c.fillStyle = isBeige ? "#11100f" : "#f1eee6";
  c.font = '500 17px "Chillax", sans-serif';
  c.fillText("HOVER TO PEEL ↗", rx + 24, by + 78);
  c.fillText("CLICK TO VIEW", rx + 24, by + 104);

  // Bottom right box — solid #ff3b12 [VIEW PROJECT]
  const by2 = by + rh + 18;
  c.fillStyle = "#ff3b12";
  c.fillRect(rx, by2, rw, rh);
  c.fillStyle = "#050505";
  c.font = '700 22px "Chillax", sans-serif';
  c.textAlign = "center";
  c.fillText("[VIEW PROJECT]", rx + rw / 2, by2 + rh / 2 + 8);
  c.textAlign = "left";
}

export function initPaperRoll({ sectionEl, canvas, items, onSelectProject }) {
  if (!sectionEl || !canvas || !items?.length) return;

  const catEl = document.getElementById("roll-active-cat");
  const titleEl = document.getElementById("roll-active-title");
  const counterEl = document.getElementById("roll-counter");
  const cellsWrap = document.getElementById("roll-cells");
  const viewBtn = document.getElementById("roll-view-btn");
  const marqueeTrack = document.getElementById("roll-marquee-track");

  const n = items.length;
  const uStep = 1.38;

  const cells = [];
  if (cellsWrap) {
    cellsWrap.innerHTML = items
      .map(
        (item, idx) =>
          `<button type="button" class="roll-cell ${idx === 0 ? "is-active" : ""}" role="tab" aria-label="Jump to ${item.title}" aria-selected="${idx === 0}"></button>`
      )
      .join("");
    cellsWrap.querySelectorAll(".roll-cell").forEach((btn, idx) => {
      cells.push(btn);
      btn.addEventListener("click", () => {
        const rect = sectionEl.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const travel = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
        const ratio = n > 1 ? idx / (n - 1) : 0;
        window.scrollTo({ top: sectionTop + travel * ratio, behavior: "smooth" });
      });
    });
  }

  let activeIdx = 0;
  viewBtn?.addEventListener("click", () => onSelectProject?.(items[activeIdx], activeIdx));

  // WebGLRenderer setup
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(64, 16 / 9, 0.1, 30);
  camera.position.set(0, 0, 2.35);

  const geo = new THREE.PlaneGeometry(1.18, 0.74, 36, 24);
  const sheetCanvases = items.map(() => document.createElement("canvas"));
  const textures = sheetCanvases.map((cv) => {
    const tex = new THREE.CanvasTexture(cv);
    tex.anisotropy = 4;
    return tex;
  });

  const redrawAllTextures = () => {
    items.forEach((item, idx) => {
      drawProjectTexture(sheetCanvases[idx], item, idx, n);
      textures[idx].needsUpdate = true;
    });
  };
  redrawAllTextures();

  // Re-draw once CDN fonts finish loading so Kenoky/Coffekan/Chillax render sharply inside 3D sheets
  if (document.fonts?.load) {
    Promise.allSettled([
      document.fonts.load('300 66px "Kenoky"'),
      document.fonts.load('400 34px "Coffekan"'),
      document.fonts.load('500 22px "Chillax"'),
      document.fonts.load('500 15px "JetBrains Mono"')
    ]).then(redrawAllTextures);
  }

  const meshes = items.map((item, idx) => {
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: textures[idx] },
        uTime: { value: 0 },
        uVelocity: { value: 0 },
        uLead: { value: 0.88 },
        uRadius: { value: 0.92 },
        uOffset: { value: idx * uStep },
        uHover: { value: 0 },
        uDim: { value: idx === 0 ? 1.0 : 0.36 },
        uFlatScale: { value: 1.48 }
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { idx };
    scene.add(mesh);
    return mesh;
  });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(-9, -9);
  let hoveredIdx = -1;
  let progress = 0;
  let targetProgress = 0;
  let lastProgress = 0;
  let velocity = 0;

  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    const w = Math.max(320, r.width);
    const h = Math.max(280, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = camera.aspect < 0.85 ? 2.9 : 2.35;
    camera.updateProjectionMatrix();
  }

  function updateHUD(idx) {
    if (idx === activeIdx) return;
    activeIdx = idx;
    const item = items[idx];
    if (catEl) catEl.textContent = `${item.code} / ${item.year}`;
    if (titleEl) titleEl.textContent = item.title;
    if (counterEl) counterEl.textContent = `${String(idx + 1).padStart(2, "0")}/${String(n).padStart(2, "0")}`;
    if (marqueeTrack) {
      const snippet = `${item.shortTitle.toUpperCase()} — ${item.subtitle.toUpperCase()} · ${item.domain.slice(0, 3).join(" · ").toUpperCase()} ·&nbsp;`;
      marqueeTrack.innerHTML = `<span>${snippet}</span><span>${snippet}</span>`;
    }
    cells.forEach((cell, i) => {
      cell.classList.toggle("is-active", i === idx);
      cell.setAttribute("aria-selected", String(i === idx));
    });
  }

  function onScroll() {
    const rect = sectionEl.getBoundingClientRect();
    const travel = Math.max(1, sectionEl.offsetHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, -rect.top / travel));
    targetProgress = p * (n - 1);
  }

  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  });

  canvas.addEventListener("pointerleave", () => {
    pointer.set(-9, -9);
    hoveredIdx = -1;
  });

  canvas.addEventListener("click", () => {
    const chosen = hoveredIdx >= 0 ? hoveredIdx : activeIdx;
    onSelectProject?.(items[chosen], chosen);
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", resize);

  resize();
  onScroll();
  activeIdx = -1;
  updateHUD(0);

  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();
    progress += (targetProgress - progress) * 0.11;
    const rawVel = progress - lastProgress;
    velocity += (rawVel - velocity) * 0.2;
    lastProgress = progress;

    const nearest = Math.max(0, Math.min(n - 1, Math.round(progress)));
    updateHUD(nearest);

    // Raycast hover for peel wave
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(meshes);
    hoveredIdx = hits.length ? hits[0].object.userData.idx : -1;

    if (hoveredIdx >= 0 && window.__setCursorSwatch) {
      window.__setCursorSwatch(hoveredIdx % 2 === 1 ? "#F1EEE6" : "#FF3B12");
    }

    meshes.forEach((mesh, idx) => {
      const u = mesh.material.uniforms;
      u.uTime.value = t;
      u.uVelocity.value = Math.max(-0.5, Math.min(0.5, velocity * 12));
      u.uOffset.value = (idx - progress) * uStep;

      const isHovered = hoveredIdx === idx;
      const hoverTarget = isHovered ? 1 : 0;
      u.uHover.value += (hoverTarget - u.uHover.value) * 0.1;

      const isFocused = idx === nearest;
      const dimTarget = hoveredIdx >= 0 ? (isHovered ? 1.0 : 0.36) : isFocused ? 1.0 : 0.36;
      u.uDim.value += (dimTarget - u.uDim.value) * 0.1;
    });

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}
