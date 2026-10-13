ultracode. Use a workflow and multi-agent orchestration for this task. I am the owner of this project. I am away overnight and want you to work autonomously for many hours, until the Definition of Done in section 8 is met. Do not stop early and do not wait for me.

You are running on **Claude Sonnet 5.5**. Follow this brief literally and in order. It is long on purpose: every section is a requirement, not background reading.

## 0. Mission

Make aikidoshiseikan.com (Shiseikan Aikido Dojo, Varna, Bulgaria) the best martial-arts dojo website in Bulgaria. "Best" means four things:
- **Serious and traditional, but modern.** It must not look like a template or like AI-generated slop.
- **Instantly understood by ordinary people on a phone.** A parent or a 40-year-old beginner should know within 3 seconds what this is, that the first class is free, and how to book it.
- **Very readable.**
- **One unmistakable call to action:** book the free first class.

Explore new and better layout options for the whole site, choose the strongest with a critic panel, implement it, and polish the motion. Then audit the site against the master checklist in section 7 and close every gap you can close without the owner.

## 1. Operating mode (overnight autonomy)

- **Stay awake.** Call the desktop app's keep-awake tool (`request_keep_awake`) at the start.
- **Never block on a question.** When you would ask me something:
  - append it to `docs/overnight/QUESTIONS.md`;
  - choose the most conservative sensible default;
  - mark the default in the code with `// OWNER-CONFIRM:`;
  - continue.
- **Checkpoints.** The project is not a git repo.
  - Run `git init` first, with a `.gitignore` that excludes `node_modules`, `.next`, `media-archive`, `.playwright-mcp`, `.env*`.
  - Commit the untouched baseline.
  - Commit after every phase, using conventional commit messages, so I can review or roll back in the morning.
  - Never push anywhere; there is no remote.
- **Agents.**
  - Fan out research, critique and audits to parallel agents.
  - Do the implementation yourself, or with a single implementer agent at a time, so edits don't collide.
  - Only one agent may drive Playwright at a time.
  - Give every agent a self-contained brief: paths, constraints, output format, word limit.
  - **Model routing** (this session is Sonnet 5.5):
    - `haiku` for file search, extraction, catalogue work and simple audits;
    - `sonnet` for research, critics, design concepts, motion review and implementation.
    - Do not escalate to other models.
  - Ask every agent for a compact, structured result (a table or a numbered list, with a word limit). Never paste an agent's whole transcript into your context.
- **Log.** Keep a running log in `docs/overnight/LOG.md`: phase, what changed, why, and verification results.
- **Long-run context discipline.** Your context will be summarised automatically during the night.
  - After every phase, update `docs/overnight/LOG.md` with: the current phase, what's done, what's next, and open problems.
  - Keep `docs/overnight/PLAN.md` as a checklist of the phases, with ticks.
  - After any context summary, re-read PLAN.md, LOG.md and `dojo/README.md` before continuing.
  - Prefer reading the parts of files you need over dumping whole large files.
- **Before each phase**, write a 3–5 line plan into LOG.md. **After each phase**, run the relevant checks, then tick it off in PLAN.md and commit.
- **Stop conditions.** Stop working on a variant or change after 3 failed attempts at the same problem. Log it and move on. Never loop on the same failure.

## 2. Hard limits (never do these)

- Do not deploy anything.
- Do not create Vercel projects or provision Resend.
- Do not post, email or message anyone.
- Do not buy anything.
- Do not change the live Wix site.
- Do not touch anything outside this project folder. The exceptions are the session scratchpad and `~/.claude` memory.
- Do not change any URL, route slug, page title, meta description, canonical, hreflang or JSON-LD fact that came from Wix:
  - `node scripts/verify-urls.mjs http://localhost:3100` must stay **97/97 OK**;
  - `src/content/pages.ts` meta strings stay verbatim, even when they read badly;
  - the H1 may change, but the dojo name must remain in the visible page text.
