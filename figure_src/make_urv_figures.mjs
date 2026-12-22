// Figures for the unlisted URV how-to section (content/urv/), in the same style as the
// research and teaching figures (see make_figures.mjs): red-orange canvas, lighter disc,
// white flat pictograms, one peach tint, a shared ground line.
// Two outputs per pictogram:
//   fig_<id>.svg     4:3 card figure (launcher cards, like the teaching page)
//   banner_<id>.svg  wide header banner for the section page: abstract shapes on the left
//                    (circles, rings, a dot grid, one navy accent), the pictogram on the right.
// Run:  node figure_src/make_urv_figures.mjs   (writes content/urv/images/)
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "content", "urv", "images");
mkdirSync(OUT, { recursive: true });

const BG = "#dd2c00";    // site primary
const DISC = "#e5491d";  // backdrop disc
const W = "#ffffff";
const TINT = "#f6b49d";
const NAVY = "#0B0C6B";  // site secondary, used once per banner as an accent

const ground = (x1 = 64, x2 = 336, y = 252) =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${W}" stroke-width="6" stroke-linecap="round"/>`;

// Pictograms, drawn in the 400x300 card space (disc centred at 200,148).
const pics = {};

pics["new-hires"] = { title: "A suitcase and a passport", body: `
${ground()}
<path d="M168,112 V92 Q168,82 178,82 H222 Q232,82 232,92 V112" fill="none" stroke="${W}" stroke-width="9" stroke-linecap="round"/>
<rect x="112" y="110" width="176" height="130" rx="16" fill="${W}"/>
<g fill="${TINT}"><rect x="146" y="110" width="12" height="130"/><rect x="242" y="110" width="12" height="130"/></g>
<g fill="${W}"><circle cx="136" cy="246" r="8"/><circle cx="264" cy="246" r="8"/></g>
<g transform="rotate(-8 300 200)">
  <rect x="262" y="148" width="72" height="98" rx="8" fill="${TINT}"/>
  <circle cx="298" cy="188" r="17" fill="none" stroke="${BG}" stroke-width="4"/>
  <path d="M281,188 H315 M298,171 Q288,188 298,205 M298,171 Q308,188 298,205" fill="none" stroke="${BG}" stroke-width="3"/>
  <rect x="280" y="218" width="36" height="5" rx="2.5" fill="${BG}"/>
</g>` };

pics.certification = { title: "A certificate with a ribbon seal", body: `
${ground()}
<rect x="96" y="70" width="208" height="150" rx="10" fill="${W}"/>
<rect x="110" y="84" width="180" height="122" rx="6" fill="none" stroke="${TINT}" stroke-width="4"/>
<g fill="${TINT}">
  <rect x="140" y="104" width="120" height="10" rx="5"/>
  <rect x="128" y="130" width="100" height="7" rx="3.5"/><rect x="128" y="146" width="86" height="7" rx="3.5"/>
  <rect x="128" y="162" width="94" height="7" rx="3.5"/>
</g>
<path d="M240,190 L228,240 L246,230 L256,246 L262,198 Z" fill="${TINT}"/>
<path d="M266,190 L278,240 L260,230 L250,246 L244,198 Z" fill="${TINT}"/>
<circle cx="253" cy="182" r="26" fill="${BG}"/>
<circle cx="253" cy="182" r="16" fill="none" stroke="${W}" stroke-width="4"/>` };

const tick = (x, y) => `<path d="M${x - 9},${y} L${x - 2},${y + 7} L${x + 11},${y - 8}" fill="none" stroke="${BG}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
pics.procedures = { title: "A clipboard with a ticked checklist", body: `
${ground()}
<rect x="128" y="64" width="144" height="182" rx="12" fill="${W}"/>
<rect x="168" y="52" width="64" height="26" rx="8" fill="${TINT}"/>
<g fill="${TINT}"><rect x="190" y="112" width="62" height="8" rx="4"/><rect x="190" y="152" width="62" height="8" rx="4"/><rect x="190" y="192" width="62" height="8" rx="4"/></g>
<g fill="none" stroke="${TINT}" stroke-width="4"><rect x="150" y="104" width="24" height="24" rx="5"/><rect x="150" y="144" width="24" height="24" rx="5"/><rect x="150" y="184" width="24" height="24" rx="5"/></g>
${tick(162, 116)}${tick(162, 156)}` };

const coin = (x, y) => `<rect x="${x - 34}" y="${y}" width="68" height="16" rx="8" fill="${W}"/><rect x="${x - 26}" y="${y + 5}" width="52" height="5" rx="2.5" fill="${TINT}"/>`;
pics.funding = { title: "Stacks of coins and a euro coin", body: `
${ground()}
${[0, 1, 2, 3, 4, 5].map((i) => coin(130, 234 - i * 18)).join("")}
${[0, 1, 2, 3].map((i) => coin(204, 234 - i * 18)).join("")}
<circle cx="276" cy="150" r="46" fill="${W}"/>
<circle cx="276" cy="150" r="36" fill="none" stroke="${TINT}" stroke-width="4"/>
<text x="276" y="168" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="50" fill="${BG}">&#8364;</text>` };

