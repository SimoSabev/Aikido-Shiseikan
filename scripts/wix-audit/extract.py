# Extract per-page data (pages.json), clean Markdown content and media references from the crawl output.
import sys, re, json, html as htmllib
sys.path.insert(0, str(__import__('pathlib').Path(__file__).parent))
from common import *
from bs4 import BeautifulSoup, NavigableString, Tag

CONTENT = AUDIT / 'content'
CONTENT.mkdir(parents=True, exist_ok=True)

BOILER = {'top of page', 'bottom of page', 'Use tab to navigate through the menu items.',
          'Премини към основното съдържание', 'Skip to Main Content', 'Skip to main content'}
ZW = re.compile('[​‌‍﻿]')
PHONE_RE = re.compile(r'(?<![\w/])(\+?\d[\d\s\-().]{7,}\d)(?![\w])')
EMAIL_RE = re.compile(r'[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}')
SOCIAL_RE = re.compile(r'(facebook\.com|instagram\.com|youtube\.com|youtu\.be|tiktok\.com|twitter\.com|x\.com|linkedin\.com|vimeo\.com|t\.me|wa\.me)', re.I)
DAY_RE = re.compile(r'(понеделник|вторник|сряда|четвъртък|петък|събота|неделя|пон\b|вт\b|ср\b|чет\b|пет\b|съб\b|нед\b|monday|tuesday|wednesday|thursday|friday|saturday|sunday|mon\b|tue\b|wed\b|thu\b|fri\b|sat\b|sun\b)', re.I)
TIME_RE = re.compile(r'\b\d{1,2}[:.]\d{2}\b')
ADDR_RE = re.compile(r'(ул\.|гр\.|бул\.|street|\bst\.|floor|ет\.|Petko|Петко)', re.I)

MEDIA_RE = re.compile(r'https?:(?://|\\u002F\\u002F|\\/\\/)static\.wixstatic\.com(?:/|\\u002F|\\/)media(?:/|\\u002F|\\/)([^\s"\'<>)\\,]+)')
WIXIMG_RE = re.compile(r'wix:image://v1/([^/#"\'\s\\]+)')
SHAPE_RE = re.compile(r'static\.wixstatic\.com/shapes/([^\s"\'<>)\\/?]+)')
DOC_RE = re.compile(r'(https?://[^\s"\'<>)\\]*(?:usrfiles\.com|filesusr\.com|static\.wixstatic\.com)/ugd/[^\s"\'<>)\\]+|https?://www\.aikidoshiseikan\.com/_files/ugd/[^\s"\'<>)\\]+)')
VIDEO_RE = re.compile(r'https?://video\.wixstatic\.com/(?:video|vod)/[^\s"\'<>)\\]+')
FILE_ID_RE = re.compile(r'^([A-Za-z0-9_\-]+(?:~mv2)?\.[A-Za-z0-9]{2,5})')

media_refs = {}   # fileId -> dict


def clean(s):
    return re.sub(r'[ \t]+', ' ', ZW.sub('', s.replace('\xa0', ' '))).strip()


def file_from_media_path(p):
    p = up.unquote(p)
    m = FILE_ID_RE.match(p)
    return m.group(1) if m else None


def reg_media(fname, page_url, kind, alt=None, w=None, h=None, display=None):
    if not fname:
        return
    fid, ext = fname.rsplit('.', 1)
    ext = ext.lower()
    key = fname.replace('~mv2', '~mv2')
    e = media_refs.setdefault(key, {'fileName': fname, 'fileId': fid, 'ext': ext,
                                    'originalUrl': 'https://static.wixstatic.com/media/' + fname,
                                    'usedOn': set(), 'alts': set(), 'kinds': set(), 'declaredSizes': set()})
    e['usedOn'].add(page_url)
    e['kinds'].add(kind)
    if alt and alt.strip():
        e['alts'].add(alt.strip())
    if w and h:
        e['declaredSizes'].add((int(w), int(h)))


def scan_media(text, page_url, kind):
    found = set()
    for m in MEDIA_RE.finditer(text):
        raw = m.group(1).replace('\\u002F', '/').replace('\\/', '/')
        f = file_from_media_path(raw)
        if f:
            found.add(f)
    for m in WIXIMG_RE.finditer(text):
        f = file_from_media_path(m.group(1))
        if f:
            found.add(f)
    for f in found:
        reg_media(f, page_url, kind)
    return found


def img_original(src):
    m = MEDIA_RE.match(src.replace('\\u002F', '/'))
    if m:
        return file_from_media_path(m.group(1))
    return None


