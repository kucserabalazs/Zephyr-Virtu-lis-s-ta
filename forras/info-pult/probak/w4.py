from webproba import *
import cv2,numpy as np
async def m():
    async with async_playwright() as p:
        b,c,g=await lap(p,1400,760,locale='hu-HU'); await c.add_init_script("window.VAR=1"); await g.goto(U); await g.wait_for_timeout(2500)
        await g.evaluate("document.getElementById('infopult').scrollIntoView()"); await g.wait_for_function("ipPult.kap",timeout=120000); await g.evaluate("ipPult.kap.szunet()"); pu=g.locator('.ip-szin')
        print(await g.evaluate("[ipPult.allapot,getComputedStyle(document.querySelector('#kapitany .zk-pirate')).visibility]"))
        await g.evaluate("ipPult.kap.ugras(32);ipPult.nyit();document.querySelectorAll('.ip-pult')[0].getAnimations({subtree:true}).forEach(a=>{a.pause();a.currentTime=0})"); L=[]
        for t in(0,150,300,600,900,1200,1500,1800,2000,2160):
            await g.evaluate("t=>document.querySelector('.ip-pult').getAnimations({subtree:true}).forEach(a=>{a.currentTime=Math.min(t,2159)})",t); await pu.screenshot(path='terv/t.png'); L.append(cv2.imread('terv/t.png')[0:480,860:1400])
        await g.evaluate("document.querySelector('.ip-pult').getAnimations({subtree:true}).forEach(a=>a.finish())"); await g.wait_for_timeout(120); await pu.screenshot(path='terv/t.png'); L.append(cv2.imread('terv/t.png')[0:480,860:1400]); await g.wait_for_timeout(700); await pu.screenshot(path='terv/t.png'); L.append(cv2.imread('terv/t.png')[0:480,860:1400])
        cv2.imwrite('terv/gordul.jpg',np.vstack([np.hstack(L[i:i+4]) for i in(0,4,8)]),[1,86]); await b.close()
asyncio.run(m())
