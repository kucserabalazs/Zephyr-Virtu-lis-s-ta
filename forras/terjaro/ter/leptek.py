# a táv becslése négyféleképpen (kameramagasság = 1,6 m): padlópontok a két képen, közeli pontok, minden pont
from kozos import *; import pickle,sys
E=pickle.load(open('graf2.pkl','rb')); PAD=pickle.load(open('padlo.pkl','rb')); HK=1.6
DM={}
HALO_RAW={'fregatt-halo':3.45,'fregatt-halo2':3.45,'korvett-halo2':3.35,'schooner-halo':2.95}
ERK={'fregatt-erkely','fregatt-erkely2','fregatt-erkely-halo'}
def nadir():
    # a kamera alatti (-85..-70 fok) nyers magasság: ez biztosan a padló (a hálószobákban ágy, ott kézi érték)
    u,v=np.meshgrid((np.arange(256)+.5)/256,(np.arange(128)+.5)/128); d=dir_uv(u,v); el=np.degrees(np.arcsin(d[...,1])); m=(el>=-85)&(el<-70)
    for k in PAD:
        D=cv2.resize(np.load(f'mely/{k}.npy'),(256,128),interpolation=cv2.INTER_NEAREST); PAD[k]=(HALO_RAW.get(k,float(np.median((-D*d[...,1])[m]))),.5)
nadir()
def D_(k):
    if k not in DM: DM[k]=np.log(np.load(f'mely/{k}.npy'))
    return DM[k]
def dep(k,b):
    D=D_(k); u,v=uv_dir(b); H,W=D.shape; return np.exp(cv2.remap(D,(u*W-.5).astype(np.float32)[:,None],(v*H-.5).astype(np.float32)[:,None],cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)[:,0])*HK/PAD[k][0]
def tri(R,t,A,B):
    a=A@R.T; ab=(a*B).sum(1);at=a@t;bt=B@t;den=np.maximum(1-ab**2,1e-9); return (-at+ab*bt)/den,(bt-ab*at)/den,np.degrees(np.arccos(np.clip(ab,-1,1)))
def wmed(x,w): j=np.argsort(x); c=np.cumsum(w[j]); return x[j][np.searchsorted(c,c[-1]/2)]
def becsles(p,e):
    a,b=p; za,zb,par=tri(e['R'],e['t'],e['A'],e['B']); g=(par>1.5)&(za>0)&(zb>0); r={}
    for n,k,d,z in(('A',a,e['A'],za),('B',b,e['B'],zb)):
        D=dep(k,d); 
        hr=-D*d[:,1]/HK; f=g&(d[:,1]<-.17)&(hr>.78)&(hr<1.12)&(not(a in ERK or b in ERK))   # a mélységtérkép szerint a padlón van
        if f.sum()>=8: x=np.log(HK/-d[f,1])-np.log(z[f]); r['padlo'+n]=(float(np.exp(np.median(x))),float(np.median(np.abs(x-np.median(x)))),int(f.sum()))
        x=np.log(D[g])-np.log(z[g]); w=1/(D[g]**2+.3); r['kozel'+n]=float(np.exp(wmed(x,w))); r['mind'+n]=float(np.exp(np.median(x)))
    return r
if __name__=='__main__':
    for p,e in sorted(E.items()):
        if len(sys.argv)>1 and not any(q in p for q in sys.argv[1:]): continue
        r=becsles(p,e); f=lambda k:(f"{r[k][0]:.2f}±{100*r[k][1]:.0f}% ({r[k][2]})" if k in r else '-')
        print(f"{p[0]:20s}{p[1]:20s} padló {f('padloA'):>18s} {f('padloB'):>18s} | közel {r['kozelA']:.2f} {r['kozelB']:.2f} | mind {r['mindA']:.2f} {r['mindB']:.2f}")