def to_local(fname):
    return '/media/wix/' + fname.replace('~mv2', '').replace('~', '_') if False else '/media/wix/' + fname


def local_path_for(fname):
    # keep Wix file id as file name (strip the ~mv2 marker to keep names filesystem/URL friendly)
    fid, ext = fname.rsplit('.', 1)
    return f'/media/wix/{fid.replace("~mv2", "")}.{ext.lower()}'


# ---------------------------------------------------------------- inline / block markdown
BLOCK = {'div', 'section', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'table', 'form', 'header',
         'footer', 'main', 'nav', 'article', 'figure', 'blockquote', 'pre', 'hr', 'wow-image', 'iframe', 'video',
         'aside', 'fieldset', 'tr', 'thead', 'tbody', 'wix-iframe', 'wix-video', 'wix-media-canvas'}
SKIP = {'script', 'style', 'noscript', 'template', 'svg', 'path', 'defs', 'head', 'meta', 'link', 'title'}


def is_hidden(t):
    if t.has_attr('hidden'):
        return True
    st = (t.get('style') or '').replace(' ', '').lower()
    return 'display:none' in st


def contains_block(t):
    return any(isinstance(d, Tag) and d.name in BLOCK for d in t.descendants)


def wow_info(t):
    raw = t.get('data-image-info')
    if raw:
        try:
            return json.loads(htmllib.unescape(raw))
        except Exception:
            return None
    return None


def image_md(t, page_url, bg=False):
    """Return markdown for an <img>/<wow-image>, registering media."""
    img = t if t.name == 'img' else t.find('img')
    info = wow_info(t) if t.name == 'wow-image' else None
    fname = None
    alt = ''
    if info:
        idata = info.get('imageData', {})
        uri = idata.get('uri')
        fname = file_from_media_path(uri) if uri else None
        alt = idata.get('alt') or ''
    if img is not None:
        src = img.get('src') or img.get('data-src') or ''
        f2 = img_original(src)
        fname = fname or f2
        alt = alt or img.get('alt') or ''
    if not fname:
        return ''
    alt = clean(alt)
    return f'![{alt}]({local_path_for(fname)})' + (' <!-- background -->' if bg else '')


def wrap_lines(t, mark):
    if not t.strip():
        return t
    lead = t[:len(t) - len(t.lstrip())]
    trail = t[len(t.rstrip()):]
    core = t.strip()
    if '**' in core and mark == '**':
        return t  # already bold inside
    lines = [ln.strip() for ln in core.splitlines()]
    lines = [ln for ln in lines if ln]
    if len(lines) > 1:
        return lead + (chr(10) * 2).join(f'{mark}{ln}{mark}' for ln in lines) + trail
    return lead + f'{mark}{core}{mark}' + trail


def inline_md(node, page_url):
    parts = []
    for ch in node.children:
        if isinstance(ch, NavigableString):
            if ch.__class__.__name__ in ('Comment', 'CData', 'Doctype'):
                continue
            parts.append(str(ch))
            continue
        if not isinstance(ch, Tag) or ch.name in SKIP or is_hidden(ch):
            continue
        n = ch.name
        if n == 'br':
            parts.append('  \n')
        elif n in ('strong', 'b'):
            parts.append(wrap_lines(inline_md(ch, page_url), '**'))
        elif n in ('em', 'i'):
            parts.append(wrap_lines(inline_md(ch, page_url), '*'))
        elif n == 'a':
            href = ch.get('href')
            inner = inline_md(ch, page_url).strip()
            if href and inner:
                parts.append(f'[{inner}]({ZW.sub("", href)})')
            elif href:
                parts.append(f'[]({ZW.sub("", href)})')
            else:
                parts.append(inner)
        elif n in ('img', 'wow-image'):
            parts.append(image_md(ch, page_url))
        elif n == 'span':
            st = (ch.get('style') or '').replace(' ', '').lower()
            t = inline_md(ch, page_url)
            if t.strip() and ('font-weight:bold' in st or 'font-weight:700' in st):
                parts.append(wrap_lines(t, '**'))
            elif t.strip() and 'font-style:italic' in st:
                parts.append(wrap_lines(t, '*'))
            else:
                parts.append(t)
        else:
            parts.append(inline_md(ch, page_url))
    return ''.join(parts)


def strip_instance(u):
    return re.sub(r'([?&])(instance|commonConfig)=[^&]*', lambda m: m.group(1) + m.group(2) + '=<redacted>', u or '')


def para(text):
    text = ZW.sub('', text.replace('\xa0', ' '))
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r' *\n *', '\n', text).strip()
    return text


