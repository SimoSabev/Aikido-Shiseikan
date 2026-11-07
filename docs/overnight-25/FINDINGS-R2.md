# Round 2 findings (short form, triage in brackets)

## Visual critic (7.4/10)
- Several items repeat v3-era rules the owner replaced for v25 (2px radius, square photos, no waves on inner heads, no steps on home): [rejected: CLAUDE.md now records the owner's v25 decisions: photos 24px, same page-head entrance with the wave, the landing structure the owner approved].
- Home week drops Mon/Fri columns (compact rest days) while /програма shows them. [concept design, keep; compact rest days are deliberate on the landing]
- Hero facts at 390: next-class line visible after the visual fix; critic wants fewer facts. [owner-approved facts; keep]
- /новини: title clamp ends mid-word ("Айкид…"). [check the clamp; prefer full titles or clamp at word boundary via line-clamp only]
- /free-training: phone appears in head facts and in the call box; steps repeat. [keep: phone near the top was a round-1 ask; consider removing the side steps only if the form column looks empty]
- Footer columns unbalanced (5/4/3). [minor; check]
- Small grey hint under the week. [a11y agent checks contrast]

## Mobile conversion + parent (85/100 and 82/100, up from ~78%)
- Resolved: fold, no-JS form, phone near top, field attributes, error alerts, "Премахни".
- P0 "Кимоно не е нужно" is OWNER-CONFIRM (Q7) [already in QUESTIONS; keep the conservative default]
- P0 name field "Име" ambiguous for a parent → "Вашето име" / "Your name" (the age hint already says "на човека, който ще тренира"). [do]
- P1 kids minimum age 3 in the form check is unsourced → keep validation range (it is input sanity, not a published fact), Q12 in QUESTIONS.
- P2 .mbar box-shadow → remove (no shadows rule). [do]
- P2 privacy line looks like a third action → make it quieter text. [check]

## Aikido teacher (round 2)
- Resolved: kids/adults wording, footer label, pull-quote without quotation marks.
- P1 "гости от цял свят" still in sensei.ts and news-pages.ts → drop the guests clause; "the seminar was held in Varna". [do]
- AWA labels: teacher now prefers short labels; keep "AWA е основана" (round-1 clarity reason). [keep]
- keikogi/gi: keep "keikogi (training uniform)". [keep]
- P2 hakama neutral: "традиционни широки панталони с плисета, които част от практикуващите носят" / "worn by some practitioners". [do]
- P2 course list wording comes from the course post; keep unless unsourced. [check source]
- Admin: add EN description in notice singleton; docs/ADMIN.md: say "Create"/"Save" buttons, "Без тирета" → plain sentence, mark Pro as paid, section 7 renamed "За разработчика: включване на публикуването" with a note it is not for the owner, rename "Сутрешни стъпки", add "нищо не се губи". [do]

## Code review (round 2; tsc/eslint clean, no unused CSS, no file >400)
- H1 a fifth start time throws at build (HallWeek r1–r4 cap) → dynamic gridRow + --rows.
- H2 admin saves that break the build: empty date on a new post, drafts validated before filtering, schedule start/end not required → drafts skip validation; date required (write date into Wix posts or fallback); isRequired on times.
- M lead outcome defined in 3 places → one lead-outcome.ts; escapeHtml duplicated (posts.ts, PostPage) → one helper, options object for figureHtml; schedule validation only via JsonLd import → also run in next.config; "morning" only valid for adults (rule or hide); qa.mjs lacks post pages, CSP header and admin-404 assertions, hall reveals under reduced motion/no-JS; flows check that can never fail (line 105); dev server binds 0.0.0.0 with an unauthenticated local admin → "dev": "next dev -H 127.0.0.1".
- L restDays dead; leftover trim; strip regex x3 → helper; image-size `..` guard; YAML error without file name; booking-copy comment wrong (API name ≥2 → align API); heroWhen string slicing → kindLabel param; gallery sizes 450px on desktop; partner logos sizes 140px; CLAUDE.md "one IntersectionObserver leaf" stale; date ignored on Wix posts (say so).

## Security (round 2; no CRITICAL/HIGH; admin guard holds in every env combination)
- M1 post XSS: image alt with `"` → onerror; javascript:/data: links pass marked; CSP allows inline handlers → renderer allowlist for link/img URLs + attribute escaping; add `script-src-attr 'none'` to the public CSP (no built page uses on…= attributes). Admin token cookie readable by JS → consider admin on its own origin later (owner/dev decision, REPORT).
- M2 uploaded SVG in /media/posts runs script when opened → sandbox CSP header for /media/posts/*; build check: images must be raster under /media without "..".
- M3 dev admin open to the LAN → "dev": "next dev -H 127.0.0.1" (+ host check in dev).
- L KEYSTATIC_SECRET length ≥32 in adminEnabled; cover must match ^/media/...; figureHtml escapes alt itself; gallery markers balanced; images.localPatterns /media/**; trust x-forwarded-host only on Vercel; per-IP count inside the hourly cap; COOP optional.
- Dependencies: minimatch moderate via @keystatic/core (config patterns only; wait for upstream; no --force).

## Go-live gap audit (all 439 internal links 200, externals 200, 97/97)
- P0 privacy policy wrong: says email/last name collected, Google Maps in footer; no processors named (Resend, Vercel, OSM after click); date stale. [rewrite BG/EN]
- P0 lead delivery not configured (owner step).
- P1 404 page streams empty HTML (no lang/title/main without JS) → global-not-found (experimental flag) or fix; no error.tsx/global-error.tsx in v25 → add.
- P1 OG images: og.jpg has an ensō ring and blue tint (banned), BG og images are v2 style → regenerate in v25 look; EN versions; /сенсей and /контакти.
- P1 social links (Facebook group, Instagram) missing from visible site → footer and /контакти (Wix linked them; Q35 official?).
- P1 docs/ADMIN.md: rollback promote step; keys go to .env not .env.local; install App on repo; Запазване vs Save wording; failed build check in Vercel; phone photo EXIF/GPS + size; other editors as collaborators.
- P1 MIGRATION checklist reorder + missing owner steps (domain registrar/DNS at Wix?, TTL, TXT/MX, WAF on plan, failed-deploy alerts) + stale bits (/курс form, foundingDate, status date, new pages).
- P1 skills/agents/dojo/brand.md still describe v3.
- P2 CLAUDE.md stale bits (Phosphor, overnight path, admin in stack, media/v25), EN copy polish list, lang="bg" missing on /en/новини, lead-delivery `??`→`||`, .env.example lacks Keystatic names (we cannot edit .env*), README boilerplate, git gc, untracked concepts prompt, build folders ~780 MB.
- Content owner questions: parking, training in English, holidays, transport, entrance.

## Accessibility (axe on 34 URLs x 2 widths: only document-title on 404 and landmark-unique; keyboard, contrast over photos, reduced motion, 200% zoom pass)
- P0 mobile menu: Tab leaves the open menu into hidden page → inert on main/footer/#mbar while open (Header.tsx).
- P0 404 has no <title> → title in NotFoundView / metadata (with the 404 HTML fix from the go-live audit).
- P1 form field edges 1.33:1 → real 1px border ≥3:1 (booking.css).
- P1 forced colours: fields/buttons invisible, focus shadow removed → transparent borders/outline; pressed filter outline.
- P1 post video captions: check if the 19 s video has speech (owner) → track or note.
- P2 /програма hidden h2 equals h1 (landmark-unique) → rename "Тренировки по дни"; privacy section aria-label equals h1 → drop; decorative figures aria-hidden; "Изберете" link sr-only context; thank-you aria-labelledby; .falert role=alert + focus double → one; chosen-class live region outside hidden wrapper; map button name after load "Картата е заредена"; text spacing: .hw max-width / overflow-wrap at 320 privacy h1, hall week overflow 21px at 320, news h3 clamp cuts titles → remove clamp on h3; EN crumb "Home" min-width 44px.
