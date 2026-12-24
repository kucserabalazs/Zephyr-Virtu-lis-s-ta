/* ================= JELENETEK: ritka események, egyszerre legfeljebb kettő ================= */
class Jelenet {   /* közös alap: lépések egymás után; sz: hányadik lépés, k: mióta tart */
  constructor(V) { this.V = V; this.sz = 0; this.k = 0; this.x = 0; this.z = 0; }
  kov(n) { this.sz = n == null ? this.sz + 1 : n; this.k = 0; }
  vege() { this.kesz = true; const i = this.V.jelenetek.indexOf(this); if (i >= 0) this.V.jelenetek.splice(i, 1); }
  szer(kulcs, o) { const T = this.V.szer || (this.V.szer = {}); return T[kulcs] || (T[kulcs] = this.V.E.szereplo(o)); }   /* szereplő egyszer készül el */
  em(i) { const E = this._em || (this._em = {}); return E[i] || (E[i] = {}); }
  ember(kulcs, o, M, P, dt) { this.V.E.ad(this.szer(kulcs, o), M, P, this.em(kulcs), dt); }
}
/* két jelenet nem futhat együtt, ha ugyanazt a vízsávot használja (sav: e elöl, k a bójáknál, h hátul, f a levegőben), vagy ha külön tiltottuk */
const utkozik = (V, a, b) => { const p = JEL[a], q = JEL[b], S = (o) => (typeof o.sav === "function" ? o.sav(V) : o.sav || ""); return a === b || (p.tilos || []).includes(b) || (q.tilos || []).includes(a) || [...S(p)].some((c) => S(q).includes(c)); };
const JEL = {};   /* név -> { suly, cim, oszt, nagy: a fő helyet foglalja, tilos: mivel nem mehet együtt, lehet(V) } */
/* ---- MŰSOR: a jelenetek sűrűn követik egymást ----
   Fő szál: a kiemeltek (mentés, polip, vihar) felváltva a többi nagy jelenettel; közben elöl, hátul és a levegőben is történik valami.
   Egy csoporton belül ismétlés csak akkor van, ha már mind sorra került. */
