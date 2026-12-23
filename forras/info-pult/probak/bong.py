import asyncio,subprocess,sys,time,json,os,shutil
from playwright.async_api import async_playwright
# valódi PHP-kiszolgáló egy MÁSOLATON
S='/home/claude/kiszolgalo'
if not os.path.exists(S): os.makedirs(S)
shutil.copytree('/home/claude/egesz/weboldal',S,dirs_exist_ok=True)
P=subprocess.Popen(['php','-S','127.0.0.1:8123','-t',S],stdout=subprocess.DEVNULL,stderr=open('/tmp/php.log','w'),env=dict(os.environ,PHP_CLI_SERVER_WORKERS='6')); time.sleep(1.2)
B='http://127.0.0.1:8123/'
L=['uj/','virtualis-seta/','stegjatekok/','felszereles/#korvett','felszereles/#kadett','felszereles/tulajdonos.html','admin/?demo']
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for w,h,mob in((1440,850,False),(390,844,True)):
            for l in L:
                c=await b.new_context(viewport={'width':w,'height':h},locale='hu-HU',is_mobile=mob,has_touch=mob); g=await c.new_page(); E=[]
                g.on('pageerror',lambda e:E.append('JS '+str(e)[:250])); g.on('console',lambda x:E.append('K '+x.text[:200]) if x.type=='error' and 'Failed to load resource' not in x.text else None)
                g.on('response',lambda r:E.append(f'{r.status} {r.url[:140]}') if r.status>399 else None); g.on('requestfailed',lambda r:E.append('X '+r.url[:120]+' '+str(r.failure)) if '127.0.0.1' in r.url and 'ABORT' not in str(r.failure) else None)
                try:
                    await g.goto(B+l,wait_until='load',timeout=60000); await g.wait_for_timeout(2500)
                    H=await g.evaluate('document.documentElement.scrollHeight')
                    for y in range(0,min(H,40000),h*2):
                        await g.evaluate(f'scrollTo(0,{y})'); await g.wait_for_timeout(130)
                    sw=await g.evaluate('document.documentElement.scrollWidth')
                    nem=await g.evaluate("[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.getAttribute('src')&&i.getClientRects().length).map(i=>i.getAttribute('src').slice(0,90))")
                    await g.screenshot(path=f"/home/claude/terv/b-{w}-{L.index(l)}.png")
                except Exception as e: E.append('KIVÉTEL '+str(e)[:200]); H=sw=0; nem=[]
                print(f'{w:5} {l:32} magas {H} széles {sw}', 'RENDBEN' if not E and not nem and sw<=w else ''); 
                for x in dict.fromkeys(E): print('      ',x)
                if nem: print('       törött kép',nem[:5])
                await c.close()
        await b.close()
try: asyncio.run(m())
finally: P.terminate()
print(open('/tmp/php.log').read().count('PHP '),'php üzenet'); os.system("grep -E 'PHP |Warning|Fatal' /tmp/php.log | sort | uniq -c | head")
