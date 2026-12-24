"""kilépés utáni hang: a kimenet valódi szintjét méri kilépés előtt és után, több kilépési helyzetben"""
import sys; sys.path.insert(0,'/home/claude/munka/web'); import lo
from playwright.sync_api import sync_playwright
import time, json
GY='/home/claude/zephyr-virtu-lis-s-ta/weboldal'; port=lo.szerver(GY)
MER='''(()=>{ const AC0=window.AudioContext; window.__AC=[]; const co=AudioNode.prototype.connect; window.AudioContext=class extends AC0{ constructor(...a){ super(...a); const an=this.createAnalyser(); an.fftSize=32768; co.call(an,super.destination); this.__an=an; __AC.push(this); } };
 AudioNode.prototype.connect=function(d,...r){ if(d instanceof AudioDestinationNode && this.context.__an && this!==this.context.__an) return co.call(this,this.context.__an,...r); return co.call(this,d,...r); };
 window.__szint=()=>__AC.map(a=>{ const b=new Float32Array(32768); a.__an.getFloatTimeDomainData(b); let s=0; for(const x of b) s+=x*x; return [a.state,+(Math.sqrt(s/b.length)*1000).toFixed(3)]; });
 const st=AudioScheduledSourceNode.prototype.start, sp=AudioScheduledSourceNode.prototype.stop; window.__el=new Set(); AudioScheduledSourceNode.prototype.start=function(...a){ __el.add(this); this.addEventListener('ended',()=>__el.delete(this)); return st.apply(this,a); }; AudioBufferSourceNode.prototype.start=function(...a){ __el.add(this); this.addEventListener('ended',()=>__el.delete(this)); return Object.getPrototypeOf(AudioBufferSourceNode.prototype).start.apply(this,a); }; })();'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=no-user-gesture-required','--disable-sync','--disable-background-networking','--no-first-run'])
    for eset in sys.argv[1].split(','):
        c=b.new_context(viewport={'width':360,'height':240}); o=c.new_page(); o.set_default_timeout(120000); o.add_init_script(MER+"localStorage.setItem('zephyr-sakk-beall',JSON.stringify({harc:1,hang:1,lep:{l:7,v:2},lepT:Date.now()}));"); hib=[]; o.on('pageerror',lambda e: hib.append(str(e)[:200]))
        o.goto('http://127.0.0.1:%d/stegjatekok/index.html?sakkteszt#jatek=chess'%port); o.wait_for_function("()=>window.__sakk")
        if eset!='toltes': o.wait_for_function("()=>window.__sakk.kesz",timeout=120000); time.sleep(3.0)
        else: time.sleep(1.2)
        print('érintés előtt',o.evaluate("()=>[__szint(),__el.size]")); o.mouse.click(200,120); time.sleep(3)
        if eset in('harc','sor'): o.evaluate("(e)=>{ if(e==='sor'){ __sakk.PR.sorozat=['p-n','k-q','r-r']; __sakk.PR.cs='w'; } __sakk.bemutat('k-q','w'); }",eset); time.sleep(6)
        if eset=='veszt': o.evaluate("()=>{ window.__r=__sakk.v; __sakk.v.R.forceContextLoss(); }"); o.wait_for_function("()=>__sakk.kesz&&__sakk.v!==window.__r",timeout=120000); time.sleep(4)
        if eset=='rejtett': o.evaluate("()=>{ Object.defineProperty(document,'hidden',{get:()=>true,configurable:true}); document.dispatchEvent(new Event('visibilitychange')); }"); time.sleep(3); print('háttérben',o.evaluate("()=>[__szint(),__el.size]")); o.evaluate("()=>{ Object.defineProperty(document,'hidden',{get:()=>false,configurable:true}); document.dispatchEvent(new Event('visibilitychange')); }"); time.sleep(3)
        if eset=='ujra':
            o.evaluate("()=>document.querySelector('.gm-vissza').click()"); time.sleep(.6); o.evaluate("()=>{ location.hash=''; }"); time.sleep(.2); o.evaluate("()=>{ const a=[...document.querySelectorAll('[data-jatek],[data-g],[data-game]')].find(q=>/chess/.test(q.outerHTML)); a&&a.click(); }"); time.sleep(1); print('újranyitva',o.evaluate("()=>[!!document.querySelector('.gm-wrap.on'),document.querySelector('.sakk-gl')&&document.querySelector('.sakk-gl').style.display,window.__sakk.kesz]")); time.sleep(4)
        e=o.evaluate("()=>[__szint(),__el.size]"); o.evaluate("()=>document.querySelector('.gm-vissza').click()"); r=[]
        for t in (1,3,6): time.sleep(t if t==1 else (2 if t==3 else 3)); r.append(o.evaluate("()=>[__szint(),__el.size]"))
        if eset=='toltes': time.sleep(18); r.append(o.evaluate("()=>[__szint(),__el.size,document.querySelectorAll('.sakk-gl').length,(document.querySelector('.sakk-gl')||{style:{}}).style.display]"))
        print(eset,'| előtte',e,'| utána 1,3,6 mp',r,hib,flush=True); c.close()
    b.close()