const MUSOR = { kiemelt: ["mentes", "szorny", "vihar"], tag: ["kite", "naplemente"], koztes: ["befuto", "rib", "periszkop"], elol: ["kajakosok", "optimist", "horgasz", "szorf", "banan", "joga", "hoballon", "zsuri"], hatul: ["kalozok", "komp", "gozos", "sub"], legi: ["leghajo", "repulo"] };
/* a jelenetek hossza másodpercben, 85 m félszélességű (1240 képpontos) sávban mérve */
const HOSSZ = { mentes: 42, szorny: 66, vihar: 59, naplemente: 80, befuto: 76, kite: 22, rib: 62, periszkop: 15, kajakosok: 90, optimist: 98, horgasz: 88, szorf: 37, banan: 42, joga: 75, hoballon: 27, zsuri: 51, kalozok: 52, komp: 57, gozos: 48, sub: 32, leghajo: 66, repulo: 24, zephyr: 22, siralyok: 44 };
const SZEREP = { mentes: [26, 8, 5], szorny: [32, 22, 4.6], zephyr: [30, 13, 4.6] };   /* a hajóhoz kötött jelenetek: szabad hely mögötte, előtte; a sávja */
const savok = (V, n) => { const s = JEL[n].sav; return (typeof s === "function" ? s(V) : s) || ""; };
Object.assign(Verseny.prototype, {
  szervez(dt) {
    this.veszelyek = []; for (const j of this.jelenetek.slice()) { j.k += dt; j.lep(dt); }
    const w = this.varo; if (w && this.t > w.t) { const j = this.jelenet(w.n); if (j) { this.varo = null; this.elenged(); j.fo = !MUSOR.elol.includes(w.n) && !MUSOR.hatul.includes(w.n) && !MUSOR.legi.includes(w.n); this.melUtan = this.t + 6; } else { w.t = this.t + .4; if (SZEREP[w.n]) this.szereposzt(w.n); } }
    if (this.jelenetTiltva || w || this.t < (this.kovT || 0)) return; this.kovT = this.t + .3; this.musor();
  },
  hossz(n) { const f = this.fel; return n === "optimist" ? 2.5 * f / clamp(f / 38, 1.7, 2.15) : (HOSSZ[n] || 50) * (.1 + .9 * f / 85); },
  marad(j) { return Math.max(0, this.hossz(j.nev) - (this.t - j.t0)); },
  /* csoportonként egy-egy megkevert zsák; huzz: a következő belőle */
  zsak(cs) { const Z = this.zsakok || (this.zsakok = {}); if (!Z[cs] || !Z[cs].length) { const L = MUSOR[cs].slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(this.R() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } if (L.length > 1 && L[0] === Z["_" + cs]) L.push(L.shift()); Z[cs] = L; } return Z[cs]; },
  huzz(cs) { const n = this.zsak(cs).shift(); this.zsakok["_" + cs] = n; return n; },
  foSor() {   /* a fő szál sorrendje: először a három kiemelt (a vihar nem elsőnek), aztán felváltva; vihar után olyan jön, amelyik üres vizet kér */
    const q = this.foS || (this.foS = []); if (!q.length && !this.foUt) { const K = [this.huzz("kiemelt"), this.huzz("kiemelt"), this.huzz("kiemelt")]; if (K[0] === "vihar") K.reverse(); q.push(...K); this.foUt = K[2]; }
    while (q.length < 5) { this.foVal = !this.foVal; q.push(this.huzz(this.foUt === "vihar" ? "tag" : this.foVal ? "elol" : "koztes")); q.push((this.foUt = this.huzz("kiemelt"))); } return q;
  },
  elerheto(n) { const q = JEL[n]; return !!q && !(q.cs2 && !this.cs2) && (!q.lehet || q.lehet(this)) && !(q.szeles > this.fel); },
  /* kizárja-e egymást egy indulni készülő (n) és egy futó (j) jelenet; a polip végén a mentőcsónak az elülső sávban megy, addigra ott végezni kell */
  utk(n, j) { const e = this.t - j.t0; return utkozik(this, n, j.nev) || (JEL[n].nagy && JEL[j.nev].nagy) || (n === "szorny" && savok(this, j.nev).includes("e") && this.marad(j) > 22) || (j.nev === "szorny" && savok(this, n).includes("e") && this.hossz(n) > 25 - e); },
  fer(n) { return this.elerheto(n) && this.jelenetek.every((j) => !this.utk(n, j)); },
  /* feltartaná-e a most induló n a fő szál soron következő jelenetét (h) */
  gatolna(n, h, T0) { const m = this.hossz(n); if (h === "szorny" && savok(this, n).includes("e")) return m > T0 + 22; return (utkozik(this, n, h) || (JEL[n].nagy && JEL[h].nagy)) && m > T0 + 3; },
  indit(n, fo) { if (!this.fer(n)) return null; const j = this.jelenet(n); if (j) { j.fo = !!fo; if (fo) this.elenged(); } return j; },
  musor() {
    /* egyszerre a fő szál egy jelenete, és mellette legfeljebb kettő (telefonon egy) másik */
    const J = this.jelenetek, t = this.t, mel = this.telefon ? 1 : 2, q = this.foSor(); let h = q[0], fo = J.find((j) => j.fo); if (this.foVolt && !fo) this.foUtan = t + this.v(1.2, 3); this.foVolt = !!fo;
    /* egy elöl haladó, hosszabb jelenet mellett a következő nagy jelenet már elindulhat, ha nem zavarják egymást */ if (fo && MUSOR.elol.includes(fo.nev) && t - fo.t0 > 22 && !this.utk(h, fo)) { fo.fo = false; fo = null; this.foVolt = false; }
    if (!fo && t > (this.foUtan || 0)) {
      /* Balázs integetése: a három kiemelt után, amikor a Zephyr éppen jó helyen jár, és rég volt */
      const z = this.zephyr; if (this.foDb >= 3 && t > (this.zephUtan || 0) && this.fer("zephyr") && z && z.fazis === "fel" && z.x > -this.fel * .75 && z.x < this.fel * .3 && (this.zephVar || 0) < 8) { h = "zephyr"; if (this.indit(h, true)) { this.zephUtan = t + this.v(120, 180); return; } this.zephVar = (this.zephVar || 0) + .3; this.szereposzt(h); }
      else {
        let gat = 0; for (const j of J) if (this.utk(h, j)) gat = Math.max(gat, this.marad(j) + .5);
        if (!gat) { if (this.indit(h, true)) { q.shift(); this.foDb = (this.foDb || 0) + 1; this.zephVar = 0; return; } if (SZEREP[h]) this.szereposzt(h); else if (!this.elerheto(h)) { q.push(q.shift()); return; } } else if (gat > 9) for (let i = 1; i < q.length; i++) if (this.hossz(q[i]) < gat + 7 && this.indit(q[i], true)) { q.splice(i, 1); return; }
      }
    }
    if (J.filter((j) => !j.fo && j.nev !== "siralyok").length < mel && t > (this.melUtan || 0)) { const T0 = fo ? this.marad(fo) + 2 : 0, U = this.csUt || (this.csUt = { elol: 0, hatul: 1, legi: 2 }); for (const cs of ["elol", "hatul", "legi"].sort((a, b) => U[a] - U[b])) { const Z = this.zsak(cs); for (let i = 0; i < Z.length; i++) if (!this.gatolna(Z[i], h, T0) && this.indit(Z[i])) { this.zsakok["_" + cs] = Z[i]; Z.splice(i, 1); U[cs] = t; this.melUtan = t + this.v(4, 8); return; } } }
    if (t > (this.sirUtan || (this.sirUtan = t + this.v(12, 30))) && this.indit("siralyok")) this.sirUtan = t + this.v(70, 120);
  },
  /* SZEREPOSZTÁS: a soron következő jelenethez kiválaszt egy hajót, és helyet csinál neki: a mögötte jövők visszavesznek, az elöl haladók meglépnek, ő a kellő csapásra fordul */
  szereposzt(n) {
    const [hat, el, zc] = SZEREP[n], F = this.fel; let f = this.fosz; const jo = (b) => b.fazis === "fel" && !b.kulso && !b.sull && b.x < F * .36; if (f && (f.n !== n || !jo(f.b) || this.t - f.t > 30)) { this.elenged(); f = null; }
    if (!f) { let b = null, k0 = 1e9; for (const c of this.hajok) { if ((n === "zephyr") !== !!c.zephyr || !jo(c) || c.x < -F * .97 || c.x > F * .2) continue; let k = Math.max(Math.sin(c.sze) > 0 || n === "zephyr" ? 0 : 6, (-F * .5 - c.x) / 2.6); for (const d of this.hajok) if (d !== c && !d.kint && d.z > -3) { const x = c.x - d.x; if (x > 0 && x < hat) k = Math.max(k, (hat - x) / 1.2); else if (x <= 0 && -x < el) k = Math.max(k, (el + x) / .9); } if (k < k0) { k0 = k; b = c; } } if (!b) return; f = this.fosz = { n, b, t: this.t, hat, el }; b.tartz = zc; }
    const b = f.b; if (b.man) return; if (Math.sin(b.sze) > 0 || n === "zephyr") b.nemfordul = true; else if (b.sz < b.szak.length - 1) { b.nemfordul = false; b.szak[b.sz].x1 = Math.min(b.szak[b.sz].x1, b.x + 4); }
  },
  elenged() { const f = this.fosz; if (f) { f.b.nemfordul = false; f.b.tartz = null; this.fosz = null; } },
  jelenet(n) { if (!JEL[n] || (JEL[n].cs2 && !this.cs2)) return null; const j = new JEL[n].oszt(this); j.nev = n; if (j.nemjo) return null; j.x = j.x || 0; j.t0 = this.t; this.jelenetek.push(j); return j; },
  /* próbapult: egy jelenet azonnali kérése */
  kerjen(n) { this.elenged(); this.jelenetek.filter((j) => JEL[j.nev].nagy || utkozik(this, n, j.nev)).forEach((j) => (j.megszakit ? j.megszakit() : j.vege())); this.varo = { n, t: this.t }; }
});
Verseny.prototype.jelnagy = function (w, h, nev) {   /* közeli kamera egy jelenethez */
  const j = this.jelenetek.find((q) => q.nev === nev) || (nev ? null : this.jelenetek[0]); if (!j) return null; const s = Math.min(w / 21, h / 17.5) * (JEL[j.nev].kozel || .8); return { S: s, alap: h * .2 + s * ((j.z || 0) * .1564 - (j.ky || 0)), teto: h * .5, x: j.x }; };
