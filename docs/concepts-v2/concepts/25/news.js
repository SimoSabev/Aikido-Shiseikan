/* Шисейкан · новини (concept 25): the news list, the reading view and the landing teaser.
   The real posts come from news-data.js (window.NEWS), generated from src/content/posts by
   docs/concepts-v2/tools/news-build.mjs, which also uses the templates below for the no-JS HTML.
   Drafts made on admin.html live in this browser's localStorage only. Every text is escaped
   before it reaches the page; only the generated bodies of the real posts are inserted as HTML. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else { root.ShNews = api; api.boot(); }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var KEY = "shiseikan-news-drafts-v1";
  var MONTHS = ["януари", "февруари", "март", "април", "май", "юни", "юли", "август", "септември", "октомври", "ноември", "декември"];
  var CATEGORIES = ["Новини", "Курсове", "Семинари"];
  var DRAFT = "Чернова (само в този браузър)";
  var ARROW = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 12h15M13.5 6l6 6-6 6"/></svg>';
  var BACK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19.5 12h-15M10.5 6l-6 6 6 6"/></svg>';

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isoDay(v) { return /^\d{4}-\d{2}-\d{2}/.test(v || "") ? String(v).slice(0, 10) : ""; }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || "");
    return m ? (+m[3]) + " " + MONTHS[+m[2] - 1] + " " + m[1] : "";
  }
  function minutes(n) { n = Math.max(1, +n || 1); return n + (n === 1 ? " минута" : " минути") + " четене"; }
  /* only our own converted images or a picture chosen on the admin page */
  function safeImg(src) {
    src = String(src || "");
    if (/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(src)) return src;
    if (/^(\.\.\/)*assets\/news\/[\w.\-]+\.webp$/.test(src)) return src;
    return "";
  }
  function safeUrl(u) { return /^(https?:\/\/|mailto:|tel:)/i.test(u) ? u : ""; }
  function postHref(p) { return "post.html?slug=" + encodeURIComponent(p.slug); }

  /* simple Markdown for drafts: paragraphs, **bold**, lists, [links](https://...), ## headings.
     The text is escaped first, so only these tags can ever come out. */
  function inline(s) {
    return esc(s)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (all, text, url) {
        var u = safeUrl(url.replace(/&amp;/g, "&"));
        return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + text + '<span class="sr"> (нов прозорец)</span></a>' : text;
      })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  }
  function md(text) {
    var out = [];
    String(text || "").replace(/\r\n?/g, "\n").split(/\n\s*\n/).forEach(function (block) {
      var lines = block.split("\n").filter(function (l) { return l.trim() !== ""; });
      if (!lines.length) return;
      var ul = /^\s*[-*•]\s+/, ol = /^\s*\d+[.)]\s+/;
      if (ul.test(lines[0]) || ol.test(lines[0])) {
        var tag = ul.test(lines[0]) ? "ul" : "ol", re = tag === "ul" ? ul : ol, items = [];
        lines.forEach(function (l) {
          if (re.test(l)) items.push(l.replace(re, ""));
          else if (items.length) items[items.length - 1] += " " + l.trim();
        });
        out.push("<" + tag + ">" + items.map(function (i) { return "<li>" + inline(i) + "</li>"; }).join("") + "</" + tag + ">");
        return;
      }
      var h = /^(#{2,3})\s+(.*)$/.exec(lines[0]);
      if (h && lines.length === 1) { out.push("<h" + h[1].length + ">" + inline(h[2]) + "</h" + h[1].length + ">"); return; }
      out.push("<p>" + lines.map(function (l) { return inline(l.trim()); }).join("<br>") + "</p>");
    });
    return out.join("\n");
  }
  function plain(text) {
    return String(text || "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "")
      .replace(/^\s*(#{1,3}|[-*•]|\d+[.)])\s+/gm, "").replace(/\s+/g, " ").trim();
  }
  function firstSentence(text) {
    var first = String(text || "").replace(/\r\n?/g, "\n").split(/\n\s*\n/).map(plain).filter(Boolean)[0] || "";
    var m = /^(.+?[.!?…])(?=\s+[„"«A-ZА-ЯЁ0-9])/.exec(first);
    return m ? m[1] : first;
  }

  /* drafts: localStorage, never sent anywhere */
  function loadDrafts() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(v) ? v.filter(function (d) { return d && typeof d.id === "string" && typeof d.title === "string"; }) : [];
    } catch (e) { return []; }
  }
  function saveDrafts(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return { ok: true }; }
    catch (e) { return { ok: false, quota: /quota/i.test(String(e && (e.name + e.message))) }; }
  }
  function words(text) { return plain(text).split(" ").filter(Boolean).length; }
  /* a draft as a news item, the same shape as the real posts */
  function fromDraft(d) {
    var cover = safeImg(d.cover);
    return {
      id: d.id, slug: d.id, title: d.title, date: isoDay(d.date), published: isoDay(d.date),
      category: CATEGORIES.indexOf(d.category) > -1 ? d.category : CATEGORIES[0],
      excerpt: (d.excerpt || "").trim() || firstSentence(d.text),
      excerptFrom: (d.excerpt || "").trim() ? "admin" : "body",
      cover: cover || null, coverAlt: cover ? (d.coverAlt || "").trim() || d.title : null,
      minutesToRead: Math.max(1, Math.ceil(words(d.text) / 200)),
      body: md(d.text), bodyMarkdown: d.text || "", link: null, draft: true, updated: d.updated || ""
    };
  }
  function all(news) {
    var drafts = loadDrafts().map(fromDraft);
    return drafts.concat(news || []).map(function (p, i) { return { p: p, i: i }; })
      .sort(function (a, b) { return (b.p.date || "").localeCompare(a.p.date || "") || a.i - b.i; })
      .map(function (x) { return x.p; });
  }
  function find(news, slug) {
    var list = all(news);
    for (var i = 0; i < list.length; i++) if (list[i].slug === slug) return list[i];
    return null;
  }

  /* templates: the same markup for the no-JS HTML (generator) and in the browser */
  function img(p, cls, alt, eager) {
    var src = safeImg(p.cover);
    if (!src) return "";
    var dims = p.coverW && p.coverH ? ' width="' + (+p.coverW) + '" height="' + (+p.coverH) + '"' : "";
    return '<figure class="' + cls + '"><img src="' + esc(src) + '"' + dims + (eager ? "" : ' loading="lazy"') + ' decoding="async" alt="' + esc(alt) + '"></figure>';
  }
  function cat(p) { return '<span class="ncat">' + esc(p.category) + "</span>" + (p.draft ? '<span class="ndraft">' + esc(DRAFT) + "</span>" : ""); }
  function featured(p) {
    var d = /^(\d{4})-(\d{2})-(\d{2})/.exec(p.date) || ["", "", "01", "1"];
    var ph = img(p, "nf-ph", p.coverAlt || "", true);
    return '<section class="sec bl nf' + (ph ? " has-ph" : "") + '" aria-labelledby="h-feat"><div class="nf-in">' + ph +
      '<p class="nf-date"><time datetime="' + esc(p.date) + '"><span class="nf-d">' + (+d[3]) + '</span> <span class="nf-my">' + esc(MONTHS[+d[2] - 1] + " " + d[1]) + "</span></time></p>" +
      '<div class="nf-tx"><p class="nmeta"><span class="nlab">Последна публикация</span>' + cat(p) + "</p>" +
      '<h2 id="h-feat"><a href="' + esc(postHref(p)) + '">' + esc(p.title) + "</a></h2>" +
      (p.excerpt ? '<p class="nex">' + esc(p.excerpt) + "</p>" : "") +
      '<span class="ln" aria-hidden="true">Прочетете публикацията' + ARROW + "</span></div></div></section>";
  }
  function row(p) {
    var ph = img(p, "nr-ph", "", false);
    return '<li class="nrow' + (ph ? " has-ph" : "") + '"><p class="nr-date"><time datetime="' + esc(p.date) + '">' + esc(fmtDate(p.date)) + "</time>" + cat(p) + "</p>" +
      '<div class="nr-tx"><h3><a href="' + esc(postHref(p)) + '">' + esc(p.title) + "</a></h3>" +
      (p.excerpt ? '<p class="nex">' + esc(p.excerpt) + "</p>" : "") + "</div>" + (ph || '<span class="nr-ar">' + ARROW + "</span>") + "</li>";
  }
  function list(posts) {
    if (!posts.length) return '<section class="sec bl nl"><p>Все още няма публикации.</p></section>';
    return featured(posts[0]) + '<section class="sec bl nl" aria-labelledby="h-more"><h2 class="nl-h" id="h-more">Още публикации</h2>' +
      '<ul class="nrows rvl">' + posts.slice(1).map(row).join("") + "</ul></section>";
  }
  function post(p) {
    var meta = '<time datetime="' + esc(p.date) + '">' + esc(fmtDate(p.date)) + "</time><span>" + esc(minutes(p.minutesToRead)) + "</span><span>" + esc(p.category) + "</span>";
    var cover = img(p, "pcover", p.coverAlt || "", true);
    var old = p.link ? '<a class="btn btn-soft" href="' + esc(p.link) + '" target="_blank" rel="noopener">Виж в стария сайт<span class="sr"> (нов прозорец)</span></a>' : "";
    var video = p.hasVideo ? '<p class="pnote">Публикацията в стария сайт има и видео.</p>' : "";
    return '<section class="phead bl on-blue pp" aria-labelledby="h1"><p class="pp-back"><a class="ln" href="novini.html">' + BACK + "Всички новини</a></p>" +
      '<h1 id="h1">' + esc(p.title) + "</h1>" +
      '<p class="pp-meta">' + meta + (p.draft ? '<span class="ndraft">' + esc(DRAFT) + "</span>" : "") + "</p>" +
      '<div class="edge dn" aria-hidden="true"><i></i><i></i></div></section>' +
      '<article class="sec bl post" aria-labelledby="h1">' + cover + '<div class="prose">' + p.body + "</div>" +
      '<div class="pend">' + video + '<div class="pend-a">' + old + '<a class="ln" href="novini.html">Обратно към новините' + ARROW + "</a></div></div></article>";
  }
  function missing() {
    return '<section class="phead bl on-blue pp" aria-labelledby="h1"><p class="pp-back"><a class="ln" href="novini.html">' + BACK + "Всички новини</a></p>" +
      '<h1 id="h1">Публикацията не е намерена</h1><div class="edge dn" aria-hidden="true"><i></i><i></i></div></section>' +
      '<section class="sec bl post"><div class="prose"><p>Може да е изтрита чернова или грешна връзка. Всички публикации са в <a href="novini.html">новините</a>.</p></div></section>';
  }
  function teaser(p) {
    var t = p.title.replace(/\s+$/, "");
    return fmtDate(p.date) + ": " + t + (/[.!?…]$/.test(t) ? "" : ".") + (p.draft ? " (чернова)" : "");
  }

  /* the pages */
  function boot() {
    var news = (typeof window !== "undefined" && window.NEWS) || [];
    var d = document, drafts = loadDrafts().length;
    var rootEl = d.getElementById("news-root");
    if (rootEl && drafts) rootEl.innerHTML = list(all(news));
    var postEl = d.getElementById("post-root");
    if (postEl) {
      var slug = null;
      try { slug = new URLSearchParams(location.search).get("slug"); } catch (e) { slug = null; }
      if (slug) {
        var p = find(news, slug);
        postEl.innerHTML = p ? post(p) : missing();
        d.title = (p ? p.title : "Публикацията не е намерена") + " · Шисейкан Айкидо Доджо, Варна";
      }
    }
    var tz = d.querySelector("[data-news-teaser]");
    if (tz) { var l = all(news); if (l.length) tz.textContent = teaser(l[0]); }
  }

  return {
    KEY: KEY, CATEGORIES: CATEGORIES, DRAFT: DRAFT, esc: esc, fmtDate: fmtDate, minutes: minutes, md: md,
    firstSentence: firstSentence, safeImg: safeImg, loadDrafts: loadDrafts, saveDrafts: saveDrafts,
    fromDraft: fromDraft, all: all, find: find, featured: featured, row: row, list: list, post: post,
    teaser: teaser, boot: boot
  };
});
