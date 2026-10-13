# C. Conversion UX for a local service with a free trial

Prepared 2026-10-14 for Shiseikan Aikido Dojo, Varna. Scope: parents booking a children's activity, and adult beginners nervous about fitness. One goal: the visitor taps "Запиши се безплатно" or calls.

Owner decisions in `dojo/brand.md` are respected: light design, real photo hero, one action colour, no ticket cards, stat strips, pills or eyebrows on every section, motion only in the first-section entrance. Copy follows `dojo/voice-and-copy.md` (formal "вие", no dashes) and never states a fact that `dojo/` marks OWNER-CONFIRM as if it were true.

## 0. How to read this file, and its limits

- Evidence tiers. **[A]** = page opened and read this session. **[B]** = opened, but a blog or vendor page, so weaker. **[C]** = seen only as a search-result summary, page not opened: do not rely on it. Everything not tagged is my own reasoning from the cited rules and is labelled "rule".
- No controlled study of the dojo's own situation exists (small local service, low traffic). Most numbers below come from e-commerce checkouts, lead forms or large-company UX research. They are used for direction, not as promised lifts. With a few hundred visits a month, A/B tests will not reach significance: decide from principles, then count `tel:` taps and form sends before and after (section 9).
- Things I tried and could not open: EUR-Lex text of Directive 2019/2161 (empty), the NSPCC and CPSU parent checklists (404, 403 or no content), the MIT 2007 lead-response study (PDF unreadable), Viber's own documentation for "chat with a phone number" (the page only documents public-account links), the University of Michigan aikido beginners page (403), Viber and WhatsApp usage share for Bulgaria (DataReportal did not mention either app). Where that matters it is said again in the relevant section.
- Microcopy status uses the dojo convention: `confirmed` (already in a `dojo/` file or shipped copy), or `DRAFT, OWNER-CONFIRM (→ Qn)`. A DRAFT line must not go live until its Q is answered.

## 1. The ten rules that matter most

1. **One job per screen at 390 px: say what it is, say it is free, show one button.** About 57% of viewing time was above the fold in NN/g's 2018 eye-tracking study (down from 80% in 2010), and 74% fell in the first two screenfuls [A, desktop study, 120 participants]. Put the offer, the place and the button in the first screen; let the next section peek at the fold.
2. **Ask for four things, not five.** Name, phone, who trains, age. Drop last name and keep email off the free-class form (section 3).
3. **Say why you ask for the phone number, right at the field.** Baymard: 14% of users abandon checkout if a phone field is simply required, and 39% of e-commerce sites do not explain why [A, checkout context]. Here the phone is truly needed because the dojo calls back, so say that in one sentence.
4. **Make the phone call as easy as the form.** Many parents of children want to talk to a person before they hand over a child. Google/Ipsos 2013: 70% of mobile searchers had used click to call, 47% would explore other brands if there was no way to call [A, 2013, US, Google-commissioned, not fitness]. Keep a `tel:` link in the header, the sticky bar, the form page and the footer.
5. **Answer the fear before the click, not after it.** Adult beginners fear looking foolish, being unfit, not knowing what to do or what to bring [A: YMCA/This Girl Can article; A: Health Club Management]. Parents check the instructor, class size, safety, a trial, and whether they can watch [A: One Championship parent guide]. Put one reassurance line directly under the hero button and a full "first class" section one scroll below.
6. **Show the price, or say plainly when you will tell it.** NN/g: hiding prices adds an extra step and can read as concealment; a user left a cleaning-service site in about 35 seconds because it did not state the rate [A]. The dojo cannot print an amount until Q2 is answered, so the interim line is "Цените ви съобщаваме по телефон или при първото посещение" (DRAFT, Q2). Getting Q2 answered is the single biggest content win left.
7. **A sticky mobile bar is a hypothesis, not a default.** Use it only when the hero button has left the screen, never over the form, never taller than about 64 px, opaque, one button plus a call button (section 6).
8. **Validate gently, keep what was typed, and confirm with facts.** Inline check on blur not on first keystroke, specific messages, no wiping of fields, and a success page that says what happens next and when (GOV.UK confirmation pattern) [A].
9. **Proof must be real and checkable.** Instructor lineage, years of practice, affiliation, real photos of real classes, and real quotes only with permission. Do not show invented ratings or counters. EU rules on fake reviews apply to a Bulgarian trader (section 7).
10. **Do not launch a form that fails.** `docs/MIGRATION.md` says forms show an error until Resend is set up. Until it works, the phone number must be the primary action and the form must not be the only route.

## 2. What the site does today, against the rules

Read from `src/components/LeadForm.tsx` and `src/components/pages/FreeTrainingPage.tsx` (read-only).

| Today | Problem | Fix (section) |
|---|---|---|
| Fields: first name, last name (optional), phone, age. All shown to everyone | Parent and adult use the same fields. "Име" and "Възраст" do not say whose. Last name optional adds a field with no use | 3.1, 3.2 |
| Age placeholder "напр. 8 или 35" | NN/g: placeholders disappear, weaken contrast and recall [A] | 3.3 |
| "(задължително)" printed on three of four fields | Noise. GOV.UK: mark the optional ones, not the required ones; never asterisks [A] | 3.3 |
| Phone field has no reason | Baymard [A] | 3.4 |
| Success: "Ще се видим на татамито! Получихме заявката ви. Ще се свържем с вас до един работен ден." | Cheerful, but gives no next step, no address, no number to save, no what-to-bring. "Татамито" is unexplained jargon for a newcomer. Promise of one working day is unconfirmed (Q34) | 3.6 |
| Error copy already keeps input and shows the phone number | Good. Keep. Add per-field messages | 3.5 |
| Page points: "Без опит и без специална подготовка", "Удобни спортни дрехи, кимоно не е нужно", "За малки деца и възрастни", "Ще ви се обадим, за да изберем удобен ден" | Good and specific. These are the right reassurance lines; move them next to the button, not only beside the form | 4 |
| `eyebrow` class used above the H1 | Brand rule: no eyebrow on every section. Use it on none, or on one | brand.md |

