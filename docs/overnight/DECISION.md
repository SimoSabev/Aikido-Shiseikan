# P4 decision: concept "hall" wins

Panel (five project critic agents, rubric in `dojo/critic-rubric.md`): votes hall 4, first-class 1, week 0, editorial 0. Points (sum of 5 critics x 10 criteria x 1..10): hall 402, first-class 388, editorial 357, week 350. Voters: parent hall, aikido teacher hall, slop critic hall, mobile critic hall, adult beginner first-class.

Why hall: strongest first impression and seriousness, real photo hero as the owner decided, solid light panel (no dark wash), calm rhythm. Week lost on tradition and on dropping the photo hero; first-class on length and on leaning on DRAFT steps; editorial on phone first screen and photo crops.

## Merge list (compatible ideas from the other three)
1. From week: the next classes as ONE-TAP ruled rows (not three white boxes), each opening the form with `?slot=`; include a kids class among them (one row per kind: next kids, next adults, next family) so a parent sees their group at once; they must be inside the first 812px on a phone.
2. From week: the audience text tabs (Деца, Възрастни, Семейно) as plain anchors that shorten "who trains"; ONE schedule section (day list on phone, compact grid on desktop), placed right after the hero, no split header (title left, small paragraph right).
3. From week: native `<details>` FAQ above the form, confirmed answers only (clothes, fitness/flexibility, is it really free, why no competitions, how to book).
4. From first-class + editorial: a 4-step "first class" row with big display numerals and one calm real photo per step (bow line, seiza, hall); only confirmed lines, DRAFT lines phrased conservatively and marked `OWNER-CONFIRM`; no photo of an adult kneeling over a child.
5. From editorial: the dojo's own "no competition, harmony" text as one large pull statement before the instructor (no side rule); a typographic day list on phones.

## Fixes demanded for hall (all five critics, repeated)
- One CTA in reach on the phone first screen: the sticky bar must NOT repeat the hero button. It appears only after the hero CTA has left the viewport and hides while the sign-up form is in view (IntersectionObserver in a small client leaf, never a scroll listener); page gets bottom padding with `env(safe-area-inset-bottom)`; phone number must not wrap at 320.
- Phone fold (390x844): shorten the photo so the first two next-class rows are visible above the bar.
- Desktop 1440: shift the photo crop so both people stay clear of the washi panel; add "VI дан Айкикай" to the panel line.
- Copy hygiene: do not print 30 or 35 years or 1995 anywhere (Q43/Q44 open); use only "от 1990" for Sensei's practice and "основател" if dojo/ confirms. Lines that come verbatim from the Wix home page (for example "приятелска и подкрепяща среда") are the owner's own published words: keep them only where they came from Wix; do not add new unsourced adjectives. Replace the footer slogan with the dojo's own harmony/no-competition wording.
- Photos: never use kids-pin-* or the kneeling-over-child frame; replace `kids-parents-group` in the gallery; keep `kids-group-sensei` only as the instructor/group image (already public on the live site; consent question Q46).
- Objection handling near the CTA and the form: "Без опит, спортен екип, кимоно не е нужно", "Първата тренировка е безплатна", "Можете да се обадите": only confirmed lines.
- LeadForm: keep 16px inputs, autocomplete, `aria-live`/role states (already present); verify at 320.
- Drop small-caps style labels in the footer; stack footer headline over paragraph.

Header/footer/inner implications of hall (see CONCEPTS.md): solid washi header with hairline; wide quiet footer repeating the one button; inner pages get one calm photographic band then a narrow reading column.
