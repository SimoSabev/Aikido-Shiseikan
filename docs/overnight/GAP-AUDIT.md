# Gap audit against the master checklist

Baseline: commit `c06ee59` plus harness `914452f`. Status: **done**, **partial**, **missing**, **needs-owner** (with the question number in `dojo/open-questions.md`). The "Plan" column says which phase closes it. Anything "missing" that does not need the owner must end the night as done.
Statuses marked (verify) come from reading code and are re-checked in P7.

## A. Clarity and conversion
| Item | Status | Evidence / note | Plan |
|---|---|---|---|
| Hero states offer, place, action; real next classes book in one tap | done | `Hero.tsx`: H1 offer, kicker with Varna, `UpcomingSlots` with `?slot=` | keep, improve at 390 (P5) |
| One CTA label, same everywhere | done | `d.cta.freeClass` | keep; home sign-up band button reuses it |
| Sticky mobile bar (call + book) that never covers forms | partial (verify) | `MobileActionBar` hides on `/free-training` and `/курс`, but on the home page it overlaps the sign-up band form | P5: hide while the form is in view or move above |
| "What happens at your first class" | partial | 4 short steps in the indigo band; missing arrival time, duration, who meets you, can just watch, what happens after | P5: richer section, only sourced lines, rest OWNER-CONFIRM (Q14) |
| FAQ section (+ FAQPage JSON-LD only if real) | done | Home and `/free-training` share `src/content/faq.ts` (confirmed answers); FAQPage JSON-LD on `/free-training` BG and EN is built from the same list | P5c |
| Parent objection handling (safety, instructor, group size, discipline, communication) | missing | scattered; no section | P5: parents block with confirmed facts; group size, safeguarding = needs-owner (Q24) |
| Pricing transparency | needs-owner | Q2 to Q6; "first class free, then ..." wording is possible | P5: "Първата е безплатна, след това цената се уточнява по телефона" OWNER-CONFIRM |
| Lead form: minimal fields, inline success, no dead ends, preselected class | done | `LeadForm.tsx`: autocomplete, honeypot, `role="status"/"alert"`, focus management | keep |
| Form delivery by email | needs-owner | Resend not provisioned; form shows error + phone until then | docs only |
| Viber / WhatsApp / Messenger deep links | needs-owner | needs confirmed numbers/accounts (contact-channel questions) | doc; no code |
| Click-to-call everywhere; address opens Google Maps | done | `tel:` and the `dojo.mapsUrl` link on schedule, free-training, course, members, events and 404 as well as hero, bar and footer | P5c |
| Add-to-calendar (.ics) after booking | needs-owner (Q48) | Deliberately not built: the form only requests a class and the dojo calls back to agree a day, so a calendar event would promise an unconfirmed time. Depends on whether the dojo confirms the slot by phone | none until Q48 is answered |

## B. Trust and credibility
| Item | Status | Note | Plan |
|---|---|---|---|
| Instructor section (Sensei Todor Getov, 6th Dan) | partial | text present, photo is a children's group photo; no lineage | P5 keep, Q45 photo, Q8 lineage |
| Affiliation AWA, Sato connection, seminars | partial | AWA in JSON-LD and footer; Sato in posts only | P5: short affiliation line only with sourced facts (Q10) |
| "Since 1995 / 30 years" consistent | needs-owner | home stat "30" vs 1995 vs "над 35 години" | Q43; use only confirmed wording, consistent everywhere |
| Real testimonials | needs-owner | none exist; never invent | Q (reviews) doc only |
| Google reviews linked or summarised | needs-owner | no profile link confirmed | doc |
| Sponsors and partners in colour | done | `/спонсори`: nine colour logos in equal 3:2 boxes, alt "Лого на ...", `rel="noopener noreferrer sponsored"`, honest intro (sourced from the 2026 seminar post) | P5c |
| Gallery of real classes | partial | gallery uses `kids-parents-group` (close-up children, soft) | P5: replace per `dojo/photos.md` |
| Media mentions and seminar history | partial | posts exist; no history block | P5: small timeline from `dojo/history.md` |

## C. Content and structure
| Item | Status | Note | Plan |
|---|---|---|---|
| Page per audience (kids by age, adults, family, beginners) | partial | URLs fixed: audience blocks (Деца, Възрастни, Семейно) with sourced times live on the home page and `/програма` (`AudienceBlocks`); ages stay open (Q12) | P5c |
| Schedule readable at a glance, colour-coded, every block bookable | done | `WeekSchedule` | keep; check mobile (P5) |
| Holidays and summer changes | needs-owner | Q15 | banner mechanism in P5, content OWNER-CONFIRM |
| "What is aikido" explainer | partial | "path to harmony" band | P5: plain-language version |
| Belt and grade system, exam rhythm | needs-owner | Q7 | doc |
| Etiquette and dojo rules basics | missing | only partly in first-class draft | P5: short etiquette from `dojo/first-class.md` confirmed lines |
| Seminars, camps, events list | done | `/webinar-registration` lists the seminar and camp posts with their own dates; no Event JSON-LD (the June 2026 camp is past, Q17) | P5c |
| News with SEO topics plan | partial | 9 posts | doc a topic plan in `dojo/seo.md` (done as keywords) |
| `/членове` clarified | done | Says plainly that the site has no sign-in; links to schedule, news and contact (Q50) | P5c |
| Privacy policy; cookie notice only if cookies | done | `/privacy-policy`; no cookies set | keep |
| Complete EN mirror | done (verify) | every inner page has an EN twin with the same blocks; posts stay BG-only | P7 |

