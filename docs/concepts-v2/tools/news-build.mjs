// Builds the concept-25 news from the real posts (src/content/posts/*.md, migrated 1:1 from Wix):
//   concepts/25/news.json, concepts/25/news-data.js (window.NEWS, for file:// where fetch is blocked),
//   assets/news/*.webp (max 1600px wide), and the no-JS HTML inside novini.html, post.html and the
//   landing teaser, using the same templates as concepts/25/news.js.
// Covers are checked against dojo/photos.md: only USE / USE-GALLERY-ONLY photographs from
// public/media/photos may be a cover; Wix posters and flyers are documents and appear only inside
// their own post; anything else is rejected and the post gets a text-only card.
// Usage (from the repo root): node docs/concepts-v2/tools/news-build.mjs
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { basename, extname, join, resolve } from "node:path";

const require = createRequire(import.meta.url);
const ROOT = resolve(".");
const sharp = require(join(ROOT, "node_modules/sharp"));
const { marked } = require(join(ROOT, "node_modules/marked"));
const View = require(join(ROOT, "docs/concepts-v2/concepts/25/news.js"));

const POSTS = join(ROOT, "src/content/posts");
const PUB = join(ROOT, "public");
const C25 = join(ROOT, "docs/concepts-v2/concepts/25");
const LANDING = join(ROOT, "docs/concepts-v2/concepts/25-ploskosti-motion.html");
const OUT_IMG = join(ROOT, "docs/concepts-v2/assets/news");
const IMG_URL = "../../assets/news/";
const LIVE = "https://www.aikidoshiseikan.com/post/";
const MAX_W = 1600;

const CATEGORY_BG = { seminari: "Семинари", kursove: "Курсове", novini: "Новини" };
// Posters and flyers (documents), as in src/lib/post-images.ts: never a cover, only inside their post.
const DOCUMENTS = new Set([
  "638786_44155312f5c84662bf639fb2d58a7580.png",
  "638786_7362da51dba249ba9f19fab57b654115.jpg",
  "638786_efb34d8d70d64c7bb90a3c8c8b0894d2.jpg",
  "cfcc84_cfabe51573be4d138902a664c4c5bf2b.jpg",
  "cfcc84_e3ca9ea387e74dfd8cc1730d702b0d21.png",
  "cfcc84_ed2be138913546f1b5d4d6efb07748e1.png",
]);
// Wix covers that are not documents, checked by eye (contact sheet of public/media/wix).
const REJECTED = {
  "638786_724f32aefa2d4d61b81ecbffba186341f000.jpg": "кадър от видео, изцяло черен (няма съдържание)",
};

function photoVerdicts() {
  const md = readFileSync(join(ROOT, "dojo/photos.md"), "utf8");
  const map = {};
  for (const line of md.split("\n")) {
    const m = /^\|\s*([\w.-]+\.jpg)\s*\|.*\|\s*([^|]+?)\s*\|\s*$/.exec(line);
    if (m) map[m[1]] = m[2];
  }
  return map;
}
const VERDICTS = photoVerdicts();

function parse(file) {
  const raw = readFileSync(join(POSTS, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`front-matter: ${file}`);
  const f = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i === -1) continue;
    const v = line.slice(i + 1).trim();
    f[line.slice(0, i).trim()] = v.startsWith('"') || v.startsWith("[") ? JSON.parse(v) : Number(v);
  }
  return { ...f, body: m[2] };
}

const converted = new Map();
async function toWebp(src) {
  if (converted.has(src)) return converted.get(src);
  const file = join(PUB, src);
  if (!existsSync(file)) throw new Error(`missing image ${src}`);
  const name = basename(src, extname(src)) + ".webp";
  const info = await sharp(file).rotate().resize({ width: MAX_W, withoutEnlargement: true }).webp({ quality: 80 }).toFile(join(OUT_IMG, name));
  const out = { url: IMG_URL + name, width: info.width, height: info.height };
  converted.set(src, out);
  return out;
}

function coverDecision(cover) {
  if (!cover) return { ok: false, why: "няма корица в оригинала" };
  const name = basename(cover);
  if (cover.startsWith("/media/photos/")) {
    const v = VERDICTS[name] || "";
    if (/^USE/.test(v)) return { ok: true, why: `dojo/photos.md: ${v}` };
    return { ok: false, why: `dojo/photos.md: ${v || "няма в каталога"}` };
  }
  if (DOCUMENTS.has(name)) return { ok: false, why: "плакат/флаер (документ): само в собствената публикация" };
  return { ok: false, why: REJECTED[name] || "Wix изображение без проверка: не се ползва като корица" };
}

