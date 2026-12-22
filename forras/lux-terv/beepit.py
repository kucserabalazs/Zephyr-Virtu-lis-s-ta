#!/usr/bin/env python3
"""Luxus arculat beépítése: python3 -I forras/lux-terv/beepit.py <uj mappa> (Balázs jóváhagyása előtt csak másolaton!)
A fejléchez, a nyitóképhez és a szakaszok rajzolt háttérképeihez nem nyúl."""
import os, re, shutil, sys
D = os.path.dirname(os.path.abspath(__file__)); U = sys.argv[1]; f = U + "/index.html"; s = open(f, encoding="utf-8").read()
def cs(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:110]); s = s.replace(a, b)
def ki(a, b, uj=""):   # az a-tól a b-ig (b nélkül) tartó részt cseréli
    global s
    i = s.index(a); j = s.index(b, i); s = s[:i] + uj + s[j:]
AP = "korvett dingi fregatt kaloz schooner kadett".split()
os.makedirs(U + "/img/lux", exist_ok=True)
for k in os.listdir(D + "/kepek"): shutil.copy(D + "/kepek/" + k, U + "/img/lux/" + k)
for k in os.listdir(D + "/fonts"): shutil.copy(D + "/fonts/" + k, U + "/fonts/" + k)
UR = {"cyrillic-ext": "U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F", "cyrillic": "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116",
      "vietnamese": "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB",
      "latin-ext": "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
      "latin": "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD"}
ff = "\n".join("@font-face{font-family:'Cormorant Garamond';font-style:%s;font-display:swap;font-weight:%s;src:url(fonts/cormorant-garamond-%s-%s-%s.woff2) format('woff2');unicode-range:%s;}" % (st, w, k, w, st, r) for w, st in ((500, "normal"), (600, "normal"), (700, "normal"), (500, "italic")) for k, r in UR.items())
css = "\n".join('[data-k="%s"] { --hajo: url("img/lux/hajo-%s.webp"); --artabla: url("img/lux/tabla-ar-%s.webp"); }' % (a, a, a) for a in AP)
i = s.index("/* ===== 2026-12-22 – Balázs által jóváhagyott"); j = s.index("</style>", i)
s = s[:j] + "</style>\n<style>\n" + ff + "\n" + open(D + "/lux.css", encoding="utf-8").read() + open(D + "/apartman.css", encoding="utf-8").read() + css + "\n" + s[j:]