- Do not invent facts:
  - prices, ages, years, ranks, names, reviews, testimonials, member counts and certifications;
  - if content needs a fact we don't have, write a clearly marked placeholder (`OWNER-CONFIRM`) and list it in QUESTIONS.md;
  - never fake reviews or testimonials.
- Do not use AI-generated images as dojo photos. Many Wix library files are AI-generated.
  - Use only `public/media/photos/*` (curated real photos) or the archive in `media-archive/wix-library`, after checking the image is a real photo.
- Install only skills or plugins for Claude Code. The owner deliberately deleted the folders created for other tools; do not recreate them.
- Do not add tracking or analytics that sets cookies without a consent mechanism.

## 3. Context you must load first

- **Memory.** It loads automatically (`shiseikan-migration`); read it.
- **Project docs.** Read `docs/MIGRATION.md`, which holds the URL map, redirects, decisions and go-live checklist. Also read `docs/research/design-research.md`.
- **Stack.**
  - Next.js 16.4 App Router with Turbopack. There are two root layouts via route groups: `src/app/(bg)` for BG at the root and `src/app/(en)` for `/en`. Pages go through an optional catch-all with `generateStaticParams`.
  - React 19.3, Tailwind v4 (`@theme inline` tokens in `src/app/globals.css`), motion/react 12, Phosphor icons.
- **Key files.**
  - `src/content/pages.ts`: the page registry and Wix meta.
  - `src/content/schedule.ts`: the timetable and the helpers `upcomingClasses`, `slotId`, `slotById`.
  - `src/content/home.ts`: home copy, BG and EN.
  - `src/content/photos.ts`: the curated photos.
  - Components: `src/components/home/Hero.tsx`, `HomePage.tsx`, `WeekSchedule.tsx`, `UpcomingSlots.tsx`, `LeadForm.tsx`, `Header.tsx`, `Footer.tsx`, `MobileActionBar.tsx`, `motion/Reveal.tsx`.
  - API: `src/app/api/lead/route.ts`, with delivery in `src/lib/lead-delivery.ts`.
- **Photos.** Build a contact sheet of `public/media/photos/*.jpg` in your scratchpad with PIL, then look at it before choosing any photo.
- **Preview.** The launch config is named `shiseikan` (port 3100, production build: `next build` + `next start`). Rebuild before each visual check.
- **Project skills** in `.claude/skills`. Use them; each has a SKILL.md. After P0.5 there will also be the project's own `shiseikan-*` skills and agents; prefer them.
  - Design: `design-taste-frontend`, `redesign-skill`, `emil-design-eng`, `apple-design`, `avoid-ai-design` (with the detector `node .claude/skills/avoid-ai-design/scripts/detect.mjs src`), `web-design-guidelines`.
  - Motion: `animate`, `review-animations`, `improve-animations`, `find-animation-opportunities`, `animation-performance`, `animation-vocabulary`.
  - QA and prototyping: `mobile-native`, `break-ui`, `prototype`.
  - There is also the global skill `impeccable`.

## 4. The owner's fixed decisions (do not undo)

- **Light design only.** No dark gradients over photos. The real dojo photograph is the hero background.
- **"Modern but traditional."** No AI-slop tells: ticket cards, ensō rings as decoration, stat strips, ghost kanji, glow buttons, pills everywhere, em-dashes in copy, or an eyebrow on every section.
- **Motion.**
  - Big and slow motion is allowed only in the entrance of the first home section.
  - Everywhere else motion is light: subtle reveals, press feedback and hover.
  - Use transform, opacity and clip-path only, and always respect `prefers-reduced-motion`.
- **Schedule.**
  - One colour per class kind, in one cool gamut: kids teal `#0f7a70`, morning sky `#4fa9d8`, adults indigo `#005e9d`, family violet `#5b4a9b`.
  - Blocks are light tints with dark text, so times read at a glance.
- **Brand.**
  - Palette: ink `#281a39`, indigo `#005e9d`, CTA `#0077b8`, sky `#6ab7dc`, mist `#bde9fb`, washi `#f4f7f9`.
  - Fonts: Unbounded for display, Onest for body (both have good Cyrillic).
  - Radius is 2–4px.