Object.defineProperty(Verseny.prototype, "jelenetlista", { get() { return Object.keys(JEL).filter((n) => !(JEL[n].szeles > this.fel)).map((n) => [n, JEL[n].cim, !!JEL[n].cs2]); } });
/* ---- a vízben lévő ember: tapos, evez a karjával; int: integet ---- */
function vizben(t, ph, yaw, o = {}) {
  const w = Math.sin(t * 2.1 + ph) * .05, a = Math.sin(t * 3.1 + ph), b = Math.cos(t * 3.1 + ph), i = Math.sin(t * 7.5 + ph); const P = { h: [0, -.43 + w + (o.y || 0), 0], yaw, dol: .10 + (o.dol || 0), hajl: .05, old: Math.sin(t * 1.3 + ph) * .06, lJ: { d1: [.35 + .3 * a, -1, .12], d2: [-.25 + .3 * a, -1, .08] }, lB: { d1: [.35 - .3 * a, -1, -.12], d2: [-.25 - .3 * a, -1, -.08] }, kJ: { d1: [.45 + .1 * b, -.42, .8], d2: [.75 - .25 * a, .12, .55] }, kB: { d1: [.45 - .1 * b, -.42, -.8], d2: [.75 + .25 * a, .12, -.55] }, fejP: .22, seb: 8, sebh: 8, nedves: 1 };
  if (o.int) { P.kJ = { d1: [.25, 1, .5], d2: [.1, 1, .25 + i * .5] }; P.fejP = .35; } if (o.int === 2) P.kB = { d1: [.25, 1, -.5], d2: [.1, 1, -.25 - i * .5] }; if (o.nez) P.nez = o.nez; return P;
}
/* kötélen függő ember: lazán lógó láb, kéz a hevedernél */
function fugges(yaw, hint, o = {}) { return { h: o.h || [0, -.95, 0], yaw, dol: -.12 + hint, hajl: .16, lJ: { d1: [.55, -1, .14], d2: [-.18, -1, .06], p: [1, .2, .1] }, lB: { d1: [.32, -1, -.12], d2: [-.30, -1, -.05], p: [1, .2, -.1] }, kJ: { c: [.16, -.02, .09], p: [-.2, -.7, .8] }, kB: { c: [.18, -.14, -.07], p: [-.2, -.7, -.8] }, fejP: -.25, seb: 7, sebh: 30, ...o }; }
/* ---- szóbuborék: a beszélő fölött, mindig olvasható méretben ---- */
const VS_BUB = GL_FEJ + `layout(location=0) in vec2 s; uniform vec4 uP; out vec2 u; void main() { u = s; gl_Position = vec4(mix(uP.xy, uP.zw, s), 0., 1.); }`, FS_BUB = GL_FEJ + `in vec2 u; uniform sampler2D uKep; uniform float uA; out vec4 o; void main() { o = texture(uKep, u) * uA; }`;
Verseny.prototype.buborek = function (sorok, x, y, z, a, o = {}) {   /* x, y, z: a beszélő szája; a: láthatóság 0..1 */
  if (a <= .01) return; const mo = this.mo; if (!mo.P.bub) mo.prog("bub", VS_BUB, FS_BUB); const T = this.bubk || (this.bubk = {}), k = sorok.join("|") + mo.h; let b = T[k]; const m = Math.max(10.5, Math.min(13.5, mo.h * .1)) * (mo.h < 70 ? .92 : 1);
  if (!b) { const n = 4, c = document.createElement("canvas"), g = c.getContext("2d"), f = `800 ${m * n}px Manrope, "Segoe UI", Arial, sans-serif`; g.font = f; const w = Math.max(...sorok.map((s) => g.measureText(s).width)) / n + m * 1.5, h = sorok.length * m * 1.22 + m * .85, ny = m * .62; c.width = Math.ceil((w + 4) * n); c.height = Math.ceil((h + ny + 4) * n); g.scale(n, n); g.translate(2, 2); g.beginPath(); g.roundRect(0, 0, w, h, m * .7); g.moveTo(w * .5 - m * .45, h - .5); g.lineTo(w * .5, h + ny); g.lineTo(w * .5 + m * .45, h - .5); g.closePath(); g.fillStyle = "rgba(255,255,255,.97)"; g.fill(); g.scale(1 / n, 1 / n); g.font = f; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = o.szin || "#0d2947"; sorok.forEach((s, i) => g.fillText(s, w * n / 2, (m * .5 + m * 1.22 * (i + .5)) * n)); b = T[k] = { t: mo.kepbol(c), w: w + 4, h: h + ny + 4 }; }
  mo.bubok = mo.bubok || []; mo.bubok.push([b, x, y, z, a]);
};
Motor.prototype._bub = function () { const B = this.bubok; if (!B || !B.length) return; const gl = this.gl, P = this.P.bub; gl.useProgram(P.p); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(P.u.uKep, 0); gl.bindVertexArray(this.negyzet.v); for (const [b, x, y, z, a] of B) { const [px, py] = this.yKep(x, y, z), q = .85 + .15 * a, w = b.w * q, h = b.h * q, x0 = clamp(px - w / 2, 3, this.w - w - 3), y0 = Math.max(1, Math.min(py + 3, this.h - h - 1)); gl.bindTexture(gl.TEXTURE_2D, b.t); gl.uniform4f(P.u.uP, x0 / this.w * 2 - 1, y0 / this.h * 2 - 1, (x0 + w) / this.w * 2 - 1, (y0 + h) / this.h * 2 - 1); gl.uniform1f(P.u.uA, a); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); };
