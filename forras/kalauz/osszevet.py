# osszevet.py – régi és új elrendezés: mennyit kell görgetni egy tárgyig (390x664), minden apartman, helyiség, tárgy
import json
from playwright.sync_api import sync_playwright
w,h=390,664
R='''(uj)=>{const dt=document.querySelector('#dokk').getBoundingClientRect().top,f=uj?document.querySelector('#fej').getBoundingClientRect().bottom:0,o=[];const l=uj?[...document.querySelectorAll('#nyitott a')]:[...document.querySelectorAll('#tartalom .dolog,#tartalom .mz')].filter(e=>/\\/\\w+\\/\\w+$/.test(e.getAttribute('href')||''));
for(const e of l){const q=(e.querySelector('.c b')||e.querySelector('b')||e).getBoundingClientRect();o.push([e.getAttribute('href'),Math.max(0,Math.round(q.bottom-dt))])}return o}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); ki={}
    for nev,U in (('régi','http://127.0.0.1:8102/regi-web/felszereles/'),('új','http://127.0.0.1:8101/felszereles/')):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,locale='hu-HU',reduced_motion='reduce'); pg=c.new_page(); pg.goto(U+'#korvett'); pg.wait_for_timeout(1800); D={}
        szobak=pg.evaluate('()=>Object.entries(FELSZERELES.apartmanok).flatMap(([i,a])=>Object.keys(a.kepek).map(x=>i+"/"+x))')
        for s in szobak:
            pg.evaluate('u=>{location.hash="#"+u}',s); pg.wait_for_timeout(200); pg.evaluate('()=>scrollTo(0,0)')
            if nev=='régi':
                for a,d in pg.evaluate(R,False): D.setdefault(a,d)
            else:
                n=pg.locator('.rekesz').count()
                for i in range(n):
                    pg.evaluate('()=>scrollTo(0,0)')
                    if pg.get_attribute(f'.rekesz[data-k="{i}"]','aria-expanded')!='true': pg.evaluate('i=>document.querySelector(`.rekesz[data-k="${i}"]`).click()',i); pg.wait_for_timeout(30)
                    for a,d in pg.evaluate(R,True): D.setdefault(a,d)
        v=list(D.values()); lat=564; ki[nev]=dict(targy=len(v),gorgetes_nelkul=sum(x==0 for x in v),atlag_px=round(sum(v)/len(v)),atlag_kepernyo=round(sum(v)/len(v)/lat,2),legtobb_kepernyo=round(max(v)/lat,2)); print(nev,ki[nev],flush=True); c.close()
    b.close()
