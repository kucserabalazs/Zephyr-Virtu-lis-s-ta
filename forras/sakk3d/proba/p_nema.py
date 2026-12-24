"""érintés előtt teljes csend? (lekérdezés nélkül: a lap maga írja ki az állapotát)"""
import sys; sys.argv=['x','']; src=open('/home/claude/munka/proba/p_hang.py').read(); exec(src[:src.index('with sync_playwright')])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--autoplay-policy=no-user-gesture-required','--disable-sync','--disable-background-networking','--no-first-run'])
    c=b.new_context(viewport={'width':360,'height':240}); o=c.new_page(); L=[]; o.on('console',lambda m: 'ALLAPOT' in m.text and L.append(m.text)); o.add_init_script(MER+"localStorage.setItem('zephyr-sakk-beall',JSON.stringify({harc:1,hang:1,lep:{l:7,v:2},lepT:Date.now()})); setInterval(()=>console.log('ALLAPOT kész:'+!!(window.__sakk&&__sakk.kesz)+' érintve:'+navigator.userActivation.hasBeenActive+' hang:'+JSON.stringify(__szint())+' források:'+__el.size),2000);")
    o.goto('http://127.0.0.1:%d/stegjatekok/index.html?sakkteszt#jatek=chess'%port); t0=time.time()
    while time.time()-t0<22: o.wait_for_timeout(500)
    print('érintés előtt:',L[-3:]); o.mouse.click(200,120); o.wait_for_timeout(5000); print('kattintás után:',L[-1:]); b.close()