def form_md(t):
    lines = ['**Form**']
    seen = set()
    for lab in t.find_all(['label']):
        txt = clean(lab.get_text(' ', strip=True))
        if txt:
            lines.append(f'- Label: {txt}')
    for inp in t.find_all(['input', 'textarea', 'select']):
        typ = inp.get('type') or inp.name
        if typ in ('hidden',):
            continue
        ph = inp.get('placeholder') or ''
        aria = inp.get('aria-label') or ''
        req = ' (required)' if inp.get('required') is not None or inp.get('aria-required') == 'true' else ''
        key = (typ, ph, aria)
        if key in seen:
            continue
        seen.add(key)
        opts = ''
        if inp.name == 'select':
            opts = ' options: ' + ', '.join(clean(o.get_text()) for o in inp.find_all('option'))
        lines.append(f'- Field [{typ}] name="{inp.get("name") or ""}" placeholder="{ph}" aria-label="{aria}"{req}{opts}')
    for b in t.find_all(['button']):
        txt = clean(b.get_text(' ', strip=True))
        if txt:
            lines.append(f'- Button: {txt}')
    return '\n'.join(lines)


def table_md(t, page_url):
    rows = []
    for tr in t.find_all('tr'):
        rows.append([para(inline_md(c, page_url)).replace('\n', ' ').replace('|', '\\|') for c in tr.find_all(['td', 'th'])])
    if not rows:
        return ''
    w = max(len(r) for r in rows)
    rows = [r + [''] * (w - len(r)) for r in rows]
    out = ['| ' + ' | '.join(rows[0]) + ' |', '|' + '---|' * w]
    for r in rows[1:]:
        out.append('| ' + ' | '.join(r) + ' |')
    return '\n'.join(out)


def in_bg(t):
    for p in t.parents:
        if not isinstance(p, Tag):
            break
        tid = p.get('data-testid') or ''
        cls = ' '.join(p.get('class') or [])
        if tid in ('bgLayers', 'colorUnderlay', 'mediaPadding') or 'bgLayers' in cls or 'bgMedia' in cls or tid == 'bgMedia':
            return True
    return False


def list_md(t, page_url, depth=0):
    out = []
    ordered = t.name == 'ol'
    i = 1
    for li in t.find_all('li', recursive=False):
        sub = [c for c in li.children if isinstance(c, Tag) and c.name in ('ul', 'ol')]
        txt_parts = []
        for ch in li.children:
            if isinstance(ch, Tag) and ch.name in ('ul', 'ol'):
                continue
            if isinstance(ch, NavigableString):
                txt_parts.append(str(ch))
            elif isinstance(ch, Tag) and ch.name not in SKIP and not is_hidden(ch):
                if ch.name == 'p' or ch.name == 'div':
                    txt_parts.append(inline_md(ch, page_url) + ' ')
                else:
                    txt_parts.append(inline_md(ch.parent, page_url)) if False else txt_parts.append(inline_md_single(ch, page_url))
        txt = para(''.join(txt_parts)).replace('\n', ' ')
        bullet = f'{i}.' if ordered else '-'
        out.append('  ' * depth + f'{bullet} {txt}')
        for s in sub:
            out.extend(list_md(s, page_url, depth + 1))
        i += 1
    return out


def inline_md_single(ch, page_url):
    # render one element as inline by wrapping it
    wrapper = BeautifulSoup('<div></div>', 'lxml').div
    wrapper.append(ch.__copy__())
    return inline_md(wrapper, page_url)


