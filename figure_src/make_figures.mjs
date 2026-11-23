// Paper figures for the research page, drawn from one shared kit so they read as a set.
// Run:  node figure_src/make_figures.mjs   (writes content/research/images/fig_<id>.svg)
// Work hours, Rooted decisions and Gender and conflict are restyled from the original
// illustrations instead: py -3 figure_src/restyle_originals.py (writes fig_<id>.png).
// Style: red-orange canvas (#dd2c00), a soft lighter disc behind each scene, white flat
// pictograms with rounded strokes, one peach tint for secondary details, a shared ground line.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "content", "research", "images");
mkdirSync(OUT, { recursive: true });

const BG = "#dd2c00";    // site primary
const DISC = "#e5491d";  // backdrop disc, a step lighter than the canvas
const W = "#ffffff";     // main figure ink
const TINT = "#f6b49d";  // secondary details (roots, skyline, cracks)
const SW = 7;            // standard stroke width

const frame = (title, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${title}">
<title>${title}</title>
<rect width="400" height="300" fill="${BG}"/>
<circle cx="200" cy="148" r="122" fill="${DISC}"/>
${body}
</svg>
`;

const ground = (x1 = 64, x2 = 336, y = 252) =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${W}" stroke-width="6" stroke-linecap="round"/>`;

// Pictogram person: feet at (x, y), height h. kind: "m" | "f". opts.cap adds a mortarboard.
function person(x, y, h, kind = "m", opts = {}) {
  const s = h / 100;
  const fill = opts.fill || W;
  const torso = kind === "f"
    ? `<path d="M-13,-69 H13 Q17,-69 18,-65 L25,-30 Q26,-27 22,-27 H-22 Q-26,-27 -25,-30 L-18,-65 Q-17,-69 -13,-69 Z"/>`
    : `<rect x="-17" y="-70" width="34" height="40" rx="9"/>`;
  const legs = kind === "f"
    ? `<rect x="-11" y="-25" width="9" height="25" rx="4.5"/><rect x="2" y="-25" width="9" height="25" rx="4.5"/>`
    : `<rect x="-15" y="-28" width="12" height="28" rx="6"/><rect x="3" y="-28" width="12" height="28" rx="6"/>`;
  // opts.raiseLeft: left arm raised up and out (pointing), with an optional pointer stick.
  const leftArm = opts.raiseLeft
    ? `<rect x="-29" y="-67" width="8" height="32" rx="4" transform="rotate(140 -25 -67)"/>` +
      (opts.pointer ? `<line x1="-45" y1="-91" x2="-72" y2="-123" stroke="${fill}" stroke-width="3" stroke-linecap="round"/>` : "")
    : (kind === "f"
      ? `<rect x="-29" y="-67" width="8" height="30" rx="4" transform="rotate(8 -25 -67)"/>`
      : `<rect x="-28" y="-68" width="8" height="32" rx="4"/>`);
  const rightArm = kind === "f"
    ? `<rect x="21" y="-67" width="8" height="30" rx="4" transform="rotate(-8 25 -67)"/>`
    : `<rect x="20" y="-68" width="8" height="32" rx="4"/>`;
  const arms = opts.noArms ? "" : leftArm + rightArm;
  // Long hair falls to the shoulders behind the head; a bob frames the face.
  const hair = opts.hair === "long"
    ? `<path d="M-13,-88 Q-14,-101 0,-101 Q14,-101 13,-88 L16,-60 Q0,-56 -16,-60 Z"/>`
    : opts.hair === "bob"
      ? `<path d="M-14,-86 Q-15,-102 0,-102 Q15,-102 14,-86 L15,-76 Q10,-73 8,-78 L-8,-78 Q-10,-73 -15,-76 Z"/>`
      : "";
  const briefcase = opts.briefcase
    ? `<rect x="18" y="-36" width="22" height="16" rx="3"/><path d="M24,-36 V-40 H34 V-36" fill="none" stroke="${fill}" stroke-width="2.5"/>`
    : "";
  const handbag = opts.handbag
    ? `<path d="M20,-52 H40 L43,-36 H17 Z"/><path d="M23,-52 Q30,-66 37,-52" fill="none" stroke="${fill}" stroke-width="2.5"/>`
    : "";
  const cap = opts.cap
    ? `<polygon points="0,-112 26,-103 0,-94 -26,-103"/><rect x="-12" y="-101" width="24" height="9" rx="2"/><line x1="22" y1="-103" x2="22" y2="-90" stroke="${fill}" stroke-width="2.5" stroke-linecap="round"/>`
    : "";
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}">
  ${hair}<circle cx="0" cy="-86" r="12"${opts.faceRing ? ` stroke="${DISC}" stroke-width="2.5"` : ""}/>${torso}${legs}${arms}${briefcase}${handbag}${cap}
</g>`;
}

// Seated pictogram at a desk, facing right (mirror with flip=true). Feet at (x, y).
// device: "laptop" | "monitor". Chair in the tint, person and desk in white.
function seatedAtDesk(x, y, s, device = "laptop", flip = false) {
  const dev = device === "laptop"
    ? `<rect x="50" y="-66" width="32" height="4" rx="2"/><path d="M80,-66 L88,-94 L93,-93 L86,-66 Z"/>`
    : `<rect x="74" y="-100" width="30" height="24" rx="3"/><rect x="86" y="-76" width="6" height="10"/><rect x="80" y="-66" width="18" height="4" rx="2"/>`;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
  <g fill="${TINT}">
    <rect x="-24" y="-46" width="36" height="6" rx="3"/><rect x="-26" y="-90" width="6" height="48" rx="3"/>
    <rect x="-6" y="-40" width="5" height="36" rx="2.5"/><rect x="-22" y="-5" width="36" height="5" rx="2.5"/>
  </g>
  <g fill="${W}">
    <path d="M-11,-100 Q-12,-113 1,-113 Q13,-113 12,-100 L14,-78 Q1,-74 -13,-78 Z"/>
    <circle cx="1" cy="-99" r="11"/>
    <rect x="-12" y="-84" width="24" height="42" rx="9"/>
    <rect x="-12" y="-52" width="48" height="13" rx="6.5"/>
    <rect x="26" y="-52" width="12" height="52" rx="6"/>
    <rect x="4" y="-81" width="34" height="9" rx="4.5" transform="rotate(25 4 -81)"/>
    <rect x="40" y="-62" width="74" height="6" rx="3"/><rect x="102" y="-58" width="6" height="58" rx="3"/>
    ${dev}
  </g>
</g>`;
}

