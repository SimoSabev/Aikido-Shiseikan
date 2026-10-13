# Shiseikan Aikido Dojo, Varna: Design and UX Research

Date: 2026-10-11. Scope: brand audit of the current Wix site, reference sites, conversion/UX practice, two art directions.

Method note. Page text and structure came from fetched HTML. Visual judgements are only made for pages I screenshotted (the current site, Imperial, TATORU). Awwwards, CSSDA, Godly, Siteinspire and Land-book searches surfaced no dojo or aikido winners, so the references below are real dojo and studio sites picked for UX, plus two Japanese heritage sites for tone. Where a claim comes from a vendor blog rather than data, it says so.

---

## 1. Current brand audit

Sources: https://www.aikidoshiseikan.com and /en (HTML theme variables, computed styles on the live page, full-page screenshot).

### Logo
- A circular blue wave that curls into an open C (close to an ensō), with the white kanji 誠 (makoto, "sincerity") riding the crest. Wordmark: "SHISEIKAN" in light blue, "AIKIDO DOJO" in deep blue, in a lightly brushed display face.
- The wave is the best brand asset. It already is a circle, which fits aikido's circular motion. Name reading 至誠館 and the meaning of 誠 should be confirmed with Sensei before it is used as a motif.
- Logo file: `cfcc84_26cfa144d0a04ba2bce69f4bd4d5bcd3~mv2.png` on static.wixstatic.com. It is a raster PNG, so request the vector original or trace it to SVG.

### Palette (extracted)
Logo pixels were sampled from the PNG. The rest comes from the site's Wix theme variables and live computed styles.

| Role | Hex | Evidence |
|---|---|---|
| Primary ink (headings, body text, nav and footer bg) | `#281A39` | Theme `color_15`. Computed text colour on 92 elements, the most common non-black. |
| Brand blue, deep | `#005E9D` | Logo outline and "AIKIDO DOJO" text. |
| Brand blue, mid | `#008BC6` | Logo wave body. Close to Wix `color_4` `#0088CB`. |
| Brand blue, light | `#6AB7DC` | Logo wave highlights and "SHISEIKAN" text. |
| Button/link blue | `#2061B7` (hover `#1D67CD`) | Theme `color_41`. CTA buttons on the live page. |
| Section tint, pale blue | `#BDE9FB` | Theme `color_12`/`17`. Instructor and CTA bands. |
| Background | `#F6F6F6` (also `#FAFAFA`, `#FFFFFF`) | Main page background, 36 and 20 elements. |
| Muted violet | `#5C5168` / `#8F8898` | Theme `color_14`/`13`. Hero band, secondary text. |

Not brand colours: `#ED1C24` red, `#FFCB05` yellow and `#116DFF` are untouched Wix defaults. The logo contains no red.

Contrast (WCAG ratios I computed):
- `#281A39` on white 16.2, on `#BDE9FB` 12.5.
- `#005E9D` on white 6.8, and white on `#005E9D` 6.8. Safe for buttons and links.
- `#008BC6` on white 3.8. Large text and graphics only.
- `#6AB7DC` on white 2.2. Never use for text on light backgrounds. On `#281A39` it is 7.3, so it works as text on dark.

### Fonts
Wix defaults: Arial Black for headings, Roboto for the nav, Arial and DIN Next Light for body. Nothing is distinctive, and none of it is self-hosted.

### Imagery and tone
- Real training photos, in colour: beginners, a kids group, an adult class, a gallery of about 10 images (throws, falls, warm-ups, seiza lines).
- Tone is warm, supportive and calm. The key line is "Дисциплина, сила и увереност за всички възрасти". The offer is clear: "Първа тренировка — безплатно".
- Structure: Новини, Програма, Начинаещи курс, Семинари, Партньори, Вход. Sections run Hero, What we offer (Beginners, Kids, Adults), Aikido path to harmony, Instructor Sensei Todor Getov (VI Dan), Gallery, Free-class CTA, Contact (Петко Стайнов 3, ССБ "Успех", 4 етаж).

