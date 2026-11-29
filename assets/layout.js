/* Raunaq Club — the shared header and footer.
   Every page uses <site-header></site-header> and <site-footer></site-footer>.
   Edit the navigation here once and it changes everywhere.
   Load this file in <head> (not deferred) so the header is in place before first paint. */

const NAV = [
  { href: "index.html", label: "Home", pages: ["index.html"] },
  { href: "calendar.html", label: "Daily plan", pages: ["calendar.html"] },
  { href: "activities.html", label: "Activities", pages: ["activities.html"] },
  { href: "assessment.html", label: "Fitness check", pages: ["assessment.html"] },
  { href: "index.html#safety", label: "Safety" },
  { href: "index.html#price", label: "Price" },
  { href: "franchise.html", label: "For partners", pages: ["franchise.html", "business-model.html"] },
];
const CTA = { href: "index.html#join", label: "Book a free trial week" };

const FOOTER = [
  { title: "The club", links: [
    { href: "index.html", label: "Home" },
    { href: "calendar.html", label: "Daily plan" },
    { href: "activities.html", label: "Activities at three levels" },
    { href: "assessment.html", label: "Fitness check" },
    { href: "index.html#safety", label: "Safety" },
    { href: "index.html#price", label: "Price" },
    { href: "index.html#questions", label: "Questions people ask" },
    CTA,
  ] },
  { title: "For partners", links: [
    { href: "franchise.html", label: "Run a club in your society" },
    { href: "franchise.html#earn", label: "What a club could earn" },
    { href: "business-model.html", label: "Business model analysis" },
  ] },
];

const BRAND = `<a class="brand" href="index.html">Raunaq Club <span class="deva" lang="hi">रौनक़</span></a>`;

function currentPage() {
  const file = location.pathname.split("/").pop();
  return file === "" ? "index.html" : file;
}

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const here = currentPage();
    const links = NAV.map((n) => {
      const on = n.pages && n.pages.includes(here);
      return `<a href="${n.href}"${on ? ' aria-current="page"' : ""}>${n.label}</a>`;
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
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    this.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });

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
        <ul>${c.links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul>
      </nav>`).join("");
    this.innerHTML = `
      <footer class="site-foot">
        <div class="wrap">
          <div>
            ${BRAND}
            <p>A daily morning club for people over 50. Founding batch forming at Santur Aspira, Palam Vihar, Gurugram.</p>
            <p class="small">Raunaq Club is a wellness activity, not medical treatment. Please follow your own doctor&rsquo;s advice.</p>
            <p class="small">Site by <a href="https://infroid.in">Infroid</a></p>
          </div>
          ${cols}
        </div>
      </footer>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
