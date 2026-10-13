#!/usr/bin/env node
/**
 * One-off migration: Wix blog → src/content/posts/<slug>.md
 *
 * Inputs
 *   docs/wix-audit/api/blog.json          — authoritative metadata (Wix Blog API)
 *   docs/wix-audit/content/post__*.md     — rendered body captured by the crawler
 * Output
 *   src/content/posts/<wix-slug>.md       — front-matter + clean Markdown body
 *
 * Wix UI chrome (date line, reading time, view/like/comment counters, comment box)
 * is stripped; the article content itself is kept verbatim.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const blog = JSON.parse(readFileSync(join(ROOT, "docs/wix-audit/api/blog.json"), "utf8"));
const contentDir = join(ROOT, "docs/wix-audit/content");
const outDir = join(ROOT, "src/content/posts");
mkdirSync(outDir, { recursive: true });

const files = readdirSync(contentDir).filter((f) => f.startsWith("post__") && f.endsWith(".md"));

function parseCaptured(file) {
  const raw = readFileSync(join(contentDir, file), "utf8").replace(/\r\n/g, "\n");
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`No front-matter in ${file}`);
  const url = match[1].match(/^url:\s*(.+)$/m)?.[1].trim();
  const meta = match[1].match(/^metaDescription:\s*"(.*)"$/m)?.[1] ?? "";
  return { url, meta, body: match[2] };
}

const CHROME = [
  /^#\s.+$/m, // title (rendered from front-matter)
  /^\d{1,2}\.\d{1,2}(\.\d{4}\s*г\.)?\s*$/gm, // date line, e.g. "14.07" / "17.11.2024 г."
  /^време за четене:.*$/gm,
  /^Актуализирано:.*$/gm,
];

function cleanBody(body) {
  let out = body;
  for (const re of CHROME) out = out.replace(re, "");
  // Drop everything from the trailing counters ("7\n\n7 преглеждания…") onward.
  const counters = out.search(/^\d+\s*\n+\s*\d+\s+преглеждани[яе]/m);
  if (counters !== -1) out = out.slice(0, counters);
  out = out.replace(/^## Коментари[\s\S]*$/m, "");
  // Wix renders galleries as image lists; turn them into a gallery block marker.
  out = out.replace(/((?:^- !\[[^\]]*\]\([^)]+\)\s*\n?){2,})/gm, (block) => {
    const imgs = block.trim().split("\n").map((l) => l.replace(/^- /, "").trim());
    return `\n<div class="post-gallery">\n\n${imgs.join("\n")}\n\n</div>\n\n`;
  });
  return out.replace(/\n{3,}/g, "\n\n").trim() + "\n";
}

const yaml = (v) => JSON.stringify(v ?? "");

/** Wix "EMBED" covers (videos) — re-encoded locally from the media archive. */
/** Covers replaced because the Wix original was an AI-generated stock image, not the dojo. */
const coverOverrides = {
  "ролята-на-партньорствата-в-айкидо": "/media/photos/adults-practice-2.jpg",
};

const videoCovers = {
  "курс-за-начинаещи": {
    video: "/media/video/kurs-za-nachinaeshti-2024.mp4", // from 638786_724f32aefa2d4d61b81ecbffba186341 (Wix video)
    poster: "/media/wix/638786_724f32aefa2d4d61b81ecbffba186341f000.jpg",
  },
};

let written = 0;
for (const post of blog.posts) {
  const file = files.find((f) => {
    const { url } = parseCaptured(f);
    return url && decodeURI(url).endsWith(`/post/${post.slug}`);
  });
  if (!file) {
    console.error(`MISSING capture for ${post.slug}`);
    process.exitCode = 1;
    continue;
  }
  const { meta, body } = parseCaptured(file);
  const embed = videoCovers[post.slug];
  const cover = embed
    ? embed.poster
    : coverOverrides[post.slug]
      ? coverOverrides[post.slug]
    : post.coverImage && !post.coverImage.startsWith("EMBED")
      ? `/media/wix/${post.coverImage.replace("~mv2", "")}`
      : "";
  const front = [
    "---",
    `id: ${yaml(post.id)}`,
    `title: ${yaml(post.title.trim())}`,
    `slug: ${yaml(post.slug)}`,
    `lang: ${yaml(post.lang)}`,
    `published: ${yaml(post.published)}`,
    `updated: ${yaml(post.updated)}`,
    `excerpt: ${yaml(post.excerpt ?? "")}`,
    `metaDescription: ${yaml(meta)}`,
    `cover: ${yaml(cover)}`,
    `video: ${yaml(embed?.video ?? "")}`,
    `categories: ${JSON.stringify(post.categoryIds.map((id) => blog.categories.find((c) => c.id === id)?.slug).filter(Boolean))}`,
    `minutesToRead: ${post.minutesToRead}`,
    "---",
    "",
  ].join("\n");
  writeFileSync(join(outDir, `${post.slug}.md`), front + cleanBody(body), "utf8");
  written++;
}
console.log(`Wrote ${written}/${blog.posts.length} posts to src/content/posts`);
