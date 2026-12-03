#!/usr/bin/env node
/**
 * One command for every gate.
 *
 *   node scripts/qa.mjs [--base http://localhost:3100] [--skip-build] [--no-browser]
 *
 * Runs: tsc, eslint, build, verify-urls (97/97), avoid-ai-design detector,
 * the production headers (CSP, the admin answering 404), then (via playwright-core + installed
 * Chrome) horizontal overflow at 7 widths, reduced-motion and no-JS visibility, the no-JS 404, console errors.
 * Without --base it starts its own `next start` on QA_PORT (default 3199) and stops it at the end;
 * with --base (or QA_BASE) it tests that server as given. Prints a PASS/FAIL table and exits
 * non-zero on any FAIL. A check that cannot run is SKIP, never silently PASS.
 */
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { join } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);

const ROOT = process.cwd();
const QA_PORT = process.env.QA_PORT ?? "3199";
let base = opt("--base", process.env.QA_BASE ?? `http://localhost:${QA_PORT}`).replace(/\/$/, "");
const WIDTHS = [320, 375, 390, 768, 1024, 1440, 1920];
const PAGES = [
  "/",
  "/програма",
  "/курс",
  "/free-training",
  "/новини",
  "/post/семинар-в-гърция-7-10-11-2024-г", // a gallery
  "/post/курс-за-начинаещи", // a video
  "/спонсори",
  "/сенсей",
  "/контакти",
  "/членове",
  "/en",
  "/en/free-training",
  "/en/сенсей",
  "/en/контакти",
  "/en/членове",
];
/** Pages whose reveals must all show under reduced motion and without JS: the home page and the hall on /контакти. */
const REVEAL_PAGES = ["/", "/контакти"];
const REVEALS = ".rv, .rvl > *, .hv, .h-c";
/** Missing paths and the language their 404 must be in (src/app/global-not-found.tsx). */
const MISSING = [
  ["/nope", "bg"],
  ["/en/nope", "en"],
  ["/post/nope", "bg"],
];
const results = [];
const record = (name, status, detail = "") => results.push({ name, status, detail });

function sh(cmd, cmdArgs) {
  const r = spawnSync(cmd, cmdArgs, { cwd: ROOT, shell: true, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return { ok: r.status === 0, out: `${r.stdout ?? ""}${r.stderr ?? ""}` };
}

function step(name, cmd, cmdArgs, judge) {
  const { ok, out } = sh(cmd, cmdArgs);
  const verdict = judge ? judge(ok, out) : { pass: ok, detail: ok ? "" : out.trim().split("\n").slice(-4).join(" | ") };
  record(name, verdict.pass ? "PASS" : "FAIL", verdict.detail);
}

async function reachable(url) {
  try {
    return (await fetch(`${url}/`, { signal: AbortSignal.timeout(4000) })).ok;
  } catch {
    return false;
  }
}

function loadPlaywright() {
  const dirs = [ROOT, process.env.PLAYWRIGHT_CORE_PATH].filter(Boolean);
  for (const dir of dirs) {
    try {
      return createRequire(join(dir, "noop.js"))("playwright-core");
    } catch {
      /* try next */
    }
  }
  return null;
}

/** The production server's headers: the public CSP, and no admin without its secrets (both paths 404). */
async function headerChecks() {
  try {
    const csp = (await fetch(`${base}/`, { signal: AbortSignal.timeout(8000) })).headers.get("content-security-policy") ?? "";
    const missing = ["default-src 'self'", "script-src-attr 'none'"].filter((d) => !csp.includes(d));
    record("CSP on GET / (default-src, script-src-attr)", missing.length ? "FAIL" : "PASS", !csp ? "no Content-Security-Policy header" : missing.length ? `missing ${missing.join(", ")}` : "");
  } catch (e) {
    record("CSP on GET / (default-src, script-src-attr)", "FAIL", String(e).slice(0, 80));
  }
  const admin = [];
  for (const path of ["/keystatic", "/api/keystatic/x"]) {
    try {
      const res = await fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(8000) });
      admin.push(`${path} ${res.status}`);
    } catch (e) {
      admin.push(`${path} ${String(e).slice(0, 40)}`);
    }
  }
  record("admin 404 (/keystatic, /api/keystatic/x)", admin.every((a) => a.endsWith(" 404")) ? "PASS" : "FAIL", admin.join(", "));
}

