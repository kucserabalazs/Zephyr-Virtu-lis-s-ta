const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs'),path=require('path');
const AF=fs.readFileSync(path.join(__dirname,'node_modules/aframe/dist/aframe-v1.6.0.min.js'));
exports.indit=async function(o={}){
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
 const c=await b.newContext({viewport:o.vp||{width:1720,height:1000},deviceScaleFactor:o.dpr||1,hasTouch:!!o.touch,isMobile:!!o.mobile,userAgent:o.ua,locale:'hu-HU'});
 const p=await c.newPage();const log=[];
 p.on('console',m=>{const t=m.type();if(t==='error'||t==='warning')log.push(t+': '+m.text().slice(0,300));});
 p.on('pageerror',e=>log.push('PAGEERROR: '+(e.stack||e.message).slice(0,600)));
 p.on('requestfailed',r=>/mini-verseny/.test(r.url())&&!process.env.MV?0:log.push('REQFAIL: '+r.url().slice(0,160)+' '+(r.failure()||{}).errorText));
 p.on('response',r=>{if(r.status()>=400)log.push('HTTP'+r.status()+': '+r.url().slice(0,160));});
 await c.route('**/*',(route)=>{const u=route.request().url();
   if(/\/mini-verseny\//.test(u)&&!process.env.MV)return route.abort();   /* a kis verseny (külön vászon) a gépi rajzolást csak lassítja: MV=1 kapcsolja be */
   if(u.startsWith('http://127.0.0.1')||u.startsWith('data:')||u.startsWith('blob:'))return route.continue();
   if(/aframe/.test(u))return route.fulfill({status:200,contentType:'text/javascript',body:AF,headers:{'Access-Control-Allow-Origin':'*'}});
   return route.abort();});
 return {b,c,p,log};
};
// próba-kapocs: a kiszolgált lapba (csak a próbában!) beteszünk egy ablakot a belső függvényekre
exports.kapocs=async function(c,extra){
 await c.route(/virtualis-seta\/(\?[^#]*)?$/,async route=>{const r=await route.fetch();let t=await r.text();
  const k=t.lastIndexOf('  start();\n})();'); if(k<0) throw new Error('nincs start()');
  t=t.slice(0,k)+'  window.__T={go,SCENES,GROUPS,ev:(s)=>eval(s)};\n'+t.slice(k);
  await route.fulfill({response:r,body:t});});
};
exports.kesz=async function(p,ms){await p.waitForFunction(()=>window.__T&&document.getElementById('loader').classList.contains('done'),null,{timeout:ms||60000});};
