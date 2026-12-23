p='weboldal/uj/index.html'; s=open(p,encoding='utf-8',newline='').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# --- folyamatosan csúszó képsor
i=s.index('        <div class="apt-film">'); j=s.index('\n',i)
s=s[:i]+'''        <div class="apt-film"><div class="apt-sav">${[0, 1, 2].map((m) => a.pics.map((p, i) => `<button type="button" data-n="${i}"${m === 1 ? ` aria-label="${esc(a.name)} – ${esc(p.cap)}"` : ` tabindex="-1" aria-hidden="true"`}><img src="${p.th}" alt="" draggable="false"></button>`).join("")).join("")}</div></div>'''+s[j:]
i=s.index('  /* a nagy kép 5 másodpercenként magától vált'); j=s.index('  /* ---------------------------------------------------------------- szolgáltatások */',i)
s=s[:i]+r'''  /* az alsó képsor egyenletesen, megállás nélkül csúszik; a nagy kép mindig az, ami a sor közepén jár (képenként 5 mp) */
  { const nyugi = matchMedia("(prefers-reduced-motion: reduce)").matches, IDO = 5000;
    document.querySelectorAll(".apt").forEach((l) => {
      const a = APTS.find((x) => x.id === l.dataset.k), N = a.pics.length, fo = l.querySelector(".apt-img"), sor = l.querySelector(".apt-film"), sav = l.querySelector(".apt-sav"), kis = [...sav.children], fel = l.querySelector(".apt-fel span");
      let u = 0, cel = null, i = -1, lat = false, all = nyugi, elozo = 0, raf = 0, kul = 0, W = 0, lep = 1, huz = null, huzott = false, x0 = null, suhint = false;
      const mod = (n) => ((n % N) + N) % N;
      const mer = () => { W = sor.clientWidth; lep = kis[1].offsetLeft - kis[0].offsetLeft; rajz(); };
      const rajz = () => { const f = mod(u); sav.style.transform = `translate3d(${(W / 2 - kis[0].offsetWidth / 2 - (f + N) * lep).toFixed(2)}px,0,0)`; };
      const mutat = (n) => {
        if (n === i) return; const elso = i < 0; i = n; const p = a.pics[n], en = ++kul;
        kis.forEach((b) => { const m = +b.dataset.n === n; b.classList.toggle("on", m); m && b.hasAttribute("aria-label") ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); });
        fel.textContent = p.cap; fo.dataset.i = n; if (elso) return;
        const k = new Image(); k.alt = a.name + " apartman – " + p.cap; k.src = KEPN(p);
        k.decode().then(() => { if (en !== kul) return; const regi = [...fo.children]; k.className = "uj"; fo.append(k); setTimeout(() => regi.forEach((r) => r.remove()), nyugi ? 0 : 1200); }, () => {});
      };
      const megy = () => lat && !document.hidden && !/(^| )(lb|zfb)-lock( |$)/.test(document.documentElement.className);
      const kep = (t) => {
        raf = 0; const dt = Math.min(64, t - (elozo || t)); elozo = t;
        if (!huz && megy()) {
          if (cel != null) { const d = cel - u; u += d * (1 - Math.exp(-dt / 170)); if (Math.abs(d) < .004) { u = cel; cel = null; } }
          else if (!all) u += dt / IDO;
        }
        rajz(); mutat(mod(Math.round(cel != null ? cel : u)));
        if (lat && (!all || cel != null || huz)) raf = requestAnimationFrame(kep); else elozo = 0;
      };
      const indit = () => { if (!raf) { elozo = 0; raf = requestAnimationFrame(kep); } };
      const ugrik = (n) => { let d = mod(n) - mod(u); if (d > N / 2) d -= N; if (d < -N / 2) d += N; cel = u + d; if (nyugi) { u = cel; cel = null; } indit(); };
      sav.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || huzott) { huzott = false; return; } ugrik(+b.dataset.n); });
      l.querySelector(".apt-ny.bal").addEventListener("click", () => ugrik(i - 1)); l.querySelector(".apt-ny.jobb").addEventListener("click", () => ugrik(i + 1));
      l.querySelector(".apt-szunet").addEventListener("click", () => { all = !all; l.classList.toggle("all", all); if (all) ugrik(i); indit(); });
      sor.addEventListener("pointerdown", (e) => { if (e.button) return; huz = { x: e.clientX, u, id: e.pointerId }; huzott = false; });
      addEventListener("pointermove", (e) => { if (!huz || e.pointerId !== huz.id) return; const d = e.clientX - huz.x; if (Math.abs(d) > 6) { huzott = true; cel = null; } if (huzott) { u = huz.u - d / lep; indit(); } }, { passive: true });
      const vege = (e) => { if (huz && e.pointerId === huz.id) { huz = null; if (huzott) { setTimeout(() => { huzott = false; }, 0); if (all) ugrik(Math.round(u)); } indit(); } }; addEventListener("pointerup", vege); addEventListener("pointercancel", vege);
      sor.addEventListener("scroll", () => { sor.scrollLeft = 0; }); sav.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) ugrik(+e.target.dataset.n); });
      fo.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      fo.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - x0; suhint = Math.abs(d) > 45; if (suhint) ugrik(i + (d < 0 ? 1 : -1)); }, { passive: true });
      fo.addEventListener("click", (e) => { if (suhint) { suhint = false; e.stopPropagation(); } });
      new IntersectionObserver((e) => { lat = e[0].isIntersecting; if (lat) indit(); }, { threshold: .15 }).observe(l.querySelector(".apt-bal"));
      new ResizeObserver(mer).observe(sor); l.classList.toggle("all", all); mutat(0);
    }); }

'''+s[j:]
# --- hajórajz, aranyvonal, kidolgozott mezők
r('''      <div class="apt-body">
        <h3>''','''      <div class="apt-body">
        <img class="apt-hajo" src="${HAJOK[a.id]}" alt="" loading="lazy">
        <h3>''')