### Problems to fix in the redesign
1. A free-class popup covers the hero on first load.
2. The instructor bio still says "над [XX] години опит". The English page shows the placeholder email `info@mysite.com`.
3. The schedule is not on the home page and no times are visible.
4. Hero text over the photo is low contrast. The instructor photo is blurred. There are large empty gaps between sections.
5. The nav has a "Вход" (login) item that ordinary visitors have no use for.
6. The stated "30 years of history" is not on the current site. Get the founding year and lineage or organisation affiliation from the dojo.

---

## 2. References

### Aikido and traditional arts
1. **Aikikai Hombu Dojo** https://www.aikikai.or.jp/eng/. Strength: lineage and authority. Full-screen photo slideshow, a card grid with one card per area, and a deep sitemap with separate pages for beginners', women's, children's classes and the practice schedule. Weakness: no trial CTA, the schedule is buried, and news items were unrendered templates in my fetch. Borrow: giving lineage its own quiet section, and a separate children's page.
2. **The Dojo USA (West LA)** https://thedojousa.com/. Strength: restraint, with kanji graphics and the five principles of aikido set as calm typography. Weakness (a counter-example): no trial CTA, pricing or kids content on the home page, and a text-heavy single column. Borrow: tone only.
3. **Aikido of Park Slope (Brooklyn)** https://www.aikidoofparkslope.com/. The best aikido conversion pattern I found. A hero with two CTAs (adult, kids), "Book a Free Trial Class" repeated in header, hero and FAQ, three beginner slots as cards, reassurance badges ("No experience needed", "No gi required"), plain adult pricing, and a beginner FAQ. Weaknesses: jargon left unexplained (gi, Shihan, dojo), a thin instructor section, and a contradiction between stated and listed class lengths. Borrow: the card-per-slot "try a free class" pattern and the reassurance badges. Fix the weaknesses.

### BJJ and martial arts, for UX and conversion
4. **Imperial Grappling Perth** https://imperialbjj.com.au/. Awwwards nominee in 2022; the live page has since been rebuilt. This is the strongest funnel I checked. Hero with giant type, a one-line audience statement ("kids, teens, adults, no experience needed, turn up in shorts and a t-shirt"), and a sticky "Book your free classes" button. Then numbered sections: who trains here (six age-group cards), meet the coach (stats and a lineage chain), a 5-step "your first class" path, a timetable with age-group filter tabs, three transparent pricing cards, and a map that loads on demand. Also WhatsApp, a skip link, and Google reviews. Borrow: nearly all of the IA. Do not borrow the dark gym-poster look.
5. **TATORU, Kumamoto** https://tatoru.com/en/. Awwwards Honorable Mention (Dec 2022, Fullscale). A bright, friendly hero with smiling instructors, headline set in white blocks, and a "Book a Free Trial / Visit" button. Same-day trials, and the gi and belt are lent free. Separate adult and kids timetable grids. Three languages. A chat booking option. Borrow: warmth over aggression, and the "we lend you a gi" reassurance. This matches the parent audience better than a fight-poster look.
6. **Gracie Barra** https://graciebarra.com/. A single "Book Your Free Class" CTA that opens a modal with "use my current location" to pick the nearest school. The class menu is split by audience (kids, women's, fundamentals). Weakness: repetitive content. Borrow: the booking modal, with no page change.
7. **Evolve MMA** https://evolve-mma.com/. "Book Your Trial Class Now!" repeats after nearly every section. The form carries qualifying dropdowns (age, location, class). Trust is layered: press logos, named-champion testimonials, and numbers. Weakness: no schedule or pricing visible. Borrow: CTA rhythm and layered proof. Skip the superlatives.
8. **Blue Wave BJJ** https://bluewavejiujitsu.com/. Age-named programmes (Little Waves 3-5, Rolling Waves 6-8, Big Waves 9-12, Adult), specific parent testimonials with sources, and a "communities we serve" list that helps local SEO. The wave naming happens to fit Shiseikan's own wave logo. Weakness: the schedule and trial are hidden behind a form.
9. **University of Jiu Jitsu (San Diego)** https://uojsandiego.com/. Hero: "All ages. All levels. Your first class is on us." It is short and answers age, skill and cost in one line. Anti-pattern to avoid: schedule and pricing gated behind a form, and an unexplained countdown timer.
10. **Renzo Gracie Academy (NYC)** https://renzogracieacademy.com/. Heritage shown with a founding year (1996) in the hero, a founder quote used twice, an FAQ that answers real objections, and transparent drop-in prices. Weakness: no trial, no rank or lineage on instructor cards. Borrow: the founding-year line and the FAQ.

