"""A sétából nyitott foglalónál is ott vannak a kártyák; más nyelven a lábléc is rendben."""
from szepkep import *
from szepmeret import M,F
if __name__=='__main__':
    with bongeszo() as b:
        for mob in (False,True):
            try:
                db.ir([]); g=lap(b,mob,url='virtualis-seta/?noxr&teszt=67ea60f108d1ee9ca906'); g.wait_for_timeout(2500)
                nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,4,0); jovahagy(g); g.locator('.zfo [data-ofr]').first.click(); g.wait_for_timeout(300); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(300); adatok(g); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .fz',timeout=20000); g.locator('.zfb.on [data-fz="szep"]').click(); g.wait_for_timeout(900)
                for i in g.locator('.zfb.on .fz-szk img').all(): i.scroll_into_view_if_needed()
                g.wait_for_timeout(300); m=g.evaluate(M); print('✓' if len(m['k'])==3 and all(x['jo'] and not x['kilog'] for x in m['k']) and not m['oldalra'] else '✗','séta','telefon' if mob else 'gép',m)
                g.locator('.zfb.on .fz-szl').scroll_into_view_if_needed(); g.wait_for_timeout(300); g.screenshot(path=f"kepek/sz-seta-{'tel' if mob else 'gep'}.png")
            except Exception as e: print('✗ séta',mob,str(e)[:500].replace('\n',' ')); g.screenshot(path=f"kepek/sz-seta-hiba-{mob}.png")
            g.context.close()
        for ny in ('de','ar','zh'):
            g=lap(b,True,url=f'uj/?nointro&lang={ny}'); g.wait_for_timeout(1800); f=g.locator('footer .szep'); f.scroll_into_view_if_needed(); g.wait_for_timeout(900); m=g.evaluate(F); print(ny,g.evaluate("document.documentElement.lang+' '+(document.documentElement.dir||'')"),m,g.evaluate("document.querySelector('footer .szep').previousElementSibling.innerText")); f.screenshot(path=f'kepek/sz-lab-{ny}.png'); g.context.close()
    print(JS_HIBA)
