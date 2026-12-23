// helyi próbaszerver a weboldal mappára (gyorsítótár nélkül)
const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2],port=+process.argv[3]||8099;
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.mp4':'video/mp4','.ico':'image/x-icon','.webmanifest':'application/manifest+json','.glb':'model/gltf-binary'};
http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.normalize(path.join(root,u));if(!f.startsWith(path.normalize(root))){r.writeHead(403);return r.end();}
 fs.stat(f,(e,st)=>{ if(!e&&st.isDirectory()){ if(!u.endsWith('/')){r.writeHead(301,{Location:u+'/'});return r.end();} f=path.join(f,'index.html'); }
 fs.readFile(f,(e,b)=>{ if(e){r.writeHead(404,{'Content-Type':'text/plain'});return r.end('404');} r.writeHead(200,{'Content-Type':T[path.extname(f).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});r.end(b);});});}).listen(port,()=>console.log('ok',port));
