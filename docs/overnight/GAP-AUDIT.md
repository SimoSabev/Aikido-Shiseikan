# Gap audit against the master checklist (final state)

Re-audit of the finished overnight build, 2026-10-14. The checklist is the 73 rows of the baseline audit (commit `c06ee59` plus harness `914452f`), same sections A to K, same order.

Statuses: **done**, **partial** (something real ships, the rest is listed under Remaining), **needs-owner** (cannot be finished without the dojo, with the question number from `dojo/open-questions.md`), **missing** (nothing ships). No row is `missing`.

Basis. Every status below comes from reading the code and files today. Runtime facts (Lighthouse, 200% text size, `npm run qa` overflow at 7 widths, `verify-urls` 97/97, JSON-LD parsing, motion frames) come from `docs/overnight/LOG.md` and were not re-run in this read-only pass. One claim was re-verified directly: hover gating. In the built CSS (`.next/static/chunks/2ue8mgxu-dxvc.css`) every `:hover` rule sits inside one of two `@media (hover:hover)` blocks (parsed, none outside; `grep -c "hover:hover"` prints 1 only because the file is one minified line), and `globals.css` and `motion.css` contain no raw `:hover` rules. Contrast pairs were computed from the tokens in `globals.css`.

## Design v2 (2026-10-15, requested by the owner)
The whole site was restyled after this audit (paper, ink, seal; `docs/overnight/DESIGN-V2.md`, `dojo/brand.md`): new tokens and fonts, monochrome photographs on mounted plates, type-led inner pages, no secondary buttons (text links), the CTA button only in header, hero, forms and mobile bar, plus one text link ending each inner page. No row changed status. Where an Evidence cell names old pieces (a button in `NotFoundView.tsx` or `PostPage.tsx`, the photo band of `PageHero`, `NewsList` covers), read it as the same requirement met by the v2 component: the 404 and posts now end in a text link (`FreeClassLink`), `PageHero` is a type head with an optional plate, and the news list has no thumbnails.

## Summary

| Section | Rows | done | partial | needs-owner | missing |
|---|---|---|---|---|---|
| A. Clarity and conversion | 12 | 6 | 2 | 4 | 0 |
| B. Trust and credibility | 8 | 2 | 3 | 3 | 0 |
| C. Content and structure | 11 | 6 | 2 | 3 | 0 |
| D. Local SEO | 8 | 7 | 1 | 0 | 0 |
| E. Design system and readability | 5 | 5 | 0 | 0 | 0 |
| F. Motion | 4 | 4 | 0 | 0 | 0 |
| G. Mobile and native feel | 3 | 3 | 0 | 0 | 0 |
| H. Accessibility | 4 | 3 | 1 | 0 | 0 |
| I. Performance | 4 | 4 | 0 | 0 | 0 |
| J. Security and ops | 5 | 5 | 0 | 0 | 0 |
| K. Things owners forget | 9 | 2 | 2 | 5 | 0 |
| **Total** | **73** | **47** | **11** | **15** | **0** |

