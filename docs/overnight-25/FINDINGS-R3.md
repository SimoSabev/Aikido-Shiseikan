# Round 3 findings (short form, triage in brackets)

## Visual critic (7.5/10, no P0)
- 404 head is flat blue without a photo. [deliberate: round 1 asked for short heads on content-light pages; keep, but check the empty right half of the link list]
- Home week: compact rest days and today's tinted column are the concept's design. [keep; checked the crop, it reads fine]
- Hero facts look small in the full-page shot. [CSS is 17px; screenshot scale; keep]
- P2 polish: teaser h3 size, text-wrap balance on headings, global error page without logo, share-image subtitle too small (24px+ at 1200), /курс head crop and breadcrumb spacing, footer link columns uneven. [batch into one polish task]

## Beginner and parent (84/100 beginner, was 77; 81/100 parent, was 62/80)
- Resolved: kids/adults copy, calmer photos, "Изберете", mixed class explained, next class above the fold, call line in the form head, prices line, "Премахни".
- P1 FAQ on /free-training: put the fitness question first and open it by default. [do]
- P1 kids card on home without times: add "Вторник и четвъртък, 19:00 до 20:00" from schedule data (not hardcoded). [do, from schedule.json]
- P2 "Виж програмата" → "Вижте програмата"; "Премахни" → "Премахнете"; address under the call box near the form. [do]
- P2 hero kit line cut at the fold at 390. [acceptable, below fold is fine]

## Adversarial verification (every claim tested on the running build)
- Verified: CSP/COOP/HSTS, sandboxed uploads, admin 404s, all /api/lead guards, no-JS 303 fragments and :target blocks, ~30 hostile markdown cases neutralised, 404s with lang/title/main/h1, menu focus containment, field contrast, heading order, axe 0 on 7 pages x 2 widths, post images via optimizer, CLS 0 on /контакти, no Fira 500, privacy text, socials, no em dashes or „семейн“, 97/97 + 4/4, canonical/hreflang, JSON-LD without foundingDate, og images, admin env + secret, dev on 127.0.0.1, drafts, ?slot= everywhere.
- Partly: the seminar post's own Wix excerpt (also its meta description, Wix-locked) still says „гости от цял свят на годишния“ on news list pages. [owner question; it is the dojo's own post text]
- P2: raw (unencoded) UTF-8 path returns 500 on local next start (browsers encode; check on Vercel preview) → go-live checklist; API still accepts lastName/email though the form and privacy policy no longer do → remove; rate limit trusts x-real-ip/x-forwarded-for off Vercel → read only when VERCEL; hourly cap exhaustible by six addresses → WAF rule required at go-live; honeypot label English on BG pages → neutral.
- Note: flows.mjs posts filled leads; locally every delivery returned 502, so no lead was ever sent anywhere tonight.

## Lighthouse round 3 (mobile; desktop 99–100; Best Practices 100 and Accessibility 100 everywhere)
- / 85→90, "30 години" post 80→88 (LCP 5.2→3.8 s, 1077→494 KB), /контакти CLS 0.02→0, other pages ±1; observed LCP 0.24–0.28 s (simulated 3.5 s is CPU-bound JS evaluation).
- Regression: /новини CLS 0.12 at 412–430px, because the long title rewraps when Montserrat (no longer preloaded) arrives → fixed: Montserrat preloaded again (ce93b14). Re-measure in the final check.
- Not done (small gains, risk to no-JS): inline CSS, splitting the client chunk, content-visibility on galleries.
