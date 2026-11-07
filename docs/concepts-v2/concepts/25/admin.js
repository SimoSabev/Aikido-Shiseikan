/* Шисейкан · admin (concept 25): add, edit and delete draft posts in this browser, with a live
   preview of the list card and of the post, and export everything as news.json.
   Nothing is sent anywhere; drafts live in localStorage (key in ShNews.KEY). */
(function () {
  "use strict";
  var N = window.ShNews, d = document;
  if (!N) return;
  function $(id) { return d.getElementById(id); }
  var f = $("news-form");
  if (!f) return;
  var F = { title: $("a-title"), date: $("a-date"), cat: $("a-cat"), ex: $("a-ex"), text: $("a-text"), pic: $("a-pic"), alt: $("a-alt") };
  var picBox = $("pic"), picImg = $("pic-img"), altField = $("alt-f"), msg = $("msg");
  var editing = null, cover = "";
  var MAX_W = 1600, MAX_FILE = 15 * 1024 * 1024;

  function today() {
    var t = new Date();
    return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2);
  }
  function say(text, bad, link) {
    msg.textContent = "";
    msg.classList.toggle("bad", !!bad);
    if (!text) return;
    msg.appendChild(d.createTextNode(text));
    if (link) {
      var a = d.createElement("a");
      a.href = link.href; a.textContent = link.text;
      msg.appendChild(d.createTextNode(" ")); msg.appendChild(a);
    }
  }
  function draftFromForm() {
    return {
      id: editing || "local-" + Date.now().toString(36),
      title: F.title.value.trim(), date: F.date.value, category: F.cat.value,
      excerpt: F.ex.value.trim(), text: F.text.value.replace(/\s+$/, ""),
      cover: cover, coverAlt: cover ? F.alt.value.trim() : "", updated: new Date().toISOString()
    };
  }

  /* the live preview: the same templates as novini.html and post.html, escaped */
  function preview() {
    var dr = draftFromForm();
    if (!dr.title) dr.title = "Заглавие на публикацията";
    if (!dr.date) dr.date = today();
    var p = N.fromDraft(dr);
    var card = $("prev-card");
    card.innerHTML = '<ul class="nrows">' + N.row(p) + "</ul>";
    Array.prototype.forEach.call(card.querySelectorAll("a"), function (a) { a.removeAttribute("href"); });
    var src = N.safeImg(p.cover);
    $("prev-post").innerHTML = '<div class="ph-h"><h4>' + N.esc(p.title) + "</h4><p>" +
      N.esc(N.fmtDate(p.date) + " · " + N.minutes(p.minutesToRead) + " · " + p.category) + " · " + N.esc(N.DRAFT) + "</p></div>" +
      (src ? '<figure class="pcover"><img src="' + N.esc(src) + '" alt="' + N.esc(p.coverAlt) + '"></figure>' : "") +
      '<div class="prose">' + (p.body || "<p>Текстът ще се появи тук.</p>") + "</div>";
  }

  /* checks */
  function setBad(input, errId, bad) {
    var fl = input.closest(".field");
    fl.classList.toggle("bad", bad);
    $(errId).hidden = !bad;
    if (bad) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    return !bad;
  }
  var CHECKS = [
    [F.title, "e-title", function () { return F.title.value.trim().length < 3; }],
    [F.date, "e-date", function () { return !/^\d{4}-\d{2}-\d{2}$/.test(F.date.value); }],
    [F.text, "e-text", function () { return F.text.value.trim() === ""; }]
  ];
  /* a field marked wrong is checked again as soon as it is corrected */
  CHECKS.forEach(function (c) {
    c[0].addEventListener("input", function () { if (c[0].closest(".field").classList.contains("bad")) setBad(c[0], c[1], c[2]()); });
  });
  function validate() {
    var ok = CHECKS.map(function (c) { return setBad(c[0], c[1], c[2]()); });
    var first = [F.title, F.date, F.text][ok.indexOf(false)];
    if (first) first.focus();
    return !first;
  }

  /* the picture: shrunk to 1600px wide in the browser, kept as a data URL */
  function setPic(src) {
    cover = src || "";
    picBox.hidden = !cover; altField.hidden = !cover;
    $("pic-name").textContent = !cover ? "Няма избрана снимка" : F.pic.files && F.pic.files[0] ? F.pic.files[0].name : "Снимката е избрана";
    if (cover) picImg.src = cover; else { picImg.removeAttribute("src"); F.pic.value = ""; F.alt.value = ""; }
    preview();
  }
  F.pic.addEventListener("change", function () {
    var file = F.pic.files && F.pic.files[0], err = $("e-pic");
    err.hidden = true;
    if (!file) return;
    $("pic-name").textContent = file.name;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type) || file.size > MAX_FILE) {
      err.textContent = "Изберете снимка във формат JPG, PNG или WebP, до 15 MB.";
      err.hidden = false; F.pic.value = ""; $("pic-name").textContent = cover ? "Снимката е избрана" : "Няма избрана снимка"; return;
    }
    var reader = new FileReader();
    reader.onerror = function () { err.textContent = "Снимката не може да се прочете. Опитайте с друга."; err.hidden = false; };
    reader.onload = function () {
      var im = new Image();
      im.onerror = reader.onerror;
      im.onload = function () {
        var k = Math.min(1, MAX_W / im.naturalWidth), c = d.createElement("canvas");
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        setPic(c.toDataURL("image/jpeg", 0.82));
      };
      im.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
  $("pic-x").addEventListener("click", function () { setPic(""); F.pic.focus(); });

  /* the form */
  function resetForm() {
    f.reset(); editing = null; setPic("");
    F.date.value = today();
    Array.prototype.forEach.call(f.querySelectorAll(".field.bad"), function (x) { x.classList.remove("bad"); });
    Array.prototype.forEach.call(f.querySelectorAll(".err"), function (x) { x.hidden = true; });
    Array.prototype.forEach.call(f.querySelectorAll("[aria-invalid]"), function (x) { x.removeAttribute("aria-invalid"); });
    $("h-form").textContent = "Нова публикация";
    $("save").textContent = "Запази черновата";
    $("clear").textContent = "Изчисти формуляра";
    preview();
  }
  f.addEventListener("input", preview);
  f.addEventListener("change", function (e) { if (e.target !== F.pic) preview(); });
  $("clear").addEventListener("click", function () { resetForm(); say(""); F.title.focus(); });
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) return;
    var dr = draftFromForm(), list = N.loadDrafts(), was = editing;
    var i = list.map(function (x) { return x.id; }).indexOf(dr.id);
    if (i > -1) list = list.slice(0, i).concat([dr], list.slice(i + 1)); else list = [dr].concat(list);
    var res = N.saveDrafts(list);
    if (!res.ok) {
      say(res.quota ? "Браузърът няма място за тази чернова. Опитайте с по-малка снимка или изтрийте стара чернова." : "Черновата не можа да се запази в този браузър.", true);
      return;
    }
    resetForm(); renderDrafts();
    say(was ? "Промените са запазени." : "Черновата е запазена и вече се вижда в новините в този браузър.", false, { href: "post.html?slug=" + encodeURIComponent(dr.id), text: "Отворете публикацията" });
  });

  /* the drafts */
  function edit(dr) {
    editing = dr.id;
    F.title.value = dr.title || ""; F.date.value = dr.date || today(); F.cat.value = N.CATEGORIES.indexOf(dr.category) > -1 ? dr.category : N.CATEGORIES[0];
    F.ex.value = dr.excerpt || ""; F.text.value = dr.text || "";
    setPic(N.safeImg(dr.cover)); F.alt.value = dr.coverAlt || "";
    $("h-form").textContent = "Редактиране на чернова";
    $("save").textContent = "Запази промените";
    $("clear").textContent = "Откажи редакцията";
    say(""); preview();
    f.scrollIntoView({ block: "start" });
    F.title.focus({ preventScroll: true });
  }
  function remove(dr) {
    if (!window.confirm("Да изтрия ли черновата „" + dr.title + "“? Това не може да се върне.")) return;
    var res = N.saveDrafts(N.loadDrafts().filter(function (x) { return x.id !== dr.id; }));
    if (!res.ok) { say("Черновата не можа да се изтрие.", true); return; }
    if (editing === dr.id) resetForm();
    renderDrafts(); say("Черновата е изтрита.");
  }
  function el(tag, cls, text) { var x = d.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; }
  function renderDrafts() {
    var list = N.loadDrafts().map(N.fromDraft).sort(function (a, b) { return b.date.localeCompare(a.date); });
    var ul = $("d-list"), raw = N.loadDrafts();
    ul.textContent = "";
    ul.hidden = !list.length; $("d-empty").hidden = !!list.length;
    list.forEach(function (p) {
      var dr = raw.filter(function (x) { return x.id === p.id; })[0];
      var li = el("li"), t = el("div", "dt");
      t.appendChild(el("b", "", p.title));
      t.appendChild(el("span", "", N.fmtDate(p.date) + " · " + p.category + (p.cover ? " · със снимка" : "")));
      var open = el("a", "btn btn-soft", "Отвори");
      open.href = "post.html?slug=" + encodeURIComponent(p.slug);
      var eb = el("button", "btn btn-soft", "Редактирай"); eb.type = "button";
      eb.setAttribute("aria-label", "Редактирай „" + p.title + "“");
      eb.addEventListener("click", function () { edit(dr); });
      var db = el("button", "btn del", "Изтрий"); db.type = "button";
      db.setAttribute("aria-label", "Изтрий „" + p.title + "“");
      db.addEventListener("click", function () { remove(dr); });
      li.appendChild(t); li.appendChild(open); li.appendChild(eb); li.appendChild(db);
      ul.appendChild(li);
    });
  }

  /* export: the real posts and the drafts, newest first, in the shape of news.json */
  $("export").addEventListener("click", function () {
    var all = N.all(window.NEWS || []);
    var blob = new Blob([JSON.stringify(all, null, 2) + "\n"], { type: "application/json" });
    var url = URL.createObjectURL(blob), a = d.createElement("a");
    a.href = url; a.download = "news.json";
    d.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    say("Файлът news.json е изтеглен: " + all.length + " публикации.");
  });

  resetForm(); renderDrafts();
})();
