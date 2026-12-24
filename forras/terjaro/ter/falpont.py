# A szobák falsíkjainak pontosítása: a sarkok függőleges élei és a mennyezet vonalai minden fotón a helyükre kerülnek (a fotók helyével felváltva).
# A falhoz simuló bútoroldalakat is a falakkal együtt mozdítja; az eredmény a makett/szobak.py és a makett/berendezes.py fájlba kerül.  python3 falpont.py [lakás…]
import sys; import pontosit as PO; from pontosit import *; import szobak as Z
def eltol(SZ,ir,ert,d): return {n:[tuple(round(c+(d if q==ir and abs(c-ert)<1e-6 else 0),5) for q,c in enumerate(P)) for P in L] for n,L in SZ.items()}
def szamir(c): t=('%.3f'%c).rstrip('0').rstrip('.'); return '0.' if t in('0','-0') else t.replace('0.','.',1) if abs(c)<1 else t
def betolt(nev,S,M): Z.MENNYEZET[nev]=tuple(round(float(q),3) for q in M); Z.SZOBA[nev]={n:L for n,L in S.items() if n!='furdo'}; Z.FURDOSZOBA[nev]=S['furdo']
def sokszogek():
    """az új falhelyek beírása a makett/szobak.py-ba"""
    p='/home/claude/build/makett/szobak.py'; s=open(p).read(); i=s.index("SZOBA={"); j=s.index("AJTO={",i); f=lambda L:'['+','.join('(%s,%s)'%(szamir(a),szamir(b)) for a,b in L)+']'
    s=s[:i]+"SZOBA={\n"+",\n".join(" '%s':{%s}"%(n,",\n            ".join("'%s':%s"%(k,f(v)) for k,v in Z.SZOBA[n].items())) for n in Z.SZOBA)+"}\n"+s[j:]
    i=s.index("MENNYEZET={"); j=s.index("      #",i); s=s[:i]+"MENNYEZET={"+",".join("'%s':(%.3f,%.3f)"%(n,*m) for n,m in Z.MENNYEZET.items())+"}"+s[j:]
    i=s.index("FURDOSZOBA={"); j=s.index("def terv(",i); open(p,'w').write(s[:i]+"FURDOSZOBA={"+",\n    ".join("'%s':%s"%(n,f(L)) for n,L in Z.FURDOSZOBA.items())+"}\n"+s[j:])
def falkovet(nev,REGI,UJ):
    """a falhoz simuló bútoroldalak a falakkal együtt mozdulnak"""
    src=open(FAJL).read(); D,ko=darabok(src,nev); ym=pozok(nev)[3]; cs=[]; W=[{},{}]
    for n in REGI:
        for P,Q in zip(REGI[n],UJ[n]):
            for q in (0,1): W[q].setdefault(P[q],[]).append(Q[q]-P[q])
    for d in D:
        E=elek_(d,d['p'],ko[0],ym)
        for q in range(len(d['p'])):
            if d['szog'][q] or not len(E): continue
            p2=d['p'].copy(); p2[q]+=.01; e=elek_(d,p2,ko[0],ym)
            if len(e)!=len(E): continue
            m=np.abs(e-E).reshape(-1,3).max(0); t=int(m.argmax())
            if m.max()<1e-4 or t==1: continue
            w=W[0 if t==0 else 1]; k=min(w,key=lambda c:abs(c-d['p'][q]))
            if abs(k-d['p'][q])<.036: cs.append((d['hol'][q],d['p'][q]+float(np.mean(w[k]))))
    open(FAJL,'w').write(ir(src,cs))
if __name__=='__main__':
    for nev in sys.argv[1:] or LAK:
        H=pickle.load(open('modellhely.pkl','rb')); S0={k:[tuple(q) for q in v] for k,v in pozok(nev)[4].items()}; S=dict(S0); M=Z.MENNYEZET[nev]; parosok=[]
        for sav,sg in ((16,8.),(12,6.),(9,4.5),(7,3.2),(7,3.2),(7,3.2)):
            betolt(nev,S,M); ids,R,p,T,C,E,F=lakas(nev); ym=pozok(nev)[3]; O=np.arange(-sav,sav+.5,.5); FA=np.array(felek(S,ym,M),float); par=sorted({(q,c) for L in S.values() for P in L for q,c in enumerate(P)}); nf=len(par); obs=[]; hib=[]
            for k,r,t in zip(ids,R,p):
                Ta,_=ajtolapok(nev,k,ym); g=kep_fel(k); X,De,ix=sugarak(r,t,np.concatenate([T,Ta]),None); L=np.log(De)
                for x,y,nx,ny,o,h,jo,er,S3,ei,se in elmeres(g,L,r,t,[tuple(f) for f in FA],False,O,sg):
                    if jo and er>1.7: q=np.linspace(0,len(x)-1,min(10,len(x))).round().astype(int); obs.append((r,t,ei,se[q],nx[q],ny[q],o[q],np.sqrt(min(h,400)/len(q))*min(1.5,er-1))); hib.append((abs(float(np.mean(o))),h))
            J=[];b=[];w=[]; F2=[np.array(felek(eltol(S,q,c,.002),ym,M),float) for q,c in par]+[np.array(felek(S,ym,(M[0]+.002*(a==0),M[1]+.002*(a==1))),float) for a in (0,1)]
            for r,t,i,se,nx,ny,o,ww in obs:
                f=lambda e:e[i][0]+(e[i][1]-e[i][0])*((se+1)/2)[:,None]; x0,y0,_=vet(f(FA),r,t); Zs=np.zeros((len(o),nf+2))
                for a,e2 in enumerate(F2): x1,y1,_=vet(f(e2),r,t); Zs[:,a]=(((x1-x0+W_/2)%W_-W_/2)*nx+(y1-y0)*ny)/.002
                J.append(Zs); b.append(o); w.append(np.full(len(o),ww))
            J,b,w=np.concatenate(J),np.concatenate(b),np.concatenate(w); Pr=np.eye(nf+2)*6/.05**2; x=np.zeros(nf+2)
            for _ in range(15): e=b-J@x; q=w**2/(1+(e/1.5)**2); x=np.linalg.solve((J*q[:,None]).T@J+Pr,(J*q[:,None]).T@b)
            x=np.clip(x,-.05,.05); M=(round(float(M[0]+x[nf]),4),round(float(M[1]+x[nf+1]),4)); S={n:[tuple(round(c+x[par.index((q,c))],4) for q,c in enumerate(P)) for P in L] for n,L in S.items()}; hi=np.array(hib); print('%s ±%d  élek %d  átlagos eltérés %.2f képpont, legnagyobb mozdulás %.1f cm, belmagasság %.3f %.3f'%(nev,sav,len(hi),np.average(hi[:,0],weights=hi[:,1]),100*np.abs(x).max(),*M),flush=True)
            betolt(nev,S,M); H.update(egyutt(nev,sav,sg)); parosok.append(0)
            pickle.dump(H,open('modellhely.pkl','wb'))
        S={n:[tuple(round(float(c),3) for c in P) for P in L] for n,L in S.items()}; falkovet(nev,S0,S); betolt(nev,S,M); sokszogek()
        for n in S: print('   ',n,'régi',S0[n],'\n    ',' '*len(n),'új  ',[tuple(round(c,3) for c in P) for P in S[n]])
