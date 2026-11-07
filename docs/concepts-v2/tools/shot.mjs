// Renders one concept page at 1440 and 390, saves screenshots (full size plus small copies for
// agents) and prints a JSON report of mechanical problems: console errors, failed loads,
// horizontal overflow, dead in-page links, small tap targets, missing alt text, low text contrast
// on solid backgrounds, content hidden without JS, missing prefers-reduced-motion, external
// scripts, file size over 150 KB.
// Usage: node docs/concepts-v2/tools/shot.mjs <concept.html> <out_dir>
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, statSync } from "node:fs";
import { basename, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(resolve("node_modules/playwright-core"));
const sharp = require(resolve("node_modules/sharp"));

const [file, outDir] = process.argv.slice(2);
if (!file || !outDir) {
  console.error("usage: node docs/concepts-v2/tools/shot.mjs <concept.html> <out_dir>");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const name = basename(file, ".html");
const url = pathToFileURL(resolve(file)).href;
const source = readFileSync(file, "utf8");

const MAX_KB = 150;
const MIN_TARGET = 44;

const audit = (minTarget) => {
  const out = { deadLinks: [], smallTargets: [], noAlt: [], lowContrast: [], externalScripts: [] };
  const label = (el) => (el.id ? `#${el.id}` : el.className && typeof el.className === "string" && el.className.trim() ? `${el.tagName.toLowerCase()}.${el.className.trim().split(/\s+/)[0]}` : el.tagName.toLowerCase());
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    const id = a.getAttribute("href").slice(1);
    if (!id) out.deadLinks.push(`# (${label(a)})`);
    else if (!document.getElementById(id) && !document.querySelector(`[name="${CSS.escape(id)}"]`) && !a.hasAttribute("data-view")) out.deadLinks.push(a.getAttribute("href"));
  }
  for (const el of document.querySelectorAll("a, button, input, select, textarea, [role=button], summary, label.choice")) {
    if (!visible(el)) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const inlineText = el.tagName === "A" && cs.display === "inline";
    if (el.type === "radio" || el.type === "checkbox") continue;
    if (!inlineText && (r.height < minTarget || r.width < minTarget)) out.smallTargets.push(`${label(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  for (const img of document.querySelectorAll("img")) if (!img.hasAttribute("alt")) out.noAlt.push((img.getAttribute("src") || "").slice(-60));
  for (const s of document.querySelectorAll("script[src]")) if (/^(https?:)?\/\//i.test(s.getAttribute("src"))) out.externalScripts.push(s.getAttribute("src").slice(0, 80)); // a local shared script (e.g. 25/site.js) is not external

  // Contrast: text elements over solid backgrounds only (image or gradient backgrounds are skipped).
  const parse = (c) => {
    const m = /rgba?\(([^)]+)\)/.exec(c);
    if (!m) return null;
    const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const over = (top, under) => ({ r: top.r * top.a + under.r * (1 - top.a), g: top.g * top.a + under.g * (1 - top.a), b: top.b * top.a + under.b * (1 - top.a), a: 1 });
  const bgOf = (el) => {
    const layers = [];
    let n = el;
    while (n && n !== document.documentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage !== "none") return null;
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
      n = n.parentElement;
    }
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    const rootBg = parse(getComputedStyle(document.documentElement).backgroundColor);
    if (rootBg && rootBg.a > 0) bg = over(rootBg, bg);
    for (let i = layers.length - 1; i >= 0; i--) bg = over(layers[i], bg);
    return bg;
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  let node;
  while ((node = walker.nextNode())) {
    if (!node.textContent.trim() || node.textContent.trim().length < 2) continue;
    const el = node.parentElement;
    if (!el || seen.has(el) || !visible(el)) continue;
    seen.add(el);
    if (["SCRIPT", "STYLE", "NOSCRIPT", "OPTION"].includes(el.tagName)) continue;
    const cs = getComputedStyle(el);
    if (cs.mixBlendMode !== "normal" || cs.webkitTextFillColor === "transparent" || cs.color === "transparent") continue;
    let fg = parse(cs.color);
    const bg = bgOf(el);
    if (!fg || !bg) continue;
    if (fg.a < 1) fg = over(fg, bg);
    const l1 = lum(fg), l2 = lum(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const size = parseFloat(cs.fontSize);
    const bold = parseInt(cs.fontWeight, 10) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    if (ratio < need) out.lowContrast.push(`${label(el)} ${ratio.toFixed(2)}:1 (${Math.round(size)}px) "${node.textContent.trim().slice(0, 24)}"`);
  }
  for (const k of Object.keys(out)) out[k] = [...new Set(out[k])].slice(0, 14);
  return out;
};

const small = async (src, dest, width) => {
  try { await sharp(src).resize({ width, withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(dest); } catch (e) { /* ignore */ }
};

const browser = await chromium.launch({ channel: "chrome" });
const report = {
  name,
  sizeKB: Math.round(statSync(file).size / 1024),
  overSize: statSync(file).size > MAX_KB * 1024,
  hasReducedMotion: /prefers-reduced-motion/.test(source),
  consoleErrors: [],
  failedLoads: [],
  noJs: {},
  widths: {},
};
try {
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    page.on("console", (m) => m.type() === "error" && report.consoleErrors.push(m.text().slice(0, 200)));
    page.on("pageerror", (e) => report.consoleErrors.push(String(e).slice(0, 200)));
    page.on("requestfailed", (r) => report.failedLoads.push(r.url().slice(-120)));
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: `${outDir}/${name}-${w}-fold.png` });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 500) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(50);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await page.screenshot({ path: `${outDir}/${name}-${w}-full.png`, fullPage: true });
    report.widths[w] = { height, overflowPx: overflow, ...(await page.evaluate(audit, MIN_TARGET)) };
    await page.close();
    await small(`${outDir}/${name}-${w}-fold.png`, `${outDir}/${name}-${w}-fold-small.png`, w === 1440 ? 720 : 300);
    await small(`${outDir}/${name}-${w}-full.png`, `${outDir}/${name}-${w}-full-small.png`, w === 1440 ? 480 : 240);
  }
  // No-JS pass: the first screen must still show the headline and real content.
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "load", timeout: 60000 });
  await p.waitForTimeout(1800); // CSS-only entrances may still be running right after load
  report.noJs = await p.evaluate(() => {
    const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && Number(cs.opacity) > 0.5; };
    const h1 = document.querySelector("h1");
    const text = [...document.querySelectorAll("p, h1, h2, h3, li, a, button")].filter(vis).map((e) => e.textContent.trim()).join(" ");
    return { h1Visible: !!h1 && vis(h1), visibleTextChars: text.length, hasForm: !!document.querySelector("form") };
  });
  await ctx.close();
} finally {
  await browser.close();
}
report.consoleErrors = [...new Set(report.consoleErrors)].slice(0, 10);
report.failedLoads = [...new Set(report.failedLoads)].slice(0, 10);
const problems = [];
if (report.consoleErrors.length) problems.push("consoleErrors");
if (report.failedLoads.length) problems.push("failedLoads");
if (report.overSize) problems.push(`sizeKB>${MAX_KB}`);
if (!report.hasReducedMotion) problems.push("noReducedMotion");
if (!report.noJs.h1Visible || report.noJs.visibleTextChars < 600) problems.push("noJsContent");
for (const [w, r] of Object.entries(report.widths)) {
  if (r.overflowPx > 0) problems.push(`overflow@${w}`);
  for (const k of ["deadLinks", "smallTargets", "noAlt", "lowContrast", "externalScripts"]) if (r[k].length) problems.push(`${k}@${w}`);
}
report.problems = problems;
report.ok = problems.length === 0;
console.log(JSON.stringify(report, null, 1));
