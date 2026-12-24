// MINDEN hely a szemüvegben (utánzott Quest 2, kézkövetéssel – NEM valódi szemüveg): nyugalomban tiszta-e a kép, minden irány kigyullad-e rámutatásra, csippentésre odaér-e, és így bejárható-e minden
// node mindvr.js [hand|controller]
const {indit,kapocs,kesz}=require('./kozos');const fs=require('fs');(async()=>{const mod=process.argv[2]||'hand';
const {b,c,p,log}=await indit({vp:{width:960,height:600}});await kapocs(c);
await c.addInitScript({content:"localStorage.setItem('zephyr-vr-help5','1');"+fs.readFileSync('node_modules/iwer/build/iwer.min.js','utf8')+`;(()=>{const D=new IWER.XRDevice(IWER.metaQuest2);D.installRuntime({globalObject:window,forceInstall:true});D.position.set(0,1.6,0);window.__xr=D;})();`});
await p.goto('http://127.0.0.1:8099/virtualis-seta/#utca',{waitUntil:'load'});await kesz(p);await p.waitForTimeout(1000);
await p.evaluate(()=>{const r=__T.ev('sceneEl').renderer;r.render=(...a)=>{a[0].updateMatrixWorld();};});await p.evaluate(()=>{__T.ev('sceneEl').enterVR();});await p.waitForTimeout(3000);
await p.evaluate(m=>{__xr.primaryInputMode=m;const T=AFRAME.THREE;window.__kk=n=>new Promise(r=>{let i=0;const s=__T.ev('sceneEl').renderer.xr.getSession(),f=()=>{if(++i>=n)r();else s.requestAnimationFrame(f);};s.requestAnimationFrame(f);});
 const E=k=>m==='hand'?__xr.hands[k]:__xr.controllers[k];
 window.__cel=(x,y,z,kez)=>{const rig=__T.ev('rig').object3D;rig.updateMatrixWorld(true);const e=E(kez||'right'),h=kez==='left'?[-.2,.85,-.2]:[.2,1.3,-.1];e.position.set(...h);const o=new T.Vector3(...h).applyMatrix4(rig.matrixWorld),d=new T.Vector3(x,y,z).sub(o).normalize().applyQuaternion(rig.getWorldQuaternion(new T.Quaternion()).invert()),Q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,-1),d);e.quaternion.set(Q.x,Q.y,Q.z,Q.w);};
 window.__vil=()=>{const h=__T.ev('VRN.hov');return Object.keys(h).filter(k=>/right/.test(k)&&h[k]).map(k=>h[k].to)[0]||null;};},mod);await p.waitForTimeout(500);
