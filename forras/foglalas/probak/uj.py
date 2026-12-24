"""Az új kinézet képei: gép (1440x900, 1720x1380) és telefon (390x844, 390x664), képernyőnként."""
import sys
from seged import *
K='/home/claude/proba/kepek/'
def ment(g,n): g.wait_for_timeout(350); g.screenshot(path=K+n+'.png')
def gep(b,w=1440,h=900,n='uj-gep'):
    db.ir([]); g=lap(b,False,w=w,h=h); nyit(g); g.evaluate("document.fonts.ready"); ment(g,n+'-0')
    nap(g,'2027-06-10'); nap(g,'2027-06-14'); ment(g,n+'-1'); letszam(g,6); jovahagy(g); g.wait_for_timeout(600); g.mouse.move(3,3); ment(g,n+'-2'); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(300); g.mouse.move(3,3); gorget(g,0); ment(g,n+'-3'); print(hosszu(g,n+'-h')); g.context.close()
def tel(b,w=390,h=844,n='uj-tel'):
    db.ir([]); g=lap(b,True,w=w,h=h); nyit(g); g.evaluate("document.fonts.ready"); ment(g,n+'-0')
    nap(g,'2027-06-10'); nap(g,'2027-06-14'); ment(g,n+'-1'); g.locator('.zfb-selbar [data-scr="2"]').click(); ment(g,n+'-2a'); letszam(g,6); jovahagy(g,False); ment(g,n+'-2'); g.locator('.zfb-selbar [data-scr="3"]').click(); ment(g,n+'-3a'); g.locator('[data-ofr]').first.click(); ment(g,n+'-3'); g.context.close()
if __name__=='__main__':
    with bongeszo() as b:
        m=sys.argv[1:] or ['gep','tel']
        if 'gep' in m: gep(b)
        if 'nagy' in m: gep(b,1720,1380,'uj-nagy')
        if 'tel' in m: tel(b)
        if 'kicsi' in m: tel(b,390,664,'uj-kicsi')
    print('JS',JS_HIBA)