- **Logo.** The original Wix wordmark image, `public/media/brand/wordmark.png`, with a light variant for dark grounds. Never re-typeset it.
- **CTA.** One label for the free-class intent: **"Запиши се безплатно"** (EN "Book your free class").
- **Lead form.** The form delivers to `shiseikan.dojo.varna@gmail.com` (Resend is not provisioned yet). The `?slot=` preselect flow must keep working: hero cells and timetable blocks both open the form with that class chosen.
- **Current home order** (you may propose a better one): hero (offer + CTA + next 3 real classes) → week schedule → offer bento → indigo sign-up band with steps and form → instructor (white) → path to harmony (sumi band) → gallery → news.

## 5. Phases

Commit at the end of each phase and append to LOG.md.

**P0. Baseline and safety**
- Run `git init` and commit the baseline.
- Run `npx tsc --noEmit`, `npx eslint src --max-warnings 0`, `npm run build`, verify-urls and the detector. Record the results.
- Take baseline screenshots of the key pages at 1440, 768, 390 and 320 px into `docs/overnight/shots/baseline/`. The key pages are `/`, `/програма`, `/курс`, `/free-training`, `/новини`, one `/post/...`, `/спонсори`, `/en`, and a 404.

**P0.5. Build the project harness (before any design work)**

The rest of the night, and every future session, should run on a harness built for this dojo, not on generic defaults. Build it, review it, commit it as `chore: project harness`, then use it in every later phase.

Use the `claude-code-guide` agent to confirm the current file formats for CLAUDE.md, skills, agents, settings and hooks. Use `plugin-dev:skill-reviewer` to review each new skill. Keep everything plain Markdown, JSON and Node scripts. It must work on Windows. Never let a hook make network calls.

