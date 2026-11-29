/* Raunaq Club — the activity library page. Needs activities.js, figures.js and activity-view.js. */
(() => {
  const $ = (s) => document.querySelector(s);
  const esc = AV.esc;
  const ACT = LIBRARY.activities;
  const ORDER = Object.keys(LIBRARY.types);
  const all = Object.values(ACT).sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type) || a.name.localeCompare(b.name));
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const shortDate = (iso) => { const [y, m, d] = iso.split("-").map(Number); const dt = new Date(y, m - 1, d); return `${WD[dt.getDay()]} ${d} ${MON[m - 1]}`; };

  const filter = { type: "all", focus: "all", q: "" };

  /* ---- The three levels and the quick check ---- */
  function renderLevels() {
    $("#level-cards").innerHTML = LIBRARY.levels.map((l) => `
      <div class="lvl-card lvl--${l.id}">
        <h3>${esc(l.name)} <span>${esc(l.plain)}</span></h3>
        <p><strong>Who:</strong> ${esc(l.who)}</p>
        <p><strong>How it looks:</strong> ${esc(l.how)}</p>
        <p><strong>How hard:</strong> ${esc(l.effort)}</p>
      </div>`).join("");
    $("#level-rules").innerHTML = LIBRARY.rules.map((r) => `<li>${esc(r)}</li>`).join("");

    const c = LIBRARY.check;
    $("#check-intro").textContent = c.intro;
    $("#check-qs").innerHTML = c.questions.map((q, i) => `
      <fieldset class="check-q">
        <legend>${i + 1}. ${esc(q.q)}</legend>
        <label><input type="radio" name="${q.id}" value="yes"> Yes</label>
        <label><input type="radio" name="${q.id}" value="no"> No</label>
      </fieldset>`).join("");
    $("#check").addEventListener("change", () => {
      const answers = Object.fromEntries(c.questions.map((q) => [q.id, (document.querySelector(`input[name="${q.id}"]:checked`) || {}).value]));
      // Questions are in order of priority: the first answer that points to a level decides it.
      const hit = (q) => (answers[q.id] === "yes" && q.ifYes) || (answers[q.id] === "no" && q.ifNo);
      const first = c.questions.find(hit);
      const done = c.questions.every((q) => answers[q.id]);
      const result = first && c.questions.slice(0, c.questions.indexOf(first)).every((q) => answers[q.id])
        ? hit(first) : done ? c.otherwise : null;
      const out = $("#check-result");
      if (!result) { out.innerHTML = ""; return; }
      const l = LIBRARY.levels.find((x) => x.id === result);
      out.innerHTML = `<p>Start at <strong>${esc(l.name)}</strong> (${esc(l.plain.toLowerCase())}). <button type="button" class="link-btn" data-level="${l.id}" data-show="1">Show me every activity at ${esc(l.name)}</button></p>`;
    });
    document.addEventListener("click", (e) => { if (e.target.closest("[data-show]")) $("#library-top").scrollIntoView(); });
  }

  /* ---- Filters ---- */
  function renderBar() {
    const typeBtns = [["all", "Everything"], ...ORDER.map((t) => [t, LIBRARY.types[t].plural])];
    $("#f-type").innerHTML = typeBtns.map(([v, label]) =>
      `<button type="button" data-type="${v}" aria-pressed="${filter.type === v}">${esc(label)} <span>${v === "all" ? all.length : all.filter((a) => a.type === v).length}</span></button>`).join("");
    $("#f-focus").innerHTML = [["all", "Any focus"], ...Object.entries(LIBRARY.focus)].map(([v, label]) =>
      `<button type="button" class="chip${v === "all" ? "" : " chip--" + v}" data-focus="${v}" aria-pressed="${filter.focus === v}">${esc(label)}</button>`).join("");
    $("#f-level").innerHTML = AV.levelSwitch("Show cards for");
  }

  function matches(a) {
    if (filter.type !== "all" && a.type !== filter.type) return false;
    if (filter.focus !== "all" && !a.focus.includes(filter.focus)) return false;
    if (filter.q) {
      const hay = [a.name, a.summary, ...a.kit, ...Object.values(a.levels).flatMap((v) => [v.title, ...v.steps])].join(" ").toLowerCase();
      if (!filter.q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  }

  function card(a) {
    const v = a.levels[AV.level];
    const type = LIBRARY.types[a.type];
    return `<li class="act-card act-card--${a.type}">
      <a href="#${a.id}">
        <div class="act-card-fig">${v.art ? FIG(v.art) : `<span class="act-card-type">${esc(type.name)}</span>`}</div>
        <div class="act-card-body">
          <p class="act-card-kind">${esc(type.name)}${a.dates.length ? ` · ${a.dates.length} morning${a.dates.length > 1 ? "s" : ""}` : ""}</p>
          <h3>${esc(a.name)}</h3>
          <p>${esc(a.summary)}</p>
          <p class="lvl-tag lvl--${AV.level}"><strong>${esc(LIBRARY.levels.find((l) => l.id === AV.level).name)}</strong> ${esc(v.title)}</p>
          <p class="chips">${AV.chips(a)}</p>
        </div>
      </a>
    </li>`;
  }

  function renderGrid() {
    const list = all.filter(matches);
    $("#library").innerHTML = list.length
      ? `<p class="lib-count" aria-live="polite">${list.length} of ${all.length} activities</p><ul class="act-grid">${list.map(card).join("")}</ul>`
      : `<p class="lib-count" aria-live="polite">Nothing matches. <button type="button" class="link-btn" id="clear">Clear the filters</button></p>`;
    const clear = $("#clear");
    if (clear) clear.addEventListener("click", () => { filter.type = "all"; filter.focus = "all"; filter.q = ""; $("#f-q").value = ""; renderBar(); renderGrid(); });
  }

  /* ---- One activity ---- */
  function renderDetail(a) {
    const i = all.indexOf(a);
    const prev = all[(i - 1 + all.length) % all.length];
    const next = all[(i + 1) % all.length];
    $("#library").innerHTML = `
      <p><a class="link-btn" href="#all">Back to all activities</a></p>
      ${AV.detail(a)}
      <div class="act-plan">
        <h3>On the plan</h3>
        ${a.dates.length
          ? `<ul class="date-chips">${a.dates.map((d) => `<li><a href="calendar.html#day-${d}">${shortDate(d)}</a></li>`).join("")}</ul>`
          : `<p>Not on the calendar yet. It is ready to be added to any morning.</p>`}
      </div>
      <div class="day-nav">
        <a class="btn btn--plain" href="#${prev.id}">Previous: ${esc(prev.name)}</a>
        <a class="btn" href="#${next.id}">Next: ${esc(next.name)}</a>
      </div>`;
  }

  function route() {
    const id = location.hash.slice(1);
    const a = ACT[id];
    document.body.classList.toggle("lib-detail", !!a);
    if (a) {
      document.title = `${a.name}: three levels at Raunaq Club`;
      renderDetail(a);
      $("#library-top").scrollIntoView();
    } else {
      document.title = "Activities at three levels: Raunaq Club";
      renderGrid();
      if (id === "all") $("#library-top").scrollIntoView();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderLevels();
    renderBar();
    $("#f-type").addEventListener("click", (e) => { const b = e.target.closest("[data-type]"); if (!b) return; filter.type = b.dataset.type; renderBar(); if (ACT[location.hash.slice(1)]) location.hash = "all"; else renderGrid(); });
    $("#f-focus").addEventListener("click", (e) => { const b = e.target.closest("[data-focus]"); if (!b) return; filter.focus = b.dataset.focus; renderBar(); if (ACT[location.hash.slice(1)]) location.hash = "all"; else renderGrid(); });
    $("#f-q").addEventListener("input", (e) => { filter.q = e.target.value.trim().toLowerCase(); if (ACT[location.hash.slice(1)]) location.hash = "all"; else renderGrid(); });
    AV.onLevel(() => { renderBar(); const a = ACT[location.hash.slice(1)]; if (a) renderDetail(a); else renderGrid(); });
    window.addEventListener("hashchange", route);
    route();
  });
})();
