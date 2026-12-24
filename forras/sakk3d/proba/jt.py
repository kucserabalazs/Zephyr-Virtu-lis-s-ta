"""a kész játék próbája virtuális órával. from jt import Jatek; j=Jatek(W,H,dpr,mobil,lep); j.fut(mp); j.kep('x.jpg')"""
import sys,json,time; sys.path.insert(0,'/home/claude/munka/web'); from lo import Lap, szerver
import os
GY=os.environ.get('SAKK_GY','/home/claude/zephyr-virtu-lis-s-ta/weboldal'); UT=os.environ.get('SAKK_UT','stegjatekok/index.html')
ELO='''(()=>{ let t=1000; const q=new Map(); let id=0; window.__rajzol=0; performance.now=()=>t; window.requestAnimationFrame=(f)=>{ q.set(++id,f); return id; }; window.cancelAnimationFrame=(i)=>q.delete(i);
 window.__ora=(ms)=>{ t+=ms; const L=[...q.values()]; q.clear(); L.forEach((f)=>{ try{ f(t); }catch(e){ console.error("raf "+e.stack); } }); }; window.__fut=(mp,lep=50)=>{ let n=Math.ceil(mp*1000/lep); while(n-->0) __ora(lep); return t; }; })();'''
class Jatek:
    def __init__(s,W=1280,H=800,dpr=1,mobil=False,lep=0,mentes=None,beall=None,nyelv=None):
        s.l=Lap(W,H,oldal=None,ki=GY,mobil=mobil,dpr=dpr); s.o=s.l.o; s.o.add_init_script(ELO); b={'harc':1,'hang':1}; b.update(beall or {}); b['lep']={'l':lep,'v':2}
        s.o.add_init_script("localStorage.setItem('zephyr-sakk-beall',JSON.stringify(Object.assign(%s,{lepT:Date.now()})));"%json.dumps(b)+("localStorage.setItem('zephyr-sakk',JSON.stringify(%s));"%json.dumps(mentes) if mentes else "")+("localStorage.setItem('zephyr-lang','%s');"%nyelv if nyelv else ""))
        s.o.goto('http://127.0.0.1:%d/%s?sakkteszt%s#jatek=chess'%(s.l.port,UT,('&lang='+nyelv) if nyelv else ''))
        s.o.wait_for_function("()=>window.__sakk")
    def var(s,mp=120):
        t0=time.time()
        while time.time()-t0<mp:
            s.o.evaluate("()=>__ora(16)"); 
            if s.o.evaluate("()=>window.__sakk&&__sakk.kesz"): break
            time.sleep(.1)
        else: print('NEM TÖLTÖTT BE')
        s.o.evaluate("()=>{ const v=__sakk.v; if(!v.__r){ v.__r=v.rajz.bind(v); v.rajz=()=>{ window.__rajzol++; v.kamera(); }; } }"); return time.time()-t0
    def fut(s,mp,lep=50): s.o.evaluate("([a,b])=>__fut(a,b)",[mp,lep])
    def kep(s,fn,q=88): s.o.evaluate("()=>{ __sakk.v&&__sakk.v.__r&&__sakk.v.__r(); }"); s.o.screenshot(path=fn,type='jpeg',quality=q)
    def js(s,k,*a): return s.o.evaluate(k,*a)
    def vege(s,n=8): s.l.ir(n,900); s.l.vege()
