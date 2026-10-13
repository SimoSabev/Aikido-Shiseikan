# Motion research (D): slow, serious, traditional, and safe without JavaScript

Project: Shiseikan Aikido Dojo, aikidoshiseikan.com rebuild (Next.js 16, React 19, Tailwind 4, `motion` 12.43).
Date: 2026-10-14. Scope: motion only. Read-only on the repo; this is the only file written.
Constraints respected (dojo/brand.md): light design, real photo hero, slow big motion only in the first home section (about 1.8s, once), everything else light, transform/opacity/clip-path only, final state under `prefers-reduced-motion` and no-JS, no parallax, no scroll listeners.

## 0. Method and honesty notes

- Read the three skills, then `globals.css` (hero keyframes, `.hero-*`, reduced-motion block), `Hero.tsx`, `Reveal.tsx`, plus `UpcomingSlots.tsx`, `ui.ts`, `WeekSchedule.tsx`, `PageHero.tsx`, `LeadForm.tsx` usages.
- Measured, not guessed: a Node script solved the cubic-beziers to find when each current element reaches 50% and 95% of its travel (section 1). Another solved the proposed spec to produce the expected frame values in section 5.
- Verified by running code: `react-dom/server` `renderToString` on the project's own `motion` 12.43.0 shows that `<motion.div initial={{opacity:0,...}}>` is server-rendered as `style="opacity:0;transform:translateY(10px)"`, and a clip-path initial as `style="clip-path:inset(0 0 100% 0 round 2px)"`. That is the no-JS bug (section 4).
- Real pages opened: Emil Kowalski articles, Material 3 token docs (via the material-components-android Motion.md, because m3.material.io returned only a title through WebFetch), Apple HIG Motion (via tavily extract, WebFetch returned only a title), NN/g, MDN, W3C, web.dev, Tailwind docs.
- Real site CSS pulled with curl and grepped for timing values: kkaa.co.jp (Kengo Kuma), toraya-group.co.jp (Toraya, Japanese confectioner), aikikai.or.jp (Aikikai Foundation). aesop.com returned 403 (not used). kinfolk.com loaded (HTML shows `barba` and `lenis` libraries) but its stylesheet exposed no extractable timing values, so it is cited only as a library signal.
- Limit: I did not watch these sites play. The CSS shows durations and easings, not choreography. Treat them as calibration of restraint, not as copyable recipes.

## 1. Critique of the current hero entrance and reveals (Emil's rules)

### 1.1 What the numbers say

Computed from the shipped curves (`--ease-out` = 0.23,1,0.32,1 and `--ease-hero` = 0.25,1,0.5,1):

| Element (current) | Declared | 50% done at | 95% done at | Declared end |
| --- | --- | --- | --- | --- |
| `.hero-photo` clip-path wipe | 1.6s, ease-hero | 0.25s | 0.86s | 1.60s |
| `.hero-photo-img` scale 1.08 to 1 | 2.2s, ease-hero | 0.35s | 1.18s | 2.20s |
| `.hero-line` 0 | 1.2s, ease-out, delay 0.35 | 0.51s | 0.89s | 1.55s |
| `.hero-line` 1 | delay 0.49 | 0.65s | 1.03s | 1.69s |
| `.hero-line` 2 | delay 0.63 | 0.79s | 1.17s | 1.83s |
| `.hero-fade` kicker | 0.8s, delay 0.2 | 0.30s | 0.56s | 1.00s |
| `.hero-fade` last (slots) | 0.8s, delay 1.0 | 1.10s | 1.36s | 1.80s |

Reading: everything is visually finished at about 1.0 to 1.4s. The remaining 0.4 to 0.8s of the declared 1.8 to 2.2s is an invisible tail (under 5% of travel). The entrance is declared slow but perceived as quick, because strong ease-out curves are front-loaded. These curves are right at 150 to 250ms; stretched to 1.2s they read as a snap and then dead time.

### 1.2 Review table

