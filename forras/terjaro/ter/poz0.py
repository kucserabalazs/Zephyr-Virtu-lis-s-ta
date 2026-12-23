from kozos import *; import pickle
R=pickle.load(open('sift_par.pkl','rb'))
def linkset(k):
    s=SC[k]; L=[]; ov=(ED.get('ov',{}).get(k) or {})
    for l in (s.get('l') or [])+(s.get('pl') or [])+(s.get('wl') or []):
        u=ov.get(l[0],[l[1],l[2]]); L.append((l[0],u[0],u[1]))
    if s.get('sign'):
        for r in s['sign'][2]: L.append((r[0],s['sign'][0],s['sign'][1])) if False else None
    for to,v in ((ED.get('tablak',{}).get('add',{}).get(k)) or {}).items(): L.append((to,v[0],v[1]))
    return L
def yaw0(k):
    """kezdő tájolás a nyilakból: psi = 2*pi*u - atan2(dz,dx)"""
    c=0;s=0
    for to,u,v in linkset(k):
        if to in SC and SC[to]['g']==SC[k]['g']:
            d=np.subtract(SC[to]['m'][:2],SC[k]['m'][:2]); n=np.hypot(*d)
            if n<.25: continue
            a=2*np.pi*u-np.arctan2(d[1],d[0]); w=min(n,2); c+=w*np.cos(a); s+=w*np.sin(a)
    return (np.arctan2(s,c), np.hypot(c,s)) if (c or s) else (None,0)
Y={k:yaw0(k) for k in SC if not k.startswith('kadett')}
if __name__=='__main__':
    ok=0
    for (a,b),(c,s,A,B) in sorted(R.items(),key=lambda q:-q[1][0]):
        if s is None: continue
        g=''
        if a in SC and b in SC and SC[a]['g']==SC[b]['g'] and Y[a][0] is not None and Y[b][0] is not None:
            py=np.degrees(Y[a][0]-Y[b][0])%360; d=np.subtract(SC[a]['m'][:2],SC[b]['m'][:2]); t=Ry(-Y[b][0])@np.array([d[0],0,d[1]]); t/=np.linalg.norm(t)+1e-9
            dy=(np.degrees(s[0])-py+180)%360-180; dt=np.degrees(np.arccos(np.clip(abs(t@s[1]),-1,1))); g=f'terv: szögelt {dy:6.1f} irányelt {dt:5.1f}'
            if abs(dy)<20 and dt<35: g+=' OK'; ok+=1
        print(f'{a:20s}{b:20s}{len(A):4d}{c:5d}  y {np.degrees(s[0]):6.1f} t {np.round(s[1],2)} {g}')
    print('összhangban',ok)
