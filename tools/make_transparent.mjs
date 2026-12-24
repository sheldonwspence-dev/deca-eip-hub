// RETIRED (Dec 24): the deck now uses Advik's drawings from tools/make_growth_art.py. Running this would change them.
// Makes the cream background of the illustrations (web/art/pic-*.webp) transparent, so no faint box shows on the slide.
// Flood-fills inward from the picture's edge over pixels close to the picture's own corner cream; everything the fill
// cannot reach (the drawing itself) is untouched. Run again after make_photos.py rebuilds the pictures:
//   cd tools && node make_transparent.mjs
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";

const art = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "web", "art");
const files = fs.readdirSync(art).filter((f) => /^pic-.*\.webp$/.test(f));
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent("<html><body></body></html>");
for (const f of files) {
  const b64 = fs.readFileSync(path.join(art, f)).toString("base64");
  const out = await page.evaluate(async (b64) => {
    const img = new Image(); img.src = "data:image/webp;base64," + b64; await img.decode();
    const w = img.naturalWidth, h = img.naturalHeight, c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, w, h), p = d.data;
    // reference cream: the median of the four 6 x 6 corners
    const samp = []; for (const [x0, y0] of [[0, 0], [w - 6, 0], [0, h - 6], [w - 6, h - 6]]) for (let y = y0; y < y0 + 6; y++) for (let x = x0; x < x0 + 6; x++) { const i = (y * w + x) * 4; samp.push([p[i], p[i + 1], p[i + 2]]); }
    const ref = [0, 1, 2].map((k) => samp.map((s) => s[k]).sort((a, b) => a - b)[samp.length >> 1]);
    const dist = (i) => Math.max(Math.abs(p[i] - ref[0]), Math.abs(p[i + 1] - ref[1]), Math.abs(p[i + 2] - ref[2]));
    const A = 14, B = 34, seen = new Uint8Array(w * h), stack = [];
    const push = (x, y) => { const k = y * w + x; if (!seen[k] && dist(k * 4) < B) { seen[k] = 1; stack.push(k); } };
    for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); } for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
    while (stack.length) { const k = stack.pop(), x = k % w, y = (k / w) | 0; if (x) push(x - 1, y); if (x < w - 1) push(x + 1, y); if (y) push(x, y - 1); if (y < h - 1) push(x, y + 1); }
    for (let k = 0; k < w * h; k++) if (seen[k]) { const dd = dist(k * 4); p[k * 4 + 3] = dd <= A ? 0 : Math.round(255 * (dd - A) / (B - A)); }
    g.putImageData(d, 0, 0);
    return c.toDataURL("image/webp", 0.9).split(",")[1];
  }, b64);
  fs.writeFileSync(path.join(art, f), Buffer.from(out, "base64"));
  console.log(f, Math.round(out.length * 0.75 / 1024) + " KB");
}
await browser.close();
