# Generate docs/wix-audit/url-inventory.md and crawl-errors.md from pages.json / probes.json / frames.json
import sys, re, collections
sys.path.insert(0, str(__import__('pathlib').Path(__file__).parent))
from common import *

pages = load_json(AUDIT / 'pages.json')
probes = load_json(AUDIT / 'probes.json', [])
log = load_json(AUDIT / 'crawl-log.json')
frames = load_json(AUDIT / 'frames.json', {})
media = load_json(AUDIT / 'media.json', [])


def short(s, n=70):
    s = (s or '').replace('|', '\\|').replace('\n', ' ')
    return s if len(s) <= n else s[:n - 1] + '…'


def dec(u):
    return up.unquote(u).replace('https://www.aikidoshiseikan.com', '') or '/'


ok = [p for p in pages if p.get('status') == 200]
bad = [p for p in pages if p.get('status') != 200]
redir = [p for p in pages if p.get('redirected')]
SOFT = re.compile(r'/event-details|/events$|/en/events$|/profile/')


def kind(p):
    path = up.urlsplit(p['url']).path
    if p.get('redirected'):
        return 'redirect'
    if SOFT.search(path):
        return 'wix-app'
    if '/post/' in path:
        return 'blog-post'
    if '/categories/' in path:
        return 'blog-category'
    return 'page'


L = []
w = L.append
w('# Wix site URL inventory — www.aikidoshiseikan.com')
w('')
w(f'Crawled {len(pages)} internal HTML URLs (BFS from sitemaps + discovered links + probes). '
  f'HTTP 200: {len(ok)}; 404: {len([p for p in bad if p.get("status") == 404])}; other: {len([p for p in bad if p.get("status") not in (200, 404)])}.')
w(f'BG (default language): {len([p for p in ok if p["lang"] == "bg"])} URLs with 200; EN (/en): {len([p for p in ok if p["lang"] == "en"])} URLs with 200.')
w('')
w('Source data: `pages.json` (everything per page), `crawl-log.json` (raw crawl records), `raw/pages/*.html` (HTTP response HTML), `raw/pages-rendered/*.html` (JS-rendered DOM), `content/*.md` (clean body Markdown), `media.json`, `probes.json`.')
w('')
w('Note: all body content of blog posts, blog index, members and events is only present in the JS-rendered DOM (Wix SSR fails for those widgets); the Markdown in `content/` is built from the rendered DOM.')
w('')
w('## 1. Live pages (HTTP 200, excluding pure redirects)')
w('')
w('| # | Lang | Path (decoded) | Status | Title | Meta desc (chars) | H1 | Words | Type | Proposed new path |')
w('|---|---|---|---|---|---|---|---|---|---|')
i = 0
for p in ok:
    if p.get('redirected'):
        continue
    i += 1
    w(f'| {i} | {p["lang"]} | `{dec(p["url"])}` | {p["status"]} | {short(p.get("title"), 60)} | {p.get("metaDescriptionLength", 0)} | {short("; ".join(p.get("h1", [])), 45)} | {p.get("wordCount", 0)} | {kind(p)} | |')
w('')
w('## 2. Redirects')
w('')
w('| From (decoded) | To (decoded) | Hops |')
w('|---|---|---|')
for p in redir:
    w(f'| `{dec(p["url"])}` | `{dec(p["finalUrl"])}` | {len(p.get("redirectChain") or [])} |')
for pr in probes:
    if pr.get('final') and pr['final'] != pr['url'] and pr.get('status') == 200:
        w(f'| `{pr["decoded"]}` | `{pr["finalDecoded"]}` | probe |')
w('')
w('Wix handles `/blog` -> `/новини`, `/members` -> `/членове`, `/bg` -> `/`, `?lang=en` -> `/en`, `http://` and non-`www` -> `https://www.`, trailing slash -> no slash (all 301/302 by the platform). Recreate these in the new site.')
w('')
w('## 3. 404 / not found (probed or discovered)')
w('')
for p in bad:
    w(f'- `{dec(p["url"])}` -> {p.get("status")}' + ('  (EN version of a BG blog URL: EN blog has no posts)' if '/en/post/' in p['url'] or '/en/%D0%BD%D0%BE%D0%B2%D0%B8%D0%BD%D0%B8/categories' in p['url'] else ''))
for pr in probes:
    if pr.get('status') in (404, 400):
        w(f'- `{pr["decoded"]}` -> {pr["status"]} (probe)')
w('')
w('## 4. Wix app / template URLs that return 200 for any slug (soft-404 risk)')
w('')
for p in ok:
    if kind(p) == 'wix-app':
        w(f'- `{dec(p["url"])}`  words={p.get("wordCount")}  title="{short(p.get("title"), 50)}"')
