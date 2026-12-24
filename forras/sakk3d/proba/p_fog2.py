"""kijelölés után: a célmező gyűrűjére, illetve az ellenfél bábujára koppintva jó mezőt kapunk-e? (sok állás, több méret, forgatva is)"""
import sys,json; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
FEN=["rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -","r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq -","r2q1rk1/pp2bppp/2n1bn2/3p4/3P4/2NBBN2/PP3PPP/R2Q1RK1 w - -","2r3k1/1q3ppp/p3p3/1p1bP3/3Q4/P1R3P1/1P3P1P/2B3K1 w - -","r3k2r/8/8/3QQ3/3qq3/8/8/R3K2R w KQkq -"]
for W,H,mob in ((1797,833,False),(1280,720,False),(390,844,True),(844,390,True),(820,1180,True)):
    j=Jatek(W,H,1,mob,lep=7); j.var(); j.js("()=>{__sakk.G.be=1;}"); ossz=[0,0,0,0]; hib=[]; feds=[]
    for fen in FEN:
        for flip in (0,1):
            r=j.js("""([fen,flip,ujj])=>{ const K=__sakk,S=K.S,[o,t,c]=fen.split(' '); let b=''; for(const ch of o) if(ch==='/') continue; else if(/\\d/.test(ch)) b+='.'.repeat(+ch); else b+=ch; K.befejez(); Object.assign(S,{s:{b:b.split(''),turn:t,cs:c,ep:-1,half:0,full:1},hist:[],keys:[],sel:-1,moves:[],last:null,capW:[],capB:[],two:true,human:'w',st:'play',thinking:false,anim:0}); S.keys.push(K.M.posKey(S.s)); if(S.flip!==!!flip){ S.flip=!!flip; K.v.fordit(S.flip); } K.status(); K.szinkron(0); __fut(1.2); K.v.kamera(); K.v.sc.updateMatrixWorld(true);
  const A=K.M.legal(S.s), nev=i=>i<0?'-':'abcdefgh'[i&7]+(8-(i>>3)); let n=0,jo=0,nb=0,jb=0; const h=[], F=[]; const xy=(i,y)=>{ const p=K.v.vetit(K.pos(i,y)); return [p[0]*innerWidth,p[1]*innerHeight]; };
  for(const f of new Set(A.map(m=>m.f))){ S.sel=f; S.moves=A.filter(m=>m.f===f); for(const m of S.moves){ const [x,y]=xy(m.t,0); if(m.c==='.'){ n++; const k=K.mezo(x,y,ujj); if(k===m.t) jo++; else h.push(S.s.b[f]+nev(f)+'-'+nev(m.t)+'→'+nev(k)); } else { nb++; let ok=0,ps=0; for(let q=.15;q<1.5;q+=.1){ const [a,e]=xy(m.t,q); if(K.celpont(a,e).test===m.t){ ps++; if(K.mezo(a,e,ujj)===m.t) ok++; } } if(ps&&ok===ps) jb++; else h.push(S.s.b[f]+nev(f)+'x'+nev(m.t)+' '+ok+'/'+ps); } } }
  S.sel=-1; S.moves=[]; /* kijelölés nélkül: minden léphető bábu látható pontjai */ let vn=0,vj=0; for(const f of new Set(A.map(m=>m.f))){ for(let q=.1;q<1.7;q+=.1){ const [a,e]=xy(f,q); if(K.celpont(a,e).test===f){ vn++; if(K.mezo(a,e,ujj)===f) vj++; } } }
  return [n,jo,nb,jb,h,vn,vj]; }""",[fen,flip,mob]); ossz=[a+b for a,b in zip(ossz,r[:4])]; hib+=r[4]; feds.append((r[5],r[6]))
    print(W,H,'üres célmező %d/%d, ütés %d/%d'%(ossz[1],ossz[0],ossz[3],ossz[2]),'látható bábu %d/%d'%(sum(b for a,b in feds),sum(a for a,b in feds)),'hibák:',hib[:12]); j.vege(1)
