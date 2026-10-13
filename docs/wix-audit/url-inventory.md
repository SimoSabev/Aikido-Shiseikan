# Wix site URL inventory — www.aikidoshiseikan.com

Crawled 91 internal HTML URLs (BFS from sitemaps + discovered links + probes). HTTP 200: 49; 404: 42; other: 0.
BG (default language): 31 URLs with 200; EN (/en): 18 URLs with 200.

Source data: `pages.json` (everything per page), `crawl-log.json` (raw crawl records), `raw/pages/*.html` (HTTP response HTML), `raw/pages-rendered/*.html` (JS-rendered DOM), `content/*.md` (clean body Markdown), `media.json`, `probes.json`.

Note: all body content of blog posts, blog index, members and events is only present in the JS-rendered DOM (Wix SSR fails for those widgets); the Markdown in `content/` is built from the rendered DOM.

## 1. Live pages (HTTP 200, excluding pure redirects)

| # | Lang | Path (decoded) | Status | Title | Meta desc (chars) | H1 | Words | Type | Proposed new path |
|---|---|---|---|---|---|---|---|---|---|
| 1 | bg | `/` | 200 | Шисейкан Айкидо Доджо \| Varna | 91 |  | 271 | page | |
| 2 | bg | `/курс` | 200 | Начинаещи курс \| Aikidoshiseikan | 0 | Формуляр за записване | 71 | page | |
| 3 | bg | `/новини` | 200 | Айкидо Варна Новини и Курсове \| Aikidoshiseikan | 132 |  | 413 | page | |
| 4 | bg | `/новини/categories/seminari` | 200 | Семинари | 0 |  | 54 | blog-category | |
| 5 | bg | `/програма` | 200 | Програма \| Aikidoshiseikan | 0 |  | 66 | page | |
| 6 | bg | `/спонсори` | 200 | Партньори \| Aikidoshiseikan | 0 |  | 2 | page | |
| 7 | bg | `/членове` | 200 | Членове \| Aikidoshiseikan | 0 |  | 0 | page | |
| 8 | bg | `/event-details` | 200 | Неправилна връзка за поръчка \| Aikidoshiseikan | 0 | Тази връзка вече не е валидна. | 9 | wix-app | |
| 9 | bg | `/event-details//not-found` | 200 | Неправилна връзка за поръчка \| Aikidoshiseikan | 0 | Тази връзка вече не е валидна. | 9 | wix-app | |
| 10 | bg | `/event-details/not-found` | 200 | Неправилна връзка за поръчка \| Aikidoshiseikan | 0 | Тази връзка вече не е валидна. | 9 | wix-app | |
| 11 | bg | `/event-details/not-found/not-found` | 200 | Неправилна връзка за поръчка \| Aikidoshiseikan | 0 | Тази връзка вече не е валидна. | 9 | wix-app | |
| 12 | bg | `/event-details/test` | 200 | Event Details & Registration \| Aikidoshiseikan | 0 |  | 0 | wix-app | |
| 13 | bg | `/event-list` | 200 | Events \| Aikidoshiseikan | 0 |  | 4 | page | |
| 14 | bg | `/events` | 200 | 404 \| Aikidoshiseikan | 0 |  | 23 | wix-app | |
| 15 | bg | `/events-page` | 200 | Events Page \| Aikidoshiseikan | 0 |  | 0 | page | |
| 16 | bg | `/free-training` | 200 | Безплатна тренировка \| Aikidoshiseikan | 0 | Запишете се за БЕЗПЛАТНА ТРЕНИРОВКА | 17 | page | |
| 17 | bg | `/home` | 200 | Шисейкан Айкидо Доджо \| Varna | 91 |  | 271 | page | |
| 18 | bg | `/post/годишен-летен-семинар-по-айкидо-варна-българия` | 200 | Годишен Летен семинар по Айкидо – Варна, България (5–7 юни … | 0 | Годишен Летен семинар по Айкидо – Варна, Бъл… | 659 | blog-post | |
| 19 | bg | `/post/запишете-детето-си-в-група-за-начинаещи-по-айкидо` | 200 | Запишете детето си в група за начинаещи по Айкидо! | 0 | Запишете детето си в група за начинаещи по А… | 114 | blog-post | |
| 20 | bg | `/post/искате-да-се-научите-да-се-защитавате-имате-нужда-от-хоби-което-да-ви-поддържа-в-здрава-форма-или` | 200 | Искате да се научите да се защитавате, имате нужда от хоби,… | 0 | Искате да се научите да се защитавате, имате… | 241 | blog-post | |
| 21 | bg | `/post/курс-за-начинаещи` | 200 | Курс за начинаещи | 0 | Курс за начинаещи | 189 | blog-post | |
| 22 | bg | `/post/нова-група-за-начинаещи` | 200 | Нова група за начинаещи | 0 | Нова група за начинаещи | 44 | blog-post | |
| 23 | bg | `/post/нов-курс-за-начинаещи-малки-и-големи` | 200 | Нов Курс за начинаещи - малки и големи | 0 | Нов Курс за начинаещи - малки и големи | 69 | blog-post | |
| 24 | bg | `/post/ролята-на-партньорствата-в-айкидо` | 200 | Ролята на партньорствата в айкидо | 0 | Ролята на партньорствата в айкидо | 573 | blog-post | |
| 25 | bg | `/post/семинар-в-гърция-7-10-11-2024-г` | 200 | Семинар в Гърция (7-10.11.2024 г.) | 0 | Семинар в Гърция (7-10.11.2024 г.) | 75 | blog-post | |
| 26 | bg | `/post/30-години-шисейкан-айкидо-доджо` | 200 | 30 години Шисейкан Айкидо Доджо | 0 | 30 години Шисейкан Айкидо Доджо | 45 | blog-post | |
| 27 | bg | `/profile/getov_t/events` | 200 | Todor Getov \| Events | 0 |  | 17 | wix-app | |
| 28 | bg | `/profile/getov_t/profile` | 200 | Todor Getov \| Profile | 0 |  | 131 | wix-app | |
| 29 | bg | `/webinar-registration` | 200 | Летен Айкидо Семинар във Варна \| Бойни изкуства за самозащ… | 145 | Семинари на Шисейкан Варна | 64 | page | |
| 30 | en | `/en` | 200 | Шисейкан Айкидо Доджо \| Varna | 91 | SHISEIKAN AIKIDO DOJO | 250 | page | |
| 31 | en | `/en/курс` | 200 | Начинаещи курс \| Aikidoshiseikan | 0 | Registration form | 78 | page | |
| 32 | en | `/en/новини` | 200 | Новини \| Aikidoshiseikan | 0 |  | 18 | page | |
| 33 | en | `/en/програма` | 200 | Програма \| Aikidoshiseikan | 0 |  | 104 | page | |
| 34 | en | `/en/спонсори` | 200 | Партньори \| Aikidoshiseikan | 0 |  | 2 | page | |
| 35 | en | `/en/членове` | 200 | Членове \| Aikidoshiseikan | 0 |  | 0 | page | |
| 36 | en | `/en/event-details` | 200 | Incorrect Order Link \| Aikidoshiseikan | 0 | This link is no longer valid. | 9 | wix-app | |
| 37 | en | `/en/event-details//not-found` | 200 | Incorrect Order Link \| Aikidoshiseikan | 0 | This link is no longer valid. | 9 | wix-app | |
| 38 | en | `/en/event-details/not-found` | 200 | Incorrect Order Link \| Aikidoshiseikan | 0 | This link is no longer valid. | 9 | wix-app | |
| 39 | en | `/en/event-details/not-found/not-found` | 200 | Incorrect Order Link \| Aikidoshiseikan | 0 | This link is no longer valid. | 9 | wix-app | |
| 40 | en | `/en/event-details/test` | 200 | Event Details & Registration \| Aikidoshiseikan | 0 |  | 0 | wix-app | |
| 41 | en | `/en/event-list` | 200 | Events \| Aikidoshiseikan | 0 |  | 5 | page | |
| 42 | en | `/en/events` | 200 | 404 \| Aikidoshiseikan | 0 |  | 23 | wix-app | |
| 43 | en | `/en/events-page` | 200 | Events Page \| Aikidoshiseikan | 0 |  | 0 | page | |
| 44 | en | `/en/free-training` | 200 | Безплатна тренировка \| Aikidoshiseikan | 0 | Запишете се за БЕЗПЛАТНА ТРЕНИРОВКА | 17 | page | |
| 45 | en | `/en/webinar-registration` | 200 | Летен Айкидо Семинар във Варна \| Бойни изкуства за самозащ… | 145 | Aikido Summer Camp June | 36 | page | |

## 2. Redirects

| From (decoded) | To (decoded) | Hops |
|---|---|---|
| `/blog` | `/новини` | 1 |
| `/members` | `/членове` | 1 |
| `/en/blog` | `/en/новини` | 1 |
| `/en/members` | `/en/членове` | 1 |
| `http://www.aikidoshiseikan.com/` | `https://www.aikidoshiseikan.com/` | probe |
| `http://aikidoshiseikan.com/` | `https://www.aikidoshiseikan.com/` | probe |
| `https://aikidoshiseikan.com/` | `https://www.aikidoshiseikan.com/` | probe |
| `https://aikidoshiseikan.com/новини` | `https://www.aikidoshiseikan.com/новини` | probe |
| `https://www.aikidoshiseikan.com/новини/` | `https://www.aikidoshiseikan.com/новини` | probe |
| `https://www.aikidoshiseikan.com/en/` | `https://www.aikidoshiseikan.com/en` | probe |
| `https://www.aikidoshiseikan.com/bg` | `https://www.aikidoshiseikan.com/` | probe |
| `https://www.aikidoshiseikan.com/?lang=en` | `https://www.aikidoshiseikan.com/en` | probe |
| `https://www.aikidoshiseikan.com/новини?lang=en` | `https://www.aikidoshiseikan.com/en/новини` | probe |

Wix handles `/blog` -> `/новини`, `/members` -> `/членове`, `/bg` -> `/`, `?lang=en` -> `/en`, `http://` and non-`www` -> `https://www.`, trailing slash -> no slash (all 301/302 by the platform). Recreate these in the new site.

## 3. 404 / not found (probed or discovered)

- `/галерия` -> 404
- `/зала` -> 404
- `/за-нас` -> 404
- `/категории` -> 404
- `/контакти` -> 404
- `/новини/tags/семинари` -> 404
- `/профил` -> 404
- `/about` -> 404
- `/accessibility-statement` -> 404
- `/blank` -> 404
- `/blank-1` -> 404
- `/book-online` -> 404
- `/cart-page` -> 404
- `/contact` -> 404
- `/cookie-policy` -> 404
- `/gallery` -> 404
- `/index` -> 404
- `/landing-page` -> 404
- `/new-page` -> 404
- `/online-programs` -> 404
- `/post` -> 404
- `/privacy-policy` -> 404
- `/refund-policy` -> 404
- `/search-results` -> 404
- `/shipping-policy` -> 404
- `/shop` -> 404
- `/terms-conditions` -> 404
- `/thank-you-page` -> 404
- `/en/новини/categories/seminari` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/новини/tags/семинари` -> 404
- `/en/blank` -> 404
- `/en/new-page` -> 404
- `/en/post` -> 404
- `/en/post/годишен-летен-семинар-по-айкидо-варна-българия` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/post/запишете-детето-си-в-група-за-начинаещи-по-айкидо` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/post/искате-да-се-научите-да-се-защитавате-имате-нужда-от-хоби-което-да-ви-поддържа-в-здрава-форма-или` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/post/курс-за-начинаещи` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/post/нова-група-за-начинаещи` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/post/нов-курс-за-начинаещи-малки-и-големи` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/post/ролята-на-партньорствата-в-айкидо` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/post/семинар-в-гърция-7-10-11-2024-г` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `/en/post/30-години-шисейкан-айкидо-доджо` -> 404  (EN version of a BG blog URL: EN blog has no posts)
- `https://www.aikidoshiseikan.com/en/sitemap.xml` -> 404 (probe)
- `https://www.aikidoshiseikan.com/Новини` -> 404 (probe)
- `https://www.aikidoshiseikan.com/index.html` -> 400 (probe)
- `https://www.aikidoshiseikan.com/this-page-does-not-exist-xyz` -> 404 (probe)
- `https://www.aikidoshiseikan.com/en/this-page-does-not-exist-xyz` -> 404 (probe)
- `https://www.aikidoshiseikan.com/post/this-post-does-not-exist-xyz` -> 404 (probe)

## 4. Wix app / template URLs that return 200 for any slug (soft-404 risk)

- `/event-details`  words=9  title="Неправилна връзка за поръчка \| Aikidoshiseikan"
- `/event-details//not-found`  words=9  title="Неправилна връзка за поръчка \| Aikidoshiseikan"
- `/event-details/not-found`  words=9  title="Неправилна връзка за поръчка \| Aikidoshiseikan"
- `/event-details/not-found/not-found`  words=9  title="Неправилна връзка за поръчка \| Aikidoshiseikan"
- `/event-details/test`  words=0  title="Event Details & Registration \| Aikidoshiseikan"
- `/events`  words=23  title="404 \| Aikidoshiseikan"
- `/profile/getov_t/events`  words=17  title="Todor Getov \| Events"
- `/profile/getov_t/profile`  words=131  title="Todor Getov \| Profile"
- `/en/event-details`  words=9  title="Incorrect Order Link \| Aikidoshiseikan"
- `/en/event-details//not-found`  words=9  title="Incorrect Order Link \| Aikidoshiseikan"
- `/en/event-details/not-found`  words=9  title="Incorrect Order Link \| Aikidoshiseikan"
- `/en/event-details/not-found/not-found`  words=9  title="Incorrect Order Link \| Aikidoshiseikan"
- `/en/event-details/test`  words=0  title="Event Details & Registration \| Aikidoshiseikan"
- `/en/events`  words=23  title="404 \| Aikidoshiseikan"

`/event-details/<anything>` and `/events` are Wix Events templates; there are currently no events ("Няма събития в момента"). Do not migrate; return 404/redirect to the events or training page.

## 5. SEO / content issues

### Titles
- Duplicate title "Шисейкан Айкидо Доджо \| Varna": `/`, `/home`, `/en`
- Duplicate title "Начинаещи курс \| Aikidoshiseikan": `/курс`, `/en/курс`
- Duplicate title "Програма \| Aikidoshiseikan": `/програма`, `/en/програма`
- Duplicate title "Партньори \| Aikidoshiseikan": `/спонсори`, `/en/спонсори`
- Duplicate title "Членове \| Aikidoshiseikan": `/членове`, `/en/членове`
- Duplicate title "Events \| Aikidoshiseikan": `/event-list`, `/en/event-list`
- Duplicate title "Events Page \| Aikidoshiseikan": `/events-page`, `/en/events-page`
- Duplicate title "Безплатна тренировка \| Aikidoshiseikan": `/free-training`, `/en/free-training`
- Duplicate title "Летен Айкидо Семинар във Варна \| Бойни изкуства за самозащита в Шисейкан Дожо": `/webinar-registration`, `/en/webinar-registration`
- 8 EN pages have Cyrillic (untranslated) titles: `/en`, `/en/курс`, `/en/новини`, `/en/програма`, `/en/спонсори`, `/en/членове`, `/en/free-training`, `/en/webinar-registration`
- Most titles are the pattern "<Page> | Aikidoshiseikan" (Wix default); only home/news/webinar have custom titles.

### Meta descriptions
- Missing meta description on 25 of 31 pages: `/курс`, `/новини/categories/seminari`, `/програма`, `/спонсори`, `/членове`, `/event-list`, `/events-page`, `/free-training`, `/post/годишен-летен-семинар-по-айкидо-варна-българия`, `/post/запишете-детето-си-в-група-за-начинаещи-по-айкидо`, `/post/искате-да-се-научите-да-се-защитавате-имате-нужда-от-хоби-което-да-ви-поддържа-в-здрава-форма-или`, `/post/курс-за-начинаещи`, `/post/нова-група-за-начинаещи`, `/post/нов-курс-за-начинаещи-малки-и-големи`, `/post/ролята-на-партньорствата-в-айкидо`, `/post/семинар-в-гърция-7-10-11-2024-г`, `/post/30-години-шисейкан-айкидо-доджо`, `/en/курс`, `/en/новини`, `/en/програма`, `/en/спонсори`, `/en/членове`, `/en/event-list`, `/en/events-page`, `/en/free-training`
- Same description reused (BG and EN): `/`, `/home`, `/en`
- Same description reused (BG and EN): `/webinar-registration`, `/en/webinar-registration`
- Blog posts have no meta description tag (og:description/JSON-LD description carry an auto excerpt); the RSS feed also has an excerpt per post (`rssItem` in pages.json).

### Headings
- 0 H1 on `/`
- 0 H1 on `/новини`
- 0 H1 on `/новини/categories/seminari`
- 0 H1 on `/програма`
- 0 H1 on `/спонсори`
- 0 H1 on `/членове`
- 0 H1 on `/event-list`
- 0 H1 on `/events-page`
- 0 H1 on `/home`
- 0 H1 on `/en/новини`
- 0 H1 on `/en/програма`
- 0 H1 on `/en/спонсори`
- 0 H1 on `/en/членове`
- 0 H1 on `/en/event-list`
- 0 H1 on `/en/events-page`

### Images / alt text
- `/`: 1 content image(s) without alt: `cfcc84_f02d3433cfe54726a381a2115c7b3800~mv2.jpg`
- `/спонсори`: 8 content image(s) without alt: `cfcc84_14a2b67ea95c4eeba32988eddda0e4af~mv2.png`, `cfcc84_dd8f498382c544f89e84b635e0db622c~mv2.jpg`, `cfcc84_f1b4dc08e2dc4619acc41aee8c65f327~mv2.png`, `cfcc84_dd30619e904849acb8db510c65d2cd42~mv2.png`, `cfcc84_c4e4e179af1a46919a2fa01cf311695e~mv2.png`, `cfcc84_c96616f99f73469ab9190e75d3a39fd5~mv2.png`, `cfcc84_ef8527a19974464bbf097a00f6a13204~mv2.png`, `cfcc84_998ded939f454ae69602265bfa4f613e~mv2.png`
- `/events`: 1 content image(s) without alt: `035244_516142e5fd21466aaf92b39e0883e66f~mv2.png`
- `/free-training`: 1 content image(s) without alt: `cfcc84_26cfa144d0a04ba2bce69f4bd4d5bcd3~mv2.png`
- `/home`: 1 content image(s) without alt: `cfcc84_f02d3433cfe54726a381a2115c7b3800~mv2.jpg`
- `/post/запишете-детето-си-в-група-за-начинаещи-по-айкидо`: 4 content image(s) without alt: `638786_a373262a8ff549a7b840075698ee4529~mv2.jpg`, `638786_35e97fd680f748d88451d167fe6eb5f5~mv2.jpg`, `638786_02e32197c2394c01b5e23699aa1e74fb~mv2.jpg`, `638786_0ee4609e3b73428e9148bae8fa122ee4~mv2.jpg`
- `/post/искате-да-се-научите-да-се-защитавате-имате-нужда-от-хоби-което-да-ви-поддържа-в-здрава-форма-или`: 1 content image(s) without alt: `cfcc84_e3ca9ea387e74dfd8cc1730d702b0d21~mv2.png`
- `/post/нова-група-за-начинаещи`: 1 content image(s) without alt: `638786_44155312f5c84662bf639fb2d58a7580~mv2.png`
- `/post/нов-курс-за-начинаещи-малки-и-големи`: 1 content image(s) without alt: `cfcc84_ed2be138913546f1b5d4d6efb07748e1~mv2.png`
- `/post/семинар-в-гърция-7-10-11-2024-г`: 11 content image(s) without alt: `638786_37fdaa6498334b02b4d3d4efa7b2a64d~mv2.jpg`, `638786_d7da6563049d40e980fb20c811dbd25e~mv2.jpg`, `638786_41e48d2a51c9453ea2cc6e34e251e7e9~mv2.jpg`, `638786_b2a7f37818f74bd8a93eb17fbfbeb09a~mv2.jpg`, `638786_130d5bdcffa5405f9d54b6535a3bf042~mv2.jpg`, `638786_93a1d9bc85e946ec989e9957d4afe815~mv2.jpg`, `638786_c5000e3a0dba453bae391525eef5256e~mv2.jpg`, `638786_53f9c200e57741c1817ef67cd879c2b5~mv2.jpg`
- `/post/30-години-шисейкан-айкидо-доджо`: 2 content image(s) without alt: `638786_7362da51dba249ba9f19fab57b654115~mv2.jpg`, `638786_efb34d8d70d64c7bb90a3c8c8b0894d2~mv2.jpg`
- `/profile/getov_t/profile`: 2 content image(s) without alt: `cfcc84_cfabe51573be4d138902a664c4c5bf2b~mv2.jpg`, `638786_efb34d8d70d64c7bb90a3c8c8b0894d2~mv2.jpg`
- `/en`: 1 content image(s) without alt: `cfcc84_f02d3433cfe54726a381a2115c7b3800~mv2.jpg`
- `/en/спонсори`: 8 content image(s) without alt: `cfcc84_14a2b67ea95c4eeba32988eddda0e4af~mv2.png`, `cfcc84_dd8f498382c544f89e84b635e0db622c~mv2.jpg`, `cfcc84_f1b4dc08e2dc4619acc41aee8c65f327~mv2.png`, `cfcc84_dd30619e904849acb8db510c65d2cd42~mv2.png`, `cfcc84_c4e4e179af1a46919a2fa01cf311695e~mv2.png`, `cfcc84_c96616f99f73469ab9190e75d3a39fd5~mv2.png`, `cfcc84_ef8527a19974464bbf097a00f6a13204~mv2.png`, `cfcc84_998ded939f454ae69602265bfa4f613e~mv2.png`
- `/en/events`: 1 content image(s) without alt: `035244_516142e5fd21466aaf92b39e0883e66f~mv2.png`
- `/en/free-training`: 1 content image(s) without alt: `cfcc84_26cfa144d0a04ba2bce69f4bd4d5bcd3~mv2.png`
- Total content images missing alt on live pages (counting per page): 45
- Many existing alts are camera file names (e.g. `DSC_4035.jpg`, `MM-4217.jpg`, `_DSC4687_edited_edited.jpg`) — rewrite as descriptive Bulgarian alts.

### Thin pages (< 100 words of main content)
- `/курс` — 71 words
- `/новини/categories/seminari` — 54 words
- `/програма` — 66 words
- `/спонсори` — 2 words
- `/членове` — 0 words
- `/event-list` — 4 words
- `/events-page` — 0 words
- `/free-training` — 17 words
- `/post/нова-група-за-начинаещи` — 44 words
- `/post/нов-курс-за-начинаещи-малки-и-големи` — 69 words
- `/post/семинар-в-гърция-7-10-11-2024-г` — 75 words
- `/post/30-години-шисейкан-айкидо-доджо` — 45 words
- `/webinar-registration` — 64 words
- `/en/курс` — 78 words
- `/en/новини` — 18 words
- `/en/спонсори` — 2 words
- `/en/членове` — 0 words
- `/en/event-list` — 5 words
- `/en/events-page` — 0 words
- `/en/free-training` — 17 words
- `/en/webinar-registration` — 36 words

### Placeholder / template text left in live content
- placeholder "[XX]" years of experience (home BG+EN, instructor bio): `/`, `/home`, `/en`
- Wix default email info@mysite.com on EN pages: `/en`, `/en/курс`, `/en/новини`, `/en/програма`, `/en/спонсори`, `/en/членове`, `/en/event-details`, `/en/event-details//not-found`, `/en/event-details/not-found`, `/en/event-details/not-found/not-found`, `/en/event-details/test`, `/en/event-list`, `/en/events`, `/en/events-page`, `/en/free-training`, `/en/webinar-registration`
- Wix template filler paragraph ("Who are we") on EN home: `/en`

### Language / i18n issues
- EN page still has Bulgarian text: `/en` (9 lines)
- EN page still has Bulgarian text: `/en/спонсори` (1 lines)
- EN page still has Bulgarian text: `/en/free-training` (8 lines)
- EN URLs reuse Cyrillic slugs (`/en/членове`, `/en/програма`, `/en/курс`, `/en/новини`, `/en/спонсори`) and EN nav labels are wrong/misleading ("Contact" -> /курс, "Landing Page" -> /free-training and /webinar-registration, "New Page" -> /спонсори).
- EN blog is empty ("No posts published in this language yet"); `/en/post/*` return 404. EN site is not in `sitemap.xml` index, only via `en_en-sitemap.xml` (listed in robots.txt).
- hreflang: pages declare x-default + `bg-bg` + `en-us` alternates (check per-page `hreflang` in pages.json).

### Technical
- Canonical differs from URL: `/home` -> `/`
- Pages without og:image: 3: `/новини/categories/seminari`, `/post/запишете-детето-си-в-група-за-начинаещи-по-айкидо`, `/post/семинар-в-гърция-7-10-11-2024-г`
- Pages without JSON-LD: 20 of 31; pages with JSON-LD: `/`, `/home`, `/post/годишен-летен-семинар-по-айкидо-варна-българия`, `/post/запишете-детето-си-в-група-за-начинаещи-по-айкидо`, `/post/искате-да-се-научите-да-се-защитавате-имате-нужда-от-хоби-което-да-ви-поддържа-в-здрава-форма-или`, `/post/курс-за-начинаещи`, `/post/нова-група-за-начинаещи`, `/post/нов-курс-за-начинаещи-малки-и-големи`, `/post/ролята-на-партньорствата-в-айкидо`, `/post/семинар-в-гърция-7-10-11-2024-г`, `/post/30-години-шисейкан-айкидо-доджо`
- `/home` serves the same page as `/` (200, duplicate content; canonical check above). Do not carry over.
- `/blog` duplicates `/новини` via redirect; `/event-list` and `/events-page` and `/членове` are near-empty template pages (app widgets).
- robots.txt: `Allow: /`, blocks `*?lightbox=`, PetalBot; sitemap index lists blog-posts, blog-categories, pages sitemaps plus `en_en-sitemap.xml`.
- Social links carry tracking params (`fbclid=...`) — strip when migrating.
- Blog post pages show the date without year for current-year posts ("14.07"); real dates are in the RSS feed (`raw/blog-feed.xml`).

## 6. Key facts found (for the rebuild)

- **Dojo**: Шисейкан Айкидо Доджо (Shiseikan Aikido Dojo), Varna, Bulgaria; part of Aikido World Alliance (AWA), Aikikai. Site name in meta: "Aikidoshiseikan". Wix site id `521b57c2-b6fe-4993-a2f4-15016a9295f4`.
- **Address**: гр. Варна, ул. „Петко Стайнов“ 3, ССБ „Успех“, ет. 4 (Google Maps destination: Северна промишлена зона Младост, ул. „Петко Стайнов“ 3, 9009 Варна, България; marker lat 43.228467, lng 27.897263). Typo on /курс: "р. Варна" instead of "гр. Варна".
- **Phone**: +359 888 005561 — Тодор Гетов, VI Дан, главен инструктор.
- **Emails (inconsistent)**: shiseikan.dojo.varna@gmail.com (site footer on all BG pages), shiseikan_varna@abv.bg (/курс page, seminar post, course post), info@mysite.com (EN footer — Wix placeholder, must not be migrated).
- **Social**: Instagram https://www.instagram.com/aikidoshiseikan/ (link carries fbclid tracking param), Facebook group https://www.facebook.com/groups/46210916707/ (member-specific URL `/user/100025250054379/?locale=bg_BG`); sponsor Facebook page https://www.facebook.com/prpetrovstroy/. No YouTube/TikTok.
- **Instructor**: Сенсей Тодор Гетов, VI Дан (bio says "над [XX] години" - placeholder; the seminar post says he started aikido in 1990 and holds 6th Dan Aikikai). Member profile pages exist: `/profile/getov_t/profile`, `/profile/getov_t/events`; blog author JSON-LD uses `/profile/sabevsimeon08/profile`.
- **Weekly schedule (BG, current)**: Вторник - Възрастни 7:00-8:00, Малки деца 19:00-20:00, Възрастни 20:00-21:00; Сряда - Възрастни 20:00-21:00; Четвъртък - same as Вторник; Събота - Възрастни 10:00-11:00; Неделя - Малки деца и Възрастни 10:00-11:00.
- **Schedule (EN page, outdated/inconsistent)**: Tuesday (twice, second should be Wednesday) and Thursday: Young children 6-7 PM, Big kids 7-8 PM, Adults 8-9 PM; Saturday Adults 10-11; Sunday Big kids + Adults 10-11. Needs reconciling with BG.
- **Prices / courses**: beginner course (post 10.09.2024): 20 sessions - 130 лв, Tue+Thu 20:00 and Sat 10:00, age 16+; children group 6-12 years (post 06.03.2025); new beginners group Tue and Thu 7:00 (post 24.10.2024); summer camp 5-7 June 2026 participation fee 100 EUR. First training is free (/free-training form: Име, Фамилия, Телефонен номер, Възраст).
- **Events**: Wix Events has no events ("Няма събития в момента."). Seminars are published as blog posts (category "Семинари"): annual summer camp 5-7 June 2026 with Shihan Andrew Sato (7th Dan) and Leonardo Sakanashi (6th Dan); Greece seminar 7-10.11.2024; 30 years of the dojo (25.01.2025).
- **Partners (/спонсори, 9 logo links)**: Top Rent-a-Car (toprentacar.bg), Бул Имот (bulimot.imot.bg), Силекс Арт (silexart.com), Plasico (plasico.bg), Enterpryze Consulting (enterpryzeconsulting.com), ПИАР Петров Строй (facebook.com/prpetrovstroy), Brevco (brevcoservices.com), fly-ticket.com, Click and Rent (clickandrent.bg).
- **Forms**: /курс (Име, Фамилно име, Имейл, Телефон, button "Запиши се"); /free-training (Име, Фамилия, Телефонен номер, Възраст; button "ЗАПИШИ МЕ"); home has a second form with an email field (placeholder "Имейл:"). Wix form submissions are not recoverable here.
- **Map**: /курс contains an unconfigured Google Map embed (default San Francisco 37.77493,-122.419415) in addition to the correct footer map.
- **Verification meta**: google-site-verification `treA0s7VA9gxf_Zp9AiUMXEBwqDRPppECOTRIQd8k7U`, msvalidate.01 `869261A21918F79FF54E4185D3207352` (keep in new site to retain Search Console/Bing ownership). JSON-LD: home has only WebSite; posts have BlogPosting.
- **Blog posts (9)** with real publish dates from RSS: 14.07.2026 annual summer camp (cat. Семинари); 23.06.2026 ролята на партньорствата; 12.10.2025 нов курс; 05.09.2025 искате да се научите да се защитавате; 06.03.2025 запишете детето си; 25.01.2025 30 години; 17.11.2024 Гърция; 24.10.2024 нова група; 10.09.2024 курс за начинаещи.

## 7. Encoded URL appendix

| Decoded | Percent-encoded |
|---|---|
| `/` | `/` |
| `/курс` | `/%D0%BA%D1%83%D1%80%D1%81` |
| `/новини` | `/%D0%BD%D0%BE%D0%B2%D0%B8%D0%BD%D0%B8` |
| `/новини/categories/seminari` | `/%D0%BD%D0%BE%D0%B2%D0%B8%D0%BD%D0%B8/categories/seminari` |
| `/програма` | `/%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%B0` |
| `/спонсори` | `/%D1%81%D0%BF%D0%BE%D0%BD%D1%81%D0%BE%D1%80%D0%B8` |
| `/членове` | `/%D1%87%D0%BB%D0%B5%D0%BD%D0%BE%D0%B2%D0%B5` |
| `/event-details` | `/event-details` |
| `/event-details//not-found` | `/event-details//not-found` |
| `/event-details/not-found` | `/event-details/not-found` |
| `/event-details/not-found/not-found` | `/event-details/not-found/not-found` |
| `/event-details/test` | `/event-details/test` |
| `/event-list` | `/event-list` |
| `/events` | `/events` |
| `/events-page` | `/events-page` |
| `/free-training` | `/free-training` |
| `/home` | `/home` |
| `/post/годишен-летен-семинар-по-айкидо-варна-българия` | `/post/%D0%B3%D0%BE%D0%B4%D0%B8%D1%88%D0%B5%D0%BD-%D0%BB%D0%B5%D1%82%D0%B5%D0%BD-%D1%81%D0%B5%D0%BC%D0%B8%D0%BD%D0%B0%D1%80-%D0%BF%D0%BE-%D0%B0%D0%B9%D0%BA%D0%B8%D0%B4%D0%BE-%D0%B2%D0%B0%D1%80%D0%BD%D0%B0-%D0%B1%D1%8A%D0%BB%D0%B3%D0%B0%D1%80%D0%B8%D1%8F` |
| `/post/запишете-детето-си-в-група-за-начинаещи-по-айкидо` | `/post/%D0%B7%D0%B0%D0%BF%D0%B8%D1%88%D0%B5%D1%82%D0%B5-%D0%B4%D0%B5%D1%82%D0%B5%D1%82%D0%BE-%D1%81%D0%B8-%D0%B2-%D0%B3%D1%80%D1%83%D0%BF%D0%B0-%D0%B7%D0%B0-%D0%BD%D0%B0%D1%87%D0%B8%D0%BD%D0%B0%D0%B5%D1%89%D0%B8-%D0%BF%D0%BE-%D0%B0%D0%B9%D0%BA%D0%B8%D0%B4%D0%BE` |
| `/post/искате-да-се-научите-да-се-защитавате-имате-нужда-от-хоби-което-да-ви-поддържа-в-здрава-форма-или` | `/post/%D0%B8%D1%81%D0%BA%D0%B0%D1%82%D0%B5-%D0%B4%D0%B0-%D1%81%D0%B5-%D0%BD%D0%B0%D1%83%D1%87%D0%B8%D1%82%D0%B5-%D0%B4%D0%B0-%D1%81%D0%B5-%D0%B7%D0%B0%D1%89%D0%B8%D1%82%D0%B0%D0%B2%D0%B0%D1%82%D0%B5-%D0%B8%D0%BC%D0%B0%D1%82%D0%B5-%D0%BD%D1%83%D0%B6%D0%B4%D0%B0-%D0%BE%D1%82-%D1%85%D0%BE%D0%B1%D0%B8-%D0%BA%D0%BE%D0%B5%D1%82%D0%BE-%D0%B4%D0%B0-%D0%B2%D0%B8-%D0%BF%D0%BE%D0%B4%D0%B4%D1%8A%D1%80%D0%B6%D0%B0-%D0%B2-%D0%B7%D0%B4%D1%80%D0%B0%D0%B2%D0%B0-%D1%84%D0%BE%D1%80%D0%BC%D0%B0-%D0%B8%D0%BB%D0%B8` |
| `/post/курс-за-начинаещи` | `/post/%D0%BA%D1%83%D1%80%D1%81-%D0%B7%D0%B0-%D0%BD%D0%B0%D1%87%D0%B8%D0%BD%D0%B0%D0%B5%D1%89%D0%B8` |
| `/post/нова-група-за-начинаещи` | `/post/%D0%BD%D0%BE%D0%B2%D0%B0-%D0%B3%D1%80%D1%83%D0%BF%D0%B0-%D0%B7%D0%B0-%D0%BD%D0%B0%D1%87%D0%B8%D0%BD%D0%B0%D0%B5%D1%89%D0%B8` |
| `/post/нов-курс-за-начинаещи-малки-и-големи` | `/post/%D0%BD%D0%BE%D0%B2-%D0%BA%D1%83%D1%80%D1%81-%D0%B7%D0%B0-%D0%BD%D0%B0%D1%87%D0%B8%D0%BD%D0%B0%D0%B5%D1%89%D0%B8-%D0%BC%D0%B0%D0%BB%D0%BA%D0%B8-%D0%B8-%D0%B3%D0%BE%D0%BB%D0%B5%D0%BC%D0%B8` |
| `/post/ролята-на-партньорствата-в-айкидо` | `/post/%D1%80%D0%BE%D0%BB%D1%8F%D1%82%D0%B0-%D0%BD%D0%B0-%D0%BF%D0%B0%D1%80%D1%82%D0%BD%D1%8C%D0%BE%D1%80%D1%81%D1%82%D0%B2%D0%B0%D1%82%D0%B0-%D0%B2-%D0%B0%D0%B9%D0%BA%D0%B8%D0%B4%D0%BE` |
| `/post/семинар-в-гърция-7-10-11-2024-г` | `/post/%D1%81%D0%B5%D0%BC%D0%B8%D0%BD%D0%B0%D1%80-%D0%B2-%D0%B3%D1%8A%D1%80%D1%86%D0%B8%D1%8F-7-10-11-2024-%D0%B3` |
| `/post/30-години-шисейкан-айкидо-доджо` | `/post/30-%D0%B3%D0%BE%D0%B4%D0%B8%D0%BD%D0%B8-%D1%88%D0%B8%D1%81%D0%B5%D0%B9%D0%BA%D0%B0%D0%BD-%D0%B0%D0%B9%D0%BA%D0%B8%D0%B4%D0%BE-%D0%B4%D0%BE%D0%B4%D0%B6%D0%BE` |
| `/profile/getov_t/events` | `/profile/getov_t/events` |
| `/profile/getov_t/profile` | `/profile/getov_t/profile` |
| `/webinar-registration` | `/webinar-registration` |
| `/en` | `/en` |
| `/en/курс` | `/en/%D0%BA%D1%83%D1%80%D1%81` |
| `/en/новини` | `/en/%D0%BD%D0%BE%D0%B2%D0%B8%D0%BD%D0%B8` |
| `/en/програма` | `/en/%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%B0` |
| `/en/спонсори` | `/en/%D1%81%D0%BF%D0%BE%D0%BD%D1%81%D0%BE%D1%80%D0%B8` |
| `/en/членове` | `/en/%D1%87%D0%BB%D0%B5%D0%BD%D0%BE%D0%B2%D0%B5` |
| `/en/event-details` | `/en/event-details` |
| `/en/event-details//not-found` | `/en/event-details//not-found` |
| `/en/event-details/not-found` | `/en/event-details/not-found` |
| `/en/event-details/not-found/not-found` | `/en/event-details/not-found/not-found` |
| `/en/event-details/test` | `/en/event-details/test` |
| `/en/event-list` | `/en/event-list` |
| `/en/events` | `/en/events` |
| `/en/events-page` | `/en/events-page` |
| `/en/free-training` | `/en/free-training` |
| `/en/webinar-registration` | `/en/webinar-registration` |
