// Builds the print files for the A5 pamphlet from pamphlet-a5.html.
// Needs Playwright (npm i -D playwright) with its Chromium.
//
//   node marketing/pamphlet-a5/build.js
//
// Writes, next to this file:
//   raunak-club-pamphlet-A5-print.pdf   2 pages, 154 x 216 mm: A5 plus 3 mm bleed on every side (for the press)
//   raunak-club-pamphlet-A5.pdf         2 pages, 148 x 210 mm: trimmed A5 (office printer, WhatsApp, email)
//   preview-front.png, preview-back.png trimmed sides at 150 dpi, for a quick look
const path = require("path");
const { chromium } = require("playwright");

const here = __dirname;
const src = "file://" + path.join(here, "pamphlet-a5.html");

(async () => {
  const browser = await chromium.launch();

  async function open(query, scale = 1) {
    const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: scale });
    await page.goto(src + query, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ media: "print" });
    return page;
  }

  async function pdf(query, file, width, height) {
    const page = await open(query);
    await page.pdf({ path: path.join(here, file), width, height, printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    await page.close();
    console.log("wrote", file);
  }

  await pdf("", "raunak-club-pamphlet-A5-print.pdf", "154mm", "216mm");
  await pdf("?trim", "raunak-club-pamphlet-A5.pdf", "148mm", "210mm");

  // 150 dpi preview: CSS px are 96 per inch.
  const page = await open("?trim", 150 / 96);
  const frames = await page.$$(".frame");
  const names = ["preview-front.png", "preview-back.png"];
  for (let i = 0; i < frames.length; i++) {
    // Clip to whole CSS pixels inside the side, so no sliver of the other side shows.
    const b = await frames[i].boundingBox();
    const x = Math.ceil(b.x), y = Math.ceil(b.y);
    await page.screenshot({
      path: path.join(here, names[i]), fullPage: true,
      clip: { x, y, width: Math.floor(b.x + b.width) - x, height: Math.floor(b.y + b.height) - y - 1 },
    });
    console.log("wrote", names[i]);
  }
  await browser.close();
})();
