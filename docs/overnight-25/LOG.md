# Overnight 2026-11-07 → 11-08: design v25 to production quality

Branch `port-25`. The owner asked (23:20): work all night without questions, with agents and critic panels, on UI/UX, speed, smoothness, SEO against the real site, a real admin panel that can publish to the live site, clean code and security. Every time the work looks done, a new panel checks what is missed. Questions for the owner go to `QUESTIONS.md`, for the morning.

Hard limits still hold: no deploy, no push, no Resend, no messages to anyone, nothing outside this folder, no invented facts, URLs and Wix meta unchanged.

## Rounds

Exact times of each change are in `git log` on `port-25` (the night ran from 23:20 to the morning).

### Round 1: review panel (started 23:20)
- Started: critics (parent, adult beginner, aikido teacher, slop, mobile conversion), motion, SEO, security, code, performance, admin-panel design.
- all 11 reports in (`FINDINGS-R1.md`): critics scored 62/80 (parent), 77/100 (adult), 47/60 (mobile); no P0 security issue; SEO guard PASS; Lighthouse mobile 80–91, desktop 99–100; admin plan = Keystatic (`ADMIN-PLAN.md`).

### Round 1 fixes
- Wave 1 (parallel, disjoint files): code refactor (duplication, heading order, reveals, dead CSS); security + SEO (CSP, /api/lead hardening, no-JS form server half, post OG images, JSON-LD).
- Wave 2 (after wave 1): copy fixes; motion + visual + performance CSS; form/UX (no-JS client half, phone near the top, selects); admin panel (Keystatic, includes post image srcset since it rewrites posts.ts).
- security + SEO done (e429c8a..7cbb494): enforced production CSP with 0 violations on every page type (map, video, gallery, form), HSTS, no X-Powered-By; /api/lead: origin 403, type 415, size 413, stricter email, hourly cap, fetch timeouts, https-only webhook, classic no-JS POST → 303 to ?sent=1/?error=…#forma; post OG only for landscape covers; BreadcrumbList on inner pages; Person for Sensei; foundingDate removed; npm audit fix (dev only). Client half of the no-JS form is still to do (wave 2 form agent).
- refactor done (37aaa47..9712469): one Sofia clock and next-class source (checked at 1008 moments), /програма heading order fixed, one reveal observer (late content can no longer stay hidden), dead CSS deleted, one source for week words, Mark and Groups components, one root document, sandboxed map with focus kept on the button. All gates pass on its build.
- copy done (2bffb4e, f4cb0fa, eb9528e): unsourced claims removed, terms fixed, "вие" form, price line, calmer group photos; form done (0a0c51d): works without JS, one choice at a time, flows 19/19; no-JS outcome (e612beb): thank-you and errors via :target, flows 22/22.
- visual/motion/perf done (3af91a5, e184c2d): Lighthouse mobile / 86→90 (TBT 60–70 ms, speed index 1.7 s), fonts 104→78 KB, CLS 0 incl. /контакти, kanze-mizu now transform-only and paused off-screen, hero settles by 1.2 s, lighter page-head entrance, view transition without the pale dip, short heads on /членове, privacy, 404, hero fits through the next-class fact at 390x844, hall photo row fixed, news dates consistent, logos one height. Left: .mbar box-shadow (round 2).
- admin done (7bc2d6f..e19a98e): Keystatic works with Next 16.4/Turbopack in local mode; news, timetable (JSON) and notice editable; 404 in production without the 6 env vars; all 9 Wix posts byte-identical in title/meta/JSON-LD; post images through the optimizer (343 KB JPEG → 38 KB AVIF); owner guide docs/ADMIN.md; go-live steps in MIGRATION 6.1.

### Round 2: new panel of 8 (visual, conversion+parent, accessibility, security, code, go-live, teacher) → `FINDINGS-R2.md`
- Scores: conversion 85/100, parent 82/100 (both ~78% before), visual 7.4/10 (its v3-era rules rejected).
- content done (f70f52d, 718f9c3, 7d2fec4): privacy policy rewritten to match the real site (name, phone, age; Resend and Vercel named; OSM map after click; no tracking cookies; Nov 2026), Facebook group and Instagram linked in the footer and on /контакти, EN copy polished.
- hardening done (b5babe2..6d2ade3): post links/images allowlisted and every attribute escaped (all hostile cases blocked, 7/9 posts byte-identical, 2 only intended), CSP script-src-attr 'none' + COOP, uploads under /media/posts sandboxed, optimizer only /media, admin secret ≥32, dev server on 127.0.0.1 (+ host check helper), one lead-outcome module, per-IP share of the hourly cap, name ≥2 in the API, qa.mjs now checks posts, CSP, admin 404 and hall reveals; Phosphor removed; empty env values fall back.
- admin robustness done (1c5cc50..ad66513): drafts skip checks, required date (written into the 9 Wix posts, title/meta/JSON-LD byte-identical), safe image paths with Bulgarian errors, required class times, morning tick only counts for adults, hall rows from the timetable (a 5th time works), .mbar shadow → hairline, "guests from around the world" removed, neutral hakama, owner guide clearer (real Bulgarian button names). It is resumed for the dev host check and three a11y items.
- share images and docs done (7083a97, 78cbb0f): 16 new v25 share images (BG and EN, incl. Sensei and Contacts) plus a new default, no ring, text ≥4.7:1, 58–86 KB; heads unchanged except og:image; skills, agents, dojo/brand.md and the MIGRATION go-live checklist (14 steps in order) now describe v25; verify-urls also checks the 4 new pages.
- admin host check (72efd8b): every admin request checks its Host, so a DNS-rebinding page cannot reach the local admin; a11y (45af5f7): hall week fits at 320 with text spacing, map button says „Картата е заредена“, hero link names its class for screen readers.
- 404, errors, a11y (1bfec3f, b6cdc1d, 43bb2bf, 58002c2): full 404 page in the server HTML in the path's language (title, lang, main, phone), error pages in the v25 look with retry and phone, page inert behind the open menu, form field edges 3.98:1, forced colours keep fields/buttons/focus visible, axe 0 violations on the checked pages, text spacing at 320 without overflow.

### Round 3: verification panel (adversarial check of every claim, visual, beginner+parent, Lighthouse) → `FINDINGS-R3.md`
- Every claimed fix verified on the running build except the seminar post's own Wix excerpt (owner question).
- Polish (97d2d17, b85ee31, 1417cbb, e0ddf42, d7d6edf, 51a5a1c, 1a9f39f, ce93b14, 5d374f1): kids times on the home card, fitness FAQ first, address by the call box, polite forms, API without lastName/email, client IP trusted only on Vercel, balanced footer, page-head crops, 404 layout, global error with logo, share images with larger subtitles, Montserrat preloaded again (/новини CLS 0.12 → 0).
- Final: `npm run qa` all pass (12 checks), flows 22/22 (server with VERCEL=1), 97/97 + 4/4, Lighthouse /новини 90 with CLS 0. Morning report: `REPORT.md`.
