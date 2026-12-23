"""Közös segéd a foglaló próbáihoz (Playwright, helyi kiszolgáló)."""
import re, sys, os, contextlib
sys.path.insert(0,'/home/claude/proba')
from playwright.sync_api import sync_playwright
import db
PORT=8124 if os.environ.get('KISZ') else 8123   # KISZ=2: második, külön adatú kiszolgáló párhuzamos próbákhoz
B=f'http://127.0.0.1:{PORT}/'
JS_HIBA=[]
def szerver():
    import socket,subprocess,time
    k=socket.socket(); r=k.connect_ex(('127.0.0.1',PORT)); k.close()
    if r: subprocess.run(["/home/claude/proba/srv.sh"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,stdin=subprocess.DEVNULL); time.sleep(.6)
@contextlib.contextmanager
def bongeszo():
    szerver()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        try: yield b
        finally: b.close()
def lap(b, mob=False, lang=None, w=None, h=None, url='uj/'):
    c=b.new_context(viewport=dict(width=w or (390 if mob else 1440),height=h or (844 if mob else 900)),locale='hu-HU',reduced_motion='reduce',is_mobile=mob,has_touch=mob,device_scale_factor=2 if mob else 1)
    # a külső hálózat (térkép, videó) a próbához nem kell
    c.route(re.compile(r'^https?://(?!127\.0\.0\.1)'), lambda r: r.abort())
    c.route(re.compile(r'\.(mp4|webm)(\?|$)'), lambda r: r.abort())
    if lang: c.add_init_script(f"try{{localStorage.setItem('zephyr-lang','{lang}')}}catch(e){{}}")
    g=c.new_page(); g.set_default_timeout(12000)
    g.on('pageerror', lambda e: JS_HIBA.append(str(e)[:300]))
    g.goto(B+url, wait_until='domcontentloaded'); g.wait_for_function('window.ZephyrBooking && window.ZI18N')
    return g
def nyit(g, apt=None):
    g.evaluate("(a)=>ZephyrBooking.open(a?{apt:a}:{})", apt); g.wait_for_selector('.zfb-month'); g.wait_for_timeout(250)
def tel(g): return g.viewport_size['width']<=700
def lepes(g): return tuple(int(x or 0) for x in g.evaluate("(()=>{const e=document.querySelector('.zfb.on').dataset; return [e.step,e.scr]})()"))
def kepre(g, n):
    """telefonon a kívánt képernyőre lép – úgy, ahogy a vendég: az alsó gombbal előre, a fejléc ‹ gombjával vissza"""
    if not tel(g): return
    for _ in range(6):
        st,sc=lepes(g)
        if st>2 or sc==n: return
        if sc>n: g.locator('.zfb.on .zfb-back').click()
        else:
            b=g.locator(f'.zfb.on .zfb-selbar [data-scr="{sc+1}"]')
            if not b.count(): return
            b.first.click()
        g.wait_for_timeout(150)
def nap(g, d):
    kepre(g,1)
    for _ in range(16):
        x=g.locator(f'.zfb-d[data-day="{d}"]')
        if x.count(): x.first.click(); g.wait_for_timeout(120); return
        first=g.locator('.zfb-d[data-day]').first.get_attribute('data-day')
        g.locator(f'.zfb-mnav button[data-m="{1 if d>first else -1}"]').click(); g.wait_for_timeout(80)
    raise Exception('nincs ilyen nap: '+d)
def letszam(g, felnott, gyermek=0):
    """a + / − gombokkal; visszaadja, meddig jutott"""
    kepre(g,2)
    for k,cel in (('adults',felnott),('children',gyermek)):
        for _ in range(40):
            v=int(g.locator(f'.zfb-step:has([data-st="{k}"]) output').first.inner_text())
            if v==cel: break
            b=g.locator(f'[data-st="{k}"][data-v="{1 if cel>v else -1}"]').first
            if b.is_disabled(): break
            b.click(); g.wait_for_timeout(25)
            if int(g.locator(f'.zfb-step:has([data-st="{k}"]) output').first.inner_text())==v: break
    return tuple(int(g.locator(f'.zfb-step:has([data-st="{k}"]) output').first.inner_text()) for k in ('adults','children'))
def jovahagy(g, tovabb=True):
    kepre(g,2); g.locator('.zfb.on [data-paxok]').first.click(); g.wait_for_timeout(450)
    if tovabb: kepre(g,3); g.wait_for_timeout(150)
def szoveg(g): return re.sub(r'\n+',' | ', g.locator('.zfb.on .zfb-body').inner_text())
def kep(g, n, teljes=True):
    os.makedirs('/home/claude/proba/kepek',exist_ok=True); p=f'/home/claude/proba/kepek/{n}.png'
    if teljes:   # a foglaló belső görgetésű: a teljes tartalom egy képen
        h=g.evaluate("document.querySelector('.zfb.on .zfb-body').scrollHeight + document.querySelector('.zfb.on .zfb-body').getBoundingClientRect().top + 60")
        vs=g.viewport_size; g.set_viewport_size(dict(width=vs['width'],height=int(min(6000,max(vs['height'],h))))); g.wait_for_timeout(350); g.screenshot(path=p); g.set_viewport_size(vs); g.wait_for_timeout(80)
    else: g.screenshot(path=p)
    return p
def gorget(g, y): g.evaluate("(y)=>{const b=document.querySelector('.zfb.on .zfb-body'); b.style.scrollBehavior='auto'; b.scrollTop=y;}", y); g.wait_for_timeout(150)
def hosszu(g, n, csak=None):
    """a teljes tartalom egy képen: a görgetett részletek egymás alá fűzve (a fejléc csak egyszer)"""
    from PIL import Image
    import io
    r=g.evaluate("(()=>{const b=document.querySelector('.zfb.on .zfb-body'),q=b.getBoundingClientRect();return [q.left,q.top,q.width,q.height,b.scrollHeight,b.clientHeight]})()")
    L,T,W,H,SH,CH=r; s=g.evaluate('devicePixelRatio'); ys=list(range(0,max(1,int(SH-CH)+1),int(CH))) ; 
    if ys[-1]+CH<SH-1: ys.append(int(SH-CH))
    ki=Image.new('RGB',(int(W*s),int(SH*s)),'white')
    for y in ys:
        gorget(g,y); im=Image.open(io.BytesIO(g.screenshot(clip=dict(x=L,y=T,width=W,height=H)))); ki.paste(im,(0,int(y*s)))
    if csak: ki=ki.crop((0,int(csak[0]*s),ki.width,int(min(SH,csak[1])*s)))
    os.makedirs('/home/claude/proba/kepek',exist_ok=True); ki.save(f'/home/claude/proba/kepek/{n}.png'); return ki.size
