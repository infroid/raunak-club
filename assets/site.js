/* Raunaq Club — shared behaviour. No dependencies. */

/* ---- Settings: change these in one place ---- */
const SITE = {
  // WhatsApp number that receives trial and partner requests, digits only with
  // country code, e.g. "919812345678". While empty, WhatsApp opens and asks
  // the sender to pick a contact.
  whatsappNumber: "",
  sessionsPerMonth: 26,   // Monday to Saturday
  royaltyRate: 0.10,
  collectionRate: 0.90,   // share of list fees actually collected (pauses, travel, late payers)
  contingency: 0.05,
  centralTeamCost: 140000,
};

const inr = (n) => (n < 0 ? "−" : "") + "₹" + Math.abs(Math.round(n)).toLocaleString("en-IN");

/* ---- Monthly running costs for one batch of up to 20 members ----
   yours  = the founders' draft figures
   low / likely / high = market-based estimates (see "basis")
   perBatch lines repeat for every batch; the rest are per club. */
const COST_LINES = [
  { k: "leader", label: "Session leader", yours: 5200, low: 5000, likely: 10000, high: 15000, perBatch: true,
    basis: "Draft: ₹200 a session. A Gurugram studio advertises ₹4,000–5,000 a month for a part-time morning trainer; freelance group rates of ₹240–480 an hour come to ₹9,400–18,700." },
  { k: "assistants", label: "Two assistants, one man and one woman", yours: 6000, low: 7600, likely: 8000, high: 10000, perBatch: true,
    basis: "Draft: ₹3,000 each. Haryana’s unskilled minimum wage of ₹585 a day works out to about ₹3,800 each for two hours a day." },
  { k: "physio", label: "Physiotherapist visits", yours: 0, low: 1200, likely: 3000, high: 6000,
    basis: "Not in the draft. Two to four visits a month at ₹600–1,500." },
  { k: "props", label: "Props and consumables", yours: 1300, low: 1000, likely: 1300, high: 1500, perBatch: true,
    basis: "Draft: ₹50 a session. This holds up." },
  { k: "water", label: "Drinking water and cups", yours: 520, low: 520, likely: 800, high: 1000, perBatch: true,
    basis: "Draft: ₹20 a session covers the water; cups add a little." },
  { k: "venue", label: "Clubhouse charge", yours: 0, low: 0, likely: 2500, high: 5000, perSlot: true,
    basis: "Draft: free. That needs the RWA’s agreement; many charge for paid activities." },
  { k: "insurance", label: "Public liability insurance", yours: 0, low: 500, likely: 1000, high: 1500,
    basis: "Not in the draft. An allowance until an insurer quotes." },
  { k: "marketing", label: "Printing and marketing", yours: 0, low: 500, likely: 1500, high: 3000,
    basis: "Not in the draft. Flyers, a standee, trial-week refreshments." },
  { k: "admin", label: "Phone, accountant, payment fees", yours: 0, low: 500, likely: 1500, high: 2500,
    basis: "Not in the draft. Books and tax returns, a club phone number." },
  { k: "replace", label: "Equipment replacement", yours: 0, low: 500, likely: 1000, high: 1500,
    basis: "Not in the draft. Bands snap and mats wear; the kit spread over about 18 months." },
  { k: "celebrate", label: "Birthdays, prizes, festival mornings", yours: 0, low: 300, likely: 750, high: 1000, perBatch: true,
    basis: "Not in the draft." },
  { k: "cover", label: "Cover for staff leave", yours: 0, low: 0, likely: 800, high: 1500, perBatch: true,
    basis: "Not in the draft. About two substitute days a month." },
];
const TEA = { yours: 2080, low: 3900, likely: 6500, high: 9100 }; // for 10 members, if bundled

/* ---- One economic model, used by every calculator and table ---- */
function batchModel({ members, fee, batches = 1, leader = "hire", scenario = "likely", royalty = 0, collection = SITE.collectionRate }) {
  const extra = batches - 1;
  const lines = {};
  let operating = 0;
  COST_LINES.forEach((c) => {
    let v = c[scenario];
    if (c.k === "leader" && leader === "self") v = 0;
    if (c.perBatch || c.perSlot) v *= batches;
    else if (c.k === "physio" || c.k === "replace") v *= 1 + 0.5 * extra;
    lines[c.k] = v;
    operating += v;
  });
  const cushion = scenario === "yours" ? 0 : operating * SITE.contingency;
  operating += cushion;
  const revenue = members * fee * batches * (scenario === "yours" ? 1 : collection);
  const royaltyDue = revenue * royalty;
  return { revenue, lines, cushion, operating, royaltyDue, keep: revenue - operating - royaltyDue };
}

