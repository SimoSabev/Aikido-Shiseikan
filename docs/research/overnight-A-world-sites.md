# Research A: best-in-class martial-arts and boutique-studio sites

Scope: what aikido, judo, karate, BJJ and kendo organisations, plus boutique studios (climbing, yoga, boxing, fitness), do on their sites, and what fits Shiseikan (Varna). Visited 2026-10-13 and 2026-10-14.

Fixed owner decisions respected here (see `dojo/brand.md`): light design, real dojo photo as hero background, no dark gradient over photos, no ticket cards, ensō rings, stat strips, ghost kanji, glow buttons, pills, eyebrow on every section, slow motion only in the first section entrance, ONE call to action ("Запиши се безплатно").

Facts about the dojo used for fit (from `dojo/classes.md` and `dojo/people.md`): 9 classes per week, 4 kinds (kids, morning adults, adults, family), at most 2 classes on a day, first class free, one head instructor (Sensei Todor Getov, VI Dan Aikikai).

## 0. How to read this, and honest limits

- Evidence tags: **[T]** = read from the page text through the fetch tool (a small model summarises the page, so wording is paraphrased and layout colour is mostly invisible). **[S]** = seen in a real screenshot (mobile 375x812 and/or desktop 1280x800).
- 26 sites opened successfully (list in section 1). Screenshots exist for 12 of them. Motion (entrance animation, scroll effects) cannot be judged from a static screenshot, so motion notes only state what was visible: sliders, looping video, popups, carousels.
- Not reached (so not used): kodokan.org (certificate host mismatch), gracieacademy.com (expired certificate), aikidoberkeley.com (DNS), atosjiujitsu.com (redirect to a host that does not resolve), budokwai.org (empty page), rumble.com and rumble.fit (403 or empty), a Zurich Aikikai dojo and Yokohama AikiDojo (host not found), y7studio.com (loads a personal blog, not the yoga studio). No Japanese judo site was loaded, so judo is covered through UK clubs only.
- The "boutique yoga" slot is thin: CorePower is a large chain, not a boutique. Climbing (Movement, Boulderwelt, Brooklyn Boulders), boxing (Rumble, Gleason's) and fitness (Barry's) are the real boutique evidence.

## 1. Sites opened (26)

| # | Site | Discipline / type | Region | Evidence |
|---|---|---|---|---|
| 1 | aikikai.or.jp/eng | Aikikai hombu | Japan | T, S |
| 2 | yoshinkan.net | Yoshinkan hombu dojo | Japan | T, S |
| 3 | jka.or.jp/en | Karate (JKA) | Japan | T |
| 4 | kendo-fik.org | Kendo (FIK) | Japan/intl | T |
| 5 | aikidoofparkslope.com | Aikido, Aikikai | US | T, S |
| 6 | baymarinaikido.com | Aikido | US | T, S |
| 7 | aikidoinfredericksburg.org | Aikido | US | T, S |
| 8 | neaikikai.org | Aikido, Aikikai | US | T |
| 9 | aikidoofberkeley.com | Aikido | US | T |
| 10 | aikido-west.org/joining | Aikido | US | T |
| 11 | thedojousa.com | Aikido, iaido | US | T |
| 12 | londonaikikai.com | Aikido, Aikikai | UK | T, S |
| 13 | kokikai.de | Aikido (Kokikai), English-language | Germany | T, S |
| 14 | budokwai.co.uk | Judo, BJJ, oldest club in Europe | UK | T |
| 15 | raystevensacademy.co.uk | Judo, BJJ, kickboxing | UK | T, S |
| 16 | graciebarra.com | BJJ network | US/intl | T, S |
| 17 | renzogracieacademy.com | BJJ, Muay Thai | US | T |
| 18 | uojsandiego.com | BJJ | US | T, S |
| 19 | thedojonyc.com | BJJ, Muay Thai | US | T |
| 20 | movementgyms.com | Boutique: climbing, yoga, fitness | US | T, S |
| 21 | boulderwelt.de | Boutique: bouldering | Germany | T |
| 22 | brooklynboulders.com | Boutique: climbing, boxing, yoga | US | T |
| 23 | corepoweryoga.com | Yoga (chain) | US | T |
| 24 | barrys.com | Boutique fitness | US/intl | T |
| 25 | rumbleboxinggym.com | Boutique boxing | US | T |
| 26 | gleasonsgym.com | Boxing, heritage gym | US | T |

## 2. Site by site

### 2.1 Aikido and traditional arts

