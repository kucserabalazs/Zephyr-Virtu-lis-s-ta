"""Az ajánlatok és a másik időpontok ellenőrzése nyers erővel számolt mintához: 1–16 fő (felnőtt/gyermek bontásban), többféle foglaltságnál."""
from seged import *
import json, itertools, random, urllib.request, datetime as D
APT=['korvett','dingi','fregatt','kaloz','schooner']; CAP=dict(korvett=4,dingi=2,fregatt=4,kaloz=2,schooner=4)
def ad(s,n): return (D.date.fromisoformat(s)+D.timedelta(n)).isoformat()
def nn(a,b): return (D.date.fromisoformat(b)-D.date.fromisoformat(a)).days
def adat():
    M={}
    for a in APT: M[a]={d['d']:d for d in json.load(urllib.request.urlopen(B+f'virtualis-seta/api/index.php?r=availability&apt={a}&from=2026-12-23&to=2028-01-30'))['days']}
    return M
def szabad(M,a,ci,co): return all(M[a].get(ad(ci,i),{}).get('free') for i in range(nn(ci,co)))
def ossz(M,ci,co,f,gy,must=None):
    """minden érvényes, fölösleges apartman nélküli összeállítás"""
    fa=[a for a in APT if szabad(M,a,ci,co)]; ki={}
    for r in range(1,len(fa)+1):
        for as_ in itertools.combinations(fa,r):
            c=sum(CAP[a] for a in as_)
            if c<f+gy or r>f or (must and must not in as_) or any(a!=must and c-CAP[a]>=f+gy for a in as_): continue
            ki['+'.join(as_)]=sum(M[a][ad(ci,i)]['p'] for a in as_ for i in range(nn(ci,co)))+f*nn(ci,co)*600
    return ki
def ar(t): return int(re.sub(r'[^\d]','',t))
JSK="(k,v)=>{const b=document.querySelector(`.zfb.on [data-st=\"${k}\"][data-v=\"${v}\"]`); if(b&&!b.disabled) b.click();}"
KI="""()=>{const z=document.querySelector('.zfb.on .zfo'); if(!z) return null; const k=(s)=>[...z.querySelectorAll(s)].map(e=>({id:e.dataset.ofr||e.dataset.alt,p:e.querySelector('.zfo-pr b').textContent,t:(e.querySelector('.zfo-tag')||{}).textContent||''})); return {h:z.querySelector('.zfd-ht').textContent,s:z.querySelector('.zfo-s').textContent,o:k('[data-ofr]'),a:k('[data-alt]'),b:[...z.querySelectorAll('.zfo-b button,.zfo-b a')].map(e=>e.textContent)}}"""
hiba=[]; db_=0
def nez(M,ci,co,f,gy,pre,r,hol):
    global db_; db_+=1
    def H(m): hiba.append(f'{hol} {ci}–{co} {f}+{gy} {pre or "-"}: {m} | {r}'); 
    if r is None: return H('nincs doboz')
    O=ossz(M,ci,co,f,gy); own=ossz(M,ci,co,f,gy,pre) if pre else {}
    minden=dict(O,**own)
    if bool(r['o'])!=bool(minden): H('ajánlat van/nincs eltér')
    ids=[x['id'] for x in r['o']]
    if len(set(ids))!=len(ids): H('ismétlődő ajánlat')
    if minden and len(ids)!=min(3,len(minden)): H(f'ajánlatok száma {len(ids)} ≠ {min(3,len(minden))}')
    for x in r['o']:
        if x['id'] not in minden: H('érvénytelen ajánlat '+x['id'])
        elif ar(x['p'])!=minden[x['id']]: H(f"ár {x['p']} ≠ {minden[x['id']]}")
    if O:
        lo=min(minden[i] for i in ids); 
        if lo!=min(list(O.values())+list(own.values())): H(f'a legolcsóbb ({min(O.values())}) hiányzik')
        if min(i.count('+') for i in ids)!=min(i.count('+') for i in minden): H('a legkevesebb apartmanos hiányzik')
        if len(ids)>1 and [x for x in r['o'] if x['t']=='Legkedvezőbb ár' and minden[x['id']]!=lo]: H('rossz „Legkedvezőbb” jelvény')
    if own and pre not in ids[0].split('+'): H('az első ajánlatban nincs benne a választott apartman')
    n=nn(ci,co); haz=sum(sorted(CAP.values(),reverse=True)[:f])>=f+gy
    for x in r['a']:
        c1,c2,k=x['id'].split('|'); O2=dict(ossz(M,c1,c2,f,gy),**(ossz(M,c1,c2,f,gy,pre) if pre else {}))
        if k not in O2: H('érvénytelen időpont '+x['id'])
        elif ar(x['p'])!=O2[k]: H(f"időpont ára {x['p']} ≠ {O2[k]}")
        if c1<ad('2026-12-23',3): H('múltbeli időpont')
    if not minden or (pre and not szabad(M,pre,ci,co)):
        must=pre if minden else None
        def kozel(sg):
            for k in range(1,421):
                c1=ad(ci,k*sg); c2=ad(c1,n)
                if c1<ad('2026-12-23',3) or ad(c2,-1) not in M['korvett']: return None
                if ossz(M,c1,c2,f,gy,must): return c1
        for sg in (-1,1):
            kk=kozel(sg)
            if kk and haz and not any(x['id'].startswith(kk+'|'+ad(kk,n)) for x in r['a']): H(f'hiányzik a legközelebbi időpont: {kk}')
        if not minden and not r['b']: H('nincs továbblépő gomb')
        if not haz and not minden and 'felnőtt' not in r['h']: H('a felnőtt-szabály nincs kiírva')