w('')
w('`/event-details/<anything>` and `/events` are Wix Events templates; there are currently no events ("Няма събития в момента"). Do not migrate; return 404/redirect to the events or training page.')
w('')

# ---------------------------------------------------------------- SEO issues
w('## 5. SEO / content issues')
w('')
real = [p for p in ok if not p.get('redirected') and kind(p) != 'wix-app']
w('### Titles')
t = collections.defaultdict(list)
for p in real:
    t[p.get('title')].append(p)
dups = {k: v for k, v in t.items() if len(v) > 1}
for k, v in dups.items():
    w(f'- Duplicate title "{short(k, 80)}": ' + ', '.join(f'`{dec(x["url"])}`' for x in v))
for p in real:
    if not p.get('title'):
        w(f'- Missing title: `{dec(p["url"])}`')
en_bg_title = [p for p in real if p['lang'] == 'en' and re.search('[А-Яа-я]', p.get('title') or '')]
w(f'- {len(en_bg_title)} EN pages have Cyrillic (untranslated) titles: ' + ', '.join(f'`{dec(x["url"])}`' for x in en_bg_title))
w(f'- Most titles are the pattern "<Page> | Aikidoshiseikan" (Wix default); only home/news/webinar have custom titles.')
w('')
w('### Meta descriptions')
nodesc = [p for p in real if not p.get('metaDescriptionLength')]
w(f'- Missing meta description on {len(nodesc)} of {len(real)} pages: ' + ', '.join(f'`{dec(x["url"])}`' for x in nodesc))
for p in real:
    n = p.get('metaDescriptionLength', 0)
    if n and (n > 160 or n < 70):
        w(f'- Length {n} chars (outside 70-160): `{dec(p["url"])}`: "{short(p["metaDescription"], 120)}"')
dd = collections.defaultdict(list)
for p in real:
    if p.get('metaDescription'):
        dd[p['metaDescription']].append(p)
for k, v in dd.items():
    if len(v) > 1:
        w(f'- Same description reused (BG and EN): ' + ', '.join(f'`{dec(x["url"])}`' for x in v))
w('- Blog posts have no meta description tag (og:description/JSON-LD description carry an auto excerpt); the RSS feed also has an excerpt per post (`rssItem` in pages.json).')
w('')
w('### Headings')
for p in real:
    h1 = p.get('h1', [])
    if len(h1) != 1:
        w(f'- {len(h1)} H1 on `{dec(p["url"])}`' + (f' ({"; ".join(h1)})' if h1 else ''))
w('')
w('### Images / alt text')
tot_missing = 0
for p in ok:
    if p.get('redirected'):
        continue
    seen_f = set()
    miss = []
    for im in p.get('images', []):
        if im['region'] == 'main' and not (im.get('alt') or '').strip() and (im.get('fileName') or im.get('src')) not in seen_f:
            seen_f.add(im.get('fileName') or im.get('src'))
            miss.append(im)
    if miss:
        tot_missing += len(miss)
        w(f'- `{dec(p["url"])}`: {len(miss)} content image(s) without alt: ' + ', '.join(f'`{im.get("fileName") or short(im.get("src"), 40)}`' for im in miss[:8]))
w(f'- Total content images missing alt on live pages (counting per page): {tot_missing}')
w('- Many existing alts are camera file names (e.g. `DSC_4035.jpg`, `MM-4217.jpg`, `_DSC4687_edited_edited.jpg`) — rewrite as descriptive Bulgarian alts.')
w('')
w('### Thin pages (< 100 words of main content)')
for p in real:
    if p.get('wordCount', 0) < 100:
        w(f'- `{dec(p["url"])}` — {p.get("wordCount")} words')
w('')
w('### Placeholder / template text left in live content')
PH = [(r'\[XX\]', 'placeholder "[XX]" years of experience (home BG+EN, instructor bio)'),
      (r'mysite\.com', 'Wix default email info@mysite.com on EN pages'),
      (r'There may be no better way to communicate', 'Wix template filler paragraph ("Who are we") on EN home'),
      (r'Lorem', 'lorem ipsum')]
for rx, label in PH:
    hits = [p for p in ok if re.search(rx, p.get('bodyText', ''))]
    if hits:
        w(f'- {label}: ' + ', '.join(f'`{dec(x["url"])}`' for x in hits if not x.get('redirected')))
