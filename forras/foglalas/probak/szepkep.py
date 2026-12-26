"""A fizetés SZÉP-kártyás része és a lábléc jelvényei – képek gépen és telefonon."""
from vegig import *
import sys
JEL=sys.argv[1] if len(sys.argv)>1 else 'regi'
def kesz(b,mob,url=T):
    db.ir([]); g=lap(b,mob,url=url); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,4,0); jovahagy(g); g.locator('.zfo [data-ofr]').first.click(); g.wait_for_timeout(300); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(300); adatok(g); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .fz',timeout=20000); g.wait_for_timeout(500); return g
if __name__=='__main__':
    with bongeszo() as b:
        for mob in (False,True):
            n='tel' if mob else 'gep'; g=kesz(b,mob); g.evaluate("document.querySelector('.zfb.on .fz').scrollIntoView({block:'start',behavior:'instant'})"); g.wait_for_timeout(400); g.screenshot(path=f'kepek/sz-{JEL}-{n}-zart.png')
            g.locator('.zfb.on [data-fz="szep"]').click(); g.wait_for_timeout(500); hosszu(g,f'sz-{JEL}-{n}-nyitva'); print(n,g.evaluate("document.querySelector('.zfb.on .fz').getBoundingClientRect().width")); g.context.close()
            g=lap(b,mob,url='uj/?nointro'); g.wait_for_timeout(1200); f=g.locator('footer .szep'); f.scroll_into_view_if_needed(); g.wait_for_timeout(700); g.screenshot(path=f'kepek/sz-{JEL}-{n}-lablec.png'); print(f.bounding_box()); g.context.close()
    print(JS_HIBA)