**1. Aikikai Foundation (hombu), https://www.aikikai.or.jp/eng/ [T, S desktop]**
- Hero: full-bleed two-photo split of real training (a close technique on the left, a large crowded mat on the right). Logo top left, small menu icons top right. A translucent grey news strip with dated items sits over the lower third of the photo.
- CTA: informational only ("List of News", "Read more", "About Enrollment", "Contact Us"). No booking action.
- Schedule: not on the home page. Linked pages per class type (regular/beginner/women, children, academy).
- Trust: foundation status in the logo, links to Doshu message and founder biographies, governance pages. No instructor names on the home page.
- Motion/mobile: image slideshow of ten photos with no headline. Raw template placeholders (`{{n.news_title}}`) showed in the fetched markup for news and events.
- Steal: real, large, unposed mat photography as the whole first impression; heritage shown through links, not slogans.
- Avoid: no action for a newcomer; text strip covering the photo; unrendered placeholders.

**2. Yoshinkan Honbu Dojo, https://yoshinkan.net/ [T, S desktop]**
- Hero: white page frame, round emblem top left, plain nav, then one real photograph of a live throw in a wooden hall (spectators visible). A vertical Japanese tagline is set in black on white at the left of the photo. Quiet and orderly, no overlay on the photo.
- CTA: no single hero button. A row of banners below the hero includes a "visit and trial" banner. A join-info link sits in the intro. The FAQ ends with a banner back to the visit page.
- Schedule: not inline. A PDF timetable link. Opening hours per weekday are written in the address block (closed Mondays and public holidays).
- Trust: names the founder (Shioda Gozo) as direct lineage in the main headline; states use by Tokyo police; member and parent testimonials across age groups; gallery of 12 images; observe-without-booking policy.
- Mobile/motion: on the 375px emulation the page was a blank white frame after 3 s (likely an intro or loading effect; not confirmed).
- Steal: lineage stated in the first headline; permission to come and watch without booking; footer lists three nearby stations with walking times.
- Avoid: PDF timetable; trial booking only by form or phone; blank first paint on a phone.

**3. Aikido of Park Slope, https://aikidoofparkslope.com/ [T, S mobile and desktop]**
- Hero (desktop): left column with a small eyebrow, italic "Welcome to", large serif H1 "Aikido of Park Slope", one paragraph (since 1981, non-competitive, nonprofit, named head instructor with 7th Dan Aikikai Shihan), two buttons. Right column: a framed real photograph of a throw with a small kanji label in the corner. Header has a persistent red button for the free trial.
- CTA wording: "Book a Free Trial Class" (solid, adults) and "Book a Free Kids or Teens Trial Class" (outline). Repeated under "Start with a free class". Kids and adults use different booking systems.
- Schedule: home shows three starter sessions (two weekday evenings and one Saturday midday). The full schedule page is an embedded weekly grid with separate adult, kids/teen and weapons (jodo) sections. Basics classes named in prose with times; no beginner badges.
- Trust: year founded, "oldest and largest" claim, nonprofit status, head instructor rank in the first paragraph, FAQ with price and address.
- Mobile [S]: logo, eyebrow, serif H1, a long grey paragraph, then the primary button at the very bottom of the first screen; the second button is cut off. Light grey body text on white is low contrast.
- Steal: rank and lineage inside the first paragraph; separate adult and kids entry; FAQ answers cost, address, transit; "not a fight club" framing; persistent header button.
- Avoid: long paragraph before the button on a phone; two equal-weight CTAs; grey body copy.

**4. Bay Marin Aikido, https://baymarinaikido.com/ [T, S mobile]**
- Hero: darkened sunset photo of silhouetted aikidoka mid-roll, H1 "Harmony Through Movement", sub "Discover Aikido", one button "LEARN MORE" that goes to the contact page.
- Free class lives only in the nav ("Register For a Free Class", adults and kids). Registration page: 5 fields (name, email, phone, class choice, "what draws you to Aikido?"), button "Sign Up", reassurance line "no prior experience necessary, bring comfortable clothing".
- Schedule: three image tiles ("Why Aikido", "Class Schedule", "Contact") with no times on the home page.
- Trust: four short testimonials, member profile posts ("Meet Our Member"), upcoming seminars with guest names.
- Steal: the short, human registration form and the "what draws you" question; member profile posts.
- Avoid: vague hero CTA ("Learn more") while the real offer hides in the menu; darkened stylised photo that does not show the dojo.

