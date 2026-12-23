# előtér-maszk: ami a hajók ELŐTT van (nádas, pulton álló tárgyak, oszlopok) a 200–420. sorban
import cv2,numpy as np
A=cv2.imread('alap3.png'); y0,y1=400,840; a=A[y0:y1]; H,W=a.shape[:2]; M=np.zeros((H,W),np.float32)
lab0=cv2.cvtColor(a,cv2.COLOR_BGR2Lab).astype(np.float32)
def gc(x0,x1,ya,yb,be,ki=None,it=6):          # koordináták a díszlet képpontjaiban
    X0,X1,Y0,Y1=[int(v*2) for v in(x0,x1,ya,yb)]; Y0-=y0;Y1-=y0; Y0=max(0,Y0);Y1=min(H,Y1); t=a[Y0:Y1,X0:X1]; m=np.full(t.shape[:2],cv2.GC_PR_BGD,np.uint8)
    o=np.array([X0,Y0+y0])
    if ki: m[:]=cv2.GC_BGD; [cv2.fillPoly(m,[np.int32(np.array(p)*2-o)],cv2.GC_PR_FGD) for p in ki]
    [cv2.fillPoly(m,[np.int32(np.array(p)*2-o)],cv2.GC_FGD) for p in be]
    cv2.grabCut(t,m,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK); r=((m==1)|(m==3)).astype(np.float32); r=cv2.GaussianBlur(r,(0,0),.9); M[Y0:Y1,X0:X1]=np.maximum(M[Y0:Y1,X0:X1],np.clip((r-.5)*1.8+.5,0,1))
gc(485,585,342,424,[[(505,365),(560,365),(565,420),(500,420)]],[[(488,372),(500,352),(560,347),(574,362),(576,424),(488,424)]])
gc(640,706,320,424,[[(658,390),(670,390),(690,340),(684,345)],[(650,412),(668,412),(668,424),(650,424)]],[[(648,424),(650,385),(668,345),(700,324),(702,335),(690,380),(672,395),(674,424)]])
gc(684,804,334,424,[[(735,346),(768,346),(768,352),(735,352)],[(722,400),(780,400),(784,424),(716,424)],[(708,365),(724,365),(724,376),(708,376)],[(778,362),(794,362),(794,374),(778,374)]],[[(690,424),(688,372),(700,342),(735,337),(770,337),(800,345),(802,385),(782,392),(790,424)]])
gc(798,882,350,424,[[(815,375),(864,375),(864,408),(815,408)]],[[(802,390),(812,365),(840,352),(866,366),(879,390),(868,416),(812,416)]])
gc(870,996,320,424,[[(884,358),(980,334),(984,342),(886,368)],[(922,385),(936,385),(936,424),(922,424)]],[[(874,354),(910,338),(978,322),(992,344),(945,364),(942,424),(916,424),(920,370),(884,378)]])
gc(400,486,372,424,[[(420,408),(468,408),(468,422),(420,422)]],[[(408,424),(420,396),(440,374),(450,374),(470,396),(484,424)]])
T_=M[:,1368:1608]; q=lab0[:,1368:1608]; rf=lab0[:,1290:1296].mean(1,keepdims=True); to=(np.linalg.norm(q-rf,axis=2)<20)&(cv2.boxFilter(q[:,:,0],-1,(5,5))>75); to=cv2.morphologyEx(to.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5))); T_*=1-cv2.GaussianBlur(to.astype(np.float32),(0,0),1)
cv2.ellipse(M,(1680,785-y0),(75,76),0,0,360,1.,-1,cv2.LINE_AA)
for x in(232,358): gc(x-16,x+16,386,424,[[(x-4,396),(x+4,396),(x+4,424),(x-4,424)]],[[(x-14,424),(x-13,392),(x,387),(x+13,392),(x+14,424)]])
# keretoszlopok
M[:,2535:2606]=1; M[:,3503:3575]=1
# nádas: a víznél és az égnél zöldebb vagy sokkal sötétebb/rajzosabb képpontok
f=a.astype(np.float32); lab=cv2.cvtColor(a,cv2.COLOR_BGR2Lab).astype(np.float32)
def nad(x0,x1,tisztax):
    X0,X1=x0*2,x1*2; t=lab[:,X0:X1]; ref=lab[:,tisztax[0]*2:tisztax[1]*2].mean(1,keepdims=True); d=np.linalg.norm((t-ref)*np.float32([.55,1.4,1.4]),axis=2)
    g=np.clip((lab[:,X0:X1,2]-ref[...,2]+ (ref[...,1]-lab[:,X0:X1,1])*1.6)/14,0,1); sot=np.clip((ref[...,0]-t[...,0]-26)/22,0,1); zold=np.clip(((ref[...,1]-t[...,1])-5)/9,0,1)
    return np.maximum(zold,sot*np.clip((t[...,2]-ref[...,2]+4)/8,0,1))
b=nad(60,300,(300,345)); b=np.clip((b-.3)/.5,0,1); b[:105]=0; b*=np.clip((600-np.arange(60*2,300*2))/30,0,1)[None]; M[:,120:600]=np.maximum(M[:,120:600],b)
j=nad(1685,1850,(1560,1630)); j=np.clip((j-.3)/.5,0,1); j[:125]=0; M[:,3370:3700]=np.maximum(M[:,3370:3700],j)
M[(720-y0):,120:520]=1*(b[(720-y0):,:400]>-1)*np.maximum(M[(720-y0):,120:520],.0)
np.save('eloter.npy',M); cv2.imwrite('eloter.png',np.dstack([a,(M*255).astype(np.uint8)]))
v=(a*M[...,None]+np.float32([255,0,255])*(1-M[...,None])).astype(np.uint8); cv2.imwrite('z.jpg',np.vstack([v[:,100:2100],np.hstack([v[:,2500:3800],np.zeros((H,700,3),np.uint8)])]))
