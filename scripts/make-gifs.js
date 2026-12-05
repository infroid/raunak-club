/* Raunak Club — turn every moving picture in assets/figures.js into a GIF in assets/gif/,
   for sharing on WhatsApp. Run after adding or changing a picture:

     node scripts/make-gifs.js

   Needs Playwright (with Chromium) and Python 3 with Pillow. */
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const { chromium } = require("playwright");
const { FIG } = require("../assets/figures.js");

const OUT = path.join(__dirname, "..", "assets", "gif");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "raunak-gif-"));

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 420, height: 300 } });
  for (const key of FIG.keys()) {
    const svg = FIG(key);
    const dur = parseFloat((svg.match(/dur="([\d.]+)s"/) || [0, 2.4])[1]);
    const n = Math.min(40, Math.max(16, Math.round(dur * 10)));
    await page.setContent(`<html><body style="margin:0;background:#dcebdd;--ink:#102a2b;--rani:#b8245e"><div id="f" style="width:400px">${svg}</div></body></html>`);
    const dir = path.join(TMP, key);
    fs.mkdirSync(dir);
    for (let i = 0; i < n; i++) {
      await page.evaluate((t) => { const s = document.querySelector("svg"); s.pauseAnimations(); s.setCurrentTime(t); }, (dur * i) / n);
      await (await page.$("#f")).screenshot({ path: path.join(dir, `${String(i).padStart(3, "0")}.png`) });
    }
    fs.writeFileSync(path.join(dir, "step"), String(Math.round((dur / n) * 1000)));
  }
  await browser.close();
  fs.mkdirSync(OUT, { recursive: true });
  execFileSync("python3", ["-I", "-c", `
import glob, os, sys
from PIL import Image
tmp, out = sys.argv[1], sys.argv[2]
for d in sorted(glob.glob(os.path.join(tmp, "*"))):
    frames = [Image.open(f).convert("RGB").quantize(colors=16) for f in sorted(glob.glob(os.path.join(d, "*.png")))]
    step = int(open(os.path.join(d, "step")).read())
    frames[0].save(os.path.join(out, os.path.basename(d) + ".gif"), save_all=True, append_images=frames[1:], duration=step, loop=0, optimize=True)
`, TMP, OUT], { stdio: "inherit" });
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(`Wrote ${FIG.keys().length} GIFs to assets/gif/.`);
})();
