# The wave on the final band: research notes (v25)

Накратко (BG): не рисуваме нова вълна и не взимаме генерирана от генератор. Взимаме **вълната от собственото лого** (трасирана с potrace, а не прерисувана на ръка): долната ѝ дъга, която изтича хоризонтално надясно и завършва с изтънено острие, става ръбът на синята лента; две-три от тънките „линии на течението“ от логото се изрисуват веднъж, когато лентата влезе в екрана. Една поява, без повторение, без въртене.

## 1. What makes a motif detail feel crafted, not generic

- **It comes from the brand's own geometry.** Generic: a sine wave or blob from a generator, or the Great Wave pasted in. Crafted: a curve you can lay over the logo and it matches. The owner can check it in one glance.
- **It appears once, at a moment that means something.** Here: the arrival ("Ще се видим на татамито!"), the end of the page. It is not repeated on every section edge and it does not loop.
- **Smooth means tangent-continuous.** The curve leaves the flat edge with no kink (G1, ideally G2 curvature). The two rejected attempts failed here: streaks and a blob are both visible joins. Few nodes, long handles.
- **Line weight varies like a brush.** The logo's lines taper; a uniform 2px stroke reads as clip-art. Tapered filled shapes (what potrace returns) keep that.
- **Restraint in scale.** The detail sits at text scale (about 40 to 90px tall at desktop), not hero scale. It supports the heading, it does not compete with it.
- **Motion explains, then stops.** One draw-in (about 1.2 to 1.6s), final state for no-JS and `prefers-reduced-motion`. No drift loops, no parallax on the band.
- **Avoid the stock "Japanese website" tropes:** seigaiha wallpaper, ensō rings, ghost kanji, red sun discs. Already banned in `dojo/brand.md`; seigaiha is the next one to fall into.

## 2. What is in the logo (looked at `public/media/brand/logo.png`)

- The wave is a **C-shaped curl** (dark-blue outline `≈#005e9d`, mid blue, sky blue body).
- Inside the body run **5 to 7 thin, dashed, parallel arcs**: the "flow lines". They are the most delicate, most recognisable part, and nothing else on the site uses them.
- The **lower lip** of the C sweeps right, almost horizontal, and ends in a **tapered tip with a small hook** (around x 600 to 750, y 580 to 700 in the 965px logo). That stretch is already a section edge: calm, long, ending in one gesture.
- Foam: white curls on the crest around 誠. Too busy for an edge; leave it in the logo.

**Verified:** `potrace` traces the logo cleanly (scratch test, `scratchpad/wave/trace.mjs`): body silhouette 492 curves, dark outline plus flow lines 359 curves, smooth at `optTolerance 0.4`. The flow lines come out as separate tapered shapes, ready to isolate.

## 3. Recommendations for this dojo (ranked)

1. **Trace, don't redraw: the band edge is the logo's lower lip.** Crop the lower sweep from the potrace output of the logo, flip it so it rises out of the band, stretch it horizontally (the long flat part only, not the tip), and let it end in the logo's own tapered tip about two-thirds across. Clean it to 4 to 6 nodes in a vector editor or by hand, checking tangents. Output is the dojo's own artwork, so no third-party licence touches the shape.
   Tool: potrace (Peter Selinger), GPL-2.0; npm `potrace` 2.1.8 (GPL-2.0). GPL covers the tool, not the SVG you make with it; it runs offline at design time and nothing ships to the browser. https://potrace.sourceforge.net/ , https://www.npmjs.com/package/potrace

2. **The flow lines as the "soul": 2 or 3 thin arcs above the edge, drawn once.** Take 2 to 3 flow lines from the same trace, keep their dashes and taper, and set them parallel to the new edge in sky `#68b0d8` on paper (or white at 50% on the blue). Reveal: a centreline path with `pathLength="1"`, `stroke-dasharray:1; stroke-dashoffset:1 → 0` used as a **mask** over the tapered fills (a plain stroke would lose the taper), stagger about 120ms, triggered by the existing IntersectionObserver in `site.js` (`.in` class). Reduced motion and no-JS: final state.
   Plain CSS/SVG, no library, works in a single static file. Technique refs: https://jvinhit.github.io/blog/svg-06-animation-css-smil-line-drawing/ , https://intro-web-tech.pages.dev/media/svg/tutorials/13_animation.html

3. **If a library is wanted, these are clean to ship offline (inline the file, no CDN):**
   - Vivus (maxwellito), MIT, about 4KB, no deps, unmaintained since 2022: https://github.com/maxwellito/vivus
   - GSAP + DrawSVGPlugin, free for commercial use since 2025 under the GSAP "Standard No Charge" licence (no reselling, no competing visual builder): https://gsap.com/pricing/ , https://webflow.com/updates/gsap-becomes-free
   - Motion (motion.dev), MIT for `motion`: https://motion.dev/
   Verdict: not needed for one draw-in; CSS is lighter and has no licence text to carry.

