# Second render pass: capture iframe (app widget) contents and visual layout order of text blocks.
import sys, time
sys.path.insert(0, str(__import__('pathlib').Path(__file__).parent))
from common import *
from playwright.sync_api import sync_playwright

FR = RAW / 'frames'
FR.mkdir(parents=True, exist_ok=True)
log = load_json(AUDIT / 'crawl-log.json')
targets = [u for u, r in log['records'].items() if r.get('renderedFile') and r.get('status') == 200
           and ('<iframe' in (AUDIT / r['renderedFile']).read_text(encoding='utf-8') or 'program' in safe_name(u) or 'kurs' in safe_name(u))]

JS_LAYOUT = """()=>{const out=[];document.querySelectorAll('#PAGES_CONTAINER [data-testid=richTextElement], #PAGES_CONTAINER [data-testid=linkElement], #PAGES_CONTAINER wow-image').forEach(e=>{const r=e.getBoundingClientRect();
 let t=(e.innerText||'').split(String.fromCharCode(10)).map(s=>s.trim()).filter(Boolean).join(' | ');
 out.push({kind:e.tagName.toLowerCase()+':'+(e.getAttribute('data-testid')||''),x:Math.round(r.x),y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height),text:t,href:e.getAttribute('href')||null})});return out}"""


def main():
    res = {}
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        ctx = b.new_context(user_agent=UA, locale='bg-BG', viewport={'width': 1440, 'height': 900})
        for u in targets:
            name = safe_name(u)
            pg = ctx.new_page()
            try:
                pg.goto(u, wait_until='load', timeout=60000)
                pg.wait_for_timeout(5000)
                for _ in range(10):
                    pg.mouse.wheel(0, 1400)
                    pg.wait_for_timeout(300)
                pg.wait_for_timeout(2500)
                entry = {'frames': [], 'layout': pg.evaluate(JS_LAYOUT)}
                for i, f in enumerate(pg.frames[1:], 1):
                    d = {'index': i, 'url': f.url, 'name': f.name}
                    try:
                        d['text'] = f.evaluate('()=>document.body?document.body.innerText:""')
                        html = f.content()
                        (FR / f'{name}__{i}.html').write_text(html, encoding='utf-8')
                        d['file'] = f'raw/frames/{name}__{i}.html'
                    except Exception as e:
                        d['error'] = str(e)
                    entry['frames'].append(d)
                res[u] = entry
                print('OK', up.unquote(u), len(entry['frames']), 'frames', flush=True)
            except Exception as e:
                res[u] = {'error': str(e)}
                print('ERR', up.unquote(u), e, flush=True)
            finally:
                pg.close()
            time.sleep(0.5)
        b.close()
    dump_json(AUDIT / 'frames.json', res)


if __name__ == '__main__':
    main()
