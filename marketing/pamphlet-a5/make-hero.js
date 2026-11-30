// Generates hero-group.svg: a poster-style scene of neighbours celebrating together
// on the lawn in front of the Santur Aspira towers. Flat silhouettes, site palette.
//   node marketing/pamphlet-a5/make-hero.js
const fs = require("fs");
const path = require("path");

const W = 440, H = 250, GROUND = 214;
const INK = "#102a2b", PEACOCK = "#3f8a88", PEACOCK2 = "#62a19e", MARIGOLD = "#f5b301", SUN = "#fff3cc", SKY = "#ffd451", LEAF = "#dcebdd", RANI = "#b8245e";

// People: x = centre, h = height (feet to top of head), kind = clothing silhouette.
const people = [
  { x: 62,  h: 118, kind: "kurta" },
  { x: 118, h: 106, kind: "saree" },
  { x: 172, h: 121, kind: "kurta", cap: true },
  { x: 226, h: 104, kind: "saree", bun: true },
  { x: 280, h: 116, kind: "shirt" },
  { x: 334, h: 103, kind: "saree" },
  { x: 386, h: 117, kind: "kurta" },
];

const f = (n) => +n.toFixed(1);
let out = [];
const add = (s) => out.push(s);

add(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t">`);
add(`<title id="t">Seven neighbours holding hands and raising them together on the lawn in front of the Santur Aspira towers at sunrise</title>`);
// Sky and sun
add(`<rect width="${W}" height="${H}" fill="${SKY}"/>`);
add(`<circle cx="220" cy="128" r="92" fill="${SUN}" opacity="0.55"/>`);
add(`<circle cx="220" cy="128" r="64" fill="${SUN}"/>`);

// Towers (Santur Aspira): clean blocks with a quiet window grid
function tower(x, y, w, fill, cols, win) {
  add(`<rect x="${x}" y="${y}" width="${w}" height="${GROUND - y + 2}" fill="${fill}"/>`);
  const cw = w / cols;
  for (let r = y + 10; r < GROUND - 14; r += 13) {
    for (let c = 0; c < cols; c++) {
      add(`<rect x="${f(x + c * cw + cw * 0.28)}" y="${r}" width="${f(cw * 0.44)}" height="6" rx="1" fill="${win}" opacity="0.55"/>`);
    }
  }
}
tower(14, 64, 62, PEACOCK, 4, "#cfe5e2");
tower(84, 108, 44, PEACOCK2, 3, "#cfe5e2");
tower(318, 92, 46, PEACOCK2, 3, "#cfe5e2");
tower(370, 48, 60, PEACOCK, 4, "#cfe5e2");

// Lawn
add(`<path d="M0 ${GROUND - 6} Q${W / 2} ${GROUND - 20} ${W} ${GROUND - 6} V${H} H0Z" fill="${LEAF}"/>`);
add(`<path d="M0 ${GROUND + 12} Q${W / 2} ${GROUND + 2} ${W} ${GROUND + 12} V${H} H0Z" fill="#c4dcc6"/>`);

// People as solid ink silhouettes
const hands = []; // raised meeting points between neighbours
function geom(p) {
  const s = p.h / 118;
  const head = 10.5 * s;
  const top = GROUND - p.h;
  return {
    s, head,
    headC: [p.x, top + head],
    neck: top + head * 2 + 2 * s,
    shoulderY: top + head * 2 + 7 * s,
    shoulderW: 13 * s,
    hip: top + p.h * 0.56,
    hipW: 11 * s,
  };
}
const G = people.map(geom);
for (let i = 0; i < people.length - 1; i++) {
  const a = G[i], b = G[i + 1];
  const y = Math.min(a.shoulderY, b.shoulderY) - 30;
  hands.push([(people[i].x + people[i + 1].x) / 2, y]);
}

people.forEach((p, i) => {
  const g = G[i], s = g.s;
  const sw = 7.5 * s; // limb thickness
  const L = [p.x - g.shoulderW + 3 * s, g.shoulderY + 2 * s], R = [p.x + g.shoulderW - 3 * s, g.shoulderY + 2 * s];
  const left = i > 0 ? hands[i - 1] : [p.x - 34 * s, g.shoulderY - 40 * s];
  const right = i < hands.length ? hands[i] : [p.x + 34 * s, g.shoulderY - 40 * s];
  const elbow = (a, b, out) => [f((a[0] + b[0]) / 2 + out), f((a[1] + b[1]) / 2 + 3 * s)];
  // arms
  add(`<path d="M${f(L[0])} ${f(L[1])} Q${elbow(L, left, -4 * s).join(" ")} ${f(left[0])} ${f(left[1])}" fill="none" stroke="${INK}" stroke-width="${f(sw)}" stroke-linecap="round"/>`);
  add(`<path d="M${f(R[0])} ${f(R[1])} Q${elbow(R, right, 4 * s).join(" ")} ${f(right[0])} ${f(right[1])}" fill="none" stroke="${INK}" stroke-width="${f(sw)}" stroke-linecap="round"/>`);
  // legs
  const legTop = g.hip + 4 * s;
  if (p.kind !== "saree") {
    add(`<path d="M${f(p.x - 5 * s)} ${f(legTop)} L${f(p.x - 8 * s)} ${GROUND} M${f(p.x + 5 * s)} ${f(legTop)} L${f(p.x + 8 * s)} ${GROUND}" stroke="${INK}" stroke-width="${f(8.5 * s)}" stroke-linecap="round"/>`);
  } else {
    add(`<path d="M${f(p.x - 4 * s)} ${GROUND - 14 * s} L${f(p.x - 6 * s)} ${GROUND} M${f(p.x + 4 * s)} ${GROUND - 14 * s} L${f(p.x + 6 * s)} ${GROUND}" stroke="${INK}" stroke-width="${f(7 * s)}" stroke-linecap="round"/>`);
  }
  // torso / clothing
  const st = g.shoulderY, sh = g.shoulderW;
  if (p.kind === "kurta") {
    const hem = g.hip + 22 * s;
    add(`<path d="M${f(p.x - sh)} ${f(st + 4 * s)} Q${f(p.x - sh)} ${f(st - 1 * s)} ${f(p.x - sh + 5 * s)} ${f(st - 1 * s)} H${f(p.x + sh - 5 * s)} Q${f(p.x + sh)} ${f(st - 1 * s)} ${f(p.x + sh)} ${f(st + 4 * s)} L${f(p.x + sh + 3 * s)} ${f(hem)} H${f(p.x - sh - 3 * s)} Z" fill="${INK}"/>`);
  } else if (p.kind === "shirt") {
    const hem = g.hip + 6 * s;
    add(`<path d="M${f(p.x - sh)} ${f(st + 4 * s)} Q${f(p.x - sh)} ${f(st - 1 * s)} ${f(p.x - sh + 5 * s)} ${f(st - 1 * s)} H${f(p.x + sh - 5 * s)} Q${f(p.x + sh)} ${f(st - 1 * s)} ${f(p.x + sh)} ${f(st + 4 * s)} L${f(p.x + sh - 1 * s)} ${f(hem)} H${f(p.x - sh + 1 * s)} Z" fill="${INK}"/>`);
  } else {
    // saree: fitted top, flared drape to the ankle, pallu over one shoulder
    const hem = GROUND - 12 * s;
    add(`<path d="M${f(p.x - sh + 1 * s)} ${f(st + 4 * s)} Q${f(p.x - sh + 1 * s)} ${f(st - 1 * s)} ${f(p.x - sh + 6 * s)} ${f(st - 1 * s)} H${f(p.x + sh - 6 * s)} Q${f(p.x + sh - 1 * s)} ${f(st - 1 * s)} ${f(p.x + sh - 1 * s)} ${f(st + 4 * s)} L${f(p.x + sh - 2 * s)} ${f(g.hip)} Q${f(p.x + sh + 6 * s)} ${f(hem - 10 * s)} ${f(p.x + sh + 5 * s)} ${f(hem)} H${f(p.x - sh - 5 * s)} Q${f(p.x - sh - 6 * s)} ${f(hem - 10 * s)} ${f(p.x - sh + 2 * s)} ${f(g.hip)} Z" fill="${INK}"/>`);
  }
  // neck and head
  add(`<rect x="${f(p.x - 3 * s)}" y="${f(g.neck - 3 * s)}" width="${f(6 * s)}" height="${f(6 * s)}" fill="${INK}"/>`);
  add(`<circle cx="${p.x}" cy="${f(g.headC[1])}" r="${f(g.head)}" fill="${INK}"/>`);
  if (p.bun) add(`<circle cx="${f(p.x + 8 * s)}" cy="${f(g.headC[1] - 5 * s)}" r="${f(5 * s)}" fill="${INK}"/>`);
  if (p.cap) add(`<path d="M${f(p.x - 11 * s)} ${f(g.headC[1] - 3 * s)} Q${p.x} ${f(g.headC[1] - 18 * s)} ${f(p.x + 11 * s)} ${f(g.headC[1] - 3 * s)} L${f(p.x + 16 * s)} ${f(g.headC[1] - 2 * s)} Z" fill="${INK}"/>`);
});
// hands where neighbours meet, and the two outer hands
const dot = (x, y) => add(`<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="${INK}"/>`);
hands.forEach(([x, y]) => dot(x, y));

// Marigold accents: dupattas / stoles across a few figures, drawn over the ink
[[1, RANI], [3, MARIGOLD], [5, RANI], [2, MARIGOLD], [4, MARIGOLD], [0, RANI], [6, RANI]].forEach(([i, c]) => {
  const p = people[i], g = G[i], s = g.s;
  const st = g.shoulderY;
  if (p.kind === "saree") {
    add(`<path d="M${f(p.x + g.shoulderW - 4 * s)} ${f(st)} Q${f(p.x)} ${f(g.hip - 6 * s)} ${f(p.x - g.shoulderW - 2 * s)} ${f(g.hip + 18 * s)}" fill="none" stroke="${c}" stroke-width="${f(4.5 * s)}" stroke-linecap="round"/>`);
  } else {
    add(`<path d="M${f(p.x - g.shoulderW + 3 * s)} ${f(st + 1 * s)} Q${f(p.x)} ${f(st + 14 * s)} ${f(p.x + g.shoulderW - 3 * s)} ${f(st + 1 * s)}" fill="none" stroke="${c}" stroke-width="${f(3.6 * s)}" stroke-linecap="round"/>`);
  }
});

// Marigold toran along the top
add(`<path d="M-4 10 Q110 36 220 18 Q330 36 444 10" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
for (let i = 0; i <= 16; i++) {
  const t = i / 16, x = -4 + t * 448;
  const seg = t < 0.5 ? t * 2 : (t - 0.5) * 2;
  const y = t < 0.5 ? (1 - seg) ** 2 * 10 + 2 * (1 - seg) * seg * 36 + seg * seg * 18 : (1 - seg) ** 2 * 18 + 2 * (1 - seg) * seg * 36 + seg * seg * 10;
  add(`<circle cx="${f(x)}" cy="${f(y)}" r="5.2" fill="${MARIGOLD}" stroke="#d99a00" stroke-width="1.4"/>`);
}
add(`</svg>`);
fs.writeFileSync(path.join(__dirname, "hero-group.svg"), out.join("\n") + "\n");
console.log("wrote hero-group.svg");
