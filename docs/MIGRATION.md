# aikidoshiseikan.com — Wix → Next.js migration

Status: design v25 „Плоскости в движение“ built and verified locally (2026-11-08): 97/97 Wix URLs and the 4 new pages answer 200. Not yet deployed; DNS still points at Wix.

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
| `/курс` | `/en/курс` | Beginners course (no form; its call to action leads to the form on `/free-training`) |
| `/free-training` | `/en/free-training` | Free first class — the one enquiry form (`?slot=` preselects a class) |
| `/новини` | `/en/новини` | News list |
| `/новини/categories/seminari` | — (Wix 404) | Seminars category |
| `/post/<slug>` ×9 | — (Wix 404 → 301 to BG) | Blog posts |
| `/webinar-registration` | `/en/webinar-registration` | Seminars landing |
| `/спонсори` | `/en/спонсори` | Partners (9 logos, same links) |
| `/членове` | `/en/членове` | Members (Wix app shell → contact page) |
| `/event-list`, `/events-page` | `/en/…` | Events (Wix app had none; `events-page` is noindex) |
| `/privacy-policy` | `/en/privacy-policy` | **New** — Wix linked it but served 404; needed for GDPR |
| `/сенсей` | `/en/сенсей` | **New** — Sensei and dojo (teacher, lineage, glossary) |
| `/контакти` | `/en/контакти` | **New** — Contacts: address, phone, email, the hall and its week, the map on request |

Canonicals use the exact Wix form (`https://www.aikidoshiseikan.com/<percent-encoded path>`, no trailing slash). Every page has `hreflang` bg-BG / en-US / x-default where both exist. The new pages are not Wix URLs, so `verify-urls` checks them in a separate count.

## 3. Redirects (permanent, `src/content/redirects.ts`)

- Wix slug renames: `/blog`, `/members`, `/programs-1`, `/contact-3`, `/lead-collection` (+ `/en` mirrors).
- Wix 404s that were linked: `/about` → `/`, `/contact` → `/курс` (set when the course page held the contact details and form; today the form is on `/free-training` and the details on `/контакти`, and the redirect target is left as it is).
- `/en/post/*` → `/post/*`, `/en/новини/categories/*` → BG category.
- App shells / duplicates: `/home`, `/events`, `/event-details/*`, `/profile/*`, `/thank-you-page`, `/search-results`, `/bg/*`.

Check any time: `node scripts/verify-urls.mjs <baseUrl>` — currently **97/97 OK** for the Wix URLs plus **4/4 new pages OK** (`/сенсей`, `/контакти` and their `/en` twins) on the local build. Run it again against the production URL right after the DNS switch.

## 4. Media

