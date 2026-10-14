You are taking over the Shiseikan Aikido Dojo website (Varna, Bulgaria) in `C:\Users\User\Desktop\Shiseikan-New`. I am the owner. This session is a **full visual reconstruction** of the site. You may use sub-agents and a workflow for research and critique (use a workflow). Work autonomously until the Definition of Done at the end. Do not stop to ask me: log questions and continue.

# 1. Read first (in this order)

1. `CLAUDE.md`: project rules, commands, hard limits. The SEO limits and the "never invent facts" rule stay absolute.
2. `dojo/README.md`, then the `dojo/` files you need: the facts, each marked confirmed or OWNER-CONFIRM.
3. `docs/overnight/REPORT.md`, `DECISION.md`, `CONCEPTS.md`, `DESIGN-V2.md`: what was built overnight and the direction I was experimenting with (warm paper and ink, one deep blue, serif, uniform B/W photos, a printed-style timetable). Treat DESIGN-V2 as **input, not law**.
4. Skills to use: the project skills `shiseikan-context`, `shiseikan-copy`, `shiseikan-brand`, `shiseikan-schedule`, `shiseikan-photos`, `shiseikan-seo-guard`, `shiseikan-qa`; the design skills `design-taste-frontend`, `redesign-skill`, `emil-design-eng`, `avoid-ai-design`, `web-design-guidelines`, `impeccable`, `frontend-design`; and the motion skills `animate`, `review-animations`, `improve-animations`, `animation-performance`.
5. Project agents in `.claude/agents`: `dojo-parent-critic`, `adult-beginner-critic`, `aikido-teacher-critic`, `slop-critic`, `mobile-conversion-critic`, `motion-reviewer`, `seo-guardian`, `qa-runner`.

# 2. My feedback on the current site (why we rebuild)

- **The first section does not work.** It feels like an inner page:
  - there is no headline that stops a person;
  - nothing says "this is a serious, real dojo you can trust";
  - the CTA exists, but it does not feel trustworthy or committed.
- **I want a full reconstruction.** You do **not** need to keep the current structure. Keep components where they are genuinely good: the `?slot=` preselect flow, the lead form logic and API, the schedule data, the FAQ content, the notice banner, the QA tooling.
- **I want a professional navbar, footer, first section, CTA and forms.** Forms must be easy to fill. Everything should be oriented and beautiful, and make people **enjoy being there**. This matters most.
- **Motion must be professional, with beautiful animations.** Text appears in a way that stays readable, at least in the first sections. After that, motion stays light and the site is simply comfortable to use.
- **CTA:** one clear call to action, "Запиши се безплатно".
- **Schedule:**
  - roughly as it is, but immediately understandable;
  - **remove "семейно / family"**; that class kind does not exist;
  - there are only **деца** (kids) and **възрастни** (adults), and the Sunday class where both train together is **"смесена"** (mixed);
  - rename it everywhere (data, labels, legend, copy, EN "Mixed class", `dojo/classes.md`), keeping one colour per kind.
- **I want something unique and serious that is about us:** modern, with a current, fresh structure, but not AI slop. No silly or uniform spacing, no gradients at all (not even scrims over photos), no template tells.

# 3. What stays fixed (non-negotiable)

- **SEO is untouchable.** Every URL and slug, the Wix titles and meta descriptions (`src/content/pages.ts`, verbatim), canonical, hreflang, redirects and JSON-LD facts all stay. `node scripts/verify-urls.mjs` must stay **97/97**. The H1 may change, but the dojo name stays in the visible text.
- **No invented facts.** Prices, ages, the founding year (1995 is OWNER-CONFIRM, so do not print it), numbers, reviews and testimonials stay out unless `dojo/` marks them confirmed. Use `OWNER-CONFIRM` placeholders and add the question to `dojo/open-questions.md`.
- **Photos.** Only real photos from `public/media/photos` (see `dojo/photos.md`). Never AI images.
- **Logo.** Only the original wordmark images, never re-typeset.
- **CTA label.** One label: "Запиши се безплатно" / "Book your free class".
- **Light design.** No dark gradients over photos.
- **Hard limits.** Do not deploy, provision anything, contact anyone, touch Wix, or push to git.

**Open for you to decide (and then document):**
- the exact palette (stay within the blues of the logo, the ink and paper family, and the schedule kind colours);
- the typography: keep Unbounded + Onest, or adopt the serif from DESIGN-V2, or a better Cyrillic-strong pairing;
- layout, rhythm and motion.

When the direction is chosen, update `CLAUDE.md` ("Owner's fixed decisions"), the `shiseikan-brand` skill and `dojo/brand.md` so the harness matches the new site.

# 4. Phases

Commit after each phase with a conventional message. Keep `docs/redesign-v3/LOG.md` updated: phase, done, next, open problems. After any context summary, re-read it.

**P0. Baseline**
- Create a branch with `git switch -c redesign-v3`.
- Run `npm run qa` and record the result.
- Take screenshots of `/`, `/програма`, `/курс`, `/free-training` and `/новини` at 1440 and 390 px into `docs/redesign-v3/shots/before/`. Use `playwright-core` with `channel: "chrome"` if the shared Playwright MCP is busy.

