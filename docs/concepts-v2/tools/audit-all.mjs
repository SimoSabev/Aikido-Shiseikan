// Runs shot.mjs on every concept in sequence (one Chrome at a time), saves each JSON report to
// shots/_audit/NN.json and prints one summary line per concept plus a final verdict.
// Usage: node docs/concepts-v2/tools/audit-all.mjs [NN ...]
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";

const W = "docs/concepts-v2";
mkdirSync(`${W}/shots/_audit`, { recursive: true });
const only = process.argv.slice(2);
const files = readdirSync(`${W}/concepts`).filter((f) => f.endsWith(".html")).sort().filter((f) => !only.length || only.includes(f.slice(0, 2)));
let allOk = true;
for (const f of files) {
  const num = f.slice(0, 2);
  let report;
  try {
    const out = execFileSync("node", [`${W}/tools/shot.mjs`, `${W}/concepts/${f}`, `${W}/shots/${num}`], { encoding: "utf8", maxBuffer: 1 << 24 });
    report = JSON.parse(out);
  } catch (e) {
    report = { name: f, ok: false, problems: ["shot.mjs failed: " + String(e.message).slice(0, 200)] };
  }
  writeFileSync(`${W}/shots/_audit/${num}.json`, JSON.stringify(report, null, 1));
  if (!report.ok) allOk = false;
  console.log(`${num} ${report.ok ? "OK " : "FAIL"} ${String(report.sizeKB ?? "?").padStart(3)}KB ${report.problems.join(", ")}`);
}
console.log(allOk ? "ALL OK" : "SOME FAILED");
