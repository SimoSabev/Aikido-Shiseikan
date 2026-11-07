# aikidoshiseikan.com — Wix → Next.js migration

Status: built and verified locally (2026-10-11). Not yet deployed; DNS still points at Wix.

## 1. Source inventory (what existed on Wix)

| Source | Count | Where captured |
|---|---|---|
| Live HTML URLs (crawl of every internal link + sitemaps) | 45 (29 BG, 16 EN) | `docs/wix-audit/pages.json`, `url-inventory.md` |
| Blog posts (all BG; EN versions were 404) | 9 | Wix Blog API → `api/blog.json`; bodies → `src/content/posts/*.md` |
| Blog categories | 1 (`seminari`) | `api/blog.json` |
| Wix 301 redirects (SEO settings) | 5 | `api/site.json` |
| Media Manager files | 230 (226 images, 3 videos, 1 PDF), 762 MB | `media-archive/wix-library/` (gitignored backup) |
| Wix Events / Forms v4 / Members content | 0 / 0 / login-only | `api/site.json` |
| Search-engine verification tags | Google + Bing | carried into both root layouts |

## 2. URL architecture (kept 1:1 — same Cyrillic slugs)

BG lives at the root, EN under `/en` (same as Wix Multilingual). Every row returns **200** on the new site.

| Path (BG) | EN twin | Page |
|---|---|---|
| `/` | `/en` | Home |
| `/програма` | `/en/програма` | Weekly schedule (now real text, was an image flyer) |
| `/курс` | `/en/курс` | Beginners course — enquiry form + contact details |
| `/free-training` | `/en/free-training` | Free first class — enquiry form |
| `/новини` | `/en/новини` | News list |
| `/новини/categories/seminari` | — (Wix 404) | Seminars category |
| `/post/<slug>` ×9 | — (Wix 404 → 301 to BG) | Blog posts |
| `/webinar-registration` | `/en/webinar-registration` | Seminars landing |
| `/спонсори` | `/en/спонсори` | Partners (9 logos, same links) |
| `/членове` | `/en/членове` | Members (Wix app shell → contact page) |
| `/event-list`, `/events-page` | `/en/…` | Events (Wix app had none; `events-page` is noindex) |
| `/privacy-policy` | `/en/privacy-policy` | **New** — Wix linked it but served 404; needed for GDPR |

Canonicals use the exact Wix form (`https://www.aikidoshiseikan.com/<percent-encoded path>`, no trailing slash). Every page has `hreflang` bg-BG / en-US / x-default where both exist.

## 3. Redirects (permanent, `src/content/redirects.ts`)

- Wix slug renames: `/blog`, `/members`, `/programs-1`, `/contact-3`, `/lead-collection` (+ `/en` mirrors).
- Wix 404s that were linked: `/about`, `/contact` (→ `/курс`, where contact + form live).
- `/en/post/*` → `/post/*`, `/en/новини/categories/*` → BG category.
- App shells / duplicates: `/home`, `/events`, `/event-details/*`, `/profile/*`, `/thank-you-page`, `/search-results`, `/bg/*`.

Check any time: `node scripts/verify-urls.mjs <baseUrl>` — currently **97/97 OK** on the local build. Run it again against the production URL right after the DNS switch.

## 4. Media

- Curated real photography → `public/media/photos/` (47 files, 12 MB, descriptive names, Wix file ids kept in `src/content/photos.ts`).
- Images referenced by posts → `public/media/wix/<wixFileId>.<ext>` (26 files, downscaled).
- The course post's cover video re-encoded 24 MB → 3.5 MB (`public/media/video/`).
- Partner logos → `public/media/partners/`. Logo, wave mark, OG image, favicons → `public/media/brand/`, `src/app/`.
- 106 AI-generated images in the Wix library (Social Planner / Google Ads) are **not** used as dojo imagery. One post cover that is AI-generated was kept because it is that post's original cover.

## 5. Content decisions to confirm with the dojo