4. **Use Hokusai as a reference for proportion, never as an image on the page.** The logo is itself a homage to the Great Wave, so putting the print on the site doubles it into cliché. Use public-domain scans only to check rhythm (how the lip thins, how foam "fingers" space):
   - The Met, JP1847, Open Access / CC0: https://www.metmuseum.org/art/collection/search/45434
   - Art Institute of Chicago, CC0: https://www.artic.edu/artworks/24645
   - Rijksmuseum, Public Domain Mark: via Google Arts & Culture https://artsandculture.google.com/asset/the-underwave-off-kanagawa/JgEdIdn4pME3Mw
   - Hokusai's pattern book *Shingata komon-chō* (1824), British Museum record: https://ukiyo-e.org/image/bm/AN00873851_001_l . Careful: British Museum images are CC BY-NC-SA (non-commercial), so study only, do not trace.

5. **Kamon lesson for a closing mark (optional).** Japanese family crests compress one wave into a fixed, closed shape used at one size (e.g. *nami-ni-chidori*). The lesson for us is not to add a new crest: the logo already is one. If the band needs a closing accent, use the existing wave mark at about 28px in sky beside the CTA, like a seal at the end of a print, once. Background: https://mai-ko.com/travel/culture-in-japan/crests/japanese-family-crests-kamon-2/ , public-domain wave-and-plover pattern: https://freesvg.org/wave-and-plover-seamless-pattern

6. **Wave generators: prototype only, never the final shape.** They make symmetric sine or blob curves, which is the "prompted" look the owner rejected, and their licences are mostly unstated.
   - Haikei: commercial use allowed, no attribution, must not be used to build a competing generator: https://haikei.app/pricing
   - getwaves.io: free, no licence published: https://getwaves.io/
   - svgwave.in: repo anup-a/svgwave, licence listed as "other", unverified: https://github.com/anup-a/svgwave
   - shapedivider.app: free, no licence published: https://www.shapedivider.app/
   Output is plain inline SVG, so all of them work offline. Our trace beats them on meaning.

7. **Seigaiha: do not use it as the band detail.** It is the most common "Japanese website" pattern and it is not in the logo. If ever needed (print, a kimono-style texture on a poster), the sources are clean:
   - ToshY/seigaiha CLI, BSD-3-Clause, SVG/PNG output: https://github.com/ToshY/seigaiha
   - Hero Patterns (Steve Schoger), CC BY 4.0, needs credit: https://heropatterns.com/
   - pattern.css, MIT: https://www.npmjs.com/package/pattern.css

8. **Motion and build rules for the chosen detail.** One draw-in when the band enters, ending at the logo's tip; nothing moves afterwards (remove the current edge drift on this band). Transform, opacity, stroke-dashoffset or clip-path only. SVG inline in the page (no network). Clean the trace with SVGO (MIT, https://github.com/svg/svgo) to keep it under about 2KB. Check at 390px: the tip must not shrink below about 24px wide; if it does, keep the edge and drop the flow lines on phones.

## 4. Sources

- potrace: https://potrace.sourceforge.net/ ; npm potrace (GPL-2.0): https://www.npmjs.com/package/potrace
- Vivus (MIT): https://github.com/maxwellito/vivus
- GSAP free licence: https://gsap.com/pricing/ ; https://webflow.com/updates/gsap-becomes-free ; https://tympanus.net/codrops/2025/05/14/from-splittext-to-morphsvg-5-creative-demos-using-free-gsap-plugins/
- Motion (MIT): https://motion.dev/
- Codrops, SVG shapes on scroll: https://tympanus.net/codrops/2022/06/08/how-to-animate-svg-shapes-on-scroll/
- The Met JP1847 (CC0): https://www.metmuseum.org/art/collection/search/45434 ; essay https://www.metmuseum.org/articles/great-wave
- AIC (CC0): https://www.artic.edu/artworks/24645
- Open GLAM on Great Wave copyright: https://medium.com/open-glam/the-great-wave-what-hokusais-masterpiece-tells-us-about-museums-copyright-and-online-da0f25bd4ed2
- Shingata komon-chō (BM): https://ukiyo-e.org/image/bm/AN00873851_001_l ; MFA Boston: https://collections.mfa.org/objects/404722
- Haikei: https://haikei.app/pricing ; Hero Patterns: https://heropatterns.com/ ; ToshY/seigaiha: https://github.com/ToshY/seigaiha
- Japanese web design restraint (shibui, negative space): https://www.utsubo.com/blog/japanese-web-design-style-guide
