import cv2,numpy as np,json
from morf import *
E1={ # kiegészítő pontpárok: (1. fázis, cél fázis) – szárnyak, csőr
 ('hattyu',5):('150,228 84,286 92,258 258,232 266,250 256,286','150,168 45,290 55,228 285,180 335,260 262,320'),
 ('hattyu',3):('292,137 300,116','248,150 273,150'),
 ('rece',6):('62,284 66,291 92,291 150,224 138,228 276,236 281,256 272,274','20,122 20,160 55,222 100,55 85,92 355,110 340,180 290,228')}
# melyik kép melyik állásig hajlik: (honnan, állás, keverés)  a=1. fázis, b=cél, k=félig átúszó kocka
L=lambda *v:[(q[0],float(q[1:])) for q in ' '.join(v).split()]
TERV={('hattyu',2):None,('hattyu',7):None,('hattyu',6):L('a.1 a.2 a.3 a.4 a.48 b.6 b.7 b.8 b.9 b1'),('hattyu',8):None,('rece',2):None,('rece',3):None,('rece',4):None,('rece',8):None,
 ('hattyu',3):L('a.1 a.2 a.3 a.4 k.85 b.88 b.92 b.96 b1'),('hattyu',5):L('a.1 a.2 k.55 b.62 b.7 b.78 b.86 b.93 b1'),('rece',6):L('a.1 a.2 k.42 b.5 b.6 b.7 b.8 b.9 b1'),
 ('rece',5):L('a.1 a.2 a.3 a.4 a.5 b.68 b.76 b.84 b.92 b1'),('rece',7):L('a.1 a.2 a.3 a.4 a.5 b.68 b.76 b.84 b.92 b1')}
KEV={('hattyu',7):(.0,.16),('rece',3):(.0,.16),('hattyu',8):(.42,.58),('rece',8):(.42,.58),('rece',4):(.3,.6),('rece',2):(.35,.65),('hattyu',2):(.35,.65)}
def sorozat(n):
    D,s=(H,20) if n=='hattyu' else (R,19); K_,P_=betolt(n,D,s); ki={'1':[(0,K_[1])]}
    for i in range(2,9):
        if n=='hattyu' and i==4: continue
        A,PA,B,PB=K_[1],P_[1],K_[i],P_[i]; PA2,PB2=PA,PB
        if (n,i) in E1:
            a,b=map(P,E1[(n,i)]); PA2=np.vstack([PA,a+(P_[1][0]-D[1][0])]); PB2=np.vstack([PB,b+(P_[i][0]-D[i][0])])
        t=TERV[(n,i)]
        if t is None: ki[str(i)]=[(round(u,2),morf(A,PA,B,PB,u,KEV[(n,i)])) for u in np.linspace(0,1,11)[1:]]; continue
        ki[str(i)]=[]; ua=max(u for q,u in t if q=='a')
        for q,u in t:
            a=lambda v:morf(A,PA,B,PB,v,(2,3)); b=lambda v:morf(A,PA2,B,PB2,v,(-2,-1))
            f=a(u) if q=='a' else b(u) if q=='b' else a(ua+.05)*.5+b(u)*.5; ki[str(i)].append((round(ua+.08,2) if q=='k' else u,f))
    if n=='hattyu':     # tollászkodás: a hátrahúzott nyakból fordul hátra
        a6=dict(zip(N,range(25))); hon=P_[6]; hova=P_[4].copy(); d=P_[4][0]-H[4][0]; t=lambda x,y:np.float32([x,y])+d
        for k,v in dict(korona=(165,150),szem=(179,176),csorfel=(160,192),csucs=(161,235),csucsal=(163,234),all=(187,197),tarko=(200,172),nyakhat=(240,163),nyakto=(262,228),torok=(185,133),nyakelol=(222,120),nyakalso=(290,165),mell=(310,240)).items(): hova[a6[k]]=t(*v)
        b=lambda v:morf(K_[6],hon,K_[4],hova,v,(-2,-1)); ki['4']=[(.12,K_[6]*.5+b(.8)*.5),(.3,b(.82)),(.55,b(.88)),(.8,b(.95)),(1,b(1))]
    return ki
if __name__=='__main__':
    for n,m,ton in(('hattyu',.86,(.88,.95,1.0)),('rece',.62,(.88,.95,1.0))):
        S=sorozat(n); lap=[]; meta={}; x=y=sor=0; LW=2400; imgs=[]
        for k in sorted(S):
            meta[k]=[]
            for u_,f in S[k]:
                f=f.copy(); f[:,:,:3]*=np.float32(ton); g=cv2.resize(f,None,fx=m,fy=m,interpolation=cv2.INTER_AREA); ys,xs=np.where(g[:,:,3]>6); bx,by,ex,ey=xs.min(),ys.min(),xs.max()+1,ys.max()+1; g=g[by:ey,bx:ex]; h,w=g.shape[:2]
                if x+w+2>LW: x=0; y+=sor+2; sor=0
                imgs.append((g,x,y)); meta[k].append([x,y,w,h,round(bx/m,1),round(by/m,1),u_]); x+=w+2; sor=max(sor,h)
        at=np.zeros((y+sor,LW,4),np.float32)
        for g,X,Y in imgs: at[Y:Y+g.shape[0],X:X+g.shape[1]]=g
        a=at[:,:,3:]; at[:,:,:3]=np.where(a>0,at[:,:,:3]*255/np.maximum(a,1),0); cv2.imwrite(f'../pult/kep/{n}.webp',np.clip(at,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,84]); import os; print(n,at.shape,os.path.getsize(f'../pult/kep/{n}.webp')//1024,'KB')
        json.dump({'m':m,'talp':[float(v) for v in ((H if n=='hattyu' else R)[1][20 if n=='hattyu' else 19]+np.float32([X0,-Y0+20]))],'f':meta},open(f'{n}.json','w'),separators=(',',':'))
        cv2.imwrite(f'm_{n}.jpg',np.vstack([np.hstack([cv2.resize(nezo(f[1]),None,fx=.36,fy=.36,interpolation=cv2.INTER_AREA) for f in (S[k]+[S[k][-1]]*10)[:10]]) for k in sorted(S) if k!='1']),[1,90])