- Curated real photography → `public/media/photos/` (47 files, 12 MB, descriptive names, Wix file ids kept in `src/content/photos.ts`).
- Images referenced by posts → `public/media/wix/<wixFileId>.<ext>` (26 files, downscaled).
- The course post's cover video re-encoded 24 MB → 3.5 MB (`public/media/video/`).
- Design v25 photographs (webp, page heads darkened black and white) and the logo as served → `public/media/v25/`.
- Partner logos → `public/media/partners/partners/<name>/logo.png` (the admin's layout, "Спонсори"). Original logo artwork, wave mark, default share image `og.jpg`, favicons → `public/media/brand/`, `src/app/`.
- Share images per page, BG and EN → `public/media/og/` (built by `python scripts/make-og.py`, mapped in `src/content/og.ts`).
- 106 AI-generated images in the Wix library (Social Planner / Google Ads) are **not** used as dojo imagery. One post cover that is AI-generated was kept because it is that post's original cover.

## 5. Content decisions to confirm with the dojo

1. **Email** — ✅ decided 2026-10-11: `shiseikan.dojo.varna@gmail.com` everywhere (footer, contact card, privacy, form delivery). `shiseikan_varna@abv.bg` remains only inside the migrated text of older posts.
2. **Instructor bio** — Wix said "над [XX] години". The redesign (2026-10-14) prints no number of years at all; only "VI дан Айкикай" and, where the posts say so, "практикува от 1990" (June 2026 seminar post). Confirm with the dojo (Q8, Q44) before any number is shown again.
3. **Founding year** — 1995 would follow from the "30 години Шисейкан" post (Jan 2025), but it is not confirmed, so the site shows no founding year and the JSON-LD carries no `foundingDate`. OWNER-CONFIRM (Q43).
4. **EN schedule** — the Wix EN page was outdated and contradicted the BG flyer. The new site uses the current flyer for both languages.
5. **EN copy** — Wix EN was half Bulgarian with template filler. All EN pages now have proper English (translated from the BG originals).
6. **New UX copy** (review): "Вашата първа тренировка" 4-step section, free-class reassurance points, privacy policy text.
7. **Prices** — not published (only a 2024 course price of 130 лв exists). Add when confirmed.

## 6. Go-live checklist

In this order. Each step names who does it; nothing here is done yet. The owner's guide to the admin in Bulgarian is `docs/ADMIN.md` (section 8 has the exact clicks for the GitHub App).

1. [ ] **Repository and push (owner).** A private GitHub repository on the owner's account with 2FA, e.g. `shiseikan-site`; push `main`. The repo has no remote today; nobody pushes without the owner.
2. [ ] **Vercel project.** Import that repo (Next.js preset, branch `main`, no domain yet). The Hobby plan is for non-commercial use; consider Pro (it also decides step 6). Turn on email alerts for failed deployments (Vercel → Settings → Notifications → Deployment Failed), so a broken admin publish is noticed.
3. [ ] **Environment variables** (Production and Preview; names only in `.env.example`, values never in the repo):
   - lead delivery: install **Resend** from the Vercel Marketplace (`vercel integration add resend/resend-email`), verify the sending domain (SPF + DKIM DNS records, added in step 9 if DNS moves), then `RESEND_API_KEY`, `LEAD_FROM_EMAIL` (an address on the verified domain) and optionally `LEAD_TO_EMAIL` (defaults to `shiseikan.dojo.varna@gmail.com`). Until then the form shows an error with the phone number. If `LEAD_WEBHOOK_URL` is used instead of Resend, it must start with `https://` (the route refuses anything else); both delivery calls time out after 8 s and the form then shows the phone number.
   - the admin (Keystatic, live publishing): `NEXT_PUBLIC_KEYSTATIC_STORAGE=github`, `NEXT_PUBLIC_KEYSTATIC_REPO=<user>/shiseikan-site`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`, `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` (at least 32 random bytes, e.g. `openssl rand -hex 32`). They come from the Keystatic GitHub App, installed on this one repo only, with Contents read and write, Metadata read, Pull requests read and write, and the callback URLs `https://<project>.vercel.app/api/keystatic/github/oauth/callback` and `http://127.0.0.1:3000/api/keystatic/github/oauth/callback` (the www one follows in step 11). A production build has **no** admin (both `/keystatic` and `/api/keystatic/*` answer 404) until all six are set; `src/lib/admin.ts` decides.
4. [ ] **Redeploy**, because the `NEXT_PUBLIC_` values are baked in at build time.
5. [ ] **Test on the vercel.app address**, with the browser console open:
   - a lead: send one test enquiry from `/free-training` (the only form; `/курс` has none) and one with a class chosen from the timetable (`?slot=`); both arrive, check the spam folder;
   - the admin: open `/keystatic`, sign in, publish a test post, check it on the site after the rebuild, then delete it;
   - the console: open `/`, `/free-training` (during the test lead), `/контакти` (click „Покажи картата“), a post with a video and `/en`; there must be no "Refused to ..." CSP messages (policy in 8.1). The admin has its own CSP (`adminCsp` in `next.config.ts`: `connect-src 'self' https://api.github.com`, GitHub avatars in `img-src`, `form-action` to github.com; Keystar UI's Google Fonts stylesheet is blocked on purpose and falls back to the system font). If the signed-in editor reports "Refused to ...", add that origin to `adminCsp` only.
6. [ ] **Vercel Firewall (WAF) rule on the lead form** (owner, Vercel dashboard → Project → Firewall → Custom rule). First check that custom rules with rate limiting exist on the chosen plan. **If** Request Path equals `/api/lead` **and** Method equals `POST`, **then** Rate limit, fixed window 60 s, 5 requests per IP, action Deny (429). The route's own limits (5 per IP per 10 minutes, 30 leads per hour) are per server instance only; the WAF rule is the shared one in front of all instances.
7. [ ] **HSTS subdomain check.** Production builds send `Strict-Transport-Security: max-age=63072000; includeSubDomains`. Before the domain goes live, confirm every subdomain of aikidoshiseikan.com that people use answers on https (mail or other records too): browsers will refuse plain http on all of them for two years. Do not submit the domain to the HSTS preload list without a separate decision.
8. [ ] **Add the domains in Vercel**: `www.aikidoshiseikan.com` as the primary (the canonical form) and the apex `aikidoshiseikan.com` redirecting to www.
9. [ ] **DNS switch.** First find out where the domain is registered and who runs its DNS today (Wix, or a registrar with Wix records); the switch happens there. A day ahead, lower the TTL of the records that will change. Copy every existing TXT and MX record (mail, Google and Bing verification, Resend SPF/DKIM) to the new DNS before switching, then point the apex and www at Vercel as its dashboard says, and disconnect the domain from the Wix site (keep the Wix plan, step 14).
10. [ ] **Verify production**: `node scripts/verify-urls.mjs https://www.aikidoshiseikan.com` must say 97/97 OK and 4/4 new pages OK. Open 5 old Wix URLs from section 3 and confirm a 308 to the new URL. Confirm a malformed URL such as `/%E0%A4%A` returns 4xx (local `next start` answers 500 from the framework before app code runs).
11. [ ] **Keystatic App callback for www**: add `https://www.aikidoshiseikan.com/api/keystatic/github/oauth/callback` to the GitHub App, then sign in at `https://www.aikidoshiseikan.com/keystatic` once.
12. [ ] **Search Console and Bing Webmaster Tools**: verification carries over (the Google tag and Bing's `msvalidate.01` are in both root layouts); resubmit `/sitemap.xml` in both; watch Coverage for 2–4 weeks.
13. [ ] **Google Business Profile**: update the website link and NAP (name, address, phone) to match the footer exactly (see 8.3).
14. [ ] **Keep the Wix site** (unpublished) for about 30 days as a fallback, then cancel the plan.

Standing decisions and cautions:
- Analytics: decide (see section 8). Nothing is enabled by default and no cookies are set.
- Security headers are on in production builds (section 8.1).
- Admin security: the `keystatic-gh-access-token` cookie can be read by scripts on the site, so any XSS would leak repo write access. Mitigations in place: production CSP, raw HTML in post bodies is escaped, no third-party scripts. Keep it that way; revoke the app's tokens in GitHub if in doubt.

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
