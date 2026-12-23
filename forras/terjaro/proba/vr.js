// VR-próba utánzott Quest 2-vel (IWER): belépés, séta két helyre, kilépés, hibák
const {indit,kapocs,kesz}=require('./kozos');const fs=require('fs');(async()=>{const {b,c,p,log}=await indit({vp:{width:960,height:600}});await kapocs(c);
await c.addInitScript({content:fs.readFileSync('node_modules/iwer/build/iwer.min.js','utf8')+`;(()=>{const D=new IWER.XRDevice(IWER.metaQuest2);D.installRuntime({globalObject:window,forceInstall:true});D.position.set(0,1.6,0);window.__xr=D;})();`});
await p.goto('http://127.0.0.1:8099/virtualis-seta/#korvett-nappali',{waitUntil:'load'});await kesz(p);await p.waitForTimeout(1500);
console.log('xr támogatott:',await p.evaluate(()=>navigator.xr.isSessionSupported('immersive-vr')));
/* csak minden 6. képkockát rajzoljuk (videokártya nélkül) */
await p.evaluate(()=>{const r=__T.ev('sceneEl').renderer,r0=r.render.bind(r);let n=0;r.render=(...a)=>{if(n++%6===0)r0(...a);};});
await p.evaluate(()=>{__T.ev('sceneEl').enterVR();});await p.waitForTimeout(6000);
console.log('VR-ben:',await p.evaluate(()=>({inVR:__T.ev('inVR'),mod:__T.ev('sceneEl').is('vr-mode'),jel:__T.ev('VRN.list.length'),hely:__T.ev('current')})));
for(const id of ['korvett-konyha','korvett-eloszoba']){await p.evaluate(id=>{const mk=__T.ev('VRN.list').find(m=>m.to===id);if(mk)__T.ev('vrnGo')(mk);else __T.go(id);},id);for(let i=0;i<60;i++){await p.waitForTimeout(500);if(await p.evaluate(id=>__T.ev('current')===id&&!__T.ev('busy')&&!__T.ev('VRN.trans'),id))break;}console.log(' →',id,await p.evaluate(()=>({hely:__T.ev('current'),busy:__T.ev('busy'),trans:__T.ev('VRN.trans'),jel:__T.ev('VRN.list.length')})));}
await p.evaluate(()=>__T.ev('vrToggle()'));await p.waitForTimeout(1500);console.log('menü:',await p.evaluate(()=>!!__T.ev('VRS.panel')));await p.evaluate(()=>__T.ev('vrToggle()'));
await p.screenshot({path:'mk2/vr.jpg',type:'jpeg',quality:80});
await p.evaluate(()=>__T.ev('sceneEl').exitVR());await p.waitForTimeout(2500);console.log('kilépés után:',await p.evaluate(()=>({inVR:__T.ev('inVR'),hely:__T.ev('current'),ter:ZephyrTer.kesz})));
await p.evaluate(()=>{window.__v=0;__T.go('korvett-nappali').then(()=>window.__v=1);});await p.waitForFunction(()=>window.__v===1,null,{timeout:120000});console.log('2D séta a kilépés után:',await p.evaluate(()=>__T.ev('current')));
console.log('hibák:',log.filter(l=>!/GPU stall|fonts.googleapis|ERR_FAILED|useLegacy|swiftshader/i.test(l)).slice(0,14).join('\n')||'nincs');await b.close();})();