**P1. Research (parallel agents, read-only, no logins)**
1. **Our own identity.**
   - Search the web for "Шисейкан Айкидо Доджо Варна", "Shiseikan Aikido Varna" and "Тодор Гетов айкидо".
   - Find public videos (YouTube, the public Facebook page, news) and the photos on the current Wix site (https://www.aikidoshiseikan.com) to understand the hall, the people, the atmosphere and the visual theme.
   - Report concrete visual cues we can use honestly: the hall, the tatami, the kakemono, the logo wave and 誠, the seminars, the kids' groups.
   - Never download or reuse third-party media. Use only our own photos.
2. **Best-in-class.** Look at serious aikido and budo dojo sites (Aikikai Hombu, respected European and US dojos) and premium boutique-studio sites. Extract how they build trust and authority above the fold and how they present a schedule.
3. **Current, non-slop web design trends (2025–2026)** that fit a traditional martial art: editorial typography, considered grids, kinetic type done with restraint, scroll-linked reveals.
   - Write exact motion specs (curves, durations, choreography) checked against Emil Kowalski's rules.
- Save the findings to `docs/redesign-v3/research.md`, with sources.

**P2. Direction**
- Build **3 genuinely different directions** for the home first screen, the navbar and footer, the CTA and form block, and the schedule.
- Use a production-guarded lab route: `notFound()` unless `LAB=1`; `noindex`; not in the sitemap. Use the `prototype` skill's picker if it helps.
- Each direction needs real BG copy, real photos and its real motion, at 1440 and 390 px.
- Run the critic panel with the project agents (rubric in `dojo/critic-rubric.md`). Choose by votes, break ties on points, and merge the best compatible ideas.
- Write `docs/redesign-v3/DECISION.md`: the direction, why, and the palette, type and spacing scale.
- Delete the lab route, or keep it guarded.

**P3. Build the new site shell and home**

*Navbar*
- Calm and professional. The logo, at most 5 items, the CTA always reachable, and a real mobile menu.

*Hero (the first screen)*
- **A headline that stops people**: an honest, confident line about what we are (traditional aikido in Varna, with Sensei Todor Getov, 6th Dan Aikikai, as confirmed in `dojo/`), with the free first class clearly offered.
- Trust visible immediately: real photo, instructor, affiliation (AWA/Aikikai, as confirmed), the real next classes.
- One primary CTA. An optional secondary of a *different* intent (e.g. "Виж програмата").
- The first screen fits the viewport at 1440×900 and 390×844, and the CTA is visible without scrolling.

*CTA and form block*
- Feels inviting and safe: what happens after you send, and who will call.
- Large, clear fields: name, phone, the child's or adult's age (or a group choice), and the class preselected via `?slot=`.
- Inline validation, visible success, error and rate-limit states, and the phone number as an alternative.
- Minimal fields, nothing scary.

*Schedule*
- Instantly readable: by day, with time, class kind and colour, and every class bookable.
- Kinds: деца / възрастни / възрастни сутрин (if kept as a distinct colour) / **смесена**.
- Make sure `upcomingClasses`, `kindOf`, `classKinds` and the legend all follow the rename.

*Footer*
- Professional and useful: contact, address with map link, hours derived from the schedule, quick links, affiliation, social links only if confirmed.

*Rest of the home*
- A rhythm with intent, built from varied, non-uniform layout families: no card grids by default, no eyebrow on every section, no em dashes, no pills, no glow, no gradients.
- Content to cover: what aikido is (short), kids, adults, the instructor, the first class step by step, FAQ, news.

**P4. Inner pages**
- Carry the system to `/програма`, `/курс`, `/free-training`, `/новини` and the posts, `/спонсори`, `/членове`, `/privacy-policy`, the EN mirrors and the 404.
- Keep every URL and meta field identical.

**P5. Motion pass**
- First screen and the first two sections: professional, readable text reveals (line or word masks, or opacity and translate), slow and large where it matters, finished by about 1.8s, never blocking reading or clicking.
- Below that: light reveals and press feedback only.
- Use transform, opacity and clip-path only. Prefer CSS-first motion.
- `prefers-reduced-motion` and no-JS must show the final state.
- Run `motion-reviewer`, and check frame captures at 250, 500, 1000 and 1500 ms.

**P6. QA gates** (all must pass)
- `npm run qa` is all PASS: tsc, eslint, build, verify-urls 97/97, the detector at 0 P0 / 0 P1, overflow at 320–1920, reduced motion, no-JS, no console errors.
- `?slot=` works from the hero and the timetable, on desktop and phone.
- Form flow is checked with the keyboard.
- `seo-guardian` reports no changes to immutable fields.
- Lighthouse mobile on `/` and `/програма` if available: Accessibility ≥ 95, SEO 100, CLS < 0.1.
- Screenshots go into `docs/redesign-v3/shots/after/`.

**P7. Report**
- Write `docs/redesign-v3/REPORT.md` in **Bulgarian**: short, with before and after screenshots, the chosen direction and why, what changed, open owner questions, and how to preview (`npm run build` + `npx next start -p 3101`) and roll back (`git log`, `git switch main`).

# 5. Ways of working

- Use sub-agents for research, critique and audits, with self-contained briefs and compact structured outputs. Use `haiku` for search and extraction and `sonnet` (or stronger) for design and code. Implementation happens in one place at a time, so edits never collide. Only one Playwright driver at a time.
- Rebuild before every visual check (`next start` serves the last build). Port 3100 may be held by another session, so use 3101 or let `npm run qa` start its own server.
- Files under about 400 lines, no dead code, no scroll listeners, Phosphor icons only.
- If something fails 3 times, log it and move on.

# 6. Definition of Done

- The new direction is chosen by the critic panel, documented, and implemented on the home page and every inner page.
- The hero has a stopping headline, visible trust, and a clear, credible CTA.
- The navbar, footer, form and schedule are rebuilt.
- "Семейно" is gone everywhere, replaced by "смесена".
- The motion pass is done.
- All P6 gates pass.
- `CLAUDE.md`, `shiseikan-brand` and `dojo/brand.md` reflect the new system.
- REPORT.md is written in Bulgarian.
- Commits exist on branch `redesign-v3`.
- Nothing is deployed.
