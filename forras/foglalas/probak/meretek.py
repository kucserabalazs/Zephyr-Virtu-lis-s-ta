"""Képek minden előírt méretben: gép 1720×1380 és 1440×900, telefon 390×844, 375×667, 430×932 – a kezdőlapon és a 3D bejárásból."""
from seged import *
from nyelvek import KIL
from PIL import Image
K='/home/claude/proba/kepek/'
def sor(kepek,ki,m=1.0):
    l=[Image.open(K+k+'.png').convert('RGB') for k in kepek]; H=max(i.height for i in l); k=Image.new('RGB',(sum(i.width for i in l)+24*(len(l)-1),H),'#777'); x=0
    for i in l: k.paste(i,(x,0)); x+=i.width+24
    if m!=1: k=k.resize((int(k.width*m),int(k.height*m)),Image.LANCZOS)
    k.save(K+ki+'.png')
with bongeszo() as b:
    for url,hol in (('uj/','lap'),('virtualis-seta/','seta')):
        for w,h,mob in ((1720,1380,False),(1440,900,False),(390,844,True),(375,667,True),(430,932,True)):
            if hol=='seta' and (w,h) not in ((1440,900),(390,844)): continue
            n=f'm-{hol}-{w}'; db.ir([]); g=lap(b,mob,w=w,h=h,url=url); nyit(g); nap(g,'2027-06-10'); nap(g,'2027-06-14'); letszam(g,6); jovahagy(g); g.wait_for_timeout(500); g.mouse.move(3,3) if not mob else None
            kep(g,n+'-a',False); g.locator('[data-ofr]').first.click(); g.wait_for_timeout(350); g.mouse.move(3,3) if not mob else None; kep(g,n+'-b',False); print(n,g.evaluate(KIL)); g.context.close()
            db.ir(db.ESET['telt']); g=lap(b,mob,w=w,h=h,url=url); nyit(g); nap(g,'2027-07-06'); nap(g,'2027-07-09'); letszam(g,6); jovahagy(g); g.wait_for_timeout(500); g.mouse.move(3,3) if not mob else None; kep(g,n+'-c',False); print(n,'telt',g.evaluate(KIL)); g.context.close()
sor(['m-lap-1720-a','m-lap-1720-c'],'m-1720',.6); sor(['m-lap-375-a','m-lap-375-b','m-lap-375-c','m-lap-430-a','m-lap-430-b','m-lap-430-c'],'m-tel',.5); sor(['m-seta-390-a','m-seta-390-b','m-seta-390-c'],'m-seta-tel',.8)
print('JS',JS_HIBA)
