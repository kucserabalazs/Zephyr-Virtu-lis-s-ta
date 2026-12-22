#!/usr/bin/env python3
"""Luxus arculat beépítése: python3 -I forras/lux-terv/beepit.py <uj mappa> (Balázs jóváhagyása előtt csak másolaton!)
A fejléchez és a nyitóképhez nem nyúl."""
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
ff = "\n".join("@font-face{font-family:'Cormorant Garamond';font-style:%s;font-display:swap;font-weight:%s;src:url(fonts/cormorant-garamond-%s-%s-%s.woff2) format('woff2');unicode-range:%s;}" % (st, w, k, w, st, r) for w, st in ((500, "normal"), (600, "normal"), (500, "italic")) for k, r in UR.items())
css = "\n".join('[data-k="%s"] { --hajo: url("img/lux/hajo-%s.webp"); }' % (a, a) for a in AP)
i = s.index("/* ===== 2026-12-22 – Balázs által jóváhagyott"); j = s.index("</style>", i)
s = s[:j] + "</style>\n<style>\n" + ff + "\n" + open(D + "/lux.css", encoding="utf-8").read() + css + "\n" + s[j:]

# ---- a régi, rajzolt szakaszhátterek kikerülnek a kódból
for nev in ("apt", "szolg", "rend", "szep", "bizt", "kapcs"):
    i = s.index('<div class="sbg sbg-%s"' % nev); k = i; m = 0
    for t in re.finditer(r"<(/?)div\b", s[i:]):
        m += -1 if t.group(1) else 1
        if m == 0: k = i + s[i + t.start():].index(">") + 1 + t.start(); break
    s = s[:i].rstrip(" ") + s[k:].lstrip("\n")
s = re.sub(r'  <svg class="compass-wm"[^\n]*\n', "", s)

