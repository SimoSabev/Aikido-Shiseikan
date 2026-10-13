#!/usr/bin/env node
/**
 * URL parity check — every URL the Wix site served must still resolve.
 *
 *   node scripts/verify-urls.mjs [baseUrl]      (default http://localhost:3100)
 *
 * Reads docs/wix-audit/pages.json (crawl of the live Wix site) plus the legacy
 * redirect table, requests each path against `baseUrl`, follows up to 3
 * redirects, and fails if a URL that was live on Wix no longer ends in a 200.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

const BASE = (process.argv[2] ?? "http://localhost:3100").replace(/\/$/, "");
const ROOT = process.cwd();
const crawled = JSON.parse(readFileSync(join(ROOT, "docs/wix-audit/pages.json"), "utf8"));

const extraLegacy = [
  "/blog", "/members", "/programs-1", "/contact-3", "/lead-collection", "/home", "/events",
  "/event-details/test", "/profile/getov_t/profile", "/profile/getov_t/events", "/thank-you-page",
  "/search-results", "/about", "/contact", "/privacy-policy", "/en/blog", "/en/members",
  "/en/post/нова-група-за-начинаещи", "/bg", "/sitemap.xml", "/robots.txt",
];

const toPath = (u) => {
  const url = new URL(u, "https://www.aikidoshiseikan.com");
  return decodeURI(url.pathname) || "/";
};

async function resolve(path) {
  let url = `${BASE}${encodeURI(path)}`;
  const hops = [];
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { redirect: "manual" });
    hops.push(res.status);
    const loc = res.headers.get("location");
    if (res.status >= 300 && res.status < 400 && loc) {
      url = new URL(loc, url).toString();
      continue;
    }
    return { status: res.status, hops, final: decodeURI(new URL(url).pathname) };
  }
  return { status: 0, hops, final: url };
}

const rows = [];
const seen = new Set();
for (const p of crawled) {
  const path = toPath(p.decodedUrl ?? p.url);
  if (seen.has(path)) continue;
  seen.add(path);
  rows.push({ path, wix: p.status });
}
for (const path of extraLegacy) if (!seen.has(path)) rows.push({ path, wix: "legacy" });

let failures = 0;
for (const row of rows) {
  const r = await resolve(row.path);
  const wasLive = row.wix === 200 || row.wix === "legacy";
  const ok = r.status === 200 || (!wasLive && r.status === 404);
  if (!ok) failures++;
  const redirect = r.hops.length > 1 ? ` → ${r.final} (${r.hops.join("→")})` : "";
  console.log(`${ok ? "✓" : "✗"} [wix ${row.wix}] ${row.path}  ${r.status}${redirect}`);
}
console.log(`\n${rows.length - failures}/${rows.length} OK against ${BASE}`);
process.exitCode = failures ? 1 : 0;