| Before | After | Why |
| --- | --- | --- |
| `.hero-photo` wipe `clip-path: inset(0 0 0 38%)` to `inset(0)` | A washi "shoji" veil sliding off the photo (transform on a pseudo-element), see 2.3 | On sm+ the hidden 38% strip sits under the left washi gradient (0.9 to 1.0 opacity up to 30% width, 0.35 at 50%, clear only from 62%). The wipe happens almost entirely under the overlay, so the "reveal" is nearly invisible. The edge also has no softening (hard edge in mid photo on phones, where there is no left gradient). |
| `hero-settle` 2.2s, scale 1.08 | 1.8s, scale 1.06, origin 62% 50%, Toraya-style ease-out-quad | 2.2s overshoots the 1.8s brief; 95% of travel is reached at 1.18s so the last second is invisible. 1.08 crops 4% per side and is a bigger raster transform on mid phones for no extra read. |
| `hero-rise` 1.2s with `--ease-out` | 1.1s with `--ease-rise` (0.33,0.9,0.25,1) | Emil's `--ease-out` is the UI curve for 150 to 250ms. At 1.2s it hits 95% at 0.45 of the duration, then idles. |
| `hero-fade` on kicker, sub, CTA row and slots, all `translateY(16px)` + opacity | Differentiate: kicker opacity only, sub and CTA small rise (8 and 10px), cells staggered | Same move on four different elements is the "fade-up everything" template pattern. Emil: purpose per animation, stagger instead of simultaneous. 16px is also larger than the "whisper" the rest of the site uses. |
| CTA fully visible only at about 1.36s (delay 0.85 + 0.8s; 95% at 1.15s) | CTA 95% visible by 1.15s (delay 0.75, 0.8s) | One unmistakable call to action. It should not be among the last things to resolve. It stays clickable at every frame (never `visibility:hidden` or `pointer-events:none`). |
| `animation-fill-mode: both` on every hero element | `backwards` only, and keyframes with a `from` block only | `both` keeps a finished animation alive forever (a retained `CSSAnimation` per element in `getAnimations()`, plus the fill keeps overriding later `transform`/`opacity` changes on that element). With `backwards` plus "natural style = final style", the element is simply in its normal state once finished, and no animation machinery remains. This is also what makes it no-JS and no-support safe. |
| `UpcomingSlots` wrapped in one `.hero-fade`, but the real cells arrive after hydration | Stagger the `<li>` boxes, with stable keys so hydration reuses the same nodes | `UpcomingSlots` renders empty white placeholder `<li>` on the server (`getServerSnapshot = 0`) and swaps in real cells after hydration. Their keys differ (`i` vs `slotId`), so React remounts the `<li>`. Any CSS animation on the `<li>` would replay at hydration. Fix: give real cells `key={i}` as well, or keep the animation on the `<ul>`. |
| `hero-fade` delay set through inline `--d` custom property | Fixed delays in CSS (per class) except `--i` for lines and cells | Fewer inline styles; the timeline is readable in one place. `--i` is the only per-element variable. |
| Reveal `y = 10`, 0.5s, `amount: "some"` | 8px, 450ms, reveal when 15% of the block is visible (inset bottom 8%) | `amount: "some"` fires when 1px enters, so the animation plays at the screen edge before the person sees it. |
| Reveal is a Motion `initial` that SSR renders hidden | CSS-first reveal gated by `@media (scripting: enabled)` plus a failsafe, see section 4 | Content (including the H1 on inner pages and the whole timetable) is invisible without JS and until hydration. |
| `InkFill` clips the whole block, text included, `clip-path: inset(0 0 100% 0 round 2px)` | Clip only a tint layer; text stays readable | The schedule is the information parents came for. A "fill" should colour the block, not hide it. See 3.6. |
| Logo `group-hover:-rotate-12` 500ms (Logo.tsx) | Remove, or owner decision | A wordmark that tilts is playful and conflicts with serious/traditional; it is the original Wix wordmark which the brand rules say never to alter. |
| Skip link `transition-transform` (SiteShell.tsx) | `transition: none` | Keyboard-initiated; Emil: never animate keyboard actions. |
| `pulse-ring` loops forever (`.live-dot`) | `animation-iteration-count: 2` (about 4.8s) | WCAG 2.2.2 (Level A) covers auto-starting motion longer than 5 seconds that runs beside other content: it needs pause/stop/hide. A finite run under 5s sits outside it. The scaling ring is also close to the banned "ring" decoration; owner call whether to keep it at all. |

What is already right (keep): CSS keyframes (runs from first paint, off the main thread), the masked line rise (a traditional calligraphic gesture), reduced-motion handled by wrapping animations in `no-preference`, `transition-duration: 0.01ms` global guard, `@starting-style` mobile menu, specific `transition` property lists, `active:scale` press feedback, Tailwind 4 `hover:` already gated.

### 1.3 Evidence from real sites and guidance (calibration)

