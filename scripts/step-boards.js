/* Raunak Club — the list of step-by-step GIFs ("boards") and a fingerprint for each.
   Used by scripts/make-gifs.js (to make them) and scripts/build.js (to check none is missing or out of date).
   A board's fingerprint covers its title, its steps in words and the exact pictures shown, so changing
   any of those, or redrawing a picture it uses, means its GIF must be made again. */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { FIG } = require("../assets/figures.js");

const A = path.join(__dirname, "..", "activities");
const readJSON = (f) => JSON.parse(fs.readFileSync(path.join(A, f), "utf8"));
const LEVELS = ["active", "steady", "gentle"];
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function boards() {
  const out = [];
  for (const type of ["warmups", "contests", "cooldowns"]) {
    for (const f of fs.readdirSync(path.join(A, type)).filter((x) => x.endsWith(".json")).sort()) {
      const id = f.replace(/\.json$/, "");
      const a = JSON.parse(fs.readFileSync(path.join(A, type, f), "utf8"));
      for (const lv of LEVELS) {
        const v = a.levels[lv];
        out.push({ file: `${id}-${lv}`, title: a.name, sub: v.title, lv, steps: v.steps, show: v.show });
      }
    }
  }
  const five = readJSON("daily-five.json");
  for (const lv of LEVELS) {
    out.push({ file: `daily-five-${lv}`, title: "Daily Five", sub: "Five moves, every morning", lv,
      steps: five.moves.map((m) => `${m.name}. ${m.levels[lv]}`), show: five.moves.map((m) => (m.show || {})[lv]) });
  }
  for (const [name, g] of Object.entries(readJSON("brain-games.json").games)) out.push({ file: `brain-${slug(name)}`, title: name, sub: "Brain game", steps: g.how, show: g.show });
  const morning = readJSON("morning.json");
  for (const k of ["start", "break"]) {
    const m = morning[k];
    out.push({ file: `morning-${k}`, title: m.name, sub: "Every morning", steps: m.how.map((t) => t.replace("{teams}", "2 to 4")), show: m.show });
  }
  return out;
}

const fingerprint = (b) => crypto.createHash("sha1")
  .update(JSON.stringify([b.title, b.sub, b.lv || "", b.steps, b.show, (b.show || []).map((k) => FIG(k))]))
  .digest("hex").slice(0, 12);

const MANIFEST = path.join(__dirname, "..", "assets", "gif", "steps", "manifest.json");
const readManifest = () => (fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {});

module.exports = { boards, fingerprint, readManifest, MANIFEST, slug };
