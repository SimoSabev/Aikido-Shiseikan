# Shiseikan Aikido Dojo website (aikidoshiseikan.com)

This file is for THIS repo. It overrides the generic parent `C:\Users\User\CLAUDE.md` (ruflo swarm config): do not run swarms, memory CLIs or `npx @claude-flow/cli` here unless asked. Do what was asked, nothing more.

## What this is
Bespoke Next.js site for Shiseikan Aikido Dojo, Varna, Bulgaria. It replaces a Wix site 1:1 on URLs (BG at root with Cyrillic slugs, EN under `/en`, posts BG-only). Not yet deployed; DNS still points at Wix. Goal: the best dojo site in Bulgaria, serious and traditional but modern, very readable, with one unmistakable action: book the free first class.

Stack: Next.js 16.4 App Router + Turbopack (two root layouts via route groups `src/app/(bg)` and `src/app/(en)`), React 19.3, plain CSS for design v25 in `src/app/v25/*.css` (tokens, base, actions, shell, heads, week, pages, booking, hall, news, page files `p-*.css`, motion last; imported from `globals.css`, no Tailwind), shared components in `src/components/v25/` (PageHead, Go, Icon, Edge, Week), Fira Sans (text) + Montserrat 700 (headings) via `next/font`, the concept's inline SVG icons in `Icon.tsx`.

## Commands
```bash
npm run build                       # production build (always before a visual check)
npx next start -p 3101              # preview a build (port 3100 may be held by another session)
npm run qa                          # every gate: tsc, eslint, build, verify-urls, detector, overflow, reduced-motion, no-JS, console
node scripts/qa.mjs --skip-build --base http://localhost:3101
node scripts/verify-urls.mjs http://localhost:3101       # must say 97/97 OK
node .claude/skills/avoid-ai-design/scripts/detect.mjs src   # 0 P0, 0 P1
node scripts/flows.mjs --base http://localhost:3101       # needs the server started with VERCEL=1 (per-address rate limit); ?slot= flows, keyboard form, rate limit, phone bar
node scripts/shots.mjs <dir> --base http://localhost:3101 --fold   # screenshots at 1440 and 390
node scripts/frames.mjs <dir> --base http://localhost:3101        # hero entrance frames for motion review
python scripts/contact-sheet.py public/media/photos <out_dir>   # photo contact sheets
```
Preview config for the desktop app is `.claude/launch.json` (`shiseikan`, port 3100, production start).