w('')
w('### Language / i18n issues')
for p in real:
    if p['lang'] == 'en':
        cyr = [l for l in p.get('mainText', '').split('\n') if re.search('[А-Яа-я]{3,}', l)]
        if cyr:
            w(f'- EN page still has Bulgarian text: `{dec(p["url"])}` ({len(cyr)} lines)')
w('- EN URLs reuse Cyrillic slugs (`/en/членове`, `/en/програма`, `/en/курс`, `/en/новини`, `/en/спонсори`) and EN nav labels are wrong/misleading ("Contact" -> /курс, "Landing Page" -> /free-training and /webinar-registration, "New Page" -> /спонсори).')
w('- EN blog is empty ("No posts published in this language yet"); `/en/post/*` return 404. EN site is not in `sitemap.xml` index, only via `en_en-sitemap.xml` (listed in robots.txt).')
w('- hreflang: pages declare x-default + `bg-bg` + `en-us` alternates (check per-page `hreflang` in pages.json).')
w('')
w('### Technical')
canon = [p for p in real if p.get('canonical') and up.unquote(p['canonical']).rstrip('/') != up.unquote(p['url']).rstrip('/')]
for p in canon:
    w(f'- Canonical differs from URL: `{dec(p["url"])}` -> `{dec(p["canonical"])}`')
nolid = [p for p in real if not p.get('og', {}).get('og:image')]
w(f'- Pages without og:image: {len(nolid)}' + (': ' + ', '.join(f'`{dec(x["url"])}`' for x in nolid) if nolid else ''))
noj = [p for p in real if not p.get('jsonLd')]
w(f'- Pages without JSON-LD: {len(noj)} of {len(real)}; pages with JSON-LD: ' + ', '.join(f'`{dec(x["url"])}`' for x in real if x.get('jsonLd')))
dup_alias = [p for p in ok if dec(p['url']) == '/home']
for p in dup_alias:
    w('- `/home` serves the same page as `/` (200, duplicate content; canonical check above). Do not carry over.')
