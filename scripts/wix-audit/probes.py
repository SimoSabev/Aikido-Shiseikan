# Redirect / canonicalisation probes and non-HTML resources (feeds, robots, sitemap copies).
import sys, time
sys.path.insert(0, str(__import__('pathlib').Path(__file__).parent))
from common import *
import requests

S = requests.Session()
S.headers.update({'User-Agent': UA})
res = []

def probe(url, save=None):
    try:
        r = S.get(url, timeout=40, allow_redirects=True)
        rec = {'url': url, 'decoded': up.unquote(url), 'status': r.status_code, 'final': r.url, 'finalDecoded': up.unquote(r.url),
               'chain': [(h.status_code, h.url, h.headers.get('location')) for h in r.history], 'contentType': r.headers.get('content-type'),
               'bytes': len(r.content)}
        if save and r.status_code == 200:
            (RAW / save).write_bytes(r.content)
            rec['saved'] = 'raw/' + save
    except Exception as e:
        rec = {'url': url, 'error': str(e)}
    res.append(rec)
    print(rec.get('status'), rec['url'], '->', rec.get('final'), flush=True)
    time.sleep(0.5)

q = lambda p: BASE + up.quote(p, safe=SAFE_PATH_CHARS)
probe(BASE + '/blog-feed.xml', 'blog-feed.xml')
probe(BASE + '/en/blog-feed.xml', 'en-blog-feed.xml')
probe(BASE + '/robots.txt', 'robots.txt')
probe(BASE + '/sitemap.xml', 'sitemap.xml')
probe(BASE + '/en_en-sitemap.xml', 'en_en-sitemap.xml')
probe(BASE + '/en/sitemap.xml')
probe(BASE + '/favicon.ico')
# canonicalisation
probe('http://www.aikidoshiseikan.com/')
probe('http://aikidoshiseikan.com/')
probe('https://aikidoshiseikan.com/')
probe('https://aikidoshiseikan.com/' + up.quote('новини'))
probe(BASE + '/' + up.quote('новини') + '/')
probe(BASE + '/en/')
probe(BASE + '/' + up.quote('Новини'))
probe(BASE + '/index.html')
probe(BASE + '/home')
probe(BASE + '/bg')
probe(BASE + '/?lang=en')
probe(BASE + '/' + up.quote('новини') + '?lang=en')
probe(BASE + '/this-page-does-not-exist-xyz')
probe(BASE + '/en/this-page-does-not-exist-xyz')
probe(BASE + '/post/this-post-does-not-exist-xyz')
dump_json(AUDIT / 'probes.json', res)
