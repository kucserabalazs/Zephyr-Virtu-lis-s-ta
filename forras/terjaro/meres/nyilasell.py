# minden fotón: a látható ajtónyílások közepén nem maradt-e fal
import sys,os; os.chdir('/home/claude/build/ter'); sys.path.insert(0,'.'); sys.path.insert(0,'../makett'); K=sys.argv[1:]; sys.argv=['x']
from modellmelyseg import *
rossz=0
for nev in LAK:
    ids,R,p,T0,C0,E0,F0=lakas(nev); ym,Sz,Aj=pozok(nev)[3:]; ir,lo,hi,sik,ol,h=Z.kulso(nev)[0]; NY=[('be',ir,lo,hi,sik)]+[('a%d'%i,'x' if n[1]-n[0]>n[3]-n[2] else 'z',*((n[0],n[1]) if n[1]-n[0]>n[3]-n[2] else (n[2],n[3])),None) for i,n in enumerate(Aj)]
    for k,r,t in zip(ids,R,p):
        if not os.path.exists(f'melyw/{k}-m.npz'): continue
        m=np.load(f'melyw/{k}-m.npz'); dm=np.exp(m['dm'].astype(np.float32)); f=m['f']; DP=EX.melyseg0(k); DP=cv2.resize(DP,(W_,H_),interpolation=cv2.INTER_NEAREST) if DP.shape!=(H_,W_) else DP
        for n,i_,a,b,s_ in NY:
            if s_ is None: ny=Aj[int(n[1:])]; s_=(ny[2]+ny[3])/2 if i_=='x' else (ny[0]+ny[1])/2; vast=.13
            else: vast=.03
            q=np.linspace(a+.15,b-.15,9); yy=np.linspace(ym+.9,ym+1.8,6); S=np.array([(u,y,s_) if i_=='x' else (s_,y,u) for u in q for y in yy]); u,v,z=vet(S,r,t); ui,vi=np.round(u).astype(int)%W_,np.clip(np.round(v).astype(int),0,H_-1); fal=(f[vi,ui]==0)&(np.abs(dm[vi,ui]-z)<np.maximum(.10,z*.05)); mert=(np.log(DP[vi,ui]/z)>.10); q=(fal&mert).mean()
            if q>.25: rossz+=1; print(k,n,'fal az ajtónyílásban: %.0f%%'%(100*q))
print('hibás nyílás:',rossz)
