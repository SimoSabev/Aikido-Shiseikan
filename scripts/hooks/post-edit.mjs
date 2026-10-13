#!/usr/bin/env node
/**
 * PostToolUse hook (Write|Edit|MultiEdit). Offline, no network, well under 1s.
 * When an SEO-sensitive file was edited, remind Claude to run the seo guard.
 * Exit 2 = non-blocking; stderr is fed back to Claude. Exit 0 = silent.
 */
const SENSITIVE = [
  /src[\/]content[\/]pages\.ts$/,
  /src[\/]content[\/]redirects\.ts$/,
  /src[\/]app[\/].*sitemap[^\/]*$/,
  /src[\/]app[\/].*robots[^\/]*$/,
];

let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => (raw += chunk));
process.stdin.on("end", () => {
  let file = "";
  try {
    file = JSON.parse(raw)?.tool_input?.file_path ?? "";
  } catch {
    process.exit(0);
  }
  if (!SENSITIVE.some((re) => re.test(file))) process.exit(0);
  process.stderr.write(
    `SEO-sensitive file edited (${file}). Before finishing: follow the shiseikan-seo-guard skill, ` +
      "confirm Wix meta strings and URLs are unchanged, then run `node scripts/verify-urls.mjs <base>` and expect 97/97 OK.\n",
  );
  process.exit(2);
});
