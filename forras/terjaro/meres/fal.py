import sys; sys.path.insert(0,'/home/claude/build/ter'); sys.path.insert(0,'/home/claude/build/makett')
from modellmely import *
# képpont (2048x1024) -> sugár; metszés adott síkkal: x=.., z=.., y=..
def pont(k,u,v,sik,ert):
    nev=k.split('-')[0]; ids,R,p,*_=lakas(nev); ym=pozok(nev)[3]; i=ids.index(k); r,t=R[i],p[i]; d=r@dir_uv(np.array((u+.5)/W_),np.array((v+.5)/H_)); q={'x':0,'y':1,'z':2}[sik]; e=ert+(ym if sik=='y' else 0); s=(e-t[q])/d[q]; P=t+d*s; return np.round([P[0],P[1]-ym,P[2]],3),np.round(s,2)
if __name__=='__main__':
    for a in sys.argv[1:]: k,u,v,s,e=a.split(','); print(a,*pont(k,float(u),float(v),s,float(e)))
