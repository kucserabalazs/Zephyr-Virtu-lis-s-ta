/* próba: teljes színtér alapállással */
window.indul = async (o) => {
  const { csomagBetolt, szinkep, terkep, Vilag, Muhely, THREE } = P3; const t0 = performance.now(), cv = document.getElementById("c");
  const [cs, pano, mv, mk, fa, deszka, ...T] = await Promise.all([csomagBetolt("modellek.bin"), szinkep("pano.webp"), szinkep("marvany-v.webp"), szinkep("marvany-k.webp"), szinkep("fa.webp"), szinkep("deszka.webp"), ...["kapitany", "kiralyno", "csiko", "sapka", "korona", "agyu", "csap"].map((n) => terkep("t-" + n + ".webp"))]);
  const tk = {}; ["kapitany", "kiralyno", "csiko", "sapka", "korona", "agyu", "csap"].forEach((n, i) => { tk[n] = T[i]; }); const t1 = performance.now();
  const v = window.v = new Vilag(cv, { pano, mv, mk, fa, deszka }, Object.assign({ megoriz: true, horgony: cs.geo("horgony", 0) }, o)); v.meret(innerWidth, innerHeight, 1); const m = window.m = new Muhely(cs, tk); window.cs = cs; const t2 = performance.now();
  window.F = []; const al = "rnbqkbnrpppppppp" + ".".repeat(32) + "PPPPPPPPRNBQKBNR"; const allas = o.allas || al; [...allas].forEach((p, i) => { if (p === ".") return; const w = p === p.toUpperCase(), f = m.uj(p.toLowerCase(), w ? "w" : "b", o.reszl == null ? 1 : o.reszl); f.G.position.set((i & 7) - 3.5, 0, (i >> 3) - 3.5); f.G.rotation.y = nez(p.toLowerCase(), w, i & 7); v.babuk.add(f.G); F.push(f); }); v.yaw(0); v.napAllit(0); const t3 = performance.now();
  return [t1 - t0, t2 - t1, t3 - t2].map(Math.round);
};
window.nez = (t, w, c) => (t === "n" ? (w ? 1 : -1) * Math.PI * .5 * (1) : t === "k" || t === "q" ? .18 : 0);
window.kk = (p, l, fov) => { v.kam.p.set(...p); v.kam.l.set(...l); v.kam.fov = fov; };
window.rr = () => { const t = performance.now(); v.rajz(); const gl = v.R.getContext(); const px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return Object.assign({ ms: Math.round(performance.now() - t) }, v.stat); };
/* jelenet-próba: fut a megadott időpontokig, és képet ad */
window.csata = async (kulcs, o = {}) => {
  const { Harc, Hang, szinkep, KOZ, THREE } = P3; if (!window.atl) { window.atl = await szinkep("fx.webp", { lin: 1, ws: THREE.ClampToEdgeWrapping, wt: THREE.ClampToEdgeWrapping }); }
  const [a, b] = kulcs.split("-"); if (window.HC) { HC.ugrik(); } else { const h = new Hang(null, null); window.HC = new Harc(v, m, m.t, atl, h); }
  kk(o.kp || [0, 8.6, 9.6], [0, -.2, .4], 36); const F0 = o.tol || [2, 5], F1 = o.ig || [4, 4]; const P = ([c, r]) => ({ x: c - 3.5, z: r - 3.5 }); HC.indit({ a: Object.assign({ t: a, cs: o.cs || "b" }, P(F0)), b: Object.assign({ t: b, cs: (o.cs || "b") === "b" ? "w" : "b" }, P(F1)), mag: 5, kesz: () => { window.KESZ = 1; } }); window.KESZ = 0; window.tt = -.95; return HC.d;
};
window.lepj = (ig) => { const { KOZ } = P3; let n = 0; const t0 = performance.now(); while (HC.megy && HC.t < ig && n < 4000) { KOZ.uT.value += 1 / 60; HC.lepes(1 / 60); n++; } return [n, Math.round(performance.now() - t0)]; };
window.foto = (q = .86) => { v.rajz(); return v.R.domElement.toDataURL("image/jpeg", q); };
