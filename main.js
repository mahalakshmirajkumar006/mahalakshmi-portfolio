import { PORTFOLIO_DATA } from "./data.js";
import { renderProjectVisual } from "./project-visuals.js";
import { initGuidingThread, initKnotUntangle } from "./thread.js";
import { initPaperRoll } from "./paper-roll.js";
import {
  initCustomCursor,
  initInkTrailCanvas,
  initGranularHeadings,
  initForwardDeck
} from "./effects.js";

/**
 * Exact per-letter Bastliga One Intro Signature Loader for "Mahalakshmi R"
 * (Matches SignatureLoader.js sequential stroke-dashoffset + glowing pen dot + flourish + 3D exit flip)
 */
function initIntroPreloader() {
  const loader = document.getElementById("site-loader");
  const measureText = document.getElementById("sig-measure-text");
  const lettersLayer = document.getElementById("sig-letters-layer");
  const flourish = document.getElementById("sig-flourish");
  const penDot = document.getElementById("loader-pen");
  const skipBtn = document.getElementById("skip-intro-btn");
  if (!loader || !measureText || !lettersLayer || !flourish || !penDot) return;

  document.body.classList.add("is-intro-locked");
  let closed = false;

  const closeLoader = () => {
    if (closed) return;
    closed = true;
    loader.style.pointerEvents = "none";
    loader.classList.add("is-done");
    document.body.classList.remove("is-intro-locked");
    setTimeout(() => {
      loader.style.visibility = "hidden";
      loader.style.display = "none";
    }, 900);
  };

  skipBtn?.addEventListener("click", closeLoader);

  const runSignature = () => {
    if (closed) return;
    const text = "Mahalakshmi R";
    const chars = [];
    const ns = "http://www.w3.org/2000/svg";
    lettersLayer.innerHTML = "";

    let cursor = 0;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (ch === " ") continue;
      let px = 140 + i * 74;
      let py = 180;
      try {
        const sp = measureText.getStartPositionOfChar(i);
        px = sp.x;
        py = sp.y;
      } catch {
        // Fallback evenly spaced position
      }
      const isCap = ch === ch.toUpperCase() && ch !== ch.toLowerCase();
      const dash = isCap ? 1500 : 520;
      const dur = isCap ? 460 : 205;

      const el = document.createElementNS(ns, "text");
      el.setAttribute("class", "sig-letter");
      el.setAttribute("x", px.toFixed(1));
      el.setAttribute("y", py.toFixed(1));
      el.textContent = ch;
      el.style.strokeDasharray = `${dash}`;
      el.style.strokeDashoffset = `${dash}`;
      el.style.visibility = "hidden";
      lettersLayer.appendChild(el);

      chars.push({ el, x: px, y: py, dash, start: cursor, dur });
      cursor += dur * 0.88;
    }

    const lettersEnd = cursor;
    const flourishLen = flourish.getTotalLength();
    flourish.style.strokeDasharray = `${flourishLen}`;
    flourish.style.strokeDashoffset = `${flourishLen}`;
    const flourishDur = 520;

    const t0 = performance.now() + 120;
    const step = (now) => {
      if (closed) return;
      const elapsed = now - t0;

      if (elapsed < 0) {
        requestAnimationFrame(step);
        return;
      }

      let penActive = false;

      if (elapsed < lettersEnd) {
        chars.forEach((it) => {
          const local = (elapsed - it.start) / it.dur;
          if (local <= 0) return;
          it.el.style.visibility = "visible";
          if (local >= 1) {
            it.el.style.strokeDashoffset = "0";
            it.el.classList.add("is-filled");
            return;
          }
          const eased = 1 - Math.pow(1 - local, 1.85);
          it.el.style.strokeDashoffset = `${(it.dash * (1 - eased)).toFixed(1)}`;
          if (local >= 0.85) it.el.classList.add("is-filled");
          penDot.setAttribute("cx", (it.x + eased * 32).toFixed(1));
          penDot.setAttribute("cy", (it.y - Math.sin(eased * Math.PI) * 28).toFixed(1));
          penDot.style.opacity = "1";
          penActive = true;
        });
      } else {
        chars.forEach((it) => {
          it.el.style.visibility = "visible";
          it.el.style.strokeDashoffset = "0";
          it.el.classList.add("is-filled");
        });
        const t2 = Math.max(0, Math.min(1, (elapsed - lettersEnd) / flourishDur));
        const eased2 = 1 - Math.pow(1 - t2, 2.2);
        const drawn = flourishLen * eased2;
        flourish.style.strokeDashoffset = `${(flourishLen - drawn).toFixed(1)}`;
        if (t2 < 1) {
          const pt = flourish.getPointAtLength(drawn);
          penDot.setAttribute("cx", pt.x.toFixed(1));
          penDot.setAttribute("cy", pt.y.toFixed(1));
          penDot.style.opacity = "1";
          penActive = true;
        }
      }

      if (!penActive && elapsed >= lettersEnd + flourishDur) {
        penDot.style.opacity = "0";
        setTimeout(closeLoader, 360);
        return;
      }

      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (document.fonts?.load) {
    Promise.race([
      document.fonts.load('400 152px "Bastliga One"'),
      new Promise((res) => setTimeout(res, 1100))
    ]).then(runSignature);
  } else {
    setTimeout(runSignature, 150);
  }
}

function buildAboutSection() {
  const wrap = document.getElementById("about-principles");
  if (wrap) {
    const rows = [
      {
        num: "01",
        title: "Education — K. Ramakrishnan College of Technology",
        body: "Third-year Bachelor of Engineering (B.E.) in Electronics and Communication Engineering. Location: Tiruchirappalli, Tamil Nadu, India.",
        tags: ["B.E. ECE", "Third Year", "KRCT"]
      },
      {
        num: "02",
        title: "Achievements & Awards",
        body: "First Place — IDEA PRESENTATION (SPIRIT 2K26, JJ College of Engineering & Technology, Mar 10, 2026) · First Place — SILENT SUSPECT (IEEE WIE, KRCT, Jul 6, 2026) · Second Place — GENART (IEEE WIE, KRCT, Jun 24, 2026).",
        tags: ["1st Place · National", "1st Place · IEEE WIE", "2nd Place · IEEE WIE"]
      },
      {
        num: "03",
        title: "Published Patents & Engineering Work",
        body: "Three published patent innovations — MOTOSURE AI (VFD sensorless predictive maintenance), Hand-Free Cleaning Tissue (tri-layer hygiene design), and CORTIQ COMB (scalp sweat biosensing) — alongside smart ESP32 & microcontroller irrigation systems.",
        tags: ["3 Patents", "5 Projects", "Interdisciplinary"]
      },
      {
        num: "04",
        title: "Career Goal & Technical Interests",
        body: "Aspiring VLSI Engineer open to internships, technical collaborations, and research opportunities in VLSI Design & Verification, Semiconductor Engineering, ASIC & FPGA Design, Embedded Systems, and Digital Electronics.",
        tags: ["VLSI Design", "ASIC & FPGA", "Semiconductors", "Embedded Systems"]
      }
    ];

    wrap.innerHTML = rows
      .map(
        (r) => `
        <article class="principle-item">
          <span class="p-num">${r.num}</span>
          <div class="p-body">
            <h3>${r.title}</h3>
            <p>${r.body}</p>
            <div class="p-tags">${r.tags.map((t) => `<span>${t}</span>`).join("")}</div>
          </div>
        </article>
      `
      )
      .join("");
  }

  const frame = document.getElementById("portrait-frame");
  if (frame) {
    frame.addEventListener("pointerenter", () => frame.classList.add("is-shaking"));
    frame.addEventListener("pointerleave", () => frame.classList.remove("is-shaking"));
  }
}

function buildExperienceSection() {
  const grid = document.getElementById("experience-grid");
  if (!grid) return;

  const icons = [
    `<svg class="hobby-svg" viewBox="0 0 64 64"><rect x="18" y="18" width="28" height="28"/><rect x="26" y="26" width="12" height="12"/><line x1="24" y1="8" x2="24" y2="18"/><line x1="32" y1="8" x2="32" y2="18"/><line x1="40" y1="8" x2="40" y2="18"/><line x1="24" y1="46" x2="24" y2="56"/><line x1="32" y1="46" x2="32" y2="56"/><line x1="40" y1="46" x2="40" y2="56"/><line x1="8" y1="24" x2="18" y2="24"/><line x1="8" y1="32" x2="18" y2="32"/><line x1="8" y1="40" x2="18" y2="40"/><line x1="46" y1="24" x2="56" y2="24"/><line x1="46" y1="32" x2="56" y2="32"/><line x1="46" y1="40" x2="56" y2="40"/></svg>`,
    `<svg class="hobby-svg" viewBox="0 0 64 64"><rect x="10" y="12" width="44" height="40"/><rect class="eq-bar" x="20" y="26" width="4" height="16"/><rect class="eq-bar" x="30" y="20" width="4" height="22"/><rect class="eq-bar" x="40" y="28" width="4" height="14"/></svg>`,
    `<svg class="hobby-svg" viewBox="0 0 64 64"><circle cx="32" cy="40" r="5"/><path d="M21 29 A16 16 0 0 1 43 29"/><path d="M13 21 A27 27 0 0 1 51 21"/><line x1="32" y1="45" x2="32" y2="54"/></svg>`,
    `<svg class="hobby-svg" viewBox="0 0 64 64"><rect x="16" y="22" width="32" height="26"/><circle cx="25" cy="34" r="3"/><circle cx="39" cy="34" r="3"/><line x1="32" y1="12" x2="32" y2="22"/><circle cx="32" cy="10" r="2.5"/><line x1="26" y1="42" x2="38" y2="42"/></svg>`
  ];

  grid.innerHTML = PORTFOLIO_DATA.experiences
    .map(
      (exp, idx) => `
      <article class="hobby-card">
        <div class="hobby-icon-box">${icons[idx % icons.length]}</div>
        <div>
          <div class="exp-card-meta">
            <span class="mono-tag exp-code">${exp.code} // ${exp.domain.toUpperCase()}</span>
            <span class="exp-date">${exp.dates}</span>
          </div>
          <h3>${exp.company}</h3>
          <p class="exp-role-line">${exp.role} &middot; ${exp.mode} (${exp.duration})</p>
          <ul class="exp-act-list">
            ${exp.activities.map((a) => `<li>${a}</li>`).join("")}
          </ul>
          <span class="exp-status-pill">${exp.status.toUpperCase()}</span>
        </div>
      </article>
    `
    )
    .join("");
}

function buildResumeModalContent() {
  const expEl = document.getElementById("rs-exp");
  const projEl = document.getElementById("rs-proj");
  const eduEl = document.getElementById("rs-edu");

  if (expEl) {
    expEl.innerHTML = PORTFOLIO_DATA.experiences
      .map(
        (e) =>
          `<div class="rs-row"><strong>${e.company}</strong> — ${e.role} (${e.dates}, ${e.status})<br>${e.activities.join(" · ")}</div>`
      )
      .join("");
  }

  if (projEl) {
    projEl.innerHTML = PORTFOLIO_DATA.workItems
      .map(
        (w) =>
          `<div class="rs-row"><strong>${w.title}</strong> [${w.year}] — ${w.subtitle}. <em>(${w.domain.join(", ")})</em></div>`
      )
      .join("");
  }

  if (eduEl) {
    const certs = PORTFOLIO_DATA.certifications
      .map((c) => `${c.title} — ${c.issuer} (${c.scoreLabel})`)
      .join(" | ");
    eduEl.innerHTML = `
      <div class="rs-row"><strong>B.E. Electronics &amp; Communication Engineering (Third Year)</strong> — K. Ramakrishnan College of Technology, Tiruchirappalli, Tamil Nadu, India.</div>
      <div class="rs-row"><strong>Awards:</strong> 1st Place IDEA PRESENTATION (SPIRIT 2K26) · 1st Place SILENT SUSPECT (IEEE WIE) · 2nd Place GENART (IEEE WIE).</div>
      <div class="rs-row"><strong>Certifications:</strong> ${certs}</div>
    `;
  }
}

function initModals() {
  const pm = document.getElementById("project-modal");
  const pmKicker = document.getElementById("pm-kicker");
  const pmTitle = document.getElementById("pm-title");
  const pmSub = document.getElementById("pm-sub");
  const pmVisual = document.getElementById("pm-visual");
  const pmDesc = document.getElementById("pm-desc");
  const pmList = document.getElementById("pm-list");
  const pmTags = document.getElementById("pm-tags");
  const pmNote = document.getElementById("pm-note");
  const pmClose = document.getElementById("pm-close");
  const pmNext = document.getElementById("pm-next");

  const rm = document.getElementById("resume-modal");
  const rmClose = document.getElementById("rm-close");
  const rmPrint = document.getElementById("resume-print-btn");

  let activeProjectIdx = 0;

  const openProjectModal = (item, idx = 0) => {
    activeProjectIdx = idx;
    if (pmKicker) pmKicker.textContent = `${item.code} / 0${PORTFOLIO_DATA.workItems.length}  ·  ${item.label}`;
    if (pmTitle) pmTitle.textContent = item.title;
    if (pmSub) pmSub.textContent = item.subtitle;
    if (pmVisual) pmVisual.innerHTML = renderProjectVisual(item.id, "#ff3b12");
    if (pmDesc) pmDesc.textContent = item.summary;
    if (pmList) pmList.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join("");
    if (pmTags) pmTags.innerHTML = item.domain.map((d) => `<span>${d}</span>`).join("");
    if (pmNote) pmNote.textContent = `${item.year} · Engineered by Mahalakshmi R (B.E. ECE, KRCT).`;
    pm?.classList.add("is-open");
    pm?.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };

  const closeAll = () => {
    pm?.classList.remove("is-open");
    pm?.setAttribute("aria-hidden", "true");
    rm?.classList.remove("is-open");
    rm?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  pmClose?.addEventListener("click", closeAll);
  pm?.addEventListener("click", (e) => { if (e.target === pm) closeAll(); });
  pmNext?.addEventListener("click", () => {
    const next = (activeProjectIdx + 1) % PORTFOLIO_DATA.workItems.length;
    openProjectModal(PORTFOLIO_DATA.workItems[next], next);
  });

  const openResume = () => {
    rm?.classList.add("is-open");
    rm?.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };

  document.getElementById("open-resume-nav")?.addEventListener("click", openResume);
  document.getElementById("open-resume-mob")?.addEventListener("click", () => {
    document.getElementById("mobile-nav-drawer")?.classList.remove("is-open");
    document.getElementById("mob-menu-btn")?.setAttribute("aria-expanded", "false");
    openResume();
  });
  document.getElementById("open-resume-contact")?.addEventListener("click", openResume);
  rmClose?.addEventListener("click", closeAll);
  rm?.addEventListener("click", (e) => { if (e.target === rm) closeAll(); });
  rmPrint?.addEventListener("click", () => window.print());

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });

  return { openProjectModal };
}

