/* ================= MOTOR: rajzolási menetek (árnyék → tükörkép → fő kép) ================= */
class Csomag {   /* modellek.bin olvasása */
  constructor(buf) { const d = new DataView(buf); if (d.getUint32(0, true) !== 0x3130564d) throw new Error("modellek: hibás fájl"); const n = d.getUint32(4, true); this.fej = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))); this.buf = buf; this.o = 8 + n; }
  bajt(o, n) { return new Uint8Array(this.buf, this.o + o, n); }
}
class Motor {
  constructor(vaszon, o = {}) {
    const gl = this.gl = vaszon.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power", depth: true, stencil: false });
    if (!gl) throw new Error("nincs WebGL2");
    this.v = vaszon; this.P = {}; this.mesh = {}; this.tex = {}; this.telefon = !!o.telefon; this.k = new Float32Array(96); this.lista = []; this.huzalok = []; this.vasznak = []; this.eg = []; this.utan = [];
    this.ubo = gl.createBuffer(); gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo); gl.bufferData(gl.UNIFORM_BUFFER, this.k.byteLength, gl.DYNAMIC_DRAW); gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, this.ubo);
    this.egy = [1, 1, 1]; this.R0 = new Float32Array(160); for (let i = 0; i < 10; i++) this.R0.set(M4.egy(), i * 16);
    this.negyzet = this.vao([[new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), [[0, 2, gl.FLOAT, false, 8, 0]]]]);
    this.prog("test", VS_TEST, FS_TEST); this.prog("testM", VS_TEST.replace("#ifdef MELYSEG", "#if 1"), FS_MELY); this.prog("huzal", VS_HUZAL, FS_HUZAL); this.prog("vaszon", VS_VASZON, FS_VASZON); this.prog("vaszonM", VS_VASZON.replace("#ifdef MELYSEG", "#if 1"), FS_MELY); this.prog("viz", VS_VIZ, FS_VIZ); this.prog("matrica", VS_VASZON, FS_MATRICA); this.matricak = []; this.prog('korong', VS_KORONG, FS_KORONG); this.korongok = []; this.vA = new Float32Array(8 * 2 * 400); this.vN = 0; { const q = this.vao([[this.vA, [[0, 3, gl.FLOAT, false, 32, 0], [1, 4, gl.FLOAT, false, 32, 12], [2, 1, gl.FLOAT, false, 32, 28]], true]]); this.vV = q.v; this.vB = q.B[0]; } this.M0 = M4.egy();
    this.arnyW = this.telefon ? 2048 : 4096; this.arnyH = this.telefon ? 256 : 512; this.arny = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.arny); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, this.arnyW, this.arnyH);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    this.arnyF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.arnyF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.arny, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    this.tukT = gl.createTexture(); this.tukD = gl.createRenderbuffer(); this.tukF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.tex.hul = this.zajkep(); this.meret(o.w || 300, o.h || 130, o.dpr || 1);
  }
  prog(nev, vs, fs) {
    const gl = this.gl, mk = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(nev + ": " + gl.getShaderInfoLog(h)); return h; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(nev + ": " + gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); if (a) { const nm = a.name.replace("[0]", ""); u[nm] = gl.getUniformLocation(p, a.name); } }
    const bi = gl.getUniformBlockIndex(p, "Kozos"); if (bi !== gl.INVALID_INDEX) gl.uniformBlockBinding(p, bi, 0); gl.useProgram(p); if (u.uArny) gl.uniform1i(u.uArny, 7); return (this.P[nev] = { p, u });
  }
  vao(bufs, idx) { const gl = this.gl, v = gl.createVertexArray(); gl.bindVertexArray(v); const B = []; for (const [adat, at, dyn] of bufs) { const b = gl.createBuffer(); B.push(b); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, adat, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); for (const [loc, n, tip, nrm, st, of, egesz, oszt] of at) { gl.enableVertexAttribArray(loc); if (egesz) gl.vertexAttribIPointer(loc, n, tip, st, of); else gl.vertexAttribPointer(loc, n, tip, nrm, st, of); if (oszt) gl.vertexAttribDivisor(loc, oszt); } } if (idx) { const b = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW); } gl.bindVertexArray(null); return { v, B }; }
  modell(cs, nev) {
    const e = cs.fej[nev]; if (!e) throw new Error("nincs ilyen modell: " + nev); const gl = this.gl; const v = this.vao([[cs.bajt(e.vo, e.v * 16), [[0, 3, gl.SHORT, true, 16, 0], [1, 2, gl.UNSIGNED_BYTE, false, 16, 6, true], [2, 4, gl.BYTE, true, 16, 8], [3, 4, gl.UNSIGNED_BYTE, true, 16, 12]]]], cs.bajt(e.io, e.i * e.iw));
    const m = { vao: v.v, n: e.i, tip: e.iw === 2 ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, K: e.k, F: e.f, r: {}, p: e.p, nev }; e.r.forEach(([a, f], i) => { m.r[a] = { i, f }; }); if (e.l) { m.hv = this.vao([[cs.bajt(e.lo, e.l * 32), [[0, 3, gl.FLOAT, false, 32, 0], [1, 4, gl.FLOAT, false, 32, 12], [2, 1, gl.FLOAT, false, 32, 28]]]]).v; m.hn = e.l; } return (this.mesh[nev] = m);
  }
  kepbol(forras, o = {}) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !o.bmp); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !o.bmp); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, forras); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); const w = o.ism ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); const an = gl.getExtension("EXT_texture_filter_anisotropic"); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
  zajkep() {   /* ismétlődő hullámkép: r,g meredekség, b magasság, a hab-zaj */
    const N = 256, d = new Uint8Array(N * N * 4), gx = new Float32Array(N * N), gz = new Float32Array(N * N), hh = new Float32Array(N * N), R = vel(77), S = new Float32Array(N); for (let i = 0; i < N; i++) S[i] = Math.sin(i / N * TAU);
    for (let q = 0; q < 84; q++) { const k = 3 + Math.floor(Math.pow(R(), 1.35) * 27), an = (R() - .5) * 2.7, kx = Math.round(k * Math.cos(an)), kz = Math.round(k * Math.sin(an) * 1.15), kk = Math.hypot(kx, kz) || 1, am = .9 / Math.pow(kk, 1.08) * (kk < 5 ? .55 : 1), f = Math.floor(R() * N); for (let y = 0; y < N; y++) { let i = y * N; for (let x = 0; x < N; x++, i++) { const a = (kx * x + kz * y + f) & (N - 1), s = S[a], c = S[(a + 64) & 255], e = 1 + .6 * s; hh[i] += am * s * e; gx[i] += am * kx * c * (1 + 1.2 * s); gz[i] += am * kz * c * (1 + 1.2 * s); } } }
    /* hab: sejtes, buborékos zaj */
    const C = 90, px = [], py = []; for (let i = 0; i < C; i++) { px.push(R() * N); py.push(R() * N); }
    let mx = 0, mh = 0; for (let i = 0; i < N * N; i++) { mx += Math.abs(gx[i]) + Math.abs(gz[i]); mh += Math.abs(hh[i]); } mx = mx / (2 * N * N) * 4.2; mh = mh / (N * N) * 3.4;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; let a = 1e9, b = 1e9; for (let k = 0; k < C; k++) { let dx = Math.abs(px[k] - x), dy = Math.abs(py[k] - y); if (dx > 128) dx = N - dx; if (dy > 128) dy = N - dy; const q = dx * dx + dy * dy; if (q < a) { b = a; a = q; } else if (q < b) b = q; } const w = 1 - clamp((Math.sqrt(b) - Math.sqrt(a)) / 11), ho = clamp(.5 + hh[i] / mh * .5); d[i * 4] = clamp(.5 + gx[i] / mx * .5) * 255; d[i * 4 + 1] = clamp(.5 + gz[i] / mx * .5) * 255; d[i * 4 + 2] = ho * 255; d[i * 4 + 3] = clamp(w * .75 + ho * .4) * 255; }
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.generateMipmap(gl.TEXTURE_2D); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t;
  }
  meret(w, h, dpr) {   /* w, h: CSS-képpont */
    const gl = this.gl, W = Math.max(2, Math.round(w * dpr)), H = Math.max(2, Math.round(h * dpr)); if (this.W === W && this.H === H) return; this.W = W; this.H = H; this.w = w; this.h = h; this.dpr = dpr; this.v.width = W; this.v.height = H;
    const tw = this.tw = Math.max(2, W >> 1), th = this.th = Math.max(2, H >> 1); gl.bindTexture(gl.TEXTURE_2D, this.tukT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, tw, th, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    gl.bindRenderbuffer(gl.RENDERBUFFER, this.tukD); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, tw, th); gl.bindFramebuffer(gl.FRAMEBUFFER, this.tukF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tukT, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, this.tukD); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  kamera(S, dol, alap, cx = 0, o = {}) {   /* párhuzamos vetítés: S képpont/méter, dol: lefelé nézés szöge, alap: a z=0 sáv vízvonala a vászon aljától (CSS képpont) */
    const c = Math.cos(dol), s = Math.sin(dol), w = this.w, h = this.h, D = o.mely || 160; this.S = S; this.sinp = s; this.cosp = c; this.alap = alap; this.cx = cx; this.fel = w / 2 / S;
    /* képernyő: X = (x-cx)·S; Y = alap + S·(y·c − z·s); mélység = y·s + z·c */
    this.VP = new Float32Array([2 * S / w, 0, 0, 0, 0, 2 * S * c / h, -s / D, 0, 0, -2 * S * s / h, -c / D, 0, -2 * S * cx / w, 2 * alap / h - 1, 0, 1]); this.TVP = M4.szor(this.VP, M4.nagy(1, -1, 1)); this.V = [0, s, c];
  }
  yKep(x, y, z) { return [(x - this.cx) * this.S + this.w / 2, this.alap + this.S * (y * this.cosp - z * this.sinp)]; }
  arnyKamera(L, z0, z1, ymax) {
    const r = egys(kul([1, 0, 0], szor(L, L[0]))), u = kereszt(L, r), x0 = this.cx - this.fel - 8, x1 = this.cx + this.fel + 8; let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    for (const x of [x0, x1]) for (const y of [-.5, ymax]) for (const z of [z0, z1]) { const p = [x, y, z], q = [pontsz(p, r), pontsz(p, u), pontsz(p, L)]; for (let k = 0; k < 3; k++) { a[k] = Math.min(a[k], q[k]); b[k] = Math.max(b[k], q[k]); } }
    const sx = 2 / (b[0] - a[0]), sy = 2 / (b[1] - a[1]), sz = -2 / (b[2] - a[2] + 2); this.AVP = new Float32Array([r[0] * sx, u[0] * sy, L[0] * sz, 0, r[1] * sx, u[1] * sy, L[1] * sz, 0, r[2] * sx, u[2] * sy, L[2] * sz, 0, -(a[0] + b[0]) / 2 * sx, -(a[1] + b[1]) / 2 * sy, -(a[2] + b[2]) / 2 * sz, 1]);
  }
  kozos(f, tukor) { const k = this.k, gl = this.gl; k.set(this.VP, 0); k.set(this.TVP, 16); k.set(this.AVP, 32); const v = (i, a, w = 0) => { k[i] = a[0]; k[i + 1] = a[1]; k[i + 2] = a[2]; k[i + 3] = a.length > 3 ? a[3] : w; }; v(48, f.L); v(52, f.nap); v(56, f.fel); v(60, f.al); v(64, f.hor); v(68, f.zen); v(72, f.viz); v(76, this.V); v(80, [f.t, f.exp, f.szel || 0, f.arny == null ? 1 : f.arny]); v(84, [f.vx || 0, f.vi || 0, tukor ? 1 : 0, f.vihar || 0]); v(88, f.cs); v(92, f.borus || [0, 1, 0, 0]); gl.bindBuffer(gl.UNIFORM_BUFFER, this.ubo); gl.bufferSubData(gl.UNIFORM_BUFFER, 0, k); }
  /* rajzolandók gyűjtése */
  tiszta() { this.vN = 0; if (this.bubok) this.bubok.length = 0; this.korongok.length = this.matricak.length = this.lista.length = this.vasznak.length = this.eg.length = this.utan.length = 0; }
  test(m, M, o = {}) { this.lista.push({ m, M, R: o.R, T: o.T, haj: o.haj, ki: o.ki, a: o.a == null ? 1 : o.a, arny: o.arny !== false, tuk: o.tuk !== false, huz: o.huz == null ? 1 : o.huz }); }
  vaszon(g, M, o) { this.vasznak.push({ g, M, ...o }); }
  /* áttetsző fólia vagy kivágott szélű zászló: a víz után, átlátszósággal keverve rajzolódik */
  atlatszo(g, M, o) { this.utan.push((mo, tukor) => { const gl = mo.gl, l = mo.vasznak; mo.vasznak = [{ g, M, ...o, at: -(o.at == null ? .55 : o.at) - .001 }]; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); mo._vasznak(mo.P.vaszon); mo.vasznak = l; if (tukor) { gl.disable(gl.BLEND); gl.depthMask(true); } }); }
  _testek(P, mely, tukor) {
    const gl = this.gl, u = P.u; gl.useProgram(P.p);
    for (const q of this.lista) { if (mely ? !q.arny || q.a < 1 : tukor && !q.tuk) continue; gl.uniformMatrix4fv(u.uM, false, q.M); gl.uniform3fv(u.uK, q.m.K); gl.uniform3fv(u.uF, q.m.F); if (u.uR) gl.uniformMatrix4fv(u.uR, false, q.R || this.R0); if (u.uHaj) gl.uniform4fv(u.uHaj, q.haj || [0, 0, 0, 0]); if (!mely) { if (u.uT) gl.uniform3fv(u.uT, q.T || (this.T0 || (this.T0 = new Float32Array(18).fill(1)))); gl.uniform4f(u.uKi, ...(q.ki || this.egy), q.a); } gl.bindVertexArray(q.m.vao); gl.drawElements(gl.TRIANGLES, q.m.n, q.m.tip, 0); }
  }
  matrica(g, M, kep, mt) { this.matricak.push({ g, M, kep, mt: mt || [.22, 0, 1, 0] }); }
  /* kötél, drót két vagy több pont között (sRGB szín 0..1) */
  vonal(pts, c = [.9, .92, .95], a = .8) { const A = this.vA; for (let i = 0; i < pts.length - 1 && this.vN < 796; i++) for (const p of [pts[i], pts[i + 1]]) { const o = this.vN++ * 8; A[o] = p[0]; A[o + 1] = p[1]; A[o + 2] = p[2]; A[o + 3] = c[0]; A[o + 4] = c[1]; A[o + 5] = c[2]; A[o + 6] = a; A[o + 7] = 0; } }
  /* gyorsan forgó légcsavar: M a tengely (helyi y) iránya és helye, R sugár, n lapátszám */
  korong(M, R, n, fazis, a = 1, c = [.09, .10, .11], veg = [.9, .75, .1]) { this.korongok.push({ M, R, n, f: fazis, a, c, veg }); }
  _korongok() { if (!this.korongok.length) return; const gl = this.gl, P = this.P.korong, u = P.u; gl.useProgram(P.p); gl.bindVertexArray(this.negyzet.v); for (const q of this.korongok) { gl.uniformMatrix4fv(u.uM, false, q.M); gl.uniform4f(u.uP, q.R, q.n, q.f, q.a); gl.uniform3fv(u.uC, q.c); gl.uniform3fv(u.uV2, q.veg); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } }
  /* világban álló sík kép (felhő, eső, sugár, szivárvány) */
  lap(P, z, x0, y0, x1, y1, tolt) { const gl = this.gl, u = P.u; gl.useProgram(P.p); gl.uniform4f(u.uT, x0, y0, x1, y1); gl.uniform1f(u.uZ, z); tolt(u); gl.bindVertexArray(this.negyzet.v); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  _matricak() { if (!this.matricak.length) return; const gl = this.gl, P = this.P.matrica, u = P.u; gl.useProgram(P.p); gl.uniform1i(u.uKep, 0); gl.activeTexture(gl.TEXTURE0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -2); for (const q of this.matricak) { gl.uniformMatrix4fv(u.uM, false, q.M); gl.uniform4fv(u.uMt, q.mt); gl.bindTexture(gl.TEXTURE_2D, q.kep); gl.bindVertexArray(q.g.v); gl.drawArrays(gl.TRIANGLES, 0, q.g.n); } gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true); gl.disable(gl.BLEND); }
  _vasznak(P, mely) { const gl = this.gl, u = P.u; if (!this.vasznak.length) return; gl.useProgram(P.p); if (!mely) { gl.uniform1i(u.uKep, 0); gl.uniform1i(u.uJel, 1); } for (const q of this.vasznak) { gl.uniformMatrix4fv(u.uM, false, q.M); if (!mely) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, q.kep); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, q.jel || q.kep); gl.uniform4fv(u.uJk, q.jk || [0, 0, 0, 0]); gl.uniform2f(u.uAt, q.at == null ? .55 : q.at, q.a == null ? 1 : q.a); gl.uniform4fv(u.uBelso, q.belso || [0, 0, 0, 0]); } gl.bindVertexArray(q.g.vao); gl.drawElements(gl.TRIANGLES, q.g.n, gl.UNSIGNED_SHORT, 0); } }
  _huzalok(P) { const gl = this.gl, u = P.u; gl.useProgram(P.p); for (const q of this.lista) if (q.m.hv && q.huz > 0) { gl.uniformMatrix4fv(u.uM, false, q.M); gl.uniformMatrix4fv(u.uR, false, q.R || this.R0); gl.uniform1f(u.uA, q.huz * q.a); gl.bindVertexArray(q.m.hv); gl.drawArrays(gl.LINES, 0, q.m.hn); } if (this.vN) { gl.bindBuffer(gl.ARRAY_BUFFER, this.vB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.vA, 0, this.vN * 8); gl.uniformMatrix4fv(u.uM, false, this.M0); gl.uniformMatrix4fv(u.uR, false, this.R0); gl.uniform1f(u.uA, 1.35); gl.bindVertexArray(this.vV); gl.drawArrays(gl.LINES, 0, this.vN); } }
  kepkocka(f) {
    this.vt = f.vizTeto; const gl = this.gl; this.arnyKamera(f.L, -18, 13, 17);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.depthMask(true); this.kozos(f, false);
    /* 1. árnyék */
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, this.arnyF); gl.viewport(0, 0, this.arnyW, this.arnyH); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.6, 2); this._testek(this.P.testM, true); this._vasznak(this.P.vaszonM, true); if (this.emberek) this.emberek.rajz(this, "arny"); if (this.polip) this.polip.rajz(this, "arny"); gl.disable(gl.POLYGON_OFFSET_FILL);
    gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, this.arny);
    /* 2. tükörkép a vízhez */
    this.kozos(f, true); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, this.tukF); gl.viewport(0, 0, this.tw, this.th); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.frontFace(gl.CW); this._reteg(this.eg, true); this._testek(this.P.test, false, true); this._vasznak(this.P.vaszon); this._matricak(); if (this.emberek) this.emberek.rajz(this, "tukor"); if (this.polip) this.polip.rajz(this, "tukor"); this._reteg(this.utan, true); gl.frontFace(gl.CCW);
    /* 3. fő kép */
    this.kozos(f, false); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.W, this.H); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); this._reteg(this.eg, false);
    this._testek(this.P.test); this._vasznak(this.P.vaszon); this._matricak(); if (this.emberek) this.emberek.rajz(this, "kep"); if (this.polip) this.polip.rajz(this, "kep");
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); this._huzalok(this.P.huzal); gl.depthMask(true);
    { const P = this.P.viz, u = P.u; gl.useProgram(P.p); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex.hul); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, this.tukT); gl.uniform1i(u.uHul, 0); gl.uniform1i(u.uTuk, 6); const zk = this.alap / (this.S * this.sinp) + .5, zt = -(f.vizTeto - this.alap) / (this.S * this.sinp); gl.uniform4f(u.uTer, this.cx - this.fel - 1, this.cx + this.fel + 1, zk, zt); gl.uniform4f(u.uP, f.hullam, f.csx, f.csw, f.halv); gl.uniform4fv(u.uSz, f.lokes || [0, 0, 1, 0]); gl.bindVertexArray(this.negyzet.v); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.depthMask(false); this._korongok(); this._reteg(this.utan, false); gl.depthMask(true); gl.disable(gl.BLEND); if (this._bub) this._bub();
  }
  _reteg(l, tukor) { for (const f of l) f(this, tukor); }
}
