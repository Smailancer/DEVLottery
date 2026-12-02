// Generates one static SVG badge per country into badges/ from the same dataset the site uses.
// Run: node scripts/build-badges.js   (CI fails if committed badges are out of date)
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const core = fs.readFileSync(path.join(ROOT, "assets", "core.js"), "utf8");
const rawMatch = core.match(/const RAW=(\[[\s\S]*?\n\]);/);
if (!rawMatch) throw new Error("Could not read RAW dataset from assets/core.js");
const RAW = new Function("return " + rawMatch[1])();

// Same scoring as assets/core.js: EARN 40%, BUY 40% (log-scaled 0.38h..71h), MOVE 20% (visa 23..192)
const lmin = Math.log1p(0.38), lmax = Math.log1p(71);
const cl = (x) => Math.max(0, Math.min(1, x));
const TIERS = [
  { min: 75, tier: "Easy", label: "EASY MODE", bg: "#F2C230", fg: "#111111", outer: "#787266", sep: "#111111" },
  { min: 50, tier: "Normal", label: "NORMAL MODE", bg: "#FBF9F3", fg: "#111111", outer: "#787266", sep: "#111111" },
  { min: 25, tier: "Hard", label: "HARD MODE", bg: "#D95D14", fg: "#FFFFFF", outer: "#F2C230", sep: "#F2C230" },
  { min: 0, tier: "Nightmare", label: "NIGHTMARE MODE", bg: "#C8201A", fg: "#FFFFFF", outer: "#F2C230", sep: "#F2C230" },
];

function badgeSvg(c) {
  const buy = 100 * (1 - cl((Math.log1p(c.hours) - lmin) / (lmax - lmin)));
  const move = 100 * cl((c.visa - 23) / 169);
  const score = Math.round(0.4 * c.earn + 0.4 * buy + 0.2 * move);
  const t = TIERS.find((x) => score >= x.min);
  const left = "DEV LOTTERY";
  const right = `SHIPPING FROM ${t.label} · ${c.iso} ${score}/100`;
  const lw = 112, rw = Math.max(240, right.length * 7.6 + 24), w = Math.round(lw + rw), h = 30;
  const mono = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${left}: ${right}">
  <rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="${t.bg}" stroke="${t.outer}" stroke-width="2"/>
  <rect x="2" y="2" width="${lw - 1}" height="${h - 4}" fill="#111111"/>
  <line x1="${lw + 1}" y1="2" x2="${lw + 1}" y2="${h - 2}" stroke="${t.sep}" stroke-width="1.5"/>
  <text x="${lw / 2 + 1}" y="19" fill="#F2C230" font-family="${mono}" font-size="11" font-weight="700" text-anchor="middle">${left}</text>
  <text x="${lw + rw / 2}" y="19" fill="${t.fg}" font-family="${mono}" font-size="11" font-weight="700" text-anchor="middle">${right}</text>
</svg>
`;
}

const outDir = path.join(ROOT, "badges");
fs.mkdirSync(outDir, { recursive: true });
const wanted = new Set();
for (const row of RAW) {
  const c = { iso: row[0], earn: row[4], hours: row[7], visa: row[8] };
  const file = `${c.iso}.svg`;
  wanted.add(file);
  fs.writeFileSync(path.join(outDir, file), badgeSvg(c));
}
// remove badges for countries that no longer exist
for (const f of fs.readdirSync(outDir)) if (f.endsWith(".svg") && !wanted.has(f)) fs.unlinkSync(path.join(outDir, f));
console.log(`Wrote ${wanted.size} badges to badges/`);
