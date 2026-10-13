# Build docs/wix-audit/media.json from the crawl's media references. No downloads, nothing written under public/.
# localPath points at the pre-existing archive (media-archive/wix-library/<folder>/<fileId>.<ext>) when the file exists.
import sys, hashlib, io
sys.path.insert(0, str(__import__('pathlib').Path(__file__).parent))
from common import *
from PIL import Image

ARCHIVE = ROOT / 'media-archive' / 'wix-library'


def archive_index():
    idx = {}
    for p in ARCHIVE.rglob('*'):
        if p.is_file():
            idx.setdefault(p.name.lower(), p)
    return idx


def dims(path, ext):
    if ext in ('svg', 'pdf'):
        return None, None
    try:
        with Image.open(path) as im:
            return im.size
    except Exception:
        return None, None


def main():
    refs = load_json(AUDIT / 'media-refs.json')
    pages = load_json(AUDIT / 'pages.json')
    idx = archive_index()
    out, missing = [], []
    used_archive = set()
    for ref in refs:
        fid = ref['fileId'].replace('~mv2', '')
        ext = ref['ext'].lower()
        rec = {'fileId': fid, 'fileName': ref['fileName'], 'originalUrl': ref['originalUrl'], 'alt': ref['alts'],
               'usedOn': ref['usedOn'], 'kinds': ref['kinds'], 'declaredSizes': ref['declaredSizes']}
        if ref.get('shape'):
            rec['fileId'] = ref['fileName']
            rec['localPath'] = None
            rec['note'] = 'Wix shape (vector); not in archive'
            out.append(rec)
            continue
        p = idx.get(f'{fid}.{ext}'.lower())
        if p:
            used_archive.add(p)
            rec['localPath'] = str(p.relative_to(ROOT)).replace('\\', '/')
            rec['bytes'] = p.stat().st_size
            rec['sha256'] = hashlib.sha256(p.read_bytes()).hexdigest()
            rec['width'], rec['height'] = dims(p, ext)
        else:
            rec['localPath'] = None
            missing.append(ref['originalUrl'])
        out.append(rec)
    extra = {}
    for p in pages:
        for u in (p.get('docRefs') or []) + (p.get('videoRefs') or []):
            extra.setdefault(u, set()).add(p['url'])
    for u, used in sorted(extra.items()):
        out.append({'fileId': up.unquote(up.urlsplit(u).path.rstrip('/').split('/')[-1]), 'fileName': None, 'originalUrl': u, 'alt': [],
                    'usedOn': sorted(used), 'kinds': ['document-or-video'], 'localPath': None})
    dump_json(AUDIT / 'media.json', out)
    unref = sorted(str(p.relative_to(ROOT)).replace('\\', '/') for p in set(idx.values()) - used_archive)
    dump_json(AUDIT / 'media-archive-unreferenced.json', unref)
    total = sum(r.get('bytes', 0) for r in out)
    print('refs', len(out), 'archived', sum(1 for r in out if r.get('localPath')), 'bytes', total,
          'missing from archive', len(missing), 'archive files not referenced by crawl', len(unref))
    for m in missing:
        print('MISSING', m)


if __name__ == '__main__':
    main()
