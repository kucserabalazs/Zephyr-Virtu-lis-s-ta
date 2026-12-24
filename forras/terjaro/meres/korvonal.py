# a modell mélységugrásainak körvonala a 360°-os fotón, kivágva: python3 korvonal.py ki 'hely u v fél-szélesség(0-1)' …
import sys; ar=sys.argv[1:]; sys.argv=['x']; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
import os; os.chdir('/home/claude/build/ter')
from modellmely import *
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'; MOD={}; S=[]; W4,H4=4096,2048; import pickle
for q in ar[1:]:
    q=q.split(); k=q[0]; nev=k.split('-')[0]
    if nev not in MOD: MOD[nev]=lakas(nev)
    ids,R,p,T,C,E,F=MOD[nev]; i=ids.index(k)
    if q[1][0]=='@': P=np.array([float(w) for w in q[1][1:].split(',')]); P[1]+=pozok(nev)[3]; e=(P-p[i])@R[i]; e/=np.linalg.norm(e); u,v,fw=float(np.arctan2(e[2],e[0])/2/np.pi%1),float(np.arccos(e[1])/np.pi),float(q[2])
    else: u,v,fw=map(float,q[1:4])
    X=np.ascontiguousarray(((T-p[i])@R[i]).reshape(-1,9)); D=np.full((H4,W4),60,np.float32); ix=np.full((H4,W4),-1,np.int32); LSU.sugar(X,len(X),W4,H4,D,ix)
    l=np.log(D); c=C[ix]; g=np.zeros(D.shape,bool); g[:,1:]|=(np.abs(np.diff(l,axis=1))>.03)|(c[:,1:]!=c[:,:-1]); g[1:]|=(np.abs(np.diff(l,axis=0))>.03)|(c[1:]!=c[:-1])
    im=cv2.imread(IMG+k+'-8k.jpg'); w=int(fw*W4); x0,y0=int(u*W4)-w,int(np.clip(v*H4-w*.75,0,H4-int(w*1.5))); xs=np.arange(x0,x0+2*w)%W4; h=int(w*1.5); o=im[2*y0:2*(y0+h)][:,np.stack([xs*2,xs*2+1],1).ravel()].copy(); m=cv2.resize(g[y0:y0+h][:,xs].astype(np.uint8),(o.shape[1],o.shape[0]),interpolation=cv2.INTER_NEAREST)>0; o[m]=(0,0,255); o=cv2.resize(o,(1000,750),interpolation=cv2.INTER_AREA); cv2.putText(o,'%s x0=%d y0=%d w=%d'%(k,x0,y0,w),(8,24),0,.7,(255,0,255),2); S.append(o)
while len(S)%2: S.append(np.zeros_like(S[0]))
cv2.imwrite(ar[0],np.vstack([np.hstack(S[i:i+2]) for i in range(0,len(S),2)]),[1,86])
