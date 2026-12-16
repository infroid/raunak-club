/* Raunak Club — the shared header and footer.
   Every page uses <site-header></site-header> and <site-footer></site-footer>.
   Edit the navigation here once and it changes everywhere.
   Load this file in <head> (not deferred) so the header is in place before first paint. */

const NAV = [
  { href: "index.html", label: "Home", pages: ["index.html"] },
  { href: "calendar.html", label: "Daily plan", pages: ["calendar.html"] },
  { href: "activities.html", label: "Activities", pages: ["activities.html"] },
  { href: "assessment.html", label: "Fitness check", pages: ["assessment.html"] },
  { href: "safety.html", label: "Safety", pages: ["safety.html"] },
  { href: "pricing.html", label: "Price", pages: ["pricing.html"] },
  { label: "Partners", menu: [
    { href: "franchise.html", label: "Run a club in your society", pages: ["franchise.html"] },
    { href: "franchise.html#earn", label: "What a club could earn" },
    { href: "business-model.html", label: "Business model", pages: ["business-model.html"] },
  ] },
];
const CTA = { href: "join.html", label: "Book a free trial", pages: ["join.html"] };
// The latest approved A4 pamphlet (source and print files in marketing/pamphlet/).
// "Show pamphlet" opens the two WebP sides in a window; the PDF stays as the download and as the fallback without JavaScript.
const PAMPHLET = {
  pdf: "marketing/pamphlet/raunak-club-pamphlet-A4.pdf",
  sides: [
    { src: "marketing/pamphlet/web-front.webp", alt: "Pamphlet, front. Demo workshop at Santur Aspira on 26 and 27 December: mornings full of raunak, with friendly team games, laughter and new friends. Reserve a place on WhatsApp 98184 40694." },
    { src: "marketing/pamphlet/web-back.webp", alt: "Pamphlet, back. Saturday 26 December: team games. Sunday 27 December: Family Sunday with music and dance games. How to join, what to bring, and how to reserve a place on WhatsApp." },
  ],
  width: 1239, height: 1752,
};

const FOOTER = [
  { title: "The club", links: [
    { href: "index.html", label: "Home" },
    { href: "calendar.html", label: "Daily plan" },
    { href: "activities.html", label: "Activities" },
    { href: "assessment.html", label: "Fitness check" },
    { href: "safety.html", label: "Safety" },
    { href: "pricing.html", label: "Price" },
    { href: "join.html", label: "Book a free trial week" },
    { href: PAMPHLET.pdf, label: "Show our pamphlet", pamphlet: true },
  ] },
  { title: "For partners", links: NAV.find((n) => n.menu).menu },
];

const BRAND = `<a class="brand" href="index.html">Raunak Club <span class="deva" lang="hi">रौनक़</span></a>`;

