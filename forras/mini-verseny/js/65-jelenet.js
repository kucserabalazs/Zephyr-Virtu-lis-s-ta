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
Object.assign(Verseny.prototype, {
  szervez(dt) {
    this.veszelyek = []; if (this.varo && this.t > this.varo.t) { const j = this.jelenet(this.varo.n); if (j) { this.varo = null; this.kovJel = this.t + 40; } else this.varo.t = this.t + .5; } for (const j of this.jelenetek.slice()) { j.k += dt; j.lep(dt); } if (this.jelenetTiltva) return; if (this.kovJel == null) this.kovJel = this.t + this.v(16, 28); if (this.t < this.kovJel || this.jelenetek.length >= 2) return;
    const nagy = this.jelenetek.some((j) => JEL[j.nev].nagy), utobbi = this.utobbi || (this.utobbi = []); const L = Object.keys(JEL).filter((n) => { const q = JEL[n]; return q.suly && !(q.cs2 && !this.cs2) && !(q.nagy && nagy) && !utobbi.includes(n) && !this.jelenetek.some((j) => utkozik(this, n, j.nev)) && (!q.lehet || q.lehet(this)) && !(q.szeles > this.fel); });
    if (L.length) { let s = L.reduce((a, n) => a + JEL[n].suly, 0) * this.R(); const n = L.find((k) => (s -= JEL[k].suly) < 0) || L[0]; if (!this.jelenet(n)) { this.kovJel = this.t + 2.5; return; } } this.kovJel = this.t + this.v(26, 58) * (this.jelenetek.length > 1 ? 1.6 : 1);
  },
  jelenet(n) { if (!JEL[n] || (JEL[n].cs2 && !this.cs2)) return null; const j = new JEL[n].oszt(this); j.nev = n; if (j.nemjo) return null; j.x = j.x || 0; this.jelenetek.push(j); (this.utobbi || (this.utobbi = [])).unshift(n); this.utobbi.length = Math.min(this.utobbi.length, 5); return j; },
  /* próbapult: egy jelenet azonnali kérése */
  kerjen(n) { this.jelenetek.filter((j) => JEL[j.nev].nagy || utkozik(this, n, j.nev)).forEach((j) => (j.megszakit ? j.megszakit() : j.vege())); this.varo = { n, t: this.t }; this.kovJel = this.t + 60; }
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
