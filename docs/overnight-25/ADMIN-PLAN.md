# Admin panel plan: Keystatic (from the planning agent, 2026-11-07)

**Decision:** use Keystatic, `@keystatic/core@0.6.9` + `@keystatic/next@5.0.5`, pinned exact, plus `yaml@^2.9`.
- No database, free, and posts stay in git.
- Local mode works tonight. GitHub mode (live publishing) is switched on by env vars after the owner creates the repo and the GitHub App and deploys.

Alternatives rejected:
- **Decap:** needs an OAuth proxy, and the editing UI is dated.
- **Sveltia:** needs a Cloudflare Worker or a personal access token.
- **Tina:** needs a cloud account or a database.
- **Payload:** needs a database, and posts would leave git.
- **Custom admin:** days of work, and the auth is ours to secure.

## Must-knows
1. **Parser.** `src/lib/posts.ts` has a hand-written front-matter parser. It turns Keystatic's YAML (unquoted strings) into NaN. Replace it with `yaml.parse` (YAML 1.2 core schema keeps dates as strings), so old JSON-style lines parse the same.
2. **Cover images.** `fields.image` drops an existing `/media/wix/...` cover on save, because its parse returns null when the file is not under its publicPath.
   - Keep the legacy `cover` as `fields.ignored()`.
   - Add a new `coverImage` field (directory `public/media/posts`, publicPath `/media/posts/`) for new posts.
   - Cover resolution: `coverImage || cover`.
3. **Production guard.** Local mode has no guard of its own. Add `adminEnabled()`:
   - true in development;
   - in production, true only when storage is github AND all of these are set: client id, client secret, `KEYSTATIC_SECRET`, app slug;
   - otherwise /keystatic and /api/keystatic return 404.
4. **Dates.** `fields.datetime` rejects the Wix ISO dates.
   - Keep `published`, `updated`, `id`, `lang`, `cover`, `video`, `metaDescription` and `minutesToRead` as `fields.ignored()`.
   - Add a new `date` field (`fields.date`, default today) for new posts.
5. **Slugs.** Keystatic stores the slug as the file name and drops the `slug:` line, so posts.ts takes the slug from the file name (NFC normalized).
   - Slug generation keeps Cyrillic. Put `bgSlug` in `src/lib/slug.ts`: lowercase, non-letters/digits become `-`, trim, at most 100 chars.
   - Example: „Семинар в Гърция (7-10.11.2024 г.)“ becomes `семинар-в-гърция-7-10-11-2024-г`.
   - Field description: „Не сменяйте адреса на публикувана новина.“
6. **Raw HTML.** The Greece post has raw HTML (`<div class="post-gallery">`), which Markdoc mangles.
   - Convert it to `{% gallery %}` … `{% /gallery %}` and map those lines to the `.pgal` wrapper in `renderPost`.
   - Strip `{% … %}` in `summary()` and in news-view `plain()`.
   - The Greece post's built `<title>`, meta description, JSON-LD and `<main>` HTML must be byte-identical before and after (diff them).
7. **Config location.** `.vercelignore` only uploads `src/`, `public/`, `package*.json`, `next.config.ts`, `next-env.d.ts` and `tsconfig.json`, so the config lives in `src/keystatic.config.ts`.
8. **Env file.** `.env*` cannot be written by us. Env var names go in `docs/ADMIN.md`.

## Files
- **`src/keystatic.config.ts`**
  - Settings:
    - `locale: "bg-BG"`;
    - `ui.brand.name: "Шисейкан"`;
    - navigation groups `Съдържание: [posts]` and `Настройки: [schedule, notice]`;
    - storage `{kind:"github", repo: NEXT_PUBLIC_KEYSTATIC_REPO}` when `NEXT_PUBLIC_KEYSTATIC_STORAGE==="github"` and the repo is set, otherwise `{kind:"local"}`.
  - **Collection `posts`:** `path: "src/content/posts/*"`, `slugField: "title"`, `format: {contentField: "body"}`. Fields:
    - `title`: `fields.slug`, with name „Заглавие“, slug „Адрес (след /post/)“, `generate: bgSlug` and the regex validation.
    - `date`: `fields.date`, „Дата“.
    - `excerpt`: text, multiline, „Кратко описание“.
    - `coverImage`: image, „Основна снимка“.
    - `coverAlt`: „Какво се вижда на снимката“.
    - `categories`: multiselect, with option `seminari` = „Семинари“.
    - `draft`: checkbox, „Чернова (не се показва на сайта)“.
    - `coverIsPoster`: optional checkbox.
    - `body`: `fields.markdoc`, with `extension: "md"`, `options.image` (public/media/posts) and `table: false` (marked cannot render `{% table %}`), plus a `gallery` wrapper component.
    - All Wix keys stay as `fields.ignored()`.
  - **Singleton `schedule`:** `src/content/data/schedule.json`, `format {data:"json"}`.
    - `classes`: array of object with these fields:
      - `day`: select 1–7, labelled Понеделник…Неделя;
      - `start` and `end`: text with the regex `^([01]\d|2[0-3]):[0-5]\d$`;
      - `group`: kids/adults/mixed, labelled Деца/Възрастни/Смесена;
      - `morning`: checkbox „Сутрешна (светлосин цвят)“.
    - `itemLabel` like „Вторник 19:00 Деца“.
  - **Singleton `notice`:** `src/content/data/notice.json` with fields `show`, `bg` and `en`.
