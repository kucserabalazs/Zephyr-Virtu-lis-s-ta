# a kész állapot helyeinek összevetése (régi 8766, új 8767) minden képernyőméreten
import json, re, sys
from playwright.sync_api import sync_playwright
INIT = re.search(r'INIT = """(.*?)"""', open('/home/claude/munka/film.py').read(), re.S).group(1)
JS = re.search(r'JS="""(.*?)"""', open('/home/claude/zephyr-virtu-lis-s-ta/forras/teszt-etalonok/teszt/fejlec-meres.py').read(), re.S).group(1)
M = (sys.argv[1] if len(sys.argv) > 1 else '1720x1380,1920x1080,1400x854,1366x768,1180x820,1024x768,1024x1366,820x1180,768x1024,430x932,390x844,375x667,360x780').split(','); hiba = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu', '--no-sandbox'])
    for m in M:
        w, h = map(int, m.split('x')); R = {}
        for port in (8766, 8767):
            ctx = b.new_context(viewport={'width': w, 'height': h}, locale='hu-HU', device_scale_factor=1, is_mobile=w <= 1024 or h > w, has_touch=w <= 1366 and h >= w * .6 and w < 1400); pg = ctx.new_page(); er = []
            pg.on('pageerror', lambda e: er.append(str(e)[:120])); pg.add_init_script(INIT); pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url or r.request.url[:5] in ('data:', 'blob:') else r.abort())
            pg.goto(f'http://127.0.0.1:{port}/uj/index.html?nointro', wait_until='load'); 
            try: pg.wait_for_function("document.documentElement.classList.contains('logo-anim')", timeout=30000, polling=100)
            except Exception: print(m, port, 'nem indult', pg.evaluate("document.documentElement.className + ' ' + innerWidth"), er); raise
            try: pg.wait_for_load_state('networkidle', timeout=6000)
            except Exception: pass
            pg.evaluate("document.fonts.ready.then(() => 1)"); pg.wait_for_timeout(400); pg.evaluate("__step(50, 60)"); pg.evaluate("document.querySelector('.hero').dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}))"); pg.evaluate("__step(50, 6)"); pg.wait_for_timeout(900)
            r = pg.evaluate(JS); r['kesz'] = pg.evaluate("document.documentElement.classList.contains('logo-done')"); R[port] = r; r['errs'] = er + pg.evaluate("window.__err || []")[:3]; ctx.close()
        a, c = R[8766], R[8767]; kul = {k: (a[k], c[k]) for k in a if k not in ('errs', 'btns', 'cta', 'cue') and (a[k] != c[k] if not isinstance(a[k], list) else max(abs(x - y) for x, y in zip(a[k], c[k])) > 1)}; bk = max(abs(x - y) for p1, p2 in zip(a['btns'], c['btns']) for x, y in zip(p1, p2))
        print(m, 'EGYEZIK' if not kul and bk <= 3 else 'ELTÉR ' + json.dumps(kul), '| bóják eltérése (ringás):', bk, '| hiba:', c['errs'], '| logó', c['logo'], 'kész' if c['kesz'] else 'NINCS KÉSZ'); hiba += bool(kul)
    b.close()
print('eltérő méretek:', hiba)
