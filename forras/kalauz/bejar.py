# bejar.py [méretek…] – az új telefonos jegyzék teljes bejárása: minden apartman, helyiség, rekesz és tárgy, valódi koppintással; hibalista
import sys,time
from playwright.sync_api import sync_playwright
M=[a for a in sys.argv[1:] if 'x' in a] or ['390x664']; NY=[a[5:] for a in sys.argv[1:] if a.startswith('lang=')] or ['hu']; CSAK=[a[4:] for a in sys.argv[1:] if a.startswith('apt=')]
MER='''()=>{const g=(s)=>document.querySelector(s),r=(e)=>{const q=e.getBoundingClientRect();return[q.left,q.top,q.right,q.bottom]},H=document.documentElement,d=g('#dokk'),dt=Math.min(innerHeight,r(d)[1]),f=r(g('#fej'))[3],T=g('#targylap'),n=H.classList.contains('nezos'),k=H.classList.contains('kepes'),on=g('.racs .on');
 const c=on&&(on.querySelector('.c b')||on),j=g('#jelek .jel.on'),gy=[...document.querySelectorAll('#szingomb .kgomb')].filter(e=>e.offsetWidth).map(r);
 return{n,k,f,dt,tl:T.hidden?null:r(T),on:c?r(c):null,ond:on?r(on.querySelector('.d img')||on):null,jel:j&&getComputedStyle(j).visibility!=='hidden'?r(j):null,gy,sx:H.scrollWidth-innerWidth,y:scrollY,hash:location.hash,h:history.length,tlt:T.hidden?'':T.innerText}}'''
