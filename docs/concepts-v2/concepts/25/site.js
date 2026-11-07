/* Шисейкан · Плоскости v25.2: one script for the landing and the six pages.
   Every part checks for its own markup and does nothing where it is absent. */
(function () {
  "use strict";
  var d = document, R = d.documentElement, W = window;
  R.classList.add("js");
  function mq(q) { return !!(W.matchMedia && W.matchMedia(q).matches); }
  var calm = mq("(prefers-reduced-motion: reduce)");
  var hasIO = "IntersectionObserver" in W;
  var EO = "cubic-bezier(.16,1,.3,1)";
  var KIND = { kids: "Деца", adults: "Възрастни", morning: "Възрастни сутрин", mixed: "Смесена" };
  var DAY = ["", "понеделник", "вторник", "сряда", "четвъртък", "петък", "събота", "неделя"];
  function $(s, c) { return (c || d).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); }

  /* the menu on narrow screens */
  function menu() {
    var btn = $(".menu-btn"), m = $("#menu");
    if (!btn || !m) return;
    var open = false;
    btn.hidden = false;
    function set(o) {
      open = o; m.hidden = !o;
      btn.setAttribute("aria-expanded", o ? "true" : "false");
      R.classList.toggle("lock", o);
      if (o) { var a = $("a", m); if (a) a.focus(); }
    }
    btn.addEventListener("click", function () { set(!open); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape" && open) { set(false); btn.focus(); } });
    W.addEventListener("resize", function () { if (open && W.innerWidth >= 1220) set(false); }, { passive: true });
  }

  /* header hairline once the blue plane has passed; the phone bar after it, never over the form or the final band */
  function bars() {
    var top = $("#top"), first = $(".hero, .phead"), bar = $("#mbar");
    if (!hasIO || !first) return;
    var past = false, cover = 0;
    function upd() { if (bar) bar.classList.toggle("show", past && cover === 0); }
    new IntersectionObserver(function (es) {
      var e = es[0];
      top.classList.toggle("sc", !e.isIntersecting);
      past = !e.isIntersecting && e.boundingClientRect.top < 0;
      upd();
    }, { rootMargin: "-" + (top.offsetHeight + 1) + "px 0px 0px 0px" }).observe(first);
    var seen = new Set();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      cover = seen.size; upd();
    });
    $$(".band, .bk").forEach(function (el) { io.observe(el); });
  }

  /* today and the next class, in Europe/Sofia */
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
  function week() {
    var weeks = $$(".week");
    if (!weeks.length) return;
    function mark() {
      var now = sofia(), nowW = (now.d - 1) * 1440 + now.m, first = null;
      weeks.forEach(function (w) {
        $$(".day", w).forEach(function (day) {
          var t = +day.getAttribute("data-d") === now.d, m = $(".tdy", day);
          day.classList.toggle("today", t);
          if (m) m.hidden = !t;
        });
        var best = null;
        $$(".cls", w).forEach(function (el) {
          var s = el.getAttribute("data-start").split(":");
          var dd = +el.getAttribute("data-d"), start = (+s[0]) * 60 + (+s[1]);
          var delta = (((dd - 1) * 1440 + start - nowW) % 10080 + 10080) % 10080;
          var o = { el: el, d: dd, delta: delta, time: el.getAttribute("data-start"), kind: el.getAttribute("data-kind") };
          if (!best || delta < best.delta) best = o;
        });
        $$(".cls", w).forEach(function (el) { var b = $(".nxm", el); if (b) b.hidden = !best || el !== best.el; });
        if (!first) first = best;
      });
      var row = $("#nxt");
      if (row && first) {
        var off = ((first.d - now.d) + 7) % 7;
        var when = off === 0 && first.delta < 1440 ? "днес" : off === 1 ? "утре" : DAY[first.d];
        $("#nxt-w").textContent = when + ", " + first.time + ", " + KIND[first.kind];
        $("#nxt-a").setAttribute("href", first.el.getAttribute("href"));
        row.hidden = false;
      }
    }
    mark();
    setInterval(mark, 60000);
  }

  /* the programme filter */
  function filter() {
    var bs = $$(".flt button"), cnt = $("#cnt");
    if (!bs.length) return;
    var OK = { all: ["kids", "adults", "morning", "mixed"], kids: ["kids"], adults: ["adults", "morning"], morning: ["morning"], mixed: ["mixed"] };
    var lis = $$(".week li");
    bs.forEach(function (b) {
      b.addEventListener("click", function () {
        var ok = OK[b.getAttribute("data-f")] || OK.all, n = 0, shown = [];
        bs.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        lis.forEach(function (li) {
          var on = ok.indexOf($(".cls", li).getAttribute("data-kind")) > -1;
          if (on) { n++; if (li.hidden) shown.push(li); }
          li.hidden = !on;
        });
        $$(".week .day").forEach(function (day) {
          var l = $$("li", day);
          day.classList.toggle("empty", l.length > 0 && l.every(function (x) { return x.hidden; }));
        });
        if (cnt) cnt.textContent = "Показани: " + n + (n === 1 ? " тренировка" : " тренировки");
        if (!calm && Element.prototype.animate) shown.forEach(function (li, i) {
          li.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 480, delay: i * 30, easing: EO, fill: "backwards" });
        });
      });
    });
  }

  /* the booking form: ?slot= and ?group= preselect, checks on leaving a field and on sending */
  function form() {
    var f = $("#booking");
    if (!f) return;
    var done = $("#done"), chosen = $("#chosen"), chosenT = $("#chosen-t"), group = $("#f-group"), slotSel = $("#f-slot");
    var COL = { kids: "#0f7a70", adults: "#005e9d", morning: "#4fa9d8", mixed: "#5b4a9b" };
    f.noValidate = true;
    function setPicked(label, kind) {
      chosen.hidden = !label;
      chosenT.textContent = label ? "Избран час: " + label : "";
      chosen.style.setProperty("--kc", COL[kind] || "#00589a");
      slotSel.value = label || "";
      if (label && kind) group.value = kind;
    }
    $("#chosen-x").addEventListener("click", function () { setPicked(null); slotSel.focus(); });
    slotSel.addEventListener("change", function () {
      var o = slotSel.options[slotSel.selectedIndex];
      if (slotSel.value) setPicked(slotSel.value, o.getAttribute("data-kind")); else setPicked(null);
    });
    group.addEventListener("change", function () {
      var o = slotSel.options[slotSel.selectedIndex], k = o && o.getAttribute("data-kind");
      if (slotSel.value && k !== group.value) setPicked(null);
    });

    function phoneOk(v) { var c = v.replace(/[\s\-().\/]/g, ""); return /^(\+359|00359)[0-9]{8,9}$/.test(c) || /^0[0-9]{8,9}$/.test(c); }
    var checks = {
      "f-name": function (v) { return v.trim().length >= 2; },
      "f-phone": phoneOk,
      "f-age": function (v) { v = v.trim(); var n = Number(v); return /^[0-9]{1,2}$/.test(v) && n >= 3 && n <= 99; }
    };
    function check(id, show) {
      var inp = $("#" + id), ok = checks[id](inp.value), err = $("#e-" + id.slice(2)), fl = inp.closest(".field");
      if (show) {
        fl.classList.toggle("bad", !ok); err.hidden = ok;
        if (ok) inp.removeAttribute("aria-invalid"); else inp.setAttribute("aria-invalid", "true");
      }
      return ok;
    }
    Object.keys(checks).forEach(function (id) {
      var inp = $("#" + id);
      inp.addEventListener("blur", function () { if (inp.value !== "") check(id, true); });
      inp.addEventListener("input", function () { if (inp.closest(".field").classList.contains("bad")) check(id, true); });
    });
    function reset() {
      f.reset(); setPicked(null);
      $$(".field.bad", f).forEach(function (x) { x.classList.remove("bad"); });
      $$(".err", f).forEach(function (x) { x.hidden = true; });
      $$("input", f).forEach(function (i) { i.removeAttribute("aria-invalid"); });
      done.hidden = true; f.hidden = false;
    }
    var sendB = $("button[type=submit]", f), sending = false;
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending) return;
      var bad = null;
      Object.keys(checks).forEach(function (id) { if (!check(id, true) && !bad) bad = id; });
      if (bad) { $("#" + bad).focus(); return; }
      sending = true; sendB.setAttribute("aria-busy", "true"); sendB.classList.add("busy");
      setTimeout(function () {
        sending = false; sendB.removeAttribute("aria-busy"); sendB.classList.remove("busy");
        $("#done-phone").textContent = $("#f-phone").value.trim();
        f.hidden = true; done.hidden = false; done.focus();
        if (!calm && done.animate) done.animate([{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: EO });
      }, calm ? 0 : 380);
    });
    $("#again").addEventListener("click", function () { reset(); $("#f-name").focus(); });

    /* ?slot=Вторник 19:00, Деца and ?group=kids */
    var qs = null;
    try { qs = new URLSearchParams(location.search); } catch (err) { qs = null; }
    if (!qs) return;
    var q = qs.get("slot") || "", g = qs.get("group") || "";
    function norm(v) { return v.toLowerCase().replace(/\s+/g, " ").trim(); }
    if (q) {
      var opts = $$("option", slotSel).filter(function (x) { return x.value; });
      var o = opts.filter(function (x) { return norm(x.value) === norm(q); })[0];
      if (!o) {
        var tm = q.match(/(\d{1,2}):(\d{2})/), dy = norm(q).split(/[\s,]+/)[0];
        if (tm) {
          var hm = ("0" + tm[1]).slice(-2) + ":" + tm[2];
          o = opts.filter(function (x) { var v = norm(x.value); return v.indexOf(dy) === 0 && v.indexOf(hm) > -1; })[0];
        }
      }
      if (o) setPicked(o.value, o.getAttribute("data-kind"));
    } else if (g && KIND[g]) group.value = g;
  }

  /* privacy: the footer button on every page opens one short dialog */
  function privacy() {
    var dlg = $("#priv");
    if (!dlg) return;
    function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    $$("[data-priv]").forEach(function (b) {
      b.hidden = false;
      b.addEventListener("click", function () { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); });
    });
    $("#priv-x").addEventListener("click", close);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
  }

  /* reveals: once, as blocks come into view; lists come in one after another */
  function reveals() {
    if (!R.classList.contains("rvon")) return;
    var items = $$(".rv");
    $$(".rvl").forEach(function (l) {
      Array.prototype.slice.call(l.children).forEach(function (c, i) {
        c.classList.add("rv"); c.style.setProperty("--d", Math.min(i, 6) * 90 + "ms"); items.push(c);
      });
    });
    if (!hasIO) { items.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  function init() { menu(); bars(); week(); filter(); form(); privacy(); reveals(); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})();
