# BFS crawl of aikidoshiseikan.com: raw HTTP (requests) + rendered DOM (playwright).
import sys, time, re, json, collections, traceback
sys.path.insert(0, str(__import__('pathlib').Path(__file__).parent))
from common import *
import requests
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

RAW_PAGES.mkdir(parents=True, exist_ok=True)
RAW_RENDERED.mkdir(parents=True, exist_ok=True)
S = requests.Session()
S.headers.update({'User-Agent': UA, 'Accept-Language': 'bg,en;q=0.8'})
SLEEP = 0.6
LOG = AUDIT / 'crawl-log.json'
errors = []


def err(msg):
    print('ERR', msg, flush=True)
    errors.append(msg)


def sitemap_urls(path):
    t = (RAW / path).read_text(encoding='utf-8')
    return re.findall(r'<loc>([^<]+)</loc>', t)


# ---- seeds
seeds = []
for sm in ['pages-sitemap.xml', 'blog-posts-sitemap.xml', 'blog-categories-sitemap.xml', 'en_en-pages-sitemap.xml']:
    seeds += sitemap_urls(sm)
seeds.append(BASE + '/')
posts = [u for u in seeds if '/post/' in u]
cats = [u for u in seeds if '/categories/' in u]
extra = []
# EN variants of blog posts / categories / blog index (not in any EN sitemap)
for u in posts + cats + [BASE + '/новини']:
    n = normalize(u)
    extra.append(BASE + '/en' + n[len(BASE):])
# Probe common Wix / legal / alt paths
for p in ['/blog', '/en/blog', '/about', '/contact', '/privacy-policy', '/terms-conditions', '/cookie-policy',
          '/accessibility-statement', '/refund-policy', '/shipping-policy', '/gallery', '/home', '/index',
          '/members', '/events', '/event-details', '/book-online', '/online-programs', '/shop', '/cart-page',
          '/thank-you-page', '/search-results', '/new-page', '/landing-page', '/blank', '/blank-1',
          '/новини/tags/семинари', '/категории', '/en/new-page', '/en/blank', '/en/members', '/en/event-details',
          '/event-details/test', '/blog-feed.xml', '/en/blog-feed.xml', '/robots.txt', '/sitemap.xml', '/favicon.ico',
          '/post', '/en/post', '/профил', '/галерия', '/контакти', '/за-нас', '/зала']:
    extra.append(BASE + p)

queue = collections.deque()
seen = set()
inlinks = collections.defaultdict(set)
records = {}


def enqueue(raw_url, src):
    n = normalize(raw_url)
    if not n:
        return
    path = up.urlsplit(n).path
    if NON_HTML_EXT.search(path):
        if src:
            inlinks[n].add(src)
        return
    if re.match(r'^/(_api|_partials|_serverless|_files|_functions)', path):
        return
    if src:
        inlinks[n].add(src)
    if n not in seen:
        seen.add(n)
        queue.append((n, src or 'seed'))


for s in seeds + extra:
    enqueue(s, None)


def extract_links(html, base):
    soup = BeautifulSoup(html, 'lxml')
    out = []
    for a in soup.find_all('a', href=True):
        out.append(a['href'])
    for l in soup.find_all('link', href=True):
        if l.get('rel') and ('canonical' in l['rel'] or 'alternate' in l['rel']):
            out.append(l['href'])
    return out


MEDIA_HOSTS = ('wixstatic.com', 'usrfiles.com', 'filesusr.com', 'youtube', 'youtu.be', 'vimeo', 'google.com/maps', 'googleapis.com/maps')


def render(pw_ctx, url, name):
    page = pw_ctx.new_page()
    media = set()

    def on_req(r):
        u = r.url
        if any(h in u for h in MEDIA_HOSTS):
            media.add(u)

    page.on('request', on_req)
    status = None
    html = None
    try:
        resp = page.goto(url, wait_until='load', timeout=60000)
        status = resp.status if resp else None
        page.wait_for_timeout(4500)
        for _ in range(14):
            page.mouse.wheel(0, 1400)
            page.wait_for_timeout(350)
        page.wait_for_timeout(1500)
        page.evaluate('window.scrollTo(0,0)')
        page.wait_for_timeout(500)
        html = page.content()
        (RAW_RENDERED / (name + '.html')).write_text(html, encoding='utf-8')
    finally:
        page.close()
    return status, html, sorted(media)


def save_log():
    for k in records:
        records[k]['inlinks'] = sorted(inlinks.get(k, []))
    dump_json(LOG, {'records': records, 'errors': errors,
                    'nonHtmlLinks': {k: sorted(v) for k, v in inlinks.items() if NON_HTML_EXT.search(up.urlsplit(k).path)}})


def main():
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        ctx = browser.new_context(user_agent=UA, locale='bg-BG', viewport={'width': 1440, 'height': 900})
        count = 0
        while queue:
            url, src = queue.popleft()
            count += 1
            rec = {'url': url, 'decodedUrl': decoded(url), 'lang': lang_of(url), 'discoveredFrom': src}
            print(f'[{count}] (+{len(queue)}) {rec["decodedUrl"]}', flush=True)
            try:
                r = S.get(url, timeout=45, allow_redirects=True)
            except Exception as e:
                rec.update(status=None, error=str(e))
                err(f'GET {url}: {e}')
                records[url] = rec
                continue
            time.sleep(SLEEP)
            chain = [(h.status_code, h.url) for h in r.history]
            final = r.url
            rec.update(status=r.status_code, finalUrl=final, finalDecoded=decoded(final), redirectChain=chain,
                       contentType=r.headers.get('content-type'), bytes=len(r.content))
            nfinal = normalize(final)
            if r.history:
                rec['redirected'] = True
                if nfinal and nfinal != url:
                    enqueue(final, url)
            name = safe_name(url)
            ctype = (r.headers.get('content-type') or '')
            if 'html' not in ctype:
                (RAW_PAGES / (name + '.bin')).write_bytes(r.content)
                rec['rawFile'] = f'raw/pages/{name}.bin'
                records[url] = rec
                continue
            r.encoding = 'utf-8'
            html = r.text
            (RAW_PAGES / (name + '.html')).write_text(html, encoding='utf-8')
            rec['rawFile'] = f'raw/pages/{name}.html'
            rec['safeName'] = name
            for h in extract_links(html, url):
                enqueue(h, url)
            if r.status_code < 400 or r.status_code == 404:
                rs, rhtml, media = None, None, []
                for attempt in range(2):
                    try:
                        rs, rhtml, media = render(ctx, url, name)
                        break
                    except Exception as e:
                        if attempt == 1:
                            err(f'RENDER {url}: {e}')
                        time.sleep(2)
                rec['renderedStatus'] = rs
                rec['networkMedia'] = media
                if rhtml:
                    rec['renderedFile'] = f'raw/pages-rendered/{name}.html'
                    for h in extract_links(rhtml, url):
                        enqueue(h, url)
            records[url] = rec
            save_log()
        browser.close()
    save_log()
    print('DONE', len(records), flush=True)


if __name__ == '__main__':
    main()