function breakEven(opts) {
  for (let m = 1; m <= 40; m += 1) if (batchModel({ ...opts, members: m }).keep >= 0) return m;
  return null;
}

/* ---- The morning dial ---- */
const MORNING = [
  { t: "10:00", min: 10, name: "Namaste and a short prayer", body: "Attendance, a two-minute prayer or thought for the day, and a quick “how did you sleep?” for everyone in the room." },
  { t: "10:10", min: 15, name: "A game to warm up", body: "Balloon volleyball from your chair, a march to old Hindi songs, or pass-the-parcel. Your joints loosen while you are busy laughing." },
  { t: "10:25", min: 20, name: "Strong legs, steady feet", body: "Sit-to-stand challenges, heel-to-toe walks and slow tai chi, always with a chair within reach. This is the part that keeps you steady on the stairs." },
  { t: "10:45", min: 15, name: "Chai and gupshup", body: "Water, tea or coffee, and time to talk. Most friendships here begin in this quarter of an hour." },
  { t: "11:00", min: 15, name: "Breathe and stretch", body: "Anulom vilom, humming-bee breath, laughter yoga and slow seated stretches to finish the body’s work for the day." },
  { t: "11:15", min: 15, name: "Gyan of the day", body: "Ten minutes on your health or your phone: BP basics, spotting scam calls, UPI safety, WhatsApp video. Then antakshari, tambola or a quiz." },
];

function buildDial(root) {
  const svg = root.querySelector("svg");
  const panel = root.querySelector(".dial-panel");
  const steps = root.querySelector(".dial-steps");
  const NS = "http://www.w3.org/2000/svg";
  const cx = 200, cy = 200, R = 190, r = 108, gap = 2.2;
  const total = MORNING.reduce((a, b) => a + b.min, 0);
  const pt = (rad, deg) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
  };
  const segs = [], labels = [], buttons = [];
  let start = 0;

  MORNING.forEach((m, i) => {
    const a0 = (start / total) * 360 + gap / 2;
    const a1 = ((start + m.min) / total) * 360 - gap / 2;
    start += m.min;
    const [x0, y0] = pt(R, a0), [x1, y1] = pt(R, a1), [x2, y2] = pt(r, a1), [x3, y3] = pt(r, a0);
    const large = a1 - a0 > 180 ? 1 : 0;
    const path = document.createElementNS(NS, "path");
    path.setAttribute("d", `M${x0} ${y0}A${R} ${R} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${r} ${r} 0 ${large} 0 ${x3} ${y3}Z`);
    path.setAttribute("class", "seg");
    path.setAttribute("role", "button");
    path.setAttribute("tabindex", "0");
    path.setAttribute("aria-label", `${m.t}, ${m.name}, ${m.min} minutes`);
    path.addEventListener("click", () => select(i, true));
    path.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i, true); }
    });
    svg.appendChild(path);
    segs.push(path);

    const [lx, ly] = pt((R + r) / 2, (a0 + a1) / 2);
    const label = document.createElementNS(NS, "text");
    label.setAttribute("x", lx);
    label.setAttribute("y", ly + 7);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "seg-label");
    label.textContent = m.t;
    svg.appendChild(label);
    labels.push(label);

    const b = document.createElement("button");
    b.type = "button";
    b.textContent = m.t;
    b.setAttribute("aria-label", `${m.t}, ${m.name}`);
    b.addEventListener("click", () => select(i, true));
    steps.appendChild(b);
    buttons.push(b);
  });

  const time = svg.querySelector(".center-time");
  const sub = svg.querySelector(".center-sub");
  let timer = null;

  function select(i, byUser) {
    if (byUser && timer) { clearInterval(timer); timer = null; }
    const m = MORNING[i];
    segs.forEach((s, j) => s.setAttribute("aria-pressed", j === i ? "true" : "false"));
    labels.forEach((l, j) => l.classList.toggle("on", j === i));
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", j === i ? "true" : "false"));
    time.textContent = m.t;
    sub.textContent = `${m.min} minutes`;
    panel.innerHTML = "";
    const h = document.createElement("h3");
    h.textContent = m.name;
    const p = document.createElement("p");
    p.textContent = m.body;
    panel.append(h, p);
  }

  select(0, false);
  // One orchestrated moment: the morning plays through once, then waits for you.
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm) {
    let i = 0;
    timer = setInterval(() => {
      i += 1;
      if (i >= MORNING.length) { clearInterval(timer); timer = null; select(0, false); return; }
      select(i, false);
    }, 1400);
  }
}

