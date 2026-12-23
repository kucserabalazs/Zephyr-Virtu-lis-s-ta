import asyncio,subprocess,time,os
from playwright.async_api import async_playwright
P=subprocess.Popen(['php','-S','127.0.0.1:8123','-t','/home/claude/kiszolgalo'],stdout=subprocess.DEVNULL,stderr=open('/tmp/php.log','w'),env=dict(os.environ,PHP_CLI_SERVER_WORKERS='6')); time.sleep(1); B='http://127.0.0.1:8123/'
def fig(g): g.set_default_timeout(9000); g.on('pageerror',lambda e:print('   JS',str(e)[:300])); g.on('response',lambda r:print('   ',r.status,r.url[:110]) if r.status>399 else None)
async def lepes(n,f):
    try: print(n,'→',await f())
    except Exception as e: print(n,'HIBA',str(e)[:300].replace('\n',' '))
async def m():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for w,h,mob in((1440,900,False),(390,844,True)):
            c=await b.new_context(viewport={'width':w,'height':h},locale='hu-HU',reduced_motion='reduce',is_mobile=mob,has_touch=mob)
            async def foglal():
                g=await c.new_page(); fig(g); await g.goto(B+'uj/?teszt=67ea60f108d1ee9ca906'); await g.wait_for_timeout(2500); k=25 if w>1000 else 8
                await g.locator('.zfb-d:not(.busy)').nth(k).click(); await g.wait_for_timeout(300); await g.locator('.zfb-d:not(.busy)').nth(k+3).click(); await g.wait_for_timeout(300); await g.click('.zfb-paxok'); await g.wait_for_timeout(500)
                await g.locator('.zbl-pick').nth(1).click(); await g.wait_for_timeout(400); await g.locator('.zfb button',has_text='Tovább').last.click(); await g.wait_for_timeout(500)
                for n,v in dict(name='Teszt Elek',phone='+36301234567',email='teszt@example.com',bill_name='Teszt Elek',bill_zip='7634',bill_addr='Darázs dűlő 22/1').items(): await g.fill(f'.zfb [name={n}]',v)
                await g.press('.zfb [name=bill_zip]','Tab'); await g.wait_for_timeout(900); t=await g.input_value('.zfb [name=bill_city]')
                await g.check('.zfb [name=accept]',force=True); await g.screenshot(path=f'terv/fa{w}.png'); await g.locator('.zfb button[type=submit]').click(); await g.wait_for_timeout(3500); await g.screenshot(path=f'terv/fb{w}.png'); r=(await g.inner_text('.zfb'))[:420].replace('\n',' | '); await g.close(); return t+' :: '+r
            await lepes(f'foglalás {w}',foglal)
            async def kalauz():
                g=await c.new_page(); fig(g); await g.goto(B+'uj/#apartmanok'); await g.wait_for_timeout(2500); a=g.locator('a[href*="felszereles/"]:visible').first; await a.scroll_into_view_if_needed(); await a.click(); await g.wait_for_timeout(2500); u=g.url; await g.screenshot(path=f'terv/k{w}.png'); await g.go_back(); await g.wait_for_timeout(1500); r=u+' vissza '+g.url; await g.close(); return r
            await lepes('kalauz',kalauz)
            async def pult():
                g=await c.new_page(); fig(g); await g.goto(B+'uj/#infopult'); await g.wait_for_timeout(3500); o=[]
                for k in await g.evaluate("[...document.querySelectorAll('.ip-gombok button')].map(b=>b.dataset.k)"):
                    await g.click(f'.ip-gombok button[data-k={k}]',position={'x':14,'y':14},force=True); await g.wait_for_timeout(250); o.append(k+':'+(await g.evaluate("[...document.querySelectorAll('#zkAct a,#zkAct button')].map(a=>a.getAttribute('href')||'gomb').join(',')")))
                await g.close(); return ' '.join(o)
            await lepes('pult',pult)
            await c.close()
        c=await b.new_context(viewport={'width':1300,'height':850},locale='hu-HU'); 
        async def nyelvek():
            g=await c.new_page(); fig(g); await g.goto(B+'uj/#infopult'); await g.wait_for_timeout(2500); r=[]
            for l in sorted(f[:-5] for f in os.listdir('/home/claude/egesz/weboldal/nyelv') if '-' not in f):
                await g.evaluate(f"localStorage.setItem('zephyr-lang','{l}')"); await g.reload(); await g.wait_for_timeout(1500)
                x=await g.evaluate("[document.documentElement.lang,document.querySelector('.ip-tabla')?.textContent,document.querySelector('.nav-links a')?.textContent,document.documentElement.scrollWidth]"); r.append(f'{l}={x}')
            await g.close(); return '\n   '.join(r)
        await lepes('nyelvek',nyelvek)
        async def admin():
            g=await c.new_page(); fig(g); await g.goto(B+'admin/?demo'); await g.wait_for_timeout(1500); n=await g.locator('nav button:visible, .tabs button:visible, .tab:visible').count()
            for i in range(n): await g.locator('nav button:visible, .tabs button:visible, .tab:visible').nth(i).click(); await g.wait_for_timeout(300)
            await g.close(); return n
        await lepes('admin fülek',admin)
        for j in('duck','race','mahj','chess'):
            async def jat():
                g=await c.new_page(); fig(g); await g.goto(B+'stegjatekok/#jatek='+j); await g.wait_for_timeout(3000); await g.screenshot(path=f'terv/j-{j}.png'); await g.close(); return 'nyílik'
            await lepes(j,jat)
        async def seta():
            g=await c.new_page(); fig(g); await g.goto(B+'virtualis-seta/?honnan=kezdolap'); await g.wait_for_timeout(4000); await g.screenshot(path='terv/seta.png'); await g.close(); return 'megnyílt'
        await lepes('séta',seta); await b.close()
try: asyncio.run(m())
finally: P.terminate()
os.system("grep -E 'Warning|Fatal|Notice|Deprecated' /tmp/php.log | sort | uniq -c | head")
