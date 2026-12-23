from seged import *
from uj import ment
K='/home/claude/proba/kepek/'
from PIL import Image
def sor(kepek,ki,m=1.0,r=20):
    l=[Image.open(K+k+'.png').convert('RGB') for k in kepek]; H=max(i.height for i in l); k=Image.new('RGB',(sum(i.width for i in l)+r*(len(l)-1),H),'#777'); x=0
    for i in l: k.paste(i,(x,0)); x+=i.width+r
    k=k.resize((int(k.width*m),int(k.height*m)),Image.LANCZOS); k.save(K+ki+'.png'); print(ki,k.size)
if __name__=='__main__':
    with bongeszo() as b:
        for w,h in ((390,664),(375,553),(430,932),(360,640)):
            n=f'v-{w}x{h}'; db.ir([]); g=lap(b,True,w=w,h=h); nyit(g); g.evaluate("document.fonts.ready"); nap(g,'2027-06-10'); gorget(g,0); nap(g,'2027-06-14'); gorget(g,0); ment(g,n+'-1'); g.locator('.zfb-selbar [data-scr="2"]').click(); ment(g,n+'-2a'); letszam(g,6); jovahagy(g,False); gorget(g,0); ment(g,n+"-2"); g.locator('.zfb-selbar [data-scr="3"]').click(); ment(g,n+'-3a'); g.locator('[data-ofr]').first.click(); gorget(g,0); ment(g,n+'-3'); g.context.close(); sor([n+x for x in ('-1','-2a','-2','-3a','-3')],n,.5)
    print(JS_HIBA)
