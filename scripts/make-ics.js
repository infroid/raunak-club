/* Builds the calendar file from assets/december.js.  Run: node scripts/make-ics.js */
const fs = require("fs");
const path = require("path");
const { PLAN } = require("../assets/december.js");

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
const pad = (n) => String(n).padStart(2, "0");

const lines = [
  "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Raunaq Club//December 2026//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
  "X-WR-CALNAME:Raunaq Club", "X-WR-TIMEZONE:Asia/Kolkata",
  "BEGIN:VTIMEZONE", "TZID:Asia/Kolkata", "BEGIN:STANDARD", "DTSTART:19700101T000000",
  "TZOFFSETFROM:+0530", "TZOFFSETTO:+0530", "TZNAME:IST", "END:STANDARD", "END:VTIMEZONE",
];

PLAN.days.forEach((day) => {
  const g = PLAN.games[day.game];
  const w = PLAN.warmups[day.warm];
  const c = PLAN.cooldowns[day.cool];
  const date = `202612${pad(day.d)}`;
  const text = [
    `Week ${day.w}: ${PLAN.weeks[day.w].name}`,
    "",
    `10:00  Namaste: ${day.open}`,
    `10:10  Warm-up: ${w.name}`,
    `10:25  ${g.name}. ${g.goal}`,
    `   Active: ${g.active.title}. ${g.active.dose}`,
    `   Gentle: ${g.gentle.title}. ${g.gentle.dose}`,
    "10:45  Chai and gupshup",
    `11:00  Breathe and stretch: ${c.name}`,
    `11:15  ${day.gyan}. Then: ${day.brain}`,
    "",
    `Bring: walking shoes, a 500 ml water bottle, a small towel, your own medicines.`,
  ].join("\n");
  lines.push(
    "BEGIN:VEVENT",
    `UID:raunaq-2026-12-${pad(day.d)}@raunaq-club`,
    "DTSTAMP:20261128T000000Z",
    `DTSTART;TZID=Asia/Kolkata:${date}T100000`,
    `DTEND;TZID=Asia/Kolkata:${date}T113000`,
    `SUMMARY:${esc("Raunaq Club: " + g.name)}`,
    `LOCATION:${esc("Society clubhouse")}`,
    `DESCRIPTION:${esc(text)}`,
    "END:VEVENT",
  );
});
lines.push("END:VCALENDAR");

const out = path.join(__dirname, "..", "raunaq-december-2026.ics");
fs.writeFileSync(out, lines.map(fold).join("\r\n") + "\r\n");
console.log(`Wrote ${PLAN.days.length} events to ${path.basename(out)}`);
