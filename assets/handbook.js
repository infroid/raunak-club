/* Raunak Club — the partner handbook.
   handbook.html shows the Markdown files in ops/ (business operations) and playbook/ (sessions)
   as web pages, so there is one source: edit the .md file and the page changes.
   Add or reorder chapters in BOOK below. A chapter whose file is missing shows a short note. */

const BOOK = [
  { group: "Start here", items: [
    ["ops/README", "Overview and the Raunak Club standard"],
    ["ops/00-launch-countdown", "Launch countdown"],
  ] },
  { group: "Open a club", items: [
    ["ops/01-society-and-rwa", "Society and RWA approval"],
    ["ops/02-venue-setup", "Venue setup"],
    ["ops/03-staff", "Staff: roles, hiring, training"],
    ["ops/10-equipment", "Equipment and costs"],
    ["ops/11-marketing-playbook", "Marketing playbook"],
  ] },
  { group: "Members", items: [
    ["ops/04-member-intake", "Member intake and consent"],
    ["ops/05-enrolment-and-payments", "Enrolment day and payments"],
    ["ops/06-trial-week", "Free trial week"],
    ["ops/08-attendance-and-progress", "Attendance and progress"],
  ] },
  { group: "Every morning", items: [
    ["ops/07-daily-session", "Daily session"],
    ["playbook/README", "Session playbook: overview"],
    ["playbook/01-programme-design", "Programme design"],
    ["playbook/02-session-runbook", "Session runbook"],
    ["playbook/03-numbers-protocol", "Progress checks"],
    ["playbook/04-trial-week-operations", "Trial week operations"],
    ["playbook/day-sheets-trial-week", "Day sheets: trial week"],
    ["playbook/day-sheets-january-2027", "Day sheets: January 2027"],
  ] },
  { group: "Safety (staff only)", items: [
    ["ops/09-safety-and-emergencies", "Safety, incidents and emergencies"],
    ["playbook/05-safety-review", "Activity safety review"],
  ] },
  { group: "Money and terms", items: [
    ["ops/12-finances", "Finances and break-even"],
    ["ops/13-franchise", "Franchise terms"],
  ] },
  { group: "Quality", items: [
    ["ops/14-programme-quality", "Programme quality"],
    ["playbook/physio-review", "Physiotherapist sign-off pack"],
  ] },
];
const FORMS = [
  { href: "forms/raunak-club-enrolment-form.pdf", label: "Enrolment form (PDF, pilot version)" },
];

const CHAPTERS = BOOK.flatMap((g) => g.items.map(([id, title]) => ({ id, title })));
const DEFAULT = CHAPTERS[0].id;

/* ---- A small Markdown renderer: headings, paragraphs, lists, tables, quotes, code ---- */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/[^a-z0-9ऀ-ॿ]+/g, "-").replace(/^-|-$/g, "");