/** Without JS each missing path answers 404 with a whole page: its language, a title, main, h1, home and the phone. */
async function notFoundChecks(page) {
  const bad = [];
  for (const [path, lang] of MISSING) {
    const res = await page.goto(base + encodeURI(path), { waitUntil: "load" });
    const doc = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      title: document.title,
      h1: document.querySelector("main h1")?.textContent?.trim() ?? "",
      home: Boolean(document.querySelector('main a[href="/"], main a[href="/en"]')),
      tel: Boolean(document.querySelector('main a[href^="tel:"]')),
    }));
    const ok = res?.status() === 404 && doc.lang === lang && doc.title && doc.h1 && doc.home && doc.tel;
    if (!ok) bad.push(`${path} ${res?.status()} lang=${doc.lang} title="${doc.title}" h1="${doc.h1}" home=${doc.home} tel=${doc.tel}`);
  }
  record("no-JS 404 (status, lang, title, h1, phone)", bad.length ? "FAIL" : "PASS", bad.slice(0, 2).join(" | "));
}

async function browserChecks(pw) {
  // QA_BROWSER_PATH names another Chromium build (Brave, Edge) on a machine without Chrome.
  const which = process.env.QA_BROWSER_PATH ? { executablePath: process.env.QA_BROWSER_PATH } : { channel: "chrome" };
  const browser = await pw.chromium.launch({ ...which, headless: true });
  try {
    const overflow = [];
    const consoleErrors = [];
    for (const width of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      page.on("console", (m) => m.type() === "error" && !/google\./.test(m.location().url) && consoleErrors.push(`${width}:${m.text().slice(0, 90)}`));
      page.on("pageerror", (e) => consoleErrors.push(`${width}:${String(e).slice(0, 90)}`));
      page.on("response", (r) => r.status() >= 400 && !/google\./.test(r.url()) && consoleErrors.push(`${width}:HTTP ${r.status()} ${decodeURI(r.url()).slice(0, 70)}`));
      for (const path of PAGES) {
        await page.goto(base + path, { waitUntil: "load" });
        // Scroll through the page so lazy images and viewport prefetches fire (they can 404).
        await page.evaluate(async () => {
          for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(300);
        const sw = await page.evaluate(() => document.documentElement.scrollWidth);
        if (sw > width) overflow.push(`${path}@${width}(${sw})`);
      }
      await ctx.close();
    }
    record("no horizontal overflow (7 widths x pages)", overflow.length ? "FAIL" : "PASS", overflow.slice(0, 6).join(", "));
    record("no console errors or page errors", consoleErrors.length ? "FAIL" : "PASS", consoleErrors.slice(0, 3).join(" | "));

    /** Reveal elements (and their images) still hidden: transparent, clipped away or scaled in. */
    const hiddenOn = (page, path) =>
      page.evaluate(
        ([selector, at]) =>
          [...document.querySelectorAll(selector)]
            .filter((el) => Number(getComputedStyle(el).opacity) < 0.99 || getComputedStyle(el).clipPath.includes("100%"))
            .map((el) => `${at} ${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`),
        [REVEALS, path],
      );

    const rm = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const rmPage = await rm.newPage();
    const rmHidden = [];
    for (const path of REVEAL_PAGES) {
      await rmPage.goto(base + path, { waitUntil: "load" });
      await rmPage.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
      });
      await rmPage.waitForTimeout(800);
      rmHidden.push(...(await hiddenOn(rmPage, path)));
    }
    record("reduced-motion shows all content (/, hall)", rmHidden.length ? "FAIL" : "PASS", rmHidden.length ? `${rmHidden.length} still hidden: ${rmHidden.slice(0, 3).join(", ")}` : "");
    await rm.close();

    const nojs = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const njPage = await nojs.newPage();
    const njHidden = [];
    for (const path of REVEAL_PAGES) {
      await njPage.goto(base + path, { waitUntil: "load" });
      njHidden.push(...(await hiddenOn(njPage, path)));
    }
    record("no-JS shows all content (/, hall)", njHidden.length ? "FAIL" : "PASS", njHidden.length ? `${njHidden.length} hidden: ${njHidden.slice(0, 3).join(", ")}` : "");
    await notFoundChecks(njPage);
    await nojs.close();
  } finally {
    await browser.close();
  }
}

