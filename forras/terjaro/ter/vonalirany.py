# A falak iránya minden fotón az egyenes élekből (padlófuga, ajtó- és ablakszél, bútor): a vízszintes élek iránya 90 fokos lépésekben ugyanaz
from kozos import *
import pickle,sys
def szakaszok(k,f=900,s=1400):
    I=cv2.imread(IMG+k+'-8k.jpg'); I=cv2.imread(IMG+k+'.jpg') if I is None else I; I=cv2.cvtColor(I,cv2.COLOR_BGR2GRAY); I=cv2.resize(I,(4096,2048),interpolation=cv2.INTER_AREA); lsd=cv2.createLineSegmentDetector(cv2.LSD_REFINE_ADV); R=[]
    for p in (-55,0,50):
        for y in np.arange(0,1,1/8 if p else 1/10):
            fov=2*np.degrees(np.arctan(.5*s/f)); d=view_rays(s,fov,y,p); V=render(I,d); L=lsd.detect(V)[0]
            if L is None: continue
            L=L.reshape(-1,4); l=np.hypot(L[:,2]-L[:,0],L[:,3]-L[:,1]); L=L[l>60]; l=l[l>60]
            a=np.array([d[min(s-1,int(b[1])),min(s-1,int(b[0]))] for b in L]) if 0 else None
            phi=2*np.pi*y;pp=np.radians(p); fw=np.array([np.cos(phi)*np.cos(pp),np.sin(pp),np.sin(phi)*np.cos(pp)]); ri=np.array([-np.sin(phi),0,np.cos(phi)]); up=np.cross(ri,fw); up=up if up[1]>0 else -up
            g=lambda x,yy:((x-s/2)/f)[:,None]*ri-((yy-s/2)/f)[:,None]*up+fw
            A=g(L[:,0]+.5,L[:,1]+.5);B=g(L[:,2]+.5,L[:,3]+.5); N=np.cross(A,B); N/=np.linalg.norm(N,axis=1,keepdims=True); R.append(np.c_[N,l,(A+B)/2/np.linalg.norm((A+B)/2,axis=1,keepdims=True)])
    return np.concatenate(R)
def irany(k,kiir=False):
    R=szakaszok(k); N=R[:,:3]; l=R[:,3]; m=R[:,4:7]
    h=np.stack([N[:,2],-N[:,0]],1); hn=np.hypot(h[:,0],h[:,1])          # N × fel vízszintes összetevője = a vízszintes irány
    # megbízhatóság: ha az él síkja majdnem vízszintes (N függőleges), az irány határozatlan
    ok=(hn>.35); a=np.degrees(np.arctan2(h[:,1],h[:,0]))[ok]%90; w=(np.minimum(l,400)*hn**2)[ok]
    # a függőleges élek (N vízszintes, az él a zenit felé megy) bármilyen irányt adnának: ki
    t=np.cross(N,np.c_[m]); vert=np.abs(t[:,1])[ok]>.985*np.sqrt(np.maximum(1e-9,1-m[ok,1]**2)); a,w=a[~vert],w[~vert]
    H,_=np.histogram(a,bins=900,range=(0,90),weights=w); K=np.exp(-.5*(np.arange(-20,21)*.1/.35)**2); S=np.convolve(np.r_[H[-20:],H,H[:20]],K,'same')[20:-20]; i=S.argmax(); c=(i+.5)*.1
    for q in (1.2,.6,.4): e=(a-c+45)%90-45; g=np.abs(e)<q; c=(c+np.average(e[g],weights=w[g]))%90
    S2=S.copy(); idx=np.arange(900); S2[np.abs((idx*.1-c+45)%90-45)<3]=0; return c,float(S.max()/np.median(S)),float(S.max()/max(1,S2.max())),(S2.argmax()+.5)*.1
if __name__=='__main__':
    T=pickle.load(open('tajolas.pkl','rb')); t=T[1]; K=sys.argv[1:] or [k for k in SC if not k.startswith(('strand','steg'))]; F={}
    for k in K:
        c,q,r,m=irany(k); F[k]=(c,q,r); e=(c-t[k]+45)%90-45; print(f'{k:22s} élekből {c:6.2f}°  kiemelkedés {q:5.1f} / a másodikhoz {r:4.2f} ({m:4.1f}°)   tájolás {t[k]%90:6.2f}°  eltérés {e:6.2f}°',flush=True)
    if not sys.argv[1:]: pickle.dump(F,open('vonalirany.pkl','wb'))