function initHeaderAndContact() {
  const mobBtn = document.getElementById("mob-menu-btn");
  const drawer = document.getElementById("mobile-nav-drawer");

  mobBtn?.addEventListener("click", () => {
    const open = drawer.classList.toggle("is-open");
    mobBtn.setAttribute("aria-expanded", String(open));
  });

  drawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      drawer.classList.remove("is-open");
      mobBtn?.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("back-to-top")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const copyCard = document.getElementById("copy-email-card");
  const copyHint = document.getElementById("copy-email-hint");
  copyCard?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.contact.email);
      if (copyHint) copyHint.textContent = "COPIED TO CLIPBOARD ✓";
      setTimeout(() => { if (copyHint) copyHint.textContent = "CLICK TO COPY →"; }, 2200);
    } catch {
      if (copyHint) copyHint.textContent = PORTFOLIO_DATA.contact.email;
    }
  });

  const form = document.getElementById("quick-contact-form");
  const status = document.getElementById("form-status");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cf-name")?.value.trim();
    const email = document.getElementById("cf-email")?.value.trim();
    const msg = document.getElementById("cf-msg")?.value.trim();
    if (!name || !email || !msg) {
      if (status) {
        status.style.color = "#ff3b12";
        status.textContent = "PLEASE FILL IN ALL FIELDS BEFORE SENDING.";
      }
      return;
    }
    if (status) {
      status.style.color = "#22c55e";
      status.textContent = `SIGNAL RECEIVED, ${name.toUpperCase()}. REACH ME DIRECTLY AT ${PORTFOLIO_DATA.contact.email.toUpperCase()}.`;
    }
    form.reset();
  });
}

