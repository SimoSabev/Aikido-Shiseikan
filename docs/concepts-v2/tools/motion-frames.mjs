// Films the motion of a concept for review: at the load and at several scroll stops it captures
// frames at 0, 120, 260, 450 and 900 ms and lays them out in a sheet (one row per moment).
// Also times the main thread: reports long tasks and the frame rate while scrolling.
// Usage: node docs/concepts-v2/tools/motion-frames.mjs <concept.html> <NN> [width=1440]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(resolve("node_modules/playwright-core"));
const sharp = require(resolve("node_modules/sharp"));

const [file, num, wArg] = process.argv.slice(2);
if (!file || !num) {
  console.error("usage: node docs/concepts-v2/tools/motion-frames.mjs <concept.html> <NN> [width]");
  process.exit(1);
}
const W = Number(wArg) || 1440;
const H = W >= 1000 ? 900 : 844;
const out = `docs/concepts-v2/shots/${num}/motion`;
mkdirSync(out, { recursive: true });
const TIMES = [0, 120, 260, 450, 900];

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: W, height: H }, isMobile: W < 700, hasTouch: W < 700 });
  await page.addInitScript(() => {
    window.__long = [];
    try {
      new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__long.push(Math.round(e.duration)))).observe({ type: "longtask", buffered: true });
    } catch (e) { /* unsupported */ }
  });
  const rows = [];
  const grab = async () => {
    const shots = [];
    let last = 0;
    for (const t of TIMES) {
      await page.waitForTimeout(t - last);
      last = t;
      shots.push(await page.screenshot());
    }
    return shots;
  };
  await page.goto(pathToFileURL(resolve(file)).href, { waitUntil: "commit" });
  rows.push({ label: "load", shots: await grab() });
  await page.waitForLoadState("networkidle");
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const stops = [0.12, 0.25, 0.38, 0.52, 0.66, 0.8].map((f) => Math.round(f * (height - H)));
  for (const y of stops) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    rows.push({ label: `y=${y}`, shots: await grab() });
  }
  // Scroll smoothness: measure frames during a programmatic smooth scroll.
  const fps = await page.evaluate(async () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 300));
    let frames = 0;
    let run = true;
    const tick = () => { frames++; if (run) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    const start = performance.now();
    const target = document.documentElement.scrollHeight - innerHeight;
    for (let y = 0; y < target; y += 40) { window.scrollTo(0, y); await new Promise((r) => requestAnimationFrame(r)); }
    run = false;
    return Math.round((frames * 1000) / (performance.now() - start));
  });
  const longTasks = await page.evaluate(() => window.__long);

  const cellW = W >= 1000 ? 360 : 180;
  const cellH = Math.round((H * cellW) / W);
  const gap = 8;
  const composites = [];
  for (let r = 0; r < rows.length; r++) {
    for (let c = 0; c < rows[r].shots.length; c++) {
      composites.push({
        input: await sharp(rows[r].shots[c]).resize({ width: cellW, height: cellH }).png().toBuffer(),
        left: gap + c * (cellW + gap),
        top: gap + r * (cellH + gap),
      });
    }
  }
  const path = `${out}/frames-${W}.png`;
  await sharp({ create: { width: TIMES.length * (cellW + gap) + gap, height: rows.length * (cellH + gap) + gap, channels: 3, background: "#6d6d6d" } })
    .composite(composites)
    .png({ compressionLevel: 9 })
    .toFile(path);
  console.log(JSON.stringify({ sheet: path, rows: rows.map((r) => r.label), columnsMs: TIMES, scrollFps: fps, longTasksMs: longTasks.slice(0, 20) }));
} finally {
  await browser.close();
}