// Turn a link inside chapter `from` into a site link: other .md files become handbook pages.
function resolve(href, from) {
  if (/^(https?:|mailto:|tel:|#)/.test(href)) return href;
  const [file, hash] = href.split("#");
  if (!file.endsWith(".md")) return href;
  const parts = from.split("/").slice(0, -1);
  for (const p of file.replace(/\.md$/, "").split("/")) {
    if (p === "..") parts.pop(); else if (p !== ".") parts.push(p);
  }
  return `#${parts.join("/")}${hash ? "/" + hash : ""}`;
}

function inline(text, from) {
  const codes = [];
  let s = esc(text).replace(/`([^`]+)`/g, (_, c) => {
    const m = c.match(/^((?:ops|playbook)\/[\w.-]+\.md)$/);
    const page = c.match(/^[\w-]+\.html(#[\w-]+)?$/);
    codes.push(m ? `<a href="#${m[1].replace(/\.md$/, "")}"><code>${c}</code></a>`
      : page ? `<a href="${c}"><code>${c}</code></a>` : `<code>${c}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => `<a href="${resolve(h.replace(/&amp;/g, "&"), from)}">${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")
    .replace(/(^|[\s(])_([^_\s][^_]*)_(?=[\s).,;:]|$)/g, "$1<em>$2</em>");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[i]);
}

function render(md, from) {
  const lines = md.replace(/\r/g, "").split("\n");
  const out = [];
  let i = 0;
  const isTableRow = (l) => /^\s*\|.*\|\s*$/.test(l);
  const cells = (l) => l.trim().replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim());
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }
    let m;
    if ((m = line.match(/^```/))) {
      const buf = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i += 1;
      out.push(`<pre class="hb-pre">${esc(buf.join("\n"))}</pre>`);
    } else if ((m = line.match(/^(#{1,4})\s+(.*)$/))) {
      const lvl = m[1].length;
      const html = inline(m[2], from);
      out.push(`<h${lvl} id="${slug(m[2])}">${html}</h${lvl}>`);
      i += 1;
    } else if (/^(-{3,}|\*{3,})\s*$/.test(line)) {
      out.push("<hr>");
      i += 1;
    } else if (/^>/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>/.test(lines[i])) buf.push(lines[i++].replace(/^> ?/, ""));
      out.push(`<blockquote class="hb-quote">${render(buf.join("\n"), from)}</blockquote>`);
    } else if (isTableRow(line) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const head = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) rows.push(cells(lines[i++]));
      out.push(`<div class="table-scroll"><table><thead><tr>${head.map((h) => `<th scope="col">${inline(h, from)}</th>`).join("")}</tr></thead><tbody>${
        rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c, from)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
    } else if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
      out.push(list(lines, i, from, (n) => { i = n; }));
    } else {
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\s*([-*]|\d+\.)\s+)/.test(lines[i]) && !isTableRow(lines[i])) buf.push(lines[i++].trim());
      out.push(`<p>${inline(buf.join(" "), from)}</p>`);
    }
  }
  return out.join("\n");
}

// A list, with nested lists for deeper-indented items.
function list(lines, start, from, setIndex) {
  const indentOf = (l) => l.match(/^\s*/)[0].length;
  const base = indentOf(lines[start]);
  const ordered = /^\s*\d+\./.test(lines[start]);
  const items = [];
  let i = start;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) {
      if (i + 1 < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i + 1]) && indentOf(lines[i + 1]) >= base) { i += 1; continue; }
      break;
    }
    const ind = indentOf(l);
    const item = l.match(/^\s*([-*]|\d+\.)\s+(.*)$/);
    if (item && ind === base) { items.push({ text: item[2], sub: "" }); i += 1; }
    else if (item && ind > base && items.length) { items[items.length - 1].sub += list(lines, i, from, (n) => { i = n; }); }
    else if (!item && ind > base && items.length) { items[items.length - 1].text += " " + l.trim(); i += 1; }
    else break;
  }
  setIndex(i);
  const tag = ordered ? "ol" : "ul";
  return `<${tag}>${items.map((it) => `<li>${inline(it.text, from)}${it.sub}</li>`).join("")}</${tag}>`;
}

/* ---- The page ---- */
function buildNav(nav, current) {
  nav.innerHTML = BOOK.map((g) => `
    <p class="hb-group">${g.group}</p>
    <ul>${g.items.map(([id, title]) => `<li><a href="#${id}"${id === current ? ' aria-current="page"' : ""}>${title}</a></li>`).join("")}</ul>`).join("")
    + `<p class="hb-group">Forms</p><ul>${FORMS.map((f) => `<li><a href="${f.href}" download>${f.label}</a></li>`).join("")}</ul>`;
}

async function show() {
  const [id, ...anchorParts] = (location.hash.slice(1) || DEFAULT).split("/").reduce((acc, part, idx, all) => {
    // ids look like "ops/04-member-intake"; an optional third part is a heading anchor.
    if (idx < 2) acc[0] = acc[0] ? `${acc[0]}/${part}` : part; else acc.push(part);
    return acc;
  }, [""]);
  const chapter = CHAPTERS.find((c) => c.id === id) || CHAPTERS.find((c) => c.id === DEFAULT);
  const body = document.getElementById("hb-body");
  const nav = document.getElementById("hb-nav");
  buildNav(nav, chapter.id);
  const picker = document.getElementById("hb-picker");
  // Wide screens show the chapter list beside the text; phones fold it after each choice.
  if (picker) picker.open = window.matchMedia("(min-width: 60.01rem)").matches;
  body.setAttribute("aria-busy", "true");
  try {
    const res = await fetch(`${chapter.id}.md`, { cache: "no-cache" });
    if (!res.ok) throw new Error(res.status);
    body.innerHTML = render(await res.text(), chapter.id);
  } catch (e) {
    body.innerHTML = `<h1>${esc(chapter.title)}</h1><p>This chapter is not published yet. Please check back soon.</p>`;
  }
  body.removeAttribute("aria-busy");
  document.title = `${chapter.title} | Raunak Club partner handbook`;
  const i = CHAPTERS.indexOf(chapter);
  const prev = CHAPTERS[i - 1], next = CHAPTERS[i + 1];
  document.getElementById("hb-pager").innerHTML =
    (prev ? `<a href="#${prev.id}">&larr; ${prev.title}</a>` : "<span></span>") +
    (next ? `<a href="#${next.id}">${next.title} &rarr;</a>` : "<span></span>");
  const anchor = anchorParts.join("/");
  const target = anchor && document.getElementById(anchor);
  if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
}

if (typeof document !== "undefined") {
  window.addEventListener("hashchange", show);
  document.addEventListener("DOMContentLoaded", show);
}
if (typeof module !== "undefined") module.exports = { render, BOOK };
