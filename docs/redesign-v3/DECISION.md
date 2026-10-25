# Redesign v3 decision: direction C "Поклон" (2026-10-14)

## The vote
Five project critics scored three live directions (`DIRECTIONS.md`, screenshots in `shots/lab/`) on the 10-criterion rubric in `dojo/critic-rubric.md`.

| Critic | Vote | A Свитък | B Татами | C Поклон |
|---|---|---|---|---|
| dojo-parent-critic | C | 79 | 74 | 81 |
| adult-beginner-critic | C | 74 | 73 | 80 |
| aikido-teacher-critic | C | 81 | 73 | 80 |
| slop-critic | A | 79 | 68 | 77 |
| mobile-conversion-critic | C | 76 | 72 | 79 |
| **Total** | **C 4, A 1, B 0** | 388 | 362 | **397** |

## Why C
- It names the teacher in the headline: "Айкидо във Варна, при Сенсей Тодор Гетов." That is the honest, confident line the owner asked for: what we are, where, and with whom.
- Its photograph is the most truthful image of the dojo: a long line of ordinary adults in seiza bowing to the teacher. It says "serious, real, people like me" without spectacle (critics found the airborne throw alarming to parents and nervous adults).
- One row carries the offer, the one button with the phone beside it, and the credentials (VI дан Айкикай, practising since 1990, AWA). Trust and the CTA share the first screen.
- Strongest trust and clarity scores across parents, beginners and the teacher.
- Lost points: generic grotesk craft (slop critic), a text-only phone fold, small grey credentials, soft photo at full width.

## Merged from the others (and the fixes the panel demanded)
1. Audience in the first screen: the line under the H1 names both: "Деца и възрастни. Не са нужни опит и специална подготовка." (dojo/faq.md 1.3). From B.
2. Phone fold: a strip of the seiza photo above the fold, then the H1, the offer, the button, and two one-tap next-class rows right under the button. Credentials shortened on phones; the AWA sentence moves below the fold.
3. Credentials at body size and full ink, worded to the source: "Aikido World Alliance, основана от Шихан Андрю Сато, VII дан Айкикай."
4. Offer line set apart in the action blue (from A), not italic (Golos has no italic; no fake italics).
5. "Какво следва" steps beside the form (from A), only confirmed lines; no time promise ("Отнема минута" removed), no "the number is Sensei's" line.
6. The next classes as rows with light kind tints (from B, "Тази седмица"), one tap books with `?slot=`.
7. Timetable rows keep "Запази този час" per class (C); the footer keeps the address as its headline (C) and adds the dojo's own words "Обучението не акцентува към боя и състезателния принцип." (from A).
8. Craft: a deliberate rule system (one 1px ink rule opens each major section; hairlines inside), a calm vertical rhythm with one large pause before the photograph, and one slow entrance: the photograph opens from the centre like a sliding door (fusuma) while the headline lines rise.
9. Mobile: `env(safe-area-inset-*)`, `scroll-margin-top` on anchors, 44px targets on every link and phone line, compact one-line group choices in the form, the email never breaks mid-word.

## System
### Palette (light only, no gradients, no shadows)
| Token | Value | Use | Contrast |
|---|---|---|---|
| `--paper` | `#f3f4f2` | page ground | |
| `--paper-2` | `#e8eae6` | form band, quiet blocks | |
| `--white` | `#fbfbfa` | fields, cards that hold input | |
| `--ink` | `#101418` | text | 16.8:1 on paper |
| `--ink-soft` | `#454c54` | secondary text | 7.9:1 on paper, 7.2:1 on paper-2 and tints |
| `--rule` | `rgb(16 20 24 / .16)` | hairlines | |
| `--action` | `#0a3d66` | the one button, links | 10.2:1 on paper, white on it 11.2:1 |
| `--action-hover` | `#072d4c` | | |
| `--logo-blue` | `#005e9d` | small accents taken from the logo (focus ring, active nav line) | 6.2:1 |
| `--error` | `#a3261b` | form errors only | 6.7:1 |
| kinds | kids `#0f7a70`, morning `#4fa9d8`, adults `#005e9d`, mixed `#5b4a9b` | 10px square or 4px bar beside the label; light tints (`#e2f1ef`, `#e5f2fa`, `#e0ebf4`, `#ebe8f4`) for the next-class rows | text is always ink |

