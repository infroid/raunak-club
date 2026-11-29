/* Raunaq Club — checks the activities and the plan, then writes the files the site reads.

     node scripts/build.js          check, then write assets/activities.js and one .ics per batch
     node scripts/build.js --check  check only; fail if a written file is out of date (for CI)

   No dependencies: plain Node 18 or later. */
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIR = path.join(ROOT, "activities");
const CHECK_ONLY = process.argv.includes("--check");
const readJSON = (f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8"));

const { PLAN } = require("../assets/plan.js");
const { FIG } = require("../assets/figures.js");
const levelsFile = readJSON("levels.json");
const { sources } = readJSON("sources.json");
const tags = readJSON("tags.json");
const assessment = readJSON("assessment.json");
const LEVEL_IDS = levelsFile.levels.map((l) => l.id);

/* ---- Load and check every activity ---- */
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const isText = (v) => typeof v === "string" && v.trim().length > 0;
const isTextList = (v, min = 1) => Array.isArray(v) && v.length >= min && v.every(isText);

const activities = {};
for (const type of Object.keys(tags.types)) {
  const files = fs.readdirSync(path.join(DIR, type)).filter((f) => f.endsWith(".json")).sort();
  for (const file of files) {
    const id = file.replace(/\.json$/, "");
    const where = `activities/${type}/${file}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) fail(where, "file name must be lower-case words joined by hyphens");
    if (activities[id]) { fail(where, `id "${id}" is already used in ${activities[id].type}`); continue; }
    let a;
    try { a = JSON.parse(fs.readFileSync(path.join(DIR, type, file), "utf8")); } catch (e) { fail(where, `not valid JSON (${e.message})`); continue; }
    delete a.$schema;

    const known = ["name", "summary", "focus", "sources", "kit", "contest", "levels", "cues", "safety"];
    Object.keys(a).filter((k) => !known.includes(k)).forEach((k) => fail(where, `unknown field "${k}"`));
    ["name", "summary", "safety"].forEach((k) => { if (!isText(a[k])) fail(where, `"${k}" must be text`); });
    if (!isTextList(a.cues)) fail(where, `"cues" must list at least one cue`);
    if (!Array.isArray(a.kit) || !a.kit.every(isText)) fail(where, `"kit" must be a list of text`);
    if (!isTextList(a.focus)) fail(where, `"focus" must list at least one of: ${Object.keys(tags.focus).join(", ")}`);
    else a.focus.filter((f) => !tags.focus[f]).forEach((f) => fail(where, `unknown focus "${f}"`));
    (a.sources || []).filter((s) => !sources[s]).forEach((s) => fail(where, `unknown source "${s}" (add it to activities/sources.json)`));

    if (type === "contests") {
      const c = a.contest;
      if (!c) fail(where, `contests need a "contest" block`);
      else {
        if (![2, 4].includes(c.teams)) fail(where, `"contest.teams" must be 2 or 4`);
        if (!isText(c.play)) fail(where, `"contest.play" must be text`);
        if (!isText(c.fair)) fail(where, `"contest.fair" must be text`);
      }
    } else if (a.contest) fail(where, `only contests have a "contest" block`);

    if (!a.levels || typeof a.levels !== "object") { fail(where, `"levels" is missing`); continue; }
    Object.keys(a.levels).filter((k) => !LEVEL_IDS.includes(k)).forEach((k) => fail(where, `unknown level "${k}"`));
    for (const lv of LEVEL_IDS) {
      const v = a.levels[lv];
      const w = `${where} > ${lv}`;
      if (!v) { fail(where, `missing the "${lv}" version`); continue; }
      Object.keys(v).filter((k) => !["title", "art", "steps", "dose", "score", "harder"].includes(k)).forEach((k) => fail(w, `unknown field "${k}"`));
      if (!isText(v.title)) fail(w, `"title" must be text`);
      if (!isText(v.dose)) fail(w, `"dose" must be text`);
      if (!isTextList(v.steps, 2) || v.steps.length > 6) fail(w, `"steps" must list 2 to 6 steps`);
      if (v.art !== undefined && !FIG(v.art)) fail(w, `picture "${v.art}" does not exist in assets/figures.js`);
      ["score", "harder"].forEach((k) => { if (v[k] !== undefined && !isText(v[k])) fail(w, `"${k}" must be text`); });
      if (type === "contests" && !v.art) fail(w, `contests need a picture ("art")`);
    }
    activities[id] = { id, type, ...a };
  }
}

/* ---- Check the plan against the activities ---- */
const slotType = { warm: "warmups", game: "contests", cool: "cooldowns" };
const seenDates = new Set();
PLAN.days.forEach((d) => {
  const where = `assets/plan.js, ${d.date}`;
  if (seenDates.has(d.date)) fail(where, "date appears twice");
  seenDates.add(d.date);
  if (!PLAN.weeks[d.w]) fail(where, `unknown week "${d.w}"`);
  if (!PLAN.phases[d.phase]) fail(where, `unknown phase "${d.phase}"`);
  for (const [slot, type] of Object.entries(slotType)) {
    const a = activities[d[slot]];
    if (!a) fail(where, `${slot} "${d[slot]}" is not an activity`);
    else if (a.type !== type) fail(where, `${slot} "${d[slot]}" is a ${tags.types[a.type].name.toLowerCase()}, not a ${tags.types[type].name.toLowerCase()}`);
  }
});
PLAN.batches.forEach((b) => { if (!/^\d{2}:\d{2}$/.test(b.start)) fail(`assets/plan.js, batch ${b.id}`, "start must look like 08:30"); });

/* ---- Check the fitness check rules ---- */
(() => {
  const where = "activities/assessment.json";
  const outcomes = ["notEligible", "physioFirst"];
  const testIds = new Set();
  (assessment.screening.questions || []).forEach((q) => {
    if (!isText(q.id) || !isText(q.q)) fail(where, "every screening question needs an id and a question");
    if (!outcomes.includes(q.ifYes)) fail(where, `screening "${q.id}": ifYes must be one of ${outcomes.join(", ")}`);
  });
  (assessment.tests.questions || []).forEach((q) => {
    testIds.add(q.id);
    if (!isText(q.id) || !isText(q.q)) fail(where, "every test needs an id and a question");
    if (!Array.isArray(q.options) || q.options.length < 2) fail(where, `test "${q.id}" needs at least two options`);
    else q.options.forEach((o) => {
      if (!isText(o.label) || typeof o.points !== "number") fail(where, `test "${q.id}": each option needs a label and numeric points`);
      if (o.result !== undefined && o.result !== "notEligible") fail(where, `test "${q.id}": an option's result can only be notEligible`);
    });
  });
  let last = Infinity;
  (assessment.levels || []).forEach((r) => {
    if (!LEVEL_IDS.includes(r.level)) fail(where, `unknown level "${r.level}"`);
    if (typeof r.minScore !== "number" || r.minScore > last) fail(where, "levels must run from hardest to easiest with falling minScore");
    last = r.minScore;
    Object.keys(r.require || {}).filter((k) => !testIds.has(k)).forEach((k) => fail(where, `level "${r.level}" requires unknown test "${k}"`));
  });
  [...LEVEL_IDS, ...outcomes].filter((k) => !isText((assessment.results || {})[k])).forEach((k) => fail(where, `missing result text for "${k}"`));
  if (!isText(assessment.final)) fail(where, `"final" must be text`);
  delete assessment.$comment;
})();

