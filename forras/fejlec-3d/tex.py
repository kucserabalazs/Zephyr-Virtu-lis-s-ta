# Festésminták (oldalnézeti vetítés) a böngésző vásznával, az oldal saját betűivel: python3 tex.py <minta.js> <kimeneti mappa>
import sys, base64
from playwright.sync_api import sync_playwright
js = open(sys.argv[1], encoding='utf-8').read(); ki = sys.argv[2]
F = 'http://127.0.0.1:8766/uj/fonts/'
html = f"""<!doctype html><meta charset=utf-8><style>
@font-face{{font-family:'Big Shoulders Display';font-weight:900;src:url({F}big-shoulders-display-latin-900-normal.woff2)}}
@font-face{{font-family:'Big Shoulders Ext';font-weight:900;src:url({F}big-shoulders-display-latin-ext-900-normal.woff2)}}
</style><body style="font-family:'Big Shoulders Display','Big Shoulders Ext';font-weight:900">ZEPHYR ŐÉ őé</body>"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-gpu', '--no-sandbox', '--disable-web-security']); pg = b.new_page()
    pg.goto('http://127.0.0.1:8766/uj/fonts/'); pg.set_content(html); pg.evaluate("Promise.all([document.fonts.load(\"900 20px 'Big Shoulders Display'\",'ZEPHYR'),document.fonts.load(\"900 20px 'Big Shoulders Ext'\",'Ő')]).then(()=>document.fonts.ready).then(()=>1)")
    r = pg.evaluate("(async () => { const KI = {}; const NAVY = '#0b2f5e', RED = '#e2483d'; const FONT = \"'Big Shoulders Display','Big Shoulders Ext',sans-serif\"; const vaszon = (nev, x0, z0, w, h, px, f) => { const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px); const g = c.getContext('2d'); g.scale(px, px); g.translate(-x0, z0 + h); f(g); KI[nev] = c.toDataURL('image/png'); }; " + js + "; return KI; })()")
    for k, v in r.items(): open(f'{ki}/{k}.png', 'wb').write(base64.b64decode(v.split(',')[1])); print(k, len(v))
    b.close()
