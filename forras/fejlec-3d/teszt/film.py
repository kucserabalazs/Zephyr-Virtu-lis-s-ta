# A fejléc-jelenet léptetett órával: python3 film.py <port> <szel>x<mag> <dpr> <idok,vesszovel> <kimenet-elotag> [clip: x,y,w,h | hero]
import sys, json, time
from playwright.sync_api import sync_playwright
port, size, dpr, idok, elo = sys.argv[1], sys.argv[2], float(sys.argv[3]), [float(x) for x in sys.argv[4].split(',')], sys.argv[5]
clip = sys.argv[6] if len(sys.argv) > 6 else 'hero'
W, H = map(int, size.split('x'))
INIT = """(() => {
  let T = 0, id = 0; const q = new Map();
  performance.now = () => T;
  window.requestAnimationFrame = (cb) => { q.set(++id, cb); return id; };
  window.cancelAnimationFrame = (i) => { q.delete(i); };
  window.__step = (ms, n) => { const t0 = Date.now(); for (let k = 0; k < n; k++) { T += ms; if (window.__s0 == null && document.documentElement.classList.contains('logo-anim')) window.__s0 = T; if (window.__s0 != null) { if (!window.__an || T - window.__at > 900) { window.__an = document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.hero-cta')); window.__at = T; } window.__an.forEach((a) => { a.pause(); a.currentTime = T - window.__s0; }); } const c = [...q.values()]; q.clear(); for (const f of c) { try { f(T); } catch (e) { (window.__err = window.__err || []).push(String(e && e.stack || e)); } } } return Date.now() - t0; };
  window.__T = () => T;
})();"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'])
    mob = W <= 1024 or H > W
    ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=dpr, locale=__import__('os').environ.get('LOC','hu-HU'), is_mobile=mob, has_touch=mob)
    pg = ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
    pg.add_init_script(INIT)
    pg.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith('data:') or r.request.url.startswith('blob:') else r.abort())
    pg.goto(f'http://127.0.0.1:{port}/uj/index.html?nointro', wait_until='load')
    pg.wait_for_function("document.documentElement.classList.contains('logo-anim')", timeout=30000, polling=100)
    try: pg.wait_for_load_state('networkidle', timeout=8000)
    except Exception: pass
    pg.wait_for_timeout(700)
    pg.evaluate("document.fonts.ready")
    pg.evaluate("__step(1000/30, 1)")
    t = 0.0; ms = 0; n_all = 0
    for want in idok:
        n = max(0, round((want - t) * 30))
        while n > 0:
            m = min(n, 60); ms += pg.evaluate(f"__step(1000/30, {m})"); n -= m; n_all += m
        t = want
        hr = pg.evaluate("(() => { const r = document.querySelector('.hero').getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; })()")
        if clip == 'hero': c = {'x': 0, 'y': 0, 'width': W, 'height': min(H, hr[1] + hr[3])}
        else: x, y, w, h = map(float, clip.split(',')); c = {'x': x, 'y': y, 'width': w, 'height': h}
        pg.screenshot(path=f'{elo}_{want:05.1f}.jpg', type='jpeg', quality=92, clip=c)
    e2 = pg.evaluate("window.__err || []")
    print(json.dumps({'hibak': errs + e2[:5], 'kepkocka_ms': round(ms / max(1, n_all), 2), 'kockak': n_all}))
    b.close()