# ---- apartmanok
cs('    <div class="apts" id="apts"></div>\n', '    <nav class="terv" id="terv" aria-label="Apartmanok"></nav>\n    <div class="apts" id="apts"></div>\n')
cs('color: "#f08a24", off: true,', 'color: "#f08a24", off: true, cover: "kadett-terasz", tud: ["Hálószoba", "Emeleti terasz"],')
ki('  const TUD = {', '  $("apts").innerHTML', r'''  /* áttekintő sor: hajó, név, férőhely, szint, ár – kattintásra a lakáshoz görget */
  const fosA = (a) => `${a.cap} fős ${esc(a.type)}`;
  $("terv").innerHTML = APTS.map((a) => `<a href="#lakas-${a.id}" data-k="${a.id}"><i class="hajo" aria-hidden="true"></i><b>${esc(a.name)}</b><span>${fosA(a)}</span><span>${esc(a.where)}</span>${a.off ? `<strong>Jelenleg nem kiadó</strong>` : `<strong data-ar="${a.id}" hidden><b></b></strong>`}</a>`).join("");
''')
ki('  $("apts").innerHTML', "  /* ---------------------------------------------------------------- szolgáltatások */", r'''  const EREM = (k, t) => `<li><img src="img/lux/erem-${k}.webp" alt="" width="200" height="200" loading="lazy"><span>${t}</span></li>`;
  const KNAGY = (p) => `src="${p.th.replace("-k.jpg", ".jpg")}" srcset="${p.th.replace("-k.jpg", ".jpg")} 1280w, ${p.src} 2560w" sizes="(max-width: 960px) 100vw, 860px"`;
  $("apts").innerHTML = APTS.map((a, n) => {
    const c = covI(a);
    return `${n ? `<div class="oszto" aria-hidden="true"><i></i></div>` : ""}
    <article class="lak" id="lakas-${a.id}" data-k="${a.id}">
      <div class="lak-bal">
        <div class="lak-szin">
          <button type="button" class="lak-fo" data-gal="${a.id}" data-i="${c}" aria-label="${esc(a.name)} – képek megnézése"><img ${KNAGY(a.pics[c])} alt="${esc(a.name)} apartman – ${esc(a.pics[c].cap)}" loading="lazy"></button>
          <div class="lak-fel"><button type="button" class="lak-szunet" aria-label="Lejátszás vagy szünet"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="sz" d="M7 5h3.600v14H7zM13.400 5H17v14h-3.600z"/><path class="le" d="M8 5v14l11-7z"/></svg></button><span>${esc(a.pics[c].cap)}</span></div>
          ${!a.off && APT_ORB[a.id] ? `<a class="apt-orb" href="${tourUrl(APT_ORB[a.id])}" aria-label="${esc(a.name)} – körülnézek 360°-ban" title="Körülnézek 360°-ban"><span class="apt-orb-in" style="background-image:url('../virtualis-seta/img/${APT_ORB[a.id]}-g.jpg')"></span><span class="apt-orb-gl"></span><i class="gyuru" aria-hidden="true"></i><em>360°</em></a>` : ""}
        </div>
        <div class="lak-sor">
          <button type="button" class="lak-nyil bal" aria-label="Előző kép"><img src="img/lux/nyil-bal.webp" alt="" width="128" height="130"></button>
          <div class="lak-film">${a.pics.map((p, i) => `<button type="button" data-n="${i}"${i === c ? ` class="on" aria-current="true"` : ""} aria-label="${esc(a.name)} – ${esc(p.cap)}"><span class="kk"><img src="${p.th}" alt="" loading="lazy"></span><em>${esc(p.cap)}</em></button>`).join("")}</div>
          <button type="button" class="lak-nyil jobb" aria-label="Következő kép"><img src="img/lux/nyil-jobb.webp" alt="" width="128" height="130"></button>
        </div>
      </div>
      <div class="lak-jobb">
        <i class="hajo" aria-hidden="true"></i>
        <h3 class="lak-nev"><span>${esc(a.name)}</span></h3>
        <p class="lak-tip"><b>${fosA(a)}</b><span>${esc(a.where)}</span></p>
        <ul class="lak-erem">${EREM("agy", a.tud[0]) + EREM("terasz", a.tud[1]) + EREM("klima", "Klíma") + EREM("parkolo", "Parkoló")}</ul>
        ${a.off ? `<div class="apt-ar off"><b>Jelenleg nem kiadó</b></div>` : `<div class="apt-ar" data-ar="${a.id}" hidden><b></b><small>/ éj</small></div>
        <button type="button" class="lak-fogl" data-book="${a.id}"><svg aria-hidden="true"><use href="#i-cal"/></svg><span>Foglalás</span></button>`}
        <div class="lak-ket">${a.off ? "" : `<a class="lak-kek" href="${tourUrl(a.entry)}"><svg aria-hidden="true"><use href="#i-360"/></svg><span>Virtuális séta</span></a>`}
          <button type="button" class="lak-kek" data-gal="${a.id}"><svg aria-hidden="true"><use href="#i-photo"/></svg><span>Képek</span></button></div>
        <a class="lak-inv" href="${invHref(a.id)}">Mi van az apartmanban? ›</a>
      </div>
    </article>`; }).join("");
  /* a nagy kép magától vált (5 mp), az alsó képsor vele lép; szünetel: szünet gombra, az alsó soron tartott egérre, ha nem látszik, vagy csökkentett mozgásnál */
  { const nyugi = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll(".lak").forEach((l) => {
      const a = APTS.find((x) => x.id === l.dataset.k), fo = l.querySelector(".lak-fo"), sor = l.querySelector(".lak-film"), kis = [...sor.children], fel = l.querySelector(".lak-fel span"), sz = l.querySelector(".lak-szunet");
      let i = covI(a), lat = false, all = nyugi, tart = false, t = 0, kul = 0;
      const all_ = () => l.classList.toggle("all", all);
      const mutat = (n) => {
        i = (n + a.pics.length) % a.pics.length; const p = a.pics[i], en = ++kul, k = new Image();
        k.alt = a.name + " apartman – " + p.cap; k.sizes = "(max-width: 960px) 100vw, 860px"; k.srcset = p.th.replace("-k.jpg", ".jpg") + " 1280w, " + p.src + " 2560w"; k.src = p.th.replace("-k.jpg", ".jpg");
        const kesz = () => { if (en !== kul) return; const regi = [...fo.children]; k.className = "uj"; fo.append(k); fo.dataset.i = i; setTimeout(() => regi.forEach((r) => r.remove()), nyugi ? 0 : 1500);
          fel.textContent = p.cap; kis.forEach((b, x) => { b.classList.toggle("on", x === i); x === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); }); gorget(true); };
        (k.decode ? k.decode() : Promise.resolve()).then(kesz, kesz);
      };
      const gorget = (s) => { const b = kis[i]; sor.scrollTo({ left: b.offsetLeft - (sor.clientWidth - b.offsetWidth) / 2, behavior: s && !nyugi ? "smooth" : "auto" }); };
      const ora = () => { clearInterval(t); t = setInterval(() => { if (lat && !all && !tart && !document.hidden && !/(^| )(lb|zfb)-lock( |$)/.test(document.documentElement.className)) mutat(i + 1); }, 5000); };
      kis.forEach((b, x) => b.addEventListener("click", () => { mutat(x); ora(); }));
      l.querySelector(".bal").addEventListener("click", () => { mutat(i - 1); ora(); }); l.querySelector(".jobb").addEventListener("click", () => { mutat(i + 1); ora(); });
      sz.addEventListener("click", () => { all = !all; all_(); if (!all) mutat(i + 1); ora(); });
      sor.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") tart = true; }); sor.addEventListener("pointerleave", () => { tart = false; });
      new IntersectionObserver((e) => { lat = e[0].isIntersecting; l.classList.toggle("lat", lat); }, { threshold: .4 }).observe(l.querySelector(".lak-szin"));
      let x0 = null; fo.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true }); fo.addEventListener("touchend", (e) => { if (x0 == null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 45) { mutat(i + (d < 0 ? 1 : -1)); ora(); } }, { passive: true });
      all_(); requestAnimationFrame(() => gorget(false)); ora();
    }); }
  $("terv").addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; const l = document.getElementById(a.getAttribute("href").slice(1)); if (!l) return; e.preventDefault(); l.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });

''')
cs('const e = document.querySelector(\'[data-ar="\' + a.id + \'"]\'); if (e && a.price) {', 'if (a.price) document.querySelectorAll(\'[data-ar="\' + a.id + \'"]\').forEach((e) => {')
cs('" Ft-tól"; e.hidden = false; } });', '" Ft-tól"; e.hidden = false; }); });')
cs('openLb(a.name + " apartman", a.pics, +g.dataset.i || 0, a.id)', 'openLb(a.name + " apartman", a.pics, +g.dataset.i || 0, a.off ? "" : a.id)')
cs('querySelectorAll(".sec-head, .apt")', 'querySelectorAll(".sec-head")'); cs('querySelectorAll(".apt, .svc, .sight,', 'querySelectorAll(".lak, .terv, .sight,')

