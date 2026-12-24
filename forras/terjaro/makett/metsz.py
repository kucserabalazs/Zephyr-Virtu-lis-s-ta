# egy tárgy helye a lakásban: több fotón mért irányának metszéspontja – python3 metsz.py lakás k:u,k:u ...
from alap import *
def metsz(nev,L,_t={}):
    if nev not in _t: _t[nev]=pozok(nev)
    ids,R,p,ym,Sz,Aj=_t[nev]; A=[];B=[]; ir=[]
    for k,u in L:
        i=ids.index(nev+'-'+k); d=R[i]@dir_uv(np.array(u),np.array(.5)); d=d[[0,2]]/np.hypot(d[0],d[2]); n=np.array([-d[1],d[0]]); q=p[i][[0,2]]; A.append(n); B.append(n@q); ir.append((round(float(np.degrees(np.arctan2(d[1],d[0]))),1),np.round(q,2).tolist()))
    x=np.linalg.lstsq(np.array(A),np.array(B),rcond=None)[0]; r=np.array(A)@x-np.array(B); return np.round(x,2).tolist(),np.round(np.abs(r).max(),2),ir
if __name__=='__main__':
    for q in sys.argv[2:]: print(q,*metsz(sys.argv[1],[(t.split(':')[0],float(t.split(':')[1])) for t in q.split(',')]))