## A. Clarity and conversion
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| Hero states offer, place, action; real next classes book in one tap | done | `src/components/home/Hero.tsx`: H1 "Първата тренировка е безплатна", kicker "Шисейкан Айкидо Доджо, Варна", one button to `#zapishi-se`, phone link; `NextClassRows.tsx`: one row per audience, each links to `/free-training?slot=`, read by `LeadForm.tsx` | none |
| One CTA label, same everywhere | done | `d.cta.freeClass` ("Запиши се безплатно", `src/lib/i18n.ts`) in `Header.tsx`, `Hero.tsx`, `FirstClassSteps.tsx`, `MobileActionBar.tsx`, `Footer.tsx`, `NotFoundView.tsx`, `PostPage.tsx` and the free-class form submit. The course form says "Запиши се за курса" on purpose (a different request) | none |
| Sticky mobile bar (call + book) that never covers forms | done | `MobileActionBar.tsx`: IntersectionObserver only; appears after `[data-hero-cta]` leaves view, hides while `#zapishi-se` or any `form` is in view, never renders on `/free-training` and `/курс` (`FORM_PAGES`), `inert` when hidden, safe-area padding; footer reserves space under it | none |
| "What happens at your first class" | partial | `FirstClassSteps.tsx` (4 steps, one real photo each) on home and `/free-training`, plus the points list beside the form. Only lines marked confirmed in `dojo/first-class.md` are used | Not shown because all DRAFT: arrival time, who meets you, that you may just watch, what happens after, house rules. Needs Q14, Q23, Q9, Q21, Q30 |
| FAQ section (+ FAQPage JSON-LD only if real) | done | `src/content/faq.ts`: 6 confirmed Q&A in BG and EN, rendered by `home/FaqSection.tsx` on `/` and `/free-training`; `JsonLd.tsx` `faqPage()` emits FAQPage only for `kind === "free-training"` (BG and EN) from the same list. Home FAQ is deliberately not marked up | More questions (price, ages, belts) only after Q2, Q12, Q29 |
| Parent objection handling (safety, instructor, group size, discipline, communication) | partial | `FirstTimeHelp.tsx` `ParentsBlock` on `/free-training` (kids times from the timetable, Sensei Getov VI Dan, no-competition wording, free first class, phone for age, watching and safety); FAQ on home and `/free-training` | Group size, ages, safety statement, can parents watch, insurance are owner facts: Q12, Q16, Q23, Q24, Q40 |
| Pricing transparency | needs-owner (Q2, Q3) | No price anywhere on the site; no price in meta text or JSON-LD (correct) | Q2 adult prices, Q3 kids prices; also Q1 terms, Q4 discounts, Q5 payment, Q6 course price |
| Lead form: minimal fields, inline success, no dead ends, preselected class | done | `LeadForm.tsx`: required name, phone, age (free class) or email (course), last name optional; `autoComplete`, `inputMode`, 16px inputs, honeypot, `role="status"` and `role="alert"` with focus moved to the outcome, typed values kept on error, phone link in the error; `route.ts` validates, caps and strips control characters; scripted checks PASS (LOG P7) | none |
| Form delivery by email | needs-owner (Q28) | `src/lib/lead-delivery.ts` supports Resend or a webhook and throws when neither is set; `.env.example` names the variables; steps in `docs/MIGRATION.md` section 6. Today every submission ends in the error message with the phone number | Provision Resend (verified domain, key) or a webhook. Q28 asks the controller and whether Resend is used. Launch blocker, not a design gap |
| Viber / WhatsApp / Messenger deep links | needs-owner (Q31) | Phone and email only; nothing invented | Q31 (and Q35 for official social channels) |
| Click-to-call everywhere; address opens Google Maps | done | `tel:` in `Hero.tsx`, `MobileActionBar.tsx`, `SignUpBand.tsx`, `FindUs.tsx`, `ContactCard.tsx`, `Footer.tsx`, `LeadForm.tsx` (error), `NotFoundView.tsx`, `CoursePage.tsx`, `FreeTrainingPage.tsx`, `EventsPage.tsx`, `NewsList.tsx` (empty state); `dojo.mapsUrl` in `Footer.tsx`, `FindUs.tsx` (schedule, free-training), `ContactCard.tsx` (course, members) | none (the events page has no address block to link) |
| Add-to-calendar (.ics) after booking | needs-owner (Q48) | Deliberately not built: the form requests a class, the dojo calls back to agree a day (`FirstClassSteps` step 1, FAQ "book") | Q48. Build only if the dojo confirms the slot itself |

