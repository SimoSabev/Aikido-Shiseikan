#!/usr/bin/env node
/**
 * Screenshots of key pages at desktop and phone width (playwright-core + installed Chrome).
 *
 *   node scripts/shots.mjs <out_dir> [--base http://localhost:3101] [--fold] [--paths /,/програма]
 *
 * Writes <slug>-1440.png and <slug>-390.png (full page). With --fold it also writes the first
 * screen only (<slug>-1440-fold.png at 1440x900, <slug>-390-fold.png at 390x844).
 * Screens are taken after the entrance motion has finished (2.2s) and lazy images were scrolled in.
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const out = args.find((a) => !a.startsWith("--") && !args[args.indexOf(a) - 1]?.startsWith("--"));
if (!out) {
  console.error("usage: node scripts/shots.mjs <out_dir> [--base url] [--fold] [--paths /,/програма]");
  process.exit(1);
}
const base = opt("--base", "http://localhost:3101").replace(/\/$/, "");
const paths = opt("--paths", "/,/програма,/курс,/free-training,/новини").split(",");
const fold = args.includes("--fold");
const VIEWPORTS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
];

const slug = (path) => (path === "/" ? "home" : decodeURI(path).replace(/^\/|\/$/g, "").replace(/[/?=&:]+/g, "_"));

mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const vp of VIEWPORTS) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.isMobile, hasTouch: vp.hasTouch, deviceScaleFactor: vp.deviceScaleFactor ?? 1 });
    const page = await ctx.newPage();
    for (const path of paths) {
      await page.goto(base + path, { waitUntil: "load" });
      await page.waitForTimeout(2200);
      if (fold) await page.screenshot({ path: join(out, `${slug(path)}-${vp.name}-fold.png`) });
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 140));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: join(out, `${slug(path)}-${vp.name}.png`), fullPage: true });
      console.log(`${slug(path)}-${vp.name}`);
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
