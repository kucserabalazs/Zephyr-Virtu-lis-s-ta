# minden helyszín iránya az alaprajzon: a falak iránya (mélységből) adja a pontos szöget 90 fokos bizonytalansággal, a nyilak és a mért helyek a negyedet
from kozos import *; import pickle
from poz0 import yaw0
def falirany(k):
    """a falak iránya a panoráma saját terében (fok, 0..90)"""
    D=cv2.resize(np.load(f'mely/{k}.npy'),(512,256),interpolation=cv2.INTER_AREA); u,v=np.meshgrid((np.arange(512)+.5)/512,(np.arange(256)+.5)/256); d=dir_uv(u,v); P=d*D[...,None]
    Pu=np.roll(P,-4,1)-np.roll(P,4,1); Pv=np.zeros_like(P); Pv[4:-4]=P[8:]-P[:-8]; n=np.cross(Pu,Pv); n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9
    m=(np.abs(n[...,1])<.22)&(v>.3)&(v<.72); a=np.degrees(np.arctan2(n[...,2],n[...,0]))[m]%90; w=(np.sin(np.pi*v)*np.minimum(D,6)**0.5)[m]
    h,_=np.histogram(a,bins=180,range=(0,90),weights=w); h=np.convolve(np.r_[h[-12:],h,h[:12]],np.hanning(13),'same')[12:-12]; i=h.argmax(); c=np.exp(4j*np.radians(a)); g=np.abs((a-(i+.5)/2+45)%90-45)<5; z=(c[g]*w[g]).sum(); return float(np.degrees(np.angle(z))/4%90),float(h.max()/h.mean())
if __name__=='__main__':
    G=pickle.load(open('helyek3.pkl','rb')); F={k:falirany(k) for k in list(SC) if os.path.exists(f'mely/{k}.npy')}; F['emelet']=falirany('emelet')
    # részenként közös falirány a világban: a panoráma-irány (fok) - psi
    T={}
    for r in sorted({G[k]['resz'] for k in G}):
        K=[k for k in G if G[k]['resz']==r and k in F]; z=sum(np.exp(4j*np.radians(F[k][0]-np.degrees(G[k]['psi'])))*max(0,F[k][1]-1.5) for k in K); base=np.degrees(np.angle(z))/4%90
        el=[((F[k][0]-np.degrees(G[k]['psi'])-base+45)%90-45) for k in K]; print('rész',len(K),'falirány a közös térben %.1f°'%base,'szórás',dict(zip(K,np.round(el,1).tolist())))
        for k in K: T[k]=(np.degrees(G[k]['psi'])+base)  # ennyi a falirány a panorámában (mod 90)
    for k in SC:
        if k in F and k not in T: T[k]=F[k][0]
    # negyed kiválasztása: a nyilakból (yaw0): panoráma-irány = tervirány + psi_terv
    O={}
    for k in SC:
        if k not in F: continue
        y,c=yaw0(k)
        if y is None: O[k]=None; continue
        g=np.degrees(y); q=round((g-T[k])/90); O[k]=T[k]+90*q; print(f'{k:22s} nyilakból {g%360:6.1f} (súly {c:.1f}) falakból {O[k]%360:6.1f} eltérés {((g-O[k]+180)%360-180):5.1f}')
    pickle.dump((O,T,F),open('tajolas.pkl','wb'))
