// veszteség nélküli tömörítés: csúcsok átrendezése, háromszöglista és csúcsadatok kódolása; ruha: jobb időbeli előrejelzés
import {MeshoptEncoder as E} from 'meshoptimizer/encoder'; import fs from 'fs'; import zlib from 'zlib';
await E.ready; const d=zlib.gunzipSync(fs.readFileSync('../pult/belepo.bin')),hl=d.readUInt32LE(0),H=JSON.parse(d.subarray(4,4+hl)),b0=4+hl+((4-(hl+4)%4)%4);
const parts=[];let off=0;const add=b=>{const o=off;parts.push(Buffer.from(b));off+=b.length;const p=(4-off%4)%4;if(p){parts.push(Buffer.alloc(p));off+=p}return [o,b.length]};
for(const g of H.fig){const f=new Uint32Array(d.buffer.slice(d.byteOffset+b0+g.f,d.byteOffset+b0+g.f+g.nf*4));
 const [re,uni]=E.reorderMesh(f,true,true); const n=g.n,w=(o,c,s)=>{const src=d.subarray(b0+o,b0+o+n*c*s);const st=Math.ceil(c*s/4)*4,out=new Uint8Array(uni*st);for(let i=0;i<n;i++){const r=re[i];if(r!==0xffffffff)out.set(src.subarray(i*c*s,(i+1)*c*s),r*st)}return E.encodeVertexBuffer(out,uni,st)};
 const V=add(w(g.v,3,2)),C=add(w(g.c,3,1)),I=add(w(g.i,4,1)),W=add(w(g.w,4,1)),F=add(E.encodeIndexBuffer(new Uint8Array(f.buffer),g.nf,4));Object.assign(g,{n:uni,v:V,c:C,i:I,w:W,f:F})}
const AN=H.nf*3*H.bones*12,an=new Uint8Array(d.subarray(b0+H.anim,b0+H.anim+AN*4)),sk=48,cnt=AN*4/sk;
// képkockánként egymás után ugyanaz a csont: [csont][kocka], hogy az időbeli különbség kicsi legyen
const NB=H.bones*3,o2=new Uint8Array(AN*4);for(let k=0;k<H.nf;k++)for(let b=0;b<NB;b++)o2.set(an.subarray((k*NB+b)*48,(k*NB+b+1)*48),(b*H.nf+k)*48);
H.anim=add(E.encodeVertexBuffer(o2,cnt,48));H.vis=add(d.subarray(b0+H.vis,b0+H.vis+H.nf*16));H.kod=2;
const j=Buffer.from(JSON.stringify(H)),pad=Buffer.alloc((4-(j.length%4))%4,32),L=Buffer.alloc(4);L.writeUInt32LE(j.length+pad.length);const ki=zlib.gzipSync(Buffer.concat([L,j,pad,...parts]),{level:9});fs.writeFileSync('../pult/belepo2.bin',ki);console.log('belepo',ki.length);
// ruha
const r=zlib.gunzipSync(fs.readFileSync('../pult/ruha.bin')),cl=r.readUInt32LE(0),K=JSON.parse(r.subarray(4,4+cl)),c0=4+cl,nv=K.nv,N=nv*3,Q=new Int16Array(K.nf*N);
{const lo=r.subarray(c0+K.lo),hi=r.subarray(c0+K.hi);for(let k=0;k<K.nf;k++)for(let c=0;c<3;c++)for(let i=0;i<nv;i++){const o=(k*3+c)*nv+i,z=lo[o]|hi[o]<<8,q=(z>>>1)^-(z&1),w=(k*nv+i)*3+c;Q[w]=q+(k?Q[w-N]:0)}}
fs.writeFileSync('ruha.i16',Buffer.from(Q.buffer));fs.writeFileSync('ruha.json',JSON.stringify(K));fs.writeFileSync('ruha.f',r.subarray(c0+K.f,c0+K.f+K.fs[0]*2));
