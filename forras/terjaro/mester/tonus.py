import cv2,json,numpy as np
U='/mnt/user-data/uploads/Zephyr Apartman  Osmo 360 mastercop VR/';S='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
par=json.load(open('par.json'))
for s in ['korvett-terasz','fedett-bejaro','schooner-terasz2','folyoso-kaloz','kaloz-bejarat','fregatt-bejarat','fregatt-erkely2','emeleti-terasz','fregatt-erkely-halo','korvett-eloszoba','schooner-eloter','korvett-nappali']:
    m=cv2.imread(U+par[s],cv2.IMREAD_REDUCED_COLOR_8); m=cv2.resize(m,(1024,512),interpolation=cv2.INTER_AREA).astype(np.float32)
    a=cv2.resize(cv2.imread(S+s+'.jpg',cv2.IMREAD_REDUCED_COLOR_4),(1024,512),interpolation=cv2.INTER_AREA).astype(np.float32)
    Lm=cv2.cvtColor(m.astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32); La=cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_BGR2LAB).astype(np.float32)
    W=np.sin(np.linspace(0,np.pi,512))[:,None]*np.ones((1,1024)); 
    bl=cv2.GaussianBlur(Lm[...,0],(0,0),30)
    r=[]
    for lo in range(0,250,30):
        k=(Lm[...,0]>=lo)&(Lm[...,0]<lo+30)&(Lm[...,0]<250)
        r.append('%5.2f'%(np.median(La[...,0][k]/np.maximum(Lm[...,0][k],1)) if k.sum()>300 else np.nan))
    q=[]
    for lo in range(0,250,30):
        k=(bl>=lo)&(bl<lo+30)&(Lm[...,0]>60)&(Lm[...,0]<140)
        q.append('%5.2f'%(np.median(La[...,0][k]/Lm[...,0][k]) if k.sum()>300 else np.nan))
    d=La-Lm; k=(Lm[...,0]>120)&(Lm[...,0]<230)
    print('%-20s'%s,'L',' '.join(r),'| bl',' '.join(q),'| da %.1f db %.1f  krom %.2f'%(np.median(d[...,1][k]),np.median(d[...,2][k]),np.median(np.hypot(La[...,1]-128,La[...,2]-128)[k]/np.maximum(1,np.hypot(Lm[...,1]-128,Lm[...,2]-128)[k]))))
