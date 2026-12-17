#!/usr/bin/env python3
"""GÉPI PRÓBAFOGLALÁS (40. pont) – minden módosítás után futtatandó, mielőtt Balázs megkapja a munkát.

Mit csinál:
  A kezdőoldalon (bemutató módban, szerver nélkül – valódi foglalás NEM jön létre, levél NEM megy ki) végigmegy egy foglaláson
  4 képernyőméreten: 1720×1380 (gép), 390×844, 375×667, 430×932 (telefon). Közben ellenőrzi:
    – a foglaló megnyílik, 4 lépés látszik, 6 apartmankártya van, mindegyik kiadón ott a „Mi van az apartmanban?” link;
    – időpont és apartman kijelölhető, az összesítő sáv megjelenik;
    – üres űrlap beküldésekor a hiba a mező alatt jelenik meg; kitöltve a „kész” oldal jön, rajta a „Foglalásom” doboz;
    – sehol nem lóg ki semmi oldalra, és nincs programhiba;
    – a foglaló képe minden állapotban megegyezik az elmentett mintaképpel (forras/tools/tesztek/mintakepek/).
  A séta és a játékoldal ugyanazt a közös foglalóprogramot használja: ott csak azt nézi, hogy megnyílik-e hiba nélkül (--gyors nélkül).

Használat (a tároló gyökeréből):
  python3 -I forras/tools/tesztek/probafoglalas.py              teljes próba, összevetés a mintaképekkel
  python3 -I forras/tools/tesztek/probafoglalas.py --uj-minta   a mintaképek újrakészítése (CSAK szándékos megjelenés-változás után!)
  python3 -I forras/tools/tesztek/probafoglalas.py --gyors      csak a kezdőoldal (a séta és a játékoldal kihagyva)
Kilépési kód: 0 = minden rendben, 1 = hiba. Eltérésnél a friss kép és a különbségkép a /tmp/probafoglalas/ mappába kerül.

A naptár a mai naptól függ, ezért a próba a böngésző óráját rögzíti (2027-05-20), így a képek minden nap ugyanazok.
Kell hozzá: playwright (python) + Google Chrome (/usr/bin/google-chrome), Pillow.
"""
import asyncio, functools, http.server, os, socketserver, sys, threading
from PIL import Image, ImageChops
from playwright.async_api import async_playwright

GYOKER = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
WEB = os.path.join(GYOKER, 'weboldal')
MINTA = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mintakepek')
KI = '/tmp/probafoglalas'
MERETEK = [(1720, 1380, 'gep-1720x1380'), (390, 844, 'tel-390x844'), (375, 667, 'tel-375x667'), (430, 932, 'tel-430x932')]
ORA = '2027-05-20T10:00:00'
TURES = 0.0005         # a képpontok legfeljebb 0,05%-a térhet el (a tiszta futások között 0 az eltérés; egy átírt felirat már ennél több)
UJ_MINTA = '--uj-minta' in sys.argv
GYORS = '--gyors' in sys.argv
CHROME = '/usr/bin/google-chrome'

eredm = {'jo': 0, 'hiba': []}


def ell(felt, mit):
    if felt:
        eredm['jo'] += 1
    else:
        eredm['hiba'].append(mit)
        print('      ✗ HIBA:', mit)


def kiszolgalo():
    """Saját, csendes fájlkiszolgáló a weboldal/ mappára, szabad kapun."""
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    socketserver.TCPServer.allow_reuse_address = True
    s = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(H, directory=WEB))
    s.daemon_threads = True
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s, s.server_address[1]


FAGYASZT = """() => {
  if (!document.getElementById('__fagy')) { const s = document.createElement('style'); s.id = '__fagy';
    s.textContent = '*, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }'; document.head.appendChild(s); }
  document.querySelectorAll('svg').forEach((s) => { try { s.pauseAnimations(); s.setCurrentTime(0); } catch (e) {} });
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
}"""