/* ---- Forms that hand over to WhatsApp (nothing is sent by this site) ---- */
function wireWhatsAppForm(form, compose) {
  // The confirmation panel is built here, so each page only needs the form itself.
  const ready = document.createElement("div");
  ready.className = "ready";
  ready.tabIndex = -1;
  ready.hidden = true;
  ready.innerHTML = `<h3>Your message is ready</h3><pre></pre>
    <a class="btn" href="#" target="_blank" rel="noopener">Send on WhatsApp</a>
    <button class="btn btn--plain" type="button">Change my details</button>`;
  form.after(ready);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((el) => {
      const err = form.querySelector(`[data-error-for="${el.id}"]`);
      const bad = !el.value.trim();
      if (err) err.hidden = !bad;
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad && ok) { el.focus(); ok = false; }
    });
    if (!ok) return;
    const text = compose(new FormData(form));
    ready.querySelector("pre").textContent = text;
    ready.querySelector("a.btn").href = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
    ready.hidden = false;
    form.hidden = true;
    ready.focus();
  });
  ready.querySelector("button").addEventListener("click", () => { ready.hidden = true; form.hidden = false; });
}

/* ---- Partner calculator ---- */
function wireCalculator(root) {
  const $ = (n) => root.querySelector(`[name="${n}"]`);
  const out = (id) => root.querySelector(`[data-out="${id}"]`);
  function run() {
    const members = +$("members").value;
    const batches = +$("batches").value;
    const fee = +$("fee").value;
    const leader = root.querySelector('[name="leader"]:checked').value;
    const m = batchModel({ members, fee, batches, leader, royalty: SITE.royaltyRate });
    const L = m.lines;
    out("members").textContent = members;
    out("batches").textContent = batches;
    out("keep").textContent = inr(m.keep);
    out("keep").classList.toggle("neg", m.keep < 0);
    out("revenue").textContent = inr(m.revenue);
    out("leader").textContent = inr(L.leader);
    out("assistant").textContent = inr(L.assistants);
    out("physio").textContent = inr(L.physio);
    out("venue").textContent = inr(L.venue + L.insurance);
    out("other").textContent = inr(L.props + L.water + L.marketing + L.admin + L.replace + L.celebrate + L.cover + m.cushion);
    out("royalty").textContent = inr(m.royaltyDue);
    const hours = Math.round(batches * 2.5 * SITE.sessionsPerMonth);
    out("hours").textContent = leader === "hire"
      ? "You manage; a hired leader runs the sessions."
      : m.keep > 0
        ? `For about ${hours} hours of your time a month: ${inr(m.keep / hours)} an hour.`
        : `For about ${hours} hours of your time a month. At this size the club costs you money.`;
  }
  root.addEventListener("input", run);
  run();
}

/* ---- Tables on the business-model page ---- */
function cell(tag, text, cls) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (cls) el.className = cls;
  return el;
}

function fillCostTable(table) {
  const body = table.querySelector("tbody");
  const cols = ["yours", "low", "likely", "high"];
  const totals = { yours: 0, low: 0, likely: 0, high: 0 };
  COST_LINES.forEach((c) => {
    const tr = document.createElement("tr");
    const th = cell("th", c.label);
    th.scope = "row";
    tr.appendChild(th);
    cols.forEach((k) => { totals[k] += c[k]; tr.appendChild(cell("td", c[k] ? inr(c[k]) : "—", "num")); });
    tr.appendChild(cell("td", c.basis, "basis"));
    body.appendChild(tr);
  });
  const add = (label, vals, cls, basis) => {
    const tr = document.createElement("tr");
    if (cls) tr.className = cls;
    const th = cell("th", label);
    th.scope = "row";
    tr.appendChild(th);
    cols.forEach((k) => tr.appendChild(cell("td", vals[k] === null ? "—" : inr(vals[k]), "num")));
    tr.appendChild(cell("td", basis || "", "basis"));
    body.appendChild(tr);
  };
  const cushion = { yours: null, low: totals.low * 0.05, likely: totals.likely * 0.05, high: totals.high * 0.05 };
  add("Contingency, 5%", cushion, "", "Not in the draft.");
  add("Total each month", {
    yours: totals.yours, low: totals.low * 1.05, likely: totals.likely * 1.05, high: totals.high * 1.05,
  }, "total", "Tea and snacks excluded: sold separately.");
  add("If tea and snacks are bundled in, add", TEA, "", "Draft: ₹80 a session for ten people, about ₹8 a head. Tea and a snack realistically cost ₹15–35 a head.");
}

function fillSensitivity(table) {
  const leader = table.dataset.leader;
  const body = table.querySelector("tbody");
  [8, 10, 12, 15, 18, 20].forEach((members) => {
    const tr = document.createElement("tr");
    const th = cell("th", `${members} members`);
    th.scope = "row";
    tr.appendChild(th);
    [2000, 2500, 3000, 3500].forEach((fee) => {
      const p = batchModel({ members, fee, leader, royalty: +table.dataset.royalty || 0 }).keep;
      tr.appendChild(cell("td", inr(p), "num" + (p < 0 ? " neg" : "")));
    });
    body.appendChild(tr);
  });
}