# ---- apartmanok
cs('    <div class="apts" id="apts"></div>\n', '    <nav class="terv" id="terv" aria-label="Apartmanok"></nav>\n    <div class="apts" id="apts"></div>\n')
cs('color: "#f08a24", off: true,', 'color: "#f08a24", off: true, cover: "kadett-terasz", tud: ["Hálószoba", "Emeleti terasz"],')
ki("  const TUD = {", '  $("apts").innerHTML', r'''  const TUD = { u: '<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20c.4-3.8 2.8-6 6.2-6s5.8 2.2 6.2 6M15.4 4.9a3.4 3.4 0 0 1 0 6.3M17.6 14.4c2.100.8 3.4 2.700 3.600 5.600"/>', f: '<path d="M12 21.200s6.600-6 6.600-11.200a6.600 6.600 0 0 0-13.200 0c0 5.200 6.600 11.200 6.600 11.200z"/><circle cx="12" cy="10" r="2.400"/>',
    h: '<path d="M3 19v-9M3 15h18v4M21 15v-2a3 3 0 0 0-3-3H9v5"/><circle cx="6" cy="11.6" r="1.6"/>', t: '<path d="M6.500 11h11M12 11v8M9.500 19h5M3 7l1.300 7h2.900M4.300 14l-.8 5M7.200 14l.8 5M21 7l-1.300 7h-2.900M19.700 14l.8 5M16.800 14l-.8 5"/>',
    k: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.800 4.600 12 6.800l2.200-2.200M9.800 19.400 12 17.200l2.200 2.200"/>', p: '<rect x="4" y="3.5" width="16" height="17"/><path d="M10 17V7.5h3a2.8 2.8 0 0 1 0 5.6h-3"/>' };
  const tudS = (k, t) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TUD[k]}</svg><span>${t}</span></li>`;
  /* áttekintő sor: hajó, név, férőhely, ár – kattintásra a lakáshoz görget */
  $("terv").innerHTML = APTS.map((a) => `<a href="#lakas-${a.id}" data-k="${a.id}"><i class="hajo" aria-hidden="true"></i><b>${esc(a.name)}</b><span>legfeljebb ${a.cap} fő</span>${a.off ? `<strong>Jelenleg nem kiadó</strong>` : `<strong data-ar="${a.id}" hidden><b></b></strong>`}</a>`).join("");
''')
ki('  $("apts").innerHTML', "  /* ---------------------------------------------------------------- szolgáltatások */", r'''  $("apts").innerHTML = APTS.map((a) => {
    const c = covI(a), film = a.pics.map((p, i) => [p, i]).filter(([, i]) => i !== c).slice(0, 4), tobb = a.pics.length - 5;
    return `
    <article class="lak" id="lakas-${a.id}" data-k="${a.id}">
      <div class="lak-kep">
        <button type="button" class="lak-fo" data-gal="${a.id}" data-i="${c}" aria-label="${esc(a.name)} – képek megnézése"><img src="${a.pics[c].src}" srcset="${a.pics[c].th.replace("-k.jpg", ".jpg")} 1280w, ${a.pics[c].src} 2560w" sizes="(max-width: 960px) 100vw, 900px" alt="${esc(a.name)} apartman – ${esc(a.pics[c].cap)}" loading="lazy"></button>
        <div class="lak-film">${film.map(([p, i], n) => `<button type="button" data-gal="${a.id}" data-i="${i}" aria-label="${esc(a.name)} – ${esc(p.cap)}"><img src="${p.th}" alt="${esc(p.cap)}" loading="lazy">${n === 3 && tobb > 0 ? `<span class="tobb">+${tobb} kép</span>` : ""}</button>`).join("")}</div>
        ${!a.off && APT_ORB[a.id] ? `<a class="apt-orb" href="${tourUrl(APT_ORB[a.id])}" aria-label="${esc(a.name)} – körülnézek 360°-ban" title="Körülnézek 360°-ban"><span class="apt-orb-in" style="background-image:url('../virtualis-seta/img/${APT_ORB[a.id]}-g.jpg')"></span><span class="apt-orb-gl"></span><em>360°</em></a>` : ""}
      </div>
      <div class="lak-szov">
        <div class="lak-cim"><i class="hajo" aria-hidden="true"></i><h3>${esc(a.name)}</h3><p>${a.no}. apartman · ${esc(a.type)}</p></div>
        <ul class="lak-adat">${tudS("u", `legfeljebb ${a.cap} fő`) + tudS("f", esc(a.where)) + tudS("h", a.tud[0]) + tudS("t", a.tud[1]) + tudS("k", "Klíma") + tudS("p", "Parkoló")}</ul>
        ${a.off ? `<div class="apt-ar"><b>Jelenleg nem kiadó</b></div>` : `<div class="apt-ar" data-ar="${a.id}" hidden><b></b><small>/ éj</small></div>`}
        <div class="lak-gomb">${a.off ? `
          <button type="button" class="btn btn-sea szel" data-gal="${a.id}"><svg><use href="#i-photo"/></svg>Képek</button>` : `
          <button type="button" class="btn btn-red szel" data-book="${a.id}"><svg><use href="#i-cal"/></svg>Foglalás</button>
          <a class="btn btn-sea" href="${tourUrl(a.entry)}"><svg><use href="#i-360"/></svg>Virtuális séta</a>
          <button type="button" class="btn btn-gold" data-gal="${a.id}"><svg><use href="#i-photo"/></svg>Képek</button>`}
        </div>
        <a class="lak-inv" href="${invHref(a.id)}">Mi van az apartmanban? ›</a>
      </div>
    </article>`; }).join("");
  $("terv").addEventListener("click", (e) => { const a = e.target.closest("a"); if (!a) return; const l = document.getElementById(a.getAttribute("href").slice(1)); if (!l) return; e.preventDefault(); l.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); });

''')
cs('const e = document.querySelector(\'[data-ar="\' + a.id + \'"]\'); if (e && a.price) {', 'if (a.price) document.querySelectorAll(\'[data-ar="\' + a.id + \'"]\').forEach((e) => {')
cs('" Ft-tól"; e.hidden = false; } });', '" Ft-tól"; e.hidden = false; }); });')
cs('openLb(a.name + " apartman", a.pics, +g.dataset.i || 0, a.id)', 'openLb(a.name + " apartman", a.pics, +g.dataset.i || 0, a.off ? "" : a.id)')
cs('querySelectorAll(".sec-head, .apt")', 'querySelectorAll(".sec-head")'); cs('querySelectorAll(".apt, .svc, .sight,', 'querySelectorAll(".lak, .terv, .sight,')

# élő körkép a sétabemutatóban: a saját napozóstég 360°-os felvétele lassan körbefordul
i = s.index('      <div class="tb-img">'); j = s.index('\n', i); s = s[:i] + '      <div class="tb-img"><i class="tb-kor" aria-hidden="true"></i><span class="tb-hol">Napozóstég · 360°</span></div>' + s[j:]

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
# panoráma-metszet a szolgáltatások és a lábléc hátterében
cs('<section class="sec sec-dark" id="szolgaltatasok">\n', '<section class="sec sec-dark" id="szolgaltatasok">\n  <div class="metszet" aria-hidden="true"></div>\n')
cs('<footer class="foot" id="kapcsolat">\n', '<footer class="foot" id="kapcsolat">\n  <div class="metszet" aria-hidden="true"></div>\n')
open(f, "w", encoding="utf-8").write(s); print("kész", len(s))
