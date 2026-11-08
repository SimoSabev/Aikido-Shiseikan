#!/usr/bin/env node
/**
 * Booking flow checks against a running build (playwright-core + installed Chrome).
 *
 *   node scripts/flows.mjs [--base http://localhost:3105]
 *
 * Start the server with VERCEL=1 (e.g. `VERCEL=1 npx next start -p 3105`). The API trusts x-real-ip
 * only on Vercel (src/lib/lead-guard.ts clientKey); without it every local request shares one key,
 * so the rate limit answers after five posts and the later checks see ?error=rate instead.
 *
 * 1. ?slot= from the hero's next-class fact and from the week, at 1440 and 390: the form shows the
 *    chosen class (.chosen) in place of the group select and preselects the class and its group.
 *    ?group= alone preselects the group. Choosing and removing a class swaps the group select and the row.
 * 2. Keyboard only on /free-training: tab order, Enter moves on from name and phone, empty submit
 *    shows errors and focuses the first, a filled submit shows the server outcome (502 without
 *    delivery = the generic error with the phone).
 * 3. No JS: the form posts to /api/lead natively, the browser blocks an empty post, the API's 303
 *    lands on ?sent=1#sent / ?error=<kind>#error-<kind>, where :target shows the static thank-you
 *    (form hidden) or the alert (mocked 303s), the server checks the fields and the honeypot, and a
 *    post made before the script ran shows the thank-you once it runs; ?error= shows one alert.
 * 4. The API rate limit answers 429.
 * 5. Phones: the call bar (#mbar) stays hidden over the first blue plane and appears after it.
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
  const groupHidden = !(await page.locator('.bk select[name="group"]').isVisible());
  check(`?slot= from ${label}`, group && slot && groupHidden && href.includes(encodeURIComponent(slot)), `${decodeURIComponent(href)} -> "${chosen.replace(/\s+/g, " ")}", group ${group}${groupHidden ? " (hidden)" : " (VISIBLE)"}`);
  await ctx.close();
}

/** A fresh client address per run (read with VERCEL=1), so the per-IP limit of an earlier run does not answer first. */
const runIp = `10.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;

async function fillForm(page) {
  await page.locator('.bk input[name="firstName"]').fill("Тест");
  await page.locator('.bk input[name="phone"]').fill("0888 123 456");
  await page.locator('.bk input[name="age"]').fill("8");
}

/** Sends with the keyboard (the page scrolls smoothly, which a pointer click races). */
async function sendByKey(page) {
  await page.locator(".bk form > .btn").focus();
  await page.keyboard.press("Enter");
}

/** Where a classic (navigation) post to /api/lead is redirected, without following it. */
async function serverAnswer(ctx, fields) {
  const res = await ctx.request.post(`${base}/api/lead`, {
    form: { firstName: "Тест", phone: "0888 123 456", age: "30", locale: "bg", ...fields },
    headers: { "sec-fetch-mode": "navigate", "x-real-ip": `${runIp}-server` },
    maxRedirects: 0,
  });
  return `${res.status()} ${res.headers().location ?? ""}`;
}

/** With no script: the block :target names, the static outcome blocks shown, and whether the form shows. */
const noJsState = (page) =>
  page.evaluate(() => {
    const target = document.querySelector(":target");
    const shown = [...document.querySelectorAll(".bk .nj")].filter((el) => el.getClientRects().length > 0);
    const r = target?.getBoundingClientRect();
    return {
      target: target?.id ?? null,
      shown: shown.map((el) => el.id),
      role: shown[0]?.getAttribute("role") ?? null,
      text: (shown[0]?.innerText ?? "").replace(/\s+/g, " ").trim(),
      formShown: (document.querySelector(".bk form")?.getClientRects().length ?? 0) > 0,
      inView: Boolean(r && r.top < innerHeight && r.bottom > 0),
    };
  });

/** The form without the script, the server's checks, and a post made before the script ran. */
async function noJsFlows(browser) {
  const ctx = await browser.newContext({ ...DESKTOP, javaScriptEnabled: false, extraHTTPHeaders: { "x-real-ip": runIp } });
  const page = await ctx.newPage();
  await page.goto(`${base}/free-training`, { waitUntil: "load" });
  const posts = [];
  page.on("request", (r) => r.url().endsWith("/api/lead") && posts.push(r));
  await sendByKey(page);
  await page.waitForTimeout(500);
  const both = (await page.locator('.bk select[name="group"]').isVisible()) && (await page.locator('.bk select[name="slot"]').isVisible());
  check("no JS: the browser blocks an empty post, both selects show", posts.length === 0 && both, `posts ${posts.length}, both selects visible ${both}`);

  await fillForm(page);
  await page.locator('.bk select[name="slot"]').selectOption({ index: 1 });
  const landing = /\/free-training\?(sent=1#sent|error=(generic|rate|invalid)#error-(generic|rate|invalid))$/;
  let landed = false;
  try {
    await Promise.all([page.waitForURL(landing, { timeout: 10000 }), sendByKey(page)]);
    landed = true;
  } catch {
    /* reported below, with the address it stopped on */
  }
  check("no JS: a real post is redirected back to the form (generic error locally: no delivery)", landed && landing.test(page.url()), decodeURIComponent(page.url().replace(base, "")));

  let body = "";
  await page.route("**/api/lead", (route) => {
    body = route.request().postData() ?? "";
    return route.fulfill({ status: 303, headers: { location: "/en/free-training?sent=1#sent" } });
  });
  await page.goto(`${base}/en/free-training`, { waitUntil: "load" });
  await fillForm(page);
  await page.locator('.bk select[name="group"]').selectOption("kids");
  await Promise.all([page.waitForURL(/\?sent=1#sent$/, { timeout: 10000 }), sendByKey(page)]);
  const posted = new URLSearchParams(body);
  const sentFields = ["firstName", "phone", "age", "locale", "group", "slot", "hp_extra_field"].map((k) => `${k}=${posted.get(k)}`).join(" ");
  check("no JS: the post carries the fields, the locale and the group (mocked 303 to ?sent=1#sent)", posted.get("locale") === "en" && posted.get("group") === "kids" && posted.get("age") === "8", sentFields);
  const enDone = await noJsState(page);
  check("no JS: #sent shows the EN thank-you in place of the form", enDone.target === "sent" && enDone.shown.join() === "sent" && /^Thank you! We will call you\./.test(enDone.text) && !enDone.formShown, JSON.stringify(enDone));

  await page.unroute("**/api/lead");
  await page.route("**/api/lead", (route) => route.fulfill({ status: 303, headers: { location: "/free-training?sent=1#sent" } }));
  await page.goto(`${base}/free-training`, { waitUntil: "load" });
  await fillForm(page);
  await Promise.all([page.waitForURL(/\?sent=1#sent$/, { timeout: 10000 }), sendByKey(page)]);
  const bgDone = await noJsState(page);
  check("no JS: a 303 to ?sent=1#sent shows the thank-you with the phone, in view, form hidden", bgDone.target === "sent" && bgDone.shown.join() === "sent" && bgDone.role === "status" && /^Благодарим! Ще ви се обадим\./.test(bgDone.text) && /888 005561/.test(bgDone.text) && !bgDone.formShown && bgDone.inView, JSON.stringify(bgDone));

  await page.unroute("**/api/lead");
  await page.route("**/api/lead", (route) => route.fulfill({ status: 303, headers: { location: "/free-training?error=invalid#error-invalid" } }));
  await page.goto(`${base}/free-training`, { waitUntil: "load" });
  await fillForm(page);
  await Promise.all([page.waitForURL(/\?error=invalid#error-invalid$/, { timeout: 10000 }), sendByKey(page)]);
  const bad = await noJsState(page);
  // The address focuses the alert, which is its one announcement: no role="alert" on top.
  check("no JS: a 303 to ?error=invalid#error-invalid shows that alert with the phone, in view, over the form", bad.target === "error-invalid" && bad.shown.join() === "error-invalid" && bad.role === null && /Проверете името/.test(bad.text) && /888 005561/.test(bad.text) && bad.formShown && bad.inView, JSON.stringify(bad));
  await ctx.close();

  const sctx = await browser.newContext(DESKTOP);
  const answers = {
    honeypot: await serverAnswer(sctx, { hp_extra_field: "bot" }),
    "bad phone": await serverAnswer(sctx, { phone: "12" }),
    "no age": await serverAnswer(sctx, { age: "" }),
    "age 2": await serverAnswer(sctx, { age: "2" }),
    "en, bad phone": await serverAnswer(sctx, { locale: "en", phone: "x" }),
  };
  const ok =
    /^303 .*\/free-training\?sent=1#sent$/.test(answers.honeypot) &&
    ["bad phone", "no age", "age 2"].every((k) => /^303 .*\/free-training\?error=invalid#error-invalid$/.test(answers[k])) &&
    /^303 .*\/en\/free-training\?error=invalid#error-invalid$/.test(answers["en, bad phone"]);
  check("no JS: the server checks the fields and swallows the honeypot", ok, Object.entries(answers).map(([k, v]) => `${k}: ${v.replace(/https?:\/\/[^/]+/, "")}`).join("; "));
  await sctx.close();

  // A post sent before the script ran (its chunks blocked): once the landing page runs it, the thank-you shows.
  const jctx = await browser.newContext(PHONE);
  const jpage = await jctx.newPage();
  let blockScripts = true;
  await jpage.route("**/_next/static/chunks/**", (route) => (blockScripts ? route.abort() : route.continue()));
  await jpage.route("**/api/lead", (route) => {
    blockScripts = false;
    return route.fulfill({ status: 303, headers: { location: "/free-training?sent=1#sent" } });
  });
  await jpage.goto(`${base}/free-training`, { waitUntil: "load" });
  await fillForm(jpage);
  await sendByKey(jpage);
  await jpage.locator('.bk .done[role="status"]:not(.nj)').waitFor({ timeout: 10000 });
  const doneText = (await jpage.locator(".bk .done:not(.nj) h2").innerText()).trim();
  const staticLeft = await jpage.locator(".bk .nj").count();
  await jpage.waitForFunction(() => !location.search.includes("sent"), null, { timeout: 3000 }).catch(() => {});
  const where = await jpage.evaluate(() => location.pathname + location.search + location.hash);
  const doneFocused = await jpage.evaluate(() => document.activeElement?.classList.contains("done"));
  check("post before the script ran: ?sent=1#sent shows one thank-you without a phone, focused, then leaves the address", doneText === "Благодарим! Ще ви се обадим." && !where.includes("sent") && doneFocused && staticLeft === 0, `"${doneText}", address ${where}, static blocks left ${staticLeft}`);

  await jpage.goto(`${base}/free-training?error=rate#error-rate`, { waitUntil: "load" });
  // The alert is announced by taking the focus, so it carries no role="alert" (read once, not twice).
  const alert = jpage.locator(".bk .falert:not(.nj)");
  await alert.waitFor({ timeout: 8000 });
  const alertText = (await alert.innerText()).replace(/\s+/g, " ");
  await jpage.waitForFunction(() => !location.search.includes("error"), null, { timeout: 3000 }).catch(() => {});
  const errCleaned = !(await jpage.evaluate(() => location.search + location.hash)).includes("error");
  const alertsInDom = await jpage.locator(".bk .falert").count();
  await jpage.locator('.bk select[name="slot"]').selectOption({ index: 3 });
  await jpage.locator('.bk input[name="firstName"]').fill("Т");
  await jpage.locator('.bk input[name="phone"]').focus();
  const keptChoice = await jpage.locator(".bk .chosen").isVisible();
  check("?error=rate#error-rate shows one rate alert with the phone, leaves the address, keeps later choices", /няколко заявки/.test(alertText) && /888 005561/.test(alertText) && errCleaned && keptChoice && alertsInDom === 1, `${alertText.slice(0, 90)}, alerts in the DOM ${alertsInDom}`);
  await jctx.close();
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

  // A chosen class takes the group select's place; Премахнете brings it back and focuses the class list.
  await gpage.locator('.bk select[name="slot"]').selectOption({ index: 2 });
  const swapped = !(await gpage.locator('.bk select[name="group"]').isVisible()) && (await gpage.locator(".bk .chosen").isVisible());
  const kind = await gpage.locator('.bk select[name="group"]').inputValue();
  await gpage.locator(".bk .chosen button").click();
  const back = (await gpage.locator('.bk select[name="group"]').isVisible()) && !(await gpage.locator(".bk .chosen").isVisible());
  const refocused = await gpage.evaluate(() => document.activeElement?.getAttribute("name"));
  const removeLabel = await gpage.locator(".bk .chosen button").textContent();
  check("choosing a class hides the group select, Премахнете restores it", swapped && back && refocused === "slot" && removeLabel === "Премахнете", `group carried "${kind}", focus ${refocused}, button "${removeLabel}"`);
  await gctx.close();

  // Keyboard only (its own client address: the real post and the rate-limit burst below count against it).
  const ctx = await browser.newContext({ ...DESKTOP, extraHTTPHeaders: { "x-real-ip": `${runIp}-kb` } });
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
  const expected = ["firstName", "phone", "age", "slot", "group"];
  check("tab order: name, phone, age, class, group, then send", expected.every((n, i) => order[i] === n) && /Запиши/.test(order[5] ?? ""), order.join(" > "));

  await page.locator('.bk input[name="firstName"]').focus();
  await page.keyboard.press("Enter");
  const afterName = await page.evaluate(() => document.activeElement?.getAttribute("name"));
  await page.keyboard.press("Enter");
  const afterPhone = await page.evaluate(() => document.activeElement?.getAttribute("name"));
  const noErrorsYet = (await page.locator(".bk .err").count()) === 0;
  check('Enter on name and phone ("next") moves on without sending', afterName === "phone" && afterPhone === "age" && noErrorsYet, `${afterName} > ${afterPhone}`);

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

  await noJsFlows(browser);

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
