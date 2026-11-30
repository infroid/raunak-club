/* Raunak Club — the fitness check. Questions, points and thresholds come from activities/assessment.json
   (built into activities.js as LIBRARY.assessment). Nothing is sent anywhere unless the visitor chooses WhatsApp. */
(() => {
  const A = LIBRARY.assessment;
  const LV = Object.fromEntries(LIBRARY.levels.map((l) => [l.id, l]));
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* Work out the result from the answers. Exported for testing as window.scoreAssessment. */
  function score(answers) {
    const flags = new Set();
    A.screening.questions.forEach((q) => { if (answers[q.id] === "yes") flags.add(q.ifYes); });
    const points = {};
    A.tests.questions.forEach((q) => {
      const o = q.options[answers[q.id]];
      points[q.id] = o ? o.points : 0;
      if (o && o.result) flags.add(o.result);
    });
    const total = Object.values(points).reduce((a, b) => a + b, 0);
    const max = A.tests.questions.reduce((a, q) => a + Math.max(...q.options.map((o) => o.points)), 0);
    let level = null;
    if (!flags.has("notEligible")) {
      const rule = A.levels.find((r) => total >= r.minScore && Object.entries(r.require || {}).every(([k, v]) => points[k] >= v));
      level = rule ? rule.level : null;
    }
    return { level: level || "notEligible", total, max, points, physioFirst: !!level && flags.has("physioFirst") };
  }
  window.scoreAssessment = score;

  function render() {
    const s = A.screening;
    $("#part-screen").innerHTML = `<legend><span class="assess-step">1</span> ${esc(s.title)}</legend><p>${esc(s.intro)}</p>` +
      s.questions.map((q) => `
        <div class="assess-q" data-q="${q.id}">
          <p class="assess-ask" id="q-${q.id}">${esc(q.q)}</p>
          <div class="yn" role="radiogroup" aria-labelledby="q-${q.id}">
            <label><input type="radio" name="${q.id}" value="no" required> No</label>
            <label><input type="radio" name="${q.id}" value="yes"> Yes</label>
          </div>
        </div>`).join("");
    const t = A.tests;
    $("#part-tests").innerHTML = `<legend><span class="assess-step">2</span> ${esc(t.title)}</legend><p>${esc(t.intro)}</p>` +
      t.questions.map((q) => `
        <div class="assess-q" data-q="${q.id}">
          <p class="assess-ask" id="q-${q.id}">${esc(q.q)}</p>
          ${q.help ? `<p class="small assess-help">${esc(q.help)}</p>` : ""}
          <div class="opts" role="radiogroup" aria-labelledby="q-${q.id}">
            ${q.options.map((o, i) => `<label><input type="radio" name="${q.id}" value="${i}" required> <span>${esc(o.label)}</span></label>`).join("")}
          </div>
        </div>`).join("");
    $("#final-note").textContent = A.final;
  }

  const ids = () => [...A.screening.questions, ...A.tests.questions].map((q) => q.id);
  function answers() {
    const out = {};
    ids().forEach((id) => {
      const el = document.querySelector(`input[name="${id}"]:checked`);
      if (el) out[id] = /^\d+$/.test(el.value) ? +el.value : el.value;
    });
    return out;
  }

  function progress() {
    const done = Object.keys(answers()).length;
    $("#progress").textContent = `${done} of ${ids().length} answered`;
  }

  function showResult(r, ans) {
    const isLevel = r.level !== "notEligible";
    const l = LV[r.level];
    const lines = A.tests.questions.map((q) => `<li>${esc(q.q.split(":")[0])}: ${esc(q.options[ans[q.id]].label)} <span>(${r.points[q.id]})</span></li>`).join("");
    $("#result").innerHTML = `
      <div class="assess-card ${isLevel ? "lvl--" + r.level : "assess-card--wait"}">
        <p class="assess-kicker">${isLevel ? "Your suggested level" : "Your result"}</p>
        <h2>${isLevel ? esc(l.name) + ` <span>${esc(l.plain)}</span>` : "Not quite yet"}</h2>
        <p>${esc(A.results[r.level])}</p>
        ${r.physioFirst ? `<p class="assess-note">${esc(A.results.physioFirst)}</p>` : ""}
        ${isLevel ? `<p class="assess-score">Score: ${r.total} of ${r.max}</p>` : ""}
      </div>
      <details class="assess-detail"><summary>How you scored</summary><ul>${lines}</ul></details>
      <p class="small">${esc(A.final)}</p>
      <div class="assess-send">
        <label for="a-name">Your name</label>
        <input id="a-name" type="text" autocomplete="name" placeholder="e.g. Sushma Verma">
        <div class="assess-actions">
          <a class="btn" id="a-wa" href="#" target="_blank" rel="noopener">Send my result on WhatsApp</a>
          ${isLevel ? `<a class="btn btn--plain" href="activities.html">See the ${esc(l.name)} versions</a>` : ""}
          <button type="button" class="btn btn--plain" id="a-again">Start again</button>
        </div>
      </div>`;
    const wa = () => {
      const name = $("#a-name").value.trim();
      const summary = A.tests.questions.map((q) => `${q.q.split(":")[0]}: ${q.options[ans[q.id]].label}`).join("\n");
      const flagged = A.screening.questions.filter((q) => ans[q.id] === "yes").map((q) => `- ${q.q}`).join("\n");
      const text = [`Raunak Club fitness check${name ? ` for ${name}` : ""}`,
        `Suggested: ${isLevel ? l.name : "Not yet"}${isLevel ? ` (score ${r.total}/${r.max})` : ""}`,
        "", summary, flagged ? `\nAnswered yes to:\n${flagged}` : ""].join("\n");
      $("#a-wa").href = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;
    };
    wa();
    $("#a-name").addEventListener("input", wa);
    $("#a-again").addEventListener("click", () => { $("#assess").reset(); $("#result").innerHTML = ""; progress(); $("#assess").scrollIntoView(); });
    $("#result").focus();
  }

  document.addEventListener("DOMContentLoaded", () => {
    render();
    progress();
    const form = $("#assess");
    form.addEventListener("change", () => {
      progress();
      document.querySelectorAll(".assess-q.missing").forEach((q) => { if (document.querySelector(`input[name="${q.dataset.q}"]:checked`)) q.classList.remove("missing"); });
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const ans = answers();
      const missing = ids().filter((id) => !(id in ans));
      document.querySelectorAll(".assess-q").forEach((q) => q.classList.toggle("missing", missing.includes(q.dataset.q)));
      if (missing.length) {
        $("#progress").textContent = `Please answer ${missing.length} more question${missing.length > 1 ? "s" : ""}. They are marked in pink.`;
        document.querySelector(`.assess-q[data-q="${missing[0]}"]`).scrollIntoView({ block: "center" });
        return;
      }
      showResult(score(ans), ans);
    });
  });
})();
