"""szabálypróba a kész játékban: sáncolás, en passant, átváltozás, matt, visszalépés, forgatás, mentés; képekkel"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
W,H,d,m,ki=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),sys.argv[4]=='1',sys.argv[5]
j=Jatek(W,H,d,m,lep=2 if d==1 else 3); j.var(); n=[0]
def kep(q=''): n[0]+=1; j.kep(ki+'%d.jpg'%n[0]); print(n[0],q)
def allas(fen,two=True,human='w'):
    j.js("""([f,two,human])=>{ const [b,t,c,e]=f.split(' '); let o=''; for(const ch of b) if(ch==='/') continue; else if(/\\d/.test(ch)) o+='.'.repeat(+ch); else o+=ch; const S=__sakk.S; __sakk.befejez(); Object.assign(S,{s:{b:o.split(''),turn:t,cs:c==='-'?'':c,ep:e==='-'?-1:(8-+e[1])*8+'abcdefgh'.indexOf(e[0]),half:0,full:1},hist:[],keys:[],sel:-1,moves:[],last:null,capW:[],capB:[],two,human,st:'play',thinking:false}); __sakk.G.gyo=0; __sakk.G.gyoK=0; S.keys.push(__sakk.M.posKey(S.s)); __sakk.status(); __sakk.kiir(); __sakk.szinkron(0); __sakk.G.be=1; }""",[fen,two,human])
def lep(u):
    r=j.js("""(u)=>{ const S=__sakk.S, f=(8-+u[1])*8+'abcdefgh'.indexOf(u[0]), t=(8-+u[3])*8+'abcdefgh'.indexOf(u[2]); const m=__sakk.M.legal(S.s).find(q=>q.f===f&&q.t===t&&(!q.promo||q.promo.toLowerCase()===(u[4]||'q'))); if(!m) return 'nincs ilyen lépés '+u; __sakk.doMove(m); return m.castle?'sánc '+m.castle:m.ep?'en passant':m.promo?'átváltozás':'ok'; }""",u); return r
def st(): return j.js("()=>{ const S=__sakk.S,F=__sakk.F; let e=0; for(let i=0;i<64;i++){ const p=S.s.b[i]; if((p==='.')!==(!F[i])||(F[i]&&F[i].p!==p)) e++; } return [S.kiir,S.st,S.anim,'eltérés:'+e,'gyerek:'+__sakk.v.babuk.children.length]; }")
j.fut(.2)
allas("r3k2r/pppq1ppp/2n5/8/8/2N5/PPPQ1PPP/R3K2R w KQkq -"); print(lep('e1g1')); j.fut(.5); kep('sánc közben'); j.fut(1); print(lep('e8c8')); j.fut(1.6); kep('mindkét sánc'); print(st())
allas("4k3/8/8/3pP3/8/8/8/4K3 w - d6"); print(lep('e5d6')); j.fut(11); print(st())
allas("1n2k3/P7/8/8/8/8/8/4K3 w - -"); print(lep('a7a8q')); j.fut(.95); kep('átváltozás'); j.fut(1.5); print(st())
allas("1n2k3/P7/8/8/8/8/8/4K3 w - -"); print(lep('a7b8n')); j.fut(10.6); print(st())
allas("6k1/5ppp/8/8/8/8/5PPP/R5K1 w - -"); print(lep('a1a8')); j.fut(.7); print(st()); j.fut(3.0); kep('matt-jelenet'); j.fut(6.5); print(st()); j.fut(3.4); kep('vége'); j.fut(1.0); kep('vége2'); print(st())
j.js("()=>__sakk.undo()"); j.fut(1.6); print('visszalépés',st()); kep('visszalépés után')
j.js("()=>{__sakk.S.two=false;__sakk.S.human='b';__sakk.gomb('flip')}"); j.fut(.55); kep('forgás'); j.fut(1.2); kep('megfordítva'); print(st())
j.vege()
