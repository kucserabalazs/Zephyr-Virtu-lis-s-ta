# elrendezési vázlat a ChatGPT-nek: 1916x821, a mért jelenethez igazítva
import cv2, numpy as np
P=cv2.imread('/mnt/user-data/uploads/f79b5d5d-image.png')[:,:,:3]
S='/mnt/user-data/uploads/BALATONI_UDULES.hu/KALOZKAPITANY/4-HELY-LATVANYTERVEK_2026-12-23/stilusmintak/'
T=cv2.imread(S+'taj-dingi.webp')
W,H=1916,821
C=np.zeros((H,W,3),np.uint8)
def put(src,x,y,w,h,mask=None,flip=False,feather=0):
    im=cv2.resize(src,(int(w),int(h)),interpolation=cv2.INTER_AREA)
    if flip: im=im[:,::-1]
    m=np.ones(im.shape[:2],np.float32) if mask is None else cv2.resize(mask,(int(w),int(h))).astype(np.float32)
    if flip and mask is not None: m=m[:,::-1]
    if feather: m=cv2.GaussianBlur(m,(0,0),feather)
    x,y=int(x),int(y); x0,y0=max(x,0),max(y,0); x1,y1=min(x+int(w),W),min(y+int(h),H)
    a=m[y0-y:y1-y,x0-x:x1-x,None]; C[y0:y1,x0:x1]=(C[y0:y1,x0:x1]*(1-a)+im[y0-y:y1-y,x0-x:x1-x]*a).astype(np.uint8)
def poly(shape,pts):
    m=np.zeros(shape[:2],np.uint8); cv2.fillPoly(m,[np.array(pts,np.int32)],1,cv2.LINE_AA); return m.astype(np.float32)
# ég és víz: függőleges színátmenet a mintakép színeiből
sky=np.array([[120,96,92],[150,130,150],[120,160,232],[110,190,250]],np.float32)
for y in range(323):
    t=y/322*3; i=min(int(t),2); C[y,:]=sky[i]*(1-(t-i))+sky[i+1]*(t-i)
for y in range(323,490):
    t=(y-323)/167; C[y,:]=np.array([150,150,140])*(1-t)+np.array([120,96,70])*t
# Badacsony a minta tájképéből: víz vonala y=323
b=T[40:200,150:900]; put(b,520,323-100,470,101,mask=poly(b.shape,[(0,160),(60,128),(190,70),(250,14),(360,4),(480,12),(500,30),(640,95),(749,125),(749,160)]),feather=1)
# Gulács kúpja, Tóti-hegy, Szigliget dombja a várral
def hill(pts,col): cv2.fillPoly(C,[np.array(pts,np.int32)],col,cv2.LINE_AA)
hill([(985,323),(1040,262),(1052,256),(1064,263),(1122,323)],(92,84,72))
hill([(1130,323),(1165,296),(1172,295),(1212,323)],(110,102,92))
hill([(405,323),(450,292),(478,284),(500,292),(545,323)],(105,96,96)); cv2.rectangle(C,(463,274),(490,286),(120,140,165),-1); cv2.rectangle(C,(463,268),(470,286),(120,140,165),-1)
hill([(0,323),(0,312),(405,316),(1916,312),(1916,326),(0,326)],(108,100,92))
cv2.circle(C,(560,292),17,(150,225,255),-1,cv2.LINE_AA)
# padló
f=P[738:941,:]; put(f,0,486,W,H-486)
# korlát és nád
for x in list(range(420,1260,120)): cv2.rectangle(C,(x,432),(x+14,492),(60,82,120),-1)
for y in (446,470): cv2.line(C,(230,y),(1700,y),(110,150,190),5,cv2.LINE_AA)
r=P[262:345,75:200]; [put(r,x,y,150,120,mask=poly(r.shape,[(0,83),(4,20),(30,4),(70,0),(110,14),(124,40),(125,83)]),feather=6) for x,y in ((180,290),(270,300),(180,370),(280,375),(230,340))]
# hátsó nád jobbra
[put(r,x,y,130,110,mask=poly(r.shape,[(0,83),(4,20),(30,4),(70,0),(110,14),(124,40),(125,83)]),feather=6,flip=True) for x,y in ((1670,310),(1740,300),(1670,385),(1740,385))]
# pergola felső gerendái
g=P[0:75,0:1672]; put(g,0,0,W,58,mask=poly(g.shape,[(0,0),(1672,0),(1672,70),(1180,70),(1080,20),(900,20),(300,20),(100,40),(0,60)]))
cv2.rectangle(C,(0,0),(W,30),(70,38,14),-1); cv2.line(C,(0,31),(W,31),(70,170,225),3)
# cégér (felirat nélkül)
s=P[0:275,240:865]; put(s,470,18,436,192,mask=poly(s.shape,[(5,120),(30,95),(90,75),(180,22),(300,4),(420,18),(520,70),(590,95),(618,120),(618,235),(585,262),(420,270),(300,255),(60,250),(5,215)]))
cv2.ellipse(C,(688,72),(140,42),0,0,360,(222,236,245),-1,cv2.LINE_AA); cv2.rectangle(C,(520,126),(858,180),(78,40,12),-1)
# lámpások
for x in (400,935):
    l=P[60:210,155:240]; put(l,x,34,62,112,mask=poly(l.shape,[(30,0),(52,0),(84,60),(66,130),(42,149),(20,130),(4,60)]))