## Hard limits (never)
- Deploy to production, add domains, provision Resend, post/email/message anyone, buy anything, touch the live Wix site, touch anything outside this folder. Exception (owner, 2026-10-15): a protected Vercel **preview** deployment (Vercel Authentication on, no domain, no `--prod`) when the owner asks for one in chat.
- Change any URL, slug, page title, meta description, canonical, hreflang or Wix-derived JSON-LD fact. `src/content/pages.ts` meta strings stay verbatim. The H1 may change; the dojo name stays in the visible text.
- Invent facts (prices, ages, years, ranks, names, reviews, testimonials, member counts, certifications). Use a marked placeholder instead (see below).
- Use AI-generated images as dojo photos (many Wix library files are AI-generated). Only `public/media/photos/*` after checking `dojo/photos.md`.
- Add tracking or analytics that sets cookies without consent.
- Install tooling for other editors; only Claude Code skills and plugins (the owner deleted other tools' folders on purpose).

## Owner's fixed decisions (do not undo)
- Design v25 "Плоскости в движение" (owner's pick 2026-11-06, ported to production 2026-11-07 on branch `port-25`; source `docs/concepts-v2/concepts/25-ploskosti-motion.html` + `concepts/25/`, decisions `docs/concepts-v2/DECISIONS.md`). A short landing plus pages; two new pages `/сенсей` and `/контакти` (owner approved, BG and EN). It replaced redesign v3 "Поклон" (`docs/redesign-v3/`, history only).
- Light design only; a real dojo photo (black and white, full-bleed behind the hero) in the first screen; no gradients at all, not even scrims over photos; no shadows.
- The home first screen: a headline that names the dojo's teacher ("Айкидо във Варна, при Сенсей Тодор Гетов."), the dojo name in the visible text, the offer for children and adults, the one button with the phone, the confirmed credentials, our photograph of Sensei's throw under the 合氣道 scroll as the darkened B/W hero background, the next class one tap from the form. Calm layouts on one 12-column grid, plain white header, no captions under photos, no marquees.
- "Modern but traditional". No ticket cards, ensō rings, stat strips, ghost kanji, glow buttons, pills everywhere, em dashes in copy, or an eyebrow on every section. Sections open with one 1px ink rule.
- Motion: big and slow only in the entrance of the first home section (settled by about 1.2s); elsewhere light reveals, press feedback, hover. Transform, opacity, clip-path only; respect `prefers-reduced-motion`; no-JS shows the final state.
- Class kinds: only **деца** (kids teal `#0f7a70`), **възрастни** (adults indigo `#005e9d`, morning class sky `#4fa9d8`) and **смесена** (mixed violet `#5b4a9b`, the Sunday class, EN "Mixed class"). Never "family" or "семейно". Squares or 4px bars beside written labels; light tints only in the next-class rows and the chosen group.
- Palette v3.1, saturated like the logo (owner, 2026-10-25): paper `#f5f8fa`, paper-2 `#e8f1f7`, ink `#0e1c2b`, action `#00589a` (the button, every link and the solid sign-up band, hover `#004a84`), logo wave blue `#0088c0` and sky `#68b0d8` (marks only, never text).
- Timetable: audience filter buttons, seven day columns of colour cards on desktop, one row per class on phones, today and next marked (`v25/Week.tsx`, `pages/schedule/FilteredWeek.tsx`, `v25/week.css`). Fonts: Fira Sans + Montserrat headings, no italics. Radius: photos 24px (20px phones), buttons 14px. Wave motifs: the logo wave edges, the seigaiha strip before the final band, kanze-mizu only in the Sensei page head.
- Logo: original Wix wordmark `public/media/brand/wordmark.png` and wave mark. Never re-typeset.
- One CTA label: **Запиши се безплатно** (EN **Book your free class**).
- Lead form (`src/components/booking/BookingForm.tsx`) delivers to `shiseikan.dojo.varna@gmail.com` (Resend not provisioned yet). `?slot=` preselect must keep working from the next-class rows and the timetable.

## Where the facts live
`dojo/` is the single knowledge base (start at `dojo/README.md`). Every fact is `confirmed (source: ...)` or `OWNER-CONFIRM`. The admin at `/keystatic` edits JSON in `src/content/data/`: `schedule.json` (classes and cancellations by date; read by `src/content/schedule.ts`, checked at build by `src/content/schedule-check.ts`), `notice.json`, `faq.json` (`{телефон}` becomes the phone), `contacts.json` (phone, email, street, social links; read by `src/lib/site.ts`, so they feed the JSON-LD) and `partners.json` (logos in `public/media/partners/partners/<name>/logo.png`); `src/content/data-check.ts` checks the last three at build. Owner guide `docs/ADMIN.md`. Migration decisions and go-live checklist: `docs/MIGRATION.md`. Research: `docs/research/`. Overnight work log: `docs/overnight/` (PLAN, LOG, QUESTIONS, GAP-AUDIT, REPORT).

Marking an unknown: put `// OWNER-CONFIRM: <what>` in code, show the most conservative default, and append the question to `dojo/open-questions.md` and `docs/overnight/QUESTIONS.md`.

## Which skill or agent for which job
| Job | Use |
|---|---|
| Any copy, content, FAQ, dojo question | skill `shiseikan-context`, then `shiseikan-copy` |
| Visual design, components, motion | skill `shiseikan-brand` (+ `animate`, `review-animations`, `improve-animations`, `design-taste-frontend`, `avoid-ai-design`) |
| Routes, metadata, redirects, sitemap, JSON-LD | skill `shiseikan-seo-guard`; agent `seo-guardian` |
| Timetable, next-class, `?slot=` | skill `shiseikan-schedule` |
| Choosing or adding photos | skill `shiseikan-photos` |
| Verification before commit | skill `shiseikan-qa`; agent `qa-runner` |
| Design review panel | agents `dojo-parent-critic`, `adult-beginner-critic`, `aikido-teacher-critic`, `slop-critic`, `mobile-conversion-critic`; rubric in `dojo/critic-rubric.md` |
| Motion review | agent `motion-reviewer` |
| Mobile and edge cases | skills `mobile-native`, `break-ui`, `web-design-guidelines` |

## Project settings (`.claude/settings.json`)
- Allowed without asking: `npm run build`, `npm run qa`, `npx tsc`, `npx eslint`, `node scripts/*`, the detector, `python scripts/contact-sheet.py`, and `git add/commit/status/diff/log`.
- Denied: `git push`, `vercel --prod`, `rm -rf`, editing or writing `.env*`. `vercel deploy` (a protected preview, `.vercelignore` keeps the upload small) only when the owner asks.
- One `PostToolUse` hook (`scripts/hooks/post-edit.mjs`, offline, instant): after an edit to `src/content/pages.ts`, `src/content/redirects.ts`, `sitemap*` or `robots*` it reminds you to run the seo guard (exit 2, non-blocking).

## Windows and shell notes
- Shell is Git Bash; PowerShell is also available. Multi-line file edits go through the Write/Edit tools or scripts, not nested heredocs (a stray quote kills the whole command).
- Only ONE Playwright driver at a time. The shared Playwright MCP browser may be busy with another session: use `playwright-core` (a devDependency) with installed Chrome (`channel: "chrome"`), or set `PLAYWRIGHT_CORE_PATH`.
- `next start` serves whatever is in `.next`; rebuild before each visual check. Commit after every phase with a conventional message; never push (there is no remote).
- Files under about 400 lines; no dead code; no scroll listeners; Phosphor icons only.
