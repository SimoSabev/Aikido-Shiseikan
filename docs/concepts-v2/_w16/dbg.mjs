import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const require = createRequire(import.meta.url);
const { chromium } = require(resolve("node_modules/playwright-core"));
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: +process.argv[3]||390, height: 844 } });
await p.goto(pathToFileURL(resolve(process.argv[2])).href, { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
const r = await p.evaluate(() => {
  const w = document.documentElement.clientWidth; const out=[];
  for (const el of document.querySelectorAll('body *')) { const r=el.getBoundingClientRect(); if (r.right>w+1 && r.width>0) out.push(el.tagName+'.'+el.className+' '+Math.round(r.right)+' '+(el.textContent||'').slice(0,30)); }
  return out.slice(0,15);
});
console.log(r.join('\n'));
await b.close();