def blocks(node, page_url):
    out = []
    buf = []

    def flush():
        if buf:
            tmp = BeautifulSoup('<div></div>', 'lxml').div
            for b in buf:
                tmp.append(b.__copy__() if isinstance(b, Tag) else NavigableString(str(b)))
            t = para(inline_md(tmp, page_url))
            if t and t not in BOILER:
                out.append(t)
            buf.clear()

    for ch in node.children:
        if isinstance(ch, NavigableString):
            if ch.__class__.__name__ in ('Comment', 'CData', 'Doctype'):
                continue
            buf.append(ch)
            continue
        if not isinstance(ch, Tag) or ch.name in SKIP or is_hidden(ch):
            continue
        n = ch.name
        if n in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'):
            flush()
            t = para(inline_md(ch, page_url)).replace(chr(10), ' ').replace('**', '')
            if t:
                out.append('#' * int(n[1]) + ' ' + t)
        elif n in ('ul', 'ol'):
            flush()
            out.append('\n'.join(list_md(ch, page_url)))
        elif n == 'table':
            flush()
            out.append(table_md(ch, page_url))
        elif n == 'form':
            flush()
            if ch.find(['input', 'textarea', 'select']):
                out.extend(blocks(ch, page_url))
                out.append(form_md(ch))
            else:
                out.extend(blocks(ch, page_url))
        elif n == 'wow-image':
            flush()
            md = image_md(ch, page_url, bg=in_bg(ch))
            if md:
                out.append(md)
        elif n == 'img':
            flush()
            md = image_md(ch, page_url, bg=in_bg(ch))
            if md:
                out.append(md)
        elif n in ('iframe', 'wix-iframe'):
            flush()
            src = ch.get('src') or ch.get('data-src') or ''
            out.append(f'[embedded iframe: {strip_instance(src)}]' + (f' title="{ch.get("title")}"' if ch.get('title') else ''))
        elif n == 'video' or n == 'wix-video':
            flush()
            src = ch.get('src') or ''
            out.append(f'[video: {src}]')
        elif n == 'hr':
            flush()
            out.append('---')
        elif n == 'a' and not contains_block(ch):
            buf.append(ch)
        elif n in BLOCK or contains_block(ch):
            flush()
            if n in ('p', 'li') and not contains_block(ch):
                t = para(inline_md(ch, page_url))
                if t and t not in BOILER:
                    out.append(t)
            else:
                out.extend(blocks(ch, page_url))
        else:
            buf.append(ch)
    flush()
    return out


def merge_blocks(bl):
    res = []
    for b in bl:
        if re.fullmatch(r'[\s*_]*', b):
            continue
        if b.strip() and (not res or res[-1] != b):  # drop immediate dupes
            res.append(b)
        elif b.strip() and res and res[-1] == b:
            res.append(b)  # keep legit repeats (Wix sometimes duplicates links on purpose)
    return res


# ---------------------------------------------------------------- page extraction
def meta_dict(soup):
    og, tw, other = {}, {}, {}
    for m in soup.find_all('meta'):
        prop = m.get('property') or ''
        name = m.get('name') or ''
        he = m.get('http-equiv') or ''
        c = m.get('content')
        if prop.startswith('og:') or prop.startswith('article:') or prop.startswith('fb:'):
            og.setdefault(prop, c)
        elif name.startswith('twitter:'):
            tw.setdefault(name, c)
        elif name in ('description', 'robots', 'keywords', 'author', 'generator', 'viewport', 'google-site-verification', 'msvalidate.01', 'theme-color'):
            other[name] = c
        elif he:
            other['http-equiv:' + he] = c
        elif name:
            other[name] = c
    return og, tw, other


def jsonld(soup):
    blocks_ = []
    for s in soup.find_all('script', type='application/ld+json'):
        txt = s.string or s.get_text()
        try:
            blocks_.append(json.loads(txt))
        except Exception:
            blocks_.append({'_unparsed': txt})
    return blocks_


def heads(root, tags=('h1', 'h2', 'h3')):
    out = []
    for h in root.find_all(list(tags)):
        if is_hidden(h):
            continue
        t = clean(h.get_text(' ', strip=True))
        if t:
            out.append({'tag': h.name, 'text': t})
    return out


def region_of(t):
    for p in t.parents:
        if isinstance(p, Tag):
            i = p.get('id')
            if i == 'SITE_HEADER':
                return 'header'
            if i == 'SITE_FOOTER':
                return 'footer'
            if i == 'PAGES_CONTAINER':
                return 'main'
    return 'other'


def visible_text(root):
    root = BeautifulSoup(str(root), 'lxml')
    for t in root(list(SKIP)):
        t.decompose()
    for t in root.find_all(True):
        if t.attrs is not None and is_hidden(t):
            t.decompose()
    blocks_ = []
    for line in root.get_text('\n').split('\n'):
        line = clean(line)
        if line and line not in BOILER:
            blocks_.append(line)
    return '\n'.join(blocks_)


def warmup_texts(raw_html):
    m = re.search(r'<script type="application/json" id="wix-warmup-data">(.*?)</script>', raw_html, re.S)
    if not m:
        return []
    try:
        w = json.loads(m.group(1))
    except Exception:
        return []
    out = []

    def walk(o):
        if isinstance(o, dict):
            for k, v in o.items():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
        elif isinstance(o, str):
            if len(o) > 12 and ' ' in o and not o.startswith(('http', '{', '<', 'wix:')) and re.search(r'[^\W\d_]{3,}', o):
                out.append(o)
    walk({k: v for k, v in w.items() if k in ('appsWarmupData', 'ooi', 'builderComponentsWarmupData')})
    return out