| Source | What it shows | Use here |
| --- | --- | --- |
| Toraya (toraya-group.co.jp) CSS | `--transition-timing-short: .1s`, `default: .2s`, `long: .4s`, ease `cubic-bezier(.25,.46,.45,.94)` (ease-out-quad) on color, border, transform, height | A long-established Japanese house with nothing slower than 0.4s in its UI layer and a gentle ease-out-quad. Adopt that curve for the slow settle and for ink-fill. |
| Kengo Kuma (kkaa.co.jp) CSS | `transition: all .3s ease` (20 uses), `ease-in-out .2s`, `.5s`, `.6s`; uses Swiper | Architecture studio motion is plain ease, 0.2 to 0.6s. Restraint, no choreography in CSS. |
| Aikikai Foundation (aikikai.or.jp) CSS | `0.4s ease-out`, `0.75s`, `all 1s`, `linear`; jQuery and Swiper | The martial-art governing body is also plain. Nothing here argues for flashy motion. |
| Kinfolk (kinfolk.com) HTML | references `barba` (page transitions) and `lenis` (smooth scroll) libraries | Editorial sites reach for page transitions and smooth-scroll libraries. Both conflict with this project's rules (no scroll listeners) and add weight. Not adopted. |
| Emil, "7 practical animation tips" and "You don't need animations" | press `scale(0.97)`; never `scale(0)`; ease-out for enter/exit; avoid ease-in; built-in curves too weak; under 300ms for UI; "Unless you are working on marketing sites, your animations have to be fast" | Marketing entrance may exceed 300ms, but only once and only above the fold. |
| Emil, "Good vs great animations" | ease-in-out for things already on screen; `ease` for simple hover colour; clip-path for colour transitions | Ink-fill uses clip-path on a tint layer. Hover colour uses `ease`. |
| Material 3 tokens (Motion.md) | emphasized decelerate `cubic-bezier(0.05,0.7,0.1,1)`, standard `(0.2,0,0,1)`, durations 50 to 1000ms; "duration should increase as the area/traversal of an animation increases" | Justifies a long duration for the full-bleed photo and short ones for small text moves. |
| Apple HIG Motion | add motion purposefully; avoid motion on frequent interactions; let people cancel motion; brevity and precision for feedback | Single entrance, never repeated; feedback motion kept to press scale. |
| NN/g "Animation duration" | 100 to 500ms, most 100 to 400; 500ms and above start to feel like a drag; enter slightly longer than exit; ease-out for entering | The 1.8s hero is a deliberate exception: once, staggered, with no individual element over 1.8s. Individual text moves stay 0.7 to 1.1s. Everywhere else stays under 500ms. |
| web.dev reduced motion | prefer `(prefers-reduced-motion: no-preference)` for decorative motion (opt-in) | The project already does this. Keep. |
| web.dev animations guide | only `transform` and `opacity` stay on the compositor; blur is expensive to paint | No blur, no `box-shadow` animation in this spec. |
| web.dev LCP | Chromium ignores `opacity:0` elements; clipped parts do not count; only the initial size counts | Keep the hero photo fully painted from frame 1 (veil approach). A photo clipped to nothing at first paint can delay or shrink the LCP candidate. |

## 2. Hero entrance spec (runs once, about 1.8s, CSS only)

Principles:
1. Natural style is the final style. Keyframes carry only the `from` state. `animation-fill-mode: backwards` holds the start state during the delay. Result: no animations, reduce-motion, or no-JS render the finished hero with no extra code.
2. Only `transform`, `opacity` and (not needed in the hero any more) `clip-path` are animated. No `will-change`.
3. Photo painted from frame 1 (LCP safe); motion carried by a veil and a slow settle.
4. Choreography order: photo opens, name appears, headline lines rise in a mask, sub, one CTA, class cells. Reading order equals motion order.
5. The photo's scale and the veil are the "big slow" parts; text moves stay small (8 to 10px or a masked 105% line rise).

### 2.1 Tokens (add next to `--ease-out` and `--ease-hero`; `--ease-hero` can then be deleted)

```css
--ease-sweep:  cubic-bezier(0.4, 0, 0.15, 1);      /* veil: on-screen traversal, ease-in-out with a quiet start */
--ease-settle: cubic-bezier(0.25, 0.46, 0.45, 0.94); /* photo: ease-out-quad, the Toraya curve, long visible tail */
--ease-rise:   cubic-bezier(0.33, 0.9, 0.25, 1);   /* type and cells: gentler front than --ease-out */
```

### 2.2 Timeline

All times from the first frame. "95% at" is when the element has travelled 95% of its distance.

| # | Element | Class | Property | From to natural | Delay | Duration | Easing | Fill | 95% at | Ends |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Photo veil (washi panel over the photo) | `.hero-photo::after` | transform | `translateX(0)` to `translateX(-101%)` (natural) | 0.05s | 1.3s | `--ease-sweep` | backwards | 0.97s | 1.35s |
| 2 | Photo settle | `.hero-photo-img` | transform | `scale(1.06)` to `scale(1)`, origin `62% 50%` | 0s | 1.8s | `--ease-settle` | backwards | 1.41s | 1.80s |
| 3 | Dojo name (kicker) | `.hero-kicker` | opacity | 0 to 1 | 0.25s | 0.7s | `--ease-settle` | backwards | 0.80s | 0.95s |
| 4 | Headline line i | `.hero-line` | transform | `translateY(105%)` to `0` | `0.35s + min(i,3) * 0.12s` | 1.1s | `--ease-rise` | backwards | 0.90 / 1.02 / 1.14s | 1.45 / 1.57 / 1.69s |
| 5 | Sub | `.hero-sub` | opacity, transform | 0 and `translateY(8px)` to 1 and 0 | 0.65s | 0.8s | `--ease-rise` | backwards | 1.05s | 1.45s |
| 6 | CTA row | `.hero-cta` | opacity, transform | 0 and `translateY(10px)` to 1 and 0 | 0.75s | 0.8s | `--ease-rise` | backwards | 1.15s | 1.55s |
| 7 | Class cell i | `.hero-cell` (on each `<li>`) | opacity, transform | 0 and `translateY(10px)` to 1 and 0 | `0.9s + i * 0.08s` | 0.7s | `--ease-rise` | backwards | 1.25 / 1.33 / 1.41s | 1.60 / 1.68 / 1.76s |

