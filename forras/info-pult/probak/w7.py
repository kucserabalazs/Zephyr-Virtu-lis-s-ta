from webproba import *
import cv2,numpy as np
async def m():
    async with async_playwright() as p:
        L=[]
        for w,h in((900,700),(1024,768),(1200,800),(1920,1000)):
            b,c,g=await lap(p,w,h,locale='hu-HU',reduced_motion='reduce'); await c.add_init_script("sessionStorage.setItem('ipLatta','1')"); await g.goto(U); await g.wait_for_timeout(2500); await g.evaluate("document.getElementById('infopult').scrollIntoView()"); await g.wait_for_timeout(2500); await g.click('.ip-gombok button[data-k=fizetes]',position={'x':15,'y':15}); await g.wait_for_timeout(700); await g.screenshot(path='terv/t.png'); print(w,await g.evaluate('document.documentElement.scrollWidth')); i=cv2.imread('terv/t.png'); L.append(cv2.resize(i,(1000,int(1000*h/w)))); await b.close()
        cv2.imwrite('terv/szel.jpg',np.vstack(L),[1,85]); L=[]
        for ny in('de','ja','ar'):
            b,c,g=await lap(p,1400,760,locale='hu-HU',reduced_motion='reduce'); await c.add_init_script(f"sessionStorage.setItem('ipLatta','1');localStorage.setItem('zephyr-lang','{ny}')"); await g.goto(U); await g.wait_for_timeout(3000); await g.evaluate("document.getElementById('infopult').scrollIntoView()"); await g.wait_for_timeout(2500); await g.click('.ip-gombok button[data-k=foglalas]',position={'x':15,'y':15}); await g.wait_for_timeout(700); await g.screenshot(path='terv/t.png'); L.append(cv2.imread('terv/t.png')[60:760,880:1400]); await b.close()
        b,c,g=await lap(p,1400,760,locale='hu-HU',reduced_motion='reduce'); await c.add_init_script("sessionStorage.setItem('ipLatta','1')"); await g.goto(U); await g.wait_for_timeout(2500)
        ny="getComputedStyle(document.querySelector('#kapitany .zk-pirate')||document.querySelector('#kapitany')).visibility"
        print('fent',await g.evaluate(ny)); await g.evaluate("document.getElementById('infopult').scrollIntoView()"); await g.wait_for_timeout(2500); print('pultnal',await g.evaluate(ny))
        await g.fill('#zkIn','Tűz van az apartmanban!'); await g.click('#zkAsk button[type=submit], #zkAsk .btn'); await g.wait_for_timeout(1200); await g.screenshot(path='terv/t.png'); L.append(cv2.imread('terv/t.png')[60:760,880:1400]); print((await g.inner_text('#zkTxt'))[:400])
        await g.evaluate("window.scrollTo(0,document.body.scrollHeight*.6)"); await g.wait_for_timeout(1500); print('lent',await g.evaluate(ny)); await g.screenshot(path='terv/lent.png')
        cv2.imwrite('terv/nyv.jpg',np.vstack([np.hstack(L[:2]),np.hstack(L[2:])]),[1,88]); await b.close()
        b,c,g=await lap(p,390,844,locale='hu-HU',device_scale_factor=2,has_touch=True,is_mobile=True); await c.add_init_script("sessionStorage.setItem('ipLatta','1')"); await g.goto(U); await g.wait_for_timeout(2500); await g.evaluate("document.getElementById('infopult').scrollIntoView()"); await g.wait_for_timeout(2500); await g.click('.ip-gombok button[data-k=fizetes]'); await g.wait_for_timeout(1500); await g.screenshot(path='terv/m2.png'); await b.close()
asyncio.run(m())