async def kep(pg, cimke, nev):
    """A foglaló kártyájának képe + összevetés a mintaképpel."""
    await pg.evaluate(FAGYASZT)
    await pg.wait_for_timeout(250)
    os.makedirs(KI, exist_ok=True)
    os.makedirs(MINTA, exist_ok=True)
    friss = os.path.join(KI, f'{cimke}-{nev}.png')
    await pg.locator('.zfb-bg + .zfb-card:has(> .zfb-hd .zfb-back)').screenshot(path=friss)
    minta = os.path.join(MINTA, f'{cimke}-{nev}.png')
    if UJ_MINTA or not os.path.exists(minta):
        Image.open(friss).convert('RGB').save(minta, optimize=False)
        print(f'      • mintakép elmentve: {cimke}-{nev}.png' + ('' if UJ_MINTA else '  (eddig nem volt)'))
        return
    a, b = Image.open(minta).convert('RGB'), Image.open(friss).convert('RGB')
    if a.size != b.size:
        ell(False, f'{cimke} / {nev}: a kép mérete megváltozott ({a.size[0]}×{a.size[1]} → {b.size[0]}×{b.size[1]})')
        return
    d = ImageChops.difference(a, b).convert('L').point(lambda v: 255 if v > 24 else 0)
    arany = sum(d.histogram()[255:]) / float(a.size[0] * a.size[1])
    if arany > TURES:
        d.save(os.path.join(KI, f'{cimke}-{nev}-KULONBSEG.png'))
    ell(arany <= TURES, f'{cimke} / {nev}: a kép {arany * 100:.2f}%-ban eltér a mintától (megengedett: {TURES * 100:.2f}%) – friss kép és különbség: {KI}/')


async def kilog(pg, cimke, nev):
    o = await pg.evaluate("""() => { const c = document.querySelector('.zfb-bg + .zfb-card:has(> .zfb-hd .zfb-back)'); const b = c ? c.querySelector('.zfb-body') || c : null;
      return [document.documentElement.scrollWidth - innerWidth, b ? b.scrollWidth - b.clientWidth : 0]; }""")
    ell(o[0] <= 0 and o[1] <= 1, f'{cimke} / {nev}: oldalra kilóg valami (oldal: {o[0]} képpont, foglaló: {o[1]} képpont)')