1. **Email** — ✅ decided 2026-10-11: `shiseikan.dojo.varna@gmail.com` everywhere (footer, contact card, privacy, form delivery). `shiseikan_varna@abv.bg` remains only inside the migrated text of older posts.
2. **Instructor bio** — Wix said "над [XX] години". The redesign (2026-10-14) prints no number of years at all; only "VI дан Айкикай" and, where the posts say so, "практикува от 1990" (June 2026 seminar post). Confirm with the dojo (Q8, Q44) before any number is shown again.
3. **Founding year** — 1995 is derived from the "30 години Шисейкан" post (Jan 2025). It is used only in the JSON-LD `foundingDate`; the visible stat band was removed in the redesign. OWNER-CONFIRM (Q43).
4. **EN schedule** — the Wix EN page was outdated and contradicted the BG flyer. The new site uses the current flyer for both languages.
5. **EN copy** — Wix EN was half Bulgarian with template filler. All EN pages now have proper English (translated from the BG originals).
6. **New UX copy** (review): "Вашата първа тренировка" 4-step section, free-class reassurance points, privacy policy text.
7. **Prices** — not published (only a 2024 course price of 130 лв exists). Add when confirmed.

## 6. Go-live checklist

- [ ] Form delivery = email (decided). Install **Resend** from the Vercel Marketplace (`vercel integration add resend/resend-email`), verify the sending domain, set `LEAD_FROM_EMAIL`. Until then the forms show an error with the phone number.
- [ ] After deploy, confirm a malformed URL such as `/%E0%A4%A` returns 4xx (local `next start` answers 500 from the framework before app code runs).
- [ ] Deploy (Vercel recommended), add the domain, then switch DNS from Wix.
- [ ] Run `node scripts/verify-urls.mjs https://www.aikidoshiseikan.com`.
- [ ] Search Console: verification carries over; resubmit `/sitemap.xml`; watch Coverage for 2–4 weeks.
- [ ] Update the Google Business Profile website link and NAP (name, address, phone) to match the footer exactly.
- [ ] Keep the Wix site (unpublished) for ~30 days as a fallback, then cancel the plan.
- [ ] Resend: after installing, verify the sending domain (SPF + DKIM DNS records), set `RESEND_API_KEY`, `LEAD_FROM_EMAIL`, optionally `LEAD_TO_EMAIL` (names in `.env.example`). Send one test lead from `/free-training` and one from `/курс`; check spam folder.
- [ ] Bing Webmaster Tools: the `msvalidate.01` tag is carried over; resubmit `/sitemap.xml` there too.
- [ ] Redirect check: open 5 old Wix URLs from the table in section 3 and confirm a 308 to the new URL.
- [ ] Analytics: decide (see section 8). Nothing is enabled by default and no cookies are set.
- [ ] Security headers are on in production builds (section 8.1). After deploy, open `/`, `/free-training` (send a test lead), `/контакти` (click „Покажи картата“), a post with a video and `/en` with the browser console open: there must be no "Refused to ..." CSP messages.
- [ ] HSTS (`max-age=63072000; includeSubDomains`) is sent by production builds. Before the domain goes live, confirm every subdomain of aikidoshiseikan.com that people use answers on https (Wix mail or other records too): browsers will refuse plain http on all of them for two years. Do not submit the domain to the HSTS preload list without a separate decision.
- [ ] Vercel Firewall (WAF) rate limit on the lead form, owner step in the Vercel dashboard (Project → Firewall → Custom rule): **If** Request Path equals `/api/lead` **and** Method equals `POST`, **then** Rate limit, fixed window 60 s, 5 requests per IP, action Deny (429). The route's own limits (5 per IP per 10 minutes, 30 leads per hour) are per server instance only; the WAF rule is the shared one in front of all instances.
- [ ] If `LEAD_WEBHOOK_URL` is used instead of Resend, it must start with `https://` (the route refuses anything else). Both delivery calls time out after 8 s and the form then shows the phone number.

### 6.1 Admin go-live (Keystatic, live publishing)

