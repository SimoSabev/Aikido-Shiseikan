# Round 1 findings (short form, triage notes in brackets)

## Slop / visual critic
- P0 /контакти: hall photo leaves a dead right 40%; mini week duplicates /програма; Сб column tall bar. [owner asked for the hall section "максимално яко" with the live week: keep the week, fix the photo row and the bar]
- P0 home week: closed days at .74fr make the 5 class columns uneven. [check, equalise]
- P0 home 390 hero: three fact lines under the CTA push below the fold; drop the kit line. [check fold at 390]
- P1 page heads differ (home hero vs phead); /курс hero CTA duplicates the start CTA. [concept has it; consider]
- P1 /членове, privacy, 404: tall photo head for little content; use a short head without photo. [do]
- P1 /сенсей: photos alternate sides and differ in size. [owner saw it after the last fix and moved on; leave]
- P1 /програма groups repeat home cards and hours. [concept has it; keep but check]
- P1 /курс photo/text top alignment; step text widths. [do]
- P1 /новини: date size inconsistency, single thumbnail, long titles. [check against concept]
- P2 home teaser strip; band wave repeats; .week h3 size mismatch; section rhythm; map placeholder size and button style; sponsor logos mixed colour. [check]

## Parent critic (62/80, ship after fixes)
- P0 home fold: kids times not visible; next-class line cut at the fold. [add a kids line or keep facts within the fold at 390]
- P0 child age missing everywhere. [no invention: ask Q12; add "ask about your child's age by phone" line]
- P0 /free-training: call option below the form. [move a tel link near the top]
- P1 FAQ lacks "can I watch", "who leads the kids". [safe wording only; owner Q23 Q24 Q9]
- P1 prices: say prices are given by phone or at the first visit (confirmed default in open-questions). [do]
- P1 OWNER-CONFIRM lines still shipping: "Кимоно не е нужно", "безопасно падане". [list in QUESTIONS]
- P1 kids photo with an adult over a child on the floor (kids-ukemi-help?) may read as being held down. [consider another approved kids photo]
- P2 programa filter chips cut at 390 (scroll hint), hero tall at 390.

## Mobile conversion critic (47/60)
- P1 no-JS: form has no action, cannot submit. [add action/method + non-fetch redirect, or hide fields without JS]
- P1 Group and Class selects redundant. [hide Group when a class is chosen]
- P1 next-class line below the fold on home. [same as parent P0]
- P2 "Махни" → "Премахни"; reassurance line under the button (only confirmed wording).

## Aikido teacher critic (no P0)
- P1 news-pages.ts:85/95 "Всяко лято" unconfirmed (Q17) → drop "every summer".
- P1 sensei.ts:54/101 "гости от цял свят"/"годишния" → the June 2026 seminar welcomed Shihan Sato (and guests), no "yearly".
- P1 sensei.ts:42/89 pull-quote reads as Sensei's words → remove quotation marks / present as description; align the "без състезания" quote BG/EN with the FAQ wording.
- P1 pages.ts "самозащита" meta is Wix-locked → QUESTIONS only.
- P2 hakama definition, glossary add доджо/шихан, rei wording; AWA labels "AWA е основана"/"Основател на AWA"; "keikogi" in EN instead of "gi"; course-page "контрол на ставите", "как да се отстъпи от атаката"; rank styling one form "VI дан Айкикай"; footer "Вход за членове" vs page saying no login → "За членовете". [do all except the owner-approved band heading "Ще се видим на татамито!", keep]
- Sato photo/rank publish permission Q10 → QUESTIONS.

## Adult beginner critic (77/100, no P0)
- P1 landing.ts:88/153 kids card "приятелска и подкрепяща среда" unsourced → use the 2025 post wording "активна и забавна среда" (check dojo/ source).
- P1 landing.ts:95 adults card "за поддържане на форма и техника" implies fitness needed → confirmed wording about no experience needed, coordination/flexibility (check source).
- P1 adults card photo is a throw in hakama → use the wrist-hold practice photo (adults-wrist-grab) if allowed by photos.md.
- P1 fitness/age FAQ hidden below the form → consider opening the first FAQ or linking from steps.
- P2 "Избери" (ти) → "Изберете" everywhere; explain "Смесена (деца и възрастни)" in the hero line; address near the form.

