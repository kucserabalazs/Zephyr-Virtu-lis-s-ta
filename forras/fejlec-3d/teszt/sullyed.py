import re, sys, json
from playwright.sync_api import sync_playwright
INIT = re.search(r'INIT = """(.*?)"""', open('/home/claude/munka/film.py').read(), re.S).group(1)
port = sys.argv[1]; W, H = map(int, sys.argv[2].split('x')); elo = sys.argv[3]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu', '--no-sandbox']); ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1.5, is_mobile=W < 700, has_touch=W < 700); pg = ctx.new_page(); er = []; pg.on('pageerror', lambda e: er.append(str(e)[:200])); pg.add_init_script(INIT.replace("window.__s0 = T;", "window.__s0 = T;").replace("window.__an.forEach((a) => { a.pause(); a.currentTime = T - window.__s0; });", "window.__an.forEach((a) => { a.pause(); a.currentTime = T - window.__s0; });"))
    pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url or r.request.url[:5] in ('data:', 'blob:') else r.abort())
    pg.goto(f'http://127.0.0.1:{port}/uj/index.html?nointro', wait_until='load'); pg.wait_for_function("document.documentElement.classList.contains('logo-anim')", timeout=40000); pg.wait_for_timeout(2500)
    pg.evaluate("__step(1000/30, 150)"); pg.evaluate("document.querySelector('.hero').dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}))"); pg.evaluate("__step(1000/30, 10)"); pg.wait_for_timeout(900)
    pg.evaluate("window.__s0 = __T(); window.__an = null; document.querySelector('.nav-logo').click()"); t = 0
    for want in ([float(x) for x in sys.argv[4].split(",")] if len(sys.argv) > 4 else (.5, .9, 1.4, 1.9, 2.5, 3.1, 4.4)):
        pg.evaluate(f"window.__an = null; __step(1000/30, {round((want - t) * 30)})"); t = want
        if want > 3.3: pass
        pg.screenshot(path=f'{elo}_{want:03.1f}.jpg', type='jpeg', quality=90, clip={'x': 0, 'y': 0, 'width': W, 'height': min(H, 1040)})
    print(json.dumps(er + pg.evaluate("window.__err || []")[:4]), pg.evaluate("document.documentElement.className").split()); b.close()
