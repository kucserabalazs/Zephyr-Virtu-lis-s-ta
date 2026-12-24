# a lakás síkjai a saját tengelyein: hol van, mettől meddig tart (a bútorok méretéhez)
from alap import *; import vilagsik as VS
SLK='siklabe' if os.path.isdir('siklabe') else 'siklab'
def felmer(ids,R,p):
    """a fotók síkjai a lakás tengelyein"""
    L=[]
    for k,rr,t in zip(ids,R,p):
        z=np.load(f'{SLK}/{k}.npz'); lab=z['lab']; D=mely_(k); H,W=lab.shape; st=2; u,v=np.meshgrid((np.arange(0,W,st)+.5)/W,(np.arange(0,H,st)+.5)/H); d=dir_uv(u,v); l=lab[::st,::st]; X=(d*D[::st,::st,None])@rr.T+t; sa=np.sin(np.pi*v)*(np.pi/H)*(2*np.pi/W)*st*st
        for i,(w,s,nev) in enumerate(zip(z['w'],z['s'],z['nev'])):
            if nev in('padló','mennyezet'): continue
            nw=rr@w; ax=int(np.abs(nw).argmax())
            if abs(nw[ax])<.965: continue
            m=l==i+1
            if m.sum()<60: continue
            P=X[m]; f=sa[m]; x=float((P[:,ax]*f).sum()/f.sum()); a,b=tgely(ax); tav=float(np.linalg.norm((P*f[:,None]).sum(0)/f.sum()-t)); e=np.zeros(3); e[ax]=np.sign(nw[ax])
            L.append(dict(k=k,i=i,nev=str(nev),e=e,x=x*e[ax],U=[np.percentile(P[:,a],[3,97]),np.percentile(P[:,b],[3,97])],ter=float(f.sum()),tav=tav,s=float(s),j='%d%+d'%(ax,e[ax]),sg=.010+.012*tav,g=''))
    return L
def csoportok(L):
    n=len(L); sz=list(range(n)); 
    def gy(i):
        while sz[i]!=i: sz[i]=sz[sz[i]]; i=sz[i]
        return i
    P=[(abs(L[i]['x']-L[j]['x']),i,j) for i in range(n) for j in range(i+1,n) if L[i]['j']==L[j]['j'] and L[i]['k']!=L[j]['k'] and abs(L[i]['x']-L[j]['x'])<.075 and VS.atfed(L[i],L[j])>.2]
    X={i:(L[i]['x'],L[i]['ter']**.5/L[i]['sg']**2) for i in range(n)}
    for _,i,j in sorted(P):
        a,b=gy(i),gy(j)
        if a!=b and abs(X[a][0]-X[b][0])<.075: w=X[a][1]+X[b][1]; X[b]=((X[a][0]*X[a][1]+X[b][0]*X[b][1])/w,w); sz[a]=b
    cs={}
    for i in range(n): cs.setdefault(gy(i),[]).append(i)
    return [(X[g][0],K) for g,K in cs.items()]
if __name__=='__main__':
    nev=sys.argv[1]; mt=float(sys.argv[2]) if len(sys.argv)>2 else .012; ids,R,p,ym,Sz,Aj=pozok(nev); L=felmer(ids,R,p)
    for ax,n in ((1,'fekvő (y)'),(2,'z = állandó'),(0,'x = állandó')):
        print('---',n)
        for x,K in sorted(csoportok([q for q in L if int(np.abs(q['e']).argmax())==ax]),key=lambda t:t[0]): 
            LL=[q for q in L if int(np.abs(q['e']).argmax())==ax]; t=sum(LL[i]['ter'] for i in K)
            if t<mt: continue
            e=LL[K[0]]['e'][ax]; X=x*e-(ym if ax==1 else 0); a=np.array([LL[i]['U'][0] for i in K]); b=np.array([LL[i]['U'][1] for i in K]); b=b-(ym if ax!=1 else 0); a_,b_=tgely(ax); nn='xyz'; print('  %s=%6.2f  néz %s  %s %.2f…%.2f  %s %.2f…%.2f  látószög %.3f  %s'%(nn[ax],X,'-' if e>0 else '+',nn[a_],a[:,0].min(),a[:,1].max(),nn[b_],b[:,0].min(),b[:,1].max(),t,'+'.join(LL[i]['k'].split('-',1)[1] for i in K)))
