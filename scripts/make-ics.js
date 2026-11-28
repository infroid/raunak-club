/* Builds one calendar file per batch from assets/plan.js.  Run: node scripts/make-ics.js */
const fs = require("fs");
const path = require("path");
const { PLAN } = require("../assets/plan.js");

const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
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

PLAN.batches.forEach((batch) => {
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//Raunaq Club//${batch.name}//EN`, "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:Raunaq Club, ${batch.name}`, "X-WR-TIMEZONE:Asia/Kolkata",
    "BEGIN:VTIMEZONE", "TZID:Asia/Kolkata", "BEGIN:STANDARD", "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0530", "TZOFFSETTO:+0530", "TZNAME:IST", "END:STANDARD", "END:VTIMEZONE",
  ];
  PLAN.days.forEach((day) => {
    const g = PLAN.games[day.game];
    const v = g[batch.level];
    const w = PLAN.warmups[day.warm];
    const c = PLAN.cooldowns[day.cool];
    const date = day.date.replace(/-/g, "");
    const at = (i) => clock(batch.start, PLAN.slots[i]);
    const text = [
      day.phase === "trial" ? "Free trial week" : `January, week ${day.w}: ${PLAN.weeks[day.w].name}`,
      "",
      `${at(0)}  Namaste and the team draw (${g.teams} teams)`,
      `${at(1)}  Warm-up: ${w.name}`,
      `${at(2)}  Today's contest: ${g.name} (${v.title})`,
      `   How you win: ${g.play}${v.score ? " " + v.score : ""}`,
      `   Fair play: ${g.fair}`,
      `   How much: ${v.dose}`,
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
      `SUMMARY:${esc(`Raunaq Club: ${g.name}${day.label ? ` (${day.label})` : ""}`)}`,
      `LOCATION:${esc("Society clubhouse")}`,
      `DESCRIPTION:${esc(text)}`,
      "END:VEVENT",
    );
  });
  lines.push("END:VCALENDAR");
  const file = `raunaq-club-${batch.id}-batch.ics`;
  fs.writeFileSync(path.join(__dirname, "..", file), lines.map(fold).join("\r\n") + "\r\n");
  console.log(`Wrote ${PLAN.days.length} events to ${file}`);
});
