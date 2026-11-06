// Screens every view of a concept at readable scale for reviewers: the home view screen by screen
// and each inner view (hash route found in the header/nav), at 1440 and at 390.
// Writes shots/NN/views/home-1440.png, pages-1440.png, phone.png (contact sheets) and prints the paths.
// Usage: node docs/concepts-v2/tools/views.mjs <concept.html> <NN>
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(resolve("node_modules/playwright-core"));
const sharp = require(resolve("node_modules/sharp"));

const [file, num] = process.argv.slice(2);
if (!file || !num) {
  console.error("usage: node docs/concepts-v2/tools/views.mjs <concept.html> <NN>");
  process.exit(1);
}
const out = `docs/concepts-v2/shots/${num}/views`;
mkdirSync(out, { recursive: true });
const url = pathToFileURL(resolve(file)).href;

async function screens(page, max, step) {
  const shots = [];
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0, i = 0; y < height && i < max; y += step, i++) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(900);
    shots.push(await page.screenshot());
  }
  return shots;
}

async function sheet(bufs, cols, cellW, path) {
  if (!bufs.length) return;
  const meta = await sharp(bufs[0]).metadata();
  const cellH = Math.round((meta.height * cellW) / meta.width);
  const rows = Math.ceil(bufs.length / cols);
  const gap = 10;
  const composites = await Promise.all(
    bufs.map(async (b, i) => ({
      input: await sharp(b).resize({ width: cellW, height: cellH, fit: "cover", position: "top" }).png().toBuffer(),
      left: gap + (i % cols) * (cellW + gap),
      top: gap + Math.floor(i / cols) * (cellH + gap),
    })),
  );
  await sharp({ create: { width: cols * (cellW + gap) + gap, height: rows * (cellH + gap) + gap, channels: 3, background: "#7a7a7a" } })
    .composite(composites)
    .png({ compressionLevel: 9 })
    .toFile(path);
  console.log(path);
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  // Desktop: home screen by screen, then each view's first two screens.
  const d = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await d.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await d.waitForTimeout(900);
  const views = await d.evaluate(() => [...new Set([...document.querySelectorAll('header a[href^="#"], nav a[href^="#"]')]
    .map((a) => a.getAttribute("href")).filter((h) => h.length > 1 && document.getElementById(h.slice(1))))]);
  await sheet(await screens(d, 10, 860), 2, 700, `${out}/home-1440.png`);
  const pages = [];
  for (const h of views.slice(0, 9)) {
    await d.evaluate((hh) => { location.hash = hh; }, h);
    await d.waitForTimeout(500);
    const top = await d.evaluate(() => window.scrollY);
    await d.evaluate((y) => window.scrollTo(0, y), top);
    pages.push(await d.screenshot());
    await d.evaluate((y) => window.scrollTo(0, y + 860), top);
    await d.waitForTimeout(900);
    pages.push(await d.screenshot());
  }
  await sheet(pages, 2, 700, `${out}/pages-1440.png`);
  await d.close();

  // Phone: home screens, then each view's first two screens.
  const m = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  await m.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await m.waitForTimeout(900);
  const phone = await screens(m, 8, 800);
  for (const h of views.slice(0, 9)) {
    await m.evaluate((hh) => { location.hash = hh; }, h);
    await m.waitForTimeout(500);
    const top = await m.evaluate(() => window.scrollY);
    phone.push(await m.screenshot());
    await m.evaluate((y) => window.scrollTo(0, y + 800), top);
    await m.waitForTimeout(900);
    phone.push(await m.screenshot());
  }
  await sheet(phone, 8, 300, `${out}/phone.png`);
  await m.close();
  console.log("views:", views.join(" "));
} finally {
  await browser.close();
}
