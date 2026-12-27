/**
 * EXACT GrayCursor + Ink Canvas + PropagandeHeadingFX (water sprinkles / granular erosion)
 * + createForwardDeck matching abilash-portfolio.onrender.com verbatim.
 */

export function initCustomCursor() {
  const isFine = window.matchMedia("(pointer: fine)").matches;
  const cursor = document.getElementById("custom-cursor");
  const swatchDot = document.getElementById("swatch-dot");
  const swatchHex = document.getElementById("swatch-hex");
  if (!isFine || !cursor) return;

  document.documentElement.classList.add("has-cursor");

  const portraitPalette = ["#846168", "#FF3B12", "#F1EEE6", "#3C1B18", "#171615", "#D42604"];

  function setTool(target, y) {
    if (!target || !target.closest) return;
    if (target.closest("input, textarea")) {
      cursor.setAttribute("data-tool", "none");
      return;
    }
    const dropZone = target.closest("[data-cursor-theme='drop']");
    if (dropZone) {
      cursor.setAttribute("data-tool", "drop");
      if (dropZone.id === "portrait-frame") {
        const r = dropZone.getBoundingClientRect();
        const idx = Math.max(0, Math.min(portraitPalette.length - 1, Math.floor(((y - r.top) / Math.max(1, r.height)) * portraitPalette.length)));
        const hex = portraitPalette[idx];
        if (swatchDot) swatchDot.style.background = hex;
        if (swatchHex) swatchHex.textContent = hex;
      }
      return;
    }
    if (target.closest("a, button, [role='button'], [role='tab'], .roll-cell, .deck-dot")) {
      cursor.setAttribute("data-tool", "add");
      return;
    }
    cursor.setAttribute("data-tool", "pen");
  }

  window.addEventListener("pointermove", (e) => {
    cursor.classList.add("is-on");
    cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    setTool(e.target, e.clientY);
  });

  document.addEventListener("pointerleave", () => {
    cursor.classList.remove("is-on");
  });

  window.__setCursorSwatch = (hex) => {
    if (!hex) return;
    const upper = hex.toUpperCase();
    if (swatchDot) swatchDot.style.background = upper;
    if (swatchHex) swatchHex.textContent = upper;
  };
}

