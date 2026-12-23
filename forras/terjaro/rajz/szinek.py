# két szomszédos fotó fényerő- és színkülönbsége (kettes alapú logaritmus × 100, csatornánként): séta közben ehhez igazítva nem foltos az áttűnés
from rajz import *
def kulonbseg(a,b):
    R,t,ok,via,c,_=EL[(a,b)]
    if ok==3: return None
    p=ut(a,b)(c or .5); X=[]
    for fok in range(0,360,45):
        an=np.radians(fok); C=kamera((np.cos(an),np.sin(an))); A=felulet(a,np.eye(3),np.zeros(3),C,p,200,140,80,2); B=felulet(b,R,t,C,p,200,140,80,2); m=(A[...,3]>.5)&(B[...,3]>.5)&(np.abs(A[...,4]-B[...,4])*8<.10)&(A[...,:3].min(-1)>14)&(B[...,:3].min(-1)>14)&(A[...,:3].max(-1)<244)&(B[...,:3].max(-1)<244)
        if m.sum()>40: X.append(np.log2(B[...,:3][m]/A[...,:3][m]))
    if not X or sum(map(len,X))<500: return None
    X=np.concatenate(X); return np.clip(np.median(X,0),-.8,.8)
if __name__=='__main__':
    n=0
    for e in J['e']:
        k=kulonbseg(e[0],e[1]); e[7]=[int(round(float(v)*100)) for v in k] if k is not None and np.abs(k).max()>.03 else 0; n+=e[7]!=0
    json.dump(J,open(TER+'ter.json','w'),separators=(',',':')); print('színegyeztetés',n,'átmenetnél; legnagyobb',max((max(map(abs,e[7])) for e in J['e'] if e[7]),default=0))
