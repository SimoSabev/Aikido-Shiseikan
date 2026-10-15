#!/usr/bin/env node
/**
 * Frame captures of the home entrance at fixed moments, for the motion review.
 *
 *   node scripts/frames.mjs <out_dir> [--base http://localhost:3105] [--times 250,500,1000,1500]
 *
 * Every running CSS animation is paused and set to the same currentTime (Web Animations API), so
 * each frame shows exactly that moment of the choreography, at 1440x900 and 390x844.
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const out = args[0];
if (!out || out.startsWith("--")) {
  console.error("usage: node scripts/frames.mjs <out_dir> [--base url] [--times 250,500,1000,1500]");
  process.exit(1);
}
const base = opt("--base", "http://localhost:3105").replace(/\/$/, "");
const times = opt("--times", "0,250,500,1000,1500,2000").split(",").map(Number);
const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
];

mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch, deviceScaleFactor: vp.deviceScaleFactor ?? 1 });
    const page = await ctx.newPage();
    await page.goto(`${base}/`, { waitUntil: "load" });
    for (const ms of times) {
      await page.evaluate((t) => {
        for (const a of document.getAnimations()) {
          a.pause();
          a.currentTime = t;
        }
      }, ms);
      await page.screenshot({ path: join(out, `home-${vp.name}-${String(ms).padStart(4, "0")}.png`) });
    }
    console.log(`${vp.name}: ${times.join(", ")} ms`);
    await ctx.close();
  }
} finally {
  await browser.close();
}