// Departmental contacts: a contact card with a person, next to an envelope.
pics.contacts = { title: "A contact card and an envelope", body: `
${ground()}
<rect x="88" y="92" width="150" height="112" rx="12" fill="${W}"/>
<circle cx="128" cy="134" r="16" fill="${TINT}"/>
<path d="M104,182 Q104,160 128,160 Q152,160 152,182 Z" fill="${TINT}"/>
<g fill="${TINT}"><rect x="166" y="124" width="54" height="8" rx="4"/><rect x="166" y="142" width="44" height="6" rx="3"/><rect x="166" y="156" width="50" height="6" rx="3"/></g>
<g transform="rotate(6 280 190)">
  <rect x="222" y="150" width="112" height="80" rx="8" fill="${TINT}"/>
  <path d="M226,156 L278,196 L330,156" fill="none" stroke="${BG}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
</g>` };

// The expenses guide gets an invoice: a receipt with a torn edge and a euro total.
pics.expenses = { title: "An invoice with a euro total", body: `
${ground()}
<path d="M132,60 H268 V236 L251,226 L234,236 L217,226 L200,236 L183,226 L166,236 L149,226 L132,236 Z" fill="${W}"/>
<g fill="${TINT}">
  <rect x="152" y="84" width="70" height="10" rx="5"/>
  <rect x="152" y="112" width="96" height="6" rx="3"/><rect x="152" y="128" width="96" height="6" rx="3"/>
  <rect x="152" y="144" width="96" height="6" rx="3"/><rect x="152" y="160" width="60" height="6" rx="3"/>
</g>
<line x1="152" y1="182" x2="248" y2="182" stroke="${BG}" stroke-width="3" stroke-dasharray="6 5"/>
<text x="246" y="212" text-anchor="end" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="26" fill="${BG}">&#8364;500</text>` };

// New-hires subpages (added last so the earlier banners keep their seeds).
// Degree equivalence: a graduation cap over two diplomas joined by an equals sign.
const scroll = (x, y) => `<rect x="${x}" y="${y}" width="84" height="56" rx="8" fill="${W}"/><g fill="${TINT}"><rect x="${x + 14}" y="${y + 16}" width="56" height="6" rx="3"/><rect x="${x + 14}" y="${y + 30}" width="40" height="6" rx="3"/></g>`;
pics["degree-equivalence"] = { title: "A graduation cap over two equal diplomas", body: `
${ground()}
<path d="M200,62 L292,98 L200,134 L108,98 Z" fill="${W}"/>
<path d="M150,114 V146 Q200,168 250,146 V114 L200,134 Z" fill="${TINT}"/>
<path d="M276,104 V146" stroke="${W}" stroke-width="5" stroke-linecap="round"/><circle cx="276" cy="150" r="7" fill="${W}"/>
${scroll(86, 184)}${scroll(230, 184)}
<g fill="${W}"><rect x="184" y="200" width="32" height="7" rx="3.5"/><rect x="184" y="216" width="32" height="7" rx="3.5"/></g>` };

// Visa: an open passport with a round entry stamp.
pics.visa = { title: "An open passport with an entry stamp", body: `
${ground()}
<rect x="96" y="84" width="208" height="150" rx="12" fill="${W}"/>
<line x1="200" y1="92" x2="200" y2="226" stroke="${TINT}" stroke-width="4"/>
<circle cx="146" cy="134" r="22" fill="${TINT}"/>
<path d="M118,196 Q118,170 146,170 Q174,170 174,196 Z" fill="${TINT}"/>
<g fill="${TINT}"><rect x="118" y="208" width="56" height="6" rx="3"/></g>
<g transform="rotate(-12 252 158)">
  <circle cx="252" cy="158" r="34" fill="none" stroke="${BG}" stroke-width="5"/>
  <circle cx="252" cy="158" r="24" fill="none" stroke="${BG}" stroke-width="2.5"/>
  <rect x="232" y="153" width="40" height="10" rx="3" fill="${BG}"/>
</g>` };

// Arrival: a house with a key in front.
pics.arrival = { title: "A house and a key", body: `
${ground()}
<path d="M110,140 L200,72 L290,140" fill="none" stroke="${W}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="128" y="132" width="144" height="114" fill="${W}"/>
<rect x="182" y="178" width="36" height="68" rx="4" fill="${TINT}"/>
<rect x="144" y="152" width="28" height="28" rx="4" fill="${TINT}"/><rect x="228" y="152" width="28" height="28" rx="4" fill="${TINT}"/>
<g transform="rotate(-20 300 206)">
  <circle cx="278" cy="206" r="18" fill="${TINT}"/><circle cx="278" cy="206" r="7" fill="${BG}"/>
  <rect x="294" y="202" width="48" height="9" rx="3" fill="${TINT}"/>
  <rect x="326" y="210" width="7" height="12" fill="${TINT}"/><rect x="336" y="210" width="6" height="9" fill="${TINT}"/>
</g>` };