if (errors.length) {
  console.error(`Found ${errors.length} problem${errors.length > 1 ? "s" : ""}:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}

/* Which mornings use each activity, so the library can link to the plan. */
const used = {};
PLAN.days.forEach((d) => Object.keys(slotType).forEach((s) => (used[d[s]] = used[d[s]] || []).push(d.date)));
Object.values(activities).forEach((a) => { a.dates = used[a.id] || []; });

/* ---- Outputs ---- */
const outputs = {};

const library = {
  levels: levelsFile.levels, rules: levelsFile.rules, assessment,
  focus: tags.focus, types: tags.types, sources, activities,
};
outputs["assets/activities.js"] =
  "/* Generated by scripts/build.js from the files in activities/. Do not edit by hand. */\n" +
  `const LIBRARY = ${JSON.stringify(library, null, 1)};\n` +
  'if (typeof module !== "undefined") module.exports = { LIBRARY };\n';

/* One calendar file per batch. */
const icsEsc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
const fold = (line) => {
  const out = [];
  let cur = "";
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch) > 73) { out.push(cur); cur = " " + ch; } else cur += ch;
  }
  out.push(cur);
  return out.join("\r\n");
};
const hhmm = (start, offset) => {
  const [h, m] = start.split(":").map(Number);
  const t = h * 60 + m + offset;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}${String(t % 60).padStart(2, "0")}`;
};
const clock = (start, offset) => { const t = hhmm(start, offset); return `${+t.slice(0, 2)}:${t.slice(2)}`; };
const levelNames = Object.fromEntries(levelsFile.levels.map((l) => [l.id, l.name]));

PLAN.batches.forEach((batch) => {
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//Raunaq Club//${batch.name}//EN`, "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:Raunaq Club, ${batch.name}`, "X-WR-TIMEZONE:Asia/Kolkata",
    "BEGIN:VTIMEZONE", "TZID:Asia/Kolkata", "BEGIN:STANDARD", "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0530", "TZOFFSETTO:+0530", "TZNAME:IST", "END:STANDARD", "END:VTIMEZONE",
  ];
  PLAN.days.forEach((day) => {
    const g = activities[day.game];
    const w = activities[day.warm];
    const c = activities[day.cool];
    const date = day.date.replace(/-/g, "");
    const at = (i) => clock(batch.start, PLAN.slots[i]);
    const text = [
      day.phase === "trial" ? "Free trial week" : `January, week ${day.w}: ${PLAN.weeks[day.w].name}`,
      "",
      `${at(0)}  Namaste and the team draw (${g.contest.teams} teams)`,
      `${at(1)}  Warm-up: ${w.name}`,
      `${at(2)}  Today's contest: ${g.name}`,
      `   How you win: ${g.contest.play}`,
      ...LEVEL_IDS.map((lv) => `   ${levelNames[lv]}: ${g.levels[lv].title}. ${g.levels[lv].dose}${g.levels[lv].score ? " " + g.levels[lv].score : ""}`),
      `${at(3)}  Chai and gupshup`,
      `${at(4)}  Breathe and stretch: ${c.name}`,
      `${at(5)}  ${day.gyan}. Then: ${day.brain}`,
      "",
      "Bring: walking shoes, a 500 ml water bottle, a small towel, your own medicines.",
    ].join("\n");
    lines.push(
      "BEGIN:VEVENT",
      `UID:raunaq-${day.date}-${batch.id}@raunaq-club`,
      "DTSTAMP:20261129T000000Z",
      `DTSTART;TZID=Asia/Kolkata:${date}T${hhmm(batch.start, 0)}00`,
      `DTEND;TZID=Asia/Kolkata:${date}T${hhmm(batch.start, PLAN.minutes)}00`,
      `SUMMARY:${icsEsc(`Raunaq Club: ${g.name}${day.label ? ` (${day.label})` : ""}`)}`,
      `LOCATION:${icsEsc("Society clubhouse")}`,
      `DESCRIPTION:${icsEsc(text)}`,
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  outputs[`raunaq-club-${batch.id}-batch.ics`] = lines.map(fold).join("\r\n") + "\r\n";
});

const counts = Object.keys(tags.types).map((t) => `${Object.values(activities).filter((a) => a.type === t).length} ${tags.types[t].plural.toLowerCase()}`).join(", ");
if (CHECK_ONLY) {
  const stale = Object.entries(outputs).filter(([f, body]) => {
    const p = path.join(ROOT, f);
    return !fs.existsSync(p) || fs.readFileSync(p, "utf8") !== body;
  }).map(([f]) => f);
  if (stale.length) {
    console.error(`Out of date: ${stale.join(", ")}. Run: node scripts/build.js`);
    process.exit(1);
  }
  console.log(`All good: ${counts}, ${PLAN.days.length} mornings.`);
} else {
  Object.entries(outputs).forEach(([f, body]) => fs.writeFileSync(path.join(ROOT, f), body));
  console.log(`Checked ${counts} and ${PLAN.days.length} mornings. Wrote ${Object.keys(outputs).join(", ")}.`);
}
