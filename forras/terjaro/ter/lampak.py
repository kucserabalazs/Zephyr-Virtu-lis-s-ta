# A mennyezeti lámpatestek helye és magassága: a világító lap közepe minden fotón ugyanott van, ha jó magasságú síkra terítjük ki.   python3 lampak.py
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
HOL=[('korvett',(2.4,3.6,-.2,1.3),('nappali','konyha','eloszoba')),('korvett',(-.1,.7,-.95,-.15),('halo','halo2')),('dingi',(.4,1.7,-.5,.8),('ablak','konyha','ulosarok','eloter')),('kaloz',(.5,1.9,-.9,.5),('szoba','asztal','konyha','eloter')),
     ('fregatt',(-.3,1.1,-11.9,-10.4),('nappali','konyha','eloszoba')),('fregatt',(-2.9,-1.9,-12.7,-11.8),('halo','halo2')),('schooner',(1.0,2.7,1.6,3.1),('nappali','nappali2','konyha','eloter')),('schooner',(.4,1.2,-1.4,-.5),('halo','haloajto'))]
def terit(k,h,q,m=220):
    nev=k.split('-')[0]; ids,R,p,*_=lakas(nev); ym=pozok(nev)[3]; i=ids.index(k); r,t=R[i],p[i]-np.array([0,ym,0]); a,b=np.meshgrid(np.arange(q[0],q[1],1/m),np.arange(q[2],q[3],1/m)); d=(np.stack([a,np.full_like(a,h),b],-1)-t)@r; n=np.linalg.norm(d,axis=-1); im=KEP.setdefault(k,cv2.imread(IMG+k+'-8k.jpg') if k not in KEP else None)
    return cv2.remap(im,(np.arctan2(d[...,2],d[...,0])/2/np.pi%1*8192-.5).astype(np.float32),(np.arccos(d[...,1]/n)/np.pi*4096-.5).astype(np.float32),cv2.INTER_AREA,borderMode=cv2.BORDER_WRAP),a,b
KEP={}
def folt(k,h,q):
    o,a,b=terit(k,h,q); g=(o.min(-1)>236).astype(np.uint8); nn,cc,st,ce=cv2.connectedComponentsWithStats(g); i=1+np.argmax(st[1:,4]); x,y,w,hh=st[i,:4]; m=cc==i; return a[m].mean(),b[m].mean(),np.sqrt(m.sum())/220,(a[0,x],a[0,min(x+w,a.shape[1]-1)],b[y,0],b[min(y+hh,b.shape[0]-1),0])
if __name__=='__main__':
    import sys; sys.path.insert(0,'/home/claude/build/makett'); import falak
    for nev,q,L in HOL:
        t=falak.MENNY[nev]; jo=None
        for d in np.arange(0,.161,.01):
            F=[folt(nev+'-'+k,t-d,q) for k in L]; c=np.array([f[:2] for f in F]); s=np.sqrt(((c-c.mean(0))**2).sum(1).mean())
            if jo is None or s<jo[0]: jo=(s,d,c.mean(0),F)
        s,d,c,F=jo; print(nev,L[0],'mélyen %.2f'%d,'szórás %.3f'%s,'közép',np.round(c,3),'méret',np.round([f[2] for f in F],3))