r('  const KORK = {','  const HAJOK = { '+", ".join(f'{k}: "img/kartya/hajo-{k}.webp"' for k in "korvett dingi fregatt kaloz schooner kadett".split())+' };\n  const KORK = {')
i=s.index('.apt-film { position: relative;'); j=s.index('\n',i)
s=s[:i]+'''.apt-film { --kn: 6; position: relative; direction: ltr; overflow: hidden; padding: 14px 0 15px; background: linear-gradient(180deg, #0e3a72, #082448); box-shadow: inset 0 2px 0 #d4a13a, inset 0 12px 18px -10px rgba(0,0,0,.5); touch-action: pan-y; cursor: grab; container-type: inline-size; -webkit-user-select: none; user-select: none; } .apt-film:active { cursor: grabbing; }
.apt-film::after { content: ""; position: absolute; z-index: 2; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(8,36,72,.92), transparent 11%, transparent 89%, rgba(8,36,72,.92)); }
.apt-sav { display: flex; gap: 11px; width: max-content; will-change: transform; } .apt-sav button { flex: none; width: calc((100cqw - 5 * 11px) / var(--kn)); }'''+s[j:]
s=s.replace('.apt-film button { all: unset; cursor: pointer; position: relative;','.apt-film button { all: unset; box-sizing: border-box; cursor: pointer; position: relative; flex: none; width: calc((100cqw - 5 * 11px) / var(--kn));')
s=s.replace(' .apt-sav button { flex: none; width: calc((100cqw - 5 * 11px) / var(--kn)); }','')
r('opacity: .72; transition: opacity .3s; }','opacity: .66; transition: opacity .7s; }')
r('.apt-film button::after { content: ""; position: absolute; inset: 0; border-radius: 10px; box-shadow: inset 0 0 0 1px rgba(255,255,255,.4); }','.apt-film button::before, .apt-film button::after { content: ""; position: absolute; z-index: 1; inset: 0; border-radius: 10px; box-shadow: inset 0 0 0 1.500px rgba(230,196,120,.7); } .apt-film button::after { box-shadow: inset 0 0 0 4px #f7c04a, inset 0 0 14px 4px rgba(255,214,120,.45); opacity: 0; transition: opacity .7s; }')
r('.apt-film .on::after { box-shadow: inset 0 0 0 4px #f7c04a; }','.apt-film .on::after { opacity: 1; }')
r('.apt-film { grid-auto-columns: 29%; padding: 10px 12px 12px; }','.apt-film { --kn: 3.300; }')
m=s.index('@media (max-width: 1180px) and (min-width: 961px) { #apts .apt-body')
s=s[:m]+'''/* festett lap a sima fehér helyett (ChatGPT-akvarell), halvány hajórajzzal és aranyvonallal */
#apts .apt, #apts .apt:hover { background: #f6eedd; border-bottom: 6px solid var(--ac); box-shadow: 0 0 0 1.500px rgba(190,142,52,.55), 0 22px 50px rgba(20,32,42,.2); } #apts .apt-kor { margin-bottom: 0; }
#apts .apt-body { position: relative; isolation: isolate; overflow: hidden; background: #f6eedd url("img/kartya/lap.webp") 50% 100% / cover no-repeat; }
#apts .apt-body::before { content: ""; position: absolute; z-index: -1; inset: 11px; border: 1.500px solid rgba(190,142,52,.62); border-radius: 17px; box-shadow: inset 0 0 0 4px rgba(255,251,240,.4), inset 0 0 0 5px rgba(190,142,52,.28); pointer-events: none; }
#apts .apt-body::after { content: ""; position: absolute; z-index: -2; inset: 0; background: radial-gradient(90% 34% at 100% 0, color-mix(in srgb, var(--ac) 24%, transparent), transparent 75%); pointer-events: none; }
.apt-hajo { position: absolute; z-index: -1; right: 26px; top: 20px; width: 150px; height: 118px; object-fit: contain; object-position: 100% 50%; opacity: .92; filter: drop-shadow(0 3px 3px rgba(90,60,10,.25)); }
#apts .apt-body h3 { text-shadow: 0 1px 0 #fffaf0, 0 3px 6px rgba(120,84,20,.18); } #apts .apt-body h3 small { color: color-mix(in srgb, var(--ac) 72%, #0b2347); }
#apts .apt-meta span { background: linear-gradient(180deg, #fffaf0, #f3e4c2); box-shadow: inset 0 0 0 1.500px #cfa04a, inset 0 0 0 4px rgba(255,252,243,.75), 0 3px 7px rgba(120,84,20,.16); font-weight: 700; } #apts .apt-meta svg { color: #a87722; }
.apt-hely { padding-left: 14px; border-left: 4px solid var(--ac); font-weight: 700; }
.apt-erem { gap: 10px; } .apt-erem li { padding: 6px 10px 6px 6px; border-radius: 40px; background: linear-gradient(180deg, rgba(255,251,241,.94), rgba(245,230,196,.92)); box-shadow: inset 0 0 0 1.500px #cfa04a, 0 4px 9px rgba(90,64,16,.15); }
.apt-ar { justify-content: center; padding: 13px 18px 14px; border: 0; border-radius: 18px; background: linear-gradient(180deg, #123f7a, #0a2a55); box-shadow: inset 0 0 0 2px #d4a13a, inset 0 0 0 5px #0b2f5e, inset 0 0 0 6px rgba(230,196,120,.5), 0 8px 16px rgba(10,34,66,.28); } .apt-ar b { color: #ffe3a0; text-shadow: 0 2px 2px rgba(0,0,0,.45); } .apt-ar small { color: #f3e6c9; }
.apt-fel, .apt-ny { background: linear-gradient(180deg, #14437f, #0a2a55); color: #ffe3a0; box-shadow: inset 0 0 0 2px #d4a13a, 0 5px 12px rgba(0,0,0,.35); } .apt-szunet:hover { background: rgba(255,227,160,.18); } .apt-szunet:focus-visible { outline-color: #ffe3a0; } .apt-ny:hover { background: linear-gradient(180deg, #ffd873, #f0ac2f); color: #0b2347; }
.apts-ado { background: linear-gradient(180deg, #fffaf0, #f3e4c2); box-shadow: inset 0 0 0 1.500px #cfa04a, 0 5px 12px rgba(120,84,20,.16); }
'''+s[m:]
s=s.replace('#apts .apt-body h3 { font-size: 52px; }','#apts .apt-body h3 { font-size: 52px; } .apt-hajo { width: 126px; height: 108px; }').replace('#apts .apt-body h3 { font-size: 54px; }','#apts .apt-body h3 { font-size: 54px; } .apt-hajo { width: 118px; height: 104px; top: 22px; right: 22px; } #apts .apt-erem { gap: 9px 8px; } #apts .apt-erem li { padding: 5px; gap: 7px; font-size: 16px; } #apts .apt-erem img { width: 46px; height: 46px; } #apts .apt-body::before { inset: 7px; } .apt-ar { padding-inline: 12px; } [data-k="kadett"] .apt-ar b { font-size: 33px; }')
s=s.replace('@media (max-width: 374px) { .apt-erem li { font-size: 15.500px; gap: 7px; } .apt-erem img { width: 48px; height: 48px; } }','@media (max-width: 374px) { #apts .apt-erem li { font-size: 15px; gap: 5px; padding: 4px; } #apts .apt-erem img { width: 40px; height: 40px; } }')
open(p,'w',encoding='utf-8',newline='').write(s); print('ok')