## 3. The booking form

### 3.1 Field budget

NN/g: keep forms short, limit optional fields to one or two, single column, labels above fields on mobile, one submit button near the last field [A]. CXL warns that "fewer fields" is not a law: one test cut nine fields to six and conversions fell because the removed fields were the ones visitors engaged with; changing label copy instead raised conversion 19.2% [B, via Tavily extract]. So cut fields that serve no purpose, not fields that reassure.

Rule: four required fields, one screen, no email.

| # | Field | Why it stays | Source basis |
|---|---|---|---|
| 1 | Кой ще тренира? (радио: "Аз" / "Моето дете") | Two parent and adult paths with one form. NN/g: radio buttons instead of a dropdown for 2 or 3 options [A] | rule |
| 2 | Вашето име | The person we call. Single field, `autocomplete="name"` (web.dev: default to one name field, simpler autofill) [A] | web.dev |
| 3 | Телефон | The dojo calls back (confirmed copy) | confirmed |
| 4 | Възраст (label changes with field 1: "Вашата възраст" / "Възраст на детето") | Routes to the right group (kids Tue/Thu 19:00, adults, Sunday family) | schedule.ts |

Not asked: last name, email, child's name, health details, how you heard of us. Ask the child's name on the phone. This also keeps data minimal: Bulgaria sets digital consent at 14 and requires a parent's consent below that for consent-based processing [A: Linklaters]. Rule: for a child, the form is filled by a parent or guardian, and the privacy page says so (OWNER/lawyer confirm; I am not giving legal advice).

Optional later, only if the owner actually reads and answers messages: a contact-preference choice ("Обадете ми се" / "Пишете ми във Viber или WhatsApp"). GOV.UK: offer a choice of how to be contacted and explain why and when [A]. Do not add it unless Q-contact is answered (section 5).

Pre-selected class: the existing `?slot=` pre-fill is good. Keep it as a visible line above the fields ("Избран час: вторник 19:00, детска група") with a plain "Смени" link, not a hidden input only.

### 3.2 Order and layout at 390 px

- Single column. Labels above fields, visible always. Inputs at 16 px or more (brand: no iOS zoom). Submit button full width, label exactly "Запиши се безплатно".
- Order: who trains, name, phone, age. Phone is third, after the visitor has already invested two answers.
- Input types: `type="tel"` with `autocomplete="tel"` (GOV.UK says this is needed for WCAG 1.3.5) [A]; age as `type="text"` with `inputmode="numeric"` (web.dev: avoid `type="number"` for non-incrementing numbers) [A]; `enterkeyhint="next"` on all but the last field, `"send"` on the last [A: web.dev].
- Do not mask the phone field and do not reformat what is typed (GOV.UK Notify saw confusion when `+44` was added) [A].

### 3.3 Labels, hints, required marks

- Visible labels, hints outside the field, no placeholder for instructions (NN/g) [A]. Put one example in the hint text, not in the placeholder.
- Because all four fields are required, print one line above the form: "Всички полета са задължителни." (DRAFT wording, mine). No per-field marks, no asterisks. If an optional field is ever added, mark it "(по желание)" (GOV.UK) [A].
- WebAIM: labels connected to inputs, `required` plus visible text, `aria-invalid` with a visible message [A].

### 3.4 Say why you ask

GOV.UK: on every question, make clear why you are asking; one short sentence in hint text [A].

| Field | Hint (BG) | Status |
|---|---|---|
| Телефон | Ще ви се обадим на този номер, за да изберем удобен ден. | confirmed in meaning (FreeTrainingPage.tsx: "Ще ви се обадим, за да изберем удобен ден"); Q1 |
| Възраст (adult) | Така ви предлагаме подходяща група. | DRAFT, mine, low risk |
| Възраст (child) | Така предлагаме подходяща група за детето. | DRAFT, Q12 (age ranges not confirmed) |

### 3.5 Validation and error messages

- Timing. Baymard: validate on blur for most fields, and for fixed-length input (phone) once the expected length is reached; never flag a field before the person has had a chance to type; clear the error the moment the input becomes valid; keep submit-time validation as well [A].
- Positive feedback is optional here. Baymard found green confirmation useful on long checkouts [A]; with four fields it is noise. Skip it, or show only a quiet check on the phone field.
- Phone leniency. Accept spaces, dashes, brackets, `+359` and leading `0`. GOV.UK recommends libphonenumber for validation and being lenient about format [A]. Accept both `0888 005 561` and `+359 888 005561`; normalise only on the server, never in the field.
- Keep everything typed after an error (the code already does) and put focus on the error summary or first invalid field (GOV.UK: error next to the field and in a summary, same words in both) [A].
- Words to avoid in errors, translated from GOV.UK's English list: "please", "sorry", "valid/invalid", "you forgot", "oops" [A]. Bulgarian equivalents to avoid: "Моля,", "невалиден", "грешка в", "забравихте".
- Errors for system problems are not field errors (GOV.UK) [A]. The existing `rate` and `generic` messages with the phone number are the right pattern.

| Case | BG message | Status |
|---|---|---|
| Name empty | Въведете името си. | DRAFT, mine |
| Phone empty | Въведете телефонен номер, на който да ви се обадим. | DRAFT, mine |
| Phone wrong | Въведете телефонен номер във верния формат. | DRAFT, mine |
| Age empty | Въведете възрастта с цифри. | DRAFT, mine |
| Server rejected (existing) | Проверете името и телефона и опитайте отново. Или ни се обадете: | confirmed (shipped, LeadForm.tsx) |
| Rate limited (existing) | Изпратихте няколко заявки подред. Опитайте пак след минута или ни се обадете: | confirmed (shipped) |

