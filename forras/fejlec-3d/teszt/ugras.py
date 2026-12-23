# képkockánkénti ugrás-kereső: a fejléc rajzvászna egyszínű háttéren, 30 kép/mp; kiírja, hol változik hirtelen a kép. python3 ugras.py <port> <szxm> <dpr> <ki.npz> [tól] [ig]
import sys, re, json, base64, numpy as np, cv2
from playwright.sync_api import sync_playwright
INIT = re.search(r'INIT = """(.*?)"""', open('/home/claude/munka/film.py').read(), re.S).group(1)
port, (W, H), dpr, ki = sys.argv[1], map(int, sys.argv[2].split('x')), float(sys.argv[3]), sys.argv[4]; ta = float(sys.argv[5]) if len(sys.argv) > 5 else 0; tb = float(sys.argv[6]) if len(sys.argv) > 6 else 58
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu', '--no-sandbox']); ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=dpr, is_mobile=H > W, has_touch=H > W, locale='hu-HU'); pg = ctx.new_page(); pg.add_init_script(INIT)
    pg.route('**/*', lambda r: r.abort() if ('127.0.0.1' not in r.request.url and r.request.url[:5] not in ('data:', 'blob:')) or '.mp4' in r.request.url else r.continue_())
    pg.goto(f'http://127.0.0.1:{port}/uj/index.html?nointro', wait_until='load'); pg.wait_for_function("document.documentElement.classList.contains('logo-anim')", timeout=30000, polling=100); pg.wait_for_timeout(2500)
    pg.evaluate("""() => { const c = document.getElementById('heroLogoFx'), k = document.createElement('canvas'); k.width = 960; k.height = Math.round(960 * c.height / c.width); const o = k.getContext('2d'); window.__kep = (n) => { const R = []; for (let i = 0; i < n; i++) { __step(1000 / 30, 1); o.fillStyle = '#5a7286'; o.fillRect(0, 0, k.width, k.height); o.drawImage(c, 0, 0, k.width, k.height); R.push(k.toDataURL('image/jpeg', .9).slice(23)); } return R; }; }""")
    t = 0
    if ta > 0:
        n = round(ta * 30)
        while n > 0: m = min(60, n); pg.evaluate(f"__step(1000/30, {m})"); n -= m
    J, D, el, B = [], [], None, 24; n = round((tb - ta) * 30)
    while n > 0:
        m = min(20, n)
        for x in pg.evaluate(f"__kep({m})"):
            r = base64.b64decode(x); J.append(r); im = cv2.imdecode(np.frombuffer(r, np.uint8), 1)
            if el is not None: d = cv2.absdiff(im, el).max(axis=2); h, w = d.shape; D.append(cv2.resize(d.astype(np.float32), (w // B, h // B), interpolation=cv2.INTER_AREA).astype(np.float16))
            el = im
        n -= m
    b.close()
import pickle; pickle.dump({'J': J, 'D': np.array(D), 'ta': ta}, open(ki, 'wb')); print(len(J), el.shape)