# pult teste
d=P[474:735,196:1034]; put(d,389,439,598,222,mask=poly(d.shape,[(0,14),(12,4),(420,0),(826,2),(837,12),(837,30),(828,220),(836,250),(700,258),(420,262),(60,256),(0,250),(6,220),(6,40)]))
cv2.rectangle(C,(391,441),(985,474),(214,232,242),-1); cv2.rectangle(C,(391,441),(985,474),(60,160,215),3)
cv2.rectangle(C,(400,494),(978,622),(86,44,14),-1)
cs=[445,543,640,737,834,931]
REND=[0,1,4,3,2,5]
for i,x in enumerate(cs):
    k=[0,129,255,379,494,611][REND[i]]; m=P[566:672,280+k:280+k+110]; put(m,x-39,501,78,76,mask=poly(m.shape,[(55+52*np.cos(a),53+52*np.sin(a)) for a in np.linspace(0,6.28,40)]))
cv2.circle(C,(737,540),32,(86,44,14),-1,cv2.LINE_AA)
for q_,(ex,ey) in enumerate([(728,556),(728,549),(728,542),(748,556),(748,549),(738,532)]): cv2.ellipse(C,(ex,ey),(13,5),0,0,360,(70,190,240),-1,cv2.LINE_AA); cv2.ellipse(C,(ex,ey),(13,5),0,0,360,(30,110,170),1,cv2.LINE_AA)
# eszközök a pulton
o=P[420:497,272:360]; put(o,404,376,82,68,mask=poly(o.shape,[(44,2),(60,16),(86,58),(87,76),(2,76),(3,58),(30,16)]))
o=P[392:494,352:468]; put(o,494,352,98,92,mask=poly(o.shape,[(5,8),(90,2),(100,50),(112,98),(70,101),(5,95)]))
hill([(596,440),(604,404),(640,410),(676,404),(684,440),(640,446)],(210,232,244)); cv2.line(C,(640,410),(640,446),(120,150,170),2); cv2.rectangle(C,(594,438),(686,446),(60,40,20),-1)
o=P[345:446,540:606]; put(o,652,326,52,88,mask=poly(o.shape,[(2,96),(10,50),(40,8),(64,2),(60,30),(30,80),(12,100)]))
o=P[374:488,597:752]; put(o,692,340,112,104,mask=poly(o.shape,[(4,20),(60,2),(150,4),(154,40),(120,60),(142,104),(140,112),(28,112),(4,100)]))
cv2.circle(C,(834,392),40,(40,150,215),-1,cv2.LINE_AA); cv2.circle(C,(834,392),32,(214,232,242),-1,cv2.LINE_AA); cv2.line(C,(834,392),(852,372),(30,30,120),4,cv2.LINE_AA); cv2.rectangle(C,(812,430),(856,444),(40,90,150),-1)
cv2.rectangle(C,(924,372),(938,444),(50,140,200),-1)
o=P[293:366,1034:1164]; put(o,874,324,122,66,mask=poly(o.shape,[(4,38),(110,2),(127,10),(126,32),(70,56),(10,58)]))
# kordon a várakozó madaraknak
q=P[424:662,14:92]
for x in (228,352): put(q,x,392,50,150,mask=poly(q.shape,[(25,2),(48,2),(52,60),(48,200),(74,225),(74,236),(2,236),(2,225),(24,200)]))
cv2.polylines(C,[np.array([(256,416),(290,440),(330,442),(374,416)],np.int32)],False,(40,40,190),7,cv2.LINE_AA)
# vászon: nagyobb, közvetlenül a hordó helye mellett
v=P[70:645,1150:1672]; put(v,1246,34,430,616,mask=poly(v.shape,[(0,20),(522,0),(522,575),(470,575),(470,535),(70,535),(72,550),(30,550),(30,140),(0,60)]))
# függönyök a két szélen, elöl
c=P[60:600,0:200]; put(c,-20,0,235,821,mask=poly(c.shape,[(0,0),(200,0),(140,90),(70,220),(62,260),(78,380),(70,530),(0,530)]))
put(c,W-215,0,235,821,mask=poly(c.shape,[(0,0),(200,0),(140,90),(70,220),(62,260),(78,380),(70,530),(0,530)]),flip=True)
for fx in (0,1):
    base=np.zeros((821-385,70,3),np.uint8)
    for x in range(70):
        k=.80+.18*np.sin(x/70*6.28*2.2); base[:,x]=np.clip(np.array([196,222,238])*k,0,255)
    if fx: base=base[:,::-1]
    x0=0 if not fx else W-70
    C[385:,x0:x0+70]=base
cv2.imwrite('terv/vazlat.jpg',C,[1,92]); print(C.shape)