// Boot
initIntroPreloader();
initCustomCursor();
initInkTrailCanvas();
initGranularHeadings();
buildAboutSection();
buildExperienceSection();
buildResumeModalContent();
initHeaderAndContact();

const { openProjectModal } = initModals();

initPaperRoll({
  sectionEl: document.getElementById("works"),
  canvas: document.getElementById("paper-roll-canvas"),
  items: PORTFOLIO_DATA.workItems,
  onSelectProject: openProjectModal
});

const skillDescriptions = [
  "Core programming foundations used for scripting, simulation, verification helpers, and low-level microcontroller firmware.",
  "Industry-standard EDA and simulation tools for FPGA synthesis, RTL design, custom IC schematic capture, and DSP modeling.",
  "Interdisciplinary engineering domains bridging silicon design, embedded intelligence, robotics, and biomedical sensing.",
  "Collaborative and analytical strengths applied across published patent innovations, national symposiums, and team builds."
];
initForwardDeck({
  sectionId: "skills",
  stageId: "skills-stage",
  counterId: "skills-counter",
  dotsId: "skills-dots",
  theme: "dark",
  items: PORTFOLIO_DATA.skills.map((g, i) => ({
    kicker: `LAYER ${g.group} // SKILL SET`,
    title: g.category,
    desc: skillDescriptions[i] || "",
    pills: g.items
  }))
});

initForwardDeck({
  sectionId: "certifications",
  stageId: "certs-stage",
  counterId: "certs-counter",
  dotsId: "certs-dots",
  theme: "light",
  items: PORTFOLIO_DATA.certifications.map((c) => {
    const uniquePills = [];
    const seen = new Set();
    [c.group, c.issuer].forEach((val) => {
      const k = val.trim().toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        uniquePills.push(val);
      }
    });
    return {
      kicker: `CREDENTIAL ${c.code} // ${c.group}`,
      title: c.title,
      desc: `${c.issuer} — ${c.date}.`,
      pills: uniquePills,
      score: c.score,
      scoreLabel: c.scoreLabel
    };
  })
});

initKnotUntangle();
initGuidingThread();
