/* ============================================================================================================
   ZEPHYR TÉRJÁRÓ – valódi térbeli átsétálás a 360°-os képek között (2026-12-23)

   Mit csinál: minden 360°-os képhez tartozik egy mélységtérkép (melyik képpont milyen messze van). Ebből a kép
   nem lapos gömb, hanem valódi térbeli felület: a szoba falai, bútorai a helyükön állnak. Helyszínváltáskor a
   kamera ténylegesen végigmegy a térben az egyik fotóhelytől a másikig, közben a két kép egymásba úszik.
   Nyugalomban a megszokott, teljes felbontású gömbkép látszik – a térbeli felület csak séta közben rajzolódik.

   Adatok: ter/ter.json (helyek, irányok, távolságok) és ter/<csoport>.webp (mélységtérképek).
   Készítésük: forras/terjaro/ (OLVASS-EL.md). Ha az adatok nem töltődnek be, a bejárás a régi áttűnéssel működik.

   A fő programmal (index.html) az indit(K) kapcsolaton át beszél; VR-ben nem fut.
   ============================================================================================================ */
(function () {
  "use strict";
  const PI2 = Math.PI * 2;
  let W = 1024, H = 512, GW = 1024, GH = 512;      /* a mélységtérkép és a térbeli rács felbontása */
  let K = null, T = null, AD = null;
  const wrap = (a) => { a = (a + Math.PI) % PI2; return (a < 0 ? a + PI2 : a) - Math.PI; };
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const smooth = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const ss = (a, b, x) => smooth((x - a) / (b - a));

  /* ---------- Adatok: helyek, élek, mélységtérképek ---------- */
  const szomszed = new Map();              /* hely → [{to, q, t, len, ok}] – q, t: a szomszéd tájolása és helye a hely saját terében */
  const csomagok = new Map(), melyek = new Map();
  function adatok(j) {
    AD = j; szomszed.clear(); W = j.W; H = j.H; const f = K.telefon() ? 2 : 1; GW = W / f; GH = H / f;   /* telefonon, táblagépen fele olyan sűrű rács */
    j.e.forEach(([a, b, tx, ty, tz, qx, qy, qz, qw, ok]) => {
      const q = new T.Quaternion(qx, qy, qz, qw).normalize(), t = new T.Vector3(tx, ty, tz), len = t.length();
      const qi = q.clone().invert(), ti = t.clone().negate().applyQuaternion(qi);
      (szomszed.get(a) || szomszed.set(a, []).get(a)).push({ to: b, q, t, len, ok: !!ok });
      (szomszed.get(b) || szomszed.set(b, []).get(b)).push({ to: a, q: qi, t: ti, len, ok: !!ok });
    });
  }
  function csomag(cs) {
    if (csomagok.has(cs)) return csomagok.get(cs);
    const p = (async () => {
      const r = await fetch(K.alap + AD.cs[cs].f); if (!r.ok) throw new Error("mélység " + r.status);
      const bmp = await createImageBitmap(await r.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
      const c = document.createElement("canvas"); c.width = bmp.width; c.height = bmp.height;
      const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(bmp, 0, 0); if (bmp.close) bmp.close();
      return g;
    })();
    p.catch(() => csomagok.delete(cs));
    csomagok.set(cs, p); return p;
  }
  /* egy hely mélységtérképe méterben (W × H, az első és az utolsó sor a két pólus) */
  async function melyseg(id) {
    const kulcs = K.kep(id); if (melyek.has(kulcs)) return melyek.get(kulcs);
    const h = AD && AD.h[kulcs]; if (!h) return null;
    const g = await csomag(h.cs), px = g.getImageData(0, h.i * H, W, H).data, n = W * H, q = new Uint8Array(n), s = new Float32Array(n), d = new Float32Array(n), L = Math.log(h.hi / h.lo) / 255;
    for (let k = 0; k < n; k++) q[k] = px[k * 4];
    /* a 256 fokozat lépcsőinek elsimítása: csak azonos felületen belül átlagolunk (szomszédos fokozatok), az élek élesek maradnak */
    for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k++) { const c = q[k], r = j * W; let a = c, m = 1; for (let e = 1; e < 4; e++) { const l = q[r + ((i - e + W) % W)], u = q[r + ((i + e) % W)]; if (Math.abs(l - c) < 3) { a += l; m++; } if (Math.abs(u - c) < 3) { a += u; m++; } } s[k] = a / m; }
    for (let j = 0, k = 0; j < H; j++) for (let i = 0; i < W; i++, k++) { const c = s[k]; let a = c, m = 1; for (let e = 1; e < 4; e++) { if (j >= e) { const u = s[k - e * W]; if (Math.abs(u - c) < 3) { a += u; m++; } } if (j + e < H) { const l = s[k + e * W]; if (Math.abs(l - c) < 3) { a += l; m++; } } } d[k] = h.lo * Math.exp(a / m * L); }
    if (melyek.size > 24) melyek.delete(melyek.keys().next().value);
    melyek.set(kulcs, d); return d;
  }

  /* ---------- Térbeli felület: gömbrács, a pontjai a mélységtérkép szerinti távolságban ---------- */
  let IRANY = null, UV = null, IDX = null;
  function kozosRacs() {
    if (IRANY) return;
    const n = (GW + 1) * GH, dir = new Float32Array(n * 3), uv = new Float32Array(n * 2), ix = new Uint32Array(GW * (GH - 1) * 6);
    for (let j = 0, k = 0; j < GH; j++) { const v = j / (GH - 1), th = Math.PI * v, s = Math.sin(th), c = Math.cos(th);
      for (let i = 0; i <= GW; i++, k++) { const f = PI2 * i / GW; dir[k * 3] = Math.cos(f) * s; dir[k * 3 + 1] = c; dir[k * 3 + 2] = Math.sin(f) * s; uv[k * 2] = i / GW; uv[k * 2 + 1] = 1 - v; } }
    for (let j = 0, q = 0; j < GH - 1; j++) for (let i = 0; i < GW; i++) { const a = j * (GW + 1) + i, b = a + 1, c = a + GW + 1, d = c + 1; ix[q++] = a; ix[q++] = c; ix[q++] = b; ix[q++] = b; ix[q++] = c; ix[q++] = d; }
    IRANY = dir; UV = new T.BufferAttribute(uv, 2); IDX = new T.BufferAttribute(ix, 1);
  }
  const TER_V = "varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }";
  /* az átlátszóság-csatorna itt a megbízhatóság: ahol a felület két különböző távolságú dolog között „kifeszül”
     (pl. ajtófélfa és a mögötte lévő szoba közt), ott a másik hely képe veszi át a szerepet */
  const TER_F = `precision highp float; uniform sampler2D map; varying vec2 vUv; varying vec3 vP;
    vec3 sr(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(vec3(.0031308), c)); }
    void main(){
      vec3 px = dFdx(vP), py = dFdy(vP), n = cross(px, py); float l = length(n), c = l > 0. ? abs(dot(n / l, normalize(vP))) : 0., j = smoothstep(.05, .15, c);
      vec2 u = vUv; float mip = 0.;
      if (j < .999) {   /* itt a felület egy közeli tárgy széle és a háttér közt feszül: a háttér színét visszük tovább, elmosva */
        vec2 ux = dFdx(vUv), uy = dFdy(vUv); float d = length(vP), gx = dot(px, vP) / d, gy = dot(py, vP) / d; vec2 ir = ux * gx + uy * gy;
        float h = length(ir * vec2(2., 1.)); if (h > 0.) u += ir / h * .006 * (1. - j); mip = 4.5 * (1. - j);
      }
      gl_FragColor = vec4(sr(texture2D(map, u, mip).rgb), max(j, .012)); }`;
  const keszlet = [];
  function felulet() {
    let m = keszlet.pop(); if (m) return m;
    kozosRacs();
    const g = new T.BufferGeometry(), pos = new T.BufferAttribute(new Float32Array((GW + 1) * GH * 3), 3);
    pos.setUsage(T.DynamicDrawUsage); g.setAttribute("position", pos); g.setAttribute("uv", UV); g.setIndex(IDX);
    m = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { map: { value: null } }, vertexShader: TER_V, fragmentShader: TER_F, side: T.DoubleSide, blending: T.NoBlending }));
    m.frustumCulled = false; m.matrixAutoUpdate = false; m.visible = false; belso.add(m); return m;
  }
  function feszit(m, d) {
    const a = m.geometry.attributes.position, p = a.array;
    const f = W / GW;
    for (let j = 0, k = 0; j < GH; j++) { const sor = Math.round(j / (GH - 1) * (H - 1)) * W; for (let i = 0; i <= GW; i++, k += 3) { const r = d[sor + (i === GW ? 0 : i * f)]; p[k] = IRANY[k] * r; p[k + 1] = IRANY[k + 1] * r; p[k + 2] = IRANY[k + 2] * r; } }
    a.needsUpdate = true;
  }
  function vissza(m) { m.visible = false; m.material.uniforms.map.value = null; keszlet.push(m); }

  /* ---------- A két hely képének összeúsztatása (külön-külön kirajzolva, képpontonként keverve) ---------- */
  let belso = null, vaszon = null; const RT = [null, null]; let parA = null, parB = null;
  const KEV_F = `precision highp float; uniform sampler2D a, b; uniform float m; varying vec2 vUv;
    void main(){ vec4 A = texture2D(a, vUv), B = texture2D(b, vUv);
      /* ahol a két kép eltér (pici illesztési hiba), ott gyorsabb a váltás, hogy ne látszódjon kettős kép */
      float e = clamp(length(A.rgb - B.rgb) * 2.6, 0., 1.), k = mix(m, smoothstep(.36, .64, m), e);
      float wa = A.a * (1. - k), wb = B.a * k; gl_FragColor = vec4((A.rgb * wa + B.rgb * wb) / max(wa + wb, 1e-5), 1.); }`;
  function epit() {
    belso = new T.Scene(); belso.matrixWorldAutoUpdate = true;
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); g.setAttribute("uv", new T.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2));
    vaszon = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { a: { value: null }, b: { value: null }, m: { value: 0 } }, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }", fragmentShader: KEV_F, depthTest: false, depthWrite: false }));
    vaszon.frustumCulled = false; vaszon.renderOrder = -1000; vaszon.visible = false;
    const meret = new T.Vector2(), szin = new T.Color();
    vaszon.onBeforeRender = (r, jelenet, kam) => {
      r.getDrawingBufferSize(meret); const w = Math.max(2, meret.x | 0), h = Math.max(2, meret.y | 0);
      for (let k = 0; k < 2; k++) { if (!RT[k]) RT[k] = new T.WebGLRenderTarget(w, h, { samples: K.telefon() ? 2 : 4, generateMipmaps: false }); else if (RT[k].width !== w || RT[k].height !== h) RT[k].setSize(w, h); }
      const cel = r.getRenderTarget(), xr = r.xr.enabled, ac = r.autoClear, al = r.getClearAlpha(); r.getClearColor(szin); r.xr.enabled = false; r.autoClear = true; r.setClearColor(0, 0);
      [parA, parB].forEach((m, k) => { [parA, parB].forEach((q) => { if (q) q.visible = false; }); if (m) m.visible = true; r.setRenderTarget(RT[k]); r.render(belso, kam); if (m) m.visible = false; });
      r.setRenderTarget(cel); r.xr.enabled = xr; r.autoClear = ac; r.setClearColor(szin, al);
      const u = vaszon.material.uniforms; u.a.value = RT[0].texture; u.b.value = RT[1].texture;
    };
    K.jelenet().add(vaszon);
  }

  /* ---------- Útvonalkeresés a fotóhelyek között ---------- */
  function utvonal(a, b, maxHossz) {
    if (!AD || a === b) return null;
    const kesz = new Map([[a, 0]]), hon = new Map(), sor = [[0, a]];
    while (sor.length) {
      sor.sort((x, y) => x[0] - y[0]); const [c, u] = sor.shift(); if (c > kesz.get(u)) continue; if (u === b) break;
      (szomszed.get(u) || []).forEach((e) => { if (!e.ok || !K.lathato(e.to)) return; const n = c + e.len + .7; if (n < (kesz.has(e.to) ? kesz.get(e.to) : Infinity) && n < (maxHossz || 60)) { kesz.set(e.to, n); hon.set(e.to, u); sor.push([n, e.to]); } });
    }
    if (!kesz.has(b)) return null;
    const ut = [b]; while (ut[0] !== a) ut.unshift(hon.get(ut[0])); return ut;
  }
  const el = (a, b) => (szomszed.get(a) || []).find((e) => e.to === b) || null;
  function hossz(ut) { let s = 0; for (let k = 1; k < ut.length; k++) s += el(ut[k - 1], ut[k]).len; return s; }

  /* ---------- A séta ---------- */
  let S = null;                                   /* a folyamatban lévő séta állapota */
  const _v = () => new T.Vector3(), FEL = () => new T.Vector3(0, 1, 0);
  function csomo(id, q, p) { return { id, q, p, m: null, tex: null, kesz: false, hiba: false, dol: new T.Quaternion().setFromUnitVectors(FEL(), FEL().applyQuaternion(q)) }; }
  function csomoTolt(c, tex) {
    c.igeret = (async () => {
      try {
        const [d, t] = await Promise.all([melyseg(c.id), tex || K.kepTolt(c.id)]);
        if (!d || !t) throw new Error("nincs adat");
        if (!S || S.vege) { if (!tex) t.dispose(); return; }
        c.tex = t; c.m = felulet(); feszit(c.m, d); c.m.material.uniforms.map.value = t;
        c.m.matrix.compose(c.p, c.q, new T.Vector3(1, 1, 1)); c.m.matrixWorldNeedsUpdate = true;
        if (!tex) K.elore(t);                     /* a kép feltöltése a videokártyára még a séta előtt – így nem akad meg közben */
        c.kesz = true;
      } catch (e) { c.hiba = true; }
    })();
    return c.igeret;
  }
  /* tovább: a következő csomópont hozzáfűzése (nyomva tartott „előre” gombnál menet közben is) */
  function hozzafuz(id) {
    const u = S.cs[S.cs.length - 1], e = el(u.id, id); if (!e) return false;
    const c = csomo(id, u.q.clone().multiply(e.q), e.t.clone().applyQuaternion(u.q).add(u.p));
    S.cs.push(c); S.h.push(S.h[S.h.length - 1] + Math.max(.05, c.p.distanceTo(u.p))); csomoTolt(c); return true;
  }
  /* ut: [mostani hely, …, cél]; o: { veg: a végső nézési irány (panoráma x) vagy null = ahogy haladunk, tart: () => még nyomják-e az előre gombot,
     kovetkezo: (hely, irány) => a folytatás helye nyomva tartáskor, sebesseg } */
  async function setal(ut, o) {
    o = o || {};
    if (S || !AD || ut.length < 2) return false;
    if (!belso) epit();
    const rig = K.rig(), csk = K.csokkentett();
    S = { cs: [csomo(ut[0], new T.Quaternion(), _v())], h: [0], s: 0, v: 0, om: 0, vege: false, o };
    const st = S;
    csomoTolt(S.cs[0], K.egTex()); for (let k = 1; k < ut.length; k++) hozzafuz(ut[k]);
    /* induláshoz a mostani hely felülete és a következő hely képe kell; addig a cél felé fordulunk */
    let th = K.irany(), fej = K.fej(), dol = K.doles(); const fov0 = K.fov(), poz = _v(), cel = _v(), elore = _v();
    K.kezd();
    let ut1 = performance.now(), varas = 0, lepes = 0, regiLab = 0, fazis = "fordul";
    const iranyFele = (p) => Math.atan2(-(p.x - poz.x), -(p.z - poz.z));
    const vegIr = () => { const c = st.cs[st.cs.length - 1]; if (o.veg == null) return null; const f = PI2 * o.veg, d = new T.Vector3(Math.cos(f), 0, Math.sin(f)).applyQuaternion(c.q); return Math.atan2(-d.x, -d.z); };
    const sikerult = await new Promise((kesz) => {
      const kepkocka = () => {
        if (st.vege) return kesz(false);
        const most = performance.now(), dt = Math.min(.05, (most - ut1) / 1000); ut1 = most; varas += dt;
        const cs = st.cs, h = st.h, n = cs.length - 1, L = h[n];
        if (cs.some((c, k) => c.hiba && k <= 1)) return kesz(false);
        /* meddig mehetünk: amíg a következő kép nincs kész, a szakasz elejénél megállunk */
        let hatar = 0; for (let k = 1; k <= n; k++) { if (cs[k].kesz && cs[k - 1].kesz) hatar = h[k]; else break; }
        if (hatar === 0 && varas > 6) return kesz(false);
        if (fazis === "fordul" && hatar > 0) { fazis = "megy"; vaszon.visible = true; K.eg(false); }
        const r = Math.max(0, hatar - st.s), vmax = o.sebesseg || (L > 14 ? 5.5 : L > 7 ? 3.4 : L > 3.2 ? 2.3 : 1.75), a = L > 7 ? 5 : 3.2;
        const vc = Math.min(vmax, Math.sqrt(2 * a * r), r * 4.2 + .02); st.v += clamp(vc - st.v, -a * 2.2 * dt, a * dt); st.v = Math.max(0, st.v);
        st.s = Math.min(hatar, st.s + st.v * dt);
        let i = 0; while (i < n - 1 && st.s > h[i + 1]) i++;
        const f = clamp((st.s - h[i]) / (h[i + 1] - h[i]), 0, 1), A = cs[i], B = cs[i + 1];
        cel.lerpVectors(A.p, B.p, f); poz.lerp(cel, 1 - Math.exp(-dt * 11));
        /* nézési irány: előbb az út felé, a végén a cél beállított nézete felé */
        let kiv = null; const vi = vegIr(), marad = L - st.s, utolso = h[n] - h[n - 1];
        if (!K.huz()) {
          if (vi != null && (marad < Math.max(.35, Math.min(1.1, utolso * .5)) || L < .25)) kiv = vi;
          else if (!o.szabad && marad > .3) { let e = Math.min(L, st.s + .7), k = 0; while (k < n - 1 && e > h[k + 1]) k++; elore.lerpVectors(cs[k].p, cs[k + 1].p, clamp((e - h[k]) / (h[k + 1] - h[k]), 0, 1)); if (Math.hypot(elore.x - poz.x, elore.z - poz.z) > .15) kiv = iranyFele(elore); else kiv = th; }
        }
        { const q = K.fej(); th += wrap(q - fej); fej = q; }   /* a látogató közben is szabadon körbenézhet */
        if (kiv != null) { const e = wrap(kiv - th), w0 = o.lassu ? 2.6 : 4.6; st.om += (e * w0 * w0 - st.om * 2 * w0) * dt; st.om = clamp(st.om, -2.7, 2.7); th += st.om * dt; } else st.om *= Math.exp(-dt * 6);
        if (!K.huz()) dol += (0 - dol) * (1 - Math.exp(-dt * 3));
        /* lépésritmus: alig észrevehető fel-le mozgás, a talpak hangjával */
        let bic = 0; if (!csk && st.v > .3 && L < 14) { lepes += dt * (1.15 + st.v * .42); bic = -Math.abs(Math.sin(lepes * Math.PI)) * .011 * Math.min(1, st.v / 1.2); if (Math.floor(lepes) !== regiLab) { regiLab = Math.floor(lepes); K.lab(); } }
        const D = new T.Quaternion().slerpQuaternions(A.dol, B.dol, smooth(f));
        rig.position.set(poz.x, poz.y + bic, poz.z); rig.quaternion.copy(D).multiply(new T.Quaternion().setFromAxisAngle(FEL(), th - fej)); if (!K.huz()) K.doles(dol); else dol = K.doles();
        if (fazis === "megy") {
          parA = A.m; parB = B.kesz ? B.m : null;
          vaszon.material.uniforms.m.value = parB ? Math.max(.015, Math.min(.985, ss(.2, .8, f))) : 0;
          if (f >= 1 && i === n - 1) vaszon.material.uniforms.m.value = 1;
          K.fovBe(fov0 + (K.fovCel(cs[n].id) - fov0) * smooth(st.s / L));
          K.halad(A.id, B.id, f, th, A, B);
        }
        /* nyomva tartott „előre”: menet közben fűzzük hozzá a következő helyet, így nincs megállás */
        if (o.kovetkezo && marad < 1.4 && f > .3 && o.tart && o.tart()) { const u = cs[n], d = new T.Vector3(-Math.sin(th), 0, -Math.cos(th)).applyQuaternion(u.q.clone().invert()); const kv = o.kovetkezo(u.id, d, cs[n - 1].id); if (kv) hozzafuz(kv); }
        const all = marad < .004 && poz.distanceTo(cs[n].p) < .004, ir = kiv == null || (vi != null ? Math.abs(wrap(vi - th)) < .0035 && Math.abs(st.om) < .02 : marad < .004);
        if (all && ir) return kesz(true);
        K.kepkocka(kepkocka);
      };
      kepkocka();
    });
    const c = st.cs[st.cs.length - 1]; st.vege = true;
    if (sikerult) {
      /* megérkezés: a cél saját terébe számoljuk át az irányt, és a teljes felbontású gömbkép veszi át a helyét */
      const d = new T.Vector3(-Math.sin(th), 0, -Math.cos(th)).applyQuaternion(c.dol).applyQuaternion(c.q.clone().invert());
      K.megjott(c.id, c.tex, Math.atan2(-d.x, -d.z), dol); c.tex = null;
    } else { K.megszakadt(th); }
    vaszon.visible = false; parA = parB = null; K.eg(true);
    st.cs.forEach((q, k) => { const t = q.tex; if (q.m) vissza(q.m); q.m = null; q.tex = null; if (t && k > 0) t.dispose(); });
    S = null; return sikerult;
  }

  /* ---------- A felület egy pontja a mostani helyről nézve (kurzor, kattintás, takarás) ---------- */
  function tavolsag(d, x, y, z) {
    const u = ((Math.atan2(z, x) / PI2) % 1 + 1) % 1 * W, v = Math.acos(clamp(y, -1, 1)) / Math.PI * (H - 1), i = Math.floor(u), j = Math.min(H - 2, Math.floor(v)), fu = u - i, fv = v - j, i0 = i % W, i1 = (i + 1) % W;
    return (d[j * W + i0] * (1 - fu) + d[j * W + i1] * fu) * (1 - fv) + (d[(j + 1) * W + i0] * (1 - fu) + d[(j + 1) * W + i1] * fu) * fv;
  }
  let itt = null, ittId = null;                    /* a mostani hely mélységtérképe */
  async function erkezes(id) {
    ittId = id; itt = null; if (!AD || !AD.h[K.kep(id)]) return;
    try { const d = await melyseg(id); if (ittId === id) itt = d; } catch (e) {}
    /* a szomszédos helyek mélységcsomagja előre */
    const cs = new Set((szomszed.get(id) || []).filter((e) => e.ok).map((e) => (AD.h[K.kep(e.to)] || {}).cs).filter(Boolean)); cs.forEach((c) => csomag(c).catch(() => {}));
  }
  function pont(dir) {
    if (!itt) return null; const r = tavolsag(itt, dir.x, dir.y, dir.z), p = dir.clone().multiplyScalar(r);
    /* felületi irány: kicsit távolabbi szomszédos pontokból (a zaj így nem billegteti) */
    const f = Math.atan2(dir.z, dir.x), t = Math.acos(clamp(dir.y, -1, 1)), e = .035, P = (a, b) => { const s = Math.sin(b), d = new T.Vector3(Math.cos(a) * s, Math.cos(b), Math.sin(a) * s); return d.multiplyScalar(tavolsag(itt, d.x, d.y, d.z)); };
    const n = P(f + e, t).sub(P(f - e, t)).cross(P(f, t + e).sub(P(f, t - e))); if (n.dot(dir) > 0) n.negate(); n.normalize();
    const mag = AD.h[K.kep(ittId)].m; let fajta = "fal";
    if (n.y > .72 && p.y < -mag * .8) { fajta = "padlo"; n.set(0, 1, 0); } else if (n.y > .72) fajta = "butor"; else if (n.y < -.72) fajta = "mennyezet"; else { n.y = 0; n.normalize(); }
    return { p, n, r, fajta };
  }
  /* melyik fotóhelyre visz, ha a látogató ide kattint: a ponthoz legközelebbi elérhető hely, ha az érdemben közelebb van, mint a mostani */
  function celpont(P) {
    if (!AD || !ittId || !P) return null; const lista = kornyek(ittId, 9), tav = Math.hypot(P.p.x, P.p.z); let jo = null, jt = Infinity;
    lista.forEach((c) => { const d = Math.hypot(P.p.x - c.p.x, P.p.z - c.p.z) + (c.lat ? 0 : .5); if (d < jt) { jt = d; jo = c; } });
    if (!jo || jt > Math.max(.9, tav * .72)) {
      /* nincs hely a pont közelében: a kattintás irányába eső szomszéd */
      let bi = null, bs = .62; lista.forEach((c) => { if (!c.lat) return; const l = Math.hypot(c.p.x, c.p.z) || 1, k = (P.p.x * c.p.x + P.p.z * c.p.z) / (tav || 1) / l; const sz = Math.acos(clamp(k, -1, 1)); if (sz < bs && l < tav * 1.5 + .4) { bs = sz; bi = c; } });
      return bi;
    }
    return jo;
  }
  /* a környező elérhető fotóhelyek a mostani hely terében (több ajtón át is) */
  const kornyekTar = new Map();
  function kornyek(id, max) {
    const kul = id + "|" + max; if (kornyekTar.has(kul)) return kornyekTar.get(kul);
    const ki = [], latott = new Map([[id, 0]]), sor = [{ id, q: new T.Quaternion(), p: new T.Vector3(), l: 0, ut: [id] }];
    while (sor.length) { sor.sort((a, b) => a.l - b.l); const u = sor.shift(); if (u.l > latott.get(u.id)) continue; if (u.id !== id) ki.push(u);
      (szomszed.get(u.id) || []).forEach((e) => { if (!e.ok || !K.lathato(e.to)) return; const l = u.l + e.len; if (l > max || l >= (latott.has(e.to) ? latott.get(e.to) : Infinity)) return; latott.set(e.to, l); sor.push({ id: e.to, q: u.q.clone().multiply(e.q), p: e.t.clone().applyQuaternion(u.q).add(u.p), l, ut: u.ut.concat(e.to), lat: u.id === id }); }); }
    const legjobb = new Map(); ki.forEach((c) => { const r = legjobb.get(c.id); if (!r || c.l < r.l) legjobb.set(c.id, c); });
    const v = [...legjobb.values()]; kornyekTar.set(kul, v); return v;
  }
  /* takarásban van-e a pont a mostani helyről nézve */
  function takart(p, tures) { if (!itt) return false; const r = p.length(); return r > .05 && tavolsag(itt, p.x / r, p.y / r, p.z / r) < r * (1 - (tures || .07)) - .05; }

  /* ---------- Mutató a padlón és a falakon, arany lépésnyomok a cél felé ----------
     Az egér alatt a szoba valódi felületére simuló gyűrű jár. Ahonnan tovább lehet lépni, ott aranyra vált, és a padlón
     kirajzolódik az út. Kattintásra (telefonon koppintásra) odasétálunk. */
  let MU = null;
  const ARANY = 0xE4BB63, FEHER = 0xffffff, NYOM = 26;
  function rajz(m, f) { const c = document.createElement("canvas"); c.width = c.height = m; f(c.getContext("2d"), m); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 8; return x; }
  function mutatoEpit() {
    const gy = rajz(256, (g, m) => { const k = m / 2; g.strokeStyle = "rgba(5,20,38,.55)"; g.lineWidth = 22; g.beginPath(); g.arc(k, k, 98, 0, PI2); g.stroke();
      const f = g.createRadialGradient(k, k, 10, k, k, 98); f.addColorStop(0, "rgba(255,255,255,.05)"); f.addColorStop(1, "rgba(255,255,255,.26)"); g.fillStyle = f; g.beginPath(); g.arc(k, k, 98, 0, PI2); g.fill();
      g.strokeStyle = "#fff"; g.lineWidth = 11; g.beginPath(); g.arc(k, k, 98, 0, PI2); g.stroke(); });
    const nyil = rajz(256, (g, m) => { const k = m / 2; g.lineCap = g.lineJoin = "round"; [[20, "rgba(5,20,38,.55)"], [13, "#fff"]].forEach(([w, s]) => { g.strokeStyle = s; g.lineWidth = w; [-6, 32].forEach((y) => { g.beginPath(); g.moveTo(k - 34, k + y + 17); g.lineTo(k, k + y - 17); g.lineTo(k + 34, k + y + 17); g.stroke(); }); }); });
    const pont = rajz(64, (g, m) => { const k = m / 2, f = g.createRadialGradient(k, k, 0, k, k, k); f.addColorStop(0, "rgba(255,255,255,1)"); f.addColorStop(.5, "rgba(255,255,255,.95)"); f.addColorStop(.62, "rgba(20,30,45,.5)"); f.addColorStop(1, "rgba(20,30,45,0)"); g.fillStyle = f; g.fillRect(0, 0, m, m); });
    const lap = (tx, o) => { const x = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, side: T.DoubleSide })); x.renderOrder = o; x.frustumCulled = false; return x; };
    MU = { g: new T.Group(), gyuru: lap(gy, 950), nyil: lap(nyil, 951), erk: lap(gy, 949), nyomok: null, szin: new T.Color(FEHER), P: null, cel: null, ero: 0, celEro: 0, q: new T.Quaternion(), p: new T.Vector3(), m: .3, ut: [], idő: 0, koppan: 0 };
    MU.nyomok = new T.InstancedMesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: pont, transparent: true, depthTest: false, depthWrite: false, fog: false, blending: T.NormalBlending }), NYOM);
    MU.nyomok.instanceColor = new T.InstancedBufferAttribute(new Float32Array(NYOM * 3), 3); MU.nyomok.renderOrder = 948; MU.nyomok.frustumCulled = false; MU.nyomok.count = 0;
    MU.g.add(MU.erk, MU.nyomok, MU.gyuru, MU.nyil); K.jelenet().add(MU.g);
  }
  /* az út pontjai a padlón (a fotóhelyek alatt), a mostani hely terében */
  function utPontok(ut) { const p = [new T.Vector3(0, -ZT.magassag(ut[0]), 0)], q = new T.Quaternion(), o = new T.Vector3(); for (let k = 1; k < ut.length; k++) { const e = el(ut[k - 1], ut[k]); if (!e) break; o.add(e.t.clone().applyQuaternion(q)); q.multiply(e.q); p.push(new T.Vector3(0, -ZT.magassag(ut[k]), 0).applyQuaternion(q).add(o)); } return p; }
  function lepesnyomok(ut) {
    MU.ut = []; if (!ut) return; const p = utPontok(ut); let maradek = .85;
    for (let k = 1; k < p.length; k++) { const a = p[k - 1], b = p[k], L = Math.hypot(b.x - a.x, b.z - a.z), koz = L > 7 ? .7 : .36; while (maradek < L - (k === p.length - 1 ? .34 : 0)) { const x = a.clone().lerp(b, maradek / L); MU.ut.push({ p: x, lat: !takart(x, .1) }); maradek += koz; if (MU.ut.length >= NYOM) return; } maradek -= L; }
  }
  /* mutat(irány): az egér iránya a mostani hely terében; null = nincs mutató. jelzo: útjelzőre mutatunk → csak az odavezető út látszik */
  function mutat(dir, jelzo) {
    if (!MU) { if (!dir && !jelzo) return null; mutatoEpit(); }
    let P = null, cel = null;
    if (jelzo) { const ut = utvonal(ittId, jelzo, 24); if (ut) cel = { id: jelzo, ut }; }
    else if (dir && itt) { P = pont(dir); cel = P ? celpont(P) : null; }
    const ujCel = cel ? cel.id : null, regi = MU.cel ? MU.cel.id : null; MU.jelzo = !!jelzo; MU.P = jelzo ? null : P; MU.cel = cel; MU.celEro = P && !jelzo ? 1 : 0;
    if (ujCel !== regi || (cel && !MU.ut.length)) { lepesnyomok(cel && cel.ut); MU.kezd = performance.now(); }
    if (P && !jelzo) {
      if (MU.ero < .03) { MU.p.copy(P.p); }
      const n = P.n, fel = Math.abs(n.y) > .9 ? new T.Vector3(P.p.x, 0, P.p.z).normalize() : new T.Vector3(0, 1, 0), jobb = new T.Vector3().crossVectors(fel, n).normalize(), f2 = new T.Vector3().crossVectors(n, jobb);
      MU.cq = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(jobb, f2, n));
    }
    return cel;
  }
  function mutatoLep(dt) {
    if (!MU) return; const M = MU, k = 1 - Math.exp(-dt * 16), van = !!M.cel, rejt = !!S || K.rejtve();
    M.ero += ((rejt ? 0 : M.celEro) - M.ero) * (1 - Math.exp(-dt * (rejt ? 20 : 10))); M.idő += dt; M.koppan = Math.max(0, M.koppan - dt * 2.4);
    if (M.P) { M.p.lerp(M.P.p, k); if (M.cq) M.q.slerp(M.cq, k); const r = M.p.length(), padlo = M.P.fajta === "padlo", cm = clamp(r * .1, .1, .62) * (padlo ? 1 : .62) * (1 + .35 * Math.sin(M.koppan * Math.PI)); M.m += (cm - M.m) * k; }
    M.szin.lerp(new T.Color(van ? ARANY : FEHER), k);
    M.gyuru.visible = M.nyil.visible = M.ero > .02; [M.gyuru, M.nyil].forEach((x) => { x.position.copy(M.p).addScaledVector(M.P ? M.P.n : FEL(), .004); x.quaternion.copy(M.q); x.scale.setScalar(M.m * 1.3); x.material.color.copy(M.szin); });
    M.gyuru.material.opacity = M.ero * (van ? .95 : .5); M.nyil.material.opacity = M.ero * (van && M.P && M.P.fajta === "padlo" ? .95 : 0);
    /* érkezési gyűrű a cél fotóhely alatt + futó arany pontok az úton */
    const ut = M.ut, lat = van && !rejt ? 1 : 0; M.utEro = (M.utEro || 0) + (lat - (M.utEro || 0)) * (1 - Math.exp(-dt * 9)); let n = 0; const mx = new T.Matrix4(), sz = new T.Color(), fut = (M.idő * 1.5) % 1.6;
    if (M.utEro > .02) ut.forEach((q, i) => { if (!q.lat) return; const be = clamp((performance.now() - M.kezd) / 1000 * 14 - i, 0, 1), w = Math.max(0, 1 - Math.abs(((i / Math.max(6, ut.length)) - fut) * 4)), r = q.p.length(), m = clamp(.034 * r + .03, .06, .2) * (.75 + .45 * w) * be * M.utEro; mx.makeScale(m, m, m).setPosition(q.p.x, q.p.y + .004, q.p.z); M.nyomok.setMatrixAt(n, mx); sz.set(ARANY).lerp(new T.Color(FEHER), w * .7); M.nyomok.setColorAt(n, sz); n++; });
    M.nyomok.count = n; M.nyomok.visible = n > 0; if (n) { M.nyomok.instanceMatrix.needsUpdate = true; M.nyomok.instanceColor.needsUpdate = true; } M.nyomok.material.opacity = .92;
    const vp = van && M.cel.ut && !M.jelzo ? utPontok(M.cel.ut).pop() : null; M.erk.visible = !!vp && M.utEro > .02 && !takart(vp, .1);
    if (M.erk.visible) { M.erk.position.copy(vp); M.erk.position.y += .003; M.erk.quaternion.setFromAxisAngle(new T.Vector3(1, 0, 0), -Math.PI / 2); M.erk.scale.setScalar(.62 + .03 * Math.sin(M.idő * 4)); M.erk.material.color.set(ARANY); M.erk.material.opacity = .55 * M.utEro; }
  }
  /* a legjobb továbbhaladás egy irányba (billentyű, „Előre” gomb): a nézési irányhoz legközelebbi közvetlen szomszéd */
  function iranyban(id, d, kihagy, szog) {
    let jo = null, jp = Infinity; const f = Math.atan2(d.z, d.x);
    (szomszed.get(id) || []).forEach((e) => { if (!e.ok || e.to === kihagy || !K.lathato(e.to)) return; const a = Math.abs(wrap(Math.atan2(e.t.z, e.t.x) - f)); if (a > (szog || .96)) return; const p = a * 1.6 + e.len * .16; if (p < jp) { jp = p; jo = e; } });
    return jo;
  }
  const ZT = window.ZephyrTer = {
    indit(k) { K = k; T = k.THREE; return fetch(K.alap + "ter.json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((j) => { adatok(j); return true; }).catch(() => false); },
    get kesz() { return !!AD; }, get megy() { return !!S; }, get itt() { return itt ? ittId : null; },
    mutat, lep: mutatoLep, koppan() { if (MU) MU.koppan = 1; }, iranyban, get cel() { return MU && MU.cel; },
    van: (a, b) => { const e = el(a, b); return !!(e && e.ok); }, el, utvonal, hossz, setal, erkezes, pont, celpont, kornyek, takart,
    magassag: (id) => { const h = AD && AD.h[K.kep(id || ittId)]; return h ? h.m : 1.5; },
    megall() { if (S) S.vege = true; }
  };
})();