- **`src/lib/admin.ts`:** `adminEnabled()`.
- **`src/app/(admin)/keystatic/layout.tsx`:** its own root `<html lang="bg"><body>`.
  - robots noindex; `notFound()` unless `adminEnabled()`; no globals.css.
- **`src/app/(admin)/keystatic/keystatic.tsx`:** `"use client"`, `makePage(config)`.
- **`src/app/(admin)/keystatic/[[...params]]/page.tsx`:** returns null.
- **`src/app/api/keystatic/[...params]/route.ts`:** `makeRouteHandler({config})`, guarded (404 unless `adminEnabled()`).
- **`src/content/data/schedule.json`:** the exact current 9 slots.
- **`src/content/data/notice.json`:** `show:false`.
- **`src/lib/posts.ts`:**
  - `yaml.parse`, plus normalization:
    - `id = fm.id ?? slug`;
    - `published = fm.published ?? fm.date`;
    - `updated = fm.updated ?? published`;
    - `cover = fm.coverImage || fm.cover || ""`;
    - defaults for `categories`, `video` and `lang`;
    - `minutesToRead ?? ceil(words/200)`.
  - Skip `draft:true`.
  - Fail the build if any of the 9 Wix slugs is missing or a required field is invalid.
  - Escape raw HTML tokens in bodies with a marked renderer override. The legacy gallery is converted first.
  - No module cache in development.
- **`src/content/schedule.ts`:** read the JSON.
  - Validate HH:MM, end after start, and no duplicate (day, start), since that pair is the `?slot=` id.
  - Same exports. Compute `restDays`.
- **`src/content/notice.ts`:** null unless `show` is on and the text is filled.
- **`JsonLd.tsx` and `routes.ts`:** pass cover URLs through `encodeURI`.
- **`src/lib/image-size.ts`:** WebP support and EXIF orientation.
- **`next.config.ts`:** `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store` for `/keystatic/:path*` and `/api/keystatic/:path*`.
  - The admin UI may need a looser CSP (Keystatic loads from self). Test it with the production CSP.
- **`src/app/robots.ts`:** disallow `/keystatic`. Then run the seo guard; verify-urls must stay 97/97.
- **`docs/ADMIN.md`:** owner guide in Bulgarian, with env names, rollback, „не сменяйте адреса на стари новини“, and the morning steps below.
- **Docs:** update CLAUDE.md "Where the facts live" (the schedule source is now the JSON), the `shiseikan-schedule` skill and MIGRATION.md.

## Tests (dev at :3102/keystatic)
1. Open each of the 9 posts, press Save without changes, and check `git diff`. Confirm the rendered pages are identical and that `/media/wix` body images survive. Then `git checkout` the posts.
2. Make a test post „Тестова новина“ with a portrait cover, a body image and a gallery.
   - Check the paths, `/post/тестова-новина` 200, the news list, the home teaser, the sitemap and the JSON-LD.
   - Delete it; do not commit it.
3. Change a class time in the admin, check the timetable and JSON-LD, then revert. Toggle the notice on and off.
4. Look at the admin at 390px.
5. On a production build with no env vars, `/keystatic` and `/api/keystatic/*` must return 404.
6. `npm run qa`, verify-urls 97/97, the detector. The JS size of public pages must be unchanged.

## Security
- The `keystatic-gh-access-token` cookie is readable by JavaScript, so XSS anywhere would leak repo write access. Mitigations: CSP, escaped post HTML, no third-party scripts.
- Use a private repo. Install the app on one repo only. The owner uses 2FA.
- `KEYSTATIC_SECRET` is at least 32 random bytes.

## Owner steps (morning)
1. GitHub account with 2FA; a private repo, e.g. `shiseikan-site`.
2. Push the code. That is the owner's action, or an explicit go-ahead in chat.
3. Vercel: import the project, Next.js, branch `main`, no domain. The Hobby plan does not allow commercial use; consider Pro.
4. Create the Keystatic GitHub App, either way:
   - **Way A:** set `.env.local` with `NEXT_PUBLIC_KEYSTATIC_STORAGE=github` and `NEXT_PUBLIC_KEYSTATIC_REPO=<user>/shiseikan-site`, run `npm run dev`, open /keystatic, then "Create GitHub App".
   - **Way B:** create it by hand.
     - Callbacks: `https://<project>.vercel.app/api/keystatic/github/oauth/callback`, `https://www.aikidoshiseikan.com/...` and `http://127.0.0.1:3000/...`.
     - Permissions: Contents read and write, Metadata read, Pull requests read and write.
5. Add the 6 env vars in Vercel (Production and Preview), then Redeploy, because `NEXT_PUBLIC_` values are baked in at build time.
6. Open /keystatic on vercel.app, sign in, publish a test post, check it, delete it.
7. At the DNS switch, add the www callback.