**5. Aikido in Fredericksburg, https://www.aikidoinfredericksburg.org/ [T, S mobile]**
- Hero: banner text "We offer a FREE trial class", rotating training photos, button "Online Free Class Sign-Up!" (repeated at the bottom and in a second block).
- Trust: about 20 student and parent testimonials mentioning seminars, black belt, community.
- Mobile [S]: a huge logo and an empty blue "Home" title band push the first sentence and button to the lower third of the screen; a floating "Contact us" chat bubble sits over content.
- Schedule: "Upcoming classes" heading with no visible content in the fetched text; schedule sits behind a nav link.
- Steal: the offer is the first sentence; testimonials as a long block.
- Avoid: logo and title band eating the first screen; map link placeholder ("#"); two different sign-up targets.

**6. New England Aikikai, https://www.neaikikai.org/ [T]**
- Hero: name and one line ("Japanese martial arts for all in the Boston area").
- CTA: "Sign Up" in the nav; a mid-page section titled "Beginners Welcome" names a specific free class (Saturday 11 to 12), tells people to wear loose comfortable clothing, and links to a beginner page.
- Schedule page [T]: stacked list, one heading per weekday, class name plus time range, divider between days. Only one Sunday session is labelled for children, families and beginners.
- Trust: founding story (1966), founder was one of the last live-in students of the art's founder, anniversary section, guest shihan named.
- Avoid: copyright 2016; instructor bios only on a sub-page.
- Steal: a named free beginner slot, plain stacked day list, clothing instruction in one sentence.

**7. Aikido of Berkeley, https://aikidoofberkeley.com/ [T]**
- Hero: centred quote from the founder ("There are no contests in the Art of Peace"), then a short statement and a button "Welcoming New Students".
- Schedule: events list (seminars, camps) with dates; the weekly calendar is a separate page.
- Trust: chief instructor named with "50 years of continuous training", "classes seven days a week", press and testimonial pages.
- Avoid: first button is not an action to book.

**8. Aikido West, https://aikido-west.org/joining [T]**
- "Getting Started" page: single column, bold H3 per section. Three entry paths (beginners series twice a week, drop-in all-level classes, membership). Membership includes a free first month. Pre-arrival checklist: sign waiver online, arrive 10 to 15 minutes early, what to wear, buy a uniform later. Closing warm line before an email prompt. Nonprofit since 1974.
- Steal: the three-path structure and the checklist tone; scholarship mention as an inclusion signal.
- Avoid: first action is "see the class schedule", not "book".

**9. The Dojo USA (Los Angeles), https://thedojousa.com/ [T]**
- Hero is an event banner (seminar flyer) with "COME JOIN US". Kanji images mark sections with no translation. Schedule is on a Classes page. Lineage text: founded by a late sensei, continued by his widow; affiliated society linked; five personal principles in a list. Footer: address, directions, Instagram, Yelp.
- Steal: a short principles list in plain words.
- Avoid: an event poster as the whole hero; untranslated kanji as decoration (also banned for us).

**10. London Aikikai, https://www.londonaikikai.com/ [T, S mobile]**
- Hero [S mobile]: top strip with phone and email, black header with the blue wordmark and "Est. 1968", a photo slider (visible pause control) of a public demonstration with many students in hakama, then a thin large-tracked H1 and the line "Tradition - Lineage - Excellence".
- CTA: no button. Contact the head instructor by email, phone, text or WhatsApp. A tile links to "Information for Beginners". Beginners page contains no price, no first-class description, only contact and etiquette links.
- Schedule: plain text lines by day. Adult and children's groups separate (children split by age). Internal inconsistency (a Thursday class mentioned but absent; a Saturday closure note for a past date).
- Trust: instructor name with 7th Dan Shihan, founder named (a famous Aikikai shihan), gradings issued by Aikido World Headquarters in Tokyo, membership of national bodies, history page, founder photo.
- Steal: lineage stated as a short chain (founder -> hombu gradings -> current head); phone and email at the very top.
- Avoid: no button; stale dates; copyright 2016; very light thin type on a pattern background.

**11. Kokikai Berlin, https://kokikai.de/ [T, S mobile and desktop]**
- Hero [S]: full-width real class photo (beginners in orange belts) with a dark wash, left-aligned: small caps line "Berlin's only English-language aikido dojo", H1 "Learn Aikido in English", one line "Monday and Wednesday evenings, Mitte, Berlin". Two buttons: red filled "Try Your First Free Class" and white outline "What to Expect".
- Mobile [S]: header with menu ring; the whole message and both full-width buttons fit inside the first ~460px of an 812px screen.
- Schedule: two sessions in a simple list (day, time, 90 minutes, venue linked to a map).
- First class page [T]: H1 "Your First Class". Sections: What Happens in a Class (six numbered steps), What to Bring, Common Questions (fitness, injury, experience, language, clothing, length, age, how to sign up), When and Where. Primary button "Register ..." and a secondary link. Friendly, second-person tone.
- Trust: three student quotes with first name and years trained, "first in Europe" and "only in Berlin" claims, address with map, legal notice link.
- Avoid: bottom of home page splits attention with two different join actions; dark overlay (we cannot copy the overlay); instructor not shown.
- Steal: this is the closest model for us: one offer, one red button, one outline link, a dedicated "Your First Class" page, testimonials with duration.