Example phone in hint: I could not verify a Bulgarian number range reserved for examples (GOV.UK cites Ofcom's reserved UK ranges). Do not print a full example number that might belong to a person. Use the format in words: "Например: 088... или +359 88..." (DRAFT).

### 3.6 Success state

GOV.UK confirmation pattern: what happens next and when, contact details, a way to keep a record, and do not rely on email alone [A]. The form collects no email, so the page itself is the record.

Outline, in this order:

1. Title as a fact, not a mood: "Заявката ви е изпратена."
2. What happens next: "Ще ви се обадим, за да изберем удобен ден." (confirmed copy) plus the deadline: "Ще се свържем с вас до един работен ден." (shipped copy, DRAFT, OWNER-CONFIRM Q34)
3. Number to save: "Запишете номера ни, за да познаете обаждането: +359 888 005561, Шисейкан Айкидо Доджо." (number confirmed in `src/lib/site.ts`; whether the dojo calls from that number: Q-callfrom)
4. If no call: "Ако не ви се обадим до [срок], позвънете ни: +359 888 005561." (срок = Q34)
5. Where: "Ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4, Варна." (confirmed) with a map link. How to find the door inside the building: location.md Q18.
6. What to bring and wear: link or 2 lines from section 4.
7. No second form, no upsell, no social buttons.

Keep `role="status"` and move focus to the message (already done). Remove "татамито" or gloss it ("татамито, постелката, на която тренираме").

## 4. Reassurance copy near the CTA

Rule: reassurance sits within one thumb-height of the button, in plain sentences, not badges or pills. The brand bans stat strips and pills, so these are single lines of body text under the button.

### 4.1 Hero and sticky bar

| Place | BG | Status |
|---|---|---|
| Under hero button, adults and general | Първата тренировка е безплатна. Не са нужни опит и специална подготовка. | confirmed (home.ts, FreeTrainingPage.tsx; Q1 for terms) |
| Under hero button, alternative with the call | Предпочитате да говорите? Позвънете на +359 888 005561. | confirmed pattern (FreeTrainingPage.tsx "Предпочитате да говорите?") |
| Sticky bar button | Запиши се безплатно | confirmed (fixed CTA) |
| Sticky bar second button (icon plus visible text, not icon alone) | Позвънете | DRAFT label; check `d.cta.call` in i18n.ts |
| Kimono line | Кимоно не е нужно за първата тренировка. | confirmed as site copy, DRAFT Q7 (written by migration team) |

### 4.2 Lines that answer the adult beginner's fears

NN/g-adjacent evidence: fear of being judged is the unifying barrier; people fear looking sweaty, not being fit enough, not knowing what to bring, being the only newcomer [A: YMCA article quoting Sport England; A: Health Club Management: uncertainty about what to expect fuels the fear; clubs help with information before the first visit]. A club answered this with beginner classes and a visit before joining [A: same sources].

| Fear | BG line | Status |
|---|---|---|
| "Не съм във форма" | Не са нужни опит и специална подготовка. | confirmed |
| "Ще съм единственият начинаещ" | Ще бъдете в група с други начинаещи. | DRAFT, Q11. Do NOT publish: sources say beginners train in regular groups |
| "Ще изглеждам смешно" | Никой не очаква да знаете нещо предварително. Показваме всичко стъпка по стъпка. | DRAFT, Q14 |
| "Ще ме нараним" | Тренирате в двойки с партньор. Учим се да контролираме силата и скоростта си. Започваме с основите, включително безопасно падане. | confirmed in meaning (ролята-на-партньорствата-в-айкидо.md; home.ts step 3), Q14 |
| "Не знам какво да облека" | Достатъчен е спортен екип. | confirmed as site copy, Q7 |
| "Ще има ли състезание или бой?" | Няма състезателен принцип. | confirmed (home.ts) |
| "Късно ли е на моите години?" | Safe wording only (never promise "няма горна граница"): За подробности се обадете на +359 888 005561. | NOT ANSWERABLE, Q12 (faq.md 1.4) |

### 4.3 Lines that answer the parent's fears

Parents are advised to check: instructor background, class size and number of instructors, protective equipment and first aid, a trial class, watching a class, whether the class is fun and age-fitted [A: One Championship guide, written by a media brand, so general]. A child-protection checklist (named welfare officer, code of conduct, consent and emergency form) appeared in search summaries only [C]: treat it as a list of questions the dojo should be ready to answer, not as a requirement stated by a source I opened.

| Fear | BG line | Status |
|---|---|---|
| Who teaches? | Главен инструктор е Сенсей Тодор Гетов, VI Дан Айкикай. Практикува айкидо от 1990 г. | confirmed (site.ts; seminar post) |
| Is it safe? | Децата тренират в игрива и безопасна среда с акцент върху координация, дисциплина и самообладание. | site copy only; evidence behind "безопасна" NOT ANSWERABLE, Q24 |
| Age? | Детската група е във вторник и четвъртък от 19:00 до 20:00. Точната възраст за вашето дете ще ви кажем по телефона. | confirmed schedule; age Q12 (6 to 12 was the March 2025 beginners' group) |
| Aggression? | Няма състезателен принцип. Обучението не акцентува към боя. | confirmed |
| Can I stay? | Попитайте ни по телефона как най-добре да присъствате. | safe fallback (faq.md 3.3). Real answer: Q23 |
| Who is with the kids, how many? | Do not publish. | NOT ANSWERABLE, Q24, Q9, Q11 |

## 5. Click-to-call, Viber and WhatsApp

### 5.1 Click-to-call

- Google/Ipsos 2013 (3,000 US smartphone users): 70% had used click to call; 61% said calling is most important at the purchase stage; 47% would explore other brands if no number was available; for local services the most likely reason to call was to schedule an appointment [A]. Old, American, commissioned by Google, and its "local services" means professional and home services. It supports a phone-first booking path for a service where the visitor wants to speak to a person first; it is not a conversion forecast.
- Rule: `<a href="tel:+359888005561">+359 888 005561</a>`, visible text is the number (MDN: link text should show where the link goes; 44 by 44 px target; spacing between adjacent links) [A].
- Rule: in the header at 390 px, show a call icon button of at least 44 by 44 px with an accessible name "Позвънете на +359 888 005561". Phosphor has phone icons; do not hand-draw (brand.md).
- Rule: the dojo must answer or return the call. State hours of availability near the number once known (Q-hours, not in sources). Without it a phone-first funnel fails silently. Microcopy for an unanswered call: "Ако не вдигнем, ще ви върнем обаждането." DRAFT, depends on the owner's real habit.
- Tracking: count taps on `tel:` links separately from form sends (section 9).

### 5.2 WhatsApp and Viber in Bulgaria

What I could verify:

| Fact | Source |
|---|---|
| WhatsApp link format: `https://wa.me/<number>` with the full international number, no zeroes, brackets or dashes; pre-filled message with `?text=urlencodedtext` | [A] WhatsApp Help Center (read via Tavily extract) |
| So for the dojo number: `https://wa.me/359888005561?text=...` | derived from the rule above |
| Viber documented links: `viber://pa?chatURI=<URI>` (public account chat), `viber://pa/info`, `viber://pa/qr` and "will only work for users who have the Viber app installed" | [A] developers.viber.com |
| Viber personal link `viber://add?number=...`; Viber has no web version and links do not fall back to a browser if the app is missing | [B] respond.io |
| Viber keypad link `viber://keypad?number=<number with country code>` | [B] Apifon KB |
| `viber://chat?number=...` (open a chat with a phone number) | [C] appears in search summaries only; NOT in the Viber page I opened. Test on a real iPhone and Android before use |
| Share of Bulgarians on Viber vs WhatsApp | NOT FOUND. DataReportal Bulgaria 2025 [A] reports Facebook ad reach 52.0% and Messenger 42.3% of population but does not mention Viber or WhatsApp. A site-detection tool and Sensor Tower snippets [C] suggest Viber is strong locally; not usable as a share |

Local practice seen in the competitor file `docs/research/overnight-B-local-competitors.md` (teammate output, sources are in that file): Explosive Wing Chun Varna takes free trials via Viber or WhatsApp; Samurai Dojo books by Viber, Messenger or phone. So messenger booking is normal in Varna, which supports offering it, but I did not open those pages myself.

Rules:
1. Primary channel stays the `tel:` link and the form. Messenger links are secondary and need the owner to confirm: is +359 888 005561 on Viber, on WhatsApp, both, and who answers messages and when (Q-messengers).
2. If WhatsApp is confirmed, add one text link: "Пишете ни във WhatsApp", `https://wa.me/359888005561?text=Здравейте%2C%20искам%20да%20запиша%20безплатна%20първа%20тренировка.` (URL-encode in code). Pre-filled text opens a chat, nothing is sent until the visitor presses send [B: link-generator guidance].
3. If Viber is confirmed, show it only on mobile, and only after testing the link on devices. If the app is missing the link does nothing, so keep the number visible next to it.
4. Never show a messenger button the dojo does not watch. An unanswered message is worse than no button.
5. Do not use brand-coloured widgets that break `brand.md`. A plain text link with a Phosphor logo glyph (if it exists in the installed set) is enough.

## 6. Sticky mobile CTA bar: when it helps and when it hurts

Evidence is thin and indirect. I found no controlled test of sticky CTA bars on a content site. What is solid: NN/g on sticky headers and WCAG on obscured focus.

- NN/g [A]: sticky elements help when they provide frequently needed actions; when poorly built they annoy, distract and block content; space used is taken from content, which matters more on phones; keep tap targets about 1 cm by 1 cm and text about 16 pt; remove height beyond that; use an opaque background; consider a partially sticky pattern that reappears on a small upward scroll, with a slide-in of about 300 to 400 ms; avoid "stalker" animation. Evaluate whether it is needed at all by how often users need it.
- WCAG 2.2 SC 2.4.11 Focus Not Obscured (AA) [A]: a focused component must not be entirely hidden by sticky footers or headers; the page names CSS scroll padding as a pass technique.
- Google [A]: avoid intrusive full-page interstitials; small banners that take "only a small fraction of the screen" are acceptable.
- WCAG 2.5.5 target size 44 by 44 CSS px (AAA), 24 by 24 (AA, 2.5.8) [A]. `brand.md` sets 44 px.

Rules:

| Rule | Reason |
|---|---|
| Show the bar only after the hero button has left the viewport, and hide it again when the form or the final CTA band is in view. Use `IntersectionObserver`, not a scroll listener (brand.md bans `window.addEventListener('scroll')`) | The bar must not duplicate a button already on screen; covers form fields |
| Never show it on `/free-training` while the form is on screen. On that page show only the call link | The soft keyboard plus a fixed bar can hide the fields; WCAG 2.4.11 |
| Height 56 to 64 px plus the iOS bottom safe area. Opaque background, one primary button (flex 1) and one call button (44 by 44 px minimum, with the word "Позвънете") | NN/g content-to-chrome; brand: one action colour |
| Page padding at the bottom equal to the bar height, and `scroll-padding-bottom` of the same value | WCAG 2.4.11 pass technique [A] |
| Motion at most a 200 to 300 ms opacity and transform; none under `prefers-reduced-motion` | NN/g 300 to 400 ms for natural; brand: light motion outside the hero |
| Do not stack it with a cookie banner. The consent bar should be small, at the top or inside the page flow, decline-by-default | Google banner guidance [A]; privacy-preserving default |
| On long reading pages (FAQ, posts, schedule) prefer the partially sticky pattern: it appears on a short upward scroll | NN/g [A] |
| Never autoplay anything inside it; no countdown, no "осталось места" | Dishonest urgency; also banned by the dojo's tone |

Where it hurts: tall bars on 667 px phones; over forms; with a translucent background; when the label differs from the hero ("Запиши се безплатно" must be identical everywhere, `voice-and-copy.md`).

Check: with the bar visible, tab through the page with a keyboard and confirm no focused element is entirely hidden.

## 7. Social proof without fake reviews

What a real, small dojo can show honestly, from `dojo/` facts and NN/g trust findings.

NN/g's trust study [A]: show the people who will serve you; show examples for every customer type; display contact details prominently; state what is included and any extras; users doubt testimonials the company controls and assume only positive ones are shown; users also read an absent presence on review sites or social media as hiding something or not being established.

Options, strongest first:

| Option | Honest form | Status |
|---|---|---|
| Instructor credentials | "Сенсей Тодор Гетов, VI Дан Айкикай, практикува от 1990 г." Real portrait, plain caption | confirmed (site.ts; seminar post) |
| Affiliation | "Шисейкан Айкидо Доджо е част от Aikido World Alliance (AWA)." | confirmed (site.ts `affiliation`) |
| Real class photos with context | Photo of the kids' group and the adult group, real caption ("Детската група, вторник 19:00") | use only photos listed in `dojo/photos.md` (shiseikan-photos skill); photos of minors need parent consent, not in sources |
| Seminar and event record | The 2026 summer seminar post (5 to 7 June, fee 100 EUR) shows an active school | confirmed (seminar post) |
| Links to real reviews | Link to the dojo's own Google Business Profile reviews and Facebook page, so visitors read them there. Do not copy or average them | Owner must confirm these exist; I did not open them. Google Maps was not readable with my tools (see competitor file) |
| Parent and student quotes | Only with written permission, first name plus role ("Мария, майка на 8-годишно момче"), no photos of children without consent, no edits beyond spelling, include the month. A date helps credibility | none exist in sources: OWNER-CONFIRM, ask for 3 real ones |
| Honest limits | A line that says what the dojo does not do: "Няма състезания. Не обещаваме резултати." | confirmed (no competition); "no promises" is `voice-and-copy.md` |

Do not: star badges, "над X деца", "най-добрият", counters, "100% доволни", testimonial carousels with stock faces, "30 години" (the dojo's age is Q43, unconfirmed). Banned anyway by `brand.md` (stat strips).

Legal frame (Bulgaria is an EU state): Directive 2019/2161 amended the Unfair Commercial Practices Directive and applied from 28 May 2022; the Commission's 2021 guidance covers consumer reviews and endorsements [A: Commission UCPD page]. The Commission's 2022 sweep of 223 sites found that for 144 of them authorities could not confirm that traders did enough to ensure reviews came from real customers [A: Law Society Gazette summary]. Specific clauses (the blacklist items on fake reviews and the duty to disclose how reviews are checked) I read only in secondary search summaries [C]: ask a lawyer before publishing any rating or review widget. The simple rule that stays safe: publish only what a named real person actually said, with their permission.

## 8. Pricing transparency

- NN/g: if exact prices vary, show sample prices for common cases [A]. For a dojo that means one line per group: "Деца, 2 тренировки седмично: [сума] на месец" once the owner answers Q2 and Q3.
- Until then (copy rules in `dojo/offer-and-pricing.md`): no amount, no "достъпна цена", no "евтин". Use: "Първата тренировка е безплатна. Цените за редовните занимания ви съобщаваме по телефон или при първото посещение." (DRAFT, Q2)
- Do not quote 130 лв (2024 course) as current (Q6). Currency (лв, EUR or both) is Q5.
- Competitor context (from the teammate file, not re-opened): a few Varna and Sofia clubs publish prices (for example Aikido Dojo Varna per visit and per month; Aikido Club Takumi Sofia per class and per month), while most Varna aikido clubs publish none. Publishing even a range would be a visible difference. This is a recommendation to the owner, not something I can write.
- Freeness conditions to confirm (Q1): one free class per person or per family; does a parent get one when the child does; booking required; any no-show rule. Until answered, the safe wording is the shipped one: free for the person who signs up.

## 9. Measurement without A/B tests

Low traffic means no tests will reach significance. Instead, from launch count: taps on the hero button, the sticky button, the header call button, the in-page `tel:` link, the form start (first field focused), form sends, form errors by field. Compare four weeks before and after any change. Do not add third-party session recorders for children's data without a privacy review. This is a rule, not from a source.

Also keep the Wix comparison: ask the owner how many enquiries came in per month from the old site and by which channel (phone, form, Facebook). That is the baseline.

## 10. Calendar links

The free-class date is chosen by phone, so at form time there is no date to add. A calendar link is useful after the dojo confirms a day.

- Google link format [B: Interaction Design Foundation docs]: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=...&dates=YYYYMMDDTHHmmSSZ/YYYYMMDDTHHmmSSZ&details=...&location=...&ctz=Europe/Sofia`. `text` and `dates` are required, both halves of `dates` need a time, values must be URL-encoded; `recur` takes an RFC 5545 rule but the page says the client-side parser does not handle it reliably.
- Rule: offer a calendar link only in the confirmation message the dojo sends after the call (SMS, Viber or WhatsApp), with the confirmed day and time and the address. On the form success page, do not show one: it would suggest the booking is already fixed.
- An `.ics` file is the cross-app format; I did not open its specification, so treat the claim as general knowledge.
- Microcopy for the confirmation message (DRAFT, owner approves wording): "Потвърждаваме: безплатна първа тренировка в [ден] в [час], Шисейкан Айкидо Доджо, ул. „Петко Стайнов“ 3, ет. 4, Варна. Добавете в календара: [връзка]. Ако не можете да дойдете, обадете се на +359 888 005561."

## 11. "What happens at your first class": section outline

Purpose: kill the unknown, which is the fear (Health Club Management: uncertainty about what to expect fuels intimidation; clubs help by giving information before the first visit [A]; a university aikido club's guide says any exercise clothing is fine, club provides weapons for beginners, and "whatever your background" you are welcome [A: Warwick Aikido]).

Format on `/free-training` and a shorter version on the home page: a plain numbered sequence in body text, one real photo of the dojo hall, no cards, no icons per step beyond one family (Phosphor), no ticket look, no pills. Heading: "Какво се случва на първата тренировка" (H2). Intro line: one sentence.

| # | Step (H3) | Lines (BG) | Status |
|---|---|---|---|
| 1 | Записвате се | Оставете име, телефон и възраст във формуляра или се обадете на +359 888 005561. Ще ви се обадим, за да изберем удобен ден. | confirmed (FreeTrainingPage.tsx, LeadForm.tsx, site.ts); Q1 |
| 2 | Идвате в залата | Ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4, Варна. Елате 10 до 15 минути по-рано. [Как се стига до вратата: Q18] | address confirmed; arrival time DRAFT, Q14 |
| 3 | Посрещат ви | Сенсей Гетов или негов асистент ще ви посрещне и ще ви покаже залата. | DRAFT, Q9. Do not publish until answered |
| 4 | Тренирате един час | Всяка тренировка е един час. Започваме с основите: стойка, движение и безопасно падане. Тренирате в двойки с партньор, със собствено темпо. | 1 hour confirmed; basics confirmed as site copy (Q14); "own pace" DRAFT, Q14 |
| 5 | Решавате спокойно | Ако ви хареса, продължавате в група. Цената и начинът на плащане ви се съобщават лично. | confirmed as site copy (home.ts step 4, Q1); price wording DRAFT, Q2, Q5 |

Side panel or short list under the steps ("Какво да облечете и да носите"), each line only when confirmed:

- Спортен екип е достатъчен, кимоно не е нужно. (confirmed as site copy, Q7)
- Удобни дрехи без ципове и метални елементи. DRAFT, Q21.
- Тренира се бос на татами. Носете чехли за преминаване до залата. DRAFT, Q21. For comparison, a university club says flip-flops and no shoes in the dojo [A: Warwick]; this is another club, not the dojo's rule.
- Бутилка вода, малка кърпа. DRAFT, Q21.
- Часовник, гривни, обеци, пръстени: свалете ги. DRAFT, Q30.
- Дълга коса: вържете я. Нокти: подрязани. DRAFT, Q30.
- За деца: бутилка вода, без бижута, подрязани нокти. DRAFT, Q30.
- Документи или медицинска бележка: no source, Q26. If the answer is "not needed", say so, as parents and adults with injuries will look for it.

"Може ли да гледам?" block (high value for both audiences, currently NOT ANSWERABLE, Q23): until answered use "Може да дойдете, да видите залата и да решите спокойно. Обадете се на +359 888 005561." The Wix line "Ела, виж залата и се запиши" is confirmed (home.md) and supports visiting the hall, not watching a class.

What not to write until the owner supplies it: the structure of the hour (warm-up, technique, ending), whether etiquette like bowing is explained to newcomers, whether a trial is in a regular group. A real run-down from the owner would be the most persuasive content on the site. Ask for a 5-line description of a typical first class in the owner's own words.

Photos: use only real, listed photos (`dojo/photos.md`), ideally one showing adult beginners in plain clothes, one showing the kids' group with the sensei, and captions with real context.

## 12. Recommended FAQ order

NN/g [A]: base questions on what people actually ask, chunk by topic, make questions scannable with clear typographic contrast, answer frankly with no marketing language, keep content current, give a contact path so there is no dead end. Under about 10 pages: question list then answers. For a dojo with 20 questions use five short groups with a mini-list of questions at the top, each answer under roughly 60 words.

Order follows the visitor's decision sequence: first the offer and the fear of the first visit, then the audience-specific blockers, then money, then credibility. The "status" column is the current answer state from `dojo/faq.md`.

| # | Group and question (BG) | faq.md status |
|---|---|---|
| **A. Първата тренировка** | | |
| 1 | Наистина ли първата тренировка е безплатна? | confirmed as site copy; conditions Q1 |
| 2 | Какво да облека и какво да нося? | clothing confirmed as site copy (Q7); rest DRAFT (Q21, Q30) |
| 3 | Трябва ли да съм във форма или гъвкав? | confirmed |
| 4 | Какво се случва на първата тренировка? | partly confirmed (section 11) |
| 5 | Може ли да дойда и само да гледам? | NOT ANSWERABLE, Q23 |
| **B. За децата** | | |
| 6 | От каква възраст може да започне детето ми? | PARTIAL, Q12 |
| 7 | Безопасно ли е за деца? Кой е с децата? | site copy only; evidence Q24 |
| 8 | Може ли да остана по време на тренировката? | NOT ANSWERABLE, Q23 |
| 9 | Колко деца има в група? | NO SOURCE, Q11, Q24 |
| 10 | Как се справяте с дисциплината и с срамежливо дете? | NO SOURCE, Q24 (ask owner for his own words) |
| **C. За възрастни** | | |
| 11 | Подходящо ли е за начинаещи, жени, хора над 40 или 50? | beginners and women confirmed; upper age NOT ANSWERABLE, Q12 |
| 12 | Имам контузия или здравословен проблем. Може ли? Трябва ли ми бележка? | PARTIAL, Q26, Q40 |
| 13 | Опасно ли е? Може ли да се нараня? | PARTIAL, Q14, Q26 |
| 14 | Има ли състезания? Ефективно ли е за самозащита? | confirmed (dojo's own wording, no guarantees) |
| **D. Цена и записване** | | |
| 15 | Колко струва след първата тренировка? | PARTIAL, Q2, Q3, Q6 |
| 16 | Кога и къде купувам кимоно? | NOT ANSWERABLE, Q7 |
| 17 | Как да се запиша и колко бързо ще ми се обадите? | confirmed as site copy; promise Q34 |
| 18 | Мога ли да се откажа? | PARTIAL, Q25 |
| **E. За доджото** | | |
| 19 | Кой е инструкторът? | confirmed |
| 20 | Къде сте и кога тренирате? | confirmed (schedule); entrance Q18 |
| 21 | Има ли пояси и изпити? | PARTIAL, Q29 |
| 22 | С какво се различава айкидо от други бойни изкуства? | confirmed, no ranking comparisons |

Rules:
- Show the first five questions open (or the first answer open) and the rest closed in native `<details>` elements, so no-JS and reduced-motion users see everything and screen readers get native semantics (brand: no-JS must show the final state).
- A parent-focused teaser of 3 questions (age, safety, can I stay) and an adult teaser of 3 (fitness, injuries, what to wear) sit under the first-class section on the home page. Link to the full FAQ.
- Every unanswered question ends with the phone link, never a dead end (NN/g).
- Do not publish a question whose honest answer is "we do not know". Hold it until the owner answers; the safe sentence in `faq.md` may be used with a clear label.
- Put FAQ markup (JSON-LD `FAQPage`) only on answers that are `confirmed`; check with the `shiseikan-seo-guard` skill before changing SEO-immutable text.
- Priority owner questions for the FAQ (most blocking first): Q23 (parents watching), Q24 (who is with the kids, group size, first aid), Q12 (ages), Q26 and Q40 (health, insurance), Q1 (free class terms), Q2 and Q3 (prices), Q34 (reply time), Q9 (who greets), Q11 (beginner groups), Q14 (class structure), Q7 and Q21 and Q30 (clothing and hygiene).

## 13. Mobile above-the-fold checklist, 390 by 844

Test at 390 by 844 and also at 320 and 375 widths (web testing rules in the user's global config). The viewport shows about 844 px minus browser chrome; real visible height on iPhone Safari is often about 660 to 750 px, so test with the browser chrome in place, not only the emulated size.

First screen (no scroll):

- [ ] The dojo name "Шисейкан Айкидо Доджо", the city (Варна) and one plain sentence of what and for whom are visible without opening a menu. The H1 is the only H1.
- [ ] The words "безплатна" or "безплатно" appear above the fold in the headline or directly under it.
- [ ] The primary button "Запиши се безплатно" is fully visible, at least 44 px tall (brand floor), full width or at least 240 px wide, in the action colour `#0077b8` with white text (contrast 4.9:1 per brand.md).
- [ ] One reassurance line sits directly under the button (section 4.1), at least 17 px.
- [ ] A visible, tappable phone link `+359 888 005561` or a "Позвънете" button is on the first screen, at least 44 by 44 px, with at least 8 px between it and the main button.
- [ ] Hero text has AA contrast over the real photo without a dark gradient (brand rule). Test the lightest region of the photo under the text.
- [ ] Header is 56 px or less and contains logo, call button, menu button. The language switch (BG/EN) does not push the call button off screen.
- [ ] No cookie banner covers the button. If a banner is needed it is small and at the bottom or top, with a "Отказвам" option equal in weight to "Приемам" (privacy-preserving default).
- [ ] No sticky bar yet (it appears only after the hero button scrolls away).
- [ ] The next section peeks above the bottom edge (a cut-off line of text or photo) so the page does not look finished (NN/g false floor guidance [A]).
- [ ] No layout shift when the font loads or the bar appears. Images have dimensions.
- [ ] No horizontal scroll. Body text 17 px or more, 45 to 75 characters a line.
- [ ] Hero entrance motion finishes by about 1.8 s and the button is tappable during it (brand: slow motion only in the first section). With `prefers-reduced-motion` or no JS everything is visible at once.
- [ ] Tab order: logo, call, menu, main button, phone link; focus rings visible; the focused element is never fully hidden by the header (WCAG 2.4.11).
- [ ] Time-to-understanding test: show the screen to someone for 3 seconds; they can say what it is, where, and that the first class is free (`voice-and-copy.md` check 4).

Second screen (one scroll):

- [ ] First-class steps (section 11), instructor with name and rank, schedule link.
- [ ] Parent and adult entry points are both present without tabs: two short paragraphs or two links ("Заниманията за деца", "Заниманията за възрастни").
- [ ] A real photo of the hall or a class, with a real caption.
- [ ] Sticky bar logic works: it appears once the hero button has left the viewport and disappears at the final CTA band.

## 14. Open questions for the owner that block conversion copy

All are existing `dojo/` question numbers except those marked "new". The new ones:

- **Q-hours (new).** When is +359 888 005561 answered, and what happens to a missed call? Needed for call microcopy and the "до един работен ден" promise.
- **Q-messengers (new).** Is the number on Viber, WhatsApp, both? Who reads messages, and within what time? Does the dojo want a messenger button at all?
- **Q-callfrom (new).** From which number do you call back (the same number)? Needed for "Запишете номера ни".
- **Q-quotes (new).** Three real, permitted quotes (parent, adult, long-time student), with first name, role and month. And links to the Google Business Profile and Facebook page if they exist.
- **Q-firstclass (new).** A five-line description in the owner's words of what happens in a first class, and whether a trial is in a regular group.
- Existing: Q1, Q2, Q3, Q5, Q6, Q7, Q9, Q11, Q12, Q14, Q18, Q21, Q23, Q24, Q25, Q26, Q29, Q30, Q34, Q40, Q43.

## 15. Where the evidence is weak, or conflicting

- E-commerce evidence applied to a free class. Baymard's 14% (required phone) and 22% (abandon over complexity) come from checkout [A]. The mechanism (unexplained personal request) transfers; the size does not.
- Field count. NN/g says shorter is better [A]; CXL shows removing the wrong fields lowers conversion [B]. Resolution: remove fields with no purpose, keep the ones that reassure.
- Phone fields. Search summaries of phone-field tests disagree: adding a phone field cut conversion 36% in one nonprofit test, while another case saw optional vs required change lead count and lead quality in opposite directions [C]. Nothing there changes the rule: the dojo needs the phone, so ask for it and explain why.
- Click to call data is 2013 and American [A]. Treat as direction only.
- Lead response time. Widely quoted multipliers (calling within five minutes versus thirty) come from a 2007 MIT study and a 2011 HBR audit; I could not open either primary source [C]. They are sales-team data. The dojo should promise only a reply time it can keep (Q34), not copy a stat.
- Viber link syntax and Bulgarian app share: not verified (section 5.2).
- NSPCC and CPSU parent checklists: not opened [C]. The parent-safety questions in section 4.3 come from an opened general guide and from the dojo's own gaps; the formal checklist would need a proper read before the dojo claims to meet it.
- "Sticky bar lifts conversion" claims seen in search results had no visible source [C]. Not used.

## Sources

All opened 2026-10-13 and 2026-10-14. [A], [B], [C] as defined in section 0.

Form UX, validation and accessibility
- [A] Baymard, inline form validation: https://baymard.com/blog/inline-form-validation
- [A] Baymard, checkout form fields (phone field, 11.3 average fields, 22% abandon, 14% abandon if phone required, 39% do not explain, 14% mark both required and optional): https://baymard.com/blog/checkout-form-fields
- [A] NN/g, web form design, top 10 recommendations: https://www.nngroup.com/articles/web-form-design/
- [A] NN/g, placeholders in form fields: https://www.nngroup.com/articles/form-design-placeholders/
- [A] GOV.UK Design System, error message: https://design-system.service.gov.uk/components/error-message/
- [A] GOV.UK Design System, telephone numbers: https://design-system.service.gov.uk/patterns/telephone-numbers/
- [A] GOV.UK Design System, question pages: https://design-system.service.gov.uk/patterns/question-pages/
- [A] GOV.UK Design System, confirmation pages: https://design-system.service.gov.uk/patterns/confirmation-pages/
- [A] web.dev, payment and address form best practices (autocomplete, input types, single name field): https://web.dev/articles/payment-and-address-form-best-practices
- [A] WebAIM, form labels, required fields, errors: https://webaim.org/techniques/forms/controls
- [B] CXL, should you really reduce form fields (read via Tavily extract): https://cxl.com/blog/reduce-form-fields/

Mobile, sticky elements, attention
- [A] NN/g, sticky headers on mobile: https://www.nngroup.com/articles/sticky-headers/
- [A] NN/g, scrolling and attention (2018 eye-tracking): https://www.nngroup.com/articles/scrolling-and-attention/
- [A] WCAG 2.2 Understanding, target size minimum (2.5.8): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
- [A] WCAG 2.2 Understanding, target size enhanced (2.5.5, 44 by 44 px): https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html
- [A] WCAG 2.2 Understanding, focus not obscured, minimum (2.4.11): https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html
- [A] Google Search Central, intrusive interstitials and dialogs: https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials

Click to call, messengers, calendar
- [A] Think with Google / Ipsos, The Role of Click to Call in the Path to Purchase, 2013 (read via Tavily extract): https://www.thinkwithgoogle.com/_qs/documents/1454/click-to-call_research-studies_hz2ytgv.pdf
- [A] MDN, the anchor element (tel: links, target size, spacing): https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a
- [A] WhatsApp Help Center, how to use click to chat (read via Tavily extract): https://faq.whatsapp.com/5913398998672934
- [A] Viber developers, deep links (public account links only): https://developers.viber.com/docs/tools/deep-links/
- [B] respond.io, Viber link: https://respond.io/blog/viber-link
- [B] Apifon knowledge base, Viber deep links: https://kb.apifon.com/use-viber-deep-links
- [A] DataReportal, Digital 2025 Bulgaria (no Viber or WhatsApp figures): https://datareportal.com/reports/digital-2025-bulgaria
- [B] Interaction Design Foundation, add-to-calendar docs, Google: https://github.com/InteractionDesignFoundation/add-event-to-calendar-docs/blob/master/services/google.md

Reassurance, first class, parents, trust
- [A] NN/g, FAQs: https://www.nngroup.com/articles/faqs-deliver-value/
- [A] NN/g, trustworthy design for a service business: https://www.nngroup.com/articles/trustworthy-design/
- [A] NN/g, show prices for common scenarios: https://www.nngroup.com/articles/show-prices-for-common-scenarios/
- [A] YMCA, fear of judgement and This Girl Can (quotes Sport England research): https://ymcayactive.org/girls-ymca-members-overcoming-fears/
- [A] Health Club Management, gymtimidation (first 100,000 characters read; the last 28,619 not read): https://www.healthclubmanagement.co.uk/health-club-management-features/Talking-point-Gymtimidation/33199
- [A] Warwick Aikido, beginners' guide: https://warwickaikido.com/beginners-guide/
- [A] One Championship, how to pick a martial arts class for your kid: https://www.onefc.com/lifestyle/how-to-pick-a-martial-arts-class-for-your-kid

Law and privacy
- [A] Linklaters, Data Protected: Bulgaria (digital age of consent 14): https://www.linklaters.com/en/insights/data-protected/data-protected---bulgaria
- [A] European Commission, Unfair Commercial Practices Directive page (mentions Directive 2019/2161 and 2021 guidance on reviews): https://commission.europa.eu/law/law-topic/consumer-protection-law/unfair-commercial-practices-law/unfair-commercial-practices-directive_en
- [A] Law Society Gazette, EU warns firms over misleading online consumer reviews (2022 sweep): https://www.lawsociety.ie/gazette/top-stories/2022/january/eu-warns-firms-over-misleading-online-consumer-reviews/

Pages that failed or were not usable (not cited as support)
- EUR-Lex Directive 2019/2161 (two URLs): empty result.
- NSPCC sports club checklist PDF: 404. sport.nspcc.org.uk/parents: no guidance on page. nspcc.org.uk/safeinsport: 403. CPSU checklist content only seen in a search summary [C].
- cxl.com direct fetch and University of Michigan aikido page: 403 (CXL read via Tavily; Michigan not read).
- MIT lead-response PDF (mortech.com): unreadable binary [C].
- Baymard phone-number article: not retrievable (page empty); the Baymard figures come from the checkout-form-fields page.
- wmtips.com Bulgaria messaging page: failed to load.
- NN/g testimonials URL: 404.

Repo files read (read-only): `dojo/brand.md`, `dojo/voice-and-copy.md`, `dojo/first-class.md`, `dojo/faq.md`, `dojo/offer-and-pricing.md`, `src/components/LeadForm.tsx`, `src/components/pages/FreeTrainingPage.tsx`, `docs/research/overnight-B-local-competitors.md` (first 60 lines).
