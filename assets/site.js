/* Raunaq Club — shared behaviour. No dependencies. */

/* ---- Settings: change these in one place ---- */
const SITE = {
  // WhatsApp number that receives trial and partner requests, digits only with
  // country code, e.g. "919812345678". While empty, WhatsApp opens and asks
  // the sender to pick a contact.
  whatsappNumber: "",
  sessionsPerMonth: 25,
  royaltyRate: 0.10,
};

const inr = (n) => (n < 0 ? "−" : "") + "₹" + Math.abs(Math.round(n)).toLocaleString("en-IN");

/* ---- One economic model, used by the calculator and the analysis tables ---- */
function batchModel({ members, fee, batches = 1, hireLeader = false, royalty = 0 }) {
  const s = SITE.sessionsPerMonth;
  const revenue = members * fee * batches;
  const assistantsPerBatch = members > 15 ? 2 : 1; // second assistant beyond 15
  const costs = {
    leader: hireLeader ? 600 * s * batches : 0,
    assistant: 100 * s * assistantsPerBatch * batches,
    props: 50 * s * batches,
    water: 20 * s * batches,
    physio: 2000 + 1000 * (batches - 1) + (hireLeader ? 2000 : 0),
    misc: 1500 + 500 * (batches - 1),
  };
  const operating = Object.values(costs).reduce((a, b) => a + b, 0);
  const royaltyDue = revenue * royalty;
  return { revenue, costs, operating, royaltyDue, keep: revenue - operating - royaltyDue };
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
  const ready = document.getElementById(form.dataset.ready);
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
  const back = ready.querySelector("[data-edit]");
  if (back) back.addEventListener("click", () => { ready.hidden = true; form.hidden = false; });
}

/* ---- Partner calculator ---- */
function wireCalculator(root) {
  const $ = (n) => root.querySelector(`[name="${n}"]`);
  const out = (id) => root.querySelector(`[data-out="${id}"]`);
  function run() {
    const members = +$("members").value;
    const batches = +$("batches").value;
    const fee = +$("fee").value;
    const hireLeader = root.querySelector('[name="leader"]:checked').value === "hire";
    const m = batchModel({ members, fee, batches, hireLeader, royalty: SITE.royaltyRate });
    out("members").textContent = members;
    out("batches").textContent = batches;
    out("keep").textContent = inr(m.keep);
    out("keep").classList.toggle("neg", m.keep < 0);
    out("revenue").textContent = inr(m.revenue);
    out("leader").textContent = inr(m.costs.leader);
    out("assistant").textContent = inr(m.costs.assistant);
    out("supplies").textContent = inr(m.costs.props + m.costs.water);
    out("physio").textContent = inr(m.costs.physio);
    out("misc").textContent = inr(m.costs.misc);
    out("royalty").textContent = inr(m.royaltyDue);
    const hours = batches * 2.5 * SITE.sessionsPerMonth;
    out("hours").textContent = hireLeader
      ? "You manage; a hired instructor leads the sessions."
      : `For about ${Math.round(hours)} hours of your time a month, including set-up.`;
  }
  root.addEventListener("input", run);
  run();
}

/* ---- Sensitivity table on the business-model page ---- */
function fillSensitivity(table) {
  const hire = table.dataset.leader === "hire";
  const fees = [2000, 2500, 3000];
  const sizes = [6, 8, 10, 12, 15, 20];
  const body = table.querySelector("tbody");
  sizes.forEach((members) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = `${members} members`;
    tr.appendChild(th);
    fees.forEach((fee) => {
      // Own-run lean club pays its leader 200 a session, as in the pilot budget.
      const m = batchModel({ members, fee, hireLeader: hire });
      const profit = hire ? m.keep : m.keep - 200 * SITE.sessionsPerMonth;
      const td = document.createElement("td");
      td.className = "num" + (profit < 0 ? " neg" : "");
      td.textContent = inr(profit);
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });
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

  document.querySelectorAll("table[data-sensitivity]").forEach(fillSensitivity);
});