## B. Trust and credibility
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| Instructor section (Sensei Todor Getov, 6th Dan) | partial | `home/Instructor.tsx`: name, "VI Дан Айкикай, главен инструктор", founder and practising since 1990, AWA member (sourced lines only); photo is `kids-group-sensei` (children's group, not a portrait) | No lineage, no other instructors, no portrait. Q8, Q9, Q45 (portrait), Q46 (consent for the children in the photo) |
| Affiliation AWA, Sato connection, seminars | partial | AWA: home Instructor text, `Footer.tsx`, JSON-LD `memberOf`. Sato and Sakanashi with ranks on `/webinar-registration` (`SeminarsPage.tsx`, post wording only). Sato is not on the home page | Q10 (permission to name them), Q41 (may the site say "Aikikai" and "member of AWA", certificate or letter) |
| "Since 1995 / 30 years" consistent | needs-owner (Q43, Q44) | Visible pages claim no years of the dojo (`home.ts` header comment, stat strip removed). Only machine-readable and post text remain: JSON-LD `foundingDate` "1995" from `site.ts` `foundedYear` (flagged), post title "30 години Шисейкан Айкидо Доджо" | Q43 founding year, Q44 "над 35 години" and the "30" wording. If Q43 stays open, `foundingDate` is the one place an unconfirmed year is published |
| Real testimonials | needs-owner (Q36) | None exist, none shown | Q36 |
| Google reviews linked or summarised | needs-owner (Q37) | No profile link, no `aggregateRating` (correct) | Q37, and Q32 (does a profile exist) |
| Sponsors and partners in colour | done | `pages/SponsorsPage.tsx`: nine colour logos in equal `aspect-[3/2]` boxes, alt "Лого на ...", `rel="noopener noreferrer sponsored"`, intro sourced from the 2026 seminar post | Q42 (permission and currency of the list) does not change the page |
| Gallery of real classes | done | `home/Gallery.tsx`: five wide shots (`seminar-group-2`, `kids-class-wide`, `adults-throw-1`, `adults-hakama-throw`, `adults-wrist-grab`), all USE or USE-GALLERY-ONLY in `dojo/photos.md`; `kids-parents-group` is no longer used anywhere in `src` (only registered in `content/photos.ts`); BG and EN alt text | Q46 still applies to any child visible in the wide shots |
| Media mentions and seminar history | partial | `/webinar-registration` lists the seminar and camp posts with their own published dates; the featured 2026 summer seminar block | No history timeline block (`dojo/history.md` has confirmed 2024 to 2026 entries). No media mentions exist in any source. Pre-2024 history needs Q43 |

## C. Content and structure
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| Page per audience (kids by age, adults, family, beginners) | partial | URLs are frozen, so audiences are blocks: `home/ScheduleSection.tsx` (`#deca`, `#vazrastni`, `#semeyno`), `pages/AudienceBlocks.tsx` on `/програма` with times from `schedule.ts`; beginners on `/курс` and `/free-training` | Ages per group are not printed. Q12, Q13 |
| Schedule readable at a glance, colour-coded, every block bookable | done | `WeekSchedule.tsx`: four kinds, colour plus text label, day cards on phones, 7-column grid from 768px, each block links to `/free-training?slot=` | Q11 only if the timetable itself changed |
| Holidays and summer changes | needs-owner (Q15) | Nothing on site. The mechanism is ready: `src/content/notice.ts` + `NoticeBanner.tsx` | Q15 content |
| "What is aikido" explainer | done | `home/PathStatement.tsx` (O'Sensei definition, no competition, harmony) and, on `/free-training`, `FirstTimeHelp.tsx` `AikidoWords`: a plain-language paragraph (basics, partner training, safe falling) and a six-word glossary (доджо, татами, сенсей, укеми, сейза, кимоно), BG and EN | none |
| Belt and grade system, exam rhythm | needs-owner (Q29) | Nothing on site except "дан степени в AWA" in the sourced rank | Q29, Q7 (grading fee) |
| Etiquette and dojo rules basics | needs-owner (Q30) | `dojo/first-class.md` has no confirmed etiquette line; every rule line is DRAFT, so nothing is published | Q30, Q21 |
| Seminars, camps, events list | done | `pages/SeminarsPage.tsx` (posts filtered by the `seminari` category or the words семинар/лагер, each with its date); `pages/EventsPage.tsx` honest empty state; no Event JSON-LD because the June 2026 camp is past | Q17 for the next camp (Event JSON-LD after that) |
| News with SEO topics plan | partial | Nine posts; the topic plan is in `dojo/seo.md` ("Local content plan", six topics) | No new post written. Each needs confirmed facts (Q14, Q12, Q10) before writing |
| `/членове` clarified | done | `pages/MembersPage.tsx` says there is no sign-in, links to schedule, news and contact | Q50 only decides whether a members area is ever wanted |
| Privacy policy; cookie notice only if cookies | done | `pages/PrivacyPage.tsx` (BG and EN) says no cookies are set; `grep` finds no `document.cookie`, `localStorage`, analytics or tag code in `src` | Text is flagged "review with the dojo" (Q28); retention, controller and Resend are theirs to confirm |
| Complete EN mirror | done | `src/content/pages.ts`: every page has `both` locales except the `seminari` category; each page component carries a full `copy.en` (home, schedule, course, free-training, news, sponsors, members, events, seminars, privacy, 404); posts stay BG-only (Wix served 404, `/en/post/*` redirects) | none |

## D. Local SEO
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| JSON-LD SportsActivityLocation/SportsClub | partial | `JsonLd.tsx` `dojoEntity()` on `/` and `/програма`: name, `@id`, address, geo, `hasMap`, telephone, email, sport, `memberOf`, `founder`, `sameAs` (Facebook group, Instagram), hours derived from `schedule.ts`; `WebPage` elsewhere; no `priceRange`, `aggregateRating` (correct) | Output includes unconfirmed values: `foundingDate` 1995 (Q43), geo pin (Q22), `sameAs` official status (Q35) |
| Breadcrumb and BlogPosting valid | done | `JsonLd.tsx`: BlogPosting + BreadcrumbList on all nine posts; JSON-LD parsed on 12 key pages (LOG P7) | Not run through Google's Rich Results Test (needs the deployed URL) |
| Sitemap with hreflang, robots, canonical, 308 | done | `lib/seo.ts` (canonical, `bg-BG`, `en-US`, `x-default`), `app/sitemap.ts` (alternates, posts, noindex excluded), `app/robots.ts`, redirects `permanent: true` (308) in `next.config.ts`; `verify-urls` 97/97 (LOG P5c, P7) | Re-run `node scripts/verify-urls.mjs` against production after DNS |
| OG/Twitter image per key page | done | `src/content/og.ts` + `lib/routes.ts`: BG `/`, `/програма`, `/курс`, `/free-training`, `/новини` use `public/media/og/*.jpg` (1200x630, `scripts/make-og.py`); all other pages and all EN pages use `/media/brand/og.jpg` because the strip carries a Bulgarian tagline | none |
| Google Business Profile checklist (doc) | done | `dojo/seo.md` "Google Business Profile checklist" (10 points); pointer in `docs/MIGRATION.md` section 8.3 and the go-live list | Whether a profile exists and access: Q32 (owner task) |
| NAP identical site / footer / schema | done | One `dojo` object in `src/lib/site.ts`, used by `Footer.tsx`, `FindUs.tsx`, `ContactCard.tsx`, `SignUpBand.tsx`, `JsonLd.tsx`; `grep` finds the phone, street and email only in `site.ts` (outside posts) | Two older posts still print the abv.bg email (Q33) |
| Internal links home to audience pages to schedule to form | done | Hero rows and schedule blocks to `/free-training?slot=`; `ScheduleSection` anchors and "Виж програмата" to `/програма`; `SchedulePage` CTA; `AudienceBlocks`; header and footer nav | none |
| Image alt text in Bulgarian | done | Every `Photo` has BG (EN on `/en`) alt; all 21 images in post markdown have alt, none empty; logos, the mark plate and news covers are decorative (`alt=""`) with the title beside them | none |

## E. Design system and readability
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| Type scale, rhythm, section spacing with variation | done | `globals.css` tokens `text-hero/h1/h2/h3/lead` (clamp); spacing steps `--section`, 1.15x (`PathStatement`), 0.8x (`Gallery`), inner pages `py-14 md:py-20`; washi, white and indigo grounds alternate | none |
| One radius/shadow/icon/accent | done | `--radius-s/m/l` 2px and 4px, ring borders instead of shadows, one Phosphor icon set, one action blue (`--cta`) and one indigo (`--ai`) | none |
| Focus states, hover gated to pointers, press feedback | done | Global `:focus-visible` outline with on-dark variants (`globals.css`); press feedback `active:scale-[0.97]` (`ui.ts`) and `[0.98]` on rows; hover gating verified in the built CSS (see Basis) | none |
| Empty, loading, error states (news, form, images) | done | `news/NewsList.tsx` `Empty` (message, phone, links); mark plate for posts without a cover; `NotFoundView.tsx` reachable for unknown paths; `LeadForm.tsx` pending, success, error and rate-limit messages. Pages are static, no loading state needed | none |
| Print styles for schedule | done | `@media print` in `globals.css`: plain black-on-white grid, header, footer, forms, photos and buttons hidden, reveals forced visible | none |

## F. Motion
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| Hero entrance slow, big, once | done | `src/app/motion.css` `.hero-*`: veil 1.65s, photo settle 1.8s, three masked headline lines, sub, button, rows; `backwards` fill so the natural style is the final style; frames at 150 to 1800 ms in `docs/overnight/shots/motion/` (LOG P6, P7) | none |
| Scroll reveals subtle; ink-fill subtle | done | `motion/Reveal.tsx` (server) + `RevealObserver.tsx`: 450ms, 8px, once per block, one IntersectionObserver, 3s failsafe; schedule ink fill is a 400ms clip-path on the tint layer only | none |
| Mobile menu and form outcome short enter transitions | done | Menu 200ms (`.mobile-nav`), skipped when the toggle is keyboard-focused (`:root:has(header button:focus-visible)` in `motion.css`); form outcome `enter-up` 0.28s and `enter-fade` 0.2s | none |
| Reduced-motion and no-JS final states; nothing animates layout | done | All motion sits under `prefers-reduced-motion: no-preference` and `scripting: enabled`; only transform, opacity, clip-path animate (no `transition-all`, no width or height transitions in `src`); `qa` reduced-motion and no-JS checks PASS (LOG P7); form scroll respects reduced motion | none |

## G. Mobile and native feel
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| `viewport-fit=cover`, safe areas, light theme-color, 16px inputs, inputMode/autocomplete | done | `app/(bg)/layout.tsx` and `(en)/layout.tsx`: `viewportFit: "cover"`, `themeColor: #f4f7f9`; `MobileActionBar.tsx` and `Footer.tsx` use `env(safe-area-inset-bottom)`; `LeadForm.tsx` `text-base` inputs, `tel`/`email`/numeric `inputMode`, autocomplete tokens | none |
| Tap targets 44px, `touch-action`, `overscroll-contain` on menu | done | Buttons `min-h-11` to `min-h-14` (`ui.ts`); header toggle and language switch `h-11`; footer links `min-h-11`; inline phone links padded to about 44px; `touch-action: manipulation` on links and buttons (`globals.css`); menu `overscroll-contain`, body scroll locked, page behind `inert` (`Header.tsx`). Lighthouse accessibility 100 on three pages (LOG P7) | No automated tap-target script in `qa.mjs` |
| No horizontal scroll at 320; Cyrillic overflow | done | `qa.mjs` overflow check at 320, 375, 390, 768, 1024, 1440, 1920 on 7 pages including `/en`: PASS (LOG P7); `overflow-wrap: break-word` and `.grid > * { min-width: 0 }` in `globals.css`; 200% text size (Chrome `defaultFontSize` 32) passes at 1280, 1024, 390 on key pages | none |

## H. Accessibility
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| Contrast AA incl. text over photos | done | No text sits on a photo: the hero copy is on a solid washi panel, inner pages put the title under the photo band. Computed from tokens: ink 16:1, ink-soft 7.6 on washi-2, ink-faint 4.9 on washi-2 and 5.8 on white, white on indigo 6.8, white/90 on indigo 5.8, white on action blue 4.85, error red on its tint 4.8. Lighthouse accessibility 100 on `/`, `/програма`, `/free-training` | Automated run covers only those three pages |
| Landmarks, skip link, one H1, logical headings | done | `SiteShell.tsx` skip link to `#main` (`tabIndex -1`), header, labelled navs, `address`, footer; one H1 per page (`Hero.tsx`, `PageHero.tsx`, `PostPage.tsx`; LOG P7 check); h1, h2, h3 order in the home sections | none |
| Form labels, errors announced, focus management | done | `LeadForm.tsx`: labels wrap inputs, `required`, `role="alert"` and `role="status"` with `tabIndex -1` and focus moved; keyboard-only submit PASS (LOG P7) | none |
| `lang` for BG/EN fragments; alt text; video captions | partial | `<html lang>` bg and en; BG fragments on EN pages are `lang="bg"` in `news/NewsList.tsx`; alt text done (see D). Gaps: `news/NewsCards.tsx` prints BG post titles and summaries on the `/en` home with no `lang="bg"`; the course video `public/media/video/kurs-za-nachinaeshti-2024.mp4` has an audio track (aac, mean about -18 dB) and `PostPage.tsx` offers no captions or transcript | Add `lang="bg"` in `NewsCards.tsx`. Someone must listen to the 19 s clip; if it is speech, add a WebVTT track or a transcript. Both closable without the owner |

## I. Performance
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| LCP hero `priority` + correct `sizes` | done | `Hero.tsx`: `priority`, `fetchPriority="high"`, `sizes="(min-width: 1024px) 120vw, 100vw"` (matches the 120% desktop layer); `PageHero.tsx` `priority`, `sizes="100vw"`. Lighthouse mobile local: LCP image TTFB 11 ms, render delay 138 ms; Performance 79 home, 88 schedule and free-training (local server sends uncompressed HTML, antivirus injects a script) | Production score on https with gzip is unmeasured (not deployed) |
| AVIF/WebP, fonts via next/font, 2 families | done | `next.config.ts` `formats: ["image/avif","image/webp"]`; `app/fonts.ts`: Unbounded and Onest only, `display: swap`, latin and cyrillic subsets | none |
| Client JS only on interactive leaves | done | Only six client components: `Header`, `LeadForm`, `MobileActionBar`, `NextClassChip`, `NextClassRows`, `RevealObserver`; `Reveal.tsx` is a server component; the `motion` dependency is gone from `package.json` | none |
| Cache headers for `/media`; video preload none + poster | done | `next.config.ts`: `/media/:path*` `max-age=86400, stale-while-revalidate=604800` (kept short on purpose, file names are not hashed); `PostPage.tsx` video `preload="none"`, `poster` = cover, 3.5 MB file | none |

## J. Security and ops
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| Form: honeypot, rate limit, validation, control chars stripped, no secrets in client | done | `src/app/api/lead/route.ts`: honeypot, 5 requests per 10 min per IP, trim and length caps, `\u0000-\u001f` stripped, phone, email and age validation, slot whitelisted; `lead-delivery.ts` is `server-only`; escaped HTML in the email | Rate limit is per instance (best effort), noted in code |
| `.env.example` with names only | done | `/.env.example`: `RESEND_API_KEY`, `LEAD_FROM_EMAIL`, `LEAD_TO_EMAIL`, `LEAD_WEBHOOK_URL`, no values | none |
| Security headers; CSP proposal documented | done | `next.config.ts`: nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy; `docs/MIGRATION.md` section 8.1: Report-Only CSP with rollout steps | Enabling it is a deploy decision, deliberately not on |
| Go-live checklist updated | done | `docs/MIGRATION.md` section 6: Resend and DNS (SPF, DKIM), `verify-urls` on production, Search Console, Bing, redirect check, GBP update, analytics and CSP decisions | none |
| Analytics proposal (cookieless), document only | done | `docs/MIGRATION.md` section 8.2 (cookieless tool, four conversion events, privacy page must name the tool) | Owner approval |

## K. Things owners forget
| Item | Status | Evidence | Remaining |
|---|---|---|---|
| "How to find us" block (entrance photo, floor, parking, transport) | partial | `FindUs.tsx` on `/програма` and `/free-training`: address with hall name and floor, map link, phone, "call if unsure". Nothing about entrance, parking or transport is printed | Q18 (entrance, lift, photo, postal code), Q19, Q20, Q22 |
| Summer/holiday schedule, school holidays | needs-owner (Q15) | Nothing printed; banner mechanism ready | Q15 |
| Gift vouchers, family discounts, corporate and women's self-defence | needs-owner (Q4) | No source mentions vouchers, corporate or women-only classes; nothing shown | Q4 covers family discounts only. No question exists for vouchers, corporate or women's self-defence: add one to `dojo/open-questions.md` |
| Children's safeguarding statement | needs-owner (Q24) | DRAFT only in `dojo/policies.md` section 2; the site makes no safeguarding promise | Q24, Q27 (photo consent rule), Q40 |
| What to bring for kids | partial | Generic "спортен екип, кимоно не е нужно" in the hero, steps, FAQ and mobile menu | Kids list (water, no jewellery, trimmed nails) is DRAFT: Q30, Q21 |
| Insurance / medical clearance | needs-owner (Q40) | Nothing claimed | Q40, Q26 |
| Class-cancelled / instructor-on-holiday banner from one content file | done | `src/content/notice.ts` (`null` = off, edit instructions in the file), `NoticeBanner.tsx` mounted in `SiteShell.tsx`, `--notice-h` offsets the fixed header, `main`, scroll padding and the mobile menu height; hidden in print | Currently `null`, so no recorded test rendered it with real text; check once with a sample value before relying on it |
| "Already trained elsewhere? Welcome" recruitment angle | done | `TrainedElsewhere.tsx` on `/програма` (inside `FindUs`) and `/курс`; phone link, no rank-recognition promise | Q49 only if the dojo wants to say more |
| Social proof in numbers | needs-owner (Q38) | No numbers on the site (stat strip removed). "9 classes a week" is derivable from `schedule.ts` but not shown | Q38 (student count, "50+ dojos in AWA", "9 a week") |

## Closable without the owner but still open

None. Closed after the re-audit, in the last pass of the night:
1. `NewsCards.tsx` now sets `lang="bg"` on Bulgarian post titles and summaries shown on `/en`.
2. The mobile menu enter transition is skipped on keyboard activation (`motion.css`).
3. Parents block built from confirmed lines (`ParentsBlock`); the rest is owner-only (see the partial row above).
4. Plain-language "what is aikido" paragraph and beginner glossary (`AikidoWords`).
5. The seminars page lists the dated posts; a separate hand-written timeline would duplicate `dojo/history.md`, so it was not added.
6. The course video has an audio track and cannot be checked for speech here: needs-owner, new question Q52 (captions or transcript once the dojo says what is spoken).
7. Doc drift fixed: `src/content/faq.ts` comment, `docs/MIGRATION.md` section 5 items 2 and 3, `dojo/open-questions.md` count, `docs/overnight/QUESTIONS.md` range.
8. New question Q51 (vouchers, corporate classes, women-only self-defence).
9. Optional "9 тренировки седмично" proof number was left out on purpose: the owner banned stat strips.

Also fixed from the independent code review: the mobile menu could leave the page frozen when the window was widened past `xl` (now closes), the action bar observer reads the latest entry, EN weekday casing, no-JS phone notice in the lead form, prefetch off on the sponsors post link, dead code removed.

## Top 10 owner questions by impact

From `dojo/open-questions.md`. Each answer unblocks visible copy or a launch step.

1. **Q2 and Q3, prices** for adults and kids. The first thing visitors ask; no price is shown today.
2. **Q1, terms of the free first class** (everyone, once per person, booking needed). It is the main promise on every page.
3. **Q28, privacy page, data controller and email service.** Without Resend or a webhook every form submission fails; this is the launch blocker. Also decides the privacy text.
4. **Q11, is the weekly timetable current** (9 classes, including 07:00 for beginners). The site, the next-class rows and the JSON-LD hours all depend on it.
5. **Q12 and Q13, ages per group and how Sunday works.** The first parent question.
6. **Q14 (with Q23, Q21, Q30), how the first hour goes**, whether you may watch, what to bring, house rules. Unlocks the DRAFT first-class, etiquette and kids-bring items.
7. **Q24 (with Q40, Q26), child safeguarding, insurance, medical note.** Needed before any reassurance for parents can be printed.
8. **Q15, holidays and summer.** The banner is ready; the content is not.
9. **Q18 (with Q19, Q20, Q22), entrance, parking, transport, exact map pin.** Newcomers get lost; also feeds the geo in JSON-LD.
10. **Q32 (with Q35, Q37), Google Business Profile and official social channels.** Local search needs the profile and an identical name, address and phone.

Next in line: Q43 and Q44 (founding year, "30" and "35 years"), Q45 and Q46 (instructor portrait, consent for children in photos), Q6 (current beginners course), Q31 (Viber or WhatsApp).
