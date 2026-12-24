import sys,os; sys.path[:0]=['/home/claude/build/ter']; os.chdir('/home/claude/build/ter')
from melykorr import *; import json; from scipy.spatial.transform import Rotation as Rot
E=pickle.load(open('graf2.pkl','rb'))
def ter(d):
    J=json.load(open(d+'/ter.json')); D={}; W,H=J['W'],J['H']; kep={g:cv2.imread(d+'/'+c['f']) for g,c in J['cs'].items()}
    for k,h in J['h'].items(): im=kep[h['cs']][h['i']*H:(h['i']+1)*H].astype(np.int32); q=(im[...,1]<<2)|(im[...,2]>>6); D[k]=np.float32(h['lo']*np.exp(q/1023*np.log(h['hi']/h['lo'])))
    return J,D
ki={}
for nev,d in (('előtte',sys.argv[1]),('most',sys.argv[2])):
    J,D=ter(d); r={}
    for e in J['e']:
        a,b=e[0],e[1]; f=E.get((a,b)); cs=False
        if f is None: f=E.get((b,a)); cs=True
        if f is None: continue
        A,B=(f['B'],f['A']) if cs else (f['A'],f['B']); R=Rot.from_quat(e[3]).as_matrix(); t=np.array(e[2]); Pa=A*np.exp(minta(np.log(D[a]),A))[:,None]; Pb=(B*np.exp(minta(np.log(D[b]),B))[:,None])@R.T+t; m=t/2; n=lambda x:x/np.linalg.norm(x,axis=1,keepdims=True); r[(a,b)]=float(np.median(np.degrees(np.arccos(np.clip((n(Pa-m)*n(Pb-m)).sum(1),-1,1)))))
    ki[nev]=r
B=lambda p:all(q.split('-')[0] in('korvett','dingi','kaloz','fregatt','schooner') and not any(z in q for z in('terasz','erkely')) for q in p)
for nev in ki: v=[x for p,x in ki[nev].items() if B(p)]; w=list(ki[nev].values()); print('%-7s lakásokban: medián %.3f° 90%% %.3f° legrosszabb %.2f° (%d)   összes: medián %.3f° 90%% %.3f° (%d)'%(nev,np.median(v),np.percentile(v,90),max(v),len(v),np.median(w),np.percentile(w,90),len(w)))
print('legrosszabbak most:'); [print('  ',p,round(ki['előtte'].get(p,-1),2),'→',round(x,2)) for p,x in sorted(ki['most'].items(),key=lambda q:-q[1])[:16]]
print('ahol romlott:'); [print('  ',p,round(ki['előtte'][p],2),'→',round(x,2)) for p,x in ki['most'].items() if p in ki['előtte'] and x>ki['előtte'][p]*1.25+.05]
