  const leltar = (id) => "../felszereles/" + (PREVIEW ? "index.html" : "") + "#" + id;   /* a felszerelési jegyzék saját oldala */
  const KEPN = (p) => p.th.replace("-k.jpg", ".jpg");
  /* 2026-12-23 (Balázs): az apartmandobozok a „Nézz körül nálunk” formájára. Helyiségek: [felirat, 360°-os jelenet, irány, dőlés] – a Kadettről nincs 360°-os felvétel, ott a saját fényképei: [felirat, kép sorszáma] */
  const HELYEK = {
    korvett: [["Nappali", "korvett-nappali", .655, -13], ["Konyha és étkező", "korvett-konyha", .27, -8], ["Hálószoba", "korvett-halo", .575, -13], ["Fürdőszoba", "korvett-furdo", .27, -4], ["Saját terasz", "korvett-terasz", .33, -5]],
    dingi: [["Szoba", "dingi-ulosarok", .74, -9], ["Konyhasarok", "dingi-konyha", .75, -9], ["Reggelizősarok", "dingi-ablak", .85, -9], ["Fürdőszoba", "dingi-furdo", .87, -7], ["Előtér", "dingi-eloter", .66, -8], ["Fedett terasz", "fedett-bejaro", .56, -5]],
    fregatt: [["Nappali", "fregatt-nappali", .74, -9], ["Konyha és étkező", "fregatt-konyha", .3, -9], ["Hálószoba", "fregatt-halo2", .26, -9], ["Fürdőszoba", "fregatt-furdo", .6, -4], ["Erkély", "fregatt-erkely2", .72, -3]],
    kaloz: [["Szoba", "kaloz-szoba", .27, -10], ["Konyhasarok", "kaloz-konyha", .235, -9], ["Fürdőszoba", "kaloz-furdo", .24, -6], ["Emeleti terasz", "emeleti-terasz", .5, -3]],
    schooner: [["Nappali", "schooner-nappali2", .47, -9], ["Konyha", "schooner-konyha", .17, -10], ["Étkező", "schooner-nappali", .72, -8], ["Hálószoba", "schooner-halo", .7, -10], ["Fürdőszoba", "schooner-furdo", .84, -7], ["Fedett terasz", "schooner-terasz2", .33, -6]],
    kadett: [["Nappali", 0], ["Konyha", 2], ["Étkező", 1], ["Hálószoba", 4], ["Emeleti terasz", 7]]
  };
  /* a négy álló fénykép a kék sávban (a képek sorszáma a galériában) */
  const FOKEP = { korvett: [0, 2, 4, 8], dingi: [0, 4, 5, 6], fregatt: [0, 3, 4, 7], kaloz: [0, 4, 2, 7], schooner: [0, 2, 4, 8], kadett: [0, 2, 4, 7] };
  /* mosógép csak a 4 fős apartmanokban van (Balázs, 2026-12-23) */
  const MOSOGEP = `<li><img src="img/kartya/erem-mosogep.webp" alt="" width="132" height="132" loading="lazy"><span>mosógép</span></li>`;
  const GOMBK = { @@GOMBK@@ };
  const utvonal = (n) => { const l = 1200 / n; let d = `M0 104C${l * .12} 62 ${l * .3} 60 ${l / 2} 75`; for (let i = 0; i < n - 1; i++) { const x = l * (i + .5), y = i % 2 ? 130 : 20; d += `S${x + l * .74} ${y} ${x + l} 75`; } return d + `S${1200 - l * .1} 112 1200 60`; };
  $("apts").innerHTML = APTS.map((a) => { const R = HELYEK[a.id], elo = !a.off; return `
    <article class="nezz apt${elo ? "" : " foto"}" data-k="${a.id}" style="--ac:${a.color}">
      <div class="nz-fej"><div class="ap-medal" aria-hidden="true"><span><img src="${HAJOK[a.id]}" alt="" loading="lazy"></span><b>${a.no}</b></div>
        <div><h3>${esc(a.name)} <small>${a.no}. apartman</small></h3>
        <div class="apt-meta"><span><svg><use href="#i-users"/></svg>${a.cap} fős ${esc(a.type)}</span><span><svg><use href="#i-pin"/></svg>${esc(a.where)}</span></div>
        <p>${HELY[a.id]}</p></div></div>
      <div class="nz-ablak">
        ${elo ? `<canvas class="ap-vaszon" tabindex="0" role="img" aria-label="Fogd és húzd a képet a körbenézéshez"></canvas>` : ""}
        <button type="button" class="nz-foto" data-gal="${a.id}" data-i="0" aria-label="${esc(a.name)} – képek megnézése"${elo ? ` tabindex="-1"` : ""}></button>
        <div class="nz-hol"><b>${R[0][0]}</b>${elo ? `<span>VALÓDI 360°-OS FÉNYKÉP</span>` : ""}</div>
        ${elo ? `<div class="nz-kez" aria-hidden="true">${$("nezz").querySelector(".nz-kez").innerHTML}</div>` : ""}
        <button type="button" class="ap-szunet" aria-label="Lejátszás vagy szünet"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="sz" d="M7 5h3.600v14H7zM13.400 5H17v14h-3.600z"/><path class="le" d="M8 5v14l11-7z"/></svg></button>
        <button type="button" class="nz-ny bal" aria-label="Balra"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button type="button" class="nz-ny jobb" aria-label="Jobbra"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        ${elo ? `<div class="nz-skala" aria-hidden="true"><i></i></div>` : ""}
      </div>
      <div class="nz-ut" style="--n:${R.length};--t:${R.length === 4 ? 2 : 3};--g:${R.length === 4 ? 148 : 112}px"><svg viewBox="0 0 1200 150" preserveAspectRatio="none" aria-hidden="true"><path d="${utvonal(R.length)}"/></svg>
        ${R.map((h, i) => `<button type="button" data-h="${i}"><span class="kor"><canvas class="ap-gomb"></canvas></span><em>${h[0]}</em></button>`).join("")}
      </div>
      <div class="ap-kepek">${FOKEP[a.id].map((i, n) => `<button type="button" data-gal="${a.id}" data-i="${i}" aria-label="${esc(a.name)} – ${esc(a.pics[i].cap)}"><img src="${KEPN(a.pics[i])}" alt="" loading="lazy">${n === 3 ? `<span>+${a.pics.length - 4} kép</span>` : ""}</button>`).join("")}</div>
      <div class="ap-adat">
        <ul class="apt-erem">${EREM(a.cap === 2 ? "kanape" : "agy", a.tud[0]) + EREM("terasz", a.tud[1]) + EREM("klima", "Klíma") + EREM("parkolo", "Parkoló")}</ul>
        <div class="apt-minden"><h4>Felszereltség</h4><ul>${MINDEN}${a.cap === 4 ? MOSOGEP : ""}</ul></div>
      </div>
      <div class="ap-vesz">
        ${a.off ? `<div class="apt-ar"><b>Jelenleg nem kiadó</b></div>` : `<div class="ap-fo"><div class="apt-ar" data-ar="${a.id}" hidden><b></b><small>/ éj</small></div>
        <button type="button" class="apt-g g-foglalas" data-book="${a.id}"><span>Foglalás</span></button></div>`}
        <div class="apt-acts">${a.off ? "" : `<a class="apt-g g-seta" href="${tourUrl(a.entry)}"><span>Virtuális séta</span></a>`}
          <button type="button" class="apt-g g-kepek" data-gal="${a.id}"><span>Képek</span></button>
          <a class="apt-g g-jegyzek" href="${leltar(a.id)}"><span>Felszerelési jegyzék</span></a></div>
      </div>
    </article>`; }).join("");

  /* élő hajók az érmékben (Balázs, 2026-12-23): ugyanaz a rajz, de a hajó a hullámok ütemére ringatózik, és a rajzolt víz is hullámzik. [vízvonal, a dőlés középpontja x, y] a rajz képpontjaiban */
  { const VIZ = { korvett: [374, 232, 352], dingi: [340, 205, 322], fregatt: [398, 230, 374], kaloz: [414, 232, 392], schooner: [407, 252, 388], kadett: [422, 235, 400] }, L = [];
    let raf = 0;
    const rajz = (h, t) => {
      const { c, g, i, v } = h, w = i.naturalWidth, m = i.naturalHeight, d = Math.min(2, devicePixelRatio || 1), S = c.clientWidth; if (!S || !w) return;
      const px = Math.round(S * d); if (c.width !== px) c.width = c.height = px;
      const ie = h.kep.clientWidth || h.iw, im = h.kep.clientHeight || h.im; h.iw = ie; h.im = im; const k = Math.min(ie / w, im / m), x0 = (S - w * k) / 2, y0 = (S - m * k) / 2;
      const be = Math.min(1, t / 1800), hul = (x) => be * S / 156 * (1.500 * Math.sin(x / S * 9.400 - t / 640) + .600 * Math.sin(x / S * 17 - t / 410 + 1));   /* a hullám magassága képpontban */
      const kx = x0 + v[1] * k, fel = .24 * w * k, emel = (hul(kx - fel) + hul(kx) + hul(kx + fel)) / 3 * 1.150, dol = be * (.068 * Math.sin(t / 900 + h.f) + .020 * Math.sin(t / 520 + h.f * 2));
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, S, S); g.imageSmoothingQuality = "high";
      g.save(); g.translate(kx, y0 + v[2] * k + emel); g.rotate(dol); g.drawImage(i, 0, 0, w, v[0] + 2, -v[1] * k, -v[2] * k, w * k, (v[0] + 2) * k); g.restore();
      /* a víz: egyszer kicsinyítve, aztán képpontnyi oszloponként emelve-süllyesztve (így nincs illesztési csík) */
      const X = Math.round(x0 * d), vw = Math.round(w * k * d), vh = Math.ceil((m - v[0]) * k * d); if (!h.viz || h.viz.width !== vw) { h.viz = document.createElement("canvas"); h.viz.width = vw; h.viz.height = vh + 2; const q = h.viz.getContext("2d"); q.imageSmoothingQuality = "high"; q.drawImage(i, 0, v[0], w, m - v[0], 0, 1, vw, (m - v[0]) * k * d); }
      g.setTransform(1, 0, 0, 1, 0, 0); const y1 = (y0 + v[0] * k) * d - 1; for (let j = 0; j < vw; j++) g.drawImage(h.viz, j, 0, 1, vh + 2, X + j, y1 + hul((X + j) / d) * d, 1, vh + 2);
    };
    const kor = (t) => { raf = 0; let el = false; for (const h of L) if (h.lat && h.kesz && !document.hidden) { if (h.t0 == null) h.t0 = t - (h.ido || 0); h.ido = t - h.t0; rajz(h, h.ido); if (!h.c.classList.contains("el")) { h.c.classList.add("el"); h.kep.style.visibility = "hidden"; } el = true; } if (el) raf = requestAnimationFrame(kor); };
    const indit = () => { if (!raf) raf = requestAnimationFrame(kor); };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelectorAll(".apt").forEach((l, n) => {
      const kep = l.querySelector(".ap-medal img"), c = document.createElement("canvas"), i = new Image(), h = { c, g: c.getContext("2d"), i, kep, v: VIZ[l.dataset.k], f: n * 1.700, lat: false, kesz: false }; kep.after(c); L.push(h);
      new IntersectionObserver((e) => { h.lat = e[0].isIntersecting; if (!h.lat) { h.t0 = null; return; } if (!i.src) { i.onload = () => { h.kesz = true; indit(); }; i.src = kep.src; } indit(); }, { rootMargin: "80px" }).observe(c.parentNode); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { L.forEach((h) => (h.t0 = null)); indit(); } }); }

  /* közös WebGL-rajzoló az összes doboznak (egyetlen rejtett vászon): alul a gömbök sora, fölötte a nagy körkép; onnan másolódik a látható vásznakra */
  const KOR = (() => {
    const c = document.createElement("canvas"), gl = c.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true }); if (!gl) return null;
    const VS = "attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}", KI = "precision highp float;varying vec2 v;uniform sampler2D A,B;uniform float M;uniform vec4 C,V;vec4 k(sampler2D t,vec2 c,vec3 d){float s=sin(c.y),o=cos(c.y);d=vec3(d.x,d.y*o+d.z*s,d.z*o-d.y*s);return texture2D(t,vec2(fract(c.x+atan(d.x,d.z)/6.2831853),.5-asin(clamp(d.y,-1.,1.))/3.14159265));}";
    const prog = (fs) => { const P = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(P, x); } gl.bindAttribLocation(P, 0, "a"); gl.linkProgram(P); gl.useProgram(P); const u = {}; for (const n of ["A", "B", "M", "C", "V"]) u[n] = gl.getUniformLocation(P, n); gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1); return { P, u }; };
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const nagy = prog(KI + "void main(){vec3 d=normalize(vec3(v*V.xy,1.));gl_FragColor=vec4(mix(k(A,C.xy,d).rgb,k(B,C.zw,d).rgb,M),1.);}");
    /* üveggömb: halszem-nézet, sötétedő perem, ablakfény és alsó derengés; M=1: sima fénykép a gömbben (Kadett) */
    const gomb = prog(KI + "void main(){float r=length(v);if(r>1.){gl_FragColor=vec4(0.);return;}float t=r*1.02+.42*pow(r,5.);vec3 d=vec3(v/max(r,1e-4)*sin(t),cos(t));vec3 c=M>.5?texture2D(A,vec2(.5+v.x*V.x*(.8+.2*r*r)+C.x,.5-v.y*V.y*(.8+.2*r*r))).rgb:k(A,C.xy,d).rgb;c*=1.06-.62*pow(r,7.)-.10*r*r;vec2 h=(v-vec2(-.36,.56))*mat2(.86,-.5,.5,.86);float f=smoothstep(1.,.25,length(h/vec2(.40,.17)));c=mix(c,vec3(1.),f*.40);c=mix(c,vec3(1.),.80*smoothstep(.17,.06,length(v-vec2(-.36,.48)))+.22*smoothstep(.42,.10,length(v-vec2(-.36,.48))));float a=smoothstep(.80,.97,r)*smoothstep(1.,.96,r)*smoothstep(.15,-.95,v.y);c+=vec3(.55,.68,.85)*a*.55;c+=vec3(1.,.95,.8)*.20*smoothstep(.90,1.,r)*smoothstep(.1,.9,v.y);gl_FragColor=vec4(c,1.);}");
    const MAX = gl.getParameter(gl.MAX_TEXTURE_SIZE), T = new Map(), KERET = innerWidth < 900 ? 2 : 4; let elveszett = false;
    c.addEventListener("webglcontextlost", (e) => { e.preventDefault(); elveszett = true; document.querySelectorAll(".apt").forEach((l) => l.classList.add("nincs-gl")); });
    /* textúra kérése; a nagy (4096-os) képekből csak néhány marad a videómemóriában */
    const kep = (src, nagyE, kesz) => { let t = T.get(src); if (t) { T.delete(src); T.set(src, t); if (t.ok) return t; if (kesz) t.var_.push(kesz); return t; }
      t = { t: gl.createTexture(), ok: false, nagyE, var_: kesz ? [kesz] : [], ar: 1 }; T.set(src, t);
      const i = new Image(); i.onload = async () => { try { await i.decode(); } catch (e) {} if (T.get(src) !== t || elveszett) return; let q = i; if (i.width > MAX) { q = document.createElement("canvas"); q.width = MAX; q.height = MAX / 2; q.getContext("2d").drawImage(i, 0, 0, MAX, MAX / 2); }
        t.ar = i.width / i.height; gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, q); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); t.ok = true; t.var_.splice(0).forEach((f) => f()); };
      i.onerror = () => T.delete(src); i.src = src; return t; };
    const hasznal = [];   /* minden doboz megmondja, melyik nagy képre van épp szüksége: azt soha nem törli */
    const takarit = () => { const kell = new Set(hasznal.flatMap((f) => f())); for (const [s, t] of [...T].filter(([, t]) => t.nagyE && t.ok)) { if ([...T.values()].filter((x) => x.nagyE).length <= KERET) break; if (!kell.has(t)) { gl.deleteTexture(t.t); t.ok = false; t.torolt = true; T.delete(s); } } };
    const kot = (n, t) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); };
    return { kep, takarit, hasznal, el: () => elveszett, c,
      meret(w, h) { if (c.width < w) c.width = w; if (c.height < h) c.height = h; },
      nagy(x, y, w, h, f, a, b, m) { gl.useProgram(nagy.P); gl.viewport(x, y, w, h); kot(0, a.t.t); kot(1, (b || a).t.t); const q = b || a, u = nagy.u; gl.uniform1f(u.M, b ? m : 0); gl.uniform4f(u.C, a.lon, a.lat * Math.PI / 180, q.lon, q.lat * Math.PI / 180); gl.uniform4f(u.V, f[0], f[1], 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); },
      gomb(x, y, s, t, lon, lat, foto) { gl.useProgram(gomb.P); gl.viewport(x, y, s, s); kot(0, t.t); const u = gomb.u; gl.uniform1f(u.M, foto ? 1 : 0); gl.uniform4f(u.C, lon, lat * Math.PI / 180, 0, 0); gl.uniform4f(u.V, foto ? .5 / Math.max(1, t.ar) : 0, .5, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); } };
  })();

  { const nyugi = matchMedia("(prefers-reduced-motion: reduce)").matches, IMG = "../virtualis-seta/img/", dpr = () => Math.min(2, devicePixelRatio || 1);
    document.querySelectorAll(".apt").forEach((l) => {
      const a = APTS.find((x) => x.id === l.dataset.k), R = HELYEK[a.id], elo = !a.off, q = (s) => l.querySelector(s), N = a.pics.length;
      const cv = q(".ap-vaszon"), ctx = cv && cv.getContext("2d", { alpha: false }), D = q(".nz-foto"), hol = q(".nz-hol b"), sk = q(".nz-skala"), gombok = [...l.querySelectorAll(".nz-ut button")], gc = gombok.map((b) => b.querySelector("canvas")), g2 = gc.map((c) => c.getContext("2d"));
      const gsrc = R.map((h) => elo ? GOMBK[h[1]] : a.pics[h[1]].th), gt = [];
      let W = 1, HH = 1, G = 1, most = -1, fi = -1, lon = R[0][2] || 0, lat = R[0][3] || 0, A = null, B = null, kev = 1, cel = null, lendit = 0, huz = null, kezi = false, all = nyugi, lat_ = false, raf = 0, elozo = 0, ota = 0, en = 0, ido = 0;
      let kell = [];
      if (!KOR) { l.classList.add("nincs-gl"); gc.forEach((c, i) => { c.style.backgroundImage = `url("${gsrc[i]}")`; }); }
      if (KOR) KOR.hasznal.push(() => lat_ ? kell : []);
      const mod = (n) => ((n % N) + N) % N, latoszog = () => { const r = W / HH, fy = r > 1.7 ? .6 : .68; return [fy * r, fy]; };
      const mer = () => { const d = dpr(); if (cv) { W = Math.max(1, cv.clientWidth); HH = Math.max(1, cv.clientHeight); const w = Math.round(W * d), h = Math.round(HH * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } } G = Math.max(2, Math.round(gc[0].clientWidth * d)); gc.forEach((c) => { if (c.width !== G) c.width = c.height = G; }); indit(); };
      const megy = () => lat_ && !document.hidden && !/(^| )(lb|zfb)-lock( |$)/.test(document.documentElement.className);
      const rajz = () => {
        const f = latoszog(); if (sk) { sk.style.setProperty("--p", (((lon % 1) + 1) % 1 * 100).toFixed(2) + "%"); sk.style.setProperty("--w", (Math.atan(f[0]) / Math.PI * 100).toFixed(1) + "%"); }
        if (!KOR || KOR.el()) return; const nagyE = elo && A && A.t.ok && (!B || B.t.ok) && (!l.classList.contains("foto") || B), w = cv ? cv.width : 0, h = cv ? cv.height : 0; KOR.meret(Math.max(w, G * gc.length), h + G);
        gc.forEach((c, i) => { const t = gt[i]; if (t && t.ok) KOR.gomb(i * G, 0, G, t, elo ? R[i][2] + ido * .0000333 : Math.sin(ido / 2600 + i) * .035, elo ? R[i][3] * .5 : 0, !elo); });
        if (nagyE) KOR.nagy(0, G, w, h, f, B ? A : { t: A.t, lon, lat }, B && { t: B.t, lon, lat }, kev);
        const H = KOR.c.height; gc.forEach((c, i) => { if (gt[i] && gt[i].ok) g2[i].drawImage(KOR.c, i * G, H - G, G, G, 0, 0, G, G); }); if (nagyE) ctx.drawImage(KOR.c, 0, H - G - h, w, h, 0, 0, w, h); };
      const kep = (t) => { raf = 0; const m = Math.min(1000, t - (elozo || t)), dt = Math.min(60, m); elozo = t; const jar = megy();
        if (jar) {
          if (B) { kev = Math.min(1, kev + dt / 1100); if (kev >= 1) { A = { t: B.t }; B = null; } }
          if (!nyugi && !all) ido += dt;
          if (cel != null) { const d = cel - lon; lon += d * (1 - Math.exp(-dt / 220)); if (Math.abs(d) < .0004) { lon = cel; cel = null; } }
          else if (!huz) { if (Math.abs(lendit) > 1e-6) { lon += lendit * dt; lendit *= Math.exp(-dt / 420); } if (!all) lon += dt * .0000105; }
          if (!all && !huz) ota += m;
          if (!kezi && !all && ota > (elo ? 13000 : 6000)) valt((most + 1) % R.length);
        }
        rajz(); if (lat_) { if (!all || B || cel != null || huz || Math.abs(lendit) > 1e-6) raf = requestAnimationFrame(kep); else elozo = 0; } else elozo = 0; };
      const indit = () => { if (!raf) { elozo = 0; raf = requestAnimationFrame(kep); } };
      const jelol = (g) => { gombok.forEach((b, i) => { b.classList.toggle("on", i === g); i === g ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); }); };
      /* sima fénykép a nagy ablakban (a Kadettnél, amelyről nincs 360°-os felvétel) */
      const foto = async (n, g = -1) => { const k = ++en; ota = 0; fi = n; most = g; const p = a.pics[n], i = new Image(); i.alt = a.name + " apartman – " + p.cap; i.src = KEPN(p); jelol(g); hol.textContent = g < 0 ? p.cap : R[g][0]; D.dataset.i = n; try { await i.decode(); } catch (e) {} if (k !== en) return; const regi = [...D.children]; D.append(i); setTimeout(() => regi.forEach((x) => x.remove()), 1100); l.classList.add("foto"); D.tabIndex = 0; ota = 0; indit(); };
      const valt = async (g) => { ota = 0; const h = R[g]; if (!elo) { foto(h[1], g); return; } if (g === most && !l.classList.contains("foto")) return;
        const k = ++en; most = g; fi = -1; jelol(g); hol.textContent = h[0]; sk.style.backgroundImage = `url("${IMG}${h[1]}-t.jpg")`;
        const vege = () => { l.classList.remove("foto"); D.tabIndex = -1; setTimeout(() => { if (k === en) D.replaceChildren(); }, 1100); lon = h[2] - .055; lat = h[3]; cel = null; lendit = 0; ota = 0; indit(); };
        if (!KOR || KOR.el()) { cv.style.backgroundImage = `url("${IMG}${h[1]}.jpg")`; vege(); return; }
        /* amíg az éles kép megjön, a gömb kisebb képe látszik */
        const src = IMG + h[1] + ".jpg", eles = await new Promise((jo) => { const t = KOR.kep(src, true, () => jo(t)); if (t.ok) jo(t); else setTimeout(() => jo(t), A ? 1500 : 250); }); if (k !== en) return;
        let t = eles; if (!t.ok) { const s = KOR.kep(gsrc[g], false); if (!s.ok) await new Promise((jo) => { KOR.kep(gsrc[g], false, jo); }); if (k !== en) return; t = eles.ok ? eles : s; if (t === s) KOR.kep(src, true, () => { if (k !== en) return; if (B) B.t = eles; else if (A) A.t = eles; indit(); }); }
        if (A && !l.classList.contains("foto")) { A = { t: (B || A).t, lon, lat }; B = { t }; kev = 0; } else { A = { t }; B = null; }
        vege(); const kov = R[(g + 1) % R.length]; kell = [A.t, B && B.t, eles].filter(Boolean); KOR.takarit(); if (!all && !kezi) setTimeout(() => { if (k === en && lat_) KOR.kep(IMG + kov[1] + ".jpg", true); }, 5000); };
      const fogta = () => { kezi = true; document.querySelectorAll(".apt").forEach((x) => x.classList.add("volt")); };
      const lepj = (d) => { kezi = true; if (l.classList.contains("foto")) { const n = mod(fi + d), g = R.findIndex((h) => h[1] === n); foto(n, g); return; } fogta(); cel = (cel ?? lon) + d * .11; lendit = 0; indit(); };
      /* ha a nagy ablak épp kilóg a képernyőből, odagördül, hogy a választott kép látsszon */
      const oda = () => { const r = q(".nz-ablak").getBoundingClientRect(); if (r.top < 60) scrollTo({ top: scrollY + r.top - 84, behavior: nyugi ? "auto" : "smooth" }); };
      gombok.forEach((b, i) => b.addEventListener("click", () => { kezi = true; valt(i); oda(); }));
      q(".nz-ny.bal").addEventListener("click", () => lepj(-1)); q(".nz-ny.jobb").addEventListener("click", () => lepj(1));
      q(".ap-szunet").addEventListener("click", () => { all = !all; if (!all) kezi = false; l.classList.toggle("all", all); indit(); });
      if (cv) {
        cv.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); lepj(e.key === "ArrowLeft" ? -.5 : .5); } });
        cv.addEventListener("pointerdown", (e) => { if (e.button) return; huz = { x: e.clientX, y: e.clientY, t: performance.now(), v: 0, a: e.pointerType !== "touch" }; cel = null; lendit = 0; cv.setPointerCapture(e.pointerId); l.classList.add("fogja"); });
        cv.addEventListener("pointermove", (e) => { if (!huz) return; const n = performance.now(), d = -(e.clientX - huz.x) * latoszog()[0] / Math.PI / W; if (Math.abs(e.clientX - huz.x) > 3) fogta(); lon += d; if (huz.a) lat = Math.max(-32, Math.min(30, lat + (e.clientY - huz.y) * .12)); huz.v = huz.v * .6 + d / Math.max(4, n - huz.t) * .4; huz.x = e.clientX; huz.y = e.clientY; huz.t = n; indit(); });
        const el = () => { if (!huz) return; if (performance.now() - huz.t < 80) lendit = Math.max(-.0006, Math.min(.0006, huz.v)); huz = null; l.classList.remove("fogja"); indit(); }; cv.addEventListener("pointerup", el); cv.addEventListener("pointercancel", el);
        sk.addEventListener("click", (e) => { const r = sk.getBoundingClientRect(); let d = (e.clientX - r.left) / r.width - ((lon % 1) + 1) % 1; if (d > .5) d--; if (d < -.5) d++; fogta(); cel = lon + d; lendit = 0; indit(); });
      }
      new IntersectionObserver((e) => { lat_ = e[0].isIntersecting; if (!lat_) return; if (KOR) gsrc.forEach((s, i) => { gt[i] = KOR.kep(s, false, indit); }); if (most < 0 && fi < 0) valt(0); else if (elo && A && !B && A.t.torolt && most >= 0) { const m = most, t = KOR.kep(IMG + R[m][1] + ".jpg", true, () => { if (m === most && !B) { A = { t }; kell = [t]; KOR.takarit(); indit(); } }); A = { t: t.ok ? t : gt[m] }; kell = [t]; } indit(); }, { rootMargin: "120px" }).observe(l);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) indit(); }); const ro = new ResizeObserver(mer); ro.observe(q(".nz-ablak")); l.classList.toggle("all", all);
    }); }
