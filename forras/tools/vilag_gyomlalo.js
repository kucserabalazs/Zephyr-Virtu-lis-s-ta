// Használat: python3 forras/tools/vilag_web.py hívja. Kell hozzá: npm i acorn eslint-scope (NODE_PATH-ra téve).
// a weboldal vilag.js-éből ismételten törli a sehol nem hivatkozott függvényeket / mellékhatás nélküli változókat
const fs=require('fs'),acorn=require('acorn'),es=require('eslint-scope');
const file=process.argv[2], extra=fs.readFileSync(process.argv[3],'utf8');
const pure=(n)=>!n||['FunctionExpression','ArrowFunctionExpression','Literal','TemplateLiteral','ObjectExpression','ArrayExpression','ClassExpression'].includes(n.type)||(n.type==='NewExpression'&&n.callee.type==='MemberExpression'&&n.callee.object.name==='THREE');
let total=0,names=[];
for(let round=0;round<30;round++){
  let s=fs.readFileSync(file,'utf8');
  const ast=acorn.parse(s,{ecmaVersion:'latest',sourceType:'script',ranges:true});
  const sm=es.analyze(ast,{ecmaVersion:2022,sourceType:'script'});
  const cuts=[];
  for(const sc of sm.scopes){ if(sc.type==='global') continue;
    for(const v of sc.variables){ if(v.defs.length!==1) continue; const d=v.defs[0];
      if(v.references.some(r=>!(r.init&&r.identifier===d.name))) continue;
      if(v.references.length && !v.references.every(r=>r.init)) continue;
      if(new RegExp('\\b'+v.name.replace(/\$/g,'\\$')+'\\b').test(extra)) continue;
      if(d.type==='FunctionName' && d.node.type==='FunctionDeclaration') cuts.push({a:d.node.range[0],b:d.node.range[1],n:v.name});
      else if(d.type==='Variable' && d.node.id.type==='Identifier' && pure(d.node.init)){
        const decl=d.parent, i=decl.declarations.indexOf(d.node);
        if(decl.declarations.length===1) cuts.push({a:decl.range[0],b:decl.range[1],n:v.name});
        else if(i<decl.declarations.length-1) cuts.push({a:d.node.range[0],b:decl.declarations[i+1].range[0],n:v.name});
        else cuts.push({a:decl.declarations[i-1].range[1],b:d.node.range[1],n:v.name});
      } } }
  if(!cuts.length) break;
  // egymásba ágyazott vágásokból csak a külsőt
  cuts.sort((x,y)=>x.a-y.a||y.b-x.b); const keep=[]; let end=-1; for(const c of cuts){ if(c.a>=end){keep.push(c); end=c.b;} }
  keep.sort((x,y)=>y.a-x.a);
  for(const c of keep){ let a=c.a,b=c.b; let ls=s.lastIndexOf('\n',a-1)+1, le=s.indexOf('\n',b); if(le<0) le=s.length;
    if(/^\s*$/.test(s.slice(ls,a)) && /^\s*;?\s*(\/\*[^]*?\*\/\s*|\/\/.*)?$/.test(s.slice(b,le))){ a=ls; b=le+1; }
    total+=b-a; s=s.slice(0,a)+s.slice(b); names.push(c.n); }
  fs.writeFileSync(file,s);
}
console.log('törölt elemek:',names.length,'karakter:',total);
fs.writeFileSync('/tmp/prune_names.txt',names.join('\n'));