w('- `/blog` duplicates `/новини` via redirect; `/event-list` and `/events-page` and `/членове` are near-empty template pages (app widgets).')
w('- robots.txt: `Allow: /`, blocks `*?lightbox=`, PetalBot; sitemap index lists blog-posts, blog-categories, pages sitemaps plus `en_en-sitemap.xml`.')
w('- Social links carry tracking params (`fbclid=...`) — strip when migrating.')
w('- Blog post pages show the date without year for current-year posts ("14.07"); real dates are in the RSS feed (`raw/blog-feed.xml`).')
w('')
w('## 6. Key facts found (for the rebuild)')
w('')
w('- **Dojo**: Шисейкан Айкидо Доджо (Shiseikan Aikido Dojo), Varna, Bulgaria; part of Aikido World Alliance (AWA), Aikikai. Site name in meta: "Aikidoshiseikan". Wix site id `521b57c2-b6fe-4993-a2f4-15016a9295f4`.')
w('- **Address**: гр. Варна, ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4 (Google Maps destination: Северна промишлена зона Младост, ул. „Петко Стайнов“ 3, 9009 Варна, България; marker lat 43.228467, lng 27.897263). Typo on /курс: "р. Варна" instead of "гр. Варна".')
w('- **Phone**: +359 888 005561 — Тодор Гетов, VI Дан, главен инструктор.')
w('- **Emails (inconsistent)**: shiseikan.dojo.varna@gmail.com (site footer on all BG pages), shiseikan_varna@abv.bg (/курс page, seminar post, course post), info@mysite.com (EN footer — Wix placeholder, must not be migrated).')
w('- **Social**: Instagram https://www.instagram.com/aikidoshiseikan/ (link carries fbclid tracking param), Facebook group https://www.facebook.com/groups/46210916707/ (member-specific URL `/user/100025250054379/?locale=bg_BG`); sponsor Facebook page https://www.facebook.com/prpetrovstroy/. No YouTube/TikTok.')
w('- **Instructor**: Сенсей Тодор Гетов, VI Дан (bio says "над [XX] години" - placeholder; the seminar post says he started aikido in 1990 and holds 6th Dan Aikikai). Member profile pages exist: `/profile/getov_t/profile`, `/profile/getov_t/events`; blog author JSON-LD uses `/profile/sabevsimeon08/profile`.')
w('- **Weekly schedule (BG, current)**: Вторник - Възрастни 7:00-8:00, Малки деца 19:00-20:00, Възрастни 20:00-21:00; Сряда - Възрастни 20:00-21:00; Четвъртък - same as Вторник; Събота - Възрастни 10:00-11:00; Неделя - Малки деца и Възрастни 10:00-11:00.')
w('- **Schedule (EN page, outdated/inconsistent)**: Tuesday (twice, second should be Wednesday) and Thursday: Young children 6-7 PM, Big kids 7-8 PM, Adults 8-9 PM; Saturday Adults 10-11; Sunday Big kids + Adults 10-11. Needs reconciling with BG.')
w('- **Prices / courses**: beginner course (post 10.09.2024): 20 sessions - 130 лв, Tue+Thu 20:00 and Sat 10:00, age 16+; children group 6-12 years (post 06.03.2025); new beginners group Tue and Thu 7:00 (post 24.10.2024); summer camp 5-7 June 2026 participation fee 100 EUR. First training is free (/free-training form: Име, Фамилия, Телефонен номер, Възраст).')
w('- **Events**: Wix Events has no events ("Няма събития в момента."). Seminars are published as blog posts (category "Семинари"): annual summer camp 5-7 June 2026 with Shihan Andrew Sato (7th Dan) and Leonardo Sakanashi (6th Dan); Greece seminar 7-10.11.2024; 30 years of the dojo (25.01.2025).')
w('- **Partners (/спонсори, 9 logo links)**: Top Rent-a-Car (toprentacar.bg), Бул Имот (bulimot.imot.bg), Силекс Арт (silexart.com), Plasico (plasico.bg), Enterpryze Consulting (enterpryzeconsulting.com), ПИАР Петров Строй (facebook.com/prpetrovstroy), Brevco (brevcoservices.com), fly-ticket.com, Click and Rent (clickandrent.bg).')
w('- **Forms**: /курс (Име, Фамилно име, Имейл, Телефон, button "Запиши се"); /free-training (Име, Фамилия, Телефонен номер, Възраст; button "ЗАПИШИ МЕ"); home has a second form with an email field (placeholder "Имейл:"). Wix form submissions are not recoverable here.')
w('- **Map**: /курс contains an unconfigured Google Map embed (default San Francisco 37.77493,-122.419415) in addition to the correct footer map.')
w('- **Verification meta**: google-site-verification `treA0s7VA9gxf_Zp9AiUMXEBwqDRPppECOTRIQd8k7U`, msvalidate.01 `869261A21918F79FF54E4185D3207352` (keep in new site to retain Search Console/Bing ownership). JSON-LD: home has only WebSite; posts have BlogPosting.')
w('- **Blog posts (9)** with real publish dates from RSS: 14.07.2026 annual summer camp (cat. Семинари); 23.06.2026 ролята на партньорствата; 12.10.2025 нов курс; 05.09.2025 искате да се научите да се защитавате; 06.03.2025 запишете детето си; 25.01.2025 30 години; 17.11.2024 Гърция; 24.10.2024 нова група; 10.09.2024 курс за начинаещи.')
w('')
w('## 7. Encoded URL appendix')
w('')
w('| Decoded | Percent-encoded |')
w('|---|---|')
for p in ok:
    if not p.get('redirected'):
        w(f'| `{dec(p["url"])}` | `{p["url"].replace("https://www.aikidoshiseikan.com", "") or "/"}` |')
(AUDIT / 'url-inventory.md').write_text('\n'.join(L) + '\n', encoding='utf-8')

# --------------------------------------------------------------- crawl errors
E = ['# Crawl errors and gaps', '']
errs = log.get('errors', [])
E.append('## Fetch / render errors')
E += [f'- {e}' for e in errs] or ['- none']
E.append('')
E.append('## Pages whose content is only partly capturable')
for p in ok:
    if p.get('redirected'):
        continue
    if p.get('wordCount', 0) == 0:
        E.append(f'- `{dec(p["url"])}`: no text content (app widget: members/events). Captured iframe/layout data in frames.json where available.')
E.append('- Wix Members app (`/членове`) renders only "Log in to connect with members" for anonymous visitors; member content is behind login and cannot be captured.')
E.append('- Wix Events app has no events; event detail pages are templates only.')
E.append('- Blog post comments/likes/view counters are dynamic and not migrated (UI counters stripped from content).')
E.append('- Wix shape SVGs (static.wixstatic.com/shapes/...) are not in the media archive.')
miss = [m for m in media if not m.get('localPath') and 'document-or-video' not in m.get('kinds', []) and not m.get('note')]
E.append('')
E.append('## Referenced Wix media not found in media-archive/wix-library (not downloaded, per instruction)')
E += [f'- {m["originalUrl"]} (used on {len(m["usedOn"])} page(s); kinds: {", ".join(m["kinds"])})' for m in miss] or ['- none']
(AUDIT / 'crawl-errors.md').write_text('\n'.join(E) + '\n', encoding='utf-8')
print('written')
