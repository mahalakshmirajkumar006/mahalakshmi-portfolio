/**
 * High-craft architectural engineering SVG visuals for each patent & project card.
 * Designed in deep obsidian (#0b0b0d) with crisp hairline geometry and project-specific glow accents
 * so flanking cards render sleek grayscale and the active card glows in vivid color (matching 93grados.com/work).
 */
export function renderProjectVisual(id, accent = "#d32941") {
  const visuals = {
    "motosure-ai": `
      <svg viewBox="0 0 640 480" class="proj-svg" aria-hidden="true">
        <defs>
          <radialGradient id="g-moto" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.48"/>
            <stop offset="52%" stop-color="${accent}" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="m-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85"/>
            <stop offset="50%" stop-color="${accent}" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0.25"/>
          </linearGradient>
        </defs>
        <rect width="640" height="480" fill="#09090b"/>
        <rect width="640" height="480" fill="url(#g-moto)"/>
        <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
          <line x1="0" y1="120" x2="640" y2="120"/>
          <line x1="0" y1="240" x2="640" y2="240"/>
          <line x1="0" y1="360" x2="640" y2="360"/>
          <line x1="160" y1="0" x2="160" y2="480"/>
          <line x1="320" y1="0" x2="320" y2="480"/>
          <line x1="480" y1="0" x2="480" y2="480"/>
        </g>
        <!-- Concentric VFD rotor & stator field rings -->
        <g transform="translate(320,240)">
          <circle r="168" fill="none" stroke="rgba(255,255,255,0.14)" stroke-dasharray="4 10"/>
          <circle r="142" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="90 22"/>
          <circle r="116" fill="none" stroke="url(#m-ring)" stroke-width="2.5"/>
          <circle r="86" fill="#0f0f13" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/>
          <!-- Stator slots -->
          ${Array.from({ length: 16 }, (_, i) => {
            const a = (i * 360) / 16;
            return `<rect x="-3" y="-110" width="6" height="16" rx="1.5" fill="${i % 4 === 0 ? accent : "rgba(255,255,255,0.35)"}" transform="rotate(${a})"/>`;
          }).join("")}
          <circle r="44" fill="#0b0b0e" stroke="${accent}" stroke-width="2"/>
          <circle r="18" fill="${accent}" fill-opacity="0.9"/>
          <circle r="7" fill="#0b0b0e"/>
          <!-- Sensorless sinusoidal waveform -->
          <path d="M-260,0 C-220,-62 -180,62 -140,0 C-100,-84 -60,84 -20,0 C20,-96 60,96 100,0 C140,-72 180,72 220,0 L260,0"
                fill="none" stroke="${accent}" stroke-width="2.5" stroke-opacity="0.88"/>
          <path d="M-260,12 C-215,58 -170,-58 -125,12 C-80,72 -35,-72 10,12 C55,62 100,-62 145,12 C190,48 225,-28 260,12"
                fill="none" stroke="#ffffff" stroke-width="1.2" stroke-opacity="0.45"/>
        </g>
        <g font-family="Space Mono, monospace" font-size="10" letter-spacing="2" text-anchor="end" fill="rgba(255,255,255,0.52)">
          <text x="608" y="44">VFD · SENSORLESS TELEMETRY</text>
          <text x="608" y="452">HARMONIC FLUX ANALYSIS // 01</text>
        </g>
      </svg>
    `,

    "cortiq-comb": `
      <svg viewBox="0 0 640 480" class="proj-svg" aria-hidden="true">
        <defs>
          <radialGradient id="g-cortiq" cx="55%" cy="46%" r="55%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.44"/>
            <stop offset="55%" stop-color="${accent}" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="480" fill="#09090b"/>
        <rect width="640" height="480" fill="url(#g-cortiq)"/>
        <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
          ${Array.from({ length: 7 }, (_, i) => `<line x1="0" y1="${i * 80}" x2="640" y2="${i * 80}"/>`).join("")}
          ${Array.from({ length: 9 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="480"/>`).join("")}
        </g>
        <!-- Stylized comb-shaped biosensor body -->
        <g transform="translate(320,248) rotate(-14)">
          <!-- Spine enclosure -->
          <rect x="-215" y="-82" width="430" height="62" rx="31" fill="#101315" stroke="rgba(255,255,255,0.55)" stroke-width="2"/>
          <!-- Microfluidic channel spine -->
          <path d="M-175,-51 L150,-51" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
          <path d="M-175,-51 L150,-51" stroke="#ffffff" stroke-width="1" stroke-dasharray="14 10" stroke-linecap="round"/>
          <!-- Electrode chamber -->
          <rect x="82" y="-72" width="110" height="42" rx="21" fill="#0b0d0e" stroke="${accent}" stroke-width="1.8"/>
          <circle cx="112" cy="-51" r="7" fill="${accent}"/>
          <circle cx="137" cy="-51" r="7" fill="#f59e0b" fill-opacity="0.9"/>
          <circle cx="162" cy="-51" r="7" fill="#ffffff" fill-opacity="0.8"/>
          <!-- Capillary teeth -->
          ${Array.from({ length: 14 }, (_, i) => {
            const x = -182 + i * 27;
            const active = i % 3 === 0;
            return `
              <rect x="${x}" y="-20" width="12" height="128" rx="6" fill="#0f1214" stroke="${active ? accent : "rgba(255,255,255,0.3)"}" stroke-width="1.4"/>
              <line x1="${x + 6}" y1="-20" x2="${x + 6}" y2="${active ? 92 : 68}" stroke="${accent}" stroke-opacity="${active ? 0.95 : 0.35}" stroke-width="2"/>
              <circle cx="${x + 6}" cy="100" r="2.6" fill="${active ? "#ffffff" : accent}" fill-opacity="0.75"/>
            `;
          }).join("")}
          <!-- Wireless arcs -->
          <path d="M210,-94 Q238,-68 238,-36" fill="none" stroke="${accent}" stroke-width="1.8" stroke-opacity="0.8"/>
          <path d="M224,-108 Q262,-74 262,-32" fill="none" stroke="${accent}" stroke-width="1.3" stroke-opacity="0.45"/>
          <path d="M238,-122 Q286,-80 286,-28" fill="none" stroke="#ffffff" stroke-width="1" stroke-opacity="0.28"/>
        </g>
        <g font-family="Space Mono, monospace" font-size="10" letter-spacing="2" text-anchor="end" fill="rgba(255,255,255,0.52)">
          <text x="608" y="44">BIOSENSOR · SCALP MICROFLUIDICS</text>
          <text x="608" y="452">ELECTROCHEMICAL ARRAY // 03</text>
        </g>
      </svg>
    `,

    "drip-irrigation": `
      <svg viewBox="0 0 640 480" class="proj-svg" aria-hidden="true">
        <defs>
          <radialGradient id="g-drip" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.42"/>
            <stop offset="56%" stop-color="${accent}" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="480" fill="#09090b"/>
        <rect width="640" height="480" fill="url(#g-drip)"/>
        <!-- Schematic pressure pipeline -->
        <g stroke="rgba(255,255,255,0.06)" stroke-width="1">
          <line x1="0" y1="160" x2="640" y2="160"/>
          <line x1="0" y1="320" x2="640" y2="320"/>
          <line x1="160" y1="0" x2="160" y2="480"/>
          <line x1="480" y1="0" x2="480" y2="480"/>
        </g>
        <!-- Main pipe -->
        <rect x="44" y="218" width="552" height="44" rx="8" fill="#0d1114" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
        <line x1="56" y1="240" x2="584" y2="240" stroke="${accent}" stroke-width="4" stroke-dasharray="28 16"/>
        <!-- Pressure Sensor Gauge -->
        <g transform="translate(196,154)">
          <line x1="0" y1="42" x2="0" y2="64" stroke="rgba(255,255,255,0.6)" stroke-width="3"/>
          <circle r="44" fill="#0b0f12" stroke="${accent}" stroke-width="2.2"/>
          <circle r="34" fill="none" stroke="rgba(255,255,255,0.2)" stroke-dasharray="3 6"/>
          <line x1="0" y1="0" x2="18" y2="-22" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
          <circle r="5" fill="${accent}"/>
        </g>
        <!-- ESP32 Control Node -->
        <g transform="translate(320,126)">
          <rect x="-46" y="-26" width="92" height="52" rx="6" fill="#0f1215" stroke="rgba(255,255,255,0.6)" stroke-width="1.8"/>
          <rect x="-20" y="-12" width="40" height="24" rx="2" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="1.5"/>
          <path d="M-46,0 L-80,28" fill="none" stroke="${accent}" stroke-width="1.4" stroke-dasharray="4 4"/>
          <path d="M46,0 L124,62" fill="none" stroke="${accent}" stroke-width="1.4" stroke-dasharray="4 4"/>
        </g>
        <!-- Solenoid Valve -->
        <g transform="translate(446,240)">
          <rect x="-34" y="-52" width="68" height="32" rx="4" fill="#101518" stroke="${accent}" stroke-width="2"/>
          <rect x="-26" y="-26" width="52" height="52" rx="6" fill="#0c1013" stroke="#ffffff" stroke-width="1.8"/>
          <polygon points="-16,-14 0,0 -16,14" fill="${accent}" fill-opacity="0.85"/>
          <polygon points="16,-14 0,0 16,14" fill="${accent}" fill-opacity="0.85"/>
        </g>
        <!-- Drip emitters -->
        ${[130, 260, 390, 520].map((x, idx) => `
          <line x1="${x}" y1="262" x2="${x}" y2="296" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
          <path d="M${x},310 Q${x + 10},330 ${x},340 Q${x - 10},330 ${x},310 Z" fill="${accent}" fill-opacity="${0.9 - idx * 0.12}"/>
          <circle cx="${x}" cy="364" r="${8 + idx}" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
        `).join("")}
        <g font-family="Space Mono, monospace" font-size="10" letter-spacing="2" text-anchor="end" fill="rgba(255,255,255,0.52)">
          <text x="608" y="44">ESP32 · SELF-CLEANING HYDRAULICS</text>
          <text x="608" y="452">PRESSURE + SOLENOID LOOP // 02</text>
        </g>
      </svg>
    `,

    "cleaning-tissue": `
      <svg viewBox="0 0 640 480" class="proj-svg" aria-hidden="true">
        <defs>
          <radialGradient id="g-tissue" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.42"/>
            <stop offset="55%" stop-color="${accent}" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="480" fill="#09090b"/>
        <rect width="640" height="480" fill="url(#g-tissue)"/>
        <!-- Exploded isometric 3-layer material planes -->
        <g transform="translate(320,248)">
          <!-- Vertical alignment guides -->
          <line x1="-150" y1="-92" x2="-150" y2="96" stroke="rgba(255,255,255,0.2)" stroke-dasharray="3 6"/>
          <line x1="150" y1="-92" x2="150" y2="96" stroke="rgba(255,255,255,0.2)" stroke-dasharray="3 6"/>
          <line x1="0" y1="-152" x2="0" y2="156" stroke="${accent}" stroke-opacity="0.45" stroke-dasharray="4 6"/>
          <!-- Layer 3: Absorbent bottom layer -->
          <polygon points="0,12 162,74 0,136 -162,74" fill="#131115" stroke="rgba(255,255,255,0.5)" stroke-width="1.8"/>
          <polygon points="0,24 140,74 0,124 -140,74" fill="none" stroke="rgba(255,255,255,0.2)" stroke-dasharray="4 6"/>
          <!-- Layer 2: Active cleaning middle layer -->
          <polygon points="0,-60 162,2 0,64 -162,2" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="2.4"/>
          ${Array.from({ length: 7 }, (_, i) => {
            const dx = -80 + i * 26;
            return `<circle cx="${dx}" cy="${2 + Math.sin(i) * 14}" r="3.5" fill="#ffffff" fill-opacity="0.8"/>`;
          }).join("")}
          <!-- Layer 1: Soft comfort top layer -->
          <polygon points="0,-132 162,-70 0,-8 -162,-70" fill="rgba(255,255,255,0.1)" stroke="#ffffff" stroke-width="2"/>
          <polygon points="0,-120 132,-70 0,-20 -132,-70" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="1"/>
          <!-- Side index callouts -->
          <g font-family="Space Mono, monospace" font-size="10" letter-spacing="1.8" fill="rgba(255,255,255,0.72)">
            <text x="176" y="-66">01 SOFT</text>
            <text x="176" y="6" fill="${accent}">02 ACTIVE</text>
            <text x="176" y="78">03 ABSORB</text>
          </g>
        </g>
        <g font-family="Space Mono, monospace" font-size="10" letter-spacing="2" text-anchor="end" fill="rgba(255,255,255,0.52)">
          <text x="608" y="44">MATERIAL DESIGN · TRI-LAYER</text>
          <text x="608" y="452">PRODUCT INNOVATION // 02</text>
        </g>
      </svg>
    `,

    "auto-irrigation": `
      <svg viewBox="0 0 640 480" class="proj-svg" aria-hidden="true">
        <defs>
          <radialGradient id="g-auto" cx="50%" cy="50%" r="54%">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0.44"/>
            <stop offset="56%" stop-color="${accent}" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#09090b" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="480" fill="#09090b"/>
        <rect width="640" height="480" fill="url(#g-auto)"/>
        <!-- PCB trace grid -->
        <g stroke="${accent}" stroke-opacity="0.26" stroke-width="1.4" fill="none">
          <path d="M60,120 L180,120 L220,160 L300,160"/>
          <path d="M60,152 L160,152 L200,192 L290,192"/>
          <path d="M360,160 L460,160 L500,120 L580,120"/>
          <path d="M360,192 L450,192 L490,232 L580,232"/>
          <path d="M320,256 L320,310 L210,360 L110,360"/>
          <path d="M336,256 L336,306 L440,360 L530,360"/>
        </g>
        <!-- Microcontroller Chip -->
        <g transform="translate(320,188)">
          <rect x="-72" y="-72" width="144" height="144" rx="12" fill="#0d110f" stroke="rgba(255,255,255,0.65)" stroke-width="2"/>
          <rect x="-46" y="-46" width="92" height="92" rx="6" fill="#0b0f0d" stroke="${accent}" stroke-width="2"/>
          <circle cx="0" cy="0" r="14" fill="${accent}" fill-opacity="0.3" stroke="${accent}" stroke-width="1.8"/>
          <circle cx="0" cy="0" r="4" fill="#ffffff"/>
          ${Array.from({ length: 8 }, (_, i) => {
            const pos = -52 + i * 15;
            return `
              <rect x="${pos}" y="-84" width="6" height="12" fill="rgba(255,255,255,0.55)"/>
              <rect x="${pos}" y="72" width="6" height="12" fill="rgba(255,255,255,0.55)"/>
              <rect x="-84" y="${pos}" width="12" height="6" fill="${i % 2 === 0 ? accent : "rgba(255,255,255,0.5)"}"/>
              <rect x="72" y="${pos}" width="12" height="6" fill="${i % 2 === 0 ? accent : "rgba(255,255,255,0.5)"}"/>
            `;
          }).join("")}
        </g>
        <!-- Twin soil moisture probes -->
        <g transform="translate(320,330)">
          <rect x="-26" y="-12" width="12" height="84" rx="6" fill="#121815" stroke="${accent}" stroke-width="1.8"/>
          <rect x="14" y="-12" width="12" height="84" rx="6" fill="#121815" stroke="${accent}" stroke-width="1.8"/>
          <circle cx="0" cy="30" r="32" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-dasharray="4 6"/>
          <circle cx="0" cy="30" r="56" fill="none" stroke="rgba(255,255,255,0.16)" stroke-dasharray="2 8"/>
        </g>
        <g font-family="Space Mono, monospace" font-size="10" letter-spacing="2" text-anchor="end" fill="rgba(255,255,255,0.52)">
          <text x="608" y="44">MICROCONTROLLER · MOISTURE LOOP</text>
          <text x="608" y="452">SMART IRRIGATION // 05</text>
        </g>
      </svg>
    `
  };

  return visuals[id] || visuals["motosure-ai"];
}
