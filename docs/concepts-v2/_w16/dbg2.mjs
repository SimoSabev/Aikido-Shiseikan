import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const require = createRequire(import.meta.url);
const { chromium } = require(resolve("node_modules/playwright-core"));
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(pathToFileURL(resolve(process.argv[2])).href, { waitUntil: "networkidle" });
await p.waitForTimeout(1600);
const h = await p.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 500) { await p.evaluate(yy => window.scrollTo(0, yy), y); await p.waitForTimeout(50); }
await p.evaluate(() => window.scrollTo(0, 0));
await p.waitForTimeout(500);
console.log(await p.evaluate(() => [...document.querySelectorAll('.ap')].map(a => a.className + ' ' + getComputedStyle(a).clipPath.slice(0,40)).join('\n')));
await p.waitForTimeout(1500);
console.log(await p.evaluate(() => [...document.querySelectorAll('.ap')].map(a => a.className + ' ' + getComputedStyle(a).clipPath.slice(0,40)).join('\n')));
await b.close();
