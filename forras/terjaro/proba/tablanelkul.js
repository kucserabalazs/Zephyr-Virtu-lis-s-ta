// A képen sehol nincs közlekedési tábla (2026-12-24): minden helyről elérhető-e minden másik hely kattintással, illetve az „Előre” gombbal?
// node tablanelkul.js <gep|tel>
const {indit,kapocs,kesz}=require('./kozos');(async()=>{
const [,,mod='gep']=process.argv,O={gep:{vp:{width:1440,height:810}},tel:{vp:{width:390,height:844},dpr:1,touch:true,mobile:true,ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'}};
const {b,c,p,log}=await indit(O[mod]);await kapocs(c);await p.goto('http://127.0.0.1:8099/virtualis-seta/',{waitUntil:'load'});await kesz(p);await p.waitForFunction(()=>window.ZephyrTer&&ZephyrTer.kesz,null,{timeout:60000});
await p.evaluate(()=>{const r=__T.ev('sceneEl').renderer;r.render=()=>{};});
const M=await p.evaluate(async()=>{const T=AFRAME.THREE,vis=k=>__T.ev('isVisible('+JSON.stringify(k)+')'),ids=Object.keys(__T.SCENES).filter(vis),ki={};
 for(const id of ids){await ZephyrTer.erkezes(id);for(let i=0;i<200&&ZephyrTer.itt!==id;i++)await new Promise(r=>setTimeout(r,20));if(ZephyrTer.itt!==id){ki[id]={nincs:1};continue;}
  const kat={},elo={};let db=0;for(let a=0;a<360;a+=5)for(let v=-60;v<=12;v+=6){const A=a*Math.PI/180,V=v*Math.PI/180,d=new T.Vector3(Math.cos(A)*Math.cos(V),Math.sin(V),Math.sin(A)*Math.cos(V)),P=ZephyrTer.pont(d),t=P&&ZephyrTer.celpont(P);db++;if(t)kat[t.id]=(kat[t.id]||0)+1;}
  for(let a=0;a<360;a+=3){const A=a*Math.PI/180,e=ZephyrTer.iranyban(id,new T.Vector3(Math.cos(A),0,Math.sin(A)));if(e)elo[e.to]=(elo[e.to]||0)+3;}
  const s0=__T.SCENES[id],ir=[...new Set([].concat(s0.l||[],s0.pl||[],s0.wl||[]).map(l=>l[0]).filter(k=>__T.SCENES[k]&&vis(k)))];ki[id]={g:s0.g,tabla:__T.ev('vrnLinks(SCENES['+JSON.stringify(id)+']).length'),ir,kat:Object.fromEntries(Object.entries(kat).map(([k,v])=>[k,+(100*v/db).toFixed(1)])),elo};}
 return ki;});
const IKREK=await p.evaluate(()=>{const o={},k=Object.keys(__T.SCENES);for(const a of k)for(const b of k)if(a!==b){const e=ZephyrTer.el(a,b);if(e&&e.ok&&e.len<.5)(o[a]=o[a]||[]).push(b);}return o;});
const id=Object.keys(M),eler=(f,h)=>{const L=new Set([h]),s=[h];while(s.length){const u=s.pop();for(const t of Object.keys((M[u]||{})[f]||{}))if(!L.has(t)){L.add(t);s.push(t);}}return L;};
let hiba=0;for(const f of ['kat','elo'])for(const h of id.filter(k=>!M[k].nincs)){const L=eler(f,h),hi=id.filter(k=>!M[k].nincs&&!L.has(k)&&!(IKREK[k]||[]).some(q=>L.has(q)));   // 0,5 m-en belüli ikerhely: ugyanaz a hely, a listából és az alaprajzról érhető el
 if(hi.length){hiba++;console.log('NEM ÉRHETŐ EL',f,h,'→',hi.join(' '));}}
for(const k of id)if(!M[k].nincs){const hz=f=>M[k].ir.filter(t=>!M[k][f][t]&&!(IKREK[t]||[]).some(q=>M[k][f][q]||q===k));console.log(k.padEnd(20),'tábla',M[k].tabla,'| közvetlenül nem: katt',hz('kat').join(' ')||'–',', előre',hz('elo').join(' ')||'–','| kattintás:',Object.entries(M[k].kat).map(([a,b])=>a+' '+b+'%').join(', '),'| Előre:',Object.entries(M[k].elo).map(([a,b])=>a+' '+b+'°').join(', '));}
console.log('hely, ahol tábla látszik:',id.filter(k=>M[k].tabla).map(k=>k+' '+M[k].tabla).join(', ')||'nincs');console.log('mélység nélküli hely:',id.filter(k=>M[k].nincs).join(' ')||'nincs');console.log('hibák:',hiba);
console.log(log.filter(l=>!/GPU stall|fonts.googleapis|ERR_FAILED|useLegacy/.test(l)).slice(0,8).join('\n'));await b.close();})();