const mortarboard = (x, y, w) => {
  const s = w / 60;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${W}">
  <polygon points="0,-14 30,-3 0,8 -30,-3"/>
  <path d="M-17,1 V14 Q0,22 17,14 V1 L0,8 Z"/>
  <line x1="26" y1="-3" x2="26" y2="16" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="26" cy="18" r="3.5"/>
</g>`;
};

const figures = {};

// 1. Do Elite Universities Overpay their Faculty?  A level balance: salary vs faculty quality.
figures.akm = frame("A balanced scale: salary on one pan, a graduate on the other", `
${ground(110, 290)}
<path d="M168,252 Q172,236 186,234 H214 Q228,236 232,252 Z" fill="${W}"/>
<rect x="196" y="78" width="8" height="160" rx="4" fill="${W}"/>
<line x1="104" y1="86" x2="296" y2="86" stroke="${W}" stroke-width="${SW}" stroke-linecap="round"/>
<circle cx="200" cy="80" r="11" fill="${W}"/>
<g stroke="${W}" stroke-width="2.5" fill="none" stroke-linecap="round">
  <path d="M110,88 L82,168 M110,88 L138,168"/><path d="M290,88 L262,168 M290,88 L318,168"/>
</g>
<path d="M72,168 H148 Q146,192 110,194 Q74,192 72,168 Z" fill="${W}"/>
<path d="M252,168 H328 Q326,192 290,194 Q254,192 252,168 Z" fill="${W}"/>
<g fill="${TINT}"><rect x="89" y="150" width="42" height="7" rx="3.5"/><rect x="89" y="159" width="42" height="7" rx="3.5"/><rect x="93" y="141" width="34" height="7" rx="3.5"/></g>
<text x="110" y="134" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="40" fill="${W}">$</text>
${mortarboard(290, 146, 54)}
`);

// 2. Work Hours and Amenity Trade-offs.  An office: two women at their desks, one leaving with a briefcase. (made from the original by restyle_originals.py)

// 3. Expanding Access in a Semi-Private Education Market.  A new public school going up.
figures["idn-secondary"] = frame("A new high school building with a construction crane and three students", `
${ground()}
<g stroke="${TINT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">
  <path d="M300,252 V74 M320,252 V74"/>
  <path d="M300,252 L320,222 L300,192 L320,162 L300,132 L320,102 L300,74"/>
  <path d="M220,74 H340 M228,74 L300,52 L320,74"/><line x1="236" y1="74" x2="236" y2="108"/>
</g>
<rect x="228" y="108" width="16" height="10" rx="2" fill="${TINT}"/>
<g fill="${W}">
  <path d="M76,252 V156 L148,112 L220,156 V252 Z"/>
  <rect x="144" y="74" width="4" height="40" rx="2"/><path d="M148,74 L174,82 L148,90 Z"/>
</g>
<circle cx="148" cy="148" r="12" fill="${DISC}"/>
<g fill="${DISC}">
  <rect x="94" y="176" width="20" height="20" rx="3"/><rect x="182" y="176" width="20" height="20" rx="3"/>
  <rect x="94" y="210" width="20" height="20" rx="3"/><rect x="182" y="210" width="20" height="20" rx="3"/>
  <path d="M134,252 V218 Q148,206 162,218 V252 Z"/>
</g>
${person(244, 252, 52, "m")}
${person(272, 252, 46, "f")}
`);

// 4. Linking Vocational Schools to Industry.  A teacher points at a board showing a gear and a computer.
figures.smk = frame("A teacher points at a board showing a gear and a computer", `
${ground()}
<rect x="70" y="74" width="168" height="118" rx="10" fill="none" stroke="${W}" stroke-width="${SW}"/>
<line x1="132" y1="192" x2="116" y2="252" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
<line x1="176" y1="192" x2="192" y2="252" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
<g transform="translate(130 133)" fill="${W}">
  <circle r="22"/>
  ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="-6" y="-31" width="12" height="14" rx="3" transform="rotate(${a})"/>`).join("")}
  <circle r="9" fill="${DISC}"/>
</g>
<g fill="${TINT}">
  <rect x="168" y="112" width="44" height="30" rx="4"/><rect x="186" y="142" width="8" height="8"/><rect x="176" y="150" width="28" height="5" rx="2.5"/>
</g>
<rect x="173" y="117" width="34" height="20" rx="2" fill="${DISC}"/>
${person(300, 252, 110, "f", { hair: "bob", raiseLeft: true, pointer: true, cap: true })}
`);

