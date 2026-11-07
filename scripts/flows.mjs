#!/usr/bin/env node
/**
 * Booking flow checks against a running build (playwright-core + installed Chrome).
 *
 *   node scripts/flows.mjs [--base http://localhost:3105]
 *
 * 1. ?slot= from the hero's next-class fact and from the week, at 1440 and 390: the form shows the
 *    chosen class (.chosen) and preselects the class and its group in the selects. ?group= alone
 *    preselects the group.
 * 2. Keyboard only on /free-training: tab order, empty submit shows errors and focuses the first,
 *    a filled submit shows the server outcome (502 without delivery = the generic error with the phone).
 * 3. The API rate limit answers 429.
 * 4. Phones: the call bar (#mbar) stays hidden over the first blue plane and appears after it.
 * Prints PASS/FAIL lines and exits non-zero on any FAIL. Sends nothing anywhere but the local API.
 */
import { chromium } from "playwright-core";

const args = process.argv.slice(2);
const base = (args.includes("--base") ? args[args.indexOf("--base") + 1] : "http://localhost:3105").replace(/\/$/, "");
const results = [];
const check = (name, ok, detail = "") => results.push({ name, ok: Boolean(ok), detail });

const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 };
const DESKTOP = { viewport: { width: 1440, height: 900 } };

async function slotFlow(browser, label, ctxOpts, selector) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: "load" });
  const link = page.locator(selector).filter({ visible: true }).first();
  await link.waitFor({ timeout: 8000 });
  const href = await link.getAttribute("href");
  await link.click();
  await page.waitForURL(/\/free-training\?slot=/, { timeout: 8000 });
  await page.locator(".bk .chosen:not([hidden])").waitFor({ timeout: 8000 });
  const chosen = await page.locator(".bk .chosen").innerText();
  const group = await page.locator('.bk select[name="group"]').inputValue();
  const slot = await page.locator('.bk select[name="slot"]').inputValue();
  check(`?slot= from ${label}`, group && slot && href.includes(encodeURIComponent(slot)), `${decodeURIComponent(href)} -> "${chosen.replace(/\s+/g, " ")}", group ${group}`);
  await ctx.close();
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  await slotFlow(browser, "next-class fact (1440)", DESKTOP, '.facts a[href*="slot="]');
  await slotFlow(browser, "week (1440)", DESKTOP, ".week .cls");
  await slotFlow(browser, "next-class fact (390)", PHONE, '.facts a[href*="slot="]');
  await slotFlow(browser, "week (390)", PHONE, ".week .cls");

  // ?group= alone.
  const gctx = await browser.newContext(DESKTOP);
  const gpage = await gctx.newPage();
  await gpage.goto(`${base}/free-training?group=kids`, { waitUntil: "load" });
  await gpage.waitForFunction(() => document.querySelector('.bk select[name="group"]')?.value === "kids", null, { timeout: 8000 }).catch(() => {});
  check("?group=kids preselects the group", (await gpage.locator('.bk select[name="group"]').inputValue()) === "kids");
  await gctx.close();

  // Keyboard only.
  const ctx = await browser.newContext(DESKTOP);
  const page = await ctx.newPage();
  await page.goto(`${base}/free-training`, { waitUntil: "load" });
  await page.locator(".bk form").waitFor();
  await page.locator('.bk input[name="firstName"]').focus();
  const order = [];
  for (let i = 0; i < 8; i++) {
    order.push(await page.evaluate(() => {
      const el = document.activeElement;
      return el?.getAttribute("name") || el?.textContent?.trim().slice(0, 24) || el?.tagName;
    }));
    await page.keyboard.press("Tab");
  }
  const expected = ["firstName", "phone", "age", "group", "slot"];
  check("tab order: name, phone, age, group, class, then send", expected.every((n, i) => order[i] === n) && /Запиши/.test(order[5] ?? ""), order.join(" > "));

  await page.locator('.bk input[name="firstName"]').focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  const errors = await page.locator(".bk .err").count();
  const focused = await page.evaluate(() => document.activeElement?.getAttribute("name"));
  check("empty submit shows inline errors and focuses the first", errors === 3 && focused === "firstName", `${errors} errors, focus on ${focused}`);

  await page.keyboard.type("Тест");
  await page.keyboard.press("Tab");
  await page.keyboard.type("12");
  await page.keyboard.press("Tab");
  const phoneError = await page.locator('.bk .field:has(input[name="phone"]) .err').count();
  check("wrong phone is flagged when the field is left", phoneError === 1);
  await page.locator('.bk input[name="phone"]').fill("0888 123 456");
  await page.locator('.bk input[name="age"]').focus();
  await page.keyboard.type("8");
  await page.keyboard.press("Enter");
  const outcome = page.locator('.bk .falert, .bk [role="status"].done');
  await outcome.first().waitFor({ timeout: 10000 });
  const text = await outcome.first().innerText();
  const outcomeFocused = await page.evaluate(() => document.activeElement?.classList.contains("falert") || document.activeElement?.classList.contains("done"));
  check("filled submit shows an outcome with the phone, focused", /888 005561/.test(text) && outcomeFocused, text.replace(/\s+/g, " ").slice(0, 110));

  // Rate limit (per instance, 5 requests per 10 minutes).
  const statuses = await page.evaluate(async () => {
    const out = [];
    for (let i = 0; i < 6; i++) {
      const body = new FormData();
      body.set("firstName", "Тест");
      body.set("phone", "0888123456");
      body.set("age", "30");
      out.push((await fetch("/api/lead", { method: "POST", body })).status);
    }
    return out;
  });
  check("API answers 429 after repeated requests", statuses.includes(429), statuses.join(","));
  await ctx.close();

  // Phone bar.
  const pctx = await browser.newContext(PHONE);
  const ppage = await pctx.newPage();
  await ppage.goto(`${base}/`, { waitUntil: "load" });
  await ppage.waitForTimeout(1500);
  const bar = ppage.locator("#mbar");
  const hiddenAtTop = await bar.evaluate((el) => !el.classList.contains("show"));
  await ppage.evaluate(() => window.scrollTo(0, document.querySelector('[aria-labelledby="h-week"]').offsetTop));
  await ppage.waitForTimeout(800);
  const shownLater = await bar.evaluate((el) => el.classList.contains("show"));
  await ppage.evaluate(() => document.querySelector(".band").scrollIntoView());
  await ppage.waitForTimeout(800);
  const hiddenOverBand = await bar.evaluate((el) => !el.classList.contains("show"));
  check("phone bar hidden over the hero, shown after it, hidden over the final band", hiddenAtTop && shownLater && hiddenOverBand);
  await pctx.close();
} finally {
  await browser.close();
}

for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.name}${r.detail ? `  (${r.detail})` : ""}`);
process.exit(results.every((r) => r.ok) ? 0 : 1);