def process(rec, feed_items):
    url = rec['url']
    raw_path = AUDIT / rec['rawFile'] if rec.get('rawFile') else None
    out = {'url': url, 'decodedUrl': rec['decodedUrl'], 'lang': rec['lang'], 'status': rec.get('status'),
           'finalUrl': rec.get('finalUrl'), 'finalDecodedUrl': rec.get('finalDecoded'),
           'redirectChain': rec.get('redirectChain'), 'redirected': bool(rec.get('redirected')),
           'rawFile': rec.get('rawFile'), 'renderedFile': rec.get('renderedFile'), 'safeName': rec.get('safeName'),
           'inlinks': rec.get('inlinks', []), 'discoveredFrom': rec.get('discoveredFrom')}
    if not raw_path or raw_path.suffix != '.html':
        out['note'] = 'non-HTML or fetch error'
        out['contentType'] = rec.get('contentType')
        return out, None
    raw = raw_path.read_text(encoding='utf-8')
    soup_raw = BeautifulSoup(raw, 'lxml')
    rend_path = AUDIT / rec['renderedFile'] if rec.get('renderedFile') else None
    rendered = rend_path.read_text(encoding='utf-8') if rend_path and rend_path.exists() else None
    soup_r = BeautifulSoup(rendered, 'lxml') if rendered else None

    def head_of(s):
        d = {}
        d['title'] = clean(s.title.get_text()) if s.title else None
        md = s.find('meta', attrs={'name': 'description'})
        d['metaDescription'] = md.get('content') if md else None
        can = s.find('link', rel='canonical')
        d['canonical'] = can.get('href') if can else None
        rb = s.find('meta', attrs={'name': 'robots'})
        d['robots'] = rb.get('content') if rb else None
        d['hreflang'] = [{'hreflang': l.get('hreflang'), 'href': l.get('href')} for l in s.find_all('link', rel='alternate') if l.get('hreflang')]
        d['rssAlternates'] = [{'href': l.get('href'), 'title': l.get('title')} for l in s.find_all('link', rel='alternate') if l.get('type') == 'application/rss+xml']
        d['icons'] = [{'rel': ' '.join(l.get('rel')), 'sizes': l.get('sizes'), 'href': l.get('href')} for l in s.find_all('link', rel=re.compile('icon'))]
        d['og'], d['twitter'], d['otherMeta'] = meta_dict(s)
        d['jsonLd'] = jsonld(s)
        return d

    head = head_of(soup_raw)
    out.update({k: head[k] for k in ('title', 'metaDescription', 'canonical', 'robots', 'hreflang', 'rssAlternates', 'icons', 'og', 'twitter', 'otherMeta', 'jsonLd')})
    out['metaDescriptionLength'] = len(head['metaDescription'] or '')
    if soup_r is not None:
        rh = head_of(soup_r)
        diff = {k: rh[k] for k in ('title', 'metaDescription', 'canonical', 'robots', 'og', 'twitter', 'jsonLd') if rh[k] != head[k]}
        out['renderedHeadDiffers'] = diff or None
    # body
    body_src = soup_r if soup_r is not None else soup_raw
    main_raw = soup_raw.find(id='PAGES_CONTAINER')
    main = body_src.find(id='PAGES_CONTAINER') or body_src.body
    header = body_src.find(id='SITE_HEADER')
    footer = body_src.find(id='SITE_FOOTER')
    out['bodyText'] = visible_text(body_src.body) if body_src.body else ''
    out['mainText'] = visible_text(main) if main else ''
    out['rawMainText'] = visible_text(main_raw) if main_raw else ''
    out['headerText'] = visible_text(header) if header else ''
    out['footerText'] = visible_text(footer) if footer else ''
    out['wordCount'] = len(re.findall(r'\w+', out['mainText'], re.U))
    out['headings'] = heads(main) if main else []
    out['headingsRaw'] = heads(main_raw) if main_raw else []
    out['h1'] = [h['text'] for h in out['headings'] if h['tag'] == 'h1']
    # links
    links = []
    for a in body_src.find_all('a', href=True):
        href = ZW.sub('', a['href'])
        txt = clean(a.get_text(' ', strip=True)) or clean(a.get('aria-label') or '')
        n = normalize(href)
        links.append({'href': href, 'text': txt, 'internal': bool(n), 'normalized': n, 'region': region_of(a),
                      'target': a.get('target'), 'rel': ' '.join(a.get('rel') or []) or None})
    out['links'] = links
    out['internalLinks'] = [l for l in links if l['internal']]
    out['externalLinks'] = [l for l in links if not l['internal'] and l['href'].startswith(('http', '//'))]
    # images
    imgs, seen_img = [], set()
    for t in body_src.find_all(['img', 'wow-image']):
        info = wow_info(t) if t.name == 'wow-image' else None
        im = t if t.name == 'img' else t.find('img')
        src = (im.get('src') or im.get('data-src') or '') if im is not None else ''
        fname = None
        alt = None
        w = h = None
        if info:
            idata = info.get('imageData', {})
            fname = file_from_media_path(idata.get('uri') or '') if idata.get('uri') else None
            w, h = idata.get('width'), idata.get('height')
            alt = idata.get('alt')
        if im is not None:
            fname = fname or img_original(src)
            alt = alt if alt else im.get('alt')
            if not w:
                w, h = im.get('width'), im.get('height')
        if not fname and not src:
            continue
        key = (fname or src, t.name, region_of(t), alt)
        if key in seen_img:
            continue
        seen_img.add(key)
        entry = {'src': src, 'originalUrl': ('https://static.wixstatic.com/media/' + fname) if fname else None,
                 'fileName': fname, 'alt': alt if alt is not None else '', 'hasAltAttr': (im is not None and im.has_attr('alt')) or bool(alt),
                 'width': w, 'height': h, 'region': region_of(t), 'background': in_bg(t)}
        imgs.append(entry)
        if fname:
            reg_media(fname, url, 'img-bg' if entry['background'] else 'img', alt=alt, w=w, h=h)
    out['images'] = imgs
    # embeds
    embeds = []
    for t in body_src.find_all(['iframe', 'video', 'audio', 'embed', 'object']):
        embeds.append({'tag': t.name, 'src': strip_instance(t.get('src') or t.get('data-src')), 'title': t.get('title'), 'region': region_of(t)})
    for l in out['externalLinks']:
        if re.search(r'youtube|youtu\.be|vimeo|google\.[a-z.]+/maps|goo\.gl/maps|maps\.app', l['href'], re.I):
            embeds.append({'tag': 'link', 'src': l['href'], 'title': l['text'], 'region': l['region']})
    htmltxt = (rendered or '') + raw
    for m in re.finditer(r'https?://(?:www\.)?(?:youtube\.com/(?:embed|watch)[^\s"\'<>\\]+|youtu\.be/[^\s"\'<>\\]+|player\.vimeo\.com/[^\s"\'<>\\]+|(?:www\.)?google\.[a-z.]+/maps[^\s"\'<>\\]+)', htmltxt):
        embeds.append({'tag': 'html-ref', 'src': m.group(0), 'title': None, 'region': None})
    uniq = []
    seen_e = set()
    for e in embeds:
        k = (e['tag'], e['src'])
        if k not in seen_e:
            seen_e.add(k)
            uniq.append(e)
    out['embeds'] = uniq
    out['videoRefs'] = sorted(set(VIDEO_RE.findall(htmltxt)))
    out['docRefs'] = sorted(set(DOC_RE.findall(htmltxt)))
    # forms
    forms = []
    for f in body_src.find_all('form'):
        fields = []
        for inp in f.find_all(['input', 'textarea', 'select']):
            fields.append({'tag': inp.name, 'type': inp.get('type'), 'name': inp.get('name'), 'placeholder': inp.get('placeholder'),
                           'ariaLabel': inp.get('aria-label'), 'required': inp.get('required') is not None or inp.get('aria-required') == 'true'})
        forms.append({'action': f.get('action'), 'method': f.get('method'), 'labels': [clean(l.get_text(' ', strip=True)) for l in f.find_all('label')],
                      'fields': fields, 'buttons': [clean(b.get_text(' ', strip=True)) for b in f.find_all('button')], 'region': region_of(f)})
    out['forms'] = forms
    # contact data
    text_all = out['bodyText'] + '\n' + '\n'.join(l['href'] for l in links)
    phones = set(clean(p).strip(' .-') for p in PHONE_RE.findall(out['bodyText']) if re.fullmatch(r'[+]?[0-9 ]{9,}', clean(p)))
    phones |= {l['href'][4:].strip() for l in links if l['href'].startswith('tel:')}
    emails = set(EMAIL_RE.findall(out['bodyText'])) | {ZW.sub('', l['href'])[7:].split('?')[0] for l in links if l['href'].startswith('mailto:')}
    out['phones'] = sorted(phones)
    out['emails'] = sorted(emails)
    out['socialLinks'] = sorted({l['href'] for l in links if SOCIAL_RE.search(l['href'])})
    out['addresses'] = [ln for ln in out['bodyText'].split('\n') if ADDR_RE.search(ln)]
    out['scheduleCandidates'] = [ln for ln in out['mainText'].split('\n') if (DAY_RE.search(ln) and TIME_RE.search(ln)) or re.search(r'\d{1,2}[:.]\d{2}\s*[-–—]\s*\d{1,2}[:.]\d{2}', ln)]
    out['tables'] = [table_md(t, url) for t in body_src.find_all('table')]
    # warmup fallback
    wt = warmup_texts(raw)
    out['warmupTexts'] = wt if (len(out['mainText']) < 40 or wt) else []
    out['networkMedia'] = rec.get('networkMedia', [])
    # media from raw / rendered / network
    for src_name, txt in (('raw', raw), ('rendered', rendered or ''), ('network', '\n'.join(rec.get('networkMedia', [])))):
        scan_media(txt, url, 'ref-' + src_name)
    for m in SHAPE_RE.finditer(raw + (rendered or '')):
        media_refs.setdefault('shapes/' + m.group(1), {'fileName': m.group(1), 'fileId': m.group(1).rsplit('.', 1)[0], 'ext': m.group(1).rsplit('.', 1)[-1],
                                                        'originalUrl': 'https://static.wixstatic.com/shapes/' + m.group(1), 'usedOn': set(), 'alts': set(), 'kinds': {'shape'}, 'declaredSizes': set(), 'shape': True})['usedOn'].add(url)
    for icon in head['icons']:
        f = img_original(icon['href'] or '')
        reg_media(f, url, 'icon')
    for k in ('og:image', 'og:image:secure_url'):
        if head['og'].get(k):
            f = img_original(head['og'][k])
            reg_media(f, url, 'og:image')
    if head['twitter'].get('twitter:image'):
        reg_media(img_original(head['twitter']['twitter:image']), url, 'twitter:image')
    # feed data for blog posts
    for fi in feed_items:
        if normalize(fi['link']) == url or normalize(fi['link']) == normalize(url.replace('/en/post/', '/post/')):
            out['rssItem'] = fi
    # frames / maps / layout (second render pass)
    fe = FRAMES.get(url) or {}
    out['frames'] = [{'url': strip_instance(f.get('url')), 'text': (f.get('text') or '').strip()[:500], 'file': f.get('file')}
                     for f in fe.get('frames', []) if 'parastorage' not in (f.get('url') or '') and (f.get('url') != 'about:blank' or f.get('file'))]
    maps = []
    for f in fe.get('frames', []):
        if f.get('file'):
            ft = (AUDIT / f['file']).read_text(encoding='utf-8')
            for m in re.finditer(r'google\.com/maps/dir/\?api=1&amp;destination=([^"&\s]+)|google\.com/maps/dir/\?api=1&destination=([^"&\s]+)', ft):
                maps.append({'destination': up.unquote(m.group(1) or m.group(2)).replace('&amp;', '&')})
            for m in re.finditer(r'maps\.google\.com/maps\?ll=([\-0-9.]+),([\-0-9.]+)', ft):
                maps.append({'lat': float(m.group(1)), 'lng': float(m.group(2))})
    seen_m = []
    for m in maps:
        if m not in seen_m:
            seen_m.append(m)
    out['maps'] = seen_m
    sched = schedule_from_layout(fe.get('layout') or [])
    if sched:
        out['scheduleStructured'] = sched
    # --- markdown
    md_main = None
    if main:
        bl = merge_blocks(blocks(main, url))
        if sched:
            bl.append('## Schedule in visual layout order (reconstructed from page geometry)')
            bl.append('\n'.join(f'- **{day}**: ' + '; '.join(entries) for day, entries in sched.items()))
        md_main = '\n\n'.join(bl)
    return out, md_main


