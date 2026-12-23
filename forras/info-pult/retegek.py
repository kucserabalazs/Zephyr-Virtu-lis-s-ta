import cv2,numpy as np
from szelesit import lekepezes,ferde,sima,z,zy,D
H,W=1642,3832; X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
R=cv2.imread('alap2.png').astype(np.float32); F=cv2.imread('F2b.png')
# két halvány függőleges nyom elsimítása a tóban és a hegysoron
B=cv2.GaussianBlur(R,(61,1),14)
for cx,sorok in((3383,(zy(476),zy(506),zy(506),zy(600))),(2900+518/1.4,(zy(645),zy(660),zy(790),zy(797)))):
    s=np.exp(-((X-cx)/16)**2)*sima(sorok[0]-4,sorok[0]+4,Y)*(1-sima(sorok[3]-4,sorok[3]+4,Y))
    nad=((R[...,1]>R[...,0]+14)|(R.sum(2)<240)).astype(np.float32); nad=cv2.dilate(nad,np.ones((3,5)));  # nád, kötél marad
    if cx==3383: nad*= (Y>zy(506))
    s=(s*(1-nad))[...,None]; R=R*(1-s)+B*s
# ---- függönyök: külön réteg, ez van legelöl
def gc(poly_be,poly_ki,im,x0,x1):
    t=im[:,x0:x1]; m=np.full(t.shape[:2],cv2.GC_BGD,np.uint8); o=np.int32([[x0,0]])
    cv2.fillPoly(m,[np.int32(poly_ki)-o],cv2.GC_PR_FGD); cv2.fillPoly(m,[np.int32(poly_be)-o],cv2.GC_FGD)
    s=.5; tt=cv2.resize(t,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); mk=cv2.resize(m,(tt.shape[1],tt.shape[0]),interpolation=cv2.INTER_NEAREST)
    cv2.grabCut(tt,mk,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    a=((mk==1)|(mk==3)).astype(np.float32); a=cv2.resize(a,(t.shape[1],t.shape[0]),interpolation=cv2.INTER_CUBIC); a=cv2.GaussianBlur(a,(0,0),2.2); a=np.clip((a-.5)*3+.42,0,1)
    A=np.zeros(im.shape[:2],np.float32); A[:,x0:x1]=a; return A
P=lambda l:[(x*2,y*2) for x,y in l]
bal=gc(P([(0,60),(25,60),(110,95),(185,40),(150,90),(120,150),(92,220),(60,290),(30,330),(28,400),(48,500),(58,650),(60,821),(0,821)]),P([(0,30),(20,30),(110,60),(228,0),(222,48),(190,100),(158,128),(130,210),(90,280),(58,330),(58,395),(78,500),(84,650),(84,821),(0,821)]),F,0,560)
P2=lambda l:[((x/1.6+1180)*2,y/1.6*2) for x,y in l]
job=gc(P2([(872,42),(900,75),(940,170),(970,265),(1030,390),(1090,500),(1130,570),(1112,590),(1112,615),(1100,660),(1080,820),(1070,1000),(1066,1313),(1178,1313),(1178,60)]),P2([(828,0),(866,0),(1178,0),(1178,1313),(1050,1313),(1050,1000),(1062,820),(1078,680),(1098,615),(1096,575),(1070,520),(1010,400),(950,280),(918,180),(872,85),(838,40)]),F,3280,3832)
fa=np.clip(bal+job,0,1); 
# a felső gerenda is ebbe a rétegbe tartozik a függöny fölött
g=np.dstack([F,(fa*255).round().astype(np.uint8)]); cv2.imwrite('fuggony.png',g)
# ---- kinyitott vászon: a keret köré igazított maszkkal, ugyanazzal a nyújtással
V=np.zeros((H,W,3),np.uint8); V2=cv2.imread('V2.png'); V[:1408,2360:2360+1152]=V2
xs,xo,k=lekepezes([(z(236),z(672))],2400,3420); sx=np.interp(X[0],xs,xo)
def korr(xa,ya,xb,yb): return ferde(z(xa),zy(ya),z(xb),zy(yb))(sx)-ferde(z(xa),zy(ya),z(xb)+D,zy(yb))(X[0])
d1,d2=korr(165,125,740,90),korr(170,935,740,942); q=np.clip((Y-zy(110))/(zy(938)-zy(110)),0,1)
maszk=np.zeros((H,W),np.float32); 
def pol(l): cv2.fillPoly(maszk,[np.int32([[z(x),zy(y)] for x,y in l])],1.,cv2.LINE_AA)
pol([(140.5,150),(140.5,972),(160,972),(196,958),(742,961),(752,1000),(796.5,1000),(796.5,100),(740,70),(153,70),(153,100)])
for x,y,r in((128,129,24),(144,930,21),(777,93,31),(778,940,27)): cv2.circle(maszk,(round(z(x)),round(zy(y))),round(r*1.25),1.,-1,cv2.LINE_AA)
pol([(148,97),(170,97),(170,165),(176,180),(166,215),(148,264),(138,268),(131,262),(133,240),(150,180),(148,160)]); pol([(735,62),(756,62),(752,130),(772,185),(804,250),(804,276),(794,281),(770,250),(742,190),(733,130)])
pol([(136,970),(196,970),(196,994),(136,994)]); pol([(743,995),(807,995),(807,1027),(743,1027)]); pol([(800,85),(809,85),(809,104),(800,104)])
sm=cv2.GaussianBlur(maszk,(3,3),0)
ar=((X>z(196))&(X<z(744))).astype(np.float32)*sima(zy(950),zy(958),Y)*(1-sima(zy(962),zy(1010),Y)); ar=cv2.GaussianBlur(ar,(61,1),14); 
lab=np.zeros((H,W),np.float32)
for x0,x1,ya,yb in((150,214,952,1002),(724,811,955,1034)): lab=np.maximum(lab,sima(z(x0)-10,z(x0),X)*(1-sima(z(x1)-2,z(x1)+16,X) if x1<300 else 1-sima(z(x1),z(x1)+2,X))*sima(zy(ya)-6,zy(ya),Y)*(1-sima(zy(yb)-4,zy(yb)+8,Y)))
maszk=np.maximum(np.maximum(sm,ar*.9),lab)
mx=np.broadcast_to(sx,(H,W)).astype(np.float32); my=(Y+(d1[None]*(1-q)+d2[None]*q)*((X>z(170))&(X<z(735)+D))*sima(zy(77),zy(90),Y)).astype(np.float32)
Vn=cv2.remap(V,mx,my,cv2.INTER_LANCZOS4); vm=cv2.remap(maszk,mx,my,cv2.INTER_LINEAR); cv2.imwrite('vaszon.png',np.dstack([Vn,(np.clip(vm,0,1)*255).round().astype(np.uint8)]))
fe=fa[...,None]; alap=np.clip(R*(1-fe)+F*fe,0,255); alap[:,3640:]=np.where(Y[:,3640:,None]<148,F[:,3640:],alap[:,3640:])
# a gerenda sávja eredeti (a nyújtás nem érinti)
alap[:92]=np.where((X[:92]>3420)[...,None],F[:92],alap[:92]); cv2.imwrite('alap3.png',alap.astype(np.uint8))
v=vm.clip(0,1)[...,None]; ny=alap*(1-v)+Vn*v; ny=ny*(1-fe)+F*fe
cv2.imwrite('z1.jpg',alap[0:1408,2360:],[1,90]); cv2.imwrite('z2.jpg',ny[0:1408,2360:],[1,90]); a=np.dstack([fa]*3); cv2.imwrite('z3.jpg',cv2.resize(np.clip(F*a+np.float32([60,200,60])*(1-a),0,255),None,fx=.45,fy=.45),[1,90])
