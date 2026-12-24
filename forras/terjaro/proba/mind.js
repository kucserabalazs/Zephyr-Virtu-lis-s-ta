// MINDEN helyről, MINDEN közvetlen szomszédba, valódi egérkattintással (gep) vagy koppintással (tel): a jelek nélküli bejárás teljes próbája
// node mind.js <gep|tel>   – minden szakaszt oda és vissza is bejár; a végén: hány hely, hány szakasz, hol ért máshová
const {indit,kapocs,kesz}=require('./kozos');(async()=>{const mod=process.argv[2]||'gep';
const O={gep:{vp:{width:1280,height:720}},tel:{vp:{width:390,height:844},dpr:1,touch:true,mobile:true,ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'}};
const {b,c,p,log}=await indit(O[mod]);await kapocs(c);
await p.goto('http://127.0.0.1:8099/virtualis-seta/#utca',{waitUntil:'load'});await kesz(p);await p.waitForFunction(()=>window.ZephyrTer&&ZephyrTer.kesz&&ZephyrTer.itt,null,{timeout:60000});await p.waitForTimeout(500);
await p.evaluate(()=>{const r=__T.ev('sceneEl').renderer;r.render=(...a)=>{a[0].updateMatrixWorld();};});
const G=await p.evaluate(()=>{const o={},k=Object.keys(__T.SCENES).filter(q=>__T.ev('isVisible('+JSON.stringify(q)+')'));for(const a of k){o[a]=[];for(const z of k){const e=a!==z&&ZephyrTer.el(a,z);if(e&&e.ok&&e.len>=.35){const v=e.via||e.t;o[a].push({to:z,ir:Math.atan2(v.z,v.x),len:e.len});}}
 const l=ZephyrTer.el(a,'emelet');if(l&&l.ok){const e=ZephyrTer.iranyban(a,l.t);if(e)o[a].push({to:e.to,ir:Math.atan2(l.t.z,l.t.x),len:e.len,lep:1});}}return o;});
const helyek=Object.keys(G),iker=await p.evaluate(()=>{const o=[],k=Object.keys(__T.SCENES);for(const a of k)for(const z of k){if(a<z){const e=ZephyrTer.el(a,z);if(e&&e.ok&&e.len<.35)o.push([a,z]);}}return o;});
const jel=await p.evaluate(()=>__T.ev('VRN.list.length'));
const itt=()=>p.evaluate(()=>({c:__T.ev('current'),b:__T.ev('busy')||!!__T.ev('walking')||ZephyrTer.itt!==__T.ev('current')}));
const all=async()=>{for(let k=0;k<100;k++){const s=await itt();if(!s.b)return s.c;await p.waitForTimeout(120);}return (await itt()).c;};
let jo=0,mas=[],termeszetes=0,hibas=[];
async function lep(a,s){ // a helyről az s szomszédba
 if(await all()!==a){await p.evaluate(a=>{__T.go(a);},a);await p.waitForTimeout(150);if(await all()!==a){hibas.push('nem jutott el ide: '+a);return null;}}
 await p.evaluate(async ir=>{const lc=__T.ev('terLook()'),cv=__T.ev('sceneEl').canvas.getBoundingClientRect(),cx=cv.left+cv.width/2,cy=cv.top+cv.height/2;lc.pitchObject.rotation.x=-.12;for(let k=0;k<3;k++){await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const d=__T.ev('nezSugar')(cx,cy);let q=Math.atan2(d.z,d.x)-ir;q=Math.atan2(Math.sin(q),Math.cos(q));lc.yawObject.rotation.y+=q;}await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));},s.ir);
 const keres=()=>p.evaluate(([z,len])=>{const cv=__T.ev('sceneEl').canvas,r=cv.getBoundingClientRect(),m=ZephyrTer.magassag(__T.ev('current')),tav=Math.min(4,len*.6);let te=null,barmi=null;
  for(let o of [0,-.06,.06,-.12,.12])for(let f=.30;f<.86;f+=.012){const x=r.left+r.width*(.5+o),y=r.top+r.height*f;if(document.elementFromPoint(x,y)!==cv)continue;const cu=__T.ev('sceneEl').components.cursor;const d=__T.ev('nezSugar')(x,y),P=ZephyrTer.pont(d),q=P&&ZephyrTer.celpont(P),t=d.y<0?m/-Math.tan(Math.asin(d.y)):99;
   if(o===0){const e=Math.abs(t-tav);if(!te||e<te.e)te={x,y,e,id:q&&q.id};}if(q&&q.id===z){const e=Math.abs(o)*10+Math.abs(t-tav);if(!barmi||e<barmi.e)barmi={x,y,e,id:z};}}
  return {te,barmi};},[s.to,s.len]);
 let K=await keres();if(!K.barmi){await p.evaluate(()=>{__T.ev('terLook()').pitchObject.rotation.x=-.75;});await p.waitForTimeout(120);K=await keres();}
 const t=K.te&&K.te.id===s.to?K.te:K.barmi;if(!t){mas.push(a+' → '+s.to+': ebben az irányban nincs rákattintható pont (talajra: '+(K.te&&K.te.id)+')');return null;}if(t===K.te)termeszetes++;
 if(mod==='gep'){await p.mouse.move(t.x-2,t.y);await p.mouse.move(t.x,t.y);await p.waitForTimeout(60);await p.mouse.click(t.x,t.y);}else await p.touchscreen.tap(t.x,t.y);
 let er=a;for(let k=0;k<90;k++){await p.waitForTimeout(110);const q=await itt();if(q.c!==a&&!q.b){er=q.c;break;}}
 if(er===s.to)jo++;else mas.push(a+' → '+s.to+': ide ért: '+er);return er;}
const volt=new Set(),lat=new Set();let db=0;
async function be(u){lat.add(u);for(const s of G[u]){const k=u+'>'+s.to;if(volt.has(k))continue;volt.add(k);db++;const er=await lep(u,s);if(er===s.to&&!lat.has(s.to))await be(s.to);const v=(G[s.to]||[]).find(q=>q.to===u);if(v&&!volt.has(s.to+'>'+u)){volt.add(s.to+'>'+u);db++;await lep(s.to,v);}}}
await be('utca');for(const h of helyek)if(!lat.has(h)){console.log('ide csak ugrással jutott:',h);await be(h);}
console.log(mod,'| helyek:',lat.size+'/'+helyek.length,'| szakasz (oda és vissza külön):',db,'| jó:',jo,'| ebből a talajra, természetes helyre kattintva:',termeszetes,'| tábla a képen:',jel,'| azonos pontról készült párok:',iker.map(q=>q.join('+')).join(', '));
if(mas.length)console.log('eltérések ('+mas.length+'):\n '+mas.join('\n '));if(hibas.length)console.log('hibák:\n '+hibas.join('\n '));
console.log(log.filter(l=>!/GPU stall|fonts.googleapis|ERR_FAILED|useLegacy|mini verseny/.test(l)).slice(0,6).join('\n')||'böngészőhiba nincs');await b.close();})();
