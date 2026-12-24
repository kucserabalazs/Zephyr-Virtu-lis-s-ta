# kezel.py [méret] – a kezelés végigpróbálása valódi koppintásokkal, élő mozgásokkal
import sys
from playwright.sync_api import sync_playwright
w,h=map(int,(sys.argv[1] if len(sys.argv)>1 else '390x664').split('x')); jo=0; rossz=[]
def ell(nev,x,*t):
    global jo
    if x: jo+=1
    else: rossz.append((nev,*t)); print('  ROSSZ',nev,*t)
A='''()=>{const g=s=>document.querySelector(s),H=document.documentElement,r=e=>e&&e.getBoundingClientRect(),ny=g('#nyitott'),on=g('.racs .on'),T=g('#targylap'),be=g('.rekesz[aria-expanded=true]');return{hash:location.hash,hossz:history.length,zk:(history.state||{}).zk,y:Math.round(scrollY),nezos:H.classList.contains('nezos'),kepes:H.classList.contains('kepes'),nagy:H.classList.contains('nagyszin'),nyitva:be?be.innerText:null,ny:ny?[Math.round(r(ny).top),Math.round(r(ny).bottom)]:null,on:on?on.innerText.replace(/\\u00ad/g,''):null,tl:T.hidden?null:T.innerText.replace(/\\n+/g,' / '),fej:Math.round(r(g('#fej')).bottom),dokk:Math.round(r(g('#dokk')).top),szoba:(g('#szobasav [aria-current]')||{}).innerText,cim:document.title,lap:H.dataset.lap}}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=True,is_mobile=True,locale='hu-HU'); pg=c.new_page(); er=[]; pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    v=lambda ms=700:pg.wait_for_timeout(ms); a=lambda:pg.evaluate(A)
    pg.goto('http://127.0.0.1:8101/felszereles/#korvett'); v(1500)
    pg.tap('.szobaracs a:nth-child(2)'); v(); x=a(); ell('csempe → Nappali',x['hash']=='#korvett/nappali' and x['szoba']=='Nappali' and x['y']==0,x)
    pg.tap('#szobasav a:nth-child(1)'); v(); x=a(); ell('sáv → Konyha',x['hash']=='#korvett/konyha' and x['szoba']=='Konyha' and x['y']==0,x); alap=x['hossz']
    pg.tap('.rekesz[data-k="2"]'); v(); x=a(); ell('rekesz nyílik',x['nyitva']=='A fiókokban' and x['ny'][0]>=x['fej'] and x['hossz']==alap,x)
    pg.tap('.rekesz[data-k="3"]'); v(); x=a(); ell('szomszéd rekesz',x['nyitva']=='Terítéshez',x)
    pg.tap('.rekesz[data-k="3"]'); v(); x=a(); ell('ugyanaz becsukja',x['nyitva'] is None and x['ny'] is None,x)
    pg.tap('.rekesz[data-k="2"]'); v(); pg.tap('#nyitott [data-j="tray"]'); v(900); x=a(); ell('tárgy',x['nezos'] and x['kepes'] and x['on']=='Műanyag tálca' and 'Középső fiók' in x['tl'] and x['hossz']==alap+1,x); y1=x['y']
    pg.tap('#nyitott [data-j="cuttingboard"]'); v(900); x=a(); ell('másik tárgy, új előzmény nélkül',x['on']=='Vágódeszka' and x['hossz']==alap+1 and x['nezos'],x)
    pg.tap('#kinagyit'); v(); x=a(); ell('kép nagyban',x['nagy'],x); pg.screenshot(path='/tmp/kz1.png'); pg.tap('#kinagyit'); v(); x=a(); ell('vissza a tárgyhoz',not x['nagy'] and x['nezos'] and x['on']=='Vágódeszka',x); pg.screenshot(path='/tmp/kz2.png')
    pg.tap('#targylap .bz'); v(); x=a(); ell('X bezárja',not x['nezos'] and x['hash']=='#korvett/konyha' and x['nyitva']=='A fiókokban' and x['ny'] and x['ny'][0]<x['dokk'] and x['ny'][1]>x['fej'] and x['zk']==2,x); pg.screenshot(path='/tmp/kz3.png')
    pg.tap('#nyitott [data-j="cuttingboard"]'); v(); pg.tap('#nyitott [data-j="cuttingboard"]'); v(); x=a(); ell('ugyanarra koppintva bezárul',not x['nezos'] and x['hash']=='#korvett/konyha' and x['zk']==2,x)
    # tárgy nézetből másik rekesz
    pg.tap('#nyitott [data-j="cuttingboard"]'); v(); pg.evaluate('()=>{const e=document.querySelector(\'.rekesz[data-k="4"]\'),q=e.getBoundingClientRect(),d=document.querySelector("#dokk").getBoundingClientRect().top;if(q.bottom>d)scrollBy(0,q.bottom-d+20)}'); v(300); pg.tap('.rekesz[data-k="4"]'); v(900); x=a(); ell('tárgy nézetből másik rekesz',not x['nezos'] and x['nyitva']=='Főzéshez' and x['hash']=='#korvett/konyha' and x['ny'][0]<x['dokk'] and x['zk']==2,x); pg.screenshot(path='/tmp/kz4.png')
    pg.go_back(); v(900); x=a(); ell('böngésző vissza → előző helyiség',x['hash']=='#korvett/nappali',x)
    pg.go_back(); v(900); x=a(); ell('böngésző vissza → kezdőlap',x['hash']=='#korvett' and x['lap']=='kezdo',x)
    pg.go_forward(); v(500); pg.go_forward(); v(900); x=a(); ell('előre → Konyha, nyitva ami volt',x['hash']=='#korvett/konyha' and x['nyitva']=='Főzéshez',x)
    # készülék oldala és vissza
    pg.evaluate('()=>scrollTo(0,0)'); v(200); pg.tap('.rekesz[data-k="0"]'); v(); pg.tap('#nyitott [data-j="coffee"]'); v(1000); x=a(); ell('kávéfőző használata',x['hash']=='#korvett/konyha/coffee' and not x['nezos'] and x['szoba']=='Konyha' and x['y']==0,x)
    pg.go_back(); v(900); x=a(); ell('vissza a konyhába, a Gépek nyitva',x['hash']=='#korvett/konyha' and x['nyitva']=='Gépek',x)
    # kereső a helyiségből
    pg.evaluate('()=>scrollTo(0,0)'); v(200); pg.tap('#nagyito2'); v(800); x=a(); ell('nagyító → kereső a kezdőlapon',x['lap']=='kezdo' and pg.evaluate('()=>document.activeElement.id')=='keres',x); pg.keyboard.type('hajsz'); v(500); t=pg.locator('#talalat .sor').first; ell('van találat','Hajszárító' in t.inner_text(),t.inner_text()); t.tap(); v(1100); x=a(); ell('találat → tárgy',x['hash']=='#korvett/furdo/hairdryer' and x['nezos'] and x['on']=='Hajszárító' and x['nyitva'],x); pg.screenshot(path='/tmp/kz5.png')
    pg.tap('#targylap .bz'); v(800); x=a(); ell('X → a fürdő',x['hash']=='#korvett/furdo' and not x['nezos'],x)
    pg.tap('#dokk a[data-a=""]'); v(800); pg.evaluate('()=>document.querySelector("#otthon .polc").scrollIntoView({block:"center"})'); v(500); y=a()['y']; pg.tap('#otthon .dolog[data-j="corkscrew"]'); v(1100); x=a(); ell('„Hol találom?” → dugóhúzó',x['nezos'] and x['on']=='Dugóhúzó',x); pg.screenshot(path='/tmp/kz6.png')
    pg.go_back(); v(900); x=a(); ell('vissza a kezdőlap ugyanazon pontjára',x['lap']=='kezdo' and abs(x['y']-y)<8,x,y)
    # dokk → jegyzék az utolsó helyiség
    pg.tap('#dokk a[data-a="haz"]'); v(700); x=a(); ell('A ház',x['lap']=='haz' and x['szoba'] is not None or x['lap']=='haz',x); pg.tap('#dokk a[data-a="jegyzek"]'); v(900); x=a(); ell('Jegyzék az utoljára nézett helyiséggel',x['hash']=='#korvett/konyha',x)
    # elforgatás a tárgy nézetben
    if a()['nyitva']!='A fiókokban': pg.evaluate('()=>scrollTo(0,0)'); pg.tap('.rekesz[data-k="2"]'); v()
    pg.tap('#nyitott [data-j="tray"]'); v(); pg.set_viewport_size({'width':h+180,'height':w}); v(1200); x=a(); ell('fekvő',pg.evaluate('()=>document.documentElement.dataset.elrendezes')=='szeles' and x['tl'] is None,x); pg.screenshot(path='/tmp/kz7.png'); pg.set_viewport_size({'width':w,'height':h}); v(1200); x=a(); ell('vissza állóba',x['nezos'] and x['on']=='Műanyag tálca',x); pg.screenshot(path='/tmp/kz8.png')
    pg.tap('#aptvalt'); v(800); ell('apartmanválasztó',pg.evaluate('()=>!document.querySelector("#valaszto").hidden&&document.querySelector("#targylap").hidden&&!document.documentElement.classList.contains("szobas")')); pg.screenshot(path='/tmp/kz9.png'); pg.tap('#valaszto a[href="#kaloz"]'); v(1200); x=a(); ell('másik apartman',x['hash']=='#kaloz',x); pg.tap('.szobaracs a:nth-child(3)'); v(900); x=a(); ell('Kalóz fürdő',x['hash']=='#kaloz/furdo' and x['szoba']=='Fürdő',x)
    if er: rossz.append(('JS-hiba',er))
    b.close()
print(f'{w}x{h}: {jo} jó, {len(rossz)} rossz')
