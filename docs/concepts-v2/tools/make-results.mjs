// Builds docs/concepts-v2/results.json (gallery order, names, taglines, fonts, colours, scores)
// from the build/review workflow journal. The judge's final ORDER (best first) is set below.
// Usage: node docs/concepts-v2/tools/make-results.mjs <journal.jsonl>
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const W = "docs/concepts-v2";
const journal = process.argv[2];
if (!journal) {
  console.error("usage: node docs/concepts-v2/tools/make-results.mjs <journal.jsonl>");
  process.exit(1);
}
const specs = JSON.parse(readFileSync(`${W}/specs.json`, "utf8"));
const lines = readFileSync(journal, "utf8").trim().split("\n").map((l) => JSON.parse(l));
const started = new Map(lines.filter((l) => l.type === "started").map((l) => [l.key, l.label]));
const byLabel = {};
for (const l of lines) if (l.type === "result") byLabel[started.get(l.key)] = l.result;

// Final gallery order, best first (Fable, after the phase-5 review). Edit when the review is done.
const ORDER = (existsSync(`${W}/order.json`) ? JSON.parse(readFileSync(`${W}/order.json`, "utf8")) : specs.map((s) => s.num));

const chosen = ORDER.map((num) => {
  const s = specs.find((x) => x.num === num);
  const build = byLabel[`build:${num}-${s.slug}`] ?? {};
  const r1 = byLabel[`review:${num}-${s.slug}`];
  const r2 = byLabel[`review2:${num}-${s.slug}`];
  const review = r2 ?? r1 ?? null;
  return {
    num,
    slug: s.slug,
    file: resolve(`${W}/concepts/${num}-${s.slug}.html`),
    name_bg: build.name_bg || s.name_bg,
    tagline_bg: (build.tagline_bg || s.tagline_bg || s.one_line).replace(/—/g, ","),
    fonts: (build.fonts || s.fonts || "").replace(/—/g, ","),
    colors: (build.colors || s.colors || "").replace(/—/g, ","),
    theme: s.theme,
    scores: review?.scores ?? null,
    verdict: review?.verdict ?? null,
    remaining: review?.remaining ?? [],
    rounds: r2 ? 2 : r1 ? 1 : 0,
  };
});
writeFileSync(`${W}/results.json`, JSON.stringify({ chosen }, null, 1));
for (const c of chosen) {
  const s = c.scores ? Object.values(c.scores) : [];
  const avg = s.length ? (s.reduce((a, b) => a + b, 0) / s.length).toFixed(1) : "-";
  console.log(`${c.num} ${c.name_bg.padEnd(16)} avg ${avg} min ${s.length ? Math.min(...s) : "-"} ${c.verdict ?? ""} rounds=${c.rounds} | ${c.fonts}`);
}