### 2.2 Judo, karate, kendo

**12. Budokwai, https://budokwai.co.uk [T]**
- Text-led home with no hero photo: "Europe's Oldest and Most Prestigious Judo and Martial Arts Club, Established 1918", centenary logo. Heritage content: founder named as the father of British judo, archive items (old bulletins, a 1938 throws manual).
- CTA: low-key; booking through a third-party app; beginner courses by reception. A 10-week "Judo ABC" course includes uniform, introductory licence and grading fee, offered three times a year.
- Schedule: dated text blocks for the term; weekly timetable on its own page.
- Steal: a concrete beginner course with what is included and when it starts; archival texture as proof of age.
- Avoid: heritage without any visible first action; no photo on the home page.

**13. Ray Stevens Academy, https://www.raystevensacademy.co.uk/ [T, S mobile]**
- Hero [S mobile]: blurred photo with the large academy logo and script lines filling the screen, "FREE FIRST CLASS" and "BOOK NOW" in the top right near the menu, a Google rating strip (5.0, 10 reviews) pinned at the bottom.
- Trust: founder is a former national-team Olympian (text), accreditation logo strip (federations, a national club standard), personal welcome note.
- Schedule [T]: usual timetable as a PDF image, plus a live booking calendar (week or month). Beginner courses on a separate block ("suitable for 16+").
- Steal: free-first-class plus button in the header zone; logo strip of affiliations.
- Avoid: logo as the hero; blurred photo; PDF timetable; copyright 2021.

**14. JKA (karate), https://www.jka.or.jp/en/ [T]**
- Institutional: logo and mission line, large nav (join, matches, masters, philosophy), news feed, event banners, sponsor block. State recognition ("recognised by the Cabinet Office") up front; chairman column; videos.
- Steal: heritage through a "Masters" page and philosophy section kept off the home page.
- Avoid: banner clutter; shop prompts as first CTAs.

**15. International Kendo Federation, https://www.kendo-fik.org/ [T]**
- Slider hero with desktop and mobile image versions, no headline; menu toggle; zone-based tournament menus; affiliation logos (sports bodies). Footer copyright from 1998.
- Steal: separate image crops for desktop and mobile.
- Avoid: no message, no action.

### 2.3 BJJ and combat academies

**16. Gracie Barra, https://www.graciebarra.com/ [T, S mobile]**
- Hero: team photo, H1 "JIU-JITSU FOR EVERYONE", sub "Getting started at Gracie Barra is easy", button "Book Your Free Class". The button opens a "choose your school" modal with a locate-me option.
- Mobile [S]: a full-screen consent dialog (necessary, preferences, statistics, marketing toggles; Allow all, Allow selection, Deny) covers the entire first screen.
- Schedule: none; class categories only (kids, women, three levels, privates).
- Trust: founder name and year (1986), claim of 1,000+ schools, founder quote, news feed.
- Steal: free class in the nav, hero and mid-page with identical wording.
- Avoid: modal consent dialog over the whole first mobile screen; location chooser (we have one dojo).

**17. Renzo Gracie Academy, https://www.renzogracieacademy.com/ [T]**
- Hero: H1 "Brazilian Jiu-Jitsu, Muay Thai, and MMA in NYC", founded 1996 line, "Not in New York? Find an affiliate" prompt, founder quote. Grid of about 15 instructors. Hours and drop-in prices in the FAQ. Schedule on a separate page. No testimonials. Footer: address, phone, social, link groups.
- Steal: a long-standing heritage line right under the H1; drop-in prices disclosed in FAQ.
- Avoid: instructor wall (we have one head instructor); no strong free-class action.