FRAMES = load_json(AUDIT / 'frames.json', {})
WEEKDAY = re.compile(r'^(понеделник|вторник|сряда|четвъртък|петък|събота|неделя|monday|tuesday|wednesday|thursday|friday|saturday|sunday)$', re.I)


def schedule_from_layout(layout):
    """Group schedule text boxes under the weekday header above them (nearest x)."""
    heads_ = [l for l in layout if WEEKDAY.match(ZW.sub('', l['text']).strip())]
    if len(heads_) < 3:
        return None
    res = {}
    for h in sorted(heads_, key=lambda l: (l['y'], l['x'])):
        res[ZW.sub('', h['text']).strip()] = []
    # same-name headers (EN typo duplicates) -> keep distinct keys
    keyed = []
    for h in sorted(heads_, key=lambda l: (l['y'], l['x'])):
        keyed.append((h, ZW.sub('', h['text']).strip()))
    res = {}
    for h, name in keyed:
        k = name
        while k in res:
            k += ' (dup)'
        res[k] = []
        h['_key'] = k
    for l in layout:
        t = ZW.sub('', l['text']).strip(' |')
        if not t or l in heads_ or not TIME_RE.search(t):
            continue
        cands = [h for h in heads_ if h['y'] < l['y'] + 5 and abs(h['x'] - l['x']) < 150]
        if not cands:
            continue
        h = max(cands, key=lambda h: h['y'])
        parts = [p.strip() for p in re.split(r'\s*\|\s*', t) if p.strip()]
        res[h['_key']] += parts
    return res


