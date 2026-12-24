"""Telefon nyitott képernyő-billentyűzettel: a látható rész csak a billentyűzet fölötti sáv (visualViewport utánozva) – a lista ott is látszik-e."""
from cim import *
import json
with bongeszo() as b:
    R=[]
    for w,h,lat in ((390,664,330),(375,553,258),(390,844,440)):
        db.ir([]); g=lap(b,True,url=T,w=w,h=h); urlap(g)
        g.evaluate("""(H)=>{const E=new EventTarget();Object.defineProperty(E,'height',{get:()=>H});Object.defineProperty(E,'offsetTop',{get:()=>0});Object.defineProperty(window,'visualViewport',{configurable:true,value:E})}""",lat)
        for m,t in (('bill_zip','76'),('bill_city','Bal'),('bill_addr','Kos')):
            if m=='bill_zip': ir(g,'bill_city','Pécs',var=1100); ir(g,'bill_zip','',var=200)
            if m!='bill_zip': g.locator('.zfb.on [name=bill_name]').click(); g.wait_for_timeout(350)
            if m=='bill_addr': ir(g,'bill_city','Pécs',var=1100); ir(g,'bill_zip','7621')
            ir(g,m,t,torol=m!='bill_zip')
            r=g.evaluate("""(H)=>{const s=document.querySelector('.zfb.on .zfb-sug'),i=document.activeElement.getBoundingClientRect(),b=document.querySelector('.zfb.on .zfb-body').getBoundingClientRect();if(!s)return null;const k=s.getBoundingClientRect();return {mezoTeteje:Math.round(i.top),bodyTeteje:Math.round(b.top),lista:[Math.round(k.top),Math.round(k.bottom)],lathatoAlja:H,elemek:s.children.length,jo:i.top>=b.top-1&&k.bottom<=H&&k.height>=100}}""",lat)
            R.append(bool(r and r['jo'])); print('✓' if r and r['jo'] else '✗',(w,h),'látható magasság',lat,m,t,r,flush=True)
            if (w,h)==(390,664) and m=='bill_addr': g.screenshot(path='kepek/cim-bill.png',clip=dict(x=0,y=0,width=w,height=lat))
        g.context.close()
    print(sum(R),'jó',len(R)-sum(R),'hibás',JS_HIBA)
