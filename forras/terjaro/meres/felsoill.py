# a felső szekrények dobozának pontos helye: az élei minden fotón a kép éleire essenek
import sys,os; os.chdir('/home/claude/build/ter'); sys.path.insert(0,'.'); sys.path.insert(0,'../makett'); ar=sys.argv[1:]; sys.argv=['x']
from modellmelyseg import *
SZ={'korvett':('x',3.341,3.622,((3.89,4.73),(2.532,2.953)),1.46,2.088),'dingi':('z',2.753,3.019,((.162,.572),(1.437,2.252)),1.42,2.02),'fregatt':('x',-8.469,-8.21,((.89,1.692),(-.024,.05)),1.405,2.01),'kaloz':('z',2.99,3.25,((-.303,.141),(1.128,1.966)),1.46,2.08),'schooner':('z',3.187,3.465,((2.57,3.817),),1.459,2.081)}
def doboz_(t,elol,fal,a,b,y0,y1,ym):
    P=(lambda s,f,y:(s,y+ym,f)) if t=='x' else (lambda s,f,y:(f,y+ym,s)); V=(lambda a,b,c:(a,c,b)) if t=='x' else (lambda a,b,c:(b,c,a))
    Q=[[P(a,elol,y0),P(b,elol,y0),P(b,elol,y1),P(a,elol,y1)],[P(a,elol,y0),P(a,fal,y0),P(a,fal,y1),P(a,elol,y1)],[P(b,elol,y0),P(b,fal,y0),P(b,fal,y1),P(b,elol,y1)],[P(a,elol,y0),P(b,elol,y0),P(b,fal,y0),P(a,fal,y0)],[P(a,elol,y1),P(b,elol,y1),P(b,fal,y1),P(a,fal,y1)]]
    return np.array(Q,float),np.array([V(0,-1.,0),V(-1.,0,0),V(1.,0,0),V(0,0,-1.),V(0,0,1.)],float)
for nev in ar or SZ:
    t,elol,fal,S,y0,y1=SZ[nev]; ids,R,p,T0,C0,E0,F0=lakas(nev); ym=pozok(nev)[3]; g=[]
    for k,r,tt in zip(ids,R,p):
        if KINT(k) or k.endswith(('furdo','halo','halo2')): continue
        _,De,_=sugarak(r,tt,T0,C0); g.append((k,(r,tt,ELK(k),De*1.10)))
    for a,b in S:
        if b-a<.2: continue
        G=[q for k,q in g]; f=lambda x,sz:(lambda e:e[0]*min(1,e[1]/300))(ertek(doboz_(t,x[2],fal,x[0],x[1],x[3],x[4],ym),G,sz)); x0=np.array([a,b,elol,y0,y1]); rn=np.random.default_rng(4); x=kereso(f,x0,[.03,.03,.03,.03,.03],rn,bunt=.05)
        e=lambda x:' '.join('%s %.1f/%d'%(k.split('-',1)[1],*ertek(doboz_(t,x[2],fal,x[0],x[1],x[3],x[4],ym),[q],0)) for k,q in g)
        print(nev,'%.2f → %.2f'%(f(x0,0),f(x,0)),' '.join('%.3f→%.3f'%(u,v) for u,v in zip(x0,x))); print('   ',e(x0)); print('   ',e(x),flush=True)