async def foglalas(br, port, W, H, cimke):
    tel = W < 700
    ctx = await br.new_context(viewport={'width': W, 'height': H}, locale='hu-HU', is_mobile=tel, has_touch=tel, reduced_motion='reduce', device_scale_factor=1)
    pg = await ctx.new_page()
    hibak = []
    pg.on('pageerror', lambda e: hibak.append(str(e)[:200]))
    await pg.clock.set_fixed_time(ORA)
    await pg.goto(f'http://127.0.0.1:{port}/uj/index.html', wait_until='load')
    await pg.wait_for_timeout(1500)
    await pg.evaluate("() => { try { localStorage.removeItem('zephyr-bk-draft'); sessionStorage.clear(); } catch (e) {} }")
    await pg.evaluate('() => ZephyrBooking.open({})')
    await pg.wait_for_timeout(2200)

    # 1. lépés – naptár és kártyák
    a = await pg.evaluate("""() => ({ nyitva: ZephyrBooking.isOpen(), lepes: document.querySelectorAll('.zfb-steps li').length, kartya: document.querySelectorAll('.zbl-c').length,
      jegyzek: document.querySelectorAll('.zbl-c [data-jegyzek]').length, nap: document.querySelectorAll('[data-day]:not([disabled])').length })""")
    ell(a['nyitva'], f'{cimke}: a foglaló nem nyílt meg')
    ell(a['lepes'] == 4, f"{cimke}: a lépésjelzőn {a['lepes']} lépés van (4 kell)")
    ell(a['kartya'] == 6, f"{cimke}: {a['kartya']} apartmankártya van (6 kell)")
    ell(a['jegyzek'] == 5, f"{cimke}: {a['jegyzek']} kártyán van „Mi van az apartmanban?” link (5 kell)")
    ell(a['nap'] >= 10, f"{cimke}: csak {a['nap']} választható nap van a naptárban")
    await kilog(pg, cimke, '1-naptar')
    await kep(pg, cimke, '1-naptar')

    # időpont + apartman
    napok = await pg.evaluate("() => [...document.querySelectorAll('[data-day]:not([disabled])')].map((x) => x.dataset.day)")
    await pg.evaluate("(d) => document.querySelector('[data-day=\"' + d + '\"]').click()", napok[4])
    await pg.wait_for_timeout(300)
    await pg.evaluate("(d) => document.querySelector('[data-day=\"' + d + '\"]').click()", napok[6])
    await pg.wait_for_timeout(1300)
    szabad = await pg.evaluate("() => { const c = [...document.querySelectorAll('.zbl-main[data-float]')].find((x) => !x.dataset.down); if (c) c.click(); return c ? c.dataset.float : null; }")
    await pg.wait_for_timeout(600)
    ell(bool(szabad), f'{cimke}: a kiválasztott időszakra nincs szabad apartman a bemutató adatokban')
    b = await pg.evaluate("""() => ({ kijelolt: document.querySelectorAll('.zbl-c.sel').length, sav: !!document.querySelector('.zfb-selbar.on'), tovabb: !!document.querySelector('[data-next="3"]') })""")
    ell(b['kijelolt'] == 1, f"{cimke}: {b['kijelolt']} apartman van kijelölve (1 kell)")
    ell(b['sav'] and b['tovabb'], f'{cimke}: nem jelent meg az összesítő sáv a „Tovább az adatokhoz” gombbal')
    await pg.evaluate("() => { const g = document.querySelector('.zbl'); if (g) g.scrollIntoView({ block: 'start' }); }")
    await kilog(pg, cimke, '2-apartman')
    await kep(pg, cimke, '2-apartman')

    # 3. lépés – űrlap: üresen beküldve hiba a mező alatt
    await pg.evaluate("() => document.querySelector('[data-next=\"3\"]').click()")
    await pg.wait_for_timeout(900)
    ell(await pg.evaluate("() => document.querySelectorAll('.zfb-form [name]').length >= 10"), f'{cimke}: az adatlap nem jelent meg')
    await pg.evaluate("() => { const b = (document.querySelector('.zfb-hd:has(.zfb-back) ~ .zfb-body')) || document.querySelector('.zfb-bg + .zfb-card:has(> .zfb-hd .zfb-back)'); b.scrollTop = 0; }")
    await kilog(pg, cimke, '3-adatlap')
    await kep(pg, cimke, '3-adatlap')
    await pg.evaluate("() => document.querySelector('.zfb-form button[type=\"submit\"]').click()")
    await pg.wait_for_timeout(600)
    h = await pg.evaluate("() => { const e = document.querySelector('.zfb-ferr'); return e ? e.textContent : ''; }")
    ell('nev' in h.lower() or 'nevét' in h, f'{cimke}: üres űrlapnál nem jelent meg hibaüzenet a név mező alatt (ez jött: „{h}”)')
    ell(not await pg.evaluate("() => !!document.querySelector('.zfb-done')"), f'{cimke}: üres űrlappal is továbbengedett')
    await kep(pg, cimke, '4-hiba')

    # kitöltés + beküldés → „kész” oldal
    for k, v in [('name', 'Próba Vendég'), ('phone', '+36 30 123 4567'), ('email', 'proba@example.com'), ('bill_zip', '8621'), ('bill_city', 'Zamárdi'), ('bill_addr', 'Próba utca 1.')]:
        await pg.evaluate("([k, v]) => { const e = document.querySelector('.zfb-form [name=\"' + k + '\"]'); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }", [k, v])
    ell(await pg.evaluate("() => document.querySelector('.zfb-form [name=\"bill_name\"]').value") == 'Próba Vendég', f'{cimke}: a számlázási név nem követte a nevet')
    await pg.evaluate("() => { const e = document.querySelector('.zfb-form [name=\"accept\"]'); if (!e.checked) e.click(); }")
    await pg.evaluate("() => document.querySelector('.zfb-form button[type=\"submit\"]').click()")
    await pg.wait_for_timeout(2000)
    c = await pg.evaluate("""() => ({ kesz: !!document.querySelector('.zfb-done'), lepes: document.querySelectorAll('.dn-sec .fz-way li').length, my: !!document.querySelector('.dn-two a.dn-b, .dn-two [data-fzdemo]'),
      jegyzek: document.querySelectorAll('.dn-two [data-jegyzek]').length, vazlat: (() => { try { return localStorage.getItem('zephyr-bk-draft'); } catch (e) { return null; } })() })""")
    ell(c['kesz'], f'{cimke}: a „kész” oldal nem jelent meg')
    ell(c['lepes'] == 3, f"{cimke}: a „Mi következik?” listában {c['lepes']} lépés van (3 kell)")
    ell(c['my'] and c['jegyzek'] == 1, f'{cimke}: a „kész” oldalon hiányzik a „Foglalásom” doboz vagy a jegyzék linkje')
    ell(not c['vazlat'], f'{cimke}: a félbehagyott foglalás mentése a beküldés után is megmaradt')
    await pg.evaluate("() => { const b = (document.querySelector('.zfb-hd:has(.zfb-back) ~ .zfb-body')) || document.querySelector('.zfb-bg + .zfb-card:has(> .zfb-hd .zfb-back)'); b.scrollTop = 0; }")
    await kilog(pg, cimke, '5-kesz')
    await kep(pg, cimke, '5-kesz')
    ell(not hibak, f'{cimke}: programhiba az oldalon: {hibak[:2]}')
    await ctx.close()


