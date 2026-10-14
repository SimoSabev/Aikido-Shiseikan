# Overnight log

Preview server for the night: own `next start -p 3101` (port 3100 is held by another chat's server). Screenshot tool: `playwright-core` in the session scratchpad, driving installed Chrome.

## P0 Baseline (done)
- Plan: git init, baseline commit, run every gate, screenshot key pages at 1440/768/390/320.
- git: baseline commit c06ee59; zero-byte shell junk in root (`0`, `3`, backtick files) gitignored, not deleted.
- tsc: pass. eslint --max-warnings 0: pass. build: pass. verify-urls: 97/97 OK.
- detector: 0 P0, 0 P1, 1 P2 (`world-class` in a Wix meta string, allowed exception).
- Screenshots: 9 pages x 4 widths in docs/overnight/shots/baseline/. No horizontal overflow at any width. Only console error is the 404 page's own 404.
- Observed at baseline: gallery and news sections render empty in a full-page shot (reveal/lazy not triggered); to check in P5.

## P0.5 Project harness (done)
- Built: CLAUDE.md (67 lines), dojo/ (19 files, 46 owner questions), 7 shiseikan-* skills, 8 agents, scripts/qa.mjs (+ `npm run qa`, playwright-core devDependency), scripts/hooks/post-edit.mjs, .claude/settings.json, scripts/contact-sheet.py.
- Formats confirmed by claude-code-guide (hook exit 2 = non-blocking stderr to Claude; `${CLAUDE_PROJECT_DIR}` quoting).
- plugin-dev:skill-reviewer: 3 real fixes applied (Photo component name, JSON-LD hours already derive from schedule, rubric pointer); its "no .git" finding was outdated.
- Harness test: a fresh sub-agent with only the harness answered 10/10 correctly, no gaps.
- qa baseline: all PASS (tsc, eslint, verify-urls 97/97, overflow 7 widths, console, reduced-motion, no-JS, detector).
- Findings for later phases: no-JS already handled by a `<noscript>` override in both layouts; LeadForm already has autocomplete, honeypot, role=alert/status; gallery uses kids-parents-group (close-up children, replace); no solo portrait of Sensei.

## P2 Gap audit (done)
- docs/overnight/GAP-AUDIT.md: every checklist item scored. Main no-owner gaps: FAQ, fuller first-class section, parent objections, etiquette, how-to-find-us (sourced facts only), notice banner, `.env.example`, print styles, hover gating, gallery photo swap, mobile bar vs home form overlap, `.ics`, OG images (add only), CSP/go-live/GBP/analytics docs, hero polish.

## P1 Research (done)
- Four parallel agents via the Workflow tool, files in docs/research/overnight-{A-world-sites,B-local-competitors,C-conversion-ux,D-motion}.md.
- Key takeaways: closest model is Kokikai Berlin (one offer H1, one filled button, first 460px on phone); no dark-wash heroes; one CTA label repeated; schedule as stacked list on phone and grid on desktop with next-2-3 teaser; first-class as 6 plain steps; trust by lineage in words; only 2 of 8 Varna aikido clubs publish prices (about 45 to 70 EUR/month market), none has real slot booking; rival Dojoto is strict-discipline and well funded; current hero looks finished at about 1.0 to 1.4s, not 1.8s, because the front-loaded ease-outs leave an invisible tail, and the photo wipe runs mostly under the washi gradient.

## P3 Layout concepts (done)
- One implementer agent built four live home concepts behind a guarded lab route: `/lab/hall`, `/lab/week`, `/lab/first-class`, `/lab/editorial` (+ picker `/lab`). Guard: `notFound()` when NODE_ENV=production and LAB!=1; noindex; not in sitemap; `dynamicParams=false`. Verified: a normal build gives 404 for /lab and nothing in sitemap.xml.
- Descriptions and header/footer/inner-page implications: docs/overnight/CONCEPTS.md. Screenshots: docs/overnight/shots/concepts/ (full page, fold, and readable slices in parts/).
- Checks by the builder: tsc, eslint, detector 0 P0 0 P1, no overflow at 1440/390/320.
- Known: language switcher on /lab pages loops on /en/lab (lab-only artefact). `kids-group-sensei` (children's faces) is used for the instructor in all four, as on the current live home page; consent question Q46.
- Note: `.next` currently holds a LAB=1 build; rebuild before relying on any server.

## P4 Critic panel (done)
- Five project critic agents via Workflow: votes hall 4, first-class 1, week 0, editorial 0; points hall 402, first-class 388, editorial 357, week 350. Winner: hall. Decision, merge list and repeated fixes: docs/overnight/DECISION.md.

## P5a Home and shell (done)
- One implementer agent ported the winning concept to the real home (`/`, `/en`) and the shell: new `src/components/home/*` (Hero with solid washi panel, NextClassRows one row per kind, ScheduleSection with audience anchors, FirstClassSteps, PathStatement, Instructor, FaqSection from `src/content/faq.ts`, SignUpBand, Gallery); Header solid washi; Footer light and quiet; MobileActionBar shows only after the hero CTA leaves view and hides over forms (IntersectionObserver); NoticeBanner driven by `src/content/notice.ts` (null = off); print styles for the schedule; lab removed.
- Copy hygiene: stat strip and the "30"/"35 години" claims removed; FAQ only from confirmed answers; new question Q47 (phone hours).
- Gates after the change (its own run): qa ALL PASSED (tsc, eslint, verify-urls 97/97, overflow 7 widths, console, reduced-motion, no-JS, detector 0/0).
- Lead check of the fold at 1440 and 390: single CTA, first rows visible, photo crop clear of the panel.

## P5c Inner pages (done)
- One implementer agent applied the hall template to every inner page (BG and EN): thin real photo band with no overlay, then H1 and lead in a ~46rem column. Schedule page (legend, audience blocks from schedule.ts, find-us, trained-elsewhere line), free-training (form, steps, FAQ, find-us), course, news list and post template, sponsors (equal boxes, alt text), members, events, seminars, privacy, and a real kind 404 (removed `dynamicParams = false` from both catch-all pages so Next's default 404 no longer bypasses `NotFoundView`; unknown paths still return 404).
- SEO: FAQPage JSON-LD on `/free-training`; per-page OG images via `src/content/og.ts` (BG pages only); `git diff HEAD -- src/content/pages.ts src/content/redirects.ts` empty; verify-urls 97/97.
- Judgement calls: removed three close-up child photos and an AI image from post bodies, the Greece post's `seminar-mat-wide`; privacy page now says no cookies are set; sponsors intro rewritten to drop an unsourced claim. `.ics` not built (Q48): the form requests a class, it does not confirm one.
- New owner questions Q48 to Q50. Gates: qa ALL PASSED on its own run.

## P6 Motion pass (done)
- Implementer applied docs/research/overnight-D-motion.md: hero entrance rewritten in `src/app/motion.css` (veil 1.65s, settle 1.8s, kicker, 3 masked headline lines, sub, CTA, staggered rows; `backwards` fill, natural style = final state), CSS-first reveals with one IntersectionObserver leaf (`RevealObserver`) and a failsafe (content is visible before hydration and without JS), schedule ink-fill clips a tint layer only, press feedback 0.97/120ms, FAQ open 200ms, page title via CSS, logo hover rotation removed, live-dot limited to 2 iterations. `motion` dependency removed (nothing imports it any more).
- Measured with getAnimations() at 250/500/1000/1500 ms (frames in docs/overnight/shots/motion/): photo opens visibly from 0.5s, CTA 80% by 1.0s and 95% by 1.15s, all hero animations gone by 2.5s; no hydration replay; CLS 0 to 0.0035 (font swap, same under reduced motion).
- Deviations from the spec (documented by the implementer): veil 1.65s instead of 1.3s so the opening is visible, lines start at 100% + 0.2em, `overflow: hidden` on the photo, ink fill 500ms.
- Lead check: frames at 500 ms and 1000 ms inspected; independent motion-reviewer agent launched.

## P7 QA gates (done)
- `npm run qa` (own build, own server on :3199): tsc, eslint (0 warnings), build, verify-urls 97/97, overflow at 320/375/390/768/1024/1440/1920 on 7 pages, no console or HTTP 4xx/5xx errors (qa now scrolls each page and records failing responses), reduced-motion and no-JS show all content, detector 0 P0 and 0 P1. ALL PASSED, 0 skipped.
- qa script fixes found on the way: it no longer reuses a stale server on :3100 (another session's old build gave false failures); it now scrolls pages and reports HTTP errors. That caught a real bug: EN pages prefetched `/post/...` (BG-only, other root layout) and got 404s; fixed with `prefetch={false}` on post links.
- Scripted checks (scratchpad `p7.mjs`, against a local webhook stub): `?slot=` preselect from hero rows and timetable blocks, desktop and phone, PASS; form success, error (values kept), rate-limit (429 message), keyboard-only submit with focus on the outcome, labels tied to inputs, inputs 16px: all PASS; long names at 320 (BG and EN): no overflow; Sunday 22:30 wraps to Tuesday/Sunday, not "today": PASS.
- Text-size 200%: tested with Chrome `defaultFontSize=32` (faithful to the browser setting, breakpoints move with it). Found real overflow at 390px (grid children without min-width:0, long Cyrillic headings, a non-wrapping tab row and chip, nowrap phone links); fixed in globals.css, ScheduleSection, NextClassChip and six phone links. Now 18 of 18 page and width combinations pass (1280, 1024, 390).
- Cyrillic descenders in the clipped hero lines: captured at 2x, intact (docs/overnight/shots/after/h1-descenders-*.png).
- Lighthouse mobile (local, simulated slow 4G): Accessibility 100, SEO 100 on `/`, `/програма`, `/free-training`; Best Practices 81 only because localhost is not https; Performance 79 home, 88 schedule and free-training, CLS 0 to 0.003, TBT 40 to 50 ms. The local server serves the 166 KB HTML uncompressed (gzip is 26 KB) and a local antivirus injects a script into every page, both depress the score; the LCP image itself has TTFB 11 ms and render delay 138 ms. Fixes made: explicit `fetchPriority="high"` on the hero image, footer address label matches its visible text. Not verified at 90+ on a real https deployment (not deployed).
- Motion reviewer (independent agent): P1 smooth scroll after form submit ignored reduced motion: fixed; P2 fixes applied (label fades with the rows, ink fill 400ms, news hover 300ms). Open P2: mobile menu open animation also plays on keyboard activation.
- JSON-LD parses on 12 key pages; FAQPage only on `/free-training` (BG and EN); BlogPosting + BreadcrumbList on posts; one H1 per page.

## P7 follow-ups after review (done)
- Independent code review (react-reviewer): P1 menu could freeze the page when the window was widened past xl: fixed (closes on media change) and verified by script. P2s fixed: action-bar observer entry, EN weekday casing, `lang="bg"` on EN news cards, prefetch off on the sponsors post link, no-JS phone notice in the lead form, dead code removed (SectionHeading, unused button variants, startTimes/slotAt). Known P2s left (documented, low impact): placeholder chip and footer line are empty without JS, action bar absent without JS, `kindStyle` imported through `WeekSchedule` into a client bundle, flat h2 levels inside the news list, fixed-height notice banner (latent while no notice is set).
- Final gap re-audit by a fresh agent (docs/overnight/GAP-AUDIT.md): 73 rows, 47 done, 11 partial, 15 needs-owner, 0 missing. The few no-owner items it found were closed: ParentsBlock and AikidoWords on /free-training, keyboard-menu transition, doc drift, new questions Q51 and Q52.
- Final `npm run qa`: ALL CHECKS PASSED, 0 skipped.

## P8 Morning report (done)
- docs/overnight/REPORT.md (Bulgarian): concepts, votes, what was built, before/after, harness, open questions, decisions made on the owner's behalf, preview and rollback commands.
- Definition of done: harness built, tested 10/10 and used in every phase; winner implemented site-wide; all P7 gates pass (qa ALL PASSED; Lighthouse local Performance 79 to 88 is below the 90 target, explained in the report); gap audit has 0 missing rows; QUESTIONS.md complete (Q1 to Q52); lab removed; 16 commits; nothing deployed or pushed.

## Rework after owner feedback (2026-10-15)
- Hero rows: class times wrapped ("19:0 / 0") at about 1036 to 1300 px; the time column is now `min-w` plus `whitespace-nowrap`. Verified by script at 1036, 1296, 1440 and 390: no wrapped times.
- "Path to harmony" section: no longer a giant heavy statement; two-column rhythm like the FAQ, definition first, then the dojo's own statement at a quiet display size (about 1.2 to 1.55 rem, normal weight).
- Footer: address, phone and email are small; added a Google Maps map. The map loads on one tap (button "Покажи картата"), because the embed sets Google cookies and sends the IP to Google; nothing is requested from Google before the tap (verified). A plain "Отвори в Google Maps" link is always shown. The privacy page now says this (BG and EN).
- Full `npm run qa`: ALL CHECKS PASSED.

## Design v2 part A (2026-10-15)
- Trigger: owner feedback that the site still reads as AI and should show longevity, tradition and seriousness. Three independent critics (slop-critic, aikido-teacher-critic, art director) diagnosed it; reconciled in docs/overnight/DESIGN-V2.md (before screenshots: shots/v2-before).
- Implemented (part A): tokens (paper #f3eee3, paper-deep #e9e1d1, card #faf7f0, sumi #1e1b22, indigo #1f3b5a for CTA and links, hanko #a8392b only for next-class marks and active nav), fonts Source Serif 4 + Source Sans 3 (Unbounded and Onest removed), monochrome treatment for all dojo photos, mounted plates with captions, double-rule chapter openers instead of eyebrows, a spacing scale and varied section rhythm, home rebuilt (flush hero sheet, printed timetable, numbered first-class list, centred statement, instructor imprint, ruled FAQ, paper-deep sign-up, typographic news, asymmetric gallery), header/footer colophon/forms/buttons restyled, map frame in the same monochrome.
- Decisions by the implementer: `locl` off for roman Cyrillic (Bulgarian cursive forms looked wrong in upright text; italic keeps them), italic as a second non-preloaded font instance, a documented ignore of detector rule SD1 for the hanko accent.
- Gates (its own run): qa ALL PASSED, contrast table recorded (body 14.7:1, ink-soft 8.2:1, indigo 9.9:1, hanko 5.5:1; wordmark pale blue about 1.9:1, a logo, unchanged).

## Design v2 part B (2026-10-15) and a repo note
- Part B: every inner page (BG and EN), news and post templates, 404, forms and remaining components brought to the v2 system: type-led heads with a double rule and optional mounted plate, ruled lists, posters on paper-deep mats (unfiltered), photographs monochrome on plates, text links instead of outlined buttons, OG images regenerated on paper with the monochrome photo, docs and skills updated (dojo/brand.md, dojo/photos.md, CLAUDE.md, brand/photos/schedule skills), cleanup of unused tokens, components and i18n keys; `font-display` renamed `font-serif`, font variables `--font-source-*`.
- Gates: `npm run qa` ALL CHECKS PASSED, 0 skipped; contrast script over all text nodes on 14 pages passes (lowest: ink-faint on paper 5.04, hanko 5.52); 200% text size passes on 14 pages at 1280, 1024 and 390. Known gap: at 200% text AND a 320px viewport, home, /програма, /free-training, /en and 404 still scroll sideways by 19 to 71 px (not required by the brief, listed as a follow-up).
- Repo note: the owner also runs a separate "redesign v3" effort (branch `redesign-v3`, own git worktree under the scratchpad, files in docs/redesign-v3/ and docs/redesign-v3-prompt.md). My earlier `git add -A` accidentally put those docs into commit 8c60789 on `main`; this commit stops tracking them again (files on disk untouched). From now on only explicit paths are staged. The two lines (v2 on main, v3 on its branch) diverge: the owner decides which to keep.