POST_UI = re.compile(r'^(\d+ харесван\w+\..*|\d+|\d+ (преглеждания|преглеждане|views?)|\d+ (коментара?|comments?)|Публикацията не е означена като харесана|'
                     r'Post not marked as liked|## Коментари|## Comments|Напишете коментар\.\.\.(Напишете коментар\.\.\.)?|Write a comment\.\.\.(Write a comment\.\.\.)?|---)$')


def post_clean(md):
    """Drop Wix blog-widget UI chrome (view/like/comment counters) from post markdown."""
    parts = md.split('\n\n')
    kept = [p for p in parts if not POST_UI.match(p.strip())]
    return '\n\n'.join(kept)


def parse_feed():
    p = RAW / 'blog-feed.xml'
    if not p.exists():
        return []
    s = BeautifulSoup(p.read_text(encoding='utf-8'), 'xml')
    items = []
    for it in s.find_all('item'):
        enc = it.find('enclosure')
        items.append({'title': it.title.get_text() if it.title else None, 'description': it.description.get_text() if it.description else None,
                      'link': it.link.get_text() if it.link else None, 'guid': it.guid.get_text() if it.guid else None,
                      'categories': [c.get_text() for c in it.find_all('category')], 'pubDate': it.pubDate.get_text() if it.pubDate else None,
                      'enclosure': enc.get('url') if enc else None, 'contentEncoded': (it.find('content:encoded').get_text() if it.find('content:encoded') else None)})
    return items


