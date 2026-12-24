// Saves a small contact-sheet image of all slides to web/versions/ and records it in
// web/versions/index.json, so the deck's look can be compared over time (web/versions.html).
//
// Used by export-pdf.mjs after every successful export (set NO_VERSION=1 to skip).
// Seed an older state from git:  node versions.mjs --seed <git-ref> "label"
// Not part of the deck and not part of the PDF.
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import path from "node:path";
import fs from "node:fs";
import os from "node:os";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "web", "versions");
const indexFile = path.join(dir, "index.json");
const COLS = 5, TW = 256, TH = 144, MAX_BYTES = 600 * 1024;

const git = (...a) => execFileSync("git", a, { cwd: root, encoding: "utf8" }).trim();
const pad = (n) => String(n).padStart(2, "0");
const stamp = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;

export async function saveVersion(browser, siteUrl, { label = "", date = new Date(), message = "", dedupe = true } = {}) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.route("**/*", (r) => (r.request().url().startsWith("file:") ? r.continue() : r.abort()));
  await page.goto(siteUrl + "?all");
  await page.evaluate(() => document.fonts.ready);
  const n = await page.locator(".slide").count();
  const shots = [];
  for (let i = 1; i <= n; i++) shots.push(await page.locator(`#s${i}`).screenshot({ type: "png" }));
  await page.close();

  const hash = crypto.createHash("sha1").update(Buffer.concat(shots)).digest("hex").slice(0, 12);
  const index = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, "utf8")) : [];
  if (dedupe && index.length && index[0].hash === hash) { console.log("Versions: deck unchanged since the last entry, nothing added."); return null; }

  // contact sheet: COLS x rows of small slides, as one JPEG
  const rows = Math.ceil(n / COLS);
  const sheet = await browser.newPage({ viewport: { width: COLS * TW, height: rows * TH } });
  const imgs = shots.map((b) => `<img src="data:image/png;base64,${b.toString("base64")}">`).join("");
  await sheet.setContent(`<body style="margin:0;background:#fffaf0"><div style="display:grid;grid-template-columns:repeat(${COLS},${TW}px)">${imgs}</div>
    <style>img{width:${TW}px;height:${TH}px;display:block;outline:1px solid #d8cdb0;outline-offset:-1px}</style></body>`);
  let quality = 72, jpg;
  do { jpg = await sheet.screenshot({ type: "jpeg", quality }); quality -= 8; } while (jpg.length > MAX_BYTES && quality > 20);
  await sheet.close();

  fs.mkdirSync(dir, { recursive: true });
  let name = stamp(date), k = 2;
  while (fs.existsSync(path.join(dir, name + ".jpg"))) name = `${stamp(date)}-${k++}`;
  fs.writeFileSync(path.join(dir, name + ".jpg"), jpg);
  index.unshift({ file: `${name}.jpg`, date: date.toISOString(), label, message, slides: n, hash });
  fs.writeFileSync(indexFile, JSON.stringify(index, null, 2) + "\n");
  console.log(`Versions: saved ${name}.jpg (${Math.round(jpg.length / 1024)} KB)`);
  return name;
}

// ---- command line: seed an older state from a git ref ----
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [flag, ref, label] = process.argv.slice(2);
  if (flag !== "--seed" || !ref) { console.log('Usage: node versions.mjs --seed <git-ref> "label"'); process.exit(1); }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "deck-version-"));
  execFileSync("sh", ["-c", `git archive ${ref} web | tar -x -C ${tmp}`], { cwd: root });
  const date = new Date(git("log", "-1", "--format=%cI", ref));
  const message = git("log", "-1", "--format=%s", ref);
  const browser = await chromium.launch();
  await saveVersion(browser, pathToFileURL(path.join(tmp, "web", "index.html")).href, { label: label || ref, date, message, dedupe: false });
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
}
