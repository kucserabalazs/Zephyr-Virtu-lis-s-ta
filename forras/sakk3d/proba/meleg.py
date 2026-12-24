import sys,json; sys.path.insert(0,'/home/claude/munka/web'); from lo import *
l=Lap(160,100); l.o.add_script_tag(path='/home/claude/munka/web/indul.js'); l.js("q=>indul({minoseg:q,reszl:1})",1)
r=l.js("""async()=>{ const R=v.R; v.rajz(); await csata('p-p',{}); HC.ugrik(); const m=new P3.Melegito(v,window.m,window.m.t,atl); m.tart(); const n0=R.info.programs.length, o=[]; const keys=Object.keys(P3.J).filter(k=>k!='alap'); let mxs=0;
 for(const k of keys){ let sz=0,mx=0,sum=0; for(;;){ const t=performance.now(); const tov=m.lep(k,5); const d=performance.now()-t; sz++; sum+=d; if(d>mx) mx=d; if(!tov) break; } o.push([k,sz,Math.round(mx),Math.round(sum),R.info.programs.length]); }
 const n1=R.info.programs.length; window.DK=R.info.programs.filter(p=>p.type=='MeshDepthMaterial').map(p=>p.cacheKey.slice(0,240)); const uj=[]; for(const k of keys){ const [a,b]=k.split('-'); HC.indit({a:{t:a,cs:'b',x:-1.5,z:1.5},b:{t:b,cs:'w',x:.5,z:.5},mag:9,kesz:()=>{}}); let nx=-1,e=[]; while(HC.megy){ HC.lepes(1/24); if(HC.t>nx){ nx+=.45; const w=R.info.programs.length; v.rajz(); if(R.info.programs.length>w){ e.push(HC.t.toFixed(1)+': '+R.info.programs.slice(w).map(p=>p.name+'/'+p.type+'/'+p.cacheKey.slice(-420)).join('|')); m.tart(); } } } if(e.length) uj.push(k+' '+e.join(' ; ')); }
 return {dk:DK,n0,n1,n2:R.info.programs.length,o,hiba:m.hiba,uj}; }""")
print(r['n0'],r['n1'],r['n2'],r['hiba']); 
for i in range(0,len(r['o']),5): print(r['o'][i:i+5])
print('\n'.join(r['dk'])); print('UJ'); print('\n'.join(r['uj'])); l.ir(5,300); l.vege()