def main():
    log = load_json(AUDIT / 'crawl-log.json')
    feed = parse_feed()
    if feed:
        for fi in feed:
            if fi.get('enclosure'):
                f = img_original(fi['enclosure'])
                reg_media(f, 'rss:blog-feed.xml', 'rss-enclosure')
    for sm in ['blog-posts-sitemap.xml']:
        t = (RAW / sm).read_text(encoding='utf-8')
        for block in re.findall(r'<url>(.*?)</url>', t, re.S):
            loc = re.search(r'<loc>([^<]+)</loc>', block).group(1)
            for img in re.findall(r'<image:loc>([^<]+)</image:loc>', block):
                reg_media(img_original(img), normalize(loc), 'sitemap-image')
    pages = []
    for url, rec in sorted(log['records'].items(), key=lambda kv: (kv[1]['lang'] != 'bg', kv[0])):
        try:
            data, md = process(rec, feed)
        except Exception as e:
            import traceback
            traceback.print_exc()
            data, md = {'url': url, 'error': str(e)}, None
        pages.append(data)
        if md is not None and rec.get('status') == 200 and not rec.get('redirected'):
            title = data.get('title') or ''
            if '/post/' in url:
                md = post_clean(md)
            fm = ['---', f'url: {data["decodedUrl"]}', f'lang: {data["lang"]}', f'title: {json.dumps(title, ensure_ascii=False)}',
                  f'metaDescription: {json.dumps(data.get("metaDescription") or "", ensure_ascii=False)}',
                  f'canonical: {data.get("canonical") or ""}', f'source: {data.get("rawFile")}']
            ri = data.get('rssItem')
            if ri:
                fm += [f'published: {ri.get("pubDate")}', f'categories: {json.dumps(ri.get("categories"), ensure_ascii=False)}']
            fm += ['---', '']
            (CONTENT / (rec['safeName'] + '.md')).write_text('\n'.join(fm) + (md or '') + '\n', encoding='utf-8')
    dump_json(AUDIT / 'pages.json', pages)
    ser = []
    for k, e in sorted(media_refs.items()):
        e = dict(e)
        e['usedOn'] = sorted(e['usedOn'])
        e['alts'] = sorted(e['alts'])
        e['kinds'] = sorted(e['kinds'])
        e['declaredSizes'] = sorted(e['declaredSizes'])
        ser.append(e)
    dump_json(AUDIT / 'media-refs.json', ser)
    print('pages', len(pages), 'media refs', len(ser))


if __name__ == '__main__':
    main()
