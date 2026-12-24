import numpy as np, cv2, json
im=cv2.imread('/home/claude/munka/gpt/sakk-kezelofelulet.png'); H,W=im.shape[:2]
mx=im.max(2)
sot=(mx<26).astype(np.uint8)
# külső fekete: a széltől elérhető sötét terület
ff=sot.copy(); mask=np.zeros((H+2,W+2),np.uint8); cv2.floodFill(ff,mask,(0,0),2); kul=(ff==2)
# a külső területhez érő sáv félig átlátszó: fényesség szerint
d=cv2.distanceTransform((~kul).astype(np.uint8),cv2.DIST_L2,5)
a=np.clip((mx.astype(np.float32)-10)/70,0,1); a=np.where(d>2.2,1.0,a); a[kul]=0
a=cv2.GaussianBlur(a.astype(np.float32),(3,3),.55); a[d>2.6]=1
rgb=im.astype(np.float32); k=np.where((a>0.02)&(a<1),1/np.maximum(a,.35),1); rgb=np.clip(rgb*k[...,None],0,255)
# a szél színe terjedjen ki kifelé (mintavételkor ne legyen fekete szegély)
bg=(a<.5).astype(np.uint8); rgb8=rgb.astype(np.uint8); ki=cv2.inpaint(rgb8,(bg*255).astype(np.uint8),3,cv2.INPAINT_TELEA) if False else rgb8
for _ in range(6):
    m=(a>.02).astype(np.float32); s=cv2.blur(ki.astype(np.float32)*m[...,None],(3,3)); n=cv2.blur(m,(3,3)); f=(m==0)&(n>0); ki=ki.astype(np.float32); ki[f]=s[f]/n[f][:,None]; ki=ki.astype(np.uint8); a=np.where(f,.021,a)
a=np.where(a<=.022,0,a)
out=np.dstack([ki,(a*255).astype(np.uint8)])
R={'plakett':(22,48,1000,194),'panel':(76,227,948,1073),'kek':(30,1100,506,1261),'arany':(515,1100,990,1261)}
for i,n in enumerate(['menu','vissza','lampas','szint','forgat','harc','hang','x']): 
    cx=[75,201,325,450,574,699,825,949][i]; R[n]=(cx-65,1300,cx+65,1434)
at=np.zeros((1010,1410,4),np.uint8); T={}
def tesz(n,x,y,kep=None):
    x0,y0,x1,y1=R[n]; k=out[y0:y1,x0:x1].copy() if kep is None else kep
    if k.shape[1]==130 and k.shape[0]==134: # érem: csak a középső összefüggő folt marad (a szomszédok széle nem látszik be)
        _,cc=cv2.connectedComponents((k[...,3]>24).astype(np.uint8)); m=cv2.dilate((cc==cc[67,65]).astype(np.uint8),np.ones((3,3),np.uint8)); k[...,3]=np.where(m>0,k[...,3],0); yy,xx=np.mgrid[0:134,0:130]; k[...,3]=(k[...,3]*np.clip((1-np.sqrt(((xx-64.5)/64.0)**2+((yy-66.5)/66.2)**2))*40+.5,0,1)).astype(np.uint8)
    at[y:y+k.shape[0],x:x+k.shape[1]]=k; T[n]=[x,y,k.shape[1],k.shape[0]]
tesz('panel',0,0); tesz('plakett',0,850); tesz('kek',880,0); tesz('arany',880,165)
for i,n in enumerate(['menu','vissza','lampas','szint','forgat','harc','hang','x']): tesz(n,880+(i%4)*132,335+(i//4)*138)
# két új érem a megrajzoltakból: áthúzott kardok / hang (kikapcsolt állapot) – sötétített változat, vörös átlóval a program rajzolja
cv2.imwrite('ui.png',at); cv2.imwrite('/home/claude/munka/web/ki/ui.webp',at,[cv2.IMWRITE_WEBP_QUALITY,90]); json.dump(T,open('ui.json','w')); print(T)
chk=np.full((1010,1410,3),(140,120,60),np.uint8).astype(np.float32); al=at[...,3:]/255.; cv2.imwrite('/tmp/ui.jpg',(chk*(1-al)+at[...,:3]*al).astype(np.uint8))
