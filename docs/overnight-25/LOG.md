# Overnight 2026-11-07 → 11-08: design v25 to production quality

Branch `port-25`. The owner asked (23:20): work all night without questions, with agents and critic panels, on UI/UX, speed, smoothness, SEO against the real site, a real admin panel that can publish to the live site, clean code and security. Every time the work looks done, a new panel checks what is missed. Questions for the owner go to `QUESTIONS.md`, for the morning.

Hard limits still hold: no deploy, no push, no Resend, no messages to anyone, nothing outside this folder, no invented facts, URLs and Wix meta unchanged.

## Rounds

### Round 1 (23:20): review panel
- Started: critics (parent, adult beginner, aikido teacher, slop, mobile conversion), motion, SEO, security, code, performance, admin-panel design.
- 23:20–00:10 all 11 reports in (`FINDINGS-R1.md`): critics scored 62/80 (parent), 77/100 (adult), 47/60 (mobile); no P0 security issue; SEO guard PASS; Lighthouse mobile 80–91, desktop 99–100; admin plan = Keystatic (`ADMIN-PLAN.md`).

### Round 1 fixes
- Wave 1 (parallel, disjoint files): code refactor (duplication, heading order, reveals, dead CSS); security + SEO (CSP, /api/lead hardening, no-JS form server half, post OG images, JSON-LD).
- Wave 2 (after wave 1): copy fixes; motion + visual + performance CSS; form/UX (no-JS client half, phone near the top, selects); admin panel (Keystatic, includes post image srcset since it rewrites posts.ts).
- 00:40 security + SEO done (e429c8a..7cbb494): enforced production CSP with 0 violations on every page type (map, video, gallery, form), HSTS, no X-Powered-By; /api/lead: origin 403, type 415, size 413, stricter email, hourly cap, fetch timeouts, https-only webhook, classic no-JS POST → 303 to ?sent=1/?error=…#forma; post OG only for landscape covers; BreadcrumbList on inner pages; Person for Sensei; foundingDate removed; npm audit fix (dev only). Client half of the no-JS form is still to do (wave 2 form agent).
- 01:10 refactor done (37aaa47..9712469): one Sofia clock and next-class source (checked at 1008 moments), /програма heading order fixed, one reveal observer (late content can no longer stay hidden), dead CSS deleted, one source for week words, Mark and Groups components, one root document, sandboxed map with focus kept on the button. All gates pass on its build.
- 02:00 copy done (2bffb4e, f4cb0fa, eb9528e): unsourced claims removed, terms fixed, "вие" form, price line, calmer group photos; form done (0a0c51d): works without JS, one choice at a time, flows 19/19; no-JS outcome (e612beb): thank-you and errors via :target, flows 22/22.
- 02:30 visual/motion/perf done (3af91a5, e184c2d): Lighthouse mobile / 86→90 (TBT 60–70 ms, speed index 1.7 s), fonts 104→78 KB, CLS 0 incl. /контакти, kanze-mizu now transform-only and paused off-screen, hero settles by 1.2 s, lighter page-head entrance, view transition without the pale dip, short heads on /членове, privacy, 404, hero fits through the next-class fact at 390x844, hall photo row fixed, news dates consistent, logos one height. Left: .mbar box-shadow (round 2).
- 03:00 admin done (7bc2d6f..e19a98e): Keystatic works with Next 16.4/Turbopack in local mode; news, timetable (JSON) and notice editable; 404 in production without the 6 env vars; all 9 Wix posts byte-identical in title/meta/JSON-LD; post images through the optimizer (343 KB JPEG → 38 KB AVIF); owner guide docs/ADMIN.md; go-live steps in MIGRATION 6.1.
