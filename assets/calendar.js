/* Raunaq Club — the daily plan page. Needs plan.js and figures.js. */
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
      `<button type="button" data-batch="${b.id}" aria-pressed="false"><strong>${esc(b.name)}</strong><span>${esc(b.who)}, ${clockOf(b, 0)} to ${clockOf(b, PLAN.minutes)}</span></button>`).join("");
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
        ? `<button type="button" class="day-btn${day.phase === "trial" ? " day-btn--trial" : ""}" data-date="${i}" aria-label="${longDate(i)}, ${esc(PLAN.games[day.game].name)}"><span>${wd.slice(0, 3)}</span><strong>${d.getDate()}</strong></button>`
        : `<button type="button" class="day-btn" disabled aria-label="${longDate(i)}, rest day"><span>${wd.slice(0, 3)}</span><strong>${d.getDate()}</strong></button>`;
    }
    strip.innerHTML = html;
    strip.querySelectorAll("[data-date]").forEach((b) => b.addEventListener("click", () => select(b.dataset.date, true)));
  }

  function slot(i, title, body) {
    return `<li class="slot"><span class="slot-time">${clock(PLAN.slots[i])}</span><div><strong>${esc(title)}</strong><p>${body}</p></div></li>`;
  }

  function renderDay() {
    const day = byDate[current];
    const g = PLAN.games[day.game];
    const v = g[batch.level];
    const w = PLAN.warmups[day.warm];
    const c = PLAN.cooldowns[day.cool];
    const wk = PLAN.weeks[day.w];
    const otherBatch = PLAN.batches.find((b) => b.level !== batch.level);
    const idx = days.indexOf(day);
    const prev = days[idx - 1];
    const next = days[idx + 1];
    const teams = g.teams === 2 ? "two teams" : "four teams";
    const tag = day.phase === "trial" ? "Free trial week" : `January, week ${day.w}: ${wk.name}`;

    $("#day").innerHTML = `
      <p class="week-tag">${esc(tag)}</p>${day.label ? ` <p class="week-tag week-tag--hot">${esc(day.label)}</p>` : ""}
      <h2 tabindex="-1" id="day-title">${longDate(day.date)}</h2>
      <p class="week-note">${esc(batch.name)}, ${clock(0)} to ${clock(PLAN.minutes)}. ${esc(wk.note)}</p>

      <ol class="slots">
        ${slot(0, "Namaste and the team draw", `${esc(day.open)}. Then everyone draws a ribbon from the bag: today’s ${teams}. Each team picks a captain and an umpire.`)}
        ${slot(1, "Warm-up: " + w.name, esc(w[batch.level]))}
      </ol>

      <article class="game">
        <header>
          <p class="game-time">${clock(PLAN.slots[2])} to ${clock(PLAN.slots[3])}, today’s contest</p>
          <h3>${esc(g.name)}</h3>
          <p>${esc(g.goal)}</p>
        </header>
        <div class="contest">
          <div><h4>How you win</h4><p>${esc(g.play)}${v.score ? " " + esc(v.score) : ""}</p></div>
          <div><h4>Who keeps it fair</h4><p>${esc(g.fair)}</p></div>
        </div>
        <div class="game-body">
          <figure>${FIG(v.art)}<figcaption>${esc(batch.name)}: ${esc(v.title.charAt(0).toLowerCase() + v.title.slice(1))}</figcaption></figure>
          <div>
            <h4>The move</h4>
            <ol class="how">${v.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
            <dl class="facts">
              <div><dt>How much</dt><dd>${esc(v.dose)}</dd></div>
              <div><dt>You need</dt><dd>${esc(g.kit)}</dd></div>
              <div class="care"><dt>Take care</dt><dd>${esc(g.watch)} Calling a rest for yourself or a team-mate never costs a point.</dd></div>
            </dl>
            ${otherBatch ? `<button type="button" class="link-btn" id="swap">See what the ${esc(otherBatch.name)} plays: ${esc(g[otherBatch.level].title.toLowerCase())}</button>` : ""}
          </div>
        </div>
      </article>

      <ol class="slots">
        ${slot(3, "Chai and gupshup", "Scores go up on the board. Water for everyone; tea or coffee if you have a tea pack.")}
        ${slot(4, "Breathe and stretch: " + c.name, esc(c.how))}
        ${slot(5, "Gyan of the day", `${esc(day.gyan)}. Then: ${esc(day.brain.charAt(0).toLowerCase() + day.brain.slice(1))}. Each umpire awards one fair-play star to a rival.`)}
      </ol>

      <div class="day-nav">
        ${prev ? `<button type="button" class="btn btn--plain" data-go="${prev.date}">Previous: ${shortDate(prev.date)}</button>` : "<span></span>"}
        ${next ? `<button type="button" class="btn" data-go="${next.date}">Next: ${shortDate(next.date)}</button>` : ""}
      </div>`;

    const swap = $("#swap");
    if (swap) swap.addEventListener("click", () => setBatch(otherBatch.id));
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
        html += `<li><button type="button" data-go="${x.date}"><span class="ml-date">${shortDate(x.date).replace(/ \w+$/, "")}</span><span class="ml-name">${esc(PLAN.games[x.game].name)}${x.label ? ` <em>${esc(x.label)}</em>` : ""}</span><span class="ml-goal">${esc(x.gyan)}</span></button></li>`;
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
      text: `Raunaq Club, ${batch.name}`,
      dates: `20270101T${hhmm(0)}00/20270101T${hhmm(PLAN.minutes)}00`,
      ctz: "Asia/Kolkata",
      recur: "RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA;UNTIL=20270130T183000Z",
      details: `Today's contest and how it is played: ${page}`,
      location: "Society clubhouse",
    });
    $("#gcal").href = `https://calendar.google.com/calendar/render?${q}`;
    $("#ics").href = `raunaq-club-${batch.id}-batch.ics`;
  }

  function setBatch(id) {
    batch = PLAN.batches.find((b) => b.id === id) || batch;
    try { localStorage.setItem("raunaq-batch", batch.id); } catch (e) { /* fine without */ }
    document.querySelectorAll("[data-batch]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.batch === batch.id ? "true" : "false"));
    $("#batch-help").textContent = batch.level === "active"
      ? "The Active batch is for members who walk without support and can stand comfortably for ten minutes."
      : "The Gentle batch is for members who use a stick or walker, tire quickly, have had a recent fall or surgery, or have been told to go slow.";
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
    window.addEventListener("hashchange", () => { const d = startDay(); if (d !== current) select(d, false); });
  });
})();
