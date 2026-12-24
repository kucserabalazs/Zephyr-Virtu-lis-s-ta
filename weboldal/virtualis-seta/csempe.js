/* ============================================================================================================
   ZEPHYR RÉSZLETCSEMPÉK – nagy felbontás telefonon és táblagépen (2026-12-24)

   Egy telefon nem bír el egyben egy 8192 × 4096-os fotót (128 MB memória), ezért eddig csak fele akkora, életlenebb képet
   kapott. Itt a nagy fotó 16 × 8 részre vágva érkezik: csak az a 10–25 csempe töltődik le (darabja kb. 12 kB), amerre a
   vendég éppen néz, és finoman ráúszik az alapképre. Séta közben nincs csempe, megérkezéskor újra betöltődik.

   Adatok: cs/cs.json (a csempék mérete) és cs/<hely>.bin (a csempék egymás után). Készítésük: forras/tools/csempek.py.
   A fő programmal (index.html) az indit(K) kapcsolaton át beszél. Ha az adat nem érhető el, marad az alapkép.
   ============================================================================================================ */
(function () {
  "use strict";
  const PI2 = Math.PI * 2, SUGAR = .9, PERSZ = 514, HATAR = 44;   /* SUGAR: az éggömb sugarához képest; HATAR: ennyi csempe lehet egyszerre a memóriában */
  let K = null, T = null, A = null, g = null, hely = null, kep = null, n = 0, ido = 0, elozo = null, fut = 0;
  const lapok = new Map(), alakok = new Map(), egesz = new Map(), latom = { f: null, m: null };
  const irany = (u, v, ki) => ki.set(Math.cos(PI2 * u) * Math.sin(Math.PI * v), Math.cos(Math.PI * v), Math.sin(PI2 * u) * Math.sin(Math.PI * v));

  /* egy csempe helye a gömbön (8 × 8 mezős, enyhén ívelt lap) – a fotók közt közös */
  function alak(o, s) {
    const kulcs = o * 16 + s; let a = alakok.get(kulcs); if (a) return a;
    const N = 8, r = K.sugar() * SUGAR, p = [], uv = [], ix = [], v = new T.Vector3(), be = 1 / PERSZ;
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { irany((o + i / N) / A.o, (s + j / N) / A.s, v); p.push(v.x * r, v.y * r, v.z * r); uv.push(be + i / N * (1 - 2 * be), 1 - be - j / N * (1 - 2 * be)); }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = j * (N + 1) + i; ix.push(q, q + 1, q + N + 1, q + 1, q + N + 2, q + N + 1); }
    a = new T.BufferGeometry(); a.setAttribute("position", new T.Float32BufferAttribute(p, 3)); a.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); a.setIndex(ix); a.computeBoundingSphere();
    alakok.set(kulcs, a); return a;
  }
  /* a csomag egy szelete; ha a tárhely nem tud részletet adni, az egész (kb. 1 MB) jön le, és abból vágunk */
  let reszben = null;
  async function szelet(id, a, b) {
    const url = K.alap + id + ".bin?v=" + A.h[id][0];
    const ker = async () => {
      if (egesz.has(id)) return (await egesz.get(id)).slice(a, b);
      const r = await fetch(url, { headers: { Range: `bytes=${a}-${b - 1}` } }); if (!r.ok) throw new Error(r.status);
      if (r.status === 206) return r.arrayBuffer();
      const p = r.arrayBuffer(); egesz.set(id, p); if (egesz.size > 3) egesz.delete(egesz.keys().next().value); return (await p).slice(a, b);
    };
    if (reszben) await reszben; else { const p = ker(); reszben = p.catch(() => {}); return p; }   /* az első kérésből kiderül, mit tud a tárhely; addig a többi vár */
    return ker();
  }
  async function tolt(id, o, s0, s1, jel) {
    const m = A.h[id], sor = A.s1 - A.s0 + 1, k0 = 1 + o * sor + s0 - A.s0; let a = A.f || 0; for (let k = 1; k < k0; k++) a += m[k];
    let b = a; for (let s = s0; s <= s1; s++) b += m[k0 + s - s0];
    fut++; const l = []; for (let s = s0; s <= s1; s++) { const x = { o, s, m: null, be: 0, hasznalt: performance.now() }; lapok.set(o * 16 + s, x); l.push(x); }
    try {
      const adat = await szelet(id, a, b); let q = 0;
      for (const [i, x] of l.entries()) {
        const h = m[k0 + i], t = jel === n ? await K.kepFel(new Blob([adat.slice(q, q + h)], { type: "image/webp" })) : null; q += h; if (!t) continue;
        if (jel !== n || lapok.get(o * 16 + x.s) !== x) { t.dispose(); continue; }
        const anyag = K.eg().material.clone(); anyag.map = t; anyag.transparent = true; anyag.opacity = 0; anyag.depthWrite = false; anyag.side = T.DoubleSide;
        x.m = new T.Mesh(alak(o, x.s), anyag); x.m.renderOrder = -900; g.add(x.m); K.ebred(500);
      }
    } catch (e) { if (jel === n) l.forEach((x) => { if (!x.m) lapok.delete(o * 16 + x.s); }); ido = performance.now() + 1500; }
    fut--;
  }
  function eldob(kulcs) { const x = lapok.get(kulcs); lapok.delete(kulcs); if (x && x.m) { g.remove(x.m); x.m.material.map.dispose(); x.m.material.dispose(); } }
  function torol() { n++; hely = kep = null; [...lapok.keys()].forEach(eldob); }

  /* képkockánként: mi látszik, mi hiányzik; a frissen érkezett csempék beúsztatása */
  function lep(dt) {
    if (!A) return; const id = K.hely();
    if (id !== hely) { torol(); hely = id; kep = id && A.h[K.kep(id)] && K.lehet(id) ? K.kep(id) : null; ido = performance.now() + 120; }
    if (!kep) return;
    lapok.forEach((x) => { if (x.m && x.be < 1) { x.be = Math.min(1, x.be + dt / .28); x.m.material.opacity = x.be * x.be * (3 - 2 * x.be); K.ebred(200); } });
    const c = K.kamera(), most = performance.now(); if (!c || most < ido || fut > 4) return;
    const nez = c.getWorldDirection(new T.Vector3()); const seb = elozo ? nez.angleTo(elozo.d) / Math.max(.001, (most - elozo.t) / 1000) : 0; if (!elozo || most - elozo.t > 60) elozo = { d: nez, t: most };
    if (seb > 1.6) return; ido = most + 90;   /* gyors körbefordulás közben nem kezdünk letöltésbe */
    latom.f = latom.f || new T.Frustum(); latom.m = latom.m || new T.Matrix4(); latom.f.setFromProjectionMatrix(latom.m.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse));
    const kell = [], v = new T.Vector3();
    for (let o = 0; o < A.o; o++) for (let s = A.s0; s <= A.s1; s++) {
      if (!latom.f.intersectsSphere(alak(o, s).boundingSphere)) continue; const x = lapok.get(o * 16 + s); if (x) { x.hasznalt = most; continue; }
      kell.push([irany((o + .5) / A.o, (s + .5) / A.s, v).angleTo(nez), o, s]);
    }
    if (!kell.length) return; kell.sort((a, b) => a[0] - b[0]);
    /* a kép közepéhez legközelebbi oszlop hiányzó, egymás alatti csempéi egy kérésben */
    const oszl = [...new Set(kell.map((x) => x[1]))].slice(0, 5 - fut);
    oszl.forEach((o) => { const s = kell.filter((x) => x[1] === o).map((x) => x[2]).sort((a, b) => a - b); let e = s[0], u = s[0]; for (const x of s.slice(1).concat(99)) { if (x === u + 1) { u = x; continue; } tolt(kep, o, e, u, n); e = u = x; } });
    if (lapok.size > HATAR) [...lapok.entries()].filter(([, x]) => x.m && most - x.hasznalt > 400).sort((a, b) => a[1].hasznalt - b[1].hasznalt).slice(0, lapok.size - HATAR).forEach(([k]) => eldob(k));
  }
  window.ZephyrCsempe = {
    indit(k) { K = k; T = k.THREE; return fetch(K.alap + "cs.json?v=" + k.v).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => { A = j; g = new T.Group(); K.jelenet().add(g); return true; }).catch(() => false); },
    lep, torol, lathato(be) { if (g) g.visible = be; }, get db() { let d = 0; lapok.forEach((x) => { if (x.m) d++; }); return d; }, get varo() { return fut; }
  };
})();
