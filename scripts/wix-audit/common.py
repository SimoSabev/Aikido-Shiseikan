# Shared helpers for the Wix audit scripts (run with Python 3.12 + bs4/lxml/playwright/requests).
import re, json, hashlib, urllib.parse as up
from pathlib import Path

ROOT = Path(r'C:\Users\User\Desktop\Shiseikan-New')
AUDIT = ROOT / 'docs' / 'wix-audit'
RAW = AUDIT / 'raw'
RAW_PAGES = RAW / 'pages'
RAW_RENDERED = RAW / 'pages-rendered'
HOST = 'www.aikidoshiseikan.com'
BASE = 'https://' + HOST
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'

TRACKING = re.compile(r'^(fbclid|utm_.*|gclid|igshid|_ga|mc_.*)$', re.I)
SAFE_PATH_CHARS = "/-._~!$&'()*+,;=:@"

TR = {'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ж':'zh','з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o','п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'h','ц':'ts','ч':'ch','ш':'sh','щ':'sht','ъ':'a','ь':'y','ю':'yu','я':'ya'}

def translit(s):
    out = []
    for ch in s:
        lo = ch.lower()
        out.append(TR.get(lo, ch))
    return ''.join(out)

def normalize(url, base=BASE + '/'):
    """Return canonical percent-encoded URL string for an internal URL, or None if external."""
    if not url:
        return None
    url = url.strip().replace('\u200b', '')
    if url.startswith(('mailto:', 'tel:', 'javascript:', 'data:', 'sms:', 'whatsapp:')):
        return None
    u = up.urlsplit(up.urljoin(base, url))
    if u.scheme not in ('http', 'https'):
        return None
    host = u.netloc.lower()
    if host not in (HOST, 'aikidoshiseikan.com'):
        return None
    path = up.quote(up.unquote(u.path), safe=SAFE_PATH_CHARS)
    if path != '/' and path.endswith('/'):
        path = path.rstrip('/')
    if path == '':
        path = '/'
    q = [(k, v) for k, v in up.parse_qsl(u.query, keep_blank_values=True) if not TRACKING.match(k)]
    query = up.urlencode(q)
    full = 'https://' + HOST + (path if path != '/' else '') + (('?' + query) if query else '')
    return full

def decoded(url):
    return up.unquote(url)

def lang_of(url):
    p = up.urlsplit(url).path
    return 'en' if (p == '/en' or p.startswith('/en/')) else 'bg'

def safe_name(url):
    u = up.urlsplit(url)
    p = up.unquote(u.path).strip('/')
    name = translit(p) if p else 'home'
    name = re.sub(r'[^A-Za-z0-9._-]+', '_', name.replace('/', '__')).strip('_') or 'home'
    if u.query:
        name += '-q' + hashlib.md5(u.query.encode()).hexdigest()[:6]
    return name

NON_HTML_EXT = re.compile(r'\.(jpe?g|png|gif|webp|avif|svg|ico|pdf|docx?|xlsx?|pptx?|zip|rar|mp4|mov|mp3|xml|json|txt|css|js|woff2?)$', re.I)

def load_json(p, default=None):
    p = Path(p)
    if p.exists():
        return json.loads(p.read_text(encoding='utf-8'))
    return default

def dump_json(p, obj):
    Path(p).write_text(json.dumps(obj, ensure_ascii=False, indent=2), encoding='utf-8')