random.seed(7)
def veletlen(n):
    L=[]
    for a in APT:
        d='2027-05-15'
        while d<'2027-10-10':
            d=ad(d,random.randint(1,n)); e=ad(d,random.randint(1,9)); 
            if e<'2027-10-16': L.append((a,d,e))
            d=e
    return L
if __name__=='__main__':
    ESETEK=[('üres',[]),('kicsik',db.ESET['kicsik']),('vegyes',db.ESET['vegyes']),('telt',db.ESET['telt']),('telt40',db.ESET['telt40']),('mindig',db.ESET['mindig']),('sűrű',veletlen(4)),('közepes',veletlen(9)),('ritka',veletlen(20))]
    IDO={'üres':[('2027-06-10','2027-06-14')],'kicsik':[('2027-06-10','2027-06-14')],'vegyes':[('2027-06-10','2027-06-14')],'telt':[('2027-07-06','2027-07-09'),('2027-07-03','2027-07-10')],'telt40':[('2027-07-20','2027-07-22')],'mindig':[('2027-07-06','2027-07-09')]}
    with bongeszo() as b:
        for nev,f in ESETEK:
            db.ir(f); M=adat()
            for pre in (None,'dingi','schooner'):
                for ci,co in IDO.get(nev) or [('2027-06-11','2027-06-13'),('2027-07-12','2027-07-19'),('2027-08-20','2027-08-21')]:
                    g=lap(b,False); nyit(g,pre); nap(g,ci); nap(g,co); g.evaluate("document.querySelector('.zfb.on [data-paxok]').click()"); 
                    for felnott in range(1,17):
                        for gy in ({0,1,3,16-felnott} if felnott in (1,2,4,6) else {0,16-felnott}):
                            if felnott+gy>16: continue
                            g.evaluate("""([a,c])=>{const v=(k)=>+[...document.querySelectorAll('.zfb.on .zfb-step')].find(e=>e.querySelector(`[data-st="${k}"]`)).querySelector('output').textContent; const kat=(k,d)=>document.querySelector(`.zfb.on [data-st="${k}"][data-v="${d}"]`).click(); let i=0; while(v('children')>0&&i++<40) kat('children',-1); while(v('adults')>a&&i++<80) kat('adults',-1); while(v('adults')<a&&i++<120) kat('adults',1); while(v('children')<c&&i++<160) kat('children',1); if(v('adults')!==a||v('children')!==c) throw new Error('nem állítható be: '+a+'+'+c+' → '+v('adults')+'+'+v('children'))}""",[felnott,gy])
                            nez(M,ci,co,felnott,gy,pre,g.evaluate(KI),nev)
                    g.context.close()
            print(nev,'kész, eddig',db_,'ellenőrzés,',len(hiba),'hiba',flush=True)
    for h in hiba[:25]: print('HIBA',h[:600])
    print('ÖSSZESEN',db_,'ellenőrzés',len(hiba),'hiba; JS-hibák:',JS_HIBA)
