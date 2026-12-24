# dobozok (hűtő, pult, oldallap, polc) pontos helye: az élek minden fotón a kép éleire essenek
import sys,os; os.chdir('/home/claude/build/ter'); sys.path.insert(0,'.'); sys.path.insert(0,'../makett'); ar=sys.argv[1:]; sys.argv=['x']
from modellmelyseg import *
import re
src=open('../makett/berendezes.py').read(); PM={}
for nev in ar or LAK:
    m=re.search(r'\ndef %s\(s\):(.*?)(?=\ndef |\Z)'%nev,src,re.S).group(1); P=float(re.search(r'\bP=([-.\d]+)',m).group(1)); ids,R,p,T0,C0,E0,F0=lakas(nev); ym=pozok(nev)[3]; g=[]
    for k,r,tt in zip(ids,R,p):
        if KINT(k): continue
        _,De,_=sugarak(r,tt,T0,C0); g.append((k,(r,tt,ELK(k),De*1.10)))
    for q in re.finditer(r's\.doboz\(([^()]*?),\(',m):
        a=q.group(1).split(','); ok_=not any(re.search(r'(?<![a-z.])[a-oq-z]\b',x.replace('s.teto','')) for x in a)
        if not ok_: continue
        a=[eval(x,{'P':P,'s':type('S',(),{'teto':2.55})}) for x in a]
        if len(a)!=6 or a[1]-a[0]<.015 or a[3]-a[2]<.015: continue
        def Q(x):
            x0,x1,z0,z1,y0,y1=x; B=lambda *c:[(u,v+ym,w) for u,v,w in c]
            return np.array([B((x0,y0,z0),(x0,y0,z1),(x0,y1,z1),(x0,y1,z0)),B((x1,y0,z0),(x1,y0,z1),(x1,y1,z1),(x1,y1,z0)),B((x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0)),B((x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)),B((x0,y1,z0),(x1,y1,z0),(x1,y1,z1),(x0,y1,z1))],float),np.array([(-1,0,0),(1,0,0),(0,0,-1),(0,0,1),(0,1,0)],float)
        lat=[(k,q_) for k,q_ in g if ertek(Q(a),[q_],0)[1]>120]
        if not lat: continue
        G=[q_ for k,q_ in lat]; n0=ertek(Q(a),G,0)[1]; f=lambda x,sz:(lambda e:e[0]*min(1,e[1]/(.75*n0)))(ertek(Q(x),G,sz)); x0=np.array(a,float); sg=np.array([.03]*4+[.004 if a[4]==0 else .015,.02]); x=kereso(f,x0,sg,np.random.default_rng(5),bunt=.06)
        e0=[ertek(Q(x0),[q_],0) for k,q_ in lat]; e1=[ertek(Q(x),[q_],0) for k,q_ in lat]; j=f(x,0)>f(x0,0)*1.04
        print('%s %s %.2f → %.2f %s  %s'%(nev,'✓' if j else '–',f(x0,0),f(x,0),' '.join('%.3f→%.3f'%(u,v) if abs(u-v)>.0045 else '%.3f'%u for u,v in zip(x0,x)),'  '.join('%s %.1f→%.1f/%d'%(k.split('-',1)[1],u[0],v[0],u[1]) for (k,_),u,v in zip(lat,e0,e1))),flush=True)