### Type
Golos Text (ParaType, drawn for Cyrillic), weights 400, 500, 600 only, `next/font`, `swap`. One family. Hierarchy by size and weight, never by a second face.
- H1 `clamp(2.375rem, 1.1rem + 4.8vw, 5.5rem)` / 1.0, 500, tracking -0.035em
- H2 `clamp(1.875rem, 1.3rem + 2vw, 3.25rem)` / 1.05, 500, -0.025em
- H3 1.375rem / 1.25, 600
- Lead 1.375rem / 1.45, 500
- Body 1.125rem (18px) / 1.6, measure 62ch; small text never below 0.9375rem (15px)
- Times: tabular lining figures, 500

### Spacing (4px base)
`--s-1` 4, `--s-2` 8, `--s-3` 12, `--s-4` 16, `--s-5` 24, `--s-6` 32, `--s-7` 48, `--s-8` 64, `--s-9` 96, `--s-10` 128. Sections: `--section` clamp(4rem, 3rem + 4vw, 7rem); `--pause` clamp(6rem, 4rem + 6vw, 10rem) used once per page. Gutter clamp(1.25rem, 0.9rem + 1.5vw, 2rem). Container 1240px.

### Shape and motion
Radius 2px on buttons, fields and tinted rows; photographs square. Motion: the hero only (door 1.2s `cubic-bezier(.77,0,.175,1)`, headline lines 0.9s `cubic-bezier(.16,1,.3,1)` staggered 90ms, everything else 0.5s ease-out), all done by about 1.5s; below the fold a one-shot 8px reveal; press `scale(.97)`; hover only on pointer devices. Transform, opacity, clip-path only; reduced motion and no JS show the final state.

## The lab
The guarded route `src/app/(lab)` (notFound unless `LAB=1`, noindex, not in the sitemap) is removed once the shell and home are built (P3).

## Addendum v3.1 (2026-10-25, owner's request)
The owner did not like the seiza hero photo, found the timetable hard to read, and asked for a more modern, professional look with colour as saturated as the logo. Changes:
- **Palette from the logo.** Sampled from `wordmark.png`: the wave `#0088c0`, the light blue `#68b0d8`, the deep blue of "AIKIDO DOJO". Action `#00589a` (hover `#004a84`) for the button, links and a solid sign-up band; paper `#f5f8fa` (a cool white, not blue), paper-2 `#e8f1f7`, ink `#0e1c2b`; the logo blues only as marks (the 4px offer bar, today's column, the focus ring). Every text pair passes AA: ink on paper 16.1:1, action on paper 6.9:1, white on action 7.3:1, `#cfe6f4` on the band 5.7:1. The slop critic proposed going back to neutral paper; kept the cool white because the owner asked for colour, with blue saturation reserved for the band, button and marks.
- **Hero photograph.** Sensei's throw under the 合氣道 scroll (`throw-bw-7` portrait beside the words on desktop, `hero-throw-bw-1` landscape strip on phones, one `<picture>`), entering by unrolling from the top like a kakemono. The offer gets a 4px logo-blue bar; the next classes sit right under the button, the credentials follow under a hairline.
- **Timetable.** Audience filter buttons (Всички, Деца, Възрастни incl. the morning class, Смесена). Desktop: seven day columns under an ink rule, rest days narrow, each class a tinted card with a 4px bar, the time large, the group named, "Запази" linking to the form with `?slot=`. Phones: one row per class, rest days last, filters in one row. Today marked after hydration; no JS shows every class. The separate legend was dropped (every card names its group); the phone bar is hidden on /програма where every row already books.
- **Sign-up** on a solid `#00589a` band with the form on a white card and "what happens next" in white.
- Reviewed by the slop critic (59/80, ship after fixes) and the mobile-conversion critic; their fixes on the timetable, the hero order and the phone bar are in. Not done (left for the owner): hiding the group radios when a slot is chosen, dropping the full week from the home page.