let server = null;
try {
  step("tsc --noEmit", "npx", ["tsc", "--noEmit"]);
  step("eslint --max-warnings 0", "npx", ["eslint", "src", "--max-warnings", "0"]);
  if (flag("--skip-build")) record("next build", "SKIP", "--skip-build");
  else step("next build", "npm", ["run", "build"]);

  // A server that was already running may predate this build (its assets no longer match),
  // so unless the caller names one with --base / QA_BASE we always test our own on QA_PORT.
  const baseGiven = args.includes("--base") || Boolean(process.env.QA_BASE);
  if (!baseGiven) base = `http://localhost:${QA_PORT}`;
  if (!(await reachable(base))) {
    base = `http://localhost:${QA_PORT}`;
    server = spawn("npx", ["next", "start", "-p", QA_PORT], { cwd: ROOT, shell: true, stdio: "ignore" });
    for (let i = 0; i < 30 && !(await reachable(base)); i++) await new Promise((r) => setTimeout(r, 1000));
  }

  if (!(await reachable(base))) {
    for (const name of ["verify-urls 97/97", "production headers", "browser checks"]) record(name, "SKIP", "no server reachable");
  } else {
    await headerChecks();
    step("verify-urls 97/97", "node", ["scripts/verify-urls.mjs", base], (ok, out) => ({
      pass: ok && /97\/97 OK/.test(out),
      detail: (out.match(/\d+\/\d+ OK/) ?? ["see output"])[0],
    }));
    const pw = flag("--no-browser") ? null : loadPlaywright();
    if (!pw) record("browser checks", "SKIP", "playwright-core not found (npm i, or set PLAYWRIGHT_CORE_PATH)");
    else await browserChecks(pw);
  }

  step("avoid-ai-design: 0 P0, 0 P1", "node", [".claude/skills/avoid-ai-design/scripts/detect.mjs", "src"], (_ok, out) => {
    const m = out.match(/(\d+) findings?\s+P0 (\d+) · P1 (\d+)/) ?? out.match(/P0 (\d+) · P1 (\d+)/);
    const p0 = Number(m?.[m.length - 2] ?? NaN);
    const p1 = Number(m?.[m.length - 1] ?? NaN);
    return { pass: p0 === 0 && p1 === 0, detail: `P0 ${p0}, P1 ${p1}` };
  });
} finally {
  if (server) spawnSync("taskkill", ["/pid", String(server.pid), "/T", "/F"], { shell: true, stdio: "ignore" });
}

const pad = (s, n) => String(s).padEnd(n);
console.log(`\n${pad("CHECK", 46)}${pad("RESULT", 8)}DETAIL`);
for (const r of results) console.log(`${pad(r.name, 46)}${pad(r.status, 8)}${r.detail}`);
const failed = results.filter((r) => r.status === "FAIL").length;
console.log(`\n${failed ? `${failed} FAILED` : "ALL CHECKS PASSED"} (${results.filter((r) => r.status === "SKIP").length} skipped)`);
process.exit(failed ? 1 : 0);