// 5. Rooted Decisions.  A woman and the city she grew up in. (made from the original by restyle_originals.py)

// 6. Skill Use in Jobs.  Education opens a menu of four skill types.
const tile = (x, y, inner) => `<g transform="translate(${x} ${y})"><rect x="-26" y="-26" width="52" height="52" rx="11" fill="${W}"/><g transform="scale(0.85)">${inner}</g></g>`;
figures["skill-use"] = frame("A graduation cap linked to four skills: social, abstract, adaptive and manual", `
${mortarboard(200, 86, 84)}
<g stroke="${TINT}" stroke-width="4" stroke-linecap="round" fill="none">
  <path d="M200,112 V132 M110,132 H290 M110,132 V150 M170,132 V150 M230,132 V150 M290,132 V150"/>
</g>
${tile(110, 186, `<path d="M-16,-12 H16 Q20,-12 20,-8 V6 Q20,10 16,10 H-2 L-12,19 V10 H-16 Q-20,10 -20,6 V-8 Q-20,-12 -16,-12 Z" fill="${BG}"/>`)}
${tile(170, 186, `<g fill="${BG}"><circle cx="0" cy="-5" r="13"/><rect x="-7" y="7" width="14" height="6" rx="2"/><rect x="-5" y="15" width="10" height="4" rx="2"/></g>`)}
${tile(230, 186, `<g fill="none" stroke="${BG}" stroke-width="5" stroke-linecap="round"><path d="M-14,-4 A15,15 0 0 1 12,-10"/><path d="M14,4 A15,15 0 0 1 -12,10"/></g><g fill="${BG}"><path d="M8,-17 L17,-9 L6,-5 Z"/><path d="M-8,17 L-17,9 L-6,5 Z"/></g>`)}
${tile(290, 186, `<g fill="${BG}" transform="rotate(-40)"><rect x="-3.5" y="-6" width="7" height="28" rx="3.5"/><rect x="-14" y="-18" width="28" height="12" rx="3"/></g>`)}
${ground(80, 320, 236)}
`);

// 7. Gender and Violent Conflict.  A woman crouched in fear, an armed man, palm trees behind. (made from the original by restyle_originals.py)

for (const [id, svg] of Object.entries(figures)) {
  writeFileSync(join(OUT, `fig_${id}.svg`), svg);
  console.log("wrote", `fig_${id}.svg`);
}
