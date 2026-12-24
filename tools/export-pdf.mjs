// Export the web deck to deck/CommonGround-scdc-deck.pdf with headless Chromium.
//
// Setup once:   cd tools && npm install && npx playwright install chromium
// Run:          cd tools && npm run export-pdf            (or: node export-pdf.mjs [png-dir])
//
// What it does:
// 1. Loads web/index.html from disk (file://) and blocks every non-file request,
//    so the export fails loudly if the site ever depends on the internet.
// 2. Runs the deck's built-in overflow check (?check) and stops if anything is cut off.
// 3. Prints the PDF using the site's print stylesheet (one slide per page).
// 4. Optionally saves a PNG of every slide to [png-dir] for a visual check.
// 5. Adds a small contact sheet of all slides to web/versions/ (see versions.mjs; NO_VERSION=1 skips it).
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { saveVersion } from "./versions.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = pathToFileURL(path.join(root, "web", "index.html")).href;
const out = path.join(root, "deck", "CommonGround-scdc-deck.pdf");
const pngDir = process.argv[2];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const outside = [];
await page.route("**/*", (route) => {
  const url = route.request().url();
  if (url.startsWith("file:")) return route.continue();
  outside.push(url);
  return route.abort();
});

// 1-2. overflow self-check
await page.goto(site + "?check");
await page.waitForSelector("#check", { timeout: 15000 });
const report = JSON.parse(await page.textContent("#check"));
console.log(`Slides: ${report.slides}`);
if (outside.length) console.log("Blocked outside requests:\n  " + outside.join("\n  "));
if (report.problems.length) {
  console.log("Overflow check FAILED:\n  " + report.problems.join("\n  "));
} else {
  console.log("Overflow check passed: nothing extends past its slide, nothing clipped, no text under 14pt.");
}

// 3. PDF via print stylesheet
await page.goto(site + "?all");
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: "print" });
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
console.log(`Wrote ${path.relative(root, out)}`);

// 4. PNGs
if (pngDir) {
  fs.mkdirSync(pngDir, { recursive: true });
  await page.emulateMedia({ media: "screen" });
  const n = report.slides;
  await page.goto(site + "?all");
  await page.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= n; i++) {
    await page.locator(`#s${i}`).screenshot({ path: path.join(pngDir, `slide-${String(i).padStart(2, "0")}.png`) });
  }
  console.log(`Saved ${n} PNGs to ${pngDir}`);
}
// 5. Versions page: a small contact sheet of all slides in web/versions/ (skip with NO_VERSION=1)
if (!report.problems.length && !outside.length && !process.env.NO_VERSION) {
  const message = execFileSync("git", ["log", "-1", "--format=%s"], { cwd: root, encoding: "utf8" }).trim();
  await saveVersion(browser, site, { label: "Export", message });
}
await browser.close();
process.exit(report.problems.length || outside.length ? 1 : 0);
