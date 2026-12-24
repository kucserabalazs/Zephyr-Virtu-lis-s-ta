/* ================= INDÍTÁS: egyetlen élő vászon, amely mindig ott fut, ahol éppen látszik ================= */
const nappal = (v, o = {}) => { const L = v.L || (v.L = (() => { const q = [-.52, .62, .58], l = Math.hypot(...q); return q.map((x) => x / l); })()); return Object.assign({ L, nap: [1.75, 1.62, 1.38], fel: [.24, .33, .46], al: [.07, .12, .17], hor: [.066, .155, .275], zen: [.016, .05, .115], viz: [.0036, .0245, .044], cs: [-.18, .38, -.9, 5], t: v.t % 3600, exp: .62, szel: v.szel, arny: .92, hullam: .3, csx: v.csx || 0, csw: 46, halv: .56, vizTeto: 64, lokes: [v.lok.x, v.lok.z, v.lok.r, v.lok.e], ...(v.fenyek ? v.fenyek() : {}) }, o); };
/* A színhely (vászonhely) magasságához igazodó kamera: 130 képpontos sávban 7,3 képpont egy méter */
const kamerahoz = (h) => { const k = h / 130; return { S: 7.3 * k, alap: 22 * k + (h < 90 ? 1 : 0), teto: 64 * k + (h < 90 ? 3 : 0) }; };
class MiniVerseny {
  /* helyek: [{ el: a régi vászon helye, lathat: () => igaz, ha éppen látszik, osztaly }] ; o: { alap: a mappa címe, csendes: csökkentett mozgás } */
  constructor(helyek, o) { this.helyek = helyek; this.o = o; this.c = document.createElement("canvas"); this.c.setAttribute("aria-hidden", "true"); this.hely = null; this.fut = false; this.idok = []; this.raik = []; this.min = 0; this.elo = 0; this.valt = 0; this.kudarc = 0; this.proba = null; }
  async csomag(nev) {   /* a modellfájl letöltése, lehetőleg tömörítve */
    const u = this.o.alap, q = this.o.v ? "?v=" + this.o.v : ""; if (typeof DecompressionStream !== "undefined") { try { const r = await fetch(u + nev + ".bin.gz" + q); if (r.ok) { const b = await r.arrayBuffer(), f = new Uint8Array(b, 0, 2); return f[0] === 0x1f && f[1] === 0x8b ? await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : b; } } catch (e) { void e; } } const r = await fetch(u + nev + ".bin" + q); if (!r.ok) throw new Error(nev + ": " + r.status); return r.arrayBuffer();
  }
  async betolt() {
    this.cs = new Csomag(await this.csomag("modellek")); this.telefon = innerWidth <= 700; const h = (this.valaszt() || {}).nagy ? this.helyek[0] : this.valaszt() || this.helyek[0]; this.meretez(h, true); this.mo = new Motor(this.c, { w: this.w, h: this.h, dpr: this.dpr, telefon: this.telefon }); this.kam(this.helyek[0]); this.v = new Verseny(this.mo, this.cs, { telefon: this.telefon }); await this.v.kesz; this.v.kezdes(); this.v.lep(1 / 60); this.koltoz(h); setTimeout(() => this.csomag("modellek2").then((b) => this.v.masodik(new Csomag(b))).catch((e) => console.warn("mini verseny, új jelenetek:", e)), 2500);
    this.c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.fut = false; this.elveszett = true; }); this.c.addEventListener("webglcontextrestored", () => location.hash.includes("mv") || this.ujra && this.ujra()); return this;
  }
  /* a jelenetek saját rajzolóprogramjai egyenként, szünetekkel, amíg még a nyitó felirat látszik */
  elore() { const L = [["bub", VS_BUB, FS_BUB], ["polip", VS_POLIP, FS_POLIP], ["polipM", VS_POLIP.replace("#ifdef MELYSEG", "#if 1"), FS_MELY], ["csik", VS_CSIK, FS_CSIK], ["felho", VS_LAP, FS_FELHO], ["eso", VS_LAP, FS_ESO], ["sugar", VS_LAP, FS_SUGAR], ["iv", VS_LAP, FS_IV], ["reteg", VS_LAP, FS_RETEG], ["alkony", VS_LAP, FS_ALKONY], ["keplap", VS_LAP, FS_KEPLAP], ["hid", VS_HID, FS_HID], ["tuz", VS_TUZ, FS_TUZ]]; const f = () => { const q = L.shift(); if (!q || this.elveszett) return; this.mo.elore(...q); setTimeout(f, 140); }; setTimeout(f, 300); }
  valaszt() { return this.helyek.find((h) => h.lathat()); }
  meretez(h, elso) {
    const e = this.hely === h ? this.c : h.el, r = e.getBoundingClientRect(), w = Math.max(60, Math.round(r.width || innerWidth)), m = Math.max(30, Math.round(r.height || 130)), dpr = Math.min(devicePixelRatio || 1, this.telefon ? 2.5 : 2) * [1, .8, .62][this.min]; const uj = w !== this.w || m !== this.h || Math.abs(dpr - this.dpr) > .01; this.w = w; this.h = m; this.dpr = dpr; if (elso) return; if (uj) this.mo.meret(w, m, dpr); this.kam(h); if (!h.nagy) this.v.atmeretez(this.mo.fel);
  }
  /* sávban: a teljes pálya; h.nagy: nagyított nézet, amely egy hajót követ (csak a próbapulton) */
  kam(h) { h = h || this.hely || this.helyek[0]; if (h.nagy && this.v) { const c = h.nagy(this.v, this.w, this.h); this.k = { S: c.S, alap: c.alap, teto: c.teto || c.alap + 100 }; this.kx = this.kx == null || c.ugr ? c.x : lerp(this.kx, c.x, .12); this.mo.kamera(c.S, 9 * RAD, c.alap, this.kx, { mely: 200 }); return; } this.kx = null; const k = kamerahoz(this.h); this.k = k; this.mo.kamera(k.S, 9 * RAD, k.alap, 0); }
  /* a vászon átköltözik a most látszó helyre; a régi helyen az utolsó kép marad, amíg az ott eltűnik */
  koltoz(h) {
    if (this.hely === h) return; const reg = this.hely; if (reg) { const e = reg.el; try { const g = e.getContext("2d"); e.width = this.c.width; e.height = this.c.height; g.drawImage(this.c, 0, 0); } catch (q) { void q; } e.style.display = ""; }
    this.meretez(h); this.hely = h; const e = h.el; this.c.className = e.className; this.c.style.cssText = h.stilus || ""; e.parentNode.insertBefore(this.c, e.nextSibling); e.style.display = "none"; this.rajzol();
  }
  rajzol() { const m = this.mo; if (this.hely && this.hely.nagy) this.kam(); m.kepkocka(nappal(this.v, { vizTeto: this.k.teto, csw: this.v.fel * .42, csx: -this.v.fel * .12 })); }
  indul() { if (this.fut || this.elveszett) return; this.fut = true; this.elo = 0; const lep = (t) => { if (!this.fut) return; this.raf = requestAnimationFrame(lep); if (document.hidden) { this.elo = 0; return; } const h = this.valaszt(); if (!h) { this.elo = 0; return; } if (h !== this.hely) this.koltoz(h); if (!this.elo) { this.elo = this.rt = t; return; } this.raik.push(t - this.rt); this.rt = t; const kell = this.telefon || this.min > 1 ? 30 : 6; const d = t - this.elo; if (d < kell - 2) return; this.elo = t; if (!(this.sz = ((this.sz || 0) + 1) % 40)) this.meretez(h); this.v.lep(Math.min(.05, d / 1000)); this.rajzol(); this.merleg(d, t); }; this.raf = requestAnimationFrame(lep); }
  all() { this.fut = false; cancelAnimationFrame(this.raf); }
  /* ha a gép nem bírja, kisebb felbontással próbálkozik – de csak akkor marad úgy, ha az tényleg gyorsít (ha a böngésző maga lassít, pl. háttérben
     vagy energiatakarékos módban, a kép éles marad); ha később van tartalék, visszapróbálja a szebbet */
  merleg(d, t) {
    const I = this.idok, R = this.raik; I.push(d); if (I.length < 90) return; const q = (A, a) => { A.sort((x, y) => x - y); const e = A[Math.floor(A.length * a)] || 0; A.length = 0; return e; }, k = q(I, .62), r = q(R, .8), lassu = this.telefon || this.min > 1 ? 46 : 30, p = this.proba;
    if (p) { this.proba = null; this.valt = t; if (p.le ? k < p.k * .85 : k <= lassu && k < p.k * 1.3) { if (p.le) this.kudarc = 0; return; } this.kudarc++; this.minoseg(p.elozo); return; }
    if (t - this.valt < 20000 * this.kudarc) return;
    if (k > lassu && this.min < 2 && this.kudarc < 4) { this.proba = { le: true, k, elozo: this.min }; this.minoseg(this.min + 1); }
    else if (this.min && k <= lassu && r < 20 && t - this.valt > 45000 * (1 + this.kudarc)) { this.proba = { le: false, k, elozo: this.min }; this.minoseg(this.min - 1); }
  }
  minoseg(n) { this.min = n; this.meretez(this.hely); this.rajzol(); }   /* átméretezés után azonnal újrarajzol, hogy ne villanjon */
}
/* Az oldal ezt hívja: indit([{el, lathat}…], {alap}) */
async function indit(helyek, o = {}) { const m = new MiniVerseny(helyek, o); await m.betolt(); if (o.csendes) { for (let i = 0; i < 60; i++) m.v.lep(1 / 30); m.rajzol(); } else { m.indul(); m.elore(); } return m; }
