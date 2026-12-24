"""teljes játszma a gép ellen a kész oldalon (worker, mentés, ellenőrzés minden lépés után): p_j7.py szint szin lepesek"""
import sys,random; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
sz,szin,N=int(sys.argv[1]),sys.argv[2],int(sys.argv[3]); random.seed(sz*7+N)
j=Jatek(900,600,1,False,lep=7,mentes={'s':None},beall={'harc':1 if len(sys.argv)<5 else int(sys.argv[4])}); j.var()
j.js("()=>{ __sakk.G.be=1; }"); j.js("([l,s])=>{ const S=__sakk.S; S.maxLvl=24; S.lvl=l; __sakk.gomb(s==='b'?'opp_b':'opp_w'); if(s==='w') __sakk.newGame(); }",[sz,szin]); j.fut(2.5)
CHK="""()=>{ const S=__sakk.S,F=__sakk.F; let e=0,p=0; for(let i=0;i<64;i++){ const c=S.s.b[i]; if((c==='.')!==(!F[i])||(F[i]&&F[i].p!==c)) e++; if(F[i]&&!F[i].mozog){ const q=__sakk.pos(i); if(Math.hypot(F[i].G.position.x-q.x,F[i].G.position.z-q.z)>.01||!F[i].G.visible) p++; } } return [S.st,S.anim,S.thinking,S.s.turn,S.hist.length,e,p,__sakk.v.babuk.children.length,S.kiir,!!__sakk.HC.megy]; }"""
t0=time.time(); hib=0; utk=0; el=-1; var_=0
while time.time()-t0<420:
    s=j.js(CHK)
    if s[0]!='play' and not s[1]: break
    if s[1]: j.fut(.8,50); continue
    if s[5] or s[6]: hib+=1; print('ELTÉRÉS',s)
    if s[4]>=N: break
    if s[3]==szin and not s[2]:
        r=j.js("""(r)=>{ const S=__sakk.S,L=__sakk.M.legal(S.s); const u=L.filter(m=>m.c!=='.'); const m=(u.length&&r<.65?u:L)[Math.floor(r*997)%(u.length&&r<.65?u:L).length]; __sakk.doMove(m); return m.p+m.c+(m.castle||'')+(m.promo||''); }""",random.random()); 
        if r[1]!='.': utk+=1
        var_=0
    else: time.sleep(.05); var_+=1
    j.fut(.25,50)
    if var_>600: print('A gép nem lép',s); break
s=j.js(CHK); print('vége',s,'eltérések',hib,'emberi ütés',utk,'%.0fs'%(time.time()-t0)); j.fut(4,50); print(j.js(CHK)); m=j.js("()=>localStorage.getItem('zephyr-sakk')"); print('mentés',len(m)); open('/tmp/mentes_%d.json'%sz,'w').write(m); j.vege()
