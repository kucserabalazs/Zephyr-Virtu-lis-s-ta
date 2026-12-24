import sys, json, re
from playwright.sync_api import sync_playwright
INIT = re.search(r'INIT = """(.*?)"""', open('/home/claude/munka/film.py').read(), re.S).group(1)
INIT += """;(() => { const P = CanvasRenderingContext2D.prototype; window.__db = {}; for (const f of ['drawImage','fill','stroke','fillRect','fillText','createLinearGradient','createRadialGradient','clip','putImageData','ellipse']) { const o = P[f]; P[f] = function () { window.__db[f] = (window.__db[f] || 0) + 1; return o.apply(this, arguments); }; } })();"""
W, H, dpr = int(sys.argv[1]), int(sys.argv[2]), float(sys.argv[3])
SZ = [(0, 6), (6, 16), (16, 24), (24, 30), (30, 38), (38, 45), (45, 50), (50, 57)]
with sync_playwright() as p:
    for port in (8766, 8767):
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu', '--no-sandbox']); ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=dpr, is_mobile=W < 700, has_touch=W < 700); pg = ctx.new_page(); pg.add_init_script(INIT)
        pg.route('**/*', lambda r: r.abort() if ('127.0.0.1' not in r.request.url and r.request.url[:5] not in ('data:', 'blob:')) or '.mp4' in r.request.url else r.continue_())
        pg.goto(f'http://127.0.0.1:{port}/uj/index.html?nointro', wait_until='load'); pg.wait_for_function("document.documentElement.classList.contains('logo-anim')", timeout=30000, polling=100); pg.wait_for_timeout(2500)
        t = 0; out = []
        for a, c in SZ:
            n = round((c - a) * 30); pg.evaluate("window.__db = {}"); ms = pg.evaluate(f"__step(1000/30, {n})"); d = pg.evaluate("window.__db"); out.append(f"{a}-{c}mp: {ms / n:.1f}ms [{sum(d.values()) // n} művelet, kép {d.get('drawImage', 0) // n}]")
        print(port, ' | '.join(out)); b.close()