async def megnyilik(br, port, oldal):
    """A séta és a játékoldal: a közös foglaló megnyílik-e hiba nélkül."""
    ctx = await br.new_context(viewport={'width': 1720, 'height': 1380}, locale='hu-HU', reduced_motion='reduce')
    pg = await ctx.new_page()
    hibak = []
    pg.on('pageerror', lambda e: hibak.append(str(e)[:200]))
    await pg.goto(f'http://127.0.0.1:{port}/{oldal}/index.html', wait_until='load')
    await pg.wait_for_timeout(5000)
    await pg.evaluate('() => ZephyrBooking.open({})')
    await pg.wait_for_timeout(2500)
    a = await pg.evaluate("() => ({ nyitva: ZephyrBooking.isOpen(), kartya: document.querySelectorAll('.zbl-c').length, jegyzek: typeof ZephyrTour !== 'undefined' && typeof ZephyrTour.openInv === 'function' })")
    ell(a['nyitva'] and a['kartya'] == 6, f'{oldal}: a foglaló nem nyílt meg rendesen ({a})')
    ell(a['jegyzek'], f'{oldal}: a felszerelési jegyzék megnyitója (ZephyrTour.openInv) hiányzik')
    ell(not hibak, f'{oldal}: programhiba az oldalon: {hibak[:2]}')
    await ctx.close()


async def main():
    srv, port = kiszolgalo()
    print('Gépi próbafoglalás –', 'MINTAKÉPEK ÚJRAKÉSZÍTÉSE' if UJ_MINTA else 'összevetés a mintaképekkel')
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path=CHROME, args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--font-render-hinting=none'])
        for W, H, cimke in MERETEK:
            print(f'  {cimke}')
            try:
                await foglalas(br, port, W, H, cimke)
            except Exception as e:  # a próba maga akadt el: ez is hiba
                ell(False, f'{cimke}: a próba elakadt – {str(e)[:220]}')
        if not GYORS:
            for oldal in ('virtualis-seta',):
                print(f'  {oldal}')
                try:
                    await megnyilik(br, port, oldal)
                except Exception as e:
                    ell(False, f'{oldal}: a próba elakadt – {str(e)[:220]}')
        await br.close()
    srv.shutdown()
    n = len(eredm['hiba'])
    print(f"\nEREDMÉNY: {eredm['jo']} ellenőrzés rendben, {n} hiba")
    for h in eredm['hiba']:
        print('  ✗', h)
    sys.exit(1 if n else 0)


asyncio.run(main())