export function initInkTrailCanvas() {
  const canvas = document.getElementById("ink-canvas");
  if (!canvas || !window.matchMedia("(pointer: fine)").matches) return;

  const ctx = canvas.getContext("2d");
  const MAX_PTS = 160;
  const TRAIL_LIFE = 520;
  const trail = [];
  const anchors = [];
  const rings = []; // max 3 active, 900ms total lifetime
  let lastAnchorX = -999;
  let lastAnchorY = -999;
  let w = window.innerWidth;
  let h = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }

  window.addEventListener("pointermove", (e) => {
    const now = performance.now();
    trail.push({ x: e.clientX, y: e.clientY, t: now });
    if (trail.length > MAX_PTS) trail.shift();

    if (Math.hypot(e.clientX - lastAnchorX, e.clientY - lastAnchorY) >= 72) {
      anchors.push({ x: e.clientX, y: e.clientY, t: now });
      lastAnchorX = e.clientX;
      lastAnchorY = e.clientY;
    }
  });

  // Exact GrayCursor.js tap/click ring burst (max 3 active)
  window.addEventListener("pointerdown", (e) => {
    rings.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    if (rings.length > 3) rings.shift();
  });

  window.addEventListener("resize", resize);
  resize();

  function tick(now) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    while (trail.length && now - trail[0].t > TRAIL_LIFE) trail.shift();
    while (anchors.length && now - anchors[0].t > TRAIL_LIFE) anchors.shift();
    while (rings.length && now - rings[0].t > 900) rings.shift();

    // Pen quadratic-Bezier move trail
    if (trail.length > 2) {
      for (let i = 1; i < trail.length - 1; i++) {
        const prev = trail[i - 1];
        const cur = trail[i];
        const next = trail[i + 1];
        const age = Math.min(1, (now - cur.t) / TRAIL_LIFE);
        const mx1 = (prev.x + cur.x) * 0.5;
        const my1 = (prev.y + cur.y) * 0.5;
        const mx2 = (cur.x + next.x) * 0.5;
        const my2 = (cur.y + next.y) * 0.5;

        ctx.beginPath();
        ctx.moveTo(mx1, my1);
        ctx.quadraticCurveTo(cur.x, cur.y, mx2, my2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${((1 - age) * 0.9).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // 44px tangent handle (±22px) with r=2.4 endpoint dots on newest node
      const last = trail[trail.length - 1];
      const prev = trail[Math.max(0, trail.length - 3)];
      const dx = last.x - prev.x;
      const dy = last.y - prev.y;
      const d = Math.hypot(dx, dy) || 1;
      const age = Math.min(1, (now - last.t) / TRAIL_LIFE);
      const alpha = (1 - age) * 0.85;
      const hx1 = last.x - (dx / d) * 22;
      const hy1 = last.y - (dy / d) * 22;
      const hx2 = last.x + (dx / d) * 22;
      const hy2 = last.y + (dy / d) * 22;

      ctx.beginPath();
      ctx.moveTo(hx1, hy1);
      ctx.lineTo(hx2, hy2);
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      [
        [hx1, hy1],
        [hx2, hy2]
      ].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      });
    }

    // 6x6 anchor squares every 72px (#000 fill + white stroke)
    anchors.forEach((a) => {
      const age = Math.min(1, (now - a.t) / TRAIL_LIFE);
      const alpha = 1 - age;
      ctx.fillStyle = "#000000";
      ctx.fillRect(a.x - 3, a.y - 3, 6, 6);
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(a.x - 3, a.y - 3, 6, 6);
    });

    // Exact click/tap effect: shrinking center dot + 2 staggered expanding rings!
    rings.forEach((r) => {
      const elapsed = now - r.t;

      // Shrinking center dot (elapsed < 380ms)
      if (elapsed < 380) {
        const dt = elapsed / 380;
        const rad = 10 * Math.pow(1 - dt, 2);
        if (rad > 0.2) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${(1 - dt).toFixed(3)})`;
          ctx.fill();
        }
      }

      // 2 staggered expanding rings (delay 0 / scale 1.0 & delay 90 / scale 0.56, dur 760ms)
      [
        { delay: 0, scale: 1.0 },
        { delay: 90, scale: 0.56 }
      ].forEach(({ delay, scale }) => {
        const local = elapsed - delay;
        if (local <= 0 || local > 760) return;
        const a = local / 760;
        const ease = 1 - Math.pow(1 - a, 4);
        const radius = 6 + 175 * scale * ease;
        const alpha = (1 - a) * 0.95;
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 3.2 - 2.6 * a;
        ctx.stroke();
      });
    });

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/**
 * EXACT PropagandeHeadingFX ("water sprinkles" dual radial mask + SVG turbulence displacement)
 */
export function initGranularHeadings() {
  const turbEl = document.getElementById("prop-turb");
  const dispEl = document.getElementById("prop-disp");
  const headings = Array.from(document.querySelectorAll(".propagande-heading"));
  if (!headings.length) return;

  const states = [];
  let running = false;

  headings.forEach((heading) => {
    const chars = [];
    const walker = (node) => {
      if (node.nodeType === Node.ELEMENT_NODE && node.classList.contains("sig-inline")) return;
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (!text.trim()) return;
        const frag = document.createDocumentFragment();
        text.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            frag.appendChild(document.createTextNode(tok));
          } else {
            const word = document.createElement("span");
            word.className = "prop-word";
            Array.from(tok).forEach((ch) => {
              const sp = document.createElement("span");
              sp.className = "prop-char";
              sp.textContent = ch;
              word.appendChild(sp);
              chars.push({ el: sp, energy: 0, dx: 0, dy: 0 });
            });
            frag.appendChild(word);
          }
        });
        node.replaceWith(frag);
        return;
      }
      Array.from(node.childNodes).forEach(walker);
    };
    Array.from(heading.childNodes).forEach(walker);
    states.push({ heading, chars });
  });

  function step() {
    let maxEnergy = 0;

    states.forEach((hs) => {
      let anyActive = false;
      hs.chars.forEach((st) => {
        if (st.energy <= 0.004) {
          if (st.energy !== 0) {
            st.energy = 0;
            st.dx = 0;
            st.dy = 0;
            st.el.style.transform = "";
            st.el.style.opacity = "";
            st.el.classList.remove("is-pinched");
          }
          return;
        }

        st.energy *= 0.91;
        st.dx *= 0.9;
        st.dy *= 0.9;

        const e = st.energy;
        if (e > maxEnergy) maxEnergy = e;
        if (e > 0.06) anyActive = true;

        st.el.classList.toggle("is-pinched", e > 0.12);
        const scaleX = 1 + e * 0.14;
        const scaleY = 1 - e * 0.12;
        const opacity = 1 - e * 0.52;
        st.el.style.transform = `translate3d(${st.dx.toFixed(1)}px, ${st.dy.toFixed(1)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
        st.el.style.opacity = opacity.toFixed(3);
      });

      hs.heading.classList.toggle("is-eroding", anyActive);
    });

    if (dispEl) {
      dispEl.setAttribute("scale", (maxEnergy * 18).toFixed(2));
    }
    if (turbEl && maxEnergy > 0.05) {
      const bf = 0.055 + maxEnergy * 0.05;
      turbEl.setAttribute("baseFrequency", `${bf.toFixed(4)} ${(bf * 1.25).toFixed(4)}`);
    }

    if (maxEnergy > 0.005) {
      requestAnimationFrame(step);
    } else {
      running = false;
      if (dispEl) dispEl.setAttribute("scale", "0");
    }
  }

  window.addEventListener("pointermove", (e) => {
    const mx = e.clientX;
    const my = e.clientY;
    let touched = false;

    states.forEach((hs) => {
      const hr = hs.heading.getBoundingClientRect();
      if (mx < hr.left - 120 || mx > hr.right + 120 || my < hr.top - 120 || my > hr.bottom + 120) return;

      hs.chars.forEach((st) => {
        const r = st.el.getBoundingClientRect();
        const cx = r.left + r.width * 0.5;
        const cy = r.top + r.height * 0.5;
        const dist = Math.hypot(mx - cx, my - cy);
        if (dist < 105) {
          const strength = 1 - dist / 105;
          st.energy = Math.max(st.energy, strength);
          st.dx = (mx - cx) * 0.16 * strength;
          st.dy = (my - cy) * 0.16 * strength;
          touched = true;
        }
      });
    });

    if (touched && !running) {
      running = true;
      requestAnimationFrame(step);
    }
  });
}

