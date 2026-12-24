from celzott import *
f='cel_par.pkl'
def egy(a,b,komb,st=True,ym=.95,th=.2):
    X=[];Y=[];r=[];VA={};VB={}
    for va,vb in komb:
        if va not in VA: VA[va]=nezet(a,*va)
        if vb not in VB: VB[vb]=nezet(b,*vb)
        i,j,s=lg(VA[va],VB[vb],th); r.append(len(i))
        if len(i)>=5: X.append(VA[va][2][i]);Y.append(VB[vb][2][j])
    if not X: print(a,b,'nincs',r); return
    X=np.concatenate(X);Y=np.concatenate(Y); q=np.round(np.concatenate([X,Y],1)/.004).astype(int); _,ix=np.unique(q,axis=0,return_index=True); X,Y=X[ix],Y[ix]
    for th2 in (.5,.8,1.1):
        c,s,*_=solve(X,Y,ym,np.radians(th2)); print(a,b,'párok',len(X),r,'| küszöb',th2,fmt(c,s),flush=True)
    R=pickle.load(open(f,'rb')); R[(a,b)]=(X,Y,None,None); pickle.dump(R,open('cel_lepcso.pkl','wb')); return X,Y
import itertools
P=lambda A,B: list(itertools.product(A,B))
S={}
S[('emelet','lepcsohaz')]=egy('emelet','lepcsohaz',P([(.42,-14,30),(.42,-14,46),(.38,-5,60)],[(.06,0,46),(.06,0,70),(.92,5,60),(.9,0,80)])+P([(.3,10,60),(.45,-30,70)],[(.85,10,60),(.9,0,80)]))
S[('emelet','fedett-bejaro')]=egy('emelet','fedett-bejaro',P([(.42,-14,30),(.42,-14,46),(.38,-5,60)],[(.72,0,50),(.7,0,78),(.4,0,78)]))
S[('emelet','folyoso-fregatt')]=egy('emelet','folyoso-fregatt',P([(.33,12,36),(.35,8,56),(.3,8,78)],[(.6,0,60),(.7,0,78),(.85,0,78),(.3,0,78)]))
S[('emelet','folyoso-kaloz')]=egy('emelet','folyoso-kaloz',P([(.33,12,36),(.35,8,56),(.3,8,78)],[(.1,0,60),(.2,0,78),(.05,0,78),(.6,0,78)]))
S[('fedett-bejaro','lepcsohaz')]=egy('fedett-bejaro','lepcsohaz',P([(.95,0,60),(.05,5,70),(.72,0,60),(.6,0,78)],[(.06,0,46),(.03,0,70),(.92,0,60),(.8,10,70)]),ym=.3)
pickle.dump(S,open('lepcso_par.pkl','wb'))
