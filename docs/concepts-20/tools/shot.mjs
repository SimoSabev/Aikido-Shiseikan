// Renders one concept page at 1440 and 390, saves screenshots and prints a JSON report of
// mechanical problems: console errors, failed loads, horizontal overflow, gradients, shadows,
// grayscale filters, dead in-page links, small tap targets, missing alt text.
// Usage: node docs/concepts-20/tools/shot.mjs <concept.html> <out_dir>
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { basename, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(resolve("node_modules/playwright-core"));

const [file, outDir] = process.argv.slice(2);
if (!file || !outDir) {
  console.error("usage: node docs/concepts-20/tools/shot.mjs <concept.html> <out_dir>");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const name = basename(file, ".html");
const url = pathToFileURL(resolve(file)).href;

const audit = () => {
  const out = { gradients: [], shadows: [], grayscale: [], deadLinks: [], smallTargets: [], noAlt: [] };
  const label = (el) => (el.id ? `#${el.id}` : el.className && typeof el.className === "string" ? `${el.tagName.toLowerCase()}.${el.className.split(" ")[0]}` : el.tagName.toLowerCase());
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (cs.backgroundImage.includes("gradient")) out.gradients.push(label(el));
    if (cs.boxShadow !== "none" || cs.textShadow !== "none") out.shadows.push(label(el));
    if (cs.filter.includes("grayscale")) out.grayscale.push(label(el));
  }
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const id = a.getAttribute("href").slice(1);
    if (id && !document.getElementById(id) && !a.hasAttribute("data-view")) out.deadLinks.push(a.getAttribute("href"));
    if (!id) out.deadLinks.push("#");
  }
  for (const el of document.querySelectorAll("a, button, input, select, textarea, [role=button]")) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width === 0 || cs.visibility === "hidden" || cs.display === "none") continue;
    const inline = el.tagName === "A" && cs.display === "inline";
    if (!inline && (r.height < 40 || r.width < 40) && el.type !== "radio" && el.type !== "checkbox") out.smallTargets.push(`${label(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  for (const img of document.querySelectorAll("img")) if (!img.hasAttribute("alt")) out.noAlt.push(img.getAttribute("src"));
  for (const k of Object.keys(out)) out[k] = [...new Set(out[k])].slice(0, 12);
  return out;
};

const browser = await chromium.launch({ channel: "chrome" });
const report = { name, consoleErrors: [], failedLoads: [], widths: {} };
try {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    page.on("console", (m) => m.type() === "error" && report.consoleErrors.push(m.text().slice(0, 200)));
    page.on("pageerror", (e) => report.consoleErrors.push(String(e).slice(0, 200)));
    page.on("requestfailed", (r) => report.failedLoads.push(r.url().slice(-120)));
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await page.screenshot({ path: `${outDir}/${name}-${w}-fold.png` });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 500) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(60);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${outDir}/${name}-${w}-full.png`, fullPage: true });
    report.widths[w] = { height, overflowPx: overflow, ...(await page.evaluate(audit)) };
    await page.close();
  }
} finally {
  await browser.close();
}
report.consoleErrors = [...new Set(report.consoleErrors)].slice(0, 10);
report.failedLoads = [...new Set(report.failedLoads)].slice(0, 10);
console.log(JSON.stringify(report, null, 1));