/**
 * EXACT createForwardDeck controller for Skills & Certifications sections.
 */
export function initForwardDeck({ sectionId, stageId, counterId, dotsId, items, theme = "dark" }) {
  const section = document.getElementById(sectionId);
  const stage = document.getElementById(stageId);
  const counter = document.getElementById(counterId);
  const dotsWrap = document.getElementById(dotsId);
  if (!section || !stage || !items?.length) return;

  const n = items.length;
  const isBeige = theme === "light";

  stage.innerHTML = items
    .map(
      (item, idx) => `
      <article class="z-card ${isBeige ? "z-card-beige" : ""}" data-idx="${idx}">
        <span class="mono-tag z-layer-tag">${item.kicker}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        ${item.pills?.length ? `<div class="z-pills">${item.pills.map((p) => `<span>${p}</span>`).join("")}</div>` : ""}
        ${
          typeof item.score === "number"
            ? `<div class="cert-score-wrap">
                 <div class="cert-score-bar"><div class="cert-score-fill" style="width:${item.score}%"></div></div>
                 <span class="cert-score-val">${item.scoreLabel}</span>
               </div>`
            : ""
        }
      </article>
    `
    )
    .join("");

  const cards = Array.from(stage.querySelectorAll(".z-card"));
  const dots = [];

  if (dotsWrap) {
    dotsWrap.innerHTML = items
      .map(
        (_, i) =>
          `<button type="button" class="deck-dot ${i === 0 ? "is-active" : ""}" role="tab" aria-label="Jump to item ${i + 1}" aria-selected="${i === 0}">${String(i + 1).padStart(2, "0")}</button>`
      )
      .join("");
    dotsWrap.querySelectorAll(".deck-dot").forEach((dot, idx) => {
      dots.push(dot);
      dot.addEventListener("click", () => {
        const rect = section.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const travel = Math.max(1, section.offsetHeight - window.innerHeight);
        const ratio = n > 1 ? idx / (n - 1) : 0;
        window.scrollTo({ top: top + travel * ratio, behavior: "smooth" });
      });
    });
  }

  let activeIdx = -1;

  function update() {
    const rect = section.getBoundingClientRect();
    const travel = Math.max(1, section.offsetHeight - window.innerHeight);
    const p = Math.max(0, Math.min(1, -rect.top / travel));
    const floatPos = p * (n - 1);
    const focusIdx = Math.max(0, Math.min(n - 1, Math.round(floatPos)));

    if (focusIdx !== activeIdx) {
      activeIdx = focusIdx;
      if (counter) {
        counter.textContent = `${String(focusIdx + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
      }
      dots.forEach((d, i) => {
        d.classList.toggle("is-active", i === focusIdx);
        d.setAttribute("aria-selected", String(i === focusIdx));
      });
    }

    cards.forEach((card, i) => {
      const delta = floatPos - i;
      const absD = Math.abs(delta);

      if (absD > 1.35) {
        card.style.visibility = "hidden";
        card.style.opacity = "0";
        card.classList.remove("is-focus");
        return;
      }

      card.style.visibility = "visible";
      const sideSign = i % 2 === 0 ? -1 : 1;
      const zPx = delta < 0 ? delta * 460 : delta * 320;
      const xPx = delta < 0 ? sideSign * absD * 70 : sideSign * delta * 180;
      const scale = delta < 0 ? Math.max(0.65, 1 + delta * 0.25) : 1 + delta * 0.22;
      const opacity = Math.max(0, 1 - Math.pow(absD / 0.85, 1.7));

      card.style.transform = `translate3d(${xPx.toFixed(1)}px, 0px, ${zPx.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      card.classList.toggle("is-focus", absD < 0.42);
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}