// Department: a university building with columns and a flag.
pics.department = { title: "A university building with columns", body: `
${ground()}
<path d="M200,52 V82" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
<path d="M202,54 L232,62 L202,70 Z" fill="${TINT}"/>
<path d="M104,124 L200,82 L296,124 Z" fill="${W}"/>
<rect x="112" y="128" width="176" height="14" rx="3" fill="${TINT}"/>
<g fill="${W}">${[128, 166, 204, 242].map((x) => `<rect x="${x}" y="148" width="22" height="80" rx="3"/>`).join("")}</g>
<rect x="100" y="230" width="200" height="16" rx="4" fill="${W}"/>` };

// Seminars: a presentation screen with a chart, a speaker and the audience.
pics.seminars = { title: "A speaker presenting to an audience", body: `
${ground()}
<rect x="96" y="62" width="156" height="108" rx="10" fill="${W}"/>
<path d="M116,146 L150,118 L180,130 L228,86" fill="none" stroke="${BG}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="${TINT}"><rect x="116" y="78" width="60" height="8" rx="4"/><rect x="116" y="94" width="40" height="6" rx="3"/></g>
<circle cx="290" cy="118" r="18" fill="${W}"/>
<path d="M262,190 Q262,144 290,144 Q318,144 318,190 Z" fill="${W}"/>
<path d="M256,176 H324 L314,246 H266 Z" fill="${TINT}"/>
<g fill="${W}">${[112, 166, 220].map((x) => `<circle cx="${x}" cy="206" r="13"/><path d="M${x - 21},249 Q${x - 21},224 ${x},224 Q${x + 21},224 ${x + 21},249 Z"/>`).join("")}</g>` };

const card = ({ title, body }) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${title}">
<title>${title}</title>
<rect width="400" height="300" fill="${BG}"/>
<circle cx="200" cy="148" r="122" fill="${DISC}"/>
${body}
</svg>
`;

// Abstract left side of a banner. seed shifts the composition so each section looks different.
function abstract(seed) {
  const r = (i) => { const x = Math.sin(seed * 97.13 + i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  const big = [
    `<circle cx="${120 + r(1) * 120}" cy="${40 + r(2) * 60}" r="${130 + r(3) * 40}" fill="${DISC}"/>`,
    `<circle cx="${420 + r(4) * 140}" cy="${200 + r(5) * 60}" r="${90 + r(6) * 40}" fill="${DISC}"/>`,
  ].join("");
  const navy = `<path d="M${300 + r(7) * 160},260 a${60 + r(8) * 30},${60 + r(8) * 30} 0 0 1 ${2 * (60 + r(8) * 30)},0 Z" fill="${NAVY}"/>`;
  const rings = [
    `<circle cx="${260 + r(9) * 120}" cy="${70 + r(10) * 40}" r="${34 + r(11) * 16}" fill="none" stroke="${TINT}" stroke-width="5"/>`,
    `<circle cx="${60 + r(12) * 80}" cy="${200 + r(13) * 30}" r="${18 + r(14) * 10}" fill="none" stroke="${W}" stroke-width="4"/>`,
  ].join("");
  const ox = 520 + r(15) * 60, oy = 36 + r(16) * 30;
  const dots = [];
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) dots.push(`<circle cx="${ox + i * 18}" cy="${oy + j * 18}" r="3.2" fill="${W}" opacity="0.75"/>`);
  const arc = `<path d="M${40 + r(17) * 60},${110 + r(18) * 30} q60,-50 120,0 t120,0" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round" opacity="0.9"/>`;
  const pill = `<rect x="${380 + r(19) * 80}" y="${120 + r(20) * 30}" width="${70 + r(21) * 30}" height="18" rx="9" fill="${TINT}"/>`;
  return big + navy + rings + dots.join("") + arc + pill;
}

const banner = ({ title, body }, seed) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 260" role="img" aria-label="${title}" preserveAspectRatio="xMidYMid slice">
<title>${title}</title>
<rect width="1000" height="260" fill="${BG}"/>
${abstract(seed)}
<g transform="translate(640 -20) scale(0.95)">
<circle cx="200" cy="148" r="122" fill="${DISC}"/>
${body}
</g>
</svg>
`;

let seed = 1;
for (const [id, pic] of Object.entries(pics)) {
  if (id !== "expenses") { writeFileSync(join(OUT, `fig_${id}.svg`), card(pic)); console.log("wrote", `fig_${id}.svg`); }
  writeFileSync(join(OUT, `banner_${id}.svg`), banner(pic, seed++));
  console.log("wrote", `banner_${id}.svg`);
}
