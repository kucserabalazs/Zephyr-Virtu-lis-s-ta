// 3D alaprajz próbája, saját órával léptetve: node makettproba.js <helyszín> <kimenet> <gep|tel|tablet> [fázisok]
const {indit,kapocs,kesz}=require('./kozos');(async()=>{
const [,,id='korvett-konyha',ki='mk',mod='gep',mit='nyit,all,be']=process.argv;
const O={gep:{vp:{width:1440,height:810}},tablet:{vp:{width:820,height:1180},touch:true,mobile:true,ua:'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'},tel:{vp:{width:390,height:844},dpr:2,touch:true,mobile:true,ua:'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'}};
const {b,c,p,log}=await indit(O[mod]);await kapocs(c);await p.goto('http://127.0.0.1:8099/virtualis-seta/',{waitUntil:'load'});await kesz(p);
await p.evaluate(id=>__T.go(id),id);await p.waitForFunction(id=>__T.ev('current')===id&&!__T.ev('busy'),id,{timeout:60000});await p.waitForTimeout(800);
const s=async n=>{await p.screenshot({path:`${ki}-${n}.jpg`,type:'jpeg',quality:86});};
await s('0');
await p.evaluate(()=>{let q=[],n=0;const raf0=window.requestAnimationFrame.bind(window),v=performance.now.bind(performance);window.__t=v();performance.now=()=>window.__t;window.requestAnimationFrame=f=>{q.push([++n,f]);return n;};window.cancelAnimationFrame=i=>{q=q.filter(x=>x[0]!==i);};window.__lep=ms=>{window.__t+=ms;const r=q;q=[];r.forEach(x=>x[1](window.__t));};});
const lep=(ms)=>p.evaluate(ms=>window.__lep(ms),ms);
const var_=async(f,n=400)=>{for(let i=0;i<n;i++){if(await p.evaluate(f))return true;await lep(16);await p.waitForTimeout(25);}return false;};
if(mit.includes('nyit')){
 await p.evaluate(()=>{const g=document.getElementById('btnMakett');(g||document.querySelector('[data-l="makett"]')).click();});
 console.log('betöltve',await var_(()=>window.ZephyrMakett&&ZephyrMakett.nyitva&&!document.getElementById('makett').classList.contains('tolt')));
 for(let i=1;i<=9;i++){for(let j=0;j<4;j++)await lep(2300/9/4);await s('n'+i);}
 await lep(200);await p.waitForTimeout(60);await lep(16);await p.waitForTimeout(500);await lep(16);await s('all');
}
if(mit.includes('felul')){await p.evaluate(()=>document.querySelector('[data-m="felul"]').click());for(let i=0;i<70;i++)await lep(16);await p.waitForTimeout(300);await s('felul');}
if(mit.includes('huz')){const w=O[mod].vp.width,h=O[mod].vp.height;await p.mouse.move(w/2,h/2);await p.mouse.down();for(let i=1;i<=10;i++){await p.mouse.move(w/2+i*14,h/2+i*3);await lep(16);}await p.mouse.up();for(let i=0;i<60;i++)await lep(16);await p.waitForTimeout(200);await s('huz');}
if(mit.includes('masik')){await p.evaluate(()=>document.querySelector('.mk-l [data-g="schooner"]').click());await p.waitForTimeout(2500);for(let i=0;i<80;i++){await lep(16);await p.waitForTimeout(4);}await p.waitForTimeout(300);await lep(16);await s('masik');}
if(mit.includes('kopp')){const [x,y]=(process.argv[7]||'0.6,0.6').split(',').map(Number);await p.mouse.click(O[mod].vp.width*x,O[mod].vp.height*y);for(let i=1;i<=8;i++){for(let j=0;j<4;j++)await lep(2000/8/4);}console.log('koppintás után',await var_(()=>!ZephyrMakett.nyitva),await p.evaluate(()=>__T.ev('current')));for(let i=0;i<10;i++)await lep(16);await p.waitForTimeout(200);await s('kopp');}
if(mit.includes('zar')){await p.evaluate(()=>document.querySelector('[data-m="zar"]').click());for(let i=1;i<=6;i++){for(let j=0;j<5;j++)await lep(2000/6/5);await s('z'+i);}console.log('bezárva',await var_(()=>!ZephyrMakett.nyitva),await p.evaluate(()=>__T.ev('current')));for(let i=0;i<10;i++)await lep(16);await p.waitForTimeout(200);await s('zart');}
if(mit.split(',').includes('be')){const cel=process.argv[6]||await p.evaluate(()=>{const b=[...document.querySelectorAll('.mk-c button:not(.itt):not(.el)')][0];return b&&b.dataset.id;});console.log('belépés:',cel);await p.evaluate(i=>document.querySelector(`.mk-c [data-id="${i}"]`).click(),cel);
 for(let i=1;i<=8;i++){for(let j=0;j<4;j++)await lep(2000/8/4);await s('b'+i);}
 console.log('megjött',await var_(()=>!ZephyrMakett.nyitva),await p.evaluate(()=>__T.ev('current')));for(let i=0;i<10;i++)await lep(16);await p.waitForTimeout(200);await s('vege');}
console.log(log.filter(l=>!/GPU stall|fonts.googleapis|ERR_FAILED|useLegacy/.test(l)).slice(0,10).join('\n'));await b.close();})();