const attr = (a, n) => (a.match(new RegExp(`${n}="([^"]*)"`)) || [])[1] || "";
async function bodyHtml(markdown) {
  let html = marked.parse(markdown, { async: false });
  const srcs = [...html.matchAll(/<img\s+[^>]*src="([^"]+)"/g)].map((m) => m[1]);
  for (const s of srcs) await toWebp(decodeURI(s));
  const fig = (attrs, inGallery) => {
    const src = decodeURI(attr(attrs, "src"));
    const c = converted.get(src);
    const doc = DOCUMENTS.has(basename(src));
    return `<figure class="pf${doc ? " doc" : ""}"><img src="${c.url}" alt="${attr(attrs, "alt")}" width="${c.width}" height="${c.height}" loading="lazy" decoding="async"></figure>`;
  };
  // galleries: every image a figure, no paragraph
  html = html.replace(/<div class="post-gallery">([\s\S]*?)<\/div>/g, (all, inner) =>
    `<div class="pgal">${[...inner.matchAll(/<img\s+([^>]*?)\/?>/g)].map((m) => fig(m[1], true)).join("")}</div>`);
  // a paragraph of images becomes figures
  html = html.replace(/<p>((?:\s*<img\s+[^>]*?\/?>)+)\s*<\/p>/g, (all, imgs) =>
    [...imgs.matchAll(/<img\s+([^>]*?)\/?>/g)].map((m) => fig(m[1], false)).join("\n"));
  // links in the old posts open the mail client or another site
  html = html.replace(/<a href="(https?:[^"]+)">/g, '<a href="$1" target="_blank" rel="noopener">');
  return html.replace(/—/g, "–").trim();
}

function firstSentence(markdown) {
  const para = markdown.replace(/\r\n/g, "\n").split(/\n\s*\n/)
    .map((b) => b.trim()).find((b) => b && !/^!\[|^<|^#/.test(b)) || "";
  return View.firstSentence(para);
}

function replaceBetween(html, start, end, inner, file) {
  const a = html.indexOf(start), b = html.indexOf(end);
  if (a === -1 || b === -1) throw new Error(`markers ${start} missing in ${file}`);
  return html.slice(0, a + start.length) + "\n" + inner + "\n" + html.slice(b);
}

mkdirSync(OUT_IMG, { recursive: true });
const report = [];
const items = [];
for (const file of readdirSync(POSTS).filter((f) => f.endsWith(".md"))) {
  const p = parse(file);
  const dec = coverDecision(p.cover);
  let cover = null;
  if (dec.ok) cover = await toWebp(p.cover);
  const excerpt = (p.excerpt || "").trim();
  items.push({
    id: p.id,
    slug: p.slug,
    title: p.title.replace(/—/g, "–"),
    date: p.published.slice(0, 10),
    published: p.published,
    category: CATEGORY_BG[(p.categories || [])[0]] || "Новини",
    excerpt: excerpt || firstSentence(p.body),
    excerptFrom: excerpt ? "frontmatter" : "body",
    cover: cover ? cover.url : null,
    coverAlt: cover ? p.coverAlt || "" : null,
    coverW: cover ? cover.width : null,
    coverH: cover ? cover.height : null,
    minutesToRead: p.minutesToRead || 1,
    hasVideo: !!p.video,
    body: await bodyHtml(p.body),
    link: LIVE + p.slug,
  });
  report.push({ slug: p.slug, cover: p.cover || null, allowed: dec.ok, why: dec.why });
}
items.sort((a, b) => b.published.localeCompare(a.published));

writeFileSync(join(C25, "news.json"), JSON.stringify(items, null, 2) + "\n");
writeFileSync(join(C25, "news-data.js"), "/* generated by docs/concepts-v2/tools/news-build.mjs from src/content/posts; do not edit */\nwindow.NEWS = " + JSON.stringify(items, null, 1) + ";\n");

const nov = join(C25, "novini.html");
writeFileSync(nov, replaceBetween(readFileSync(nov, "utf8"), "<!-- news:static:start -->", "<!-- news:static:end -->", View.list(items), nov));
const pst = join(C25, "post.html");
writeFileSync(pst, replaceBetween(readFileSync(pst, "utf8"), "<!-- post:static:start -->", "<!-- post:static:end -->", View.post(items[0]), pst));
const land = readFileSync(LANDING, "utf8");
const tz = /(<p data-news-teaser>)[\s\S]*?(<\/p>)/;
if (!tz.test(land)) throw new Error("landing teaser marker missing");
writeFileSync(LANDING, land.replace(tz, (all, a, b) => a + View.esc(View.teaser(items[0])) + b));

console.log(JSON.stringify({ posts: items.length, images: converted.size, covers: report }, null, 1));
