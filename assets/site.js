/* Raunak Club — shared behaviour. No dependencies. */

/* ---- Settings: change these in one place ---- */
const SITE = {
  // WhatsApp number that receives trial, enrolment and partner requests:
  // digits only, with the country code.
  whatsappNumber: "919818440694",
  sessionsPerMonth: 26,   // Monday to Saturday
  royaltyRate: 0.10,
  collectionRate: 0.90,   // share of list fees actually collected (pauses, travel, late payers)
  contingency: 0.05,
  gstRate: 0.05,          // fitness services; prices include GST if the business is registered
  centralTeamCost: 140000,
  listFee: 3000,          // founding members pay 2,500; six-month plans taken by 31 Dec pay 500 less
  capacity: 20,
};

const inr = (n) => (n < 0 ? "−" : "") + "₹" + Math.abs(Math.round(n)).toLocaleString("en-IN");

/* ---- Monthly running costs for one batch of up to 20 members ----
   yours  = the founders' draft figures
   low / likely / high = market-based estimates (see "basis")
   perBatch lines repeat for every batch; the rest are per club. */
const COST_LINES = [
  { k: "leader", label: "Session leader", yours: 5200, low: 5000, likely: 10000, high: 15000, perBatch: true,
    basis: "Draft: ₹200 a session. A Gurugram studio advertises ₹4,000–5,000 a month for a part-time morning trainer; freelance group rates of ₹240–480 an hour come to ₹9,400–18,700." },
  { k: "assistants", label: "Two assistants, one man and one woman", yours: 6000, low: 8600, likely: 8600, high: 10000, perBatch: true,
    basis: "Draft: ₹3,000 each. Haryana’s unskilled minimum wage of ₹585 a day (₹73 an hour), for 2¼ hours a day including setup and pack-down over 26 days, is about ₹4,300 each. The legal floor, so the low estimate too." },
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

/* ---- One economic model, used by every calculator and table ---- */
function batchModel({ members, fee, batches = 1, leader = "hire", scenario = "likely", royalty = 0, collection = SITE.collectionRate, gst = false }) {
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
  // With GST registration, the published fee includes 5% tax, so the club keeps fee ÷ 1.05.
  const revenue = members * fee * batches * (scenario === "yours" ? 1 : collection) / (gst ? 1 + SITE.gstRate : 1);
  const royaltyDue = revenue * royalty;
  return { revenue, lines, cushion, operating, royaltyDue, keep: revenue - operating - royaltyDue };
}

function breakEven(opts) {
  for (let m = 1; m <= 40; m += 1) if (batchModel({ ...opts, members: m }).keep >= 0) return m;
  return null;
}

/* ---- The morning dial ---- */
const MORNING = [
  { t: "0:00", min: 10, name: "Namaste and team draw", body: "A two-minute prayer or thought for the day. Then everyone draws a ribbon from the bag, and today’s teams pick a captain and an umpire." },
  { t: "0:10", min: 15, name: "Warm-up game", body: "Balloon keep-up, a march to old Hindi songs, or pass-the-parcel. Your joints loosen while you are busy laughing." },
  { t: "0:25", min: 20, name: "Team contest", body: "Team against team: the chair-rise count, the tightrope walk, the slow-motion contest. A rival team keeps the score, and control counts for more than speed. This part builds the strength you need for stairs." },
  { t: "0:45", min: 15, name: "Gupshup and rest", body: "Scores go up on the board. A water break and time to talk. This is where many friendships begin." },
  { t: "1:00", min: 15, name: "Breathe and stretch", body: "Anulom vilom, humming-bee breath, laughter yoga and slow seated stretches to end the session gently." },
  { t: "1:15", min: 15, name: "Gyan of the day", body: "Ten minutes on your health or your phone: BP basics, spotting scam calls, UPI safety. Then antakshari, tambola or a quiz, and a fair-play star for a rival." },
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
    path.setAttribute("aria-label", `${m.name}, starting ${m.t} into the morning, ${m.min} minutes`);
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
    b.setAttribute("aria-label", `${m.name}, ${m.t} into the morning`);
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
    sub.textContent = `for ${m.min} minutes`;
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
  }, "total", "");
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
  const fee = SITE.listFee;
  const royalty = batchModel({ members: 15, fee, leader: "self", royalty: SITE.royaltyRate }).royaltyDue;
  const own15 = batchModel({ members: 15, fee }).keep;
  const own20 = batchModel({ members: SITE.capacity, fee }).keep;
  [10, 50, 200].forEach((n) => {
    const tr = document.createElement("tr");
    const th = cell("th", String(n));
    th.scope = "row";
    tr.appendChild(th);
    [royalty, own15, own20].forEach((v) => tr.appendChild(cell("td", inr(v * n), "num" + (v < 0 ? " neg" : ""))));
    body.appendChild(tr);
  });
}

function fillFigures() {
  const total = (sc, leader) => batchModel({ members: 0, fee: 0, scenario: sc, leader }).operating;
  const fee = SITE.listFee, full = SITE.capacity, r = SITE.royaltyRate;
  const keep = (o) => batchModel(o).keep;
  const figs = {
    lowTotal: inr(total("low")),
    likelyTotal: inr(total("likely")),
    highTotal: inr(total("high")),
    likelySelf: inr(total("likely", "self")),
    // break-even members: list price, the founding blend, the launch-price blend
    beHireList: breakEven({ fee }),
    beSelfList: breakEven({ fee, leader: "self" }),
    beHireBlend: breakEven({ fee: 2750 }),
    beSelfBlend: breakEven({ fee: 2750, leader: "self" }),
    beHireLaunch: breakEven({ fee: 2250 }),
    beSelfLaunch: breakEven({ fee: 2250, leader: "self" }),
    beHireListGst: breakEven({ fee, gst: true }),
    beSelfListGst: breakEven({ fee, leader: "self", gst: true }),
    beHireLaunchGst: breakEven({ fee: 2250, gst: true }),
    beSelfLaunchGst: breakEven({ fee: 2250, leader: "self", gst: true }),
    beLowList: breakEven({ fee, scenario: "low" }),
    beHighList: breakEven({ fee, scenario: "high" }),
    loss10Hire: inr(-keep({ members: 10, fee: 2500 })),
    fullList: inr(keep({ members: full, fee })),
    fullBlend: inr(keep({ members: full, fee: 2750 })),
    fullLaunch: inr(keep({ members: full, fee: 2250 })),
    own15: inr(keep({ members: 15, fee })),
    own20: inr(keep({ members: full, fee })),
    twoBatches: inr(keep({ members: full, fee: 2750, batches: 2 })),
    partnerBE: breakEven({ fee, leader: "self", royalty: r }),
    partnerHireBE: breakEven({ fee, royalty: r }),
    partner15: inr(keep({ members: 15, fee, leader: "self", royalty: r })),
    partner20: inr(keep({ members: full, fee, leader: "self", royalty: r })),
    royalty15: inr(batchModel({ members: 15, fee, leader: "self", royalty: r }).royaltyDue),
    centralBE: Math.ceil(SITE.centralTeamCost / batchModel({ members: 15, fee, leader: "self", royalty: r }).royaltyDue),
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
    `Namaste. ${d.get("want")}\n` +
    `Name: ${d.get("name")}\n` +
    `This is for: ${d.get("who")}\n` +
    `Society: ${d.get("society")}\n` +
    (d.get("note") ? `Anything we should know: ${d.get("note")}\n` : ""));

  const partner = document.getElementById("partner-form");
  if (partner) wireWhatsAppForm(partner, (d) =>
    `Hello. I would like to run a Raunak Club.\n` +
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
