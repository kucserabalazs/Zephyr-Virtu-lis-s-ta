/* fájlok betöltése és kicsomagolása (WebAssembly nélkül, hogy minden böngészőben és beágyazva is menjen) */
import * as THREE from "three";
import { MeshoptDecoder } from "./meshopt-dekoder.js";

async function letolt(url, bajt) {
  if (/^data:/.test(url)) { const b = atob(url.slice(url.indexOf(",") + 1)), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); bajt && bajt(u.length); return u.buffer; }
  const r = await fetch(url); if (!r.ok) throw new Error("nem tölthető be: " + url);
  if (!r.body || !r.body.getReader) { const a = await r.arrayBuffer(); bajt && bajt(a.byteLength); return a; }
  const rd = r.body.getReader(), T = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; T.push(value); n += value.length; bajt && bajt(value.length); }
  const o = new Uint8Array(n); let p = 0; T.forEach((t) => { o.set(t, p); p += t.length; }); return o.buffer;
}
async function kep(url, bajt) {
  const b = await letolt(url, bajt), bl = new Blob([b], { type: "image/webp" });
  if (window.createImageBitmap) { try { return await createImageBitmap(bl, { premultiplyAlpha: "none", colorSpaceConversion: "none" }); } catch (e) { /* régi böngésző: marad az <img> */ } }
  return await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(bl); });
}
/* sima kép a kezelőfelülethez */
export async function kepElem(url, bajt) { const b = await letolt(url, bajt), i = new Image(); i.src = URL.createObjectURL(new Blob([b], { type: "image/webp" })); await new Promise((ok, no) => { i.onload = ok; i.onerror = no; }); return i; }
/* színes kép -> textúra */
export async function szinkep(url, o = {}, bajt) {
  const k = await kep(url, bajt), t = new THREE.Texture(k); t.flipY = false; t.colorSpace = o.lin ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.wrapS = o.ws || THREE.RepeatWrapping; t.wrapT = o.wt || THREE.RepeatWrapping; t.anisotropy = o.an || 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
/* 2×2-es szürke lap (normál x, normál y, árnyék, maszk) -> RGBA textúra */
export async function terkep(url, bajt) {
  const k = await kep(url, bajt), S = k.width / 2, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d", { willReadFrequently: true }), D = new Uint8Array(S * S * 4);
  [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([x, y], ch) => { g.globalCompositeOperation = "copy"; g.drawImage(k, x * S, y * S, S, S, 0, 0, S, S); const d = g.getImageData(0, 0, S, S).data; for (let i = 0, n = S * S; i < n; i++) D[i * 4 + ch] = d[i * 4]; });
  const t = new THREE.DataTexture(D, S, S, THREE.RGBAFormat, THREE.UnsignedByteType); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
/* modellcsomag */
export class Csomag {
  constructor(buf) { const n = new DataView(buf).getUint32(0, true); this.f = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); this.b = new Uint8Array(buf, 4 + n); this.c = {}; }
  resz([o, l]) { return this.b.subarray(o, o + l); }
  /* ver: 0 részletes, 1 egyszerű */
  geo(nev, ver = 0) {
    const kl = nev + ver; if (this.c[kl]) return this.c[kl]; const f = this.f[nev]; if (!f) throw new Error("nincs ilyen modell: " + nev);
    let H = f.r[ver], il = 0; if (!H) { H = f.r[0]; il = Math.min(ver, H.i.length - 1); }
    let alap = H.g; if (!alap) {
      const n = H.n, raw = new Uint8Array(n * 20); MeshoptDecoder.decodeVertexBuffer(raw, n, 20, this.resz(H.v)); const dv = new DataView(raw.buffer), P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2), C = new Uint8Array(n * 4), S = f.csont ? new Float32Array(n) : null;
      for (let i = 0; i < n; i++) {
        const o = i * 20; for (let k = 0; k < 3; k++) P[i * 3 + k] = H.mn[k] + H.sz[k] * dv.getUint16(o + k * 2, true) / 65535; if (S) S[i] = dv.getUint16(o + 6, true) / 65535;
        let x = dv.getInt16(o + 8, true) / 32767, y = dv.getInt16(o + 10, true) / 32767; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const a = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1), b = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1); x = a; y = b; } const l = 1 / Math.hypot(x, y, z); N[i * 3] = x * l; N[i * 3 + 1] = y * l; N[i * 3 + 2] = z * l;
        U[i * 2] = dv.getUint16(o + 12, true) / 65535 * H.us; U[i * 2 + 1] = dv.getUint16(o + 14, true) / 65535 * H.us; C[i * 4] = raw[o + 16]; C[i * 4 + 1] = raw[o + 17]; C[i * 4 + 2] = raw[o + 18]; C[i * 4 + 3] = 255;
      }
      alap = H.g = { position: new THREE.BufferAttribute(P, 3), normal: new THREE.BufferAttribute(N, 3), uv: new THREE.BufferAttribute(U, 2), aC: new THREE.BufferAttribute(C, 4, true) }; if (S) { alap.sp = S; }
    }
    const [ic, ...oh] = H.i[il], I = H.n > 65535 ? new Uint32Array(ic) : new Uint16Array(ic), tb = new Uint8Array(I.buffer); MeshoptDecoder.decodeIndexBuffer(tb, ic, I.BYTES_PER_ELEMENT, this.resz(oh));
    const g = new THREE.BufferGeometry(); for (const k of ["position", "normal", "uv", "aC"]) g.setAttribute(k, alap[k]); g.setIndex(new THREE.BufferAttribute(I, 1)); g.boundingSphere = null; g.computeBoundingBox(); g.computeBoundingSphere(); if (alap.sp) g.userData.sp = alap.sp; if (f.csont) g.userData.csont = f.csont; return (this.c[kl] = g);
  }
}
/* több háló összefűzése egy rajzolási egységgé (eltolással/nagyítással) */
export function osszefuz(L) {
  let nv = 0, ni = 0; L.forEach(({ g }) => { nv += g.attributes.position.count; ni += g.index.count; });
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), C = new Uint8Array(nv * 4), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let v = 0, i = 0; const p = new THREE.Vector3(), n = new THREE.Vector3(), nm = new THREE.Matrix3();
  L.forEach(({ g, m }) => {
    const a = g.attributes, c = a.position.count; if (m) nm.getNormalMatrix(m);
    if (!m) { P.set(a.position.array, v * 3); N.set(a.normal.array, v * 3); } else for (let k = 0; k < c; k++) { p.fromBufferAttribute(a.position, k).applyMatrix4(m); n.fromBufferAttribute(a.normal, k).applyMatrix3(nm).normalize(); p.toArray(P, (v + k) * 3); n.toArray(N, (v + k) * 3); }
    U.set(a.uv.array, v * 2); C.set(a.aC.array, v * 4); const x = g.index.array; for (let k = 0; k < x.length; k++) I[i + k] = x[k] + v; v += c; i += x.length;
  });
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.BufferAttribute(P, 3)); o.setAttribute("normal", new THREE.BufferAttribute(N, 3)); o.setAttribute("uv", new THREE.BufferAttribute(U, 2)); o.setAttribute("aC", new THREE.BufferAttribute(C, 4, true)); o.setIndex(new THREE.BufferAttribute(I, 1)); o.computeBoundingBox(); o.computeBoundingSphere(); return o;
}
export async function csomagBetolt(url, bajt) { return new Csomag(await letolt(url, bajt)); }
