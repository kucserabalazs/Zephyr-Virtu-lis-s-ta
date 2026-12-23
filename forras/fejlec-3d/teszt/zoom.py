# egy meneten belül több időpont, mindegyikhez saját kivágás: python3 zoom.py <port> <szxm> <dpr> <elotag> "t:x,y,w,h;t:x,y,w,h;..."
import sys, json
from playwright.sync_api import sync_playwright
import re
src = open('/home/claude/munka/film.py').read(); INIT = re.search(r'INIT = """(.*?)"""', src, re.S).group(1)
port, size, dpr, elo = sys.argv[1], sys.argv[2], float(sys.argv[3]), sys.argv[4]
W, H = map(int, size.split('x')); jobs = []
for j in sys.argv[5].split(';'):
    t, c = j.split(':'); jobs.append((float(t), list(map(float, c.split(',')))))
jobs.sort(key=lambda q: q[0]); bg = sys.argv[6] if len(sys.argv) > 6 else ''
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
    mob = W <= 1024 or H > W
    ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=dpr, locale=__import__('os').environ.get('LOC','hu-HU'), is_mobile=mob, has_touch=mob); pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.add_init_script(INIT)
    pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url or r.request.url[:5] in ('data:', 'blob:') else r.abort())
    pg.goto(f'http://127.0.0.1:{port}/uj/index.html?nointro', wait_until='load')
    pg.wait_for_function("document.documentElement.classList.contains('logo-anim')", timeout=30000, polling=100)
    try: pg.wait_for_load_state('networkidle', timeout=8000)
    except Exception: pass
    pg.wait_for_timeout(700)
    if bg: pg.add_style_tag(content=f'.hero-media{{background:{bg}!important}} .hero-media>*{{visibility:hidden!important}}')
    pg.evaluate("__step(1000/30, 1)"); t = 0.0
    for k, (want, c) in enumerate(jobs):
        n = max(0, round((want - t) * 30))
        while n > 0: m = min(n, 60); pg.evaluate(f"__step(1000/30, {m})"); n -= m
        t = max(t, want)
        pg.screenshot(path=f'{elo}_{k:02d}_{want:05.1f}.png', clip={'x': c[0], 'y': c[1], 'width': c[2], 'height': c[3]})
    print(json.dumps(errs + pg.evaluate("window.__err || []")[:5])); b.close()
