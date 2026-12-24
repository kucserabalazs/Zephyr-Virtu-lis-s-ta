"""melyik bábut választja a koppintás? összevetés a valódi rajzzal (sugárvetés a hálókra)"""
import sys; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
W,H,mob=int(sys.argv[1]),int(sys.argv[2]),len(sys.argv)>3
j=Jatek(W,H,1,mob,lep=6); j.var(); j.js("()=>{__sakk.G.be=1; __sakk.G.tet=-1e6;}"); j.fut(1.2); j.kep('/tmp/fog.jpg')
r=j.js("""([lep])=>{ const v=__sakk.v,F=__sakk.F,S=__sakk.S,out={}; v.sc.updateMatrixWorld(true); const ray=v.ray, L=[]; F.forEach((f,i)=>{ if(!f) return; for(const n in f.r) L.push([f.r[n],i]); }); const M=L.map(q=>q[0]), ID=new Map(L); M.forEach(m=>{ if(m.isSkinnedMesh){ m.computeBoundingSphere&&m.computeBoundingSphere(); m.computeBoundingBox&&m.computeBoundingBox(); } });
 const mozg=new Set(__sakk.M.legal(S.s).map(m=>m.f)); let n=0,egy=0,rossz=[],lat={},jo={}; const nev=i=>i<0?'-':'abcdefgh'[i&7]+(8-(i>>3))+S.s.b[i];
 for(let y=lep/2;y<innerHeight;y+=lep) for(let x=lep/2;x<innerWidth;x+=lep){ const q=v.sugar(x/innerWidth,y/innerHeight); const h=ray.intersectObjects(M,false)[0]; const igaz=h?ID.get(h.object):-1, c=__sakk.celpont(x,y).test, m=__sakk.mezo(x,y,innerWidth<900); if(igaz<0&&c<0) continue; n++; if(igaz===c) egy++; else rossz.push([Math.round(x),Math.round(y),nev(igaz),nev(c)]);
  if(igaz>=0){ const k=nev(igaz); lat[k]=lat[k]||{}; lat[k][nev(m)]=(lat[k][nev(m)]||0)+1; } }
 return {n,egy,rossz:rossz.length,pl:rossz.slice(0,14),lat}; }""",[9 if W>800 else 5])
print('pont',r['n'],'egyezik',r['egy'],'eltér',r['rossz'],r['pl'])
for k in sorted(r['lat'],key=lambda q:(q[1],q[0])): print(k,r['lat'][k])
j.vege(1)
