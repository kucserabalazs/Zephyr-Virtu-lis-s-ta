"""újranyitás: kilépés -> azonnal vissza -> 26 mp játék közben megmarad-e a világ; kétszeri gyors ki-be; környezetvesztés újranyitás után; a végén csend"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); sys.argv=['x','']; src=open('/home/claude/munka/proba/p_hang.py').read(); exec(src[:src.index('with sync_playwright')])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=no-user-gesture-required','--disable-sync','--disable-background-networking','--no-first-run'])
    c=b.new_context(viewport={'width':360,'height':240}); o=c.new_page(); o.set_default_timeout(120000); o.add_init_script(MER+"localStorage.setItem('zephyr-sakk-beall',JSON.stringify({harc:1,hang:1,lep:{l:7,v:2},lepT:Date.now()}));"); hib=[]; o.on('pageerror',lambda e: hib.append(str(e)[:300]))
    o.goto('http://127.0.0.1:%d/stegjatekok/index.html?sakkteszt#jatek=chess'%port); o.wait_for_function("()=>window.__sakk&&window.__sakk.kesz"); time.sleep(2); o.mouse.click(200,120); time.sleep(1)
    ki=lambda: o.evaluate("()=>document.querySelector('.gm-vissza').click()"); be=lambda: o.evaluate("()=>{ window.__regi=window.__sakk; document.querySelector('[data-gm=chess]').click(); }"); st=lambda: o.evaluate("()=>[__sakk.kesz,__sakk!==window.__regi,document.querySelectorAll('.sakk-gl').length,(document.querySelector('.sakk-gl')||{style:{}}).style.display,__szint(),__el.size]")
    ki(); time.sleep(1.0); be(); o.wait_for_function("()=>window.__sakk!==window.__regi&&window.__sakk.kesz"); time.sleep(3); print('újranyitva',st())
    time.sleep(24); print('27 mp múlva',st())
    ki(); time.sleep(.4); be(); time.sleep(.15); ki(); time.sleep(.4); be(); o.wait_for_function("()=>window.__sakk!==window.__regi&&window.__sakk.kesz"); time.sleep(24); print('gyors ki-be után 24 mp',st())
    o.evaluate("()=>{ window.__v0=__sakk.v; __sakk.v.R.forceContextLoss(); }"); o.wait_for_function("()=>__sakk.kesz&&__sakk.v!==window.__v0"); time.sleep(3); print('újraépült',st())
    ki(); time.sleep(4); print('kilépve',st()); time.sleep(19); print('23 mp múlva',o.evaluate("()=>[document.querySelectorAll('.sakk-gl').length,__szint(),__el.size]"),hib); b.close()