hiba=[]; db=0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for m in M:
        w,h=map(int,m.split('x'))
        for ny in NY:
            c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=True,is_mobile=True,locale='hu-HU',reduced_motion='reduce'); pg=c.new_page(); pg.on('pageerror',lambda e:hiba.append(('JS',str(e)[:200])))
            for apt in CSAK or ['korvett','dingi','fregatt','kaloz','schooner','kadett']:
                pg.goto('http://127.0.0.1:8101/felszereles/'+('?lang='+ny if ny!='hu' else '')+'#'+apt); pg.wait_for_timeout(1300); t0=time.time()
                sz=pg.evaluate('()=>[...document.querySelectorAll(".szobaracs a")].map(a=>a.getAttribute("href"))')
                q=pg.evaluate('''()=>{const dt=document.querySelector('#dokk').getBoundingClientRect().top;return[...document.querySelectorAll('.szobaracs a b')].map(e=>[e.textContent,Math.round(dt-e.getBoundingClientRect().bottom)]).filter(x=>x[1]<0)}''')
                if q: hiba.append((m,ny,apt,'kezdőlap: a gomb felirata a dokk alatt',q))
                for a in sz:
                    pg.evaluate('()=>window.scrollTo(0,0)'); hol=f'{m} {ny} {a}'
                    if pg.locator('.szobaracs').count(): pg.tap(f'.szobaracs a[href="{a}"]')
                    else: pg.tap(f'#szobasav a[href="{a}"]')
                    pg.wait_for_timeout(60); x=pg.evaluate(MER)
                    if x['hash']!=a: hiba.append((hol,'nem ide jutott',x['hash']))
                    if x['sx']>0: hiba.append((hol,'vízszintesen kilóg',x['sx']))
                    q=pg.evaluate('''()=>{const l=[...document.querySelectorAll('.rekesz')],dt=document.querySelector('#dokk').getBoundingClientRect().top;return{n:l.length,lent:l.map(e=>[e.innerText,Math.round(dt-e.getBoundingClientRect().bottom)]).filter(x=>x[1]<-4),vag:l.map(e=>e.querySelector('b')).filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.innerText),kis:Math.min(...l.map(e=>parseFloat(getComputedStyle(e.querySelector('b')).fontSize)))}}''')
                    if q['lent'] and h>=640: hiba.append((hol,'rekesz a képernyő alatt',q['lent']))
                    if q['vag']: hiba.append((hol,'levágott rekesznév',q['vag']))
                    if q['kis']<14: hiba.append((hol,'apró rekesznév',q['kis']))
                    for i in range(q['n']):
                        e=pg.locator(f'.rekesz[data-k="{i}"]')
                        if e.get_attribute('aria-expanded')!='true':
                            e.scroll_into_view_if_needed(); r0=e.bounding_box(); dt=pg.evaluate(MER)
                            if r0['y']+r0['height']/2>dt['dt']-2: pg.evaluate(f'()=>window.scrollBy(0,{r0["y"]+r0["height"]-dt["dt"]+20})')
                            if r0['y']<dt['f']: pg.evaluate(f'()=>window.scrollBy(0,{r0["y"]-dt["f"]-10})')
                            e.tap(); pg.wait_for_timeout(25)
                        v=pg.evaluate('''(i)=>{const e=document.querySelector(`.rekesz[data-k="${i}"]`),y=document.querySelector('#nyitott'),r=e.getBoundingClientRect(),q=y&&y.getBoundingClientRect(),dt=Math.min(innerHeight,document.querySelector('#dokk').getBoundingClientRect().top),f=document.querySelector('#fej').getBoundingClientRect().bottom;return{be:e.getAttribute('aria-expanded'),ny:!!y,t:r.top-f,b:q?q.bottom-dt:0,m:q?q.height:0,abl:dt-f,n:document.querySelectorAll('#nyitott a').length}}''',i)
                        if v['be']!='true' or not v['ny']: hiba.append((hol,'nem nyílt ki',i)); continue
                        if v['t']<-1: hiba.append((hol,i,'a rekesz felcsúszott',v['t']))
                        if v['b']>6 and v['t']>12: hiba.append((hol,i,'a polc alja nem látszik, pedig fent van hely',v))
                        db+=1
                        for t in range(v['n']):
                            L=pg.locator('#nyitott a').nth(t); hr=L.get_attribute('href')
                            if L.evaluate('(e)=>!!FELSZERELES.tetelek[e.dataset.j].lepesek'): continue
                            bb=L.bounding_box(); x=pg.evaluate(MER); ft=max(x['f'],x['tl'][3] if x['tl'] else 0)
                            if bb['y']<ft+4: pg.evaluate(f'()=>window.scrollBy(0,{bb["y"]-ft-12})')
                            elif bb['y']+bb['height']>x['dt']-4: pg.evaluate(f'()=>window.scrollBy(0,{min(bb["y"]+bb["height"]-x["dt"]+8,bb["y"]-ft-8)})')
                            h0=x['h']; elozo=x['n']; L.tap(); pg.wait_for_timeout(25); x=pg.evaluate(MER); db+=1
                            if not x['n'] or x['hash']!=hr: hiba.append((hol,hr,'nem nyílt meg',x['hash'],x['n'])); continue
                            if elozo and x['h']!=h0: hiba.append((hol,hr,'új előzmény keletkezett'))
                            
                            for _ in range(12):
                                if x['k'] and x['jel'] and abs((x['jel'][0]+x['jel'][2])/2)<3 and abs((x['jel'][1]+x['jel'][3])/2-x['f'])<3: pg.wait_for_timeout(60); x=pg.evaluate(MER)
                                else: break
                            ft=x['tl'][3]
                            if not x['on']: hiba.append((hol,hr,'nincs kijelölve')); continue
                            if x['on'][1]<ft-1 or x['on'][3]>x['dt']+1: hiba.append((hol,hr,'a kijelölt tárgy neve takarásban',[round(z) for z in x['on']],round(ft),round(x['dt'])))
                            elif x['ond'][1]<ft-22: hiba.append((hol,hr,'a rajz teteje takarásban',round(ft-x['ond'][1])))
                            if x['k']:
                                if not x['jel']: hiba.append((hol,hr,'nincs jelölő a képen'))
                                else:
                                    jx,jy=(x['jel'][0]+x['jel'][2])/2,(x['jel'][1]+x['jel'][3])/2
                                    if not(x['f']<jy-14 and jy+14<x['tl'][1]): hiba.append((hol,hr,'a jelölő nem látszik',round(jx),round(jy),round(x['f']),round(x['tl'][1])))
                                    if any(g[0]-6<jx<g[2]+6 and g[1]-6<jy<g[3]+6 for g in x['gy']): hiba.append((hol,hr,'gomb takarja a jelölőt',round(jx),round(jy)))
                                if x['tl'][1]-x['f']<100: hiba.append((hol,hr,'túl alacsony kép',round(x['tl'][1]-x['f'])))
                        if pg.evaluate('()=>document.documentElement.classList.contains("nezos")'):
                            pg.tap('#targylap .bz'); pg.wait_for_timeout(90)
                            if pg.evaluate('()=>document.documentElement.classList.contains("nezos")') or pg.evaluate('()=>location.hash')!=a: hiba.append((hol,i,'az X nem zárta be',pg.evaluate('()=>location.hash')))
                print(m,ny,apt,round(time.time()-t0),'mp, eddig',db,'lépés,',len(hiba),'hiba',flush=True)
            c.close()
    b.close()
from collections import Counter
print('ÖSSZESEN',db,'lépés,',len(hiba),'hiba'); print(Counter(next((y for y in x if isinstance(y,str) and ' ' in y and '#' not in y),'?') for x in hiba))
for x in hiba[:40]: print(x)