1. **`CLAUDE.md` at the project root** (≤ 150 lines; this repo's rules beat the generic parent `C:\Users\User\CLAUDE.md`):
   - what the project is;
   - the commands: dev/preview, build, `scripts/qa.mjs`, verify-urls, the detector;
   - the owner's fixed decisions (section 4) and hard limits (section 2);
   - where the facts live (`dojo/`);
   - which project skill or agent to use for which job;
   - the Windows/shell notes: multi-line edits go through scripts, not heredocs; only one Playwright user at a time.

2. **`dojo/`: the single knowledge base about the dojo** (Markdown, Bulgarian content, English headings).
   - Every fact gets a **status and a source**: `confirmed (source: …)` or `OWNER-CONFIRM`.
   - Sources you may read (read-only):
     - `src/lib/site.ts`, `src/content/schedule.ts`, `src/content/home.ts`, `src/content/pages.ts`;
     - the migrated posts in `src/content/posts/*.md` (history, seminars, Shihan Andrew Sato, the 30th anniversary);
     - `docs/MIGRATION.md`;
     - the public pages of https://www.aikidoshiseikan.com via WebFetch;
     - the Wix MCP, read-only (`GetSiteContext`, read calls only).
   - Never log in anywhere and never invent facts. Files:
     - `README.md`: index and how to use and update this folder.
     - `facts.md`: NAP (name BG/EN, address, geo, phone, email), founded, affiliation (AWA / Aikikai), social links, hours derived from the schedule.
     - `people.md`: Sensei Todor Getov (6th Dan Aikikai, head instructor), assistants, visiting shihan. Credentials only from sources.
     - `classes.md`: each group (kids, adults, morning adults, family), the ages, what a class looks like, and the beginners' course. The weekly schedule *mirrors* `schedule.ts`, which stays the code source of truth.
     - `history.md`: timeline from the posts (1995 founding, 30 years, seminars, camps).
     - `offer-and-pricing.md`: the free first class, then prices, discounts and payment, all `OWNER-CONFIRM` until answered.
     - `first-class.md`: what to wear and bring, arrival, flow, after the class. Kids' rules: water, no jewellery.
     - `faq.md`: answers only from confirmed facts; open ones point to `open-questions.md`.
     - `location.md`: how to find the hall: entrance, floor, parking, transport (owner-confirm details).
     - `policies.md`: privacy (link to `/privacy-policy`), plus a children's safeguarding draft and a cancellation and holiday policy, all marked DRAFT.
     - `voice-and-copy.md`:
       - Bulgarian voice: the formal "вие" register, short sentences, concrete facts over abstractions;
       - no em/en dashes; the banned slop words in BG and EN;
       - the one CTA label "Запиши се безплатно" / "Book your free class";
       - an aikido glossary BG/EN (татами, кимоно/ги, укеми, сейза, кю/дан, О-Сенсей).
     - `brand.md`: palette tokens, fonts, radius, logo usage (original wordmark plus the light variant), motion rules, banned visual patterns.
     - `photos.md`: a catalogue of every curated photo in `public/media/photos`:
       - subject, who is in it, orientation, a good crop/focus;
       - which sections it suits;
       - a **do-not-use** list: AI-generated Wix images, blurry shots, and inappropriate ones such as a child pinned face-down.
     - `seo.md`: target local keywords; the immutable URL/meta rules; the JSON-LD facts and where they come from.
     - `sources.md`: where each fact came from, with dates.
     - `open-questions.md`: the owner questions. QUESTIONS.md from this night links here, so the questions live in one place.

3. **Project skills in `.claude/skills/shiseikan-*/SKILL.md`.**
   - Each needs a sharp `description` that says when it triggers, and short, actionable steps that point into `dojo/` and the code instead of copying them.
   - `shiseikan-context`: load the relevant `dojo/` files before writing any copy or content. The never-invent rule, and how to mark `OWNER-CONFIRM`.
   - `shiseikan-copy`: write or edit BG/EN copy in the dojo's voice; the glossary; the CTA label; the EN mirror rules; a self-audit checklist.
   - `shiseikan-brand`: the visual rules and tokens; the banned patterns; the motion rules (big motion only in the hero entrance; reduced-motion and no-JS show the final state).
   - `shiseikan-seo-guard`: before and after touching routes, metadata, redirects, the sitemap or JSON-LD.
     - Immutable fields; run verify-urls (97/97); hreflang and canonical rules.
     - `metadata.openGraph` may only gain images.
   - `shiseikan-schedule`: how the timetable data, colours, `upcomingClasses` (only classes not yet started, Sofia time) and the `?slot=` preselect flow work, and how to change a class time safely.
   - `shiseikan-photos`: choose photos from `dojo/photos.md`. A contact-sheet script (`scripts/contact-sheet.mjs`, or a Python fallback). Correct `sizes`/`priority`/`quality`. The AI-image ban.
   - `shiseikan-qa`: run `node scripts/qa.mjs` and interpret the results. The manual checks the script can't do.

4. **`scripts/qa.mjs`: one command for every gate.**
   - It runs tsc, eslint, build, verify-urls (needs the preview server running; start it or skip with a clear message), the avoid-ai-design detector, and an overflow plus reduced-motion check via Playwright if it is available.
   - It prints a PASS/FAIL table and exits non-zero on failure.
   - Add `"qa": "node scripts/qa.mjs"` to package.json scripts.

5. **Project agents in `.claude/agents/*.md`.**
   - Frontmatter: name, description, tools, model. Critics are read-only (Read, Grep, Glob) and use sonnet. Each one reads `dojo/` and scores with the section 6 rubric.
   - The agents:
     - `dojo-parent-critic`;
     - `adult-beginner-critic`;
     - `aikido-teacher-critic`;
     - `slop-critic` (uses `avoid-ai-design`, `design-taste-frontend`);
     - `mobile-conversion-critic` (uses `mobile-native`, `web-design-guidelines`);
     - `seo-guardian` (uses `shiseikan-seo-guard`);
     - `motion-reviewer` (uses `review-animations`);
     - `qa-runner` (runs `npm run qa`, reports, and fixes nothing).
   - P4 must use these agents.

6. **`.claude/settings.json` (project), conservative.**
   - Allow the safe local commands: `npm run build`, `npm run qa`, `npx tsc`, `npx eslint`, `node scripts/*`, `git add` / `git commit` / `git status` / `git diff` / `git log`.
   - Deny: `git push`, `vercel deploy`, `vercel --prod`, any `rm -rf` outside `.next`, and editing `.env*`.
   - One lightweight `PostToolUse` hook (`node scripts/hooks/post-edit.mjs`, offline, under 1s). When a file under `src/content/pages.ts`, `src/content/redirects.ts`, `src/app/**/sitemap*` or `robots*` is edited, it prints a reminder to run the seo guard.
   - No other hooks. Document every setting in CLAUDE.md.

7. **Check the harness.**
   - Start a sub-agent with only the harness: no conversation context.
   - Ask it to answer 10 questions about the dojo and the rules, e.g. "What is the CTA label?", "Can I change the /курс meta description?", "Which photo for a kids section?", "What year was the dojo founded and is it confirmed?".
   - Fix the harness until it answers all 10 correctly.

**P1. Research (parallel agents, about 4)**
- **A. Best-in-class martial-arts and dojo sites worldwide.** Cover aikido, judo, karate, BJJ and kendo, plus premium boutique-studio sites: yoga, climbing, boxing clubs.
  - Extract concrete layout, CTA, schedule and trust patterns. Include URLs.
- **B. Local competitors in Varna and Bulgaria** (aikido, karate, judo, kids' martial arts).
  - What they offer, their prices if public, how their sites and Google profiles look, and where we can clearly beat them.
- **C. Conversion UX for local service businesses booking a free trial.** Cover parents booking for kids and adult beginners: form friction, reassurance, FAQ and objections.
- **D. Motion references for a "slow, serious, traditional" feel.** Write the exact specs: curves, durations and choreography, against Emil Kowalski's rules.
- Save everything to `docs/research/overnight-*.md`, with sources.

**P2. Gap audit**
- Score the current site against the master checklist (section 7). Use done / partial / missing / needs-owner for each item.
- Save to `docs/overnight/GAP-AUDIT.md`. This drives P5–P7.

**P3. Layout concepts (the core of the night)**
- Design **4 genuinely different** full home-page directions, plus the header, footer, and the inner-page template they imply.
- Each must respect section 4 and still differ in composition, rhythm, hierarchy and motion. Example directions only, not prescriptions:
  - editorial and asymmetric;
  - "dojo hall": calm, wide, photo-led;
  - schedule-first utility;
  - a story scroll of "your first class, step by step".
- Build them with the `prototype` skill as live versions behind a visual picker:
  - Use a dev-only route, e.g. `src/app/(bg)/lab/...`, guarded with `notFound()` when `process.env.NODE_ENV === "production"` unless `LAB=1` is set.
  - Mark it `noindex`, and keep it out of the sitemap and out of `generateStaticParams`.
  - Delete it, or keep it guarded, before the end.
- Each concept needs real content (BG first), real photos and its real motion, at both desktop and phone sizes.
- Screenshot each at 1440 and 390 px into `docs/overnight/shots/concepts/`.

**P4. Critic panel (parallel agents, about 5)**

Each critic scores every concept from 1 to 10 against the section 6 rubric, then casts ONE vote and gives the 3 most important fixes for its winner. The lenses are:
1. Parent of a 6-year-old in Varna.
2. A 40-year-old adult beginner, nervous about fitness.
3. A senior visual designer and AI-slop critic, using the `avoid-ai-design` and `design-taste-frontend` skills.
4. A conversion and mobile-UX critic, using the `mobile-native` and `web-design-guidelines` skills.
5. A traditional aikido teacher, judging whether it is respectful and credible to the art.

Choose the winner by votes; break ties on total points. Merge the strongest compatible ideas from the runners-up. Record the decision and its reasons in LOG.md.

**P5. Implement the winner across the site**
- Home first. Then the shared header, footer and mobile action bar. Then every inner page:
  - `/програма`, `/курс`, `/free-training`, `/новини` with the posts, `/спонсори`, `/членове`, `/privacy-policy`, the EN mirrors and the 404.
- Keep every URL, slug and meta field identical.
- Keep the code tidy:
  - files under about 400 lines;
  - no dead code;
  - no `window.addEventListener('scroll')`;
  - no hand-rolled SVG icons; use Phosphor.

**P6. Motion pass**
- Use `animate` for anything new, and `review-animations` together with `improve-animations` on everything.
- The hero entrance must be slow, big and premium; it currently uses CSS keyframes in `globals.css`. It must still feel finished at about 1.8s, and it must show the final state for reduced-motion and no-JS visitors.
- Everything else stays light.
- Check the feel: freeze frames with `document.getAnimations()` at 250, 500, 1000 and 1500 ms, and inspect them.

**P7. QA gates.** All of these must pass before the final commit:
- `npx tsc --noEmit`; `npx eslint src --max-warnings 0`; `npm run build`.
- `node scripts/verify-urls.mjs http://localhost:3100` = 97/97.
- The detector shows 0 P0 and 0 P1 findings. Allowed exception: Wix meta strings.
- No horizontal scroll at 320, 375, 390, 768, 1024, 1440 or 1920 px on any key page.
- No console errors or hydration warnings.
- The reduced-motion and no-JS states show all content.
- The `?slot=` flow works from the hero cells and from timetable blocks on desktop and phone.
- The form handles every outcome visibly: success, error and rate-limit. It is keyboard accessible, and labels are tied to inputs.
- `break-ui`: test long names, EN copy, Sunday night (the next classes wrap to next week), 200% text zoom, and Cyrillic descenders inside clipped headlines.
- Lighthouse (mobile) on `/` and `/програма`, if `npx lighthouse` runs locally. Targets: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO = 100. Check that the LCP image is `priority`, that images have correct `sizes`, and that CLS < 0.1.
- Screenshot every key page after the changes into `docs/overnight/shots/after/`.

**P8. Morning report**

Write `docs/overnight/REPORT.md` in **Bulgarian**, short and visual:
- what the concepts were, with screenshots linked;
- how the critics voted;
- what was implemented;
- before and after screenshots;
- what the new project harness contains and how to use it (skills, agents, `npm run qa`, where the dojo facts live);
- what is still missing and needs the owner (QUESTIONS.md / `dojo/open-questions.md`);
- the exact commands to preview the result;
- how to roll back (`git log` and `git checkout`).

## 6. Rubric (critics and self-checks)

Score each criterion from 1 to 10:
- **3-second clarity:** what it is, where it is, that the first class is free, and how to book.
- **CTA:** one intent, visible without scrolling on a phone, with the same label everywhere.
- **Readability:** body ≥ 17px, 45–75 characters per line, contrast AA (body AAA where possible), clear hierarchy.
- **Seriousness and tradition:** respectful to aikido, credible, nothing gimmicky.
- **Modernity and craft:** distinctive composition, rhythm, typography, no template tells.
- **Motion quality:** motivated, slow where it should be, never in the way, reduced-motion safe.
- **Trust:** real photos, the instructor's credentials, founded 1995, affiliation, real schedule.
- **Mobile ergonomics:** thumb reach, tap targets ≥ 44px, no fixed elements covering content.
- **Performance and accessibility.**
- **Fit for parents and for adults.**

## 7. Master checklist for a top-quality martial-arts dojo site in Varna

Audit every item. Implement what you can. Mark owner-dependent items "needs-owner" with the exact question.

**A. Clarity and conversion**
- [ ] The hero states the offer, the place (Varna) and the action. The real next classes book in one tap.
- [ ] One CTA label for one intent. A sticky mobile bar (call + book) that never covers forms.
- [ ] A "What happens at your first class" section: what to wear, arrival time, duration, who meets you, what you'll do, that you can just watch, and what happens after.
- [ ] An FAQ, with FAQPage JSON-LD only if the answers are real. Topics to cover:
  - age from which children can start; whether you need to be fit or flexible; injuries and safety;
  - women, older beginners, people with no sport background;
  - what to wear and when to buy a gi; cost and payment, if confirmed; trial and cancellation;
  - whether parents may watch; how belt grading works; that aikido has no competitions, and why;
  - aikido versus other martial arts; whether it is effective for self-defence.
- [ ] Objection handling for parents: child safety, instructor background, group size, discipline approach, communication with parents.
- [ ] Pricing transparency (needs-owner), or at least "first class free, then …".
- [ ] A form with the minimum fields, an inline success state, no dead ends, and a preselected class. Delivery to the dojo email is planned (needs-owner: Resend).
- [ ] Optional quick contact channels common in Bulgaria: Viber and WhatsApp deep links, Facebook Messenger. Only with numbers or accounts the owner confirms.
- [ ] Click-to-call everywhere; the address opens Google Maps.
- [ ] An add-to-calendar (.ics) link after booking a slot. Nice-to-have.

**B. Trust and credibility**
- [ ] An instructor page or section: Sensei Todor Getov, 6th Dan Aikikai; lineage and teachers; years teaching; photo. Add assistant instructors if any (needs-owner).
- [ ] Affiliation: Aikido World Alliance (AWA), with the shihan Andrew Sato connection and seminars. Add logos if permitted.
- [ ] "Since 1995" or "30 years" phrasing, consistent everywhere (needs-owner: confirm 1995 versus "over 35 years of practice").
- [ ] Real testimonials from parents and adults, with consent (needs-owner). Never invent them.
- [ ] Google reviews, either linked or summarised, never scraped into fake schema.
- [ ] Sponsors and partners in colour.
- [ ] A photo gallery of real classes. Video, if real and light.
- [ ] Media mentions and seminar history (from news posts).

**C. Content and structure**
- [ ] A clear page per audience: kids (by age group), adults, family class, beginners' course.
- [ ] A schedule that is readable at a glance, colour-coded, with every block bookable. Show holidays and summer changes (needs-owner).
- [ ] A short "What is aikido" explainer for complete newcomers: philosophy, O-Sensei, no competition, harmony.
- [ ] Belt and grade system (kyu/dan) and the exam rhythm (needs-owner details).
- [ ] Etiquette and "dojo rules" basics: bowing, hygiene, punctuality.
- [ ] Seminars, camps and events: a list or calendar from existing posts, with Event JSON-LD only for real dated events.
- [ ] A news/blog with a content plan for local SEO, as topics only, not invented facts:
  - "айкидо Варна", "бойни изкуства за деца Варна", "самозащита Варна", "тренировки за възрастни Варна".
- [ ] Members area (`/членове`): keep the URL and clarify what it is.
- [ ] Privacy policy (GDPR); terms if needed; a cookie notice only if cookies are used.
- [ ] A complete EN mirror for expats and tourists in Varna.

**D. Local SEO (without changing Wix meta)**
- [ ] JSON-LD SportsActivityLocation/SportsClub, already present:
  - check `openingHoursSpecification` against the real schedule; `geo`, `address`, `telephone`, `sameAs` (Facebook, Instagram, YouTube if real); `priceRange` only if confirmed.
- [ ] Breadcrumbs and BlogPosting schema are valid. Run the structured data through a validator mentally and with a schema-lint script.
- [ ] The sitemap covers every page with hreflang alternates; `robots.txt`; canonical; 308 redirects for legacy Wix URLs.
- [ ] An OG/Twitter image per key page: the real photo with the wordmark. `metadata.openGraph` must not change Wix text fields; only add missing images.
- [ ] Google Business Profile checklist for the owner, as a doc only: categories, hours, photos, posts, a review request link, a booking link to `/free-training`.
- [ ] NAP (name, address, phone) identical across site, footer and schema.
- [ ] Internal links: home → audience pages → schedule → form.
- [ ] Image alt text in Bulgarian, descriptive and not stuffed.

**E. Design system and readability**
- [ ] Type scale, line length, vertical rhythm, and a consistent section spacing system with intentional variation.
- [ ] One radius, one shadow language, one icon family, one accent for actions.
- [ ] Focus states designed; hover gated to pointer devices; press feedback.
- [ ] Empty, loading and error states for the news list, the form and missing images.
- [ ] Print styles for the schedule page. Nice-to-have: parents print it.

**F. Motion**
- [ ] The hero entrance is slow and big, and runs only once.
- [ ] Scroll reveals are subtle, with no transform-heavy parallax. The timetable ink-fill stays subtle.
- [ ] The mobile menu and form outcome have short enter transitions.
- [ ] Reduced motion and no-JS show the final states. Nothing animates layout properties.

**G. Mobile and native feel**
- [ ] `viewport-fit=cover` with safe-area padding; light theme-color; no input zoom (16px); correct `inputMode` and `autocomplete`.
- [ ] Tap targets ≥ 44px; `touch-action: manipulation`; no sticky hover; `overscroll-contain` on the menu.
- [ ] No horizontal scroll at 320px; Cyrillic words don't overflow clipped containers.

**H. Accessibility**
- [ ] Contrast AA everywhere, including text over photos.
- [ ] Landmarks, skip link, one H1 per page, logical headings.
- [ ] Form labels, errors announced, focus management, keyboard-only flow, visible focus.
- [ ] `lang` attributes for BG and EN fragments; meaningful alt text; captions or transcripts for videos (needs-owner if there is no text).

**I. Performance**
- [ ] The LCP hero image is `priority` with correct `sizes`. AVIF/WebP. No over-fetching (`sizes` matches the rendered width).
- [ ] Fonts via `next/font`, subset, `swap`; at most 2 families.
- [ ] Client JS kept to interactive leaves only; Motion only where needed.
- [ ] Cache headers for `/media`; video `preload="none"` with a poster.

**J. Security and ops**
- [ ] Form: honeypot, rate limit, validation, control-character stripping, no secrets in the client, env vars documented in `.env.example` with names only.
- [ ] Security headers and a CSP proposal, documented if not enabled, to avoid breaking things overnight.
- [ ] Go-live checklist updated in `docs/MIGRATION.md`:
  - DNS, Search Console, Bing, Resend domain verification, 301 checks, the analytics decision.
- [ ] Analytics proposal: cookieless (Vercel Web Analytics or Plausible), with conversion events for CTA clicks and form success. Document it only; do not enable it without the owner.

**K. Things owners usually forget**
- [ ] A "How to find us" block: entrance photo, floor, parking, public transport lines, landmark.
- [ ] Summer and holiday schedule, and a policy for school holidays.
- [ ] Gift vouchers, sibling or family discounts, corporate and self-defence workshops, women's self-defence course. Each is needs-owner, so propose them; don't publish them.
- [ ] A safeguarding statement for children (needs-owner).
- [ ] What to bring for kids: water, no jewellery, nails cut. Arrival and pick-up rules.
- [ ] Mentions of insurance or medical clearance (needs-owner).
- [ ] An "Instructor on holiday / class cancelled" notice mechanism: a simple banner driven from one content file.
- [ ] A recruitment angle: "already trained elsewhere? Welcome", including transfer students and rank recognition.
- [ ] Social proof in numbers only if real (needs-owner).

## 8. Definition of done

- The project harness (P0.5) exists, passed its 10-question test, and was used in P1–P7: `CLAUDE.md`, `dojo/`, the `shiseikan-*` skills, the project agents, `npm run qa`, and the conservative settings.
- A winner is implemented site-wide.
- All P7 gates pass.
- GAP-AUDIT.md shows every item as done, partial or needs-owner, with nothing left "missing" that could have been done without the owner.
- QUESTIONS.md is complete; LOG.md and the Bulgarian REPORT.md are written.
- Commits exist per phase.
- The lab route is removed or production-guarded.
- Nothing is deployed.
