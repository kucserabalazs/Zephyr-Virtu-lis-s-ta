# Sima fehér falak távolsága a fal–mennyezet és a fal–padló vonalból. A több fotón mért pont nélküli falaknál a gépi mélység 10–30%-ot is tévedhet;
# a mennyezet magassága viszont a házban mindenhol ugyanannyi (2,555 m, 13 szobasarokból mérve, ±4,5 cm), így a fotón látható sarokvonal pontos távolságot ad.
from kozos import *
import pickle,sys
BELM=2.555
def vilagos(k,W=2048,H=1024):
    I=cv2.resize(cv2.imread(IMG+k+'.jpg'),(W,H),interpolation=cv2.INTER_AREA); Q=cv2.cvtColor(I,cv2.COLOR_BGR2LAB); l=cv2.createCLAHE(4.,(12,6)).apply(Q[...,0]).astype(np.float32); p=lambda a:np.hstack([a[:,-32:],a,a[:,:32]]); ki=[]
    for x,s in ((l,1.),(Q[...,1].astype(np.float32),2.5),(Q[...,2].astype(np.float32),2.5)): x=cv2.GaussianBlur(p(x),(0,0),1.6); ki.append((cv2.Sobel(x,cv2.CV_32F,0,1)*s/8)[:,32:-32])
    return np.clip(ki[0],-8,8),np.clip(ki[1],-4,4),np.clip(ki[2],-4,4)
def gorbe(w,s,up,h,cols,W=2048,H=1024):
    """a w normálisú, s távolságú fal és a h magasságú (padlónál negatív) vízszintes sík közös vonala: képsor az egyes oszlopokban"""
    a=2*np.pi*(cols+.5)/W; e=np.stack([np.cos(a),0*a,np.sin(a)],1); e-=(e@up)[:,None]*up; e/=np.linalg.norm(e,axis=1,keepdims=True); q=e@w; jo=q>.16; X=e*(s/np.maximum(q,.05))[:,None]+up*h; _,v=uv_dir(X); return v*H-.5,jo
def merd(k,S,lab,T,R,h,g=None,ir=False):
    H,W=lab.shape; g=vilagos(k) if g is None else g; up=R.T@np.array([0,1.,0]); ki=list(S); ter=np.bincount(lab.ravel(),minlength=len(S)+1); napl=[]
    if len(T): u,v=uv_dir(T[:,:3]); tl=lab[np.clip((v*H).astype(int),0,H-1),(u*W).astype(int)%W]; tz=np.exp(T[:,3])
    C=[q[1] for q in S if q[2]=='mennyezet']; c=min(C,key=lambda x:abs(np.log(x/(BELM-h)))) if C else None
    for i,q in enumerate(S):
        w,s,nev=q[:3]
        if not nev.startswith('fal') or ter[i+1]<.004*H*W: continue
        tam=0
        if len(T): m=tl==i+1; tam=int((np.abs(np.log(np.maximum(tz[m]*(T[m,:3]@w),.03)/s))<.045).sum())
        if tam>=14: continue
        m=lab==i+1; van=m.any(0); top=np.where(van,m.argmax(0),0); bot=np.where(van,H-1-m[::-1].argmax(0),0); per=[]
        for nm,hh,ho,ide in (('mennyezet',c,top,-1),('padló',-h,bot,1)):
            if hh is None: continue
            cel=[j+1 for j,t in enumerate(S) if t[2]==nm]; cols=np.nonzero(van)[0]; y=np.clip(ho[cols]+ide*6,0,H-1); y2=np.clip(ho[cols]+ide*30,0,H-1); cols=cols[np.isin(lab[y,cols],cel)|np.isin(lab[y2,cols],cel)]
            if len(cols)<60: continue
            rs=np.exp(np.arange(-.36,.361,.008)); sc=[]
            for r in rs:
                yv,jo=gorbe(w,s*r,up,hh,cols); yi=np.clip(np.round(yv).astype(int),1,H-2); jo&=(yv>2)&(yv<H-3)
                if jo.sum()<50: sc.append(0); continue
                x=cols[jo]; yy=yi[jo]; o=np.argsort(x); x=x[o]; yy=yy[o]; e=0
                for a in g: # összefüggő, azonos előjelű él: a darabok átlagának nagysága
                    t=a[yy,x]; n=max(1,len(t)//40); e+=np.mean([abs(b.mean()) for b in np.array_split(t,n)])
                sc.append(e)
            sc=np.array(sc); p=sc*np.exp(-.5*(np.log(rs)/.22)**2); j=int(p.argmax()); alap=np.percentile(sc,60)+.12; per.append((nm,float(rs[j]),float(sc[j]/alap),len(cols)))
        if per: napl.append((i+1,nev,round(s,2),tam,[(a,round(s*b,2),round(e,1),n) for a,b,e,n in per]))
        jo=[(b,e*min(n,400)**.5) for a,b,e,n in per if e>1.9]
        if not jo: continue
        if len(jo)==2 and abs(np.log(jo[0][0]/jo[1][0]))>.10: jo=[max(jo,key=lambda t:t[1])] if max(j[1] for j in jo)>1.6*min(j[1] for j in jo) else []
        if jo: r=float(np.exp(sum(np.log(b)*e for b,e in jo)/sum(e for _,e in jo))); ki[i]=(w,s*r)+tuple(q[2:]); napl[-1]=napl[-1]+('→ %.2f'%(s*r),)
    return ki,napl
if __name__=='__main__':
    G=pickle.load(open('helyek3.pkl','rb')); TT=pickle.load(open('haromszogelt.pkl','rb'))
    for k in sys.argv[1:]:
        z=np.load(f'siklab/{k}.npz'); S=[(z['w'][i],float(z['s'][i]),str(z['nev'][i])) for i in range(len(z['s']))]; h=G[k]['h']; S=[(w,BELM-h,n) if n=='mennyezet' and abs(np.log(s/(BELM-h)))<.40 else (w,s,n) for w,s,n in S]; ki,n=merd(k,S,z['lab'],TT.get(k,np.zeros((0,5))),G[k]['R'],h); print(k,'mennyezet',[round(q[1],3) for q in S if q[2]=='mennyezet']); [print('   ',*q) for q in n]