# élő körkép a sétabemutatóban: a saját napozóstég 360°-os felvétele lassan körbefordul
i = s.index('      <div class="tb-img">'); j = s.index('\n', i); s = s[:i] + '      <div class="tb-img"><i class="tb-kor" aria-hidden="true"></i><span class="tb-hol">Napozóstég</span></div>' + s[j:]

# ---- szolgáltatások: négy nyíló képtábla
ki('  $("svcs").innerHTML', "  /* ---------------------------------------------------------------- galéria */", r'''  const SVC_KEP = { kerekpar: "img/szolg/kerekpar0.jpg", sup: "img/szolg/szolg-sup-naplemente-xl.jpg", grill: "img/szolg/grill1.jpg", steg: "img/szolg/steg2.jpg" };
  $("svcs").innerHTML = SERVICES.map((s, n) => `<article class="svc${n ? "" : " on"}" id="szolg-${s.id}">
      <div class="svc-kep"><img src="${SVC_KEP[s.id]}" alt="${esc(s.title)}" loading="lazy"></div>
      <button type="button" class="svc-zar" aria-expanded="${!n}">${esc(s.title)}</button>
      <div class="svc-txt">
        ${s.free ? `<span class="free">Ingyenes</span>` : ""}
        <h3>${esc(s.title)}<small>${esc(s.sub)}</small></h3>
        <p>${esc(s.text)}</p>
        <ul>${s.list.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
        <div class="svc-gomb">
          <button type="button" class="btn btn-gold" data-svc="${s.id}" data-i="0"><svg><use href="#i-photo"/></svg>Képek${s.media.some((x) => x.video) ? " és videó" : ""}</button>
          <a class="btn btn-seta" href="${tourUrl(s.scene)}"><svg><use href="#i-360"/></svg>Megnézem a sétában</a>
        </div>
      </div></article>`).join("");
  { const T = [...$("svcs").children], nyit = (x) => T.forEach((t) => { t.classList.toggle("on", t === x); t.querySelector(".svc-zar").setAttribute("aria-expanded", String(t === x)); });
    T.forEach((t) => t.querySelector(".svc-zar").addEventListener("click", () => nyit(t)));
    const cim = () => { const t = T.find((x) => "#" + x.id === location.hash); if (t) nyit(t); }; addEventListener("hashchange", cim); cim(); }

''')
open(f, "w", encoding="utf-8").write(s); print("kész", len(s))
