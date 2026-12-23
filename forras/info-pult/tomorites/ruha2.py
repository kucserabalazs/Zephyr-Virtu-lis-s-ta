import numpy as np,json,gzip,struct
K=json.load(open('ruha.json'));Q=np.fromfile('ruha.i16',np.int16).reshape(K['nf'],K['nv'],3).astype(np.int32); f=np.fromfile('ruha.f',np.uint16).reshape(-1,3)
nb=[[] for _ in range(K['nv'])]
for t in f:
    for i in range(3):
        for j in range(3):
            if t[j]<t[i]: nb[t[i]].append(int(t[j]))
par=np.array([((sorted(set(x))[-3:])+[sorted(set(x))[-1]]*3)[:3] if x else [65535]*3 for x in nb]); ok=par[:,0]<65535
d=np.diff(Q,axis=0,prepend=0); p=np.zeros_like(d); p[:,ok]=np.floor((d[:,par[ok]].sum(2)+1)/3).astype(int)
e=d-p; assert np.abs(e).max()<32768; z=((e<<1)^(e>>31)).astype(np.uint16).transpose(0,2,1).reshape(-1)
r=gzip.open('../pult/ruha.bin').read(); c0=4+struct.unpack('<I',r[:4])[0]
L=[];off=0
def add(b):
    global off
    o=off;L.append(b);off+=len(b);q=(-off)%4;L.append(b'\0'*q);off+=q;return o
N=dict(K); s=lambda k,n:r[c0+K[k]:c0+K[k]+n]
N['pel']=add(s('pel',K['nf']*12));N['uv']=add(s('uv',K['nr']*8));N['lo']=add((z&255).astype(np.uint8).tobytes());N['hi']=add((z>>8).astype(np.uint8).tobytes());N['par']=add(par.astype(np.uint16).tobytes());N['f']=add(s('f',K['fs'][0]*2));N['src']=add(s('src',K['nr']*2));N['fr0']=add(s('fr0',K['fr'][0]*2));N['fr1']=add(s('fr1',K['fr'][1]*2));N['kod']=2
j=json.dumps(N).encode();j+=b' '*((-len(j))%4)
open('../pult/ruha2.bin','wb').write(gzip.compress(struct.pack('<I',len(j))+j+b''.join(L),9)); import os; print(os.path.getsize('../pult/ruha2.bin'))