**18. University of Jiu Jitsu, https://uojsandiego.com/ [T, S mobile]**
- Hero [S mobile]: sticky top bar with three actions (Call us, Schedule, Web special), logo, then a darkened dojo photo with a Google badge (5.0), small line "All ages. All levels.", giant H1 "YOUR FIRST CLASS IS ON US.", short reassurance paragraph, full-width button "CLAIM YOUR FREE CLASS". Sage-green button colour.
- Schedule: gated behind a form and a popup ("limited time, online exclusive offer").
- Trust: Google rating and about 17 reviews quoted; instructors named in reviews, no credentials.
- Steal: the three-action mobile top bar (call, schedule, offer); H1 that is the offer itself; reassurance sentence directly under it.
- Avoid: gating the schedule; "limited time" urgency (wrong tone for a dojo).

**19. The Dojo NYC, https://thedojonyc.com/ [T]**
- Hero: slideshow of five training photos, "Welcome to the dojo", italic tagline. CTA "GET STARTED TODAY" twice, "Book a Free Trial" on every programme card, "FREE TRIAL" in the nav (all lead to a contact page). Schedule is an image with a "view fullsize" link. Affiliation (a world champion's team) named; founder named.
- Steal: the same offer wording in nav, hero and each card.
- Avoid: schedule as an image.

### 2.4 Boutique studios

**20. Movement, https://www.movementgyms.com/ [T, S mobile]**
- Hero: looping video with pause control, "welcome to movement", sub "climbing, yoga, and fitness for every body", single button "Join Now". Then three activity sections each with a "Try ..." link, a 15-day trial offer block, four member quotes, closing CTA.
- Mobile [S]: navy header with location pin; a newsletter popup opens over the content on first load.
- Schedule: none on home.
- Steal: one verb on one button; trial terms stated in full (15 days, gear included).
- Avoid: first-load popup; location pickers.

**21. Boulderwelt, https://www.boulderwelt.de/ [T]**
- Home leads with a login banner for the ticket app and the line "Wir lieben Bouldern!". The only call to action is a text link to the list of halls. Opening hours are plain text on each hall card. Footer is legal-only.
- Steal: opening hours as plain text on the same card as the address.
- Avoid: no hero image and no booking button; the first banner is for existing members.

**22. Brooklyn Boulders, https://www.brooklynboulders.com/ [T]**
- Full-width image hero (separate desktop and mobile files). Section headings "CLIMBING + COMMUNITY", then "MORE INFO" and "JOIN NOW". Programme list (fitness, climbing, boxing, yoga) with schedule on a Classes page. Footer repeats Join Now, a waiver link and a sliding-scale membership link.
- Steal: sliding-scale or inclusion link in the footer; waiver link in the footer.
- Avoid: the hero has no headline; a cookie banner with Accept and Decline over the page.

**23. CorePower Yoga, https://www.corepoweryoga.com/ [T]**
- Hero: photo with "Try a Free Week!", sub "Find your flow with a week of free unlimited yoga", button "Start My Free Week". Second carousel slide with a different offer, rotating banner above the header. Reviews with first name and class type. Footer grouped in 3 columns, with app badges.
- Steal: the headline states the offer in plain words; reviews credited to class type.
- Avoid: stacked promos and carousel; marketing-style SMS opt-in forms.

**24. Barry's, https://www.barrys.com/ [T]**
- Hero: Red Room photo or video, promo badge, "Try the best workout in the world", button "Book Your First Class" in header, mid-page, near newsletter. "What to Expect in Your First Workout" video. Stat "8+ Million Strong", three named testimonials.
- Steal: "What to expect in your first workout" as a dedicated, short piece.
- Avoid: superlatives, stat counters (banned for us), promo date badges.

**25. Rumble Boxing, https://rumbleboxinggym.com/ [T]**
- Hero: red brand ground, all-caps H1 "HIT HAPPENS. RELEASE IT AT RUMBLE.", trainer photo, "Book A Class" in the header and repeated; no schedule on home (go to studio finder).
- Footer: tagline plus six link columns, accessibility review badge.
- Avoid: placeholder "#" button; loud all-caps tone does not fit a dojo.

**26. Gleason's Gym, https://www.gleasonsgym.com/ [T]**
- Hero: red textured banner and the line "The Cathedral Of Boxing"; heritage in numbers (89 years, 137 world champions, 40 trainers) with some numbers inconsistent between text blocks; alumni names; schedule as PDFs; hours in the header bar. No prominent sign-up button; copyright 2024.
- Steal: hours in a bar under the header on every page.
- Avoid: stat counters, mismatched numbers, no obvious sign-up.

## 3. Cross-site observations (counts from the 26 sites)

| Observation | Sites |
|---|---|
| Free or trial class as the primary hero button | Park Slope, Kokikai, Fredericksburg, Gracie Barra, UOJ, Ray Stevens, CorePower, Barry's, Dojo NYC |
| Hero offer hidden in nav or replaced by a vague button | Bay Marin ("Learn more"), Berkeley ("Welcoming New Students"), Gleason's, Aikikai hombu |
| Schedule shown as stacked day list | NE Aikikai, London Aikikai (text lines) |
| Schedule as weekly grid | Park Slope |
| Schedule as PDF or image | Yoshinkan, Ray Stevens (PDF), Gleason's (PDF), Dojo NYC (image) |
| Schedule gated or absent from home | UOJ (gated), Gracie Barra, Renzo, Movement, Barry's, Rumble |
| Lineage stated in a headline or the first paragraph | Yoshinkan, Park Slope, London Aikikai, NE Aikikai |
| Testimonials with first name and a duration or class type | Kokikai, CorePower |
| Darkened photo behind white text | Kokikai, UOJ, Bay Marin, London slider (photo only) |
| Light-ground design with photo in a frame or beside the text | Park Slope, Yoshinkan |
| Persistent header action button | Park Slope, Gracie Barra, Ray Stevens, Rumble, Barry's |
| Popup or full-screen dialog on first mobile load | Gracie Barra (consent), Movement (newsletter) |

## 4. Synthesis: layout patterns that fit our constraints

### 4.1 Hero variants

| Variant | Description | Evidence | Fit |
|---|---|---|---|
| H-1 Photo field with a solid light text panel (recommended) | Real dojo photo full-bleed behind. On desktop a solid washi panel (not a gradient) sits left or bottom-left holding H1, one sentence, one button, one text link. On a phone the photo shows uncovered in the top half, and the panel is a solid sheet from the lower half down with the full-width button inside the first 812px. Entrance (clip or slide of the panel, about 1.8 s, once) is the only slow motion. | Kokikai proves the content set fits in 460px; Park Slope proves a light ground reads as dignified. | Meets "photo as background" and "no dark gradient". Contrast on the panel is guaranteed (AA). |
| H-2 Split hero | Text left on washi, framed photo right (a rectangle with no overlay). Mobile: photo first, then text. | Park Slope desktop; Yoshinkan. | Photo is not the background. A fallback if no single photo is strong enough for H-1. |
| H-3 Text straight on the photo | Only if the chosen photo has a large uniformly light area behind the text. Contrast must be measured, not eyeballed. | None of the sites does this well on mobile; all darken. | High risk. Do not use unless a photo passes AA at every breakpoint. |
| H-4 Darkened full-bleed photo with white text | Kokikai, UOJ, Bay Marin. | Works commercially. | Rejected: the owner banned a dark gradient or wash over photos. |

Hero contents, in order: H1 says what and where (discipline plus city); one sentence says who it is for and that the first class is free and no experience is needed; one filled button "Запиши се безплатно"; one quiet text link below it (for example "What to expect"). A line with the next class times can sit under the button (Park Slope shows starter sessions; NE Aikikai names the free slot). No second equal-weight button (Park Slope and Kokikai both show the cost of splitting attention). Keep the paragraph to 2 or 3 short lines on a phone, because Park Slope's long paragraph pushed its own button to the screen's edge. Body text must stay dark on light (Park Slope's grey copy lost contrast).

### 4.2 Call to action placement

- One wording everywhere (Gracie Barra, Dojo NYC and Barry's repeat their exact words). Ours: "Запиши се безплатно".
- Placements that recur on the better sites: header (persistent, right), hero, after the schedule, after "your first class", footer. Not more.
- On a phone, a thin top action bar like UOJ (call, schedule, offer) is the one device worth borrowing, with the button in the brand CTA colour. Keep it to two or three actions, and keep the offer as the dominant one.
- Kids versus adults: one button. Park Slope uses two booking systems and two buttons; London Aikikai splits tables. For us a single form with the chosen class kind preselected (the project already supports `?slot=` preselection) avoids the fork.
- Avoid a button whose label does not match its target ("Learn more" to contact, Bay Marin).

### 4.3 Schedule variants

| Variant | Description | Evidence | Fit |
|---|---|---|---|
| S-1 Stacked day list | One heading per weekday, class lines under it, each line with time range, group name, and a tint-coloured marker plus a text label so colour is not the only cue. Optional "sign up" link on each line. Mobile default. | NE Aikikai (plain stacked list), London Aikikai (text lines). | Best for 9 classes and at most 2 per day. Works with the four-colour kind system. |
| S-2 Weekly grid | 7 columns, tinted blocks with dark text. Desktop only, mobile falls back to S-1. | Park Slope (embedded weekly grid). | Fine at desktop widths; do not scroll horizontally on a phone. |
| S-3 Home teaser | The next 2 or 3 classes with day and time, under the hero button, with a link to the full schedule. | Park Slope "Start with a free class"; NE Aikikai free Saturday slot. | Fastest answer to "when can I come?" |
| S-4 Kind filter | Text tabs (kids, morning, adults, family) instead of pills. | Park Slope separates adult, kids/teen, weapons sections. | Optional; four kinds is small enough to skip filtering. |
| S-5 PDF, image, gated form, third-party calendar only | Yoshinkan, Gleason's, Dojo NYC, UOJ, Ray Stevens. | Common. | Rejected: not readable, not indexable, not accessible on a phone. |

### 4.4 First-class sections

- Home section (short): three to six numbered steps in plain words, modelled on Kokikai's six steps (arrive early and change, walk to the mat, warm up, learn with a partner, bow out). One line on what to wear and bring (Bay Marin: comfortable clothing; Kokikai: no uniform needed). One line that watching is allowed if the owner confirms it (Yoshinkan allows observing without booking).
- Dedicated page "Your first class" with FAQ in short question and answer pairs: fitness, injury, age, experience, clothing, length, language, how to sign up (Kokikai). Add an "arrive 10 to 15 minutes early" checklist (Aikido West). Do not state any cost, rule or timing the dojo has not confirmed (see `dojo/first-class.md`, items marked DRAFT).
- Form: keep it as short as Bay Marin's (name, phone, age or kids or adult, optional chosen class, optional "what draws you"). Reassurance sentence beside the button: no experience, free, no obligation.
- A named beginners course with start date and inclusions, if the dojo has one (Budokwai "ABC" course shows how to state what is included).

### 4.5 Instructor section

- One teacher, shown once, near the first-class section: portrait, name, rank, role, and a sentence of lineage. Park Slope puts rank in the first paragraph; London Aikikai states the lineage as a short chain; NE Aikikai tells the founder's story in a paragraph. Use only facts already confirmed in `dojo/people.md`; do not invent a biography.
- Avoid instructor walls (Renzo Gracie) and credential claims that cannot be verified.
- Visiting teachers (seminars) can appear as a single plain list with dates, not as cards (Bay Marin and Berkeley list seminars with names and dates).

### 4.6 Trust

- Lineage in words (Yoshinkan, London Aikikai, NE Aikikai) beats numbers. Stat counters (Gleason's, Barry's, Gracie Barra) are on the brand ban list.
- Testimonials: first name plus how long they have trained, three or four, real only (Kokikai). If none exist yet, leave the section out instead of inventing.
- Review rating badges (UOJ, Ray Stevens) work only if a real, linkable profile exists.
- Affiliations as a plain row of logos (Ray Stevens) only for bodies the dojo actually belongs to.
- A real, large, unposed photograph does more than any text (Aikikai hombu, Yoshinkan).

### 4.7 Footers

| Element | Evidence | Recommendation |
|---|---|---|
| Repeat the single button | Brooklyn Boulders footer repeats "Join Now" | Yes |
| Address with map link and nearby transport with walking times | Yoshinkan (three stations), London (map link) | Yes: bus or trolley stops if confirmed |
| Phone and email at the top and bottom | London Aikikai | Yes: tap-to-call on a phone |
| Hours as "next classes", not a long grid | Gleason's header bar | One line plus link |
| Social links | Almost all | Plain text or icon links only |
| Legal, privacy and cookie links | Boulderwelt, CorePower | Required in Bulgaria and the EU |
| Waiver or sliding-scale link | Brooklyn Boulders | Only if the dojo has one |
| Accurate year | Stale dates found on London, NE Aikikai, Ray Stevens, Gleason's | Generate the year in code |

### 4.8 Motion and mobile behaviour (observed)

- Sliders: Aikikai hombu, London Aikikai (with a pause control), FIK, Fredericksburg, Dojo NYC, CorePower. None carried the message on its own. Use a single still photo.
- Looping video: Movement and Barry's (with pause controls). Not needed.
- First-load popups and dialogs: Gracie Barra (consent), Movement (newsletter). Show the cookie notice as a small bottom bar, never a full-screen wall.
- Sticky actions: UOJ top bar (call, schedule, offer); Park Slope header button. Pattern is useful on a phone.
- Mobile first screen test: the photo and a visible button must both be in the first 812px. Kokikai and UOJ pass; Park Slope barely; Fredericksburg, Gracie Barra, Movement fail.

## 5. Anti-patterns (seen on these sites, with the reason)

| Anti-pattern | Seen at | Why it hurts |
|---|---|---|
| Hero button says "Learn more" or "Welcoming new students" and the real offer is in the menu | Bay Marin, Berkeley | The one action is not the one visible action |
| Two or three different join routes at the bottom | Kokikai (Meetup and booking site) | Splits attention |
| Equal-weight second hero button | Park Slope | Dilutes the offer |
| Long intro paragraph before the button on a phone | Park Slope | Button lands on the screen edge |
| Logo as the hero, blurred photo | Ray Stevens, Fredericksburg | No message, no proof |
| Full-screen consent or newsletter popup on arrival | Gracie Barra, Movement | Hides the content on a phone |
| Schedule as PDF, image or form-gated | Yoshinkan, Gleason's, Dojo NYC, UOJ, Ray Stevens | Unreadable on a phone, not indexable |
| Fake urgency ("limited time", dated promo badges) | UOJ, Barry's, CorePower | Wrong tone for a dojo |
| Stat counters and superlatives | Gleason's, Barry's, Gracie Barra | On the brand ban list; some counters contradicted nearby text |
| Placeholder links and unrendered templates | Rumble ("#"), Fredericksburg (map "#"), Aikikai hombu (`{{...}}`) | Looks broken |
| Stale dates and copyright years | London Aikikai (2016 and past closure note), NE Aikikai (2016), Ray Stevens (2021), Gleason's (2024) | Signals a dead dojo |
| Untranslated kanji used as decoration | The Dojo USA | Ghost kanji is banned; adds nothing for a parent |
| Dark wash over a photo with white text | Kokikai, UOJ, Bay Marin | Banned by the owner |
| Light grey thin body text | Park Slope body, London Aikikai headings | Fails the readability goal |
| Instructor wall or location chooser | Renzo Gracie, Gracie Barra | We have one head instructor and one place |
| News strip laid over the hero photo | Aikikai hombu | Covers the photograph |

## 6. Short list of decisions to feed into the design critique

1. Hero H-1: real photo, solid light text panel, H1, one sentence, one filled button, one text link, next-class line; the entrance is the only big motion.
2. Single wording "Запиши се безплатно" in header, hero, after schedule, after first-class steps, footer; no second equal button.
3. Schedule: S-1 stacked list on phone, S-2 grid on desktop, S-3 teaser under the hero; never a PDF or image.
4. "Your first class" as numbered steps plus a short FAQ, then a three-field form (name, phone, age or group).
5. One instructor block with rank and a lineage sentence, only confirmed facts.
6. Trust through photography, lineage text and real short testimonials; no stat strip, no rating unless it is real and linkable.
7. Cookie notice as a small bottom bar; no popups; the first mobile screen must show photo and button together.
8. Footer repeats the button, phone (tap-to-call), address with map and transport, next-class line, legal links, auto-generated year.

## Sources (all opened for this research)

Aikido and traditional arts
- https://www.aikikai.or.jp/eng/
- https://yoshinkan.net/
- https://aikidoofparkslope.com/ and https://aikidoofparkslope.com/schedule
- https://baymarinaikido.com/ and https://baymarinaikido.com/register-for-a-free-class/
- https://www.aikidoinfredericksburg.org/
- https://www.neaikikai.org/ and https://www.neaikikai.org/schedule
- https://aikidoofberkeley.com/
- https://aikido-west.org/joining
- https://thedojousa.com/
- https://www.londonaikikai.com/ and https://www.londonaikikai.com/?p=1896
- https://kokikai.de/ and https://kokikai.de/first-class

Judo, karate, kendo
- https://budokwai.co.uk
- https://www.raystevensacademy.co.uk/ and https://www.raystevensacademy.co.uk/timetable
- https://www.jka.or.jp/en/
- https://www.kendo-fik.org/

BJJ and combat academies
- https://www.graciebarra.com/
- https://www.renzogracieacademy.com/
- https://uojsandiego.com/
- https://thedojonyc.com/

Boutique studios
- https://www.movementgyms.com/
- https://www.boulderwelt.de/
- https://www.brooklynboulders.com/
- https://www.corepoweryoga.com/
- https://www.barrys.com/
- https://rumbleboxinggym.com/
- https://www.gleasonsgym.com/

Used only to find sites (not cited as evidence of design): https://colorlib.com/wp/martial-arts-website-examples/ (list of example martial-arts sites), and search results that led to the London, Berlin, Budokwai and US dojo pages above.

Project files read for fit: `dojo/brand.md`, `dojo/classes.md`, `dojo/first-class.md`, `dojo/people.md`.
