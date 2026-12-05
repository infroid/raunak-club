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
    { href: "handbook.html", label: "Partner handbook", pages: ["handbook.html"] },
  ] },
];
const CTA = { href: "join.html", label: "Book a free trial", pages: ["join.html"] };
// The latest approved A4 pamphlet (source and print files in marketing/pamphlet/).
const PAMPHLET = { href: "marketing/pamphlet/raunak-club-pamphlet-A4.pdf", label: "Download our pamphlet (PDF)", download: "raunak-club-pamphlet.pdf" };

const FOOTER = [
  { title: "The club", links: [
    { href: "index.html", label: "Home" },
    { href: "calendar.html", label: "Daily plan" },
    { href: "activities.html", label: "Activities" },
    { href: "assessment.html", label: "Fitness check" },
    { href: "safety.html", label: "Safety" },
    { href: "pricing.html", label: "Price" },
    { href: "join.html", label: "Book a free trial week" },
    PAMPHLET,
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
        <ul>${c.links.map((l) => `<li><a href="${l.href}"${l.download ? ` download="${l.download}"` : ""}>${l.label}</a></li>`).join("")}</ul>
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
