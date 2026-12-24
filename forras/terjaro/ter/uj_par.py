from dlg import *; import pickle,sys
from parok2 import solve
P=[('fedett-bejaro','korvett-bejarat'),('korvett-bejarat','korvett-eloszoba'),('korvett-bejarat','korvett-konyha'),('korvett-bejarat','korvett-nappali'),('dingi-terasz','fedett-bejaro'),('dingi-terasz','oldal-bejaro'),
('korvett-nappali','korvett-teraszajto'),('korvett-terasz','korvett-teraszajto'),('korvett-konyha','korvett-teraszajto'),('kapu','korvett-teraszajto'),
('schooner-bejarat','schooner-eloter'),('schooner-bejarat','schooner-terasz2'),('schooner-bejarat','schooner-terasz'),('schooner-terasz','schooner-terasz2'),('schooner-bejarat','schooner-konyha'),('schooner-bejarat','schooner-nappali2'),
('dingi-terasz','korvett-bejarat'),('hatso-lepcso','schooner-terasz'),('hatso-lepcso','schooner-bejarat'),('schooner-eloter','schooner-terasz'),('korvett-eloszoba','korvett-teraszajto'),('dingi-eloter','dingi-terasz'),('dingi-terasz','hatso-lepcso'),('dingi-terasz','kapu')]
f='uj_par.pkl'; R=pickle.load(open(f,'rb')) if os.path.exists(f) else {}
ST={'emelet','lepcsohaz'}
for a,b in P:
    if (a,b) in R: continue
    t=time.time(); A=pano(a);B=pano(b)
    # nézetpárok rangsora gyors leíró-hasonlóságból
    sc=[]
    for i,(ka,da,ba) in enumerate(A):
        for j,(kb,db,bb) in enumerate(B):
            Sm=da@db.T; m=Sm.argmax(1); mu=Sm.argmax(0)[m]==np.arange(len(da)); s=np.partition(Sm,-2,axis=1)[:,-2]; r=np.sqrt(np.maximum(2-2*Sm.max(1),0))/np.sqrt(np.maximum(2-2*s,1e-6)); sc.append((int((mu&(r<.9)).sum()),i,j))
    sc.sort(reverse=True); X=[];Y=[]
    for c,i,j in sc[:22]:
        p,q,s=lg(A[i],B[j],.2)
        if len(p)>=6: X.append(A[i][2][p]);Y.append(B[j][2][q])
    if not X: print(a,b,'nincs'); R[(a,b)]=(0,None,None,None); continue
    X=np.concatenate(X);Y=np.concatenate(Y); q=np.round(np.concatenate([X,Y],1)/.006).astype(int); _,ix=np.unique(q,axis=0,return_index=True); X,Y=X[ix],Y[ix]
    st=a in ST or b in ST or (a,b)==('fedett-bejaro','folyoso-fregatt')
    c,s,X2,Y2=solve(X,Y,.95 if st else .3,np.radians(1.1)); R[(a,b)]=(c,s,X2,Y2)
    print(a,b,'párok',len(X2),'illeszkedik',c,None if s is None else (round(float(np.degrees(s[0]))%360,1),np.round(s[1],2).tolist()),round(time.time()-t),'s',flush=True)
    pickle.dump(R,open(f,'wb'))
