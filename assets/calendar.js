/* Raunak Club — the daily plan page. Needs plan.js, activities.js, figures.js and activity-view.js. */
(() => {
  const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const parse = (iso) => { const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d); };
  const iso = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
  const longDate = (i) => { const d = parse(i); return `${WD[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}`; };
  const shortDate = (i) => { const d = parse(i); return `${WD[d.getDay()].slice(0, 3)} ${d.getDate()} ${MON[d.getMonth()].slice(0, 3)}`; };

  const days = PLAN.days;
  const ACT = LIBRARY.activities;
  const byDate = Object.fromEntries(days.map((x) => [x.date, x]));
  const first = days[0].date;
  const last = days[days.length - 1].date;

  let batch = PLAN.batches[0];
  try {
    const saved = localStorage.getItem("raunaq-batch");
    batch = PLAN.batches.find((b) => b.id === saved) || batch;
  } catch (e) { /* storage unavailable */ }
  let current = first;

  // "08:30" + 25 minutes -> "8:55"
  function clock(offset) {
    const [h, m] = batch.start.split(":").map(Number);
    const t = h * 60 + m + offset;
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
  }

  function startDay() {
    const m = /^#day-(\d{4}-\d{2}-\d{2})$/.exec(location.hash);
    if (m && byDate[m[1]]) return m[1];
    const today = iso(new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })));
    if (today <= first) return first;
    if (today >= last) return last;
    return days.find((x) => x.date >= today).date;
  }

  function renderBatches() {
    $("#batches").innerHTML = PLAN.batches.map((b) =>
      `<button type="button" data-batch="${b.id}" aria-pressed="false"><strong>${esc(b.name)}</strong><span>${clockOf(b, 0)} to ${clockOf(b, PLAN.minutes)}</span></button>`).join("");
    document.querySelectorAll("[data-batch]").forEach((el) => el.addEventListener("click", () => setBatch(el.dataset.batch)));
  }
  function clockOf(b, offset) { const keep = batch; batch = b; const c = clock(offset); batch = keep; return c; }

  function renderStrip() {
    const strip = $("#strip");
    let html = "";
    let month = -1;
    for (let d = parse(first); iso(d) <= last; d.setDate(d.getDate() + 1)) {
      const i = iso(d);
      if (d.getMonth() !== month) { month = d.getMonth(); html += `<span class="strip-month">${MON[month].slice(0, 3)}</span>`; }
      const day = byDate[i];
      const wd = WD[d.getDay()];
      html += day
        ? `<button type="button" class="day-btn${day.phase === "trial" ? " day-btn--trial" : ""}" data-date="${i}" aria-label="${longDate(i)}, ${esc(ACT[day.game].name)}"><span>${wd.slice(0, 3)}</span><strong>${d.getDate()}</strong></button>`
        : `<button type="button" class="day-btn" disabled aria-label="${longDate(i)}, rest day"><span>${wd.slice(0, 3)}</span><strong>${d.getDate()}</strong></button>`;
    }
    strip.innerHTML = html;
    strip.querySelectorAll("[data-date]").forEach((b) => b.addEventListener("click", () => select(b.dataset.date, true)));
  }

  function slot(i, title, body) {
    return `<li class="slot"><span class="slot-time">${clock(PLAN.slots[i])}</span><div><strong>${esc(title)}</strong><p>${body}</p></div></li>`;
  }

  /* The Daily Five: the same five moves every morning, a little harder each week. */
  function dailyFive(stageId) {
    const D = LIBRARY.dailyFive;
    const lv = AV.level;
    const st = D.stages[stageId];
    return `<strong>Daily Five: ${esc(st.name)}</strong>
      <p>${esc(st.plain)} <span class="lvl-tag lvl--${lv}">${esc(st.dose[lv])}</span></p>
      <ol class="how how--brief">${D.moves.map((m) => `<li><strong>${esc(m.name)}.</strong> ${esc(m.levels[lv])} <em>${esc(m.why)}</em></li>`).join("")}</ol>`;
  }

  function renderDay() {
    const day = byDate[current];
    const g = ACT[day.game];
    const wk = PLAN.weeks[day.w];
    const idx = days.indexOf(day);
    const prev = days[idx - 1];
    const next = days[idx + 1];
    const teams = g.contest.teams === 2 ? "two teams" : "four teams";
    const tag = day.phase === "trial" ? "Free trial week" : `January, week ${day.w}: ${wk.name}`;

    $("#day").innerHTML = `
      <p class="week-tag">${esc(tag)}</p>${day.label ? ` <p class="week-tag week-tag--hot">${esc(day.label)}</p>` : ""}
      <h2 tabindex="-1" id="day-title">${longDate(day.date)}</h2>
      <p class="week-note">${esc(batch.name)}, ${clock(0)} to ${clock(PLAN.minutes)}. ${esc(wk.note)}</p>
      <p class="day-win"><strong>Today trains:</strong> ${esc(PLAN.themes[day.theme].name)}<br><strong>Everyday win:</strong> ${esc(day.win)}</p>
      <div class="day-level"><p>Showing every part of the morning for</p>${AV.levelSwitch("Show the morning for")}</div>

      <ol class="slots">
        ${slot(0, "Namaste and team draw", `${esc(day.open)}. Then everyone draws a ribbon from the bag, level by level: today’s ${teams}. Each team picks a captain and an umpire.`)}
        <li class="slot"><span class="slot-time">${clock(PLAN.slots[1])}</span><div>${AV.brief(ACT[day.warm])}</div></li>
        ${day.game === "know-your-numbers" ? "" : `<li class="slot"><span class="slot-time">${clock(PLAN.slots[2] - LIBRARY.dailyFive.minutes)}</span><div>${dailyFive(wk.stage)}</div></li>`}
      </ol>

      ${AV.detail(g, { time: `${clock(PLAN.slots[2])} to ${clock(PLAN.slots[3])}, today’s contest`, link: true, compact: true })}

      <ol class="slots">
        ${slot(3, "Gupshup and rest", "Scores go up on the board. A water break and time to talk.")}
        <li class="slot"><span class="slot-time">${clock(PLAN.slots[4])}</span><div>${AV.brief(ACT[day.cool])}</div></li>
        ${slot(5, "Gyan of the day", `${esc(LIBRARY.gyan[day.gyan].title)}. Then: ${esc(day.brain.charAt(0).toLowerCase() + day.brain.slice(1))}. Each umpire awards one fair-play star to a rival.`)}
      </ol>

      <div class="day-nav">
        ${prev ? `<button type="button" class="btn btn--plain" data-go="${prev.date}">Previous: ${shortDate(prev.date)}</button>` : "<span></span>"}
        ${next ? `<button type="button" class="btn" data-go="${next.date}">Next: ${shortDate(next.date)}</button>` : ""}
      </div>`;

    document.querySelectorAll("#day [data-go]").forEach((b) => b.addEventListener("click", () => select(b.dataset.go, true)));

    document.querySelectorAll(".day-btn").forEach((b) => {
      const on = b.dataset.date === current;
      b.setAttribute("aria-current", on ? "date" : "false");
      if (on) {
        const strip = $("#strip");
        strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + b.clientWidth / 2, behavior: "auto" });
      }
    });
    document.querySelectorAll("#month [data-go]").forEach((b) => b.setAttribute("aria-current", b.dataset.go === current ? "true" : "false"));
    document.querySelectorAll("[data-phase]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.phase === day.phase ? "true" : "false"));
  }

  function renderMonth() {
    let html = "";
    Object.entries(PLAN.weeks).forEach(([n, wk]) => {
      const rows = days.filter((x) => String(x.w) === n);
      if (!rows.length) return;
      html += `<h3>${n === "t" ? esc(wk.name) + ", " + PLAN.phases.trial.dates : `January, week ${n}: ${esc(wk.name)}`}</h3><ul class="month-list">`;
      rows.forEach((x) => {
        html += `<li><button type="button" data-go="${x.date}"><span class="ml-date">${shortDate(x.date).replace(/ \w+$/, "")}</span><span class="ml-name">${esc(ACT[x.game].name)}${x.label ? ` <em>${esc(x.label)}</em>` : ""}</span><span class="ml-goal">${esc(x.win)}</span></button></li>`;
      });
      html += "</ul>";
    });
    $("#month").innerHTML = html;
    document.querySelectorAll("#month [data-go]").forEach((b) => b.addEventListener("click", () => {
      select(b.dataset.go, true);
      $("#plan").scrollIntoView();
    }));
  }

  function calendarLinks() {
    const page = location.href.split("#")[0];
    const hhmm = (offset) => clock(offset).replace(":", "").padStart(4, "0");
    const q = new URLSearchParams({
      action: "TEMPLATE",
      text: `Raunak Club, ${batch.name}`,
      dates: `20270101T${hhmm(0)}00/20270101T${hhmm(PLAN.minutes)}00`,
      ctz: "Asia/Kolkata",
      recur: "RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA;UNTIL=20270130T183000Z",
      details: `Today's contest and how it is played: ${page}`,
      location: "Society clubhouse",
    });
    $("#gcal").href = `https://calendar.google.com/calendar/render?${q}`;
    $("#ics").href = `raunak-club-${batch.id}-batch.ics`;
  }

  function setBatch(id) {
    batch = PLAN.batches.find((b) => b.id === id) || batch;
    try { localStorage.setItem("raunaq-batch", batch.id); } catch (e) { /* fine without */ }
    document.querySelectorAll("[data-batch]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.batch === batch.id ? "true" : "false"));
    calendarLinks();
    renderDay();
  }

  function select(date, byUser) {
    current = date;
    renderDay();
    if (byUser) { try { history.replaceState(null, "", `#day-${date}`); } catch (e) { /* ignore */ } }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderBatches();
    renderStrip();
    renderMonth();
    current = startDay();
    document.querySelectorAll("[data-phase]").forEach((b) => b.addEventListener("click", () => select(days.find((x) => x.phase === b.dataset.phase).date, true)));
    setBatch(batch.id);
    AV.onLevel(() => renderDay());
    window.addEventListener("hashchange", () => { const d = startDay(); if (d !== current) select(d, false); });
  });
})();
