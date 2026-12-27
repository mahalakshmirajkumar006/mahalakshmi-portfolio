/**
 * EXACT curvy red guiding thread matching abilash-portfolio.onrender.com ThreadSystem.js:
 * - 14 alternating left/right waypoints anchored to FULL-HEIGHT outer sections (never sticky children!)
 * - Exact cubic-Bezier swing formula (+/-180px desktop, +/-48px mobile)
 * - Pre-sampled 240-point LUT for ZERO-LAG instant scroll-synchronized stroke-dashoffset
 * - Docks cleanly into top center (M 320 0) of #knot-svg without crossing Contact heading
 */
export function initGuidingThread() {
  const docGroup = document.getElementById("thread-doc-group");
  const glowPath = document.getElementById("thread-glow-path");
  const mainPath = document.getElementById("thread-main-path");
  const headDot = document.getElementById("thread-head");
  const headRing = document.getElementById("thread-head-ring");
  const intentBox = document.getElementById("intent-diagram");

  if (!docGroup || !glowPath || !mainPath || !headDot || !headRing) return;

  let pathLength = 0;
  let startDocY = 0;
  let endDocY = 0;
  let intentDocY = 900;
  let lut = [];

  function ptOf(el, xRatio, yRatio, vwFallback = window.innerWidth) {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const isFullStrip = r.width >= vwFallback * 0.9;
    return {
      x: isFullStrip ? vwFallback * xRatio : r.left + r.width * xRatio,
      y: r.top + window.scrollY + r.height * yRatio
    };
  }

  function buildPath() {
    const vw = window.innerWidth;
    const sigWrap = document.getElementById("hero-sig-wrap");
    const hero = document.getElementById("hero");
    const intent = document.getElementById("intent-diagram");
    const worksTop = document.getElementById("anchor-works-top");
    const worksMid = document.getElementById("anchor-works-mid");
    const worksBot = document.getElementById("anchor-works-bot");
    const aboutRight = document.getElementById("anchor-about-right");
    const skillsTop = document.getElementById("anchor-skills-top");
    const skillsBot = document.getElementById("anchor-skills-bot");
    const certsTop = document.getElementById("anchor-certs-top");
    const certsBot = document.getElementById("anchor-certs-bot");
    const expSec = document.getElementById("experience");
    const knotSvg = document.getElementById("knot-svg");

    const sigRect = sigWrap?.getBoundingClientRect();
    const rawPts = [
      sigRect
        ? { x: sigRect.left + 8, y: sigRect.bottom + window.scrollY - 6 }
        : null,
      sigRect
        ? { x: sigRect.right + 16, y: sigRect.bottom + window.scrollY - 8 }
        : null,
      ptOf(hero, 0.72, 0.52),
      ptOf(hero, 0.24, 0.98),
      ptOf(intent, 0.82, 0.45),
      ptOf(worksTop, 0.14, 0.5),
      ptOf(worksMid, 0.86, 0.5),
      ptOf(worksBot, 0.16, 0.5),
      ptOf(aboutRight, 0.84, 0.5),
      ptOf(skillsTop, 0.20, 0.5),
      ptOf(skillsBot, 0.82, 0.5),
      ptOf(certsTop, 0.18, 0.5),
      ptOf(certsBot, 0.80, 0.5),
      ptOf(expSec, 0.22, 0.5),
      knotSvg
        ? {
            id: "knot-top",
            x: knotSvg.getBoundingClientRect().left + knotSvg.getBoundingClientRect().width * 0.5,
            y: knotSvg.getBoundingClientRect().top + window.scrollY
          }
        : null
    ].filter(Boolean);

    if (rawPts.length < 2) return;

    const clampX = (x) => Math.max(14, Math.min(vw - 14, x));
    const amp = vw < 768 ? Math.min(48, vw * 0.1) : Math.min(180, vw * 0.14);

    let d = `M ${rawPts[0].x.toFixed(1)} ${rawPts[0].y.toFixed(1)}`;
    for (let i = 1; i < rawPts.length; i++) {
      const a = rawPts[i - 1];
      const b = rawPts[i];
      const dy = Math.max(1, b.y - a.y);

      if (b.id === "knot-top") {
        // Sweep cleanly down the left margin below "untangling?", then dock vertically into M 320 0
        const leftMargin = Math.max(vw * 0.06, 36);
        const dropY = b.y - 28;
        d += ` C ${leftMargin.toFixed(1)} ${(a.y + dy * 0.3).toFixed(1)}, ${leftMargin.toFixed(1)} ${(dropY - 70).toFixed(1)}, ${leftMargin.toFixed(1)} ${dropY.toFixed(1)}`;
        d += ` C ${(leftMargin + 150).toFixed(1)} ${dropY.toFixed(1)}, ${b.x.toFixed(1)} ${(dropY - 12).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      } else {
        const swing = (i % 2 === 0 ? 1 : -1) * amp;
        const c1x = clampX(a.x + (i === 1 ? 120 : swing * 0.45));
        const c2x = clampX(b.x - swing * 0.45);
        const c1y = a.y + (i === 1 ? 18 : dy * 0.48);
        const c2y = b.y - dy * 0.48;
        d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }
    }

    glowPath.setAttribute("d", d);
    mainPath.setAttribute("d", d);

    pathLength = mainPath.getTotalLength();
    glowPath.style.strokeDasharray = `${pathLength}`;
    mainPath.style.strokeDasharray = `${pathLength}`;

    startDocY = rawPts[0].y;
    endDocY = rawPts[rawPts.length - 1].y;

    const intentPt = ptOf(intent, 0.82, 0.45);
    intentDocY = intentPt ? intentPt.y : startDocY + 900;

    lut = [];
    const SAMPLES = 300;
    for (let i = 0; i <= SAMPLES; i++) {
      const len = (i / SAMPLES) * pathLength;
      const p = mainPath.getPointAtLength(len);
      lut.push({ len, x: p.x, y: p.y });
    }

    updateImmediate();
  }

  function lenForDocY(targetY) {
    if (!lut.length) return 0;
    if (targetY <= lut[0].y) return lut[0].len;
    if (targetY >= lut[lut.length - 1].y) return pathLength;
    for (let i = 1; i < lut.length; i++) {
      if (lut[i].y >= targetY) {
        const prev = lut[i - 1];
        const curr = lut[i];
        const span = Math.max(0.001, curr.y - prev.y);
        const f = Math.max(0, Math.min(1, (targetY - prev.y) / span));
        return prev.len + (curr.len - prev.len) * f;
      }
    }
    return pathLength;
  }

  function updateImmediate() {
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const progress = Math.max(0, Math.min(1, scrollY / maxScroll));

    docGroup.style.transform = `translate3d(0px, ${(-scrollY).toFixed(1)}px, 0px)`;
    if (!pathLength) return;

    const targetDocY =
      progress >= 0.98
        ? endDocY
        : Math.min(endDocY, Math.max(startDocY, scrollY + vh * (0.34 + progress * 0.5)));

    const drawnLen = progress >= 0.98 ? pathLength : lenForDocY(targetDocY);
    const offset = Math.max(0, pathLength - drawnLen);

    glowPath.style.strokeDashoffset = `${offset.toFixed(1)}`;
    mainPath.style.strokeDashoffset = `${offset.toFixed(1)}`;

    const headPt = mainPath.getPointAtLength(drawnLen);
    headDot.setAttribute("cx", headPt.x.toFixed(1));
    headDot.setAttribute("cy", headPt.y.toFixed(1));
    headRing.setAttribute("cx", headPt.x.toFixed(1));
    headRing.setAttribute("cy", headPt.y.toFixed(1));

    if (intentBox) {
      intentBox.classList.toggle("is-reached", targetDocY >= intentDocY);
    }
  }

  window.addEventListener("scroll", updateImmediate, { passive: true });
  window.addEventListener("resize", () => {
    clearTimeout(window.__threadResizeT);
    window.__threadResizeT = setTimeout(buildPath, 120);
  });

  buildPath();
  setTimeout(buildPath, 350);
  setTimeout(buildPath, 1100);
  if (document.fonts?.ready) {
    document.fonts.ready.then(buildPath);
  }
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      clearTimeout(window.__threadRoT);
      window.__threadRoT = setTimeout(buildPath, 100);
    });
    ro.observe(document.body);
  }

  return { rebuild: buildPath, update: updateImmediate };
}

export function initKnotUntangle() {
  const stage = document.getElementById("knot-stage");
  const handle = document.getElementById("knot-handle");
  const label = document.getElementById("knot-handle-label");
  const reveal = document.getElementById("contact-reveal");

  if (!stage || !handle || !label || !reveal) return;

  handle.addEventListener("click", () => {
    const isOpen = stage.classList.toggle("is-untangled");
    reveal.classList.toggle("is-open", isOpen);
    handle.setAttribute("aria-expanded", String(isOpen));
    reveal.setAttribute("aria-hidden", String(!isOpen));
    label.textContent = isOpen ? "PULL TO CLOSE ↑" : "PULL TO UNTANGLE";

    if (isOpen) {
      setTimeout(() => {
        reveal.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 220);
    }
  });
}
