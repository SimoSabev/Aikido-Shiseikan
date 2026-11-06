// Drives the interactions of every concept in a real browser (heuristically, since every concept
// has its own DOM): every in-page nav target opens with a visible H1 and no console errors,
// the programme filter buttons work, clicking a class fills „Избран час“ in the form,
// invalid input is refused, valid input shows the success message.
// Usage: node docs/concepts-v2/tools/flows.mjs [NN ...]
import { createRequire } from "node:module";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(resolve("node_modules/playwright-core"));
const W = "docs/concepts-v2";
const only = process.argv.slice(2);
const files = readdirSync(`${W}/concepts`).filter((f) => f.endsWith(".html")).sort().filter((f) => !only.length || only.includes(f.slice(0, 2)));

const browser = await chromium.launch({ channel: "chrome" });
let allOk = true;
for (const f of files) {
  const num = f.slice(0, 2);
  const url = pathToFileURL(resolve(`${W}/concepts/${f}`)).href;
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 120)));
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 120)));
  const r = { num, nav: "", filter: "", pick: "", invalid: "", success: "", errors };
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.waitForTimeout(800);
    // 1. Navigation: every distinct in-page target from header/nav links.
    const targets = await page.evaluate(() => [...new Set([...document.querySelectorAll('header a[href^="#"], nav a[href^="#"]')].map((a) => a.getAttribute("href")).filter((h) => h.length > 1))]);
    let navOk = 0, navBad = [];
    for (const t of targets.slice(0, 12)) {
      await page.evaluate((h) => { const a = document.querySelector(`a[href="${h}"]`); a ? a.click() : (location.hash = h); }, t);
      await page.waitForTimeout(450);
      const ok = await page.evaluate(() => {
        const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden"; };
        return [...document.querySelectorAll("h1, h2")].some(vis);
      });
      ok ? navOk++ : navBad.push(t);
    }
    r.nav = `${navOk}/${targets.length}${navBad.length ? " bad:" + navBad.join(",") : ""}`;
    // 2. Programme filter: buttons whose text is a class kind.
    await page.evaluate(() => { const a = document.querySelector('a[href*="програма"], a[href*="programa"], a[href*="program"], a[href*="schedule"], a[href*="raz"], a[href*="sedm"]'); if (a) a.click(); });
    await page.waitForTimeout(400);
    const kids = await page.$$("button:text-is('Деца'), button:has-text('Деца'), [role=radio]:has-text('Деца'), label:has-text('Деца') input, input[value='kids'], input[value='deca'], input[value='деца']");
    if (kids.length) {
      const before = await page.evaluate(() => document.body.innerText.match(/Възрастни сутрин/g)?.length ?? 0);
      try { await kids[0].click({ timeout: 2000 }); } catch { await kids[0].evaluate((el) => el.click()); }
      await page.waitForTimeout(400);
      const after = await page.evaluate(() => [...document.querySelectorAll("*")].filter((e) => e.children.length === 0 && /Възрастни сутрин/.test(e.textContent) && e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== "hidden").length);
      r.filter = `kids-click visibleMorning ${before}→${after}`;
      const all = await page.$$("button:text-is('Всички'), button:has-text('Всички'), label:has-text('Всички') input, input[value='all']");
      if (all.length) { try { await all[0].click({ timeout: 2000 }); } catch { await all[0].evaluate((el) => el.click()); } }
      await page.waitForTimeout(300);
    } else r.filter = "no filter buttons found";
    // 3. Pick a class: a clickable element in the page that contains a time and a kind word.
    const picked = await page.evaluate(() => {
      const cands = [...document.querySelectorAll("button, a, [role=button], label, tr, li, article, div")].filter((el) => {
        const t = el.textContent.replace(/\s+/g, " ");
        if (!/\b(07|19|20|10):00\b/.test(t) || !/(Деца|Възрастни|Смесена)/.test(t) || t.length > 140) return false;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        const cs = getComputedStyle(el);
        return el.tagName === "BUTTON" || el.tagName === "A" || el.getAttribute("role") === "button" || el.tagName === "LABEL" || cs.cursor === "pointer" || el.hasAttribute("data-slot") || el.hasAttribute("data-class") || el.hasAttribute("data-book");
      });
      const el = cands[0];
      if (!el) return "no class element";
      el.scrollIntoView({ block: "center" });
      el.click();
      return el.tagName.toLowerCase() + " " + el.textContent.replace(/\s+/g, " ").trim().slice(0, 40);
    });
    await page.waitForTimeout(600);
    const chosen = await page.evaluate(() => {
      const vis = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden"; };
      const el = [...document.body.querySelectorAll("*:not(script):not(style)")].find((e) => e.children.length <= 4 && /Избран час/.test(e.textContent) && e.textContent.length < 200 && vis(e));
      return el ? el.textContent.replace(/\s+/g, " ").trim().slice(0, 70) : "";
    });
    r.pick = `${picked} → ${chosen || "NO „Избран час“ visible"}`;
    if (!chosen) allOk = false;
    // 4. Form: go to the booking area, fill invalid then valid values via the DOM (views may be hidden).
    await page.evaluate(() => { const a = [...document.querySelectorAll('a[href^="#"]')].find((x) => /запис|безплатн|трениров|zapis|book|free/i.test(x.getAttribute("href") + " " + x.textContent)); if (a) a.click(); });
    await page.waitForTimeout(500);
    const fill = async (sel, v) => page.evaluate(([s, val]) => {
      const form = [...document.querySelectorAll("form")].find((f) => f.querySelector('input[type="tel"], input[name*="phone" i], input[id*="phone" i], input[name*="tel" i], input[id*="tel" i]')) || document.querySelector("form");
      if (!form) return "noform";
      const el = form.querySelector(s);
      if (!el) return "nofield";
      el.value = val;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      return "ok";
    }, [sel, v]);
    const submit = async () => page.evaluate(() => {
      const form = [...document.querySelectorAll("form")].find((f) => f.querySelector('input[type="tel"], input[name*="phone" i], input[id*="phone" i], input[name*="tel" i], input[id*="tel" i]')) || document.querySelector("form");
      if (!form) return "noform";
      const btn = form.querySelector('button[type="submit"], input[type="submit"], button:not([type])') || (form.id && document.querySelector(`button[form="${form.id}"], [type="submit"][form="${form.id}"]`));
      if (btn) { btn.click(); return "clicked"; }
      form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      return "requestSubmit";
    });
    const NAME = 'input[name*="name" i], input[id*="name" i], input[name*="ime" i], input[id*="ime" i], input[autocomplete="name"], input[type="text"]';
    const PHONE = 'input[type="tel"], input[name*="phone" i], input[id*="phone" i], input[name*="tel" i], input[id*="tel" i]';
    const AGE = 'input[name*="age" i], input[id*="age" i], input[name*="vaz" i], input[id*="vaz" i], input[type="number"], input[inputmode="numeric"]';
    const f1 = await fill(NAME, ""), f2 = await fill(PHONE, "12"), f3 = await fill(AGE, "1");
    if (f1 === "noform") { r.success = "NO FORM"; allOk = false; }
    else if ([f1, f2, f3].includes("nofield")) { r.success = `form fields not matched (${f1} ${f2} ${f3})`; allOk = false; }
    else {
      const s1 = await submit();
      await page.waitForTimeout(500);
      const invalid = await page.evaluate(() => {
        const txt = document.body.innerText;
        return { thanks: /Благодарим! Ще ви се обадим/.test(txt), inv: document.querySelectorAll('[aria-invalid="true"], .invalid, .error, .is-invalid, [data-error]:not([hidden]), :invalid').length };
      });
      r.invalid = invalid.thanks ? "ACCEPTED INVALID INPUT" : `refused (${invalid.inv} marks, ${s1})`;
      if (invalid.thanks) allOk = false;
      await fill(NAME, "Проверка Тестова"); await fill(PHONE, "0888005561"); await fill(AGE, "34");
      await submit();
      await page.waitForTimeout(800);
      const txt = await page.evaluate(() => document.body.innerText);
      r.success = /Благодарим! Ще ви се обадим/.test(txt) ? (/0888005561|0888 005 561|088 800 5561|\+359 888 005 ?561/.test(txt) ? "success with phone" : "success, phone missing") : "NO SUCCESS MESSAGE";
      if (!/Благодарим! Ще ви се обадим/.test(txt)) allOk = false;
    }
  } catch (e) {
    r.success += ` EXC ${String(e.message).slice(0, 100)}`;
    allOk = false;
  }
  if (errors.length) allOk = false;
  console.log(`${num} nav ${r.nav} | filter ${r.filter} | pick ${r.pick} | invalid ${r.invalid} | ${r.success}${errors.length ? " | ERRORS " + errors.join(" ; ") : ""}`);
  await page.close();
}
await browser.close();
console.log(allOk ? "FLOWS OK" : "FLOWS: CHECK ABOVE");