The admin (`/keystatic`, owner guide in Bulgarian: `docs/ADMIN.md`) runs in local mode with `npm run dev` today. A production build has **no** admin (both `/keystatic` and `/api/keystatic/*` answer 404) until all six variables below are set; `src/lib/admin.ts` decides.

- [ ] Private GitHub repository (owner account with 2FA), e.g. `shiseikan-site`; push `main` (owner action or an explicit go-ahead).
- [ ] Vercel project imported from that repo (Next.js preset, branch `main`, no domain yet). The Hobby plan is for non-commercial use; consider Pro.
- [ ] Keystatic GitHub App, installed on this one repo only. Callback URLs: `https://<project>.vercel.app/api/keystatic/github/oauth/callback`, `http://127.0.0.1:3000/api/keystatic/github/oauth/callback`, and at the DNS switch `https://www.aikidoshiseikan.com/api/keystatic/github/oauth/callback`. Permissions: Contents read and write, Metadata read, Pull requests read and write. Exact clicks: `docs/ADMIN.md` section 7.
- [ ] Vercel env vars (Production and Preview), then **Redeploy** (the `NEXT_PUBLIC_` values are baked in at build time):
  `NEXT_PUBLIC_KEYSTATIC_STORAGE=github`, `NEXT_PUBLIC_KEYSTATIC_REPO=<user>/shiseikan-site`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`, `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` (at least 32 random bytes, e.g. `openssl rand -hex 32`).
- [ ] Open `/keystatic` on the vercel.app address, sign in, publish a test post, check it on the site after the rebuild, delete it.
- [ ] Security: the `keystatic-gh-access-token` cookie can be read by scripts on the site, so any XSS would leak repo write access. Mitigations in place: production CSP, raw HTML in post bodies is escaped, no third-party scripts. Keep it that way; revoke the app's tokens in GitHub if in doubt.
- [ ] The admin has its own CSP (`adminCsp` in `next.config.ts`): `connect-src 'self' https://api.github.com`, GitHub avatars in `img-src`, `form-action` to github.com. The public pages keep the policy in 8.1 unchanged. Checked with placeholder values: the GitHub sign-in screen renders; the only blocked request is Keystar UI's Google Fonts stylesheet (Inter), which falls back to the system font and is left blocked on purpose. The signed-in editor could not be checked without the App: if it reports "Refused to ..." in the console, add that origin to `adminCsp` only.

## 7. Re-running the migration tooling

- `node scripts/import-wix-posts.mjs` — rebuild `src/content/posts/*.md` from the audit.
- `scripts/wix-audit/*.py` — re-crawl the Wix site (needs Python + Playwright; see the crawler notes in `docs/wix-audit/`).

## 8. Proposals, not enabled (decide with the owner)

### 8.1 Content Security Policy (enabled in production builds, 2026-11-07)
Headers (`next.config.ts`): `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN`, `Permissions-Policy` everywhere; in production builds also `Strict-Transport-Security` and this enforcing policy (no nonces, so every page stays statically prerendered); `X-Powered-By` is off:

```
default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:; font-src 'self'; connect-src 'self';
frame-src https://www.openstreetmap.org; object-src 'none'; base-uri 'self';
form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests
```
Checked in Chrome on every page type (home, schedule, course, free-training with a form submit, sensei, contacts with the map, news, a post with video, a post with a gallery, /en, 404): no violations. The fonts are self-hosted by `next/font`, the post video is a file under `/media`, and the OpenStreetMap tiles load inside the iframe under that site's own policy. Anything new from another origin (analytics, a YouTube embed, an external image) needs its origin added to the matching directive, e.g. `https://vitals.vercel-insights.com` in `connect-src` for Vercel Speed Insights.

### 8.2 Analytics (not enabled)
Recommendation: cookieless, aggregate-only (Vercel Web Analytics or Plausible), so no consent banner is needed. Conversion events to track: click on "Запиши се безплатно" (by placement: hero, header, mobile bar, footer), click on the phone number, `?slot=` booking started, form success. Do not enable before the owner approves and the privacy policy (`/privacy-policy`) names the tool.

### 8.3 Google Business Profile (owner task, see `dojo/seo.md` section GBP)
