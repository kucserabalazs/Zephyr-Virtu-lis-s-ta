from webproba import *
import cv2,numpy as np,base64
async def m():
    async with async_playwright() as p:
        b,c,g=await lap(p,1400,760,locale='hu-HU'); await c.add_init_script("sessionStorage.setItem('ipLatta','1')"); await g.goto(U); await g.wait_for_timeout(2500)
        await g.evaluate("document.getElementById('infopult').scrollIntoView()"); await g.wait_for_timeout(3500)
        pu=g.locator('.ip-szin'); await g.evaluate("ipElet.madar.fut(false);ipElet.hajo.fut(false)")
        # madarak: minden mozdulat 10 kocka/mp
        for m_,F in(('h',[2,3,4,5,6,7,8]),('r',[2,3,4,5,6,7,8])):
            R=[]
            for f in F:
                us=await g.evaluate("""([m,f])=>{const b=ipElet.madar,k=document.querySelector('.toll')||document.querySelectorAll('.ip-lemez canvas')[1];b.h.most=b.r.most=null;b.h.var=b.r.var=99;b.kezd(m,f);const o=[];const q=document.createElement('canvas');q.width=k.width;q.height=k.height;for(let i=0;i<40;i++){for(let j=0;j<4;j++)b.kocka(.025);const x=q.getContext('2d');x.fillStyle='#8a8f94';x.fillRect(0,0,999,999);x.drawImage(k,0,0);o.push(q.toDataURL('image/jpeg',.85));if(!b[m].most)break}return o}""",[m_,f])
                I=[cv2.imdecode(np.frombuffer(base64.b64decode(u.split(',')[1]),np.uint8),1) for u in us]; I=[i[70:510,270:720] if m_=='h' else i[130:510,90:360] for i in I]; I=[cv2.resize(i,None,fx=.4 if m_=='h' else .5,fy=.4 if m_=='h' else .5,interpolation=cv2.INTER_AREA) for i in I]; print(m_,f,len(I)); I=I[:22]; I+= [np.zeros_like(I[0])]*(22-len(I)); R.append(np.vstack([np.hstack(I[:11]),np.hstack(I[11:])]))
            cv2.imwrite(f'terv/mozg_{m_}.jpg',np.vstack(R),[1,85])
        # hajók: 6 időpont a teljes képpel
        L=[]
        for d in(0,12,25,40,60,85,100,130):
            await g.evaluate("d=>{const h=ipElet.hajo;for(let i=0;i<d*20;i++)h.lep(.05)}",d if not L else d-prev); prev=d; await pu.screenshot(path='terv/t.png'); L.append(cv2.imread('terv/t.png')[90:260])
        cv2.imwrite('terv/mozg_hajo.jpg',np.vstack(L),[1,88]); await b.close()
asyncio.run(m())