### Japanese heritage and craft, for tone
11. **Ippodo Tea** https://global.ippodo-tea.co.jp/. "Since 1717" carries the heritage line without any decoration. Bilingual labels and a skip link. Borrow: the founding date as a quiet marker, and craft expressed through photography and copy rather than ornament.
12. **Hoshino Resorts** https://www.hoshinoresorts.com/en/. Identity comes from named places and specific vocabulary, with a persistent "Check Availability" CTA and "Since 1914". Borrow: specificity over cliché, and a persistent CTA.

Discovery sources to browse by hand, since search could not filter them for dojos: Awwwards (GSAP nominee list and the Sports category), Siteinspire, Land-book, Godly, and the Japanese galleries Choooodoii and MUUUUU.

---

## 3. Conversion and UX practice for a local martial arts school

Evidence quality: the numbers below come from vendor blogs (Clubworx, Zipper, Market Muscles) and are uncited by them. Treat them as practitioner consensus, not measured fact. The patterns do repeat across the real sites above.

### Primary CTA: the free first class
- One verb, one outcome: "Запиши безплатна тренировка". Use the same words in the sticky header button, the hero, after each section, and a mobile bottom bar.
- Put a risk-reducer beside it: "Без опит. Удобни дрехи. Кимоно не е нужно." (Imperial, TATORU and Park Slope all do this.)
- Booking should be one short form: name, phone, adult or child (age), preferred day. Add tap-to-call, and Viber or WhatsApp as alternatives. Replace the load-time popup with a calm sticky bar.

### Above the fold (mobile first)
Style and city in the first line ("Айкидо във Варна"), who it is for (деца, възрастни, начинаещи), the free-class CTA, a "next class" chip showing the next real session, and one real photo. Show the schedule link in the header on every screen.

### Schedule UX
- Findable in one tap and under 10 seconds on a phone. Text, not an image (an image-only timetable, seen on one academy site I fetched, fails search and screen readers).
- Day tabs plus a group filter (Деца, Начинаещи, Възрастни). Show start time, duration, level, instructor, and "what to wear". Each row has its own "Опитай" button that pre-fills the form.
- Add a live "Следваща тренировка: днес 19:00" chip computed from the timetable data.

### Kids versus adults paths
Two clear entry doors in the hero and the nav, each with its own page: age bands, safety and the "no striking, no competition pressure" philosophy for parents, a class day, and a parent FAQ (what to wear, can I watch, injuries, what age). Adults get a beginner-course page. Blue Wave and Imperial both show age-band cards working well.

### Trust signals
- Lineage and rank: Sensei Todor Getov VI Dan, with certificate or organisation affiliation, years of teaching, and the year the dojo was founded (to be provided; do not print "30 years" until confirmed).
- Specific proof: real photos of real classes, a few named parent and student quotes, and Google review count when it is large enough. Do not use stock photos.
- A short coach video, and the phrase "приятелска и подкрепяща среда" backed by specifics (class size, safe falling taught first).

### Beginner FAQ (content)
Cost; what to wear and bring; do I need fitness; is it dangerous; what age for kids; can I watch first; what is a dojo and what do the words mean (gi, sensei, dan); how long until first belt; do I need to buy a uniform; how does payment work.

