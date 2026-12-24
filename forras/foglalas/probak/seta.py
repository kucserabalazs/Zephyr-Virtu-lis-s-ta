from seged import *
from uj import ment
from uj2 import sor
with bongeszo() as b:
    db.ir([]); g=lap(b,False,url='virtualis-seta/'); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6); jovahagy(g); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(300); gorget(g,0); ment(g,'s-gep-1'); gorget(g,620); ment(g,'s-gep-2'); g.context.close()
    db.ir([]); g=lap(b,True,url='virtualis-seta/'); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); gorget(g,0); ment(g,'s-tel-1'); letszam(g,6); jovahagy(g,False); ment(g,'s-tel-2'); kepre(g,3); g.locator('[data-ofr]').first.click(); gorget(g,0); ment(g,'s-tel-3'); g.context.close()
    sor(['s-tel-1','s-tel-2','s-tel-3'],'s-tel',.6); sor(['s-gep-1','s-gep-2'],'s-gep',.68)
print(JS_HIBA)
