# Shiseikan Aikido Dojo website (aikidoshiseikan.com)

This file is for THIS repo. It overrides the generic parent `C:\Users\User\CLAUDE.md` (ruflo swarm config): do not run swarms, memory CLIs or `npx @claude-flow/cli` here unless asked. Do what was asked, nothing more.

## What this is
Bespoke Next.js site for Shiseikan Aikido Dojo, Varna, Bulgaria. It replaces a Wix site 1:1 on URLs (BG at root with Cyrillic slugs, EN under `/en`, posts BG-only). Not yet deployed; DNS still points at Wix. Goal: the best dojo site in Bulgaria, serious and traditional but modern, very readable, with one unmistakable action: book the free first class.

Stack: Next.js 16.4 App Router + Turbopack (two root layouts via route groups `src/app/(bg)` and `src/app/(en)`), React 19.3, Tailwind v4 (`@theme inline` tokens in `src/app/globals.css`, motion in `src/app/motion.css`, reading styles in `prose.css`, plain CSS plus one IntersectionObserver leaf), Source Serif 4 + Source Sans 3 via `next/font`, Phosphor icons.

## Commands
```bash
npm run build                       # production build (always before a visual check)
npx next start -p 3101              # preview a build (port 3100 may be held by another session)
npm run qa                          # every gate: tsc, eslint, build, verify-urls, detector, overflow, reduced-motion, no-JS, console
node scripts/qa.mjs --skip-build --base http://localhost:3101
node scripts/verify-urls.mjs http://localhost:3101       # must say 97/97 OK
node .claude/skills/avoid-ai-design/scripts/detect.mjs src   # 0 P0, 0 P1
python scripts/contact-sheet.py public/media/photos <out_dir>   # photo contact sheets
```
Preview config for the desktop app is `.claude/launch.json` (`shiseikan`, port 3100, production start).

## Hard limits (never)
- Deploy, create Vercel projects, provision Resend, post/email/message anyone, buy anything, touch the live Wix site, touch anything outside this folder.
- Change any URL, slug, page title, meta description, canonical, hreflang or Wix-derived JSON-LD fact. `src/content/pages.ts` meta strings stay verbatim. The H1 may change; the dojo name stays in the visible text.
- Invent facts (prices, ages, years, ranks, names, reviews, testimonials, member counts, certifications). Use a marked placeholder instead (see below).
- Use AI-generated images as dojo photos (many Wix library files are AI-generated). Only `public/media/photos/*` after checking `dojo/photos.md`.
- Add tracking or analytics that sets cookies without consent.
- Install tooling for other editors; only Claude Code skills and plugins (the owner deleted other tools' folders on purpose).

## Owner's fixed decisions (do not undo)
- Design v2 "paper, ink, seal" (owner's request, 2026-10-15; spec `docs/overnight/DESIGN-V2.md`, rules `dojo/brand.md`). It replaced the earlier palette, fonts and CTA colour.
- Light design only; the real dojo photo (black and white) is the hero; no gradients or dark washes over photos.
- "Modern but traditional". No ticket cards, ensō rings, stat strips, ghost kanji, glow buttons, pills everywhere, em dashes in copy, or an eyebrow on every section.
- Motion: big and slow only in the entrance of the first home section; elsewhere light reveals, press feedback, hover. Transform, opacity, clip-path only; respect `prefers-reduced-motion`; no-JS shows the final state.
- Schedule colours, one per class kind: kids teal `#0f7a70`, morning sky `#4fa9d8`, adults indigo `#005e9d`, family violet `#5b4a9b`; only as a 10px key square beside the label, never a tinted block; text is always sumi.
- Palette: paper `#f3eee3` (ground), paper-deep `#e9e1d1` (bands), card `#faf7f0` (mats), sumi `#1e1b22` (ink), indigo cloth `#1f3b5a` (the CTA and every link, hover `#16293f`), hanko `#a8392b` (only the next-class mark, the active-nav underline, the "next class" words). Fonts: Source Serif 4 (headings, text) + Source Sans 3 (interface). Radius 0, buttons and fields 2px. No shadows, gradients or ring outlines.
- Every dojo photograph is monochrome on a mounted plate; posters and flyers are documents (unfiltered, inside their post on a paper-deep mat). Chapters open with a double rule, never an eyebrow.
- Logo: original Wix wordmark `public/media/brand/wordmark.png` (+ light variant). Never re-typeset.
- One CTA label: **Запиши се безплатно** (EN **Book your free class**).
- Lead form delivers to `shiseikan.dojo.varna@gmail.com` (Resend not provisioned yet). `?slot=` preselect must keep working from hero cells and timetable blocks.

## Where the facts live
`dojo/` is the single knowledge base (start at `dojo/README.md`). Every fact is `confirmed (source: ...)` or `OWNER-CONFIRM`. The schedule's code source of truth is `src/content/schedule.ts`. Migration decisions and go-live checklist: `docs/MIGRATION.md`. Research: `docs/research/`. Overnight work log: `docs/overnight/` (PLAN, LOG, QUESTIONS, GAP-AUDIT, REPORT).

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
- Denied: `git push`, `vercel deploy`, `vercel --prod`, `rm -rf`, editing or writing `.env*`.
- One `PostToolUse` hook (`scripts/hooks/post-edit.mjs`, offline, instant): after an edit to `src/content/pages.ts`, `src/content/redirects.ts`, `sitemap*` or `robots*` it reminds you to run the seo guard (exit 2, non-blocking).

## Windows and shell notes
- Shell is Git Bash; PowerShell is also available. Multi-line file edits go through the Write/Edit tools or scripts, not nested heredocs (a stray quote kills the whole command).
- Only ONE Playwright driver at a time. The shared Playwright MCP browser may be busy with another session: use `playwright-core` (a devDependency) with installed Chrome (`channel: "chrome"`), or set `PLAYWRIGHT_CORE_PATH`.
- `next start` serves whatever is in `.next`; rebuild before each visual check. Commit after every phase with a conventional message; never push (there is no remote).
- Files under about 400 lines; no dead code; no scroll listeners; Phosphor icons only.