### Local SEO
- JSON-LD: `LocalBusiness` with the most specific subtype available. Google's local-business guide asks for the most specific subtype and allows an array of types. `SportsActivityLocation` or `SportsClub` fit. It requires `address` and `name` and recommends `geo` (5+ decimals), `telephone`, `url`, `openingHoursSpecification` and `priceRange`. `aggregateRating` and `review` are only for sites that collect reviews of other businesses, so do not mark up the dojo's own reviews on its own site.
- Name, address and phone must match the Google Business Profile exactly. Pick the category (martial arts school), add hours, photos, and a first-class post, and ask for reviews.
- Bulgarian and English: separate URLs, `hreflang="bg"`, `hreflang="en"` and `x-default`, `lang` on `<html>`. Target phrases such as "айкидо Варна", "бойни изкуства за деца Варна", "самозащита Варна".
- FAQ content still helps users and AI answers, but Google no longer shows FAQ rich results for most sites.
- Seminars as `Event` markup. Photo alt text in Bulgarian.

### Accessibility
WCAG 2.2 AA. Use the contrast pairs above. Visible focus rings, 44px touch targets, a skip link, real text schedule, no autoplay video with sound, captions on any video, form errors announced. Respect `prefers-reduced-motion` everywhere.

### Performance
- Target LCP under 2.5s, INP under 200ms, CLS under 0.1 on a mid-range phone on 4G.
- Static site, self-hosted variable fonts (1 or 2 files, `font-display: swap`, subset to Latin plus Cyrillic), AVIF or WebP photos with explicit sizes, hero image preloaded, no third-party scripts on load.
- Load the map and any video only on click (Imperial does this).
- Wix pages carry a large runtime; the existing home page HTML is about 1.1 MB before images.

### Bulgarian-specific typography
Set `lang="bg"` so the browser can use Bulgarian letterforms where the font supports them. Test real Bulgarian copy, since long words wrap badly. Use `hyphens: auto` and `text-wrap: balance`. Do not use Japanese-style brush fonts for Cyrillic, and do not track out long Cyrillic words in all caps.

---

## 4. Two art directions

Cyrillic support below was checked against the Google Fonts metadata (`fonts.google.com/metadata/fonts`, subsets field). I verified that the Cyrillic subset exists, not how good the letterforms are. Review specimens with real Bulgarian text before locking either pair.

Fonts that look right for this brief but have no Cyrillic, so do not use them: Fraunces, Newsreader, Marcellus, Shippori Mincho, Instrument Serif, DM Serif Display, Bricolage Grotesque, Figtree.

### Direction A: "Прилив" (Tide and Ensō). Recommended
- Mood: bright, calm, welcoming, a little editorial. A morning dojo with washi-warm light. It keeps the current light site feel and the pale-blue bands, so it also suits a parent on a phone.
- Palette: ground `#F6F6F6` with a warmer paper tone, ink `#281A39`, brand blue `#005E9D` for buttons, `#008BC6` and `#6AB7DC` for illustration and large shapes, `#BDE9FB` for tints. One restrained warm accent only if needed (a muted vermilion used sparingly as a hanko stamp, never as a UI colour).
- Typography: display Zen Old Mincho (Cyrillic, mincho-style serif with a quiet Japanese feel, no brush kitsch), body Onest (Cyrillic, clear and friendly). Fallback pair: Cormorant Garamond with Manrope. Both pairs are two families total.
- Layout: generous negative space (ma), a wide hero with a single large photo and the wave, asymmetric two-column sections, a vertical column of small numbered sections (01 Кой тренира, 02 Сенсей, 03 Първата ви тренировка, 04 Програма, 05 Цени, 06 Къде сме), as Imperial does. Kids and adults get two big circular doors in the hero. Stats set in large numerals.
- Motion language:
  - Ensō draw: an SVG circle drawn with `stroke-dashoffset`, used as a loading flourish, a section marker, and the hover state on the main CTA. It completes when the form is submitted.
  - Ink-wash reveals: photos reveal through a soft circular `clip-path` or mask expanding from the centre, with a slight scale settle.
  - Scroll-driven transitions with CSS `animation-timeline: view()`, a GSAP ScrollTrigger fallback only where needed, and cross-document View Transitions as progressive enhancement.
  - Only `transform`, `opacity`, `clip-path`. No scroll-jacking, no parallax on mobile.
  - `prefers-reduced-motion: reduce`: the ensō is drawn static, reveals become instant fades or nothing, nothing loops.