function currentPage() {
  const file = location.pathname.split("/").pop();
  return file === "" ? "index.html" : file;
}

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const here = currentPage();
    const link = (n) => `<a href="${n.href}"${n.pages && n.pages.includes(here) ? ' aria-current="page"' : ""}>${n.label}</a>`;
    const links = NAV.map((n) => {
      if (!n.menu) return link(n);
      const on = n.menu.some((m) => m.pages && m.pages.includes(here));
      return `<div class="nav-drop${on ? " is-here" : ""}">
        <button type="button" class="nav-drop-btn" aria-expanded="false" aria-controls="nav-${n.label.toLowerCase()}">${n.label}</button>
        <div class="nav-drop-menu" id="nav-${n.label.toLowerCase()}">${n.menu.map(link).join("")}</div>
      </div>`;
    }).join("");
    this.innerHTML = `
      <a class="skip" href="#main">Skip to the main content</a>
      <header class="site-head">
        <div class="wrap">
          ${BRAND}
          <button type="button" class="menu-btn" aria-expanded="false" aria-controls="site-nav">Menu</button>
          <nav class="site-nav" id="site-nav" aria-label="Main">
            ${links}
            <a class="btn" href="${CTA.href}">${CTA.label}</a>
          </nav>
        </div>
      </header>`;

    const btn = this.querySelector(".menu-btn");
    const nav = this.querySelector(".site-nav");
    const set = (open) => {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Close" : "Menu";
    };
    btn.addEventListener("click", () => set(!nav.classList.contains("open")));

    // Partners dropdown: click to open on desktop; always open inside the phone menu.
    const drops = [...this.querySelectorAll(".nav-drop")];
    const shut = (except) => drops.forEach((d) => { if (d !== except) { d.classList.remove("open"); d.querySelector("button").setAttribute("aria-expanded", "false"); } });
    drops.forEach((d) => d.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      const open = !d.classList.contains("open");
      shut(d);
      d.classList.toggle("open", open);
      e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
    }));
    document.addEventListener("click", (e) => { if (!e.target.closest(".nav-drop")) shut(); });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    this.addEventListener("keydown", (e) => { if (e.key === "Escape") { shut(); set(false); btn.focus(); } });

    // Tell sticky elements further down the page how tall the sticky header is.
    const measure = () => {
      const sticky = getComputedStyle(this).position === "sticky";
      document.documentElement.style.setProperty("--head-h", sticky ? `${this.offsetHeight}px` : "0px");
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const cols = FOOTER.map((c) => `
      <nav aria-label="${c.title}">
        <h2>${c.title}</h2>
        <ul>${c.links.map((l) => `<li><a href="${l.href}"${l.pamphlet ? " data-pamphlet" : ""}>${l.label}</a></li>`).join("")}</ul>
      </nav>`).join("");
    this.innerHTML = `
      <footer class="site-foot">
        <div class="wrap">
          <div>
            ${BRAND}
            <p>A daily morning club for people aged 50 and above. The founding batch starts at Santur Aspira, Palam Vihar, Gurugram.</p>
            <p class="small">Raunak Club is a wellness activity, not medical treatment. Please follow your own doctor&rsquo;s advice.</p>
            <p class="small">Site by <a href="https://infroid.in">Infroid</a></p>
          </div>
          ${cols}
        </div>
      </footer>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);

/* Pamphlet window.
   The dialog and both pictures are built once the page has loaded and the browser is idle, so they are already
   downloaded when someone taps "Show pamphlet". Links with data-pamphlet open it. */
let pamphletDialog = null;

function buildPamphlet() {
  if (pamphletDialog) return pamphletDialog;
  const d = document.createElement("dialog");
  d.className = "pamphlet";
  d.setAttribute("aria-label", "Raunak Club pamphlet");
  d.innerHTML = `
    <div class="pamphlet-bar">
      <strong>Our pamphlet</strong>
      <a class="btn btn--plain" href="${PAMPHLET.pdf}" download="raunak-club-pamphlet.pdf">Download PDF</a>
      <button type="button" class="btn pamphlet-close">Close</button>
    </div>
    <div class="pamphlet-pages">
      ${PAMPHLET.sides.map((x) => `<img src="${x.src}" alt="${x.alt}" width="${PAMPHLET.width}" height="${PAMPHLET.height}" decoding="async">`).join("")}
    </div>`;
  d.querySelector(".pamphlet-close").addEventListener("click", () => d.close());
  // A tap on the dark area around the pages closes it too.
  d.addEventListener("click", (e) => { if (e.target === d || e.target.classList.contains("pamphlet-pages")) d.close(); });
  d.addEventListener("close", () => document.documentElement.classList.remove("pamphlet-open"));
  document.body.appendChild(d);
  pamphletDialog = d;
  return d;
}

function openPamphlet() {
  const d = buildPamphlet();
  if (typeof d.showModal !== "function") { window.open(PAMPHLET.pdf, "_blank", "noopener"); return; }
  document.documentElement.classList.add("pamphlet-open");
  d.showModal();
  d.querySelector(".pamphlet-pages").scrollTop = 0;
}

document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-pamphlet]");
  if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  openPamphlet();
});

window.addEventListener("load", () => {
  // Wait for a quiet moment so the pictures never compete with the page itself.
  const go = () => buildPamphlet();
  if ("requestIdleCallback" in window) requestIdleCallback(go, { timeout: 3000 });
  else setTimeout(go, 1500);
});
