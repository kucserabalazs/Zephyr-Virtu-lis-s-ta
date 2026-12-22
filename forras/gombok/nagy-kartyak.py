import re,hashlib
p='weboldal/foglalas/zephyr-foglalo.js'; s=open(p,encoding='utf-8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
r('4 fős családi apartman · Emeleti apartman','4 fős családi apartman · Emelet')
r('  window.ZephyrBooking = { open,','''  /* „…-tól” árak az apartmankártyákhoz; hiba esetén a kártyán nincs ár */
  async function arak() { if (!cfg) { const c = await api("/config").catch(() => null); if (c && Array.isArray(c.apartments)) cfg = cfg || c; else if (!apiBase()) return demoConfig(); } return cfg; }
  window.ZephyrBooking = { arak, open,''')
open(p,'w',encoding='utf-8').write(s); H=hashlib.md5(s.encode()).hexdigest()[:10]
p='weboldal/uj/index.html'; s=open(p,encoding='utf-8',newline='').read()
s=re.sub(r'zephyr-foglalo\.js\?v=[0-9a-f]{10}','zephyr-foglalo.js?v='+H,s)
T=dict(korvett=("Hálószoba","Saját terasz"),dingi=("Szoba","Fedett terasz"),fregatt=("Hálószoba","Erkély"),kaloz=("Szoba","Emeleti terasz"),schooner=("Hálószoba","Fedett terasz"),kadett=("Hálószoba","Emeleti terasz"))
for k,(a,b) in T.items():
    s,n=re.subn(r'(\{ id: "%s", no: \d, name: "[^"]+", type: "[^"]+", cap: \d, where: "[^"]+",)'%k,r'\1 tud: ["%s", "%s"],'%(a,b),s); assert n==1,k
i=s.index('  $("apts").innerHTML = APTS.map'); j=s.index('  /* ---------------------------------------------------------------- szolgáltatások */',i)
s=s[:i]+r'''  /* 2026-12-23 (Balázs): nagy, széles apartmankártyák – érmés felszereltség, magától váltó képek, ár */
  const EREMK = { agy: "img/kartya/erem-agy.webp", kanape: "img/kartya/erem-kanape.webp", terasz: "img/kartya/erem-terasz.webp", klima: "img/kartya/erem-klima.webp", parkolo: "img/kartya/erem-parkolo.webp" };
  const KORK = { korvett: "img/korkep/korvett.webp", dingi: "img/korkep/dingi.webp", fregatt: "img/korkep/fregatt.webp", kaloz: "img/korkep/kaloz.webp", schooner: "img/korkep/schooner.webp" };
  const EREM = (k, t) => `<li><img src="${EREMK[k]}" alt="" width="120" height="120" loading="lazy"><span>${t}</span></li>`;
  const HELY = { korvett: "Nappali · Konyha és étkező · Hálószoba · Fürdőszoba · Saját terasz", dingi: "Szoba · Konyhasarok · Reggelizősarok · Fürdőszoba · Előtér · Fedett terasz", fregatt: "Nappali · Konyha és étkező · Hálószoba · Fürdőszoba · Erkély", kaloz: "Szoba · Konyhasarok · Fürdőszoba · Emeleti terasz", schooner: "Nappali · Konyha · Étkező · Hálószoba · Fürdőszoba · Fedett terasz", kadett: "Nappali · Konyha · Étkező · Hálószoba · Fürdőszoba · Emeleti terasz" };
  const leltar = (id) => (PREVIEW ? TOUR_PREVIEW : TOUR) + "#leltar-" + id;
  const KEPN = (p) => p.th.replace("-k.jpg", ".jpg");
  $("apts").innerHTML = APTS.map((a) => `
    <article class="apt" data-k="${a.id}" style="--ac:${a.color}">
      <div class="apt-bal">
        <div class="apt-szin">
          <button type="button" class="apt-img" data-gal="${a.id}" data-i="0" aria-label="${esc(a.name)} – képek megnézése"><img src="${KEPN(a.pics[0])}" alt="${esc(a.name)} apartman – ${esc(a.pics[0].cap)}" loading="lazy"></button>
          ${!a.off && APT_ORB[a.id] ? `<a class="apt-orb" href="${tourUrl(APT_ORB[a.id])}" aria-label="${esc(a.name)} – körülnézek 360°-ban" title="Körülnézek 360°-ban"><span class="apt-orb-in" style="background-image:url('../virtualis-seta/img/${APT_ORB[a.id]}-g.jpg')"></span><span class="apt-orb-gl"></span><em>360°</em></a>` : ""}
          <span class="apt-flag" aria-hidden="true">${a.no}</span>
          <div class="apt-fel"><button type="button" class="apt-szunet" aria-label="Lejátszás vagy szünet"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="sz" d="M7 5h3.600v14H7zM13.400 5H17v14h-3.600z"/><path class="le" d="M8 5v14l11-7z"/></svg></button><span>${esc(a.pics[0].cap)}</span></div>
          <button type="button" class="apt-ny bal" aria-label="Előző kép"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
          <button type="button" class="apt-ny jobb" aria-label="Következő kép"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
        <div class="apt-film">${a.pics.map((p, i) => `<button type="button"${i ? "" : ` class="on" aria-current="true"`} aria-label="${esc(a.name)} – ${esc(p.cap)}"><img src="${p.th}" alt="" loading="lazy"></button>`).join("")}</div>
      </div>
      <div class="apt-body">
        <h3>${esc(a.name)} <small>${a.no}. apartman</small></h3>
        <div class="apt-meta"><span><svg><use href="#i-users"/></svg>${a.cap} fős ${esc(a.type)}</span><span><svg><use href="#i-pin"/></svg>${esc(a.where)}</span></div>
        <p class="apt-hely">${HELY[a.id]}</p>
        <ul class="apt-erem">${EREM(a.cap === 2 ? "kanape" : "agy", a.tud[0]) + EREM("terasz", a.tud[1]) + EREM("klima", "Klíma") + EREM("parkolo", "Parkoló")}</ul>
        ${a.off ? `<div class="apt-ar"><b>Jelenleg nem kiadó</b></div>` : `<div class="apt-ar" data-ar="${a.id}" hidden><b></b><small>/ éj</small></div>`}
        <div class="apt-acts">${a.off ? "" : `
          <button type="button" class="apt-g g-foglalas" data-book="${a.id}"><span>Foglalás</span></button>
          <a class="apt-g g-seta" href="${tourUrl(a.entry)}"><span>Virtuális séta</span></a>`}
          <button type="button" class="apt-g g-kepek" data-gal="${a.id}"><span>Képek</span></button>
          <a class="apt-g g-jegyzek" href="${leltar(a.id)}"><span>Felszerelési jegyzék</span></a></div>
      </div>
      ${!a.off && APT_ORB[a.id] ? `<a class="apt-kor" href="${tourUrl(APT_ORB[a.id])}" aria-label="${esc(a.name)} – körülnézek 360°-ban"><i style="background-image:url('${KORK[a.id]}')"></i><b>Virtuális séta</b><span>Megnézem 360°-ban</span><em><svg><use href="#i-360"/></svg></em></a>` : ""}
    </article>`).join("");
  /* a nagy kép 5 másodpercenként magától vált, az alsó képsor vele lép */
  { const nyugi = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll(".apt").forEach((l) => {
      const a = APTS.find((x) => x.id === l.dataset.k), fo = l.querySelector(".apt-img"), sor = l.querySelector(".apt-film"), kis = [...sor.children], fel = l.querySelector(".apt-fel span");
      let i = 0, lat = false, all = nyugi, t = 0, kul = 0, x0 = null, huz = false;
      const mutat = (n) => {
        i = (n + a.pics.length) % a.pics.length; const p = a.pics[i], cel = i, en = ++kul, k = new Image(); k.alt = a.name + " apartman – " + p.cap; k.src = KEPN(p);
        k.decode().then(() => { if (en !== kul) return; const regi = [...fo.children]; k.className = "uj"; fo.append(k); fo.dataset.i = cel; setTimeout(() => regi.forEach((r) => r.remove()), nyugi ? 0 : 1200);
          fel.textContent = p.cap; kis.forEach((b, x) => { b.classList.toggle("on", x === cel); x === cel ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); });
          const b = kis[cel]; sor.scrollTo({ left: b.offsetLeft - (sor.clientWidth - b.offsetWidth) / 2, behavior: nyugi ? "auto" : "smooth" }); }, () => {});
      };
      const ora = () => { clearInterval(t); t = setInterval(() => { if (lat && !all && !document.hidden && !/(^| )(lb|zfb)-lock( |$)/.test(document.documentElement.className)) mutat(i + 1); }, 5000); };
      const kezi = (n) => { mutat(n); ora(); };
      kis.forEach((b, x) => b.addEventListener("click", () => kezi(x)));
      l.querySelector(".apt-ny.bal").addEventListener("click", () => kezi(i - 1)); l.querySelector(".apt-ny.jobb").addEventListener("click", () => kezi(i + 1));
      l.querySelector(".apt-szunet").addEventListener("click", () => { all = !all; l.classList.toggle("all", all); if (!all) kezi(i + 1); });
      fo.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      fo.addEventListener("touchend", (e) => { const d = e.changedTouches[0].clientX - x0; huz = Math.abs(d) > 45; if (huz) kezi(i + (d < 0 ? 1 : -1)); }, { passive: true });
      fo.addEventListener("click", (e) => { if (huz) { huz = false; e.stopPropagation(); } });
      new IntersectionObserver((e) => { lat = e[0].isIntersecting; }, { threshold: .4 }).observe(l.querySelector(".apt-szin"));
      l.classList.toggle("all", all); ora();
    }); }

'''+s[j:]
r('openLb(a.name + " apartman", a.pics, 0, a.id)','openLb(a.name + " apartman", a.pics, +g.dataset.i || 0, a.off ? "" : a.id)')
r('where: "Földszinti apartman"','where: "Földszint"',3); r('where: "Emeleti apartman"','where: "Emelet"',3)
r('    <div class="apts" id="apts"></div>\n','    <div class="apts" id="apts"></div>\n    <p class="apts-ado" id="aptsAdo" hidden>Az árhoz 18 év felett 600 Ft/fő/éj idegenforgalmi adó jön.</p>\n')
r('<script src="../foglalas/zephyr-foglalo.js?v=%s"></script>'%H,'''<script src="../foglalas/zephyr-foglalo.js?v=%s"></script>
<script>/* árak az apartmankártyákon – ugyanabból a forrásból, mint a foglalóban */
(function () { const B = window.ZephyrBooking; if (!B || !B.arak) return;
  B.arak().then((c) => { if (!c) return; c.apartments.forEach((a) => { const e = document.querySelector('[data-ar="' + a.id + '"]'); if (e && a.price) { e.querySelector("b").textContent = String(a.price).replace(/\\B(?=(\\d{3})+$)/g, "\\u00a0") + " Ft-tól"; e.hidden = false; } });
    if (c.tax) { const p = document.getElementById("aptsAdo"); p.textContent = "Az árhoz 18 év felett " + c.tax + " Ft/fő/éj idegenforgalmi adó jön."; p.hidden = false; } }, () => {});
})();</script>'''%H)
# régi, kis kártyához tartozó szabályok ki
s=re.sub(r'\.apt\.off [^\n]*\n|\.apt-badge \{[^\n]*\n|\.apt-cnt[^\n]*\n|\.apt-ph[^\n]*\n','',s)
css='''/* ===== 2026-12-23 (Balázs): nagy apartmankártyák – ugyanaz a stílus, széles elrendezés ===== */
#apts { grid-template-columns: minmax(0, 1fr); gap: 46px; }
#apts .apt { grid-template: none; grid-template-columns: minmax(0, 1.42fr) minmax(0, 1fr); border-radius: 26px; box-shadow: 0 2px 0 var(--line), 0 22px 50px rgba(20,32,42,.16), inset 0 -6px 0 var(--ac); }
#apts .apt:hover { transform: none; box-shadow: 0 2px 0 var(--line), 0 28px 60px rgba(20,32,42,.22), inset 0 -6px 0 var(--ac); }
.apt-bal { min-width: 0; display: flex; flex-direction: column; background: var(--sea); }
.apt-szin { position: relative; flex: 1 1 auto; min-height: 440px; overflow: hidden; }
#apts .apt-img { position: absolute; inset: 0; aspect-ratio: auto; cursor: zoom-in; } #apts .apt-img:focus-visible { outline: 4px solid #ffd978; outline-offset: -6px; }
#apts .apt-img img { position: absolute; inset: 0; transition: none; animation: aptNagy 7s linear both; } #apts .apt:hover .apt-img img { transform: none; } #apts .apt-img img.uj { animation: aptBe 1.1s ease both, aptNagy 7s linear both; }
#apts .apt-img::after { z-index: 1; background: linear-gradient(180deg, transparent 62%, rgba(7,29,56,.62)); }
@keyframes aptBe { from { opacity: 0; } to { opacity: 1; } } @keyframes aptNagy { from { transform: scale(1); } to { transform: scale(1.05); } }
#apts .apt-flag { left: 26px; z-index: 2; width: 62px; padding: 15px 0 21px; font-size: 34px; }
#apts .apt-orb { top: 20px; right: 20px; width: 140px; height: 140px; } #apts .apt-orb em { font-size: 16px; padding: 5px 13px; bottom: -14px; }
.apt-fel { position: absolute; z-index: 2; left: 20px; bottom: 18px; max-width: calc(100% - 170px); display: flex; align-items: center; gap: 4px; padding: 4px 20px 4px 5px; border-radius: 999px; background: rgba(255,255,255,.94); color: var(--sea); font: 800 17px/1.2 var(--body); box-shadow: 0 4px 12px rgba(0,0,0,.25); }
.apt-szunet { all: unset; cursor: pointer; flex: none; width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; } .apt-szunet svg { width: 22px; height: 22px; } .apt-szunet:hover { background: rgba(11,47,94,.1); } .apt-szunet:focus-visible { outline: 3px solid var(--sea); } .apt-szunet .le, .apt.all .apt-szunet .sz { display: none; } .apt.all .apt-szunet .le { display: block; }
.apt-ny { all: unset; cursor: pointer; position: absolute; z-index: 2; bottom: 18px; right: 20px; width: 50px; height: 50px; display: grid; place-items: center; border-radius: 50%; background: rgba(255,255,255,.94); color: var(--sea); box-shadow: 0 4px 12px rgba(0,0,0,.25); transition: background .2s, color .2s; } .apt-ny.bal { right: 80px; } .apt-ny svg { width: 26px; height: 26px; } .apt-ny:hover { background: var(--sea); color: #fff; } .apt-ny:focus-visible { outline: 3px solid #ffd978; outline-offset: 2px; }
.apt-film { position: relative; direction: ltr; display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 5 * 9px) / 6); gap: 9px; padding: 12px 14px 14px; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; } .apt-film::-webkit-scrollbar { display: none; }
.apt-film button { all: unset; cursor: pointer; position: relative; aspect-ratio: 3 / 2; border-radius: 10px; overflow: hidden; opacity: .72; transition: opacity .3s; } .apt-film img { display: block; width: 100%; height: 100%; object-fit: cover; }
.apt-film button::after { content: ""; position: absolute; inset: 0; border-radius: 10px; box-shadow: inset 0 0 0 1px rgba(255,255,255,.4); } .apt-film button:hover { opacity: 1; } .apt-film .on { opacity: 1; } .apt-film .on::after { box-shadow: inset 0 0 0 4px #f7c04a; } .apt-film button:focus-visible { outline: 3px solid #fff; outline-offset: 1px; opacity: 1; }
#apts .apt-body { padding: 28px 32px 30px; grid-template-rows: none; align-content: space-between; gap: 17px; }
#apts .apt-body h3 { font-size: 62px; line-height: .9; gap: 11px; } #apts .apt-body h3 small { font-size: 18px; }
#apts .apt-meta { flex-direction: row; flex-wrap: wrap; gap: 9px; } #apts .apt-meta span { max-width: 100%; white-space: normal; box-sizing: border-box; font-size: 17px; padding: 8px 15px 8px 11px; gap: 9px; color: var(--ink); } #apts .apt-meta svg { width: 21px; height: 21px; }
.apt-hely { margin: 0; font: 600 17px/1.5 var(--body); color: var(--ink); text-wrap: pretty; }
/* élő 360°-os sáv: a lakás saját gömbfotója lassan körbefordul */
.apt-kor { grid-column: 1 / -1; position: relative; display: grid; align-content: center; justify-items: start; gap: 9px; height: 168px; margin-bottom: 6px; padding: 0 130px 0 34px; overflow: hidden; color: #fff; text-decoration: none; background: var(--sea); }
.apt-kor i { position: absolute; top: 0; left: 0; height: 100%; aspect-ratio: 13.890 / 1; background-size: 50% 100%; background-repeat: repeat-x; animation: aptKor 70s linear infinite; } @keyframes aptKor { to { transform: translateX(-50%); } } .apt-kor:hover i { animation-duration: 70s; filter: brightness(1.08); }
.apt-kor::before { content: ""; position: absolute; z-index: 1; inset: 0; background: linear-gradient(90deg, rgba(7,29,56,.9), rgba(7,29,56,.72) 30%, rgba(7,29,56,0) 58%); } .apt-kor b, .apt-kor span, .apt-kor em { position: relative; z-index: 2; }
.apt-kor b { font: 900 42px/.95 var(--display); text-transform: uppercase; letter-spacing: .02em; } .apt-kor span { font: 700 18px/1.2 var(--body); color: #ffd978; }
.apt-kor em { position: absolute; right: 32px; top: 50%; width: 76px; height: 76px; margin-top: -38px; display: grid; place-items: center; border-radius: 50%; background: linear-gradient(180deg, #ffd873, #f0ac2f); color: var(--sea); box-shadow: 0 6px 16px rgba(0,0,0,.4); transition: transform .25s; } .apt-kor em svg { width: 42px; height: 42px; } .apt-kor:hover em { transform: scale(1.1); } .apt-kor:focus-visible { outline: 4px solid #ffd978; outline-offset: -5px; }
.apt-erem { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px; } .apt-erem li { display: flex; align-items: center; gap: 12px; min-width: 0; font: 800 17px/1.2 var(--body); color: var(--sea); } .apt-erem span { min-width: 0; hyphens: auto; } .apt-erem img { flex: none; width: 62px; height: 62px; filter: drop-shadow(0 4px 5px rgba(20,32,42,.32)); }
.apt-ar { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 9px; padding-top: 18px; border-top: 1px dashed rgba(201,162,90,.6); } .apt-ar[hidden] { display: none; } .apt-ar b { font: 900 42px/1 var(--display); letter-spacing: .01em; color: var(--sea); } .apt-ar small { font: 700 19px/1 var(--body); color: var(--ink-2); }
#apts .apt-acts { display: grid; grid-template-columns: minmax(0, 1fr); gap: 9px; padding-top: 0; border-top: 0; margin: 0; }
/* a ChatGPT-vel rajzolt gombok: a bal vég a rajz, a közepe nyúlik, a felirat élő szöveg */
.apt-g { all: unset; --h: 56px; box-sizing: border-box; cursor: pointer; position: relative; isolation: isolate; height: var(--h); display: grid; align-items: center; padding: 0 calc(var(--h) * .3) 2px calc(var(--h) * 1.8); font: 800 20px/1.12 var(--body); color: #fff; text-shadow: 0 1px 3px rgba(0,0,0,.55); transition: transform .2s, filter .2s; }
.apt-g::before { content: ""; position: absolute; z-index: -1; inset: 0; border: 0 solid transparent; border-image: var(--g) 0 87 0 264 fill / 0 calc(var(--h) * .5437) 0 calc(var(--h) * 1.65) stretch; filter: drop-shadow(0 5px 6px rgba(20,32,42,.3)); pointer-events: none; }
.apt-g span { min-width: 0; hyphens: auto; overflow-wrap: break-word; } .apt-g:hover { transform: translateY(-3px); filter: brightness(1.07) saturate(1.05); } .apt-g:active { transform: translateY(1px); } .apt-g:focus-visible { outline: 3px solid var(--sea); outline-offset: 3px; border-radius: 99px; }
.g-foglalas { --g: url("img/gomb/foglalas.webp"); --h: 74px; font-size: 27px; color: #0b2347; text-shadow: 0 1px 0 rgba(255,240,180,.8); } .g-seta { --g: url("img/gomb/seta.webp"); --h: 62px; font-size: 22px; } .g-kepek { --g: url("img/gomb/kepek.webp"); } .g-jegyzek { --g: url("img/gomb/jegyzek.webp"); color: #0b2347; text-shadow: 0 1px 0 #fff; }
.apts-ado { width: fit-content; max-width: 100%; margin: 26px auto 0; padding: 10px 20px; border-radius: 22px; background: rgba(255,255,255,.9); font-size: 16px; font-weight: 600; text-align: center; color: var(--ink); } .apts-ado[hidden] { display: none; }
@media (max-width: 1180px) and (min-width: 961px) { #apts .apt-body { padding: 26px 24px 32px; } #apts .apt-body h3 { font-size: 52px; } .apt-erem img { width: 54px; height: 54px; } .apt-erem li { font-size: 16px; gap: 9px; } .apt-ar b { font-size: 36px; } #apts .apt-meta span { font-size: 16.500px; } #apts .apt-orb { width: 118px; height: 118px; } }
@media (max-width: 960px) { #apts .apt { grid-template-columns: minmax(0, 1fr); } .apt-szin { flex: none; min-height: 0; aspect-ratio: 3 / 2; } .apt-erem { grid-template-columns: repeat(4, minmax(0, 1fr)); } .apt-erem li { flex-direction: column; text-align: center; gap: 8px; } }
/* ===== TELEFON (≤700 px) – KÜLÖN SZABÁLYCSOPORT ===== */
@media (max-width: 700px) { #apts { gap: 34px; } .apt-szin { aspect-ratio: 1.12; } .apt-kor { height: 150px; padding: 0 88px 0 20px; } .apt-kor b { font-size: 29px; } .apt-kor em { right: 16px; width: 62px; height: 62px; margin-top: -31px; } .apt-kor em svg { width: 34px; height: 34px; } .apt-kor::before { background: linear-gradient(90deg, rgba(7,29,56,.86), rgba(7,29,56,.55) 65%, rgba(7,29,56,.1)); } #apts .apt-flag { left: 16px; width: 52px; font-size: 28px; padding: 12px 0 18px; } #apts .apt-orb { width: 104px; height: 104px; top: 14px; right: 14px; } .apt-fel { left: 12px; bottom: 12px; max-width: calc(100% - 134px); font-size: 16px; padding-right: 15px; } .apt-ny { right: 12px; bottom: 12px; width: 48px; height: 48px; } .apt-ny.bal { right: 66px; }
  .apt-film { grid-auto-columns: 29%; padding: 10px 12px 12px; } #apts .apt-body { padding: 24px 20px 30px; } #apts .apt-body h3 { font-size: 54px; } #apts .apt-meta span { font-size: 17.500px; } .apt-erem { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 8px; } .apt-erem li { flex-direction: row; text-align: start; gap: 10px; font-size: 17px; } .apt-erem img { width: 56px; height: 56px; } .apt-ar b { font-size: 40px; } }
@media (max-width: 374px) { .apt-erem li { font-size: 15.500px; gap: 7px; } .apt-erem img { width: 48px; height: 48px; } }
@media (prefers-reduced-motion: reduce) { #apts .apt-img img, #apts .apt-img img.uj, .apt-kor i { animation: none; } }
'''
m=s.index('.apt-orb:hover .apt-orb-in'); j=s.index('</style>',m); s=s[:j]+css+s[j:]
open(p,'w',encoding='utf-8',newline='').write(s); print('ok')