function fillNetwork(table) {
  const body = table.querySelector("tbody");
  const royalty = batchModel({ members: 15, fee: 2500, leader: "self", royalty: SITE.royaltyRate }).royaltyDue;
  const own2500 = batchModel({ members: 15, fee: 2500 }).keep;
  const own3000 = batchModel({ members: 18, fee: 3000 }).keep;
  [10, 50, 200].forEach((n) => {
    const tr = document.createElement("tr");
    const th = cell("th", String(n));
    th.scope = "row";
    tr.appendChild(th);
    [royalty, own2500, own3000].forEach((v) => tr.appendChild(cell("td", inr(v * n), "num" + (v < 0 ? " neg" : ""))));
    body.appendChild(tr);
  });
}

function fillFigures() {
  const total = (s, leader) => batchModel({ members: 0, fee: 0, scenario: s, leader }).operating;
  const figs = {
    yoursTotal: inr(total("yours") + TEA.yours),
    lowTotal: inr(total("low")),
    likelyTotal: inr(total("likely")),
    highTotal: inr(total("high")),
    likelySelf: inr(total("likely", "self")),
    beHire2500: breakEven({ fee: 2500 }),
    beSelf2500: breakEven({ fee: 2500, leader: "self" }),
    beHire3000: breakEven({ fee: 3000 }),
    beSelf3000: breakEven({ fee: 3000, leader: "self" }),
    beHire2000: breakEven({ fee: 2000 }),
    beSelf2000: breakEven({ fee: 2000, leader: "self" }),
    beLow2500: breakEven({ fee: 2500, scenario: "low" }),
    beHigh2500: breakEven({ fee: 2500, scenario: "high" }),
    p10Hire: inr(batchModel({ members: 10, fee: 2500 }).keep),
    loss10Hire: inr(-batchModel({ members: 10, fee: 2500 }).keep),
    p10Self: inr(batchModel({ members: 10, fee: 2500, leader: "self" }).keep),
    p10Founding: inr(batchModel({ members: 10, fee: 2000 }).keep),
    p18Hire3000: inr(batchModel({ members: 18, fee: 3000 }).keep),
    p15Hire2500: inr(batchModel({ members: 15, fee: 2500 }).keep),
    partner15: inr(batchModel({ members: 15, fee: 2500, leader: "self", royalty: SITE.royaltyRate }).keep),
    partner18at3000: inr(batchModel({ members: 18, fee: 3000, leader: "self", royalty: SITE.royaltyRate }).keep),
    partnerBE: breakEven({ fee: 2500, leader: "self", royalty: SITE.royaltyRate }),
    royalty15: inr(batchModel({ members: 15, fee: 2500, leader: "self", royalty: SITE.royaltyRate }).royaltyDue),
    centralBE: Math.ceil(SITE.centralTeamCost / batchModel({ members: 15, fee: 2500, leader: "self", royalty: SITE.royaltyRate }).royaltyDue),
    workingCapital: inr(2 * total("likely")),
  };
  document.querySelectorAll("[data-fig]").forEach((el) => { el.textContent = figs[el.dataset.fig] ?? "?"; });
  return figs;
}

document.addEventListener("DOMContentLoaded", () => {
  const dial = document.querySelector(".dial");
  if (dial) buildDial(dial);

  const join = document.getElementById("join-form");
  if (join) wireWhatsAppForm(join, (d) =>
    `Namaste. I would like a free trial week at Raunaq Club.\n` +
    `Name: ${d.get("name")}\n` +
    `This is for: ${d.get("who")}\n` +
    `Society: ${d.get("society")}\n` +
    (d.get("note") ? `Anything we should know: ${d.get("note")}\n` : ""));

  const partner = document.getElementById("partner-form");
  if (partner) wireWhatsAppForm(partner, (d) =>
    `Hello. I would like to run a Raunaq Club.\n` +
    `Name: ${d.get("name")}\n` +
    `City and society: ${d.get("place")}\n` +
    `Background: ${d.get("background")}\n` +
    `Flats in the society (approx.): ${d.get("flats") || "not sure"}\n`);

  const calc = document.querySelector(".calc");
  if (calc) wireCalculator(calc);

  document.querySelectorAll("table[data-costs]").forEach(fillCostTable);
  document.querySelectorAll("table[data-sensitivity]").forEach(fillSensitivity);
  document.querySelectorAll("table[data-network]").forEach(fillNetwork);
  if (document.querySelector("[data-fig]")) fillFigures();
});
