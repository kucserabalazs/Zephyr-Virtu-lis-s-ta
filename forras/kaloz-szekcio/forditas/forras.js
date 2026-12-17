/* a fordítandó forrás összeállítása: magyar (lektorált) szöveg + angol minta + angol kulcsok */
const fs=require("fs"),d="/home/claude/zephyr-virtu-lis-s-ta/forras/kaloz-szekcio/";const K=globalThis.ZephyrKapitany=require(d+"agy.js");
let enNyers;const ny0=K.nyelv;const S=fs.readFileSync(d+"nyelvek/en.js","utf8");new Function("ZephyrKapitany",S)({nyelv:(k,c)=>{enNyers=c}});
for(const n of["en","de"])require(d+"nyelvek/"+n+".js");const huVESZ=K.NYELV.hu.VESZ.slice(),huSER=K.NYELV.hu.SERULES.slice();require(d+"elsosegely.js");require(d+"tudas.js");
const N=K.NYELV.en,out={};
out.S=enNyers.S.map(([k,cel],i)=>({i:"S"+i,cel,k}));
const regi=[[2,"eltunt","112 vizi 107"],[6,"vizi","112 vizi 1817"],[10,"rendor","112 107"],[8,"rosszullet","112 104"],[9,"krizis","lelki 112"]];
const E=K.elso,ek=(id)=>{const x=[...N.VESZ,...N.SERULES].find(y=>y.id===id);return x[0]};
out.V=[];out.Su=[];
/* a krízis legelöl: önveszély soha ne kapjon elsősegély-leírást */
const kr=regi[4];out.V.push({id:"krizis",tel:kr[2],cim:0,k:enNyers.VESZ[9][0],hu:huVESZ[9][1],en:enNyers.VESZ[9][1]});
E.forEach(e=>{const o={id:e[0],tel:e[2],cim:e[2].startsWith("112")&&e[0]!=="mentohivas"?1:0,k:ek(e[0]),hu:e[4],en:e[6]};out[e[1]==="V"?"V":"Su"].push(o)});
regi.slice(0,4).forEach(([i,id,tel])=>out.V.push({id,tel,cim:1,k:enNyers.VESZ[i][0],hu:huVESZ[i][1],en:enNyers.VESZ[i][1]}));
out.T=K.tudasok.map(x=>({id:x[0],k:x[4].split("|"),hu:x[3],en:x[5]}));
const P=fs.readFileSync(d+"program.js","utf8");
const vesz=(re)=>re.exec(P)[0];
/* program.js szövegei: a böngésző nélkül kiolvasva */
const i0=P.indexOf("\n",P.indexOf("=> {"))+1,i1=P.indexOf("  const bub =");const doc={getElementById:()=>({}),querySelector:()=>({textContent:/zk-apro">([^<]*)/.exec(fs.readFileSync(d+"szekcio.html","utf8"))[1]})};
const r=new Function("document","window","matchMedia",P.slice(i0,i1)+"\nreturn {QA,HUN,CATS};")(doc,{ZephyrKapitany:K},()=>({matches:false}));
out.QA=r.QA.map(q=>({id:q[3],huK:q[1],huV:q[2],en:enNyers.QA[q[3]]}));
out.ui={hu:r.HUN.ui,en:enNyers.ui};out.sz={hu:r.HUN.sz,en:enNyers.sz};
out.gomb=enNyers.gomb;out.tel={hu:{112:"112 – segélyhívó",104:"104 – mentők",105:"105 – tűzoltók",107:"107 – rendőrség",1830:"1830 – orvosi ügyelet",vizi:"+36 30 383 8383 – vízimentők",1817:"1817 – vízi segélyhívó",tox:"06 80 20 11 99 – Mérgezés SOS",116:"116-123 – Lelki Elsősegély"},en:enNyers.tel};
out.jel=enNyers.jel;out.tolt=enNyers.tolt;
fs.writeFileSync("/home/claude/ford/forras.json",JSON.stringify(out));
for(const k in out)console.log(k,Array.isArray(out[k])?out[k].length:"",JSON.stringify(out[k]).length);
