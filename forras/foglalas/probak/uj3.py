"""További állapotok: apartman saját naptára, telt ház, „Mikor szabad?”, 16 fő, űrlap, kész oldal."""
import sys
from seged import *
from uj import ment
from uj2 import sor
from vegig import T, adatok
K='/home/claude/proba/kepek/'
def menj(g,mob,n):
    if mob: g.evaluate("(n)=>{const b=document.querySelector(`.zfb.on [data-scr=\"${n}\"]`); if(b) b.click()}",n); g.wait_for_timeout(300)
def futtat(b,mob,w,h,P):
    ki=[]
    def m(g,x): gorget(g,0) if not x.startswith('+') else None; x=x.strip('+'); ment(g,P+x); ki.append(P+x)
    def uj(eset=[],apt=None,url='uj/'): db.ir(eset); g=lap(b,mob,w=w,h=h,url=url); nyit(g,apt); g.evaluate("document.fonts.ready"); return g
    # a) apartman lapjáról (Dingi), majd a Kalóz saját naptára
    g=uj(apt='dingi'); m(g,'a1'); nap(g,'2027-06-10'); nap(g,'2027-06-14'); menj(g,mob,2); letszam(g,2); jovahagy(g); menj(g,mob,3); m(g,'a2')
    g.evaluate("document.querySelector('.zfb.on [data-goapt=\"kaloz\"]').click()"); g.wait_for_timeout(400); m(g,'a3'); menj(g,mob,2); m(g,'a4'); g.context.close()
    # b) telt ház
    g=uj(db.ESET['telt']); nap(g,'2027-07-06'); m(g,'b0'); nap(g,'2027-07-09'); menj(g,mob,2); letszam(g,6); jovahagy(g); menj(g,mob,3); g.wait_for_timeout(500); m(g,'+b1' if not mob else 'b1'); g.context.close()
    # c) „Mikor szabad?” doboz
    g=uj(db.ESET['kicsik']); nap(g,'2027-06-10'); nap(g,'2027-06-14'); menj(g,mob,2); letszam(g,4); jovahagy(g); menj(g,mob,3); g.evaluate("document.querySelector('.zfb.on .zbl-c .zbl-pick.ghost').click()"); g.wait_for_timeout(900); m(g,'+c1'); g.context.close()
    # d) 16 fő
    g=uj(); nap(g,'2027-06-10'); nap(g,'2027-06-14'); menj(g,mob,2); letszam(g,14,2); m(g,'d1'); jovahagy(g); menj(g,mob,3); g.wait_for_timeout(500); m(g,'+d2' if not mob else 'd2'); g.context.close()
    # e) űrlap és kész oldal (tesztfoglalás)
    g=uj(url=T); nap(g,'2027-06-10'); nap(g,'2027-06-14'); menj(g,mob,2); letszam(g,6); jovahagy(g); menj(g,mob,3); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(200); g.locator('.zfb-selbar [data-next]').click(); g.wait_for_timeout(300); m(g,'e1'); adatok(g); g.locator('.zfb.on button[type=submit]').click(); g.wait_for_selector('.zfb.on .dn-h',timeout=20000); g.wait_for_timeout(700); m(g,'e2'); g.context.close()
    return ki
if __name__=='__main__':
    with bongeszo() as b:
        v=sys.argv[1:] or ['gep','tel']
        if 'gep' in v: k=futtat(b,False,1440,900,'g3-'); sor(k[:4],'g3-1',.5); sor(k[4:8],'g3-2',.5); sor(k[8:],'g3-3',.5)
        if 'tel' in v: k=futtat(b,True,390,844,'t3-'); sor(k[:6],'t3-1',.44); sor(k[6:],'t3-2',.44)
    print('JS',JS_HIBA)