## Security review (no CRITICAL/HIGH; npm audit --omit=dev clean)
- Delivery: without RESEND_API_KEY or LEAD_WEBHOOK_URL every lead returns 502 → QUESTIONS/go-live (owner provisions Resend).
- M1 CSP: ship static-friendly policy (script-src 'self' 'unsafe-inline'; frame-src openstreetmap; object-src none; base-uri self; form-action self; frame-ancestors self; upgrade-insecure-requests), production only, Report-Only first? [Implement as enforcing after testing every page incl. map click; no reporting endpoint means Report-Only gives nothing on a static site we cannot watch → enforce after local test]
- M2 rate limit per instance → Vercel WAF rule (owner step) + global hourly cap in code.
- M3 Origin/Content-Type check on /api/lead.
- L: content-length cap 10k → 413; stricter email regex; fetch timeouts + https webhook; poweredByHeader false; HSTS; iframe sandbox + lazy; fly-ticket http link → https if works; npm audit fix (dev only, no --force).

## Motion review (no P0)
- P1 .kz mask-position infinite repaint → keep the owner-chosen kanze-mizu but make it transform-based and pause when off-screen (or slow static).
- P1 hero letters animate filter:blur, settle ~1.5s → remove blur, .7s, 35ms stagger; hero photo 1.1s.
- P1 page-head entrance: owner asked for "the same animation" on all page heads → keep, but shorten (photo zoom .8s, words ≤.45s).
- P1 view transition dip: old fade .26 then new .62 + translate → old none, new fade .3, no translate.
- P1 Reveals rvr never removed → remove in effect cleanup.
- P2 hall reveal timings .7/.9 + failsafe img transform none; hall card stagger delay lingers; filter rise cancel stacking; .mbar .35s; .top box-shadow transition → pseudo opacity; plain :active press on phones; .g-ph img hover .5s; print.css cover .hv and .h-hrs.

## SEO guard (PASS, nothing Wix-derived changed)
- P1 post OG image = portrait cover → fall back to /media/brand/og.jpg when not landscape; add width/height to og images.
- P1 JSON-LD foundingDate 1995 is OWNER-CONFIRM → omit.
- P2 Person for Sensei (confirmed facts only), BreadcrumbList on non-home pages, optional og image for /сенсей; /contact redirect retarget → QUESTIONS.

## Code review (tsc/eslint clean, no file >400 lines; WARNING: 2 HIGH)
- H1 duplicated Sofia clock + next-class search (hall-time.ts vs schedule.ts) → one source in schedule.ts.
- H2 /програма heading skip h1→h3 (Week day h3 without h2) → sr-only h2 + aria-labelledby.
- M reveal mechanisms twice (Reveals + HallReveals) → unify; dead CSS (.adm*, .picker, .sr-file, .mdhelp, .dlist, .dempty, .ndraft, .prev-post, .ph-h, .pnote, .nf-next, .nlist, .hrs, .brief) → delete; kinds labels in i18n and weekCopy → one source (content/week.ts); BG weekday lowercase rule x4 → helper; two date formatters → one; .mk ternary x4 → Mark component; HomeGroups/ScheduleGroups near-identical → GroupCard; two root layouts duplicate → RootShell; FIRST_PLANE constant x2; PageHead inline HOME copy; BookingForm hardcoded EN honeypot heading; rename use-sofia-minute.
- L HallMap pin svg → Icon; iframe focus behaviour; main outline style → css; menu CTA aria-current; stale "concept 25"/"v3" comments; r1–r4 guard; FilteredWeek magic numbers; stray file "(locale" (hook); folder names v25 → ui/styles (optional, skip: churn).

## Performance (Lighthouse; mobile 80–91, desktop 99–100, a11y 98–100; Best Practices 81 only due to Kaspersky's http script locally)
- P0 post body images raw from /media/wix (up to 3 MB PNG per post) → figureHtml srcset via /_next/image with deviceSizes ≤ natural width + sizes; poster covers eager → check.
- P1 8 font preloads delay hero → drop Fira 500 (move rules to 400/600) and preload:false for Montserrat.
- P1 header logo preloaded at 240×269 → width 61 height 68, no preload; footer same.
- P1 .kz mask animation repaint (same as motion) ; hero blur.
- P1 /контакти CLS 0.02 from HallNow inserted after hydration → reserve height.
- P2 group photos sizes calc(100vw - 40px); per-page CSS split (skip, small gain); next/dynamic BookingForm/HallMap/FilteredWeek; /media cache longer (immutable for /media/wix and /media/v25); footer prefetch false.