The "Slots" label above the cells fades with the CTA row (it lives inside `.hero-cta`'s sibling; give it `.hero-cell` with `--i: 0` or leave it static, which is better for readability).

Why these choices:
- Stagger 120ms between headline lines (large type, slow move) and 80ms between cells (small items). Emil's 30 to 80ms is for UI lists; the headline is a single large gesture, so a wider gap reads as three deliberate strokes.
- Nothing is visible for the first 50ms except the page ground and the header; the first motion (veil) starts at 0.05s so the page never looks stalled.
- Total duration of the whole sequence 1.76s; last perceptible change by about 1.4s; matches the "feels finished at about 1.8s" brief without a dead tail.
- Veil sweep: the photo is revealed right to left. On sm+ the clear part of the photo is x >= 62% of its box, which the veil edge crosses between 0.05s and about 0.43s (progress 0 to 0.38). That visible sweep is therefore about 0.4s; the rest of the veil travel is under the washi gradient. If the owner wants a longer visible reveal, lengthen only the veil duration (1.6s moves the visible sweep end to about 0.55s); do not change the settle.
- Reading order matches motion order, so the CTA is the last large thing to settle, but is 80% opaque by 1.0s.

### 2.3 CSS (replace the current hero block in `globals.css`)

```css
/* Natural (final) state: always correct with no animation, reduced motion, or no JS. */
.hero-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--washi);
  transform: translateX(-101%);
  pointer-events: none;
}
.hero-photo-img { transform-origin: 62% 50%; }

@keyframes hero-veil   { from { transform: translateX(0); } }
@keyframes hero-settle { from { transform: scale(1.06); } }
@keyframes hero-rise   { from { transform: translateY(105%); } }
@keyframes hero-in     { from { opacity: 0; } }
@keyframes hero-up     { from { opacity: 0; transform: translateY(var(--dy, 10px)); } }

@media (prefers-reduced-motion: no-preference) {
  .hero-photo::after { animation: hero-veil   1.3s var(--ease-sweep)  0.05s backwards; }
  .hero-photo-img    { animation: hero-settle 1.8s var(--ease-settle) 0s    backwards; }
  .hero-kicker       { animation: hero-in     0.7s var(--ease-settle) 0.25s backwards; }
  .hero-line         { animation: hero-rise   1.1s var(--ease-rise)
                         calc(0.35s + min(var(--i, 0), 3) * 0.12s) backwards; }
  .hero-sub          { --dy: 8px;  animation: hero-up 0.8s var(--ease-rise) 0.65s backwards; }
  .hero-cta          { --dy: 10px; animation: hero-up 0.8s var(--ease-rise) 0.75s backwards; }
  .hero-cell         { --dy: 10px; animation: hero-up 0.7s var(--ease-rise)
                         calc(0.9s + var(--i, 0) * 0.08s) backwards; }
}
/* No reduced-motion block is needed for these: the animations simply do not exist there. */
```

Notes:
- `.hero-photo` no longer animates `clip-path`; remove `hero-shoji`. The pseudo-element lives inside `.hero-photo`, below the two gradient siblings, so on sm+ it merges into the washi wall gradient exactly (same colour, `--washi` is `#f4f7f9`).
- Reduced motion: the whole block sits inside `no-preference`, so the veil rests off the photo (translated away) and the photo is final at once. If the owner wants a gentle fallback for reduced motion (Emil: fewer, gentler, not zero), add inside `@media (prefers-reduced-motion: reduce)` one rule `.hero-kicker, .hero-sub, .hero-cta { animation: hero-in 0.25s ease-out backwards; }`; opacity-only, no movement. Default recommendation: none, to match the current brand rule "show the final state".
- `min(var(--i, 0), 3)` caps the stagger if a locale has more than four headline lines.
- Do not put `transition` on the same properties of the same elements, and keep `.hero-cta` the wrapper, not the button itself, so the button's own `scale` press transition (3.2) does not fight the entrance.

### 2.4 Markup changes needed (Hero.tsx and UpcomingSlots.tsx)

- Kicker `<p>`: replace `hero-fade` + `at(0.2)` with `hero-kicker`.
- Sub `<p>`: `hero-sub`. CTA wrapper `<div>`: `hero-cta`. Remove the `at()` helper and the `--d` variable.
- Slots wrapper: remove `hero-fade`; give each real and placeholder `<li>` `hero-cell` and `style={{"--i": i}}`; use the same `key={i}` for placeholder and real `<li>` so the nodes are reused at hydration and the entrance does not replay.
- Keep `--i` on `.hero-line` as is.
- Keep `priority` on the `next/image`. The animation clock starts at first style resolution, not at image decode. On slow 4G the veil can sweep over an empty box; give `.hero-photo` a `background: var(--washi-2)` (already near the ground colour) so the empty state is calm, and consider `placeholder="blur"` with a tiny blurDataURL. Verify on throttled network.

### 2.5 What the person sees at each moment

- 0 to 0.2s: washi ground, header, photo veil starts to move. 
- 0.25 to 0.45s: the photo opens from the right edge (visible sweep), name fades in.
- 0.35 to 1.3s: three headline lines rise in turn from their masks while the photo continues to settle.
- 0.65 to 1.4s: sub, then the CTA, then the three class cells arrive, 80ms apart.
- About 1.5s: reads as finished; the photo settle tail (under 1.5% scale) completes by 1.8s without being noticed.

## 3. Light motion everywhere else

Global rules: animate only `transform`, `opacity`, `clip-path` (and `scale`/`translate` properties); never `transition: all`; all hover inside `@media (hover: hover)`; nothing decorative loops; every non-hero item under 500ms; no animation on keyboard-initiated actions.

| # | Interaction | Spec |
| --- | --- | --- |
| 3.1 | Scroll reveal (blocks only, once) | Distance 8px (`translateY`), opacity 0 to 1, 450ms, `--ease-out` (0.23,1,0.32,1). Trigger when 15% of the block is visible, with 8% inset at the bottom, once. Group stagger 60ms, capped at 5 items. Never reveal: H1, first screen, schedule text, forms, FAQ answers, anything under 2 lines. Mechanism in section 4. |
| 3.2 | Press feedback | Buttons: `scale: 0.97` on `:active`; cells and large surfaces: `0.98`. `transition: scale 120ms var(--ease-out)` (release the same). Currently `ui.ts` uses 0.98 on buttons over 150ms: change primary and ghost to 0.97 and 120ms. Use the individual `scale` property (already done), so it composes with the wrapper's entrance transform. |
| 3.3 | Hover (pointer only) | Colour and background: 150ms `ease`. Card image zoom: `scale(1.03)`, 500ms `--ease-out`, keep. Nav underline: `scaleX` 200ms `--ease-out`, keep. No hover on touch. Tailwind 4's `hover:` variant already compiles to `@media (hover: hover)` (docs confirm); verify `group-hover:` in the built CSS (`grep "hover:hover" .next/static/css/*.css`) and use `[@media(hover:hover)]:group-hover` if any is bare. |
| 3.4 | Focus | `:focus-visible { outline: 2px solid var(--ai); outline-offset: 3px; }` (white on dark bands, 3:1 minimum). No transition on outline. The skip link gets `transition: none`. |
| 3.5 | Mobile menu | Open: opacity 0 to 1 and `translate: 0 -6px` to 0, 200ms `--ease-out`, via `@starting-style` (Baseline 2024) inside `no-preference` (already so; change 8px to 6px, 180ms to 200ms is optional). Close: instant (`hidden` attribute). Do not add an exit animation: NN/g suggests ease-in on exit, Emil forbids ease-in for UI, and the menu is opened often. Hamburger lines: `transform 200ms var(--ease-out)` instead of 300ms default ease. |
| 3.6 | Schedule ink-fill | Tint layer only, text always readable. Block gets `position: relative; overflow: hidden; border-radius: var(--radius-s)`. A `::before` with the kind's tint colour, `inset: 0`, `z-index: 0`, clipped `clip-path: inset(0 0 100% 0)` in the pre-state and `inset(0)` after. Content wrapper `position: relative; z-index: 1`. 700ms, `--ease-settle` (the ease-out-quad "ink wicking" tail), stagger `--rv-i * 60ms` capped at 6 (max 360ms). Trigger once when 25% of the schedule is visible. Pre-state is gated like reveals (section 4). Contrast: dark ink text must pass AA on both the white pre-state and the tint (brand rule already: light tints with dark text). |
| 3.7 | Form outcome | Success panel: opacity 0 to 1 plus `translateY(8px)` to 0, 280ms `--ease-out`, `animation-fill-mode: backwards` (currently `both`). Error message: opacity only, 200ms; no shake (serious tone); focus is already moved to the alert. Submit button: no spinner animation beyond what exists; swap label without transition. |
| 3.8 | Inner-page title | `PageHero` title and lead use the hero mechanism, not the scroll reveal: `animation: page-in 0.6s var(--ease-out) 0.05s backwards`, from `opacity 0, translateY(8px)`. No JS, no hidden SSR state. |
| 3.9 | Header | Keep the scrolled-state fade (200ms opacity). Do not animate the header on load. |
| 3.10 | Ambient | `live-dot` pulse limited to 2 iterations; nothing else loops. |

Reduced motion: the existing global `transition-duration: 0.01ms !important` stays. Keyframe-based motion is only declared under `no-preference`, so it is absent under `reduce`. Under `reduce`, hidden pre-states must not exist: because the pre-states in section 4 are inside `no-preference` as well as `scripting: enabled`, nothing needs a `!important` override (this removes the `[data-reveal]` override hack).

## 4. No-JS: Motion wrappers hide content (verified)

### 4.1 Finding

`Reveal`, `RevealGroup`/`RevealItem` and `InkFill` use Motion `initial`/variants. Running the project's own `motion` 12.43.0 through `renderToString` gives:

```html
<div style="opacity:0;transform:translateY(10px)">x</div>
<div style="clip-path:inset(0 0 100% 0 round 2px)">y</div>
```

So the server HTML already carries the hidden state. Consequences:
- No JavaScript, blocked JS, or a failed bundle: all content wrapped in these components is invisible and stays so. The CSS override `[data-reveal] {opacity:1 !important}` exists only inside `prefers-reduced-motion: reduce`, so it does not help no-JS visitors.
- With JS: content stays invisible from first paint until hydration. On a slow phone that is a blank page body for seconds.
- LCP: Chromium ignores `opacity:0` elements (web.dev LCP), so any LCP candidate inside a Reveal is counted only after hydration and animation.
- Search crawlers that do not run JS see the text in HTML, but a hidden-by-inline-style block is a risk; fix it anyway.

Where it hits (grep of usages):

| File | Component | What is hidden without JS |
| --- | --- | --- |
| `PageHero.tsx` | `Reveal` | the H1 and lead of every inner page |
| `WeekSchedule.tsx` | `InkFill` (x2), `Reveal` | every timetable block, including text, and the sign-up band |
| `home/HomePage.tsx` | `RevealGroup`/`RevealItem` | the two entry-door cards, the three steps, the gallery grid |
| `news/NewsCards.tsx` | `RevealGroup`/`RevealItem` | all news cards |

Related no-JS item (not Motion): `UpcomingSlots` renders empty white aria-hidden placeholder boxes on the server and fills them only after hydration, so without JS the hero shows three blank cells. Hide the placeholders under `@media (scripting: none)` and show a plain "see the schedule" link there.

### 4.2 Recommended pattern: CSS pre-state gated by `scripting: enabled`, flipped once by one IntersectionObserver, with a time failsafe

The pre-state (hidden) exists only when scripting is on and motion is allowed. Everyone else gets the final state in the HTML with no extra code. A time-based failsafe covers "JS enabled but bundle never loads or errors".

```css
@keyframes rv-failsafe { to { opacity: 1; transform: none; clip-path: inset(0); } }

@media (prefers-reduced-motion: no-preference) and (scripting: enabled) {
  [data-rv]:not([data-in]) {
    opacity: 0;
    transform: translateY(8px);
    animation: rv-failsafe 0.01s linear 3s forwards;   /* shows anyway after 3s if JS never marks it */
  }
  [data-rv] {
    transition: opacity 450ms var(--ease-out), transform 450ms var(--ease-out);
    transition-delay: calc(min(var(--rv-i, 0), 5) * 60ms);
  }
  /* schedule ink-fill: only the tint layer starts clipped; text is never hidden */
  [data-ink]::before { clip-path: inset(0 0 100% 0); transition: clip-path 700ms var(--ease-settle);
                       transition-delay: calc(min(var(--rv-i, 0), 6) * 60ms); }
  [data-ink][data-in]::before { clip-path: inset(0); }
}
```

- Markup is server-rendered with the plain attribute: `<div data-rv>` or `<li data-rv style="--rv-i:2">`. No `initial` style, no Motion wrapper, no per-element hydration cost (the `Reveal` components become tiny server components or are replaced by a `data-rv` attribute).
- One client component mounted once in the layout runs a single `IntersectionObserver` (`threshold: 0.15`, `rootMargin: "0px 0px -8% 0px"`), adds `data-in` once and unobserves. This is not a scroll listener, which respects the brand rule. Under 15 lines of code. It must not observe anything already in the first viewport on load; those get `data-in` immediately (or simply carry no `data-rv`).
- Under `reduce`, no-JS (`scripting: none`), or no support for the media query (old browsers ignore the whole block): the elements have no hidden rule and show normally.
- `scripting` is Baseline Widely available since December 2023 (MDN). Extensions that block scripts by other means can misreport it, which is what the 3s failsafe animation is for.
- Interruptibility (Emil): this is a transition, so retargeting is smooth; nothing here can restart from zero.
- Inner-page H1 and lead, and everything above the fold: use the hero mechanism (CSS keyframes, `backwards` fill, natural style visible), never the scroll reveal.

### 4.3 Alternative (smaller diff, weaker): keep Motion, fix the first paint

- `initial={false}` on above-the-fold wrappers; or wrap with `<noscript><style>[data-reveal],[data-reveal] *{opacity:1!important;transform:none!important;clip-path:none!important}</style></noscript>` in `<head>` of both root layouts (`(bg)/layout.tsx` and `(en)/layout.tsx`). That fixes pure no-JS only. It does not fix the pre-hydration blank body nor the LCP delay, and it adds nothing for a failed bundle. Treat as a stopgap.
- Optional progressive enhancement later: `animation-timeline: view()` inside `@supports (animation-timeline: view())`. MDN lists it as not Baseline (limited availability), and the motion is scrubbed by scroll position, so it reverses when scrolling up, which is not "once" and drifts toward parallax. Not recommended for this brand.

## 5. Frame-check procedure with `document.getAnimations()`

Goal: prove, at 250, 500, 1000 and 1500 ms, that each element is where the spec says, that only allowed properties animate, and that nothing remains after the sequence. The hero uses plain CSS animations, so they all appear in `document.getAnimations()` as `CSSAnimation` objects with `animationName`, and each one's `currentTime` can be set after pausing.

### 5.1 Console or Playwright snippet (run right after load; animations are removed from the list when finished, since fill is `backwards`)

```js
// 1. freeze and index
const anims = document.getAnimations().filter(a => a.animationName); // CSSAnimation only
anims.forEach(a => a.pause());

// 2. allowed properties only (fails loudly if layout or paint properties sneak in)
const ALLOWED = new Set(["offset","easing","composite","opacity","transform","translate","scale","clipPath"]);
const bad = anims.flatMap(a => a.effect.getKeyframes()
  .flatMap(k => Object.keys(k)).filter(p => !ALLOWED.has(p)).map(p => `${a.animationName}:${p}`));
console.assert(bad.length === 0, "non-compositor properties animated", bad);

// 3. sample frames
const label = a => (a.effect.target.className || a.effect.target.tagName).toString().split(" ")[0]
  + (a.effect.pseudoElement || "");
const frame = t => anims.map(a => {
  a.currentTime = t;                               // CSS animation time includes the delay
  const cs = getComputedStyle(a.effect.target, a.effect.pseudoElement);
  return { t, el: label(a), name: a.animationName, opacity: (+cs.opacity).toFixed(2), transform: cs.transform };
});
[250, 500, 1000, 1500].forEach(t => console.table(frame(t)));

// 4. finish check
anims.forEach(a => a.finish());
console.assert(document.getAnimations().length === 0 || document.getAnimations().every(a => a.playState === "finished"));
```

Playwright: register the pause in `page.addInitScript` on `DOMContentLoaded`, or load with CPU throttle and run the snippet in `page.evaluate` immediately after `goto(..., {waitUntil: "domcontentloaded"})`. If load is slower than 1.8s the animations are already gone; in that case reload with a 4x CPU slowdown or use `page.clock`. Take `page.screenshot()` after each `frame(t)` call for the visual record. Run at 390x844 and 1440x900.

### 5.2 Expected values (solved from the section 2 curves; tolerance plus or minus 0.03 on opacity, plus or minus 2% on percentages)

| Element | 250ms | 500ms | 1000ms | 1500ms |
| --- | --- | --- | --- | --- |
| Veil `translateX` | -7.5% | -54.4% | -96.7% | -101% |
| Photo `scale` | 1.044 | 1.030 | 1.011 | 1.002 |
| Kicker opacity | 0.00 | 0.61 | 1.00 | 1.00 |
| Line 0 `translateY` | 105% | 64.5% | 2.7% | 0% |
| Line 1 `translateY` | 105% | 97.1% | 6.2% | 0% |
| Line 2 `translateY` | 105% | 105% | 13.7% | 0.3% |
| Sub opacity | 0.00 | 0.00 | 0.92 | 1.00 |
| CTA opacity | 0.00 | 0.00 | 0.80 | 1.00 |
| Cell 0 opacity | 0.00 | 0.00 | 0.40 | 1.00 |
| Cell 1 opacity | 0.00 | 0.00 | 0.08 | 0.99 |
| Cell 2 opacity | 0.00 | 0.00 | 0.00 | 0.98 |

Pass criteria:
1. Values within tolerance at all four frames.
2. At 250ms the CTA, sub, cells and headline lines are not yet visible (only the veil, photo and header are), but the page is not empty. At 1000ms headline lines are readable and the CTA is at 80%.
3. Total end time (max delay + duration) at most 1.8s. The longest element is the photo settle (1.8s) and the last cell (1.76s).
4. After the sequence `document.getAnimations()` returns an empty list (no retained fills), apart from the `live-dot` pulse.
5. `bad` is empty (only transform, opacity, scale, translate, clip-path).

### 5.3 Other three states to run with the same page

| State | How | Expect |
| --- | --- | --- |
| Reduced motion | `page.emulateMedia({ reducedMotion: "reduce" })`, reload | `document.getAnimations()` has no hero animation; screenshot at t=0 equals the final frame; veil off the photo. |
| No JS | Playwright context `javaScriptEnabled: false`, screenshot at 0 and 3500ms | Hero final state visible at once; all `data-rv` content visible (the failsafe makes any gated pre-state resolve by 3s at worst; with `scripting: none` there is no pre-state at all). Placeholder slot boxes are the one known gap (4.1). |
| JS blocked but reports enabled | Block the main bundle in DevTools, reload | Reveal blocks appear by 3s via failsafe; hero is unaffected. |

Slow-motion review (Emil: review next day, frame by frame): in DevTools Animations panel set 10%, or run `document.getAnimations().forEach(a => a.playbackRate = 0.25)` and watch the order veil, name, lines, sub, CTA, cells. Also check on a real mid-range phone: transform and opacity only, so frames should hold; the biggest raster is the scaled photo.

## 6. Open decisions and risks for the owner

1. Veil versus clip-path photo reveal. Veil is recommended (photo painted from frame 1, visible sweep, LCP safe). A clip-path version would need to start with a large visible area to keep LCP intact; pure clip-path from nothing risks a late or small LCP candidate.
2. Keep or drop the logo hover rotation and the `live-dot` ring (both conflict with the "serious" and "no rings" direction).
3. Reduced-motion fallback: none (current rule) or a 250ms opacity fade on three text elements. Default in this spec: none.
4. Replacing `Reveal`/`InkFill` Motion wrappers with the `data-rv` pattern removes most uses of `motion` on the client; `MotionConfig` can go too. If Motion is kept for something else, `MotionProvider` stays.
5. Empty placeholder cells without JS (4.1) need a design call.
6. Verify the mobile hero timeline on a throttled network (image decode versus animation start).

## Sources

All opened during this task unless noted.

- Emil Kowalski, 7 practical animation tips: https://emilkowal.ski/ui/7-practical-animation-tips
- Emil Kowalski, You don't need animations: https://emilkowal.ski/ui/you-dont-need-animations
- Emil Kowalski, Good vs great animations: https://emilkowal.ski/ui/good-vs-great-animations
- animations.dev (search result summary only, enrollment closed): https://animations.dev
- Material Components Android, Motion tokens (M3 easing and durations): https://raw.githubusercontent.com/material-components/material-components-android/master/docs/theming/Motion.md
- Apple Human Interface Guidelines, Motion (via tavily extract): https://developer.apple.com/design/human-interface-guidelines/motion
- NN/g, Executing UX animations: duration and motion: https://www.nngroup.com/articles/animation-duration/
- web.dev, prefers-reduced-motion: https://web.dev/articles/prefers-reduced-motion
- web.dev, Animations guide: https://web.dev/articles/animations-guide
- web.dev, Largest Contentful Paint: https://web.dev/articles/lcp
- W3C, Understanding 2.2.2 Pause, Stop, Hide: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
- W3C, Understanding 2.3.3 Animation from Interactions: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- MDN, Document.getAnimations(): https://developer.mozilla.org/en-US/docs/Web/API/Document/getAnimations
- MDN, animation-fill-mode: https://developer.mozilla.org/en-US/docs/Web/CSS/animation-fill-mode
- MDN, @starting-style: https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style
- MDN, scripting media feature: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/scripting
- MDN, animation-timeline view(): https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline/view
- Motion for React docs: https://motion.dev/docs/react-animation (does not discuss SSR; SSR output verified locally instead)
- Tailwind CSS docs, hover variant: https://tailwindcss.com/docs/hover-focus-and-other-states
- Kengo Kuma and Associates (CSS: https://kkaa.co.jp/img/css/style-1789066119.css): https://kkaa.co.jp/
- Toraya Group (CSS assets on cdn.shopify.com, app-Dyo2A35W.css and root-DsDNnYrp.css): https://www.toraya-group.co.jp/
- Aikikai Foundation (CSS: https://aikikai.or.jp/wp-content/themes/aiki-kai/dist/css/style.css): https://www.aikikai.or.jp/
- Kinfolk (HTML only; library references): https://kinfolk.com/
- Failed or unusable: m3.material.io easing page (title only), developer.apple.com via WebFetch (title only, tavily used), aesop.com (HTTP 403).
- Local evidence: `C:\Users\User\Desktop\Shiseikan-New\src\app\globals.css`, `src\components\home\Hero.tsx`, `src\components\motion\Reveal.tsx`, `src\components\UpcomingSlots.tsx`, `src\components\ui.ts`, `src\components\PageHero.tsx`, `src\components\WeekSchedule.tsx`, `dojo\brand.md`; SSR test with `node_modules\motion` 12.43.0.