- Signature moments:
  1. The logo's wave curls into a full ensō around the hero headline "Айкидо във Варна" as the page loads, then the circle slowly "breathes" at 1-2% scale.
  2. A "Следваща тренировка" chip that reads the timetable and says what is on today.
  3. "Вашата първа тренировка": five steps joined by one continuous line that draws as you scroll.
  4. The instructor section shows lineage as a flowing line from founder to Sensei, with the 誠 seal as a watermark.
  5. The CTA closes with the open circle that finally completes.

### Direction B: "Нощен прилив" (Night Tide)
- Mood: cinematic and focused, a dojo at dusk. Dark aubergine with the logo blues glowing like water light. More dramatic and more "premium martial art", but riskier for hesitant parents.
- Palette: ground `#281A39` deepened to about `#1A1026`, text `#F6F6F6`, `#6AB7DC` as the glow and link colour (7.3:1 on `#281A39`), `#008BC6` only for large shapes (4.3:1 on `#281A39`), `#BDE9FB` for highlights, a light paper section break to relieve the darkness.
- Typography: Geologica as a single variable family (Cyrillic, with sharpness and softness axes), light weights at very large sizes with tight tracking, and the heavier weights for UI. One font file keeps it fast. Alternative: Unbounded for display with Onest for body.
- Layout: full-bleed, immersive sections, a pinned scroll sequence where each aikido principle (irimi, tenkan, kuzushi) is shown as a line-drawn path of motion over photography, then a light "practical" half with schedule, pricing and map.
- Motion language: a slow water-light gradient behind the hero (CSS only, no video on mobile), text split into lines that rise, pointer-following glow on desktop, a pinned horizontal gallery on desktop and a plain list on mobile. Same reduced-motion rules as A.
- Signature moments: the dark-to-light "dawn" transition when you reach the schedule, a wave line that follows your scroll progress along the page edge, and a closing footer where the wave and ensō merge.

### Recommendation
Build Direction A as the base, because the audience is parents, adult beginners and curious locals who need to feel safe and be able to act in under a minute, and TATORU, Imperial and Park Slope all show that warm and clear beats dramatic. Borrow one idea from B: a single dark "dusk" band (the free-class CTA and footer, in `#281A39`) so the page has a moment of depth. Keep every animated piece decorative, and keep the timetable, form and phone link plain, fast and fully usable with motion off.

Items the dojo must supply before launch: founding year, organisation affiliation and certificates, a real years-of-experience figure for Sensei, a real contact email, the full timetable with ages and levels, prices, 3-5 real parent and student quotes, and the vector logo.

---

## Sources
- Current site: https://www.aikidoshiseikan.com and https://www.aikidoshiseikan.com/en
- Aikikai Hombu: https://www.aikikai.or.jp/eng/
- The Dojo USA: https://thedojousa.com/
- Aikido of Park Slope: https://www.aikidoofparkslope.com/
- Imperial: https://imperialbjj.com.au/ and https://www.awwwards.com/sites/just-another-web-design-tutor
- TATORU: https://tatoru.com/en/ and https://www.awwwards.com/sites/tatoru
- Gracie Barra: https://graciebarra.com/
- Evolve MMA: https://evolve-mma.com/
- Blue Wave BJJ: https://bluewavejiujitsu.com/
- University of Jiu Jitsu: https://uojsandiego.com/
- Renzo Gracie Academy: https://renzogracieacademy.com/
- Ippodo Tea: https://global.ippodo-tea.co.jp/
- Hoshino Resorts: https://www.hoshinoresorts.com/en/
- Martial arts site roundup: https://colorlib.com/wp/martial-arts-website-examples/
- Trial-booking practice (vendor blog, uncited figures): https://www.clubworx.com/blog/why-your-martial-arts-schools-website-isnt-getting-you-trial-bookings-and-how-to-fix-it
- Google LocalBusiness structured data: https://developers.google.com/search/docs/appearance/structured-data/local-business
- Google Fonts metadata (Cyrillic subset check): https://fonts.google.com/metadata/fonts
