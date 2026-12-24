import sys; sys.path.insert(0,'/home/claude/build/ter')
import os; os.chdir('/home/claude/build/ter')
from melykorr import *
from padlotav import padlo
E=pickle.load(open('graf2.pkl','rb')); G=pickle.load(open('helyek3.pkl','rb'))
for k in G: G[k]['s']=G[k]['h']/(LP.PAD[k][0]*(1 if forras(k)=='mely' else np.exp(np.median(mely(k)))/np.median(np.load(f'mely/{k}.npy'))))
for k in ('korvett-bejarat','korvett-teraszajto','dingi-terasz','schooner-bejarat','schooner-terasz'): G[k]['s']=G[k]['h']/padlo(k)[1]
# csak a háromszögelt pontok (padló- és dobozminta nélkül)
S={k:[] for k in G}
for (a,b),e in E.items():
    if (a,b) in KM.ROSSZ: continue
    q=parhely((a,b),e,G)
    if q is None: continue
    za,zb,er,par=haromszog(*q,e['A'],e['B']); g=(za>.15)&(zb>.15)&(er<.45)&(par>.6); sg=.10/np.maximum(par,1e-3)
    if b.endswith('-furdo'):
        from furdopoz import tukorben; g&=~tukorben(b.split('-')[0],e['B'])
    for k,d,z in((a,e['A'],za),(b,e['B'],zb)):
        if k in S: S[k].append(np.c_[d[g],np.log(np.minimum(z[g],70)),1/(sg[g]**2+.012**2)])
pickle.dump({k:np.concatenate(v) if v else np.zeros((0,5)) for k,v in S.items()},open('haromszogelt.pkl','wb')); print({k:sum(len(x) for x in v) for k,v in S.items()})
