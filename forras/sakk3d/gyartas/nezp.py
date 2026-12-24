import sys
from nezo import *; from geo import *; import figurak as fg
def cols(k,team=ARANY):
    kk=np.floor(k).astype(int); fr=(k-kk)/.99; C=np.zeros((len(k),3)); m=np.zeros(len(k)); r=np.full(len(k),.2)
    T={0:(team,1,.2),1:(NAVYC,0,.1),2:(REDC,0,.1),3:((.5,0,.02),0,.05),4:((.03,.05,.1),0,.05),5:(team,1,.35),6:((.30,.26,.22),0,.9),7:((.12,.30,.05),0,.7),8:((.05,.05,.06),1,.4),9:((.85,.8,.68),0,.7),10:(ARANY,1,.2),11:((.03,.10,.32),0,.1),12:((3,2.4,1.2),0,.1),13:((.22,.07,.03),0,.3)}
    for i,(c,a,b) in T.items(): q=kk==i; C[q]=c; m[q]=a; r[q]=b
    q=kk==11; C[q]=C[q]*(1-fr[q,None])+np.array([.9,.93,.95])*fr[q,None]; q=kk==6; C[q]*=(.7+.7*fr[q,None]); q=kk==7; C[q]*=(.7+.8*fr[q,None]); return C,m,r
def part(m,team=ARANY,off=(0,0,0)): v,n,u,k,f=m.arr(); C,mt,r=cols(k,team); return (v+np.array(off),f,n,C,mt,r)
if __name__=='__main__':
    d=int(sys.argv[1]); a=[]
    def fig(*fns): m=M(); [m.join(x) for x in fns]; return m
    F=[fig(fg.talp(d),fg.bak(d),fg.bak_kotel(d)),fig(fg.talp(d),fg.oszlop(d),*[] ),fig(fg.talp(d),fg.torony(d),fg.sziklak(d),fg.bokor(d)),fig(fg.talp(d),fg.hullamtalp(d)),fig(fg.talp(d),fg.szobortalp(d))]; F[1].join(fg.kerek(d),T((0,fg.YC,0)))
    for f in F: print(f.tris(),weld_check(f)[0])
    for f,t in zip(F,(ARANY,EZUST,ARANY,ARANY,EZUST)): a.append(kep([part(f,t)],420,900,12,14,(0,2.8,0),6.2))
    sor(a,'/tmp/a.jpg'); a=[]
    for f,cy,sc,yw in ((F[0],1.0,2.6,0),(F[2],1.5,2.8,-20),(F[3],1.2,2.6,20),(F[3],1.2,2.6,200)): a.append(kep([part(f,ARANY)],520,520,yw,22,(0,cy,0),sc))
    sor(a,'/tmp/b.jpg')
