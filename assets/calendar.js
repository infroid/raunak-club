/* Raunaq Club — the month page. Needs december.js and figures.js. */
(() => {
  const WD = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const TIMES = ["10:00", "10:10", "10:25", "10:45", "11:00", "11:15"];
  const byDay = Object.fromEntries(PLAN.days.map((x) => [x.d, x]));
  const weekday = (d) => new Date(2026, 11, d).getDay();
  const pad = (d) => String(d).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s) => document.querySelector(s);

  let level = "active";
  try { level = localStorage.getItem("raunaq-level") === "gentle" ? "gentle" : "active"; } catch (e) { /* storage unavailable */ }
  let current = 1;

  function firstSession(from) {
    for (let d = from; d <= 31; d += 1) if (byDay[d]) return d;
    return 31;
  }

  function startDay() {
    const m = /^#dec-(\d{2})$/.exec(location.hash);
    if (m && byDay[+m[1]]) return +m[1];
    const ist = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    if (ist.getFullYear() === 2026 && ist.getMonth() === 11) return firstSession(ist.getDate());
    return ist < new Date(2026, 11, 1) ? 1 : 31;
  }

  function renderStrip() {
    const strip = $("#strip");
    strip.innerHTML = "";
    for (let d = 1; d <= 31; d += 1) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "day-btn";
      b.dataset.d = d;
      const wd = WD[weekday(d)];
      b.innerHTML = `<span>${wd.slice(0, 3)}</span><strong>${d}</strong>`;
      if (!byDay[d]) { b.disabled = true; b.setAttribute("aria-label", `${wd} ${d} December, rest day`); }
      else {
        b.setAttribute("aria-label", `${wd} ${d} December, ${PLAN.games[byDay[d].game].name}`);
        b.addEventListener("click", () => select(d, true));
      }
      strip.appendChild(b);
    }
  }

  function slot(i, title, body) {
    return `<li class="slot"><span class="slot-time">${TIMES[i]}</span><div><strong>${esc(title)}</strong><p>${body}</p></div></li>`;
  }

  function renderDay() {
    const day = byDay[current];
    const g = PLAN.games[day.game];
    const v = g[level];
    const w = PLAN.warmups[day.warm];
    const c = PLAN.cooldowns[day.cool];
    const wk = PLAN.weeks[day.w];
    const other = level === "active" ? "gentle" : "active";
    const prev = PLAN.days[PLAN.days.indexOf(day) - 1];
    const next = PLAN.days[PLAN.days.indexOf(day) + 1];

    $("#day").innerHTML = `
      <p class="week-tag">Week ${day.w}: ${esc(wk.name)}</p>
      <h2 tabindex="-1" id="day-title">${WD[weekday(day.d)]} ${day.d} December</h2>
      <p class="week-note">${esc(wk.note)}</p>

      <ol class="slots">
        ${slot(0, "Namaste", esc(day.open) + ".")}
        ${slot(1, "Warm-up: " + w.name, esc(w[level]))}
      </ol>

      <article class="game">
        <header>
          <p class="game-time">10:25 to 10:45, the main game</p>
          <h3>${esc(g.name)}</h3>
          <p>${esc(g.goal)}</p>
        </header>
        <div class="game-body">
          <figure>${FIG(v.art)}<figcaption>${level === "active" ? "Active version" : "Gentle version"}: ${esc(v.title)}</figcaption></figure>
          <div>
            <ol class="how">${v.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
            <dl class="facts">
              <div><dt>How much</dt><dd>${esc(v.dose)}</dd></div>
              <div><dt>You need</dt><dd>${esc(g.kit)}</dd></div>
              <div class="care"><dt>Take care</dt><dd>${esc(g.watch)}</dd></div>
            </dl>
            <button type="button" class="link-btn" id="swap">Show the ${other} version: ${esc(g[other].title.toLowerCase())}</button>
          </div>
        </div>
      </article>

      <ol class="slots">
        ${slot(3, "Chai and gupshup", "Water for everyone. Tea or coffee if you have a tea pack.")}
        ${slot(4, "Breathe and stretch: " + c.name, esc(c.how))}
        ${slot(5, "Gyan of the day", esc(day.gyan) + ". Then: " + esc(day.brain.charAt(0).toLowerCase() + day.brain.slice(1)) + ".")}
      </ol>

      <div class="day-nav">
        ${prev ? `<button type="button" class="btn btn--plain" data-go="${prev.d}">Previous: ${WD[weekday(prev.d)].slice(0, 3)} ${prev.d}</button>` : "<span></span>"}
        ${next ? `<button type="button" class="btn" data-go="${next.d}">Next: ${WD[weekday(next.d)].slice(0, 3)} ${next.d}</button>` : ""}
      </div>`;

    $("#swap").addEventListener("click", () => setLevel(other));
    document.querySelectorAll("#day [data-go]").forEach((b) => b.addEventListener("click", () => select(+b.dataset.go, true)));

    document.querySelectorAll(".day-btn").forEach((b) => {
      const on = +b.dataset.d === current;
      b.setAttribute("aria-current", on ? "date" : "false");
      if (on) {
        const strip = $("#strip");
        strip.scrollTo({ left: b.offsetLeft - strip.clientWidth / 2 + b.clientWidth / 2, behavior: "auto" });
      }
    });
    document.querySelectorAll("#month [data-go]").forEach((b) => b.setAttribute("aria-current", +b.dataset.go === current ? "true" : "false"));
  }

  function renderMonth() {
    let html = "";
    Object.entries(PLAN.weeks).forEach(([n, wk]) => {
      html += `<h3>Week ${n}: ${esc(wk.name)}</h3><ul class="month-list">`;
      PLAN.days.filter((x) => x.w === +n).forEach((x) => {
        const g = PLAN.games[x.game];
        html += `<li><button type="button" data-go="${x.d}"><span class="ml-date">${WD[weekday(x.d)].slice(0, 3)} ${x.d}</span><span class="ml-name">${esc(g.name)}</span><span class="ml-goal">${esc(x.gyan)}</span></button></li>`;
      });
      html += "</ul>";
    });
    $("#month").innerHTML = html;
    document.querySelectorAll("#month [data-go]").forEach((b) => b.addEventListener("click", () => {
      select(+b.dataset.go, true);
      $("#plan").scrollIntoView();
    }));
  }

  function setLevel(l) {
    level = l;
    try { localStorage.setItem("raunaq-level", l); } catch (e) { /* fine without */ }
    document.querySelectorAll("[data-level]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.level === l ? "true" : "false"));
    $("#level-help").textContent = l === "active"
      ? "Active is for you if you walk without support and can stand comfortably for ten minutes."
      : "Gentle is for you if you use a stick or walker, tire quickly, have had a recent fall or surgery, or have been told to go slow.";
    renderDay();
  }

  function select(d, byUser) {
    current = d;
    renderDay();
    if (byUser) { try { history.replaceState(null, "", `#dec-${pad(d)}`); } catch (e) { /* ignore */ } }
  }

  function calendarLinks() {
    const page = location.href.split("#")[0];
    const q = new URLSearchParams({
      action: "TEMPLATE",
      text: "Raunaq Club morning",
      dates: "20261201T100000/20261201T113000",
      ctz: "Asia/Kolkata",
      recur: "RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA;UNTIL=20261231T060000Z",
      details: `Today's games, in Active and Gentle versions: ${page}`,
      location: "Society clubhouse",
    });
    $("#gcal").href = `https://calendar.google.com/calendar/render?${q}`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderStrip();
    renderMonth();
    current = startDay();
    document.querySelectorAll("[data-level]").forEach((b) => b.addEventListener("click", () => setLevel(b.dataset.level)));
    setLevel(level);
    calendarLinks();
    window.addEventListener("hashchange", () => { const d = startDay(); if (d !== current) select(d, false); });
  });
})();