const all=async()=>{for(let k=0;k<120;k++){if(await p.evaluate(()=>!__T.ev('busy')&&!__T.ev('VRN.trans')&&!__T.ev('walking')&&!!__T.ev('VRN.g')&&__T.ev('VRN.scene')===__T.ev('current')))break;await p.waitForTimeout(100);}return p.evaluate(()=>__T.ev('current'));};
const helyek=await p.evaluate(()=>Object.keys(__T.SCENES).filter(q=>__T.ev('isVisible('+JSON.stringify(q)+')')));
const EL={},nemgyul=[],nemtiszta=[],lepesek=[];let irany=0,kigyult=0,lepes=0,lepesjo=0;const celvolt=new Set();
for(const id of helyek){if(await all()!==id){await p.evaluate(id=>{__T.go(id);},id);await p.waitForTimeout(200);if(await all()!==id){nemtiszta.push(id+': nem ért ide');continue;}}
 await p.evaluate(()=>{const h=__T.ev('headPos(new THREE.Vector3())');__cel(h.x,h.y+9,h.z+.5);__cel(h.x+.3,h.y-9,h.z,'left');});await p.evaluate(()=>__kk(50));
 const ny=await p.evaluate(()=>__T.ev('VRN.list').filter(m=>m.lbl.visible||m.ring.visible||m.leg.visible).map(m=>m.to));if(ny.length)nemtiszta.push(id+': látszik '+ny.join('+'));
 const M=await p.evaluate(()=>__T.ev('VRN.list').map(m=>({to:m.to,p:m.m.position.toArray(),seta:!!m.link[6]})));EL[id]=new Set();
 for(const m of M){irany++;let ok=false;const pr=[[0,0,0],[0,.7,0],[0,1.4,0],[0,-.4,0]];for(const q of pr){await p.evaluate(a=>__cel(...a),[m.p[0]+q[0],m.p[1]+q[1],m.p[2]+q[2]]);await p.evaluate(()=>__kk(2));if(await p.evaluate(()=>__vil())===m.to){ok=true;m.q=q;break;}}
  if(ok){kigyult++;EL[id].add(m.to);}else nemgyul.push(id+' → '+m.to);}
 // egy valódi csippentés innen (lehetőleg olyan hely felé, ahová még nem léptünk)
 const jeloltek=M.filter(m=>EL[id].has(m.to)&&!m.seta),z=jeloltek.find(m=>!celvolt.has(m.to))||jeloltek[0];
 if(z){celvolt.add(z.to);lepes++;await p.evaluate(a=>__cel(...a),[z.p[0]+z.q[0],z.p[1]+z.q[1],z.p[2]+z.q[2]]);await p.evaluate(()=>__kk(6));
  const nyom=v=>p.evaluate(([v,m])=>{if(m==='hand')__xr.hands.right.updatePinchValue(v);else __xr.controllers.right.updateButtonValue('trigger',v);},[v,mod]);await nyom(1);await p.evaluate(()=>__kk(4));await nyom(0);await p.waitForTimeout(150);
  let er=id;for(let k=0;k<100;k++){await p.waitForTimeout(100);er=await p.evaluate(()=>__T.ev('busy')||__T.ev('VRN.trans')?'':__T.ev('current'));if(er&&er!==id)break;}if(er===z.to)lepesjo++;else lepesek.push(id+' → '+z.to+': ide ért: '+(er||'?'));}
}
const IK=await p.evaluate(()=>{const o={},k=Object.keys(__T.SCENES);for(const a of k)for(const z of k)if(a!==z){const e=ZephyrTer.el(a,z);if(e&&e.ok&&e.len<.5)(o[a]=o[a]||[]).push(z);}return o;});
let nem={};for(const h of helyek){const L=new Set([h]),s=[h];while(s.length){for(const t of EL[s.pop()]||[])if(!L.has(t)){L.add(t);s.push(t);}}const hi=helyek.filter(k=>!L.has(k)&&!(IK[k]||[]).some(q=>L.has(q)));if(hi.length)nem[hi.join(' ')]=(nem[hi.join(' ')]||0)+1;}
console.log('szemüveg (utánzott Quest 2,',mod+') | helyek:',helyek.length,'| nyugalomban tiszta kép:',helyek.length-nemtiszta.length,'| irány:',irany,'kigyullad:',kigyult,'| csippentés minden helyről egyszer:',lepes,'jó:',lepesjo);
if(nemtiszta.length)console.log('nem tiszta:\n '+nemtiszta.join('\n '));if(nemgyul.length)console.log('nem gyulladt ki ('+nemgyul.length+'):\n '+nemgyul.join('\n '));if(lepesek.length)console.log('máshová ért:\n '+lepesek.join('\n '));
console.log('táblával/irányokkal nem elérhető helyek (csak a képgömbökből, menüből):',Object.entries(nem).map(([k,v])=>v+' helyről: '+k).join(' | ')||'nincs');
console.log(log.filter(l=>!/GPU stall|fonts.googleapis|ERR_FAILED|useLegacy|swiftshader|mini verseny|change size while VR/i.test(l)).slice(0,8).join('\n')||'böngészőhiba nincs');await b.close();})();
