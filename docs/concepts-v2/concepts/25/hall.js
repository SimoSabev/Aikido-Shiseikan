/* Шисейкан · Плоскости v25.2, the hall on the contacts page (kontakti.html only).
   1. The live line: what is on in the hall today, or the next class, from the week in the page, in Europe/Sofia.
   2. The map: an OpenStreetMap embed made only when the visitor presses the button (no request before).
   3. Reveals for the hall blocks, once. */
(function () {
  "use strict";
  var d = document, R = d.documentElement, W = window;
  var KIND = { kids: "Деца", adults: "Възрастни", morning: "Възрастни сутрин", mixed: "Смесена" };
  var DAY = ["", "понеделник", "вторник", "сряда", "четвъртък", "петък", "събота", "неделя"];
  var LEN = 60; /* every class is one hour (dojo/facts.md) */
  var LAT = 43.228467, LON = 27.897263;
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }

  /* the same clock as the landing: weekday 1..7 and minutes since midnight in Sofia */
  function sofia() {
    var p = {};
    try {
      new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Sofia", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    } catch (err) {
      var t = new Date();
      p = { weekday: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][t.getDay()], hour: t.getHours(), minute: t.getMinutes() };
    }
    return { d: { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 }[p.weekday] || 1, m: (+p.hour) * 60 + (+p.minute) };
  }
  function hhmm(min) { return ("0" + Math.floor(min / 60)).slice(-2) + ":" + ("0" + (min % 60)).slice(-2); }

  function item(kind, text, note) {
    var s = d.createElement("span");
    s.className = "h-now-i";
    s.setAttribute("data-kind", kind);
    s.textContent = text;
    if (note) { var e = d.createElement("em"); e.textContent = note; s.appendChild(d.createTextNode(" ")); s.appendChild(e); }
    return s;
  }

  function live() {
    var box = $("#h-now"), lab = $("#h-now-l"), list = $("#h-now-c");
    var cls = $$(".h-c").map(function (el) {
      var s = el.getAttribute("data-start").split(":");
      return { el: el, d: +el.getAttribute("data-d"), start: (+s[0]) * 60 + (+s[1]), kind: el.getAttribute("data-kind") };
    });
    if (!box || !cls.length) return;
    var last = "";
    function mark() {
      var now = sofia();
      $$(".h-d").forEach(function (day) {
        var t = +day.getAttribute("data-d") === now.d, m = $(".h-td", day);
        day.classList.toggle("today", t);
        if (m) m.hidden = !t;
      });
      /* still to come today, including a class under way */
      var today = cls.filter(function (c) { return c.d === now.d && c.start + LEN > now.m; })
        .sort(function (a, b) { return a.start - b.start; });
      var key, label, items = [], ring = [];
      if (today.length) {
        label = "Днес в залата";
        today.forEach(function (c) {
          var on = c.start <= now.m;
          items.push(item(c.kind, hhmm(c.start) + " " + KIND[c.kind], on ? "в момента" : ""));
        });
        ring = [today[0].el];
        key = "t" + today.map(function (c) { return c.start + (c.start <= now.m ? "n" : ""); }).join();
      } else {
        var nowW = (now.d - 1) * 1440 + now.m, best = null;
        cls.forEach(function (c) {
          var delta = (((c.d - 1) * 1440 + c.start - nowW) % 10080 + 10080) % 10080;
          if (!best || delta < best.delta) best = { c: c, delta: delta };
        });
        var off = ((best.c.d - now.d) + 7) % 7;
        var when = off === 1 ? "утре" : DAY[best.c.d];
        label = "Следваща тренировка";
        items.push(item(best.c.kind, when + ", " + hhmm(best.c.start) + ", " + KIND[best.c.kind]));
        ring = [best.c.el];
        key = "n" + best.c.d + best.c.start;
      }
      cls.forEach(function (c) { c.el.classList.toggle("nx", ring.indexOf(c.el) > -1); });
      if (key === last) return;
      last = key;
      lab.textContent = label;
      list.textContent = "";
      items.forEach(function (i, n) {
        if (n) { var s = d.createElement("span"); s.className = "sr"; s.textContent = ", "; list.appendChild(s); }
        list.appendChild(i);
      });
      box.hidden = false;
    }
    mark();
    setInterval(mark, 30000);
  }

  /* the map, only on request */
  function map() {
    var btn = $("#h-show"), box = $("#h-mapc"), note = $("#h-mapn");
    if (!btn || !box) return;
    btn.hidden = false;
    if (note) note.hidden = false;
    btn.addEventListener("click", function () {
      if ($("iframe", box)) return;
      var dx = 0.003, dy = 0.0013;
      var f = d.createElement("iframe");
      f.title = "Карта на района около залата, OpenStreetMap";
      f.src = "https://www.openstreetmap.org/export/embed.html?bbox=" +
        [(LON - dx).toFixed(6), (LAT - dy).toFixed(6), (LON + dx).toFixed(6), (LAT + dy).toFixed(6)].join("%2C") +
        "&layer=mapnik&marker=" + LAT + "%2C" + LON;
      f.referrerPolicy = "no-referrer";
      f.setAttribute("tabindex", "0");
      btn.disabled = true;
      btn.textContent = "Картата се зарежда…";
      f.addEventListener("load", function () {
        box.classList.add("on");
        setTimeout(function () { box.classList.add("ready"); }, 450);
        f.focus();
      });
      box.appendChild(f);
    });
  }

  /* reveals, once; the photographs one after the other, the week's classes in order */
  function reveals() {
    $$(".h-c").forEach(function (c, i) { c.style.setProperty("--ci", i); });
    var p2 = $(".h-p2"); if (p2) p2.style.setProperty("--hd", "140ms");
    var hr = $(".h-hrs"); if (hr) hr.style.setProperty("--hd", "90ms");
    var items = $$(".hv");
    if (!R.classList.contains("rvon") || !("IntersectionObserver" in W)) { items.forEach(function (el) { el.classList.add("in"); }); return; }
    /* a photograph waits fully clipped, and a fully clipped box never reports as visible,
       so the pair is watched through its frame and both open from it */
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target.classList.contains("h-ph") ? $$(".hv", e.target) : [e.target];
        t.forEach(function (el) { el.classList.add("in"); });
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    var frame = $(".h-ph");
    if (frame) io.observe(frame);
    items.forEach(function (el) { if (!frame || !frame.contains(el)) io.observe(el); });
  }

  function init() { live(); map(); reveals(); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})();
