#!/usr/bin/env node
/**
 * One command for every gate.
 *
 *   node scripts/qa.mjs [--base http://localhost:3100] [--skip-build] [--no-browser]
 *
 * Runs: tsc, eslint, build, verify-urls (97/97), avoid-ai-design detector,
 * then (via playwright-core + installed Chrome) horizontal overflow at 7 widths,
 * reduced-motion and no-JS visibility, console errors.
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
const PAGES = ["/", "/програма", "/курс", "/free-training", "/новини", "/спонсори", "/сенсей", "/контакти", "/членове", "/en", "/en/сенсей", "/en/контакти", "/en/членове"];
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

async function browserChecks(pw) {
  const browser = await pw.chromium.launch({ channel: "chrome", headless: true });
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

    const hiddenCount = (page) =>
      page.evaluate(() =>
        [...document.querySelectorAll(".rv, .rvl > *")].filter((el) => Number(getComputedStyle(el).opacity) < 0.99 || getComputedStyle(el).clipPath.includes("100%")).length,
      );

    const rm = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
    const rmPage = await rm.newPage();
    await rmPage.goto(`${base}/`, { waitUntil: "load" });
    await rmPage.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 60));
      }
    });
    await rmPage.waitForTimeout(800);
    const rmHidden = await hiddenCount(rmPage);
    record("reduced-motion shows all content", rmHidden ? "FAIL" : "PASS", rmHidden ? `${rmHidden} reveal elements still hidden` : "");
    await rm.close();

    const nojs = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const njPage = await nojs.newPage();
    await njPage.goto(`${base}/`, { waitUntil: "load" });
    const njHidden = await hiddenCount(njPage);
    record("no-JS shows all content", njHidden ? "FAIL" : "PASS", njHidden ? `${njHidden} reveal elements hidden without JS` : "");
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
    for (const name of ["verify-urls 97/97", "browser checks"]) record(name, "SKIP", "no server reachable");
  } else {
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