## D. Local SEO
| Item | Status | Note | Plan |
|---|---|---|---|
| JSON-LD SportsActivityLocation/SportsClub | done | `JsonLd.tsx`: geo, address, telephone, sameAs, hours derived from schedule | `priceRange` stays out (Q2); check `sameAs` |
| Breadcrumb and BlogPosting valid | done (verify) | | P7 schema lint |
| Sitemap with hreflang, robots, canonical, 308 | done | verify-urls 97/97 | keep |
| OG/Twitter image per key page | done | `src/content/og.ts` maps `/`, `/програма`, `/курс`, `/free-training`, `/новини` to `public/media/og/*.jpg` for BG pages (the strip carries a Bulgarian tagline); text fields untouched | P5c |
| Google Business Profile checklist (doc) | missing | | P8 doc in `dojo/seo.md` |
| NAP identical site / footer / schema | done (verify) | single `dojo` object | P7 check |
| Internal links home to audience pages to schedule to form | partial | | P5 |
| Image alt text in Bulgarian | done | every inner-page image has a descriptive BG (EN on /en) alt; post images got alt and captions | P5c |

## E. Design system and readability
| Item | Status | Note | Plan |
|---|---|---|---|
| Type scale, rhythm, section spacing with variation | partial | all sections use the same `--section` padding | P3/P5 rhythm |
| One radius/shadow/icon/accent | done | | keep |
| Focus states, hover gated to pointers, press feedback | partial | press feedback done; hover not gated to `(hover: hover)` | P5/P6 |
| Empty, loading, error states (news, form, images) | done | news empty state with phone and links, dojo mark plate for posts without a cover, 404 view reachable (`dynamicParams`) | P5c |
| Print styles for schedule | done | `@media print` in `globals.css`; `/програма` keeps the grid, hides photo band, forms and buttons | P5c |

## F. Motion
| Item | Status | Plan |
|---|---|---|
| Hero entrance slow, big, once | partial: exists (1.6s shoji + 2.2s settle), needs polish and a frame check | P6 |
| Scroll reveals subtle; ink-fill subtle | done (verify) | P6 review |
| Mobile menu and form outcome short enter transitions | done | keep |
| Reduced-motion and no-JS final states; nothing animates layout | done | `qa` covers |

## G. Mobile and native feel
| Item | Status | Note |
|---|---|---|
| `viewport-fit=cover`, safe areas, light theme-color, 16px inputs, inputMode/autocomplete | done | layout + LeadForm |
| Tap targets 44px, `touch-action`, `overscroll-contain` on menu | done (verify) | `Header.tsx` |
| No horizontal scroll at 320; Cyrillic overflow | done | qa 7 widths pass at baseline |

## H. Accessibility
| Item | Status | Note |
|---|---|---|
| Contrast AA incl. text over photos | partial (verify) | hero text sits on washi fade; check new design |
| Landmarks, skip link, one H1, logical headings | done (verify) | `SiteShell` has skip link |
| Form labels, errors announced, focus management | done | |
| `lang` for BG/EN fragments; alt text; video captions | partial | video captions needs-owner |

## I. Performance
| Item | Status | Note |
|---|---|---|
| LCP hero `priority` + correct `sizes` | partial | hero `sizes="100vw"` on a band that is 100vw only on phones; check at desktop | P5/P7 Lighthouse |
| AVIF/WebP, fonts via next/font, 2 families | done | |
| Client JS only on interactive leaves | partial (verify) | `Reveal` wrappers are client components used widely | P6 |
| Cache headers for `/media`; video preload none + poster | partial | cache header present (1 day) | P5: longer immutable cache for hashed names is risky; keep, check video |

## J. Security and ops
| Item | Status | Note |
|---|---|---|
| Form: honeypot, rate limit, validation, control chars stripped, no secrets in client | done | `route.ts`, `lead-delivery.ts` |
| `.env.example` with names only | missing | P5: create |
| Security headers; CSP proposal documented | partial | headers present; CSP not yet | P7 doc in `docs/MIGRATION.md` |
| Go-live checklist updated | partial | `docs/MIGRATION.md` §6 | P7: add Bing, Search Console, analytics decision |
| Analytics proposal (cookieless), document only | missing | P7 doc |

## K. Things owners forget
| Item | Status | Plan |
|---|---|---|
| "How to find us" block (entrance photo, floor, parking, transport) | needs-owner (Q18 to Q20, Q22) | P5c built: `FindUs` on `/програма` and `/free-training` prints only the sourced address, floor, hall name, map link and phone |
| Summer/holiday schedule, school holidays | needs-owner | Q15 |
| Gift vouchers, family discounts, corporate and women's self-defence | needs-owner | proposed in doc only |
| Children's safeguarding statement | needs-owner | DRAFT in `dojo/policies.md` (Q24) |
| What to bring for kids | partial | from `dojo/first-class.md` draft; sourced lines only |
| Insurance / medical clearance | needs-owner | |
| Class-cancelled / instructor-on-holiday banner from one content file | missing | P5: `src/content/notice.ts` driving a banner |
| "Already trained elsewhere? Welcome" recruitment angle | done | P5c: one line with the phone on `/програма` and `/курс`, no rank-recognition promise (Q49) |
| Social proof in numbers | needs-owner | "9 classes weekly" is derived from the schedule and is safe |

## Summary of work for P5 to P7 (no owner needed)
FAQ + FAQPage (confirmed answers), fuller first-class section, parent block, etiquette, aikido explainer, how-to-find-us with sourced facts, notice banner, `.env.example`, print styles, hover gating, richer OG (images only), gallery photo replacement, mobile bar vs form overlap, `.ics`, CSP proposal and go-live updates (docs), GBP checklist (doc), hero entrance polish.
