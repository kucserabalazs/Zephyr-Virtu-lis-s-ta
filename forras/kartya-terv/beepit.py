#!/usr/bin/env python3
"""Díszes apartmankártya + szolgáltatás-háttér beépítése: python3 -I beepit.py <index.html> (Balázs jóváhagyása előtt csak másolaton!)"""
import os, re, sys
D = os.path.dirname(os.path.abspath(__file__)); f = sys.argv[1]; s = open(f, encoding="utf-8").read()
def cs(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
AP = "korvett dingi fregatt kaloz schooner kadett".split()
css = "/* ===== 2026-12-22 – díszes apartmankártyák és a szolgáltatások új háttere (ChatGPT-díszek, valódi fotók) ===== */\n" + "\n".join('.apt[data-k="%s"] { --kotel: url("img/kartya/kotel-%s.webp"); }' % (a, a) for a in AP) + "\n" + open(D + "/kartya.css", encoding="utf-8").read() + open(D + "/szolg.css", encoding="utf-8").read()
i = s.index("/* ===== 2026-12-22 – Balázs által jóváhagyott"); j = s.index("</style>", i); s = s[:j] + "</style>\n<style>\n" + css + s[j:]
cs('  $("apts").innerHTML = APTS.map((a) => `\n    <article class="apt${a.off ? " off" : ""}" style="--ac:${a.color}">',
   '  const HAJO = { ' + ", ".join('%s: "img/kartya/erem-%s.webp"' % (a, a) for a in AP) + ' };\n  $("apts").innerHTML = APTS.map((a) => `\n    <article class="apt${a.off ? " off" : ""}" data-k="${a.id}" style="--ac:${a.color}">')
cs('''      <div class="apt-body">
        <h3>${esc(a.name)} <small>${a.no}. apartman · ${esc(a.type)}</small></h3>
''', '''      <div class="apt-tabla"><img class="apt-hajo" src="${HAJO[a.id]}" alt=""><h3>${esc(a.name)}</h3><p>${a.no}. apartman · ${esc(a.type)}</p></div>
      <div class="apt-body">
''')
a = s.index("  const TUD = {"); b = s.index('  const HAJO'); s = s[:a] + '''  const TUD = { h: "img/kartya/erem-agy.webp", sz: "img/kartya/erem-kanape.webp", t: "img/kartya/erem-terasz.webp", e: "img/kartya/erem-erkely.webp", k: "img/kartya/erem-klima.webp", p: "img/kartya/erem-parkolo.webp" };
  const tudS = (k, t) => `<li><img src="${TUD[k]}" alt=""><span>${t}</span></li>`;
''' + s[b:]
cs('tudS("h", a.tud[0]) + tudS("t", a.tud[1])', 'tudS(a.cap === 2 ? "sz" : "h", a.tud[0]) + tudS(a.id === "kaloz" ? "e" : "t", a.tud[1])')
# a régi éjszakai háttér (kép, csillagok, hajók) kikerül a kódból
cs('''    <div class="sbg-stage">
      <div class="sbg-l sbg-far sbg-fade" data-d=".12"></div>
      <div class="sbg-l sbg-stars" data-d=".2"><i></i><i></i></div>
      <div class="sbg-l sbg-boats" data-d=".12"><i></i></div>
    </div>
    <div class="sbg-l sbg-pier sbg-pier-l">''', '    <div class="sbg-l sbg-pier sbg-pier-l">')
a = s.index("/* Szolgáltatások: holdfényes"); b = s.index("/* 2026-12-10 (Balázs): a szekció aljára ültetett", a); s = s[:a] + s[b:]
s = re.sub(r'@keyframes sbg(Twinkle|Anchor) \{[^\n]*\}\n', '', s); cs(".sbg-szolg .sbg-far { background-position: 12% 0; } ", ""); s = re.sub(r'  \.sbg-szolg \.sbg-boats \{[^\n]*\n', '', s)
# 2026-12-22 (Balázs): a Kadett kártyája ugyanolyan, mint a többi (adottságai a Schoonerével egyeznek), csak nem kiadó
cs('color: "#f08a24", off: true,', 'color: "#f08a24", off: true, cover: "kadett-terasz", tud: ["Hálószoba", "Emeleti terasz"],')
cs('<article class="apt${a.off ? " off" : ""}"', '<article class="apt"')
cs('      ${a.off ? `<span class="apt-badge">Jelenleg nem kiadó</span>` : ""}\n', '')
cs('        ${a.tud ? `<ul class="apt-tud">', '        <ul class="apt-tud">')
cs("""        <div class="apt-ar" data-ar="${a.id}" hidden><b></b><small>/ éj</small></div>` : ""}""", """        ${a.off ? `<div class="apt-ar apt-nk"><b>Jelenleg nem kiadó</b></div>` : `<div class="apt-ar" data-ar="${a.id}" hidden><b></b><small>/ éj</small></div>`}""")
cs("""${a.off ? `<span class="btn btn-line btn-sm" style="opacity:.6;cursor:default">Saját használatú – hamarosan</span>` : `""", """${a.off ? `
          <button type="button" class="btn btn-gold btn-sm" data-gal="${a.id}"><svg><use href="#i-photo"/></svg>Képek</button>
          <span class="btn btn-sm apt-sajat">Saját használatú – hamarosan</span>
          <a class="apt-inv" href="${invHref(a.id)}">Mi van az apartmanban? ›</a>` : `""")
cs('openLb(a.name + " apartman", a.pics, +g.dataset.i || 0, a.id)', 'openLb(a.name + " apartman", a.pics, +g.dataset.i || 0, a.off ? "" : a.id)')   # a nem kiadó Kadett galériájából általános foglalás nyílik
s = re.sub(r'\.apt\.off [^\n]*\n', '', s); s = re.sub(r'\.apt-badge \{[^\n]*\n', '', s)
open(f, "w", encoding="utf-8").write(s); print("kész", len(s))
