# A fejléc külön előnézete (https://claude.ai/artifact/E7tpYtzP4cWPkRbfwc4jUM): a kezdőoldal, de csak a fejléc látszik.
# Futtatás a tároló gyökeréből: python3 -I forras/fejlec-3d/elonezet_fejlec.py <kimenet mappa>   (utána publish_files: index.html és ami az img/fejlec-ben változott)
import importlib.util, json, os, re, shutil, sys
R = '/home/claude/zephyr-virtu-lis-s-ta'; UJ = R + '/weboldal/uj'; KI = sys.argv[1]; os.makedirs(KI, exist_ok=True)
KELL = """fonts/alex-brush-latin-400-normal.woff2 fonts/big-shoulders-display-latin-800-normal.woff2 fonts/big-shoulders-display-latin-900-normal.woff2 fonts/manrope-latin-500-normal.woff2 fonts/manrope-latin-600-normal.woff2
fonts/manrope-latin-700-normal.woff2 fonts/manrope-latin-800-normal.woff2 fonts/manrope-latin-ext-600-normal.woff2 fonts/saira-semi-condensed-latin-900-normal.woff2 img/hatter/mm-csonak.webp img/hatter/mm-gumi.webp img/hatter/mm-sup.webp
img/hatter/mm-uszo.webp img/hatter/mm-vitorlas.webp img/hero-video.jpg img/hero.jpg img/nezz/iranytu.webp img/zephyr-logo-parts.png img/zephyr-logo-s.png img/zephyr-logo.png video/dron-mobil.mp4 video/dron.mp4""".split() + sorted('img/fejlec/' + f for f in os.listdir(UJ + '/img/fejlec'))
for f in KELL: os.makedirs(os.path.dirname(KI + '/' + f), exist_ok=True); shutil.copyfile(UJ + '/' + f, KI + '/' + f)
os.makedirs(KI + '/nyelv', exist_ok=True); [shutil.copyfile(f'{R}/weboldal/nyelv/{l}.json', f'{KI}/nyelv/{l}.json') for l in ('en', 'de', 'ar', 'ur')]
lista = KI + '/../elonezet-lista.txt'; open(lista, 'w').write('\n'.join(os.path.relpath(os.path.join(d, f), UJ) for d, _, fs in os.walk(UJ) for f in fs))   # semmit ne ágyazzon be
sp = importlib.util.spec_from_file_location('elonezet', R + '/forras/eszkozok/elonezet.py'); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); m.main(lista, KI + '/index.html')
s = open(KI + '/index.html', encoding='utf-8').read()
def cs(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
s = re.sub(r'<title>.*?</title>', '''<title>Zephyr kezdőoldal – új fejléc</title>
<meta name="claude:search" content="A Zephyr Apartmanház (Zamárdi) kezdőoldalának előnézete a teljesen újrarajzolt nyitó jelenettel: vitorlás, kajakosok, vízirendőrség, helikopter, repülő a zászlóval. Az oldal betöltésekor magától elindul az egyperces jelenet a fejlécben; a menüsor kis logójára kattintva elölről kezdődik.">
<style>
/* csak ebben az előnézetben: a fejléc látszik, a lap többi része nincs benne */
main > *:not(.hero):not(.elo-sav), body > .rope, #stegjatekok, footer#kapcsolat, #kapitany { display: none !important; }
.elo-sav { background: #f6efe1; color: #0b2f5e; font: 600 clamp(18px, 2.2vw, 22px)/1.5 Manrope, system-ui, sans-serif; text-align: center; padding: 34px 20px 44px; }
.elo-sav b { font-weight: 800; }
</style>''', s, count=1, flags=re.S)
cs('<script type="module" src="../info-pult/pult.js"></script>', '')
cs('if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches ||', 'if (true || seen || matchMedia("(prefers-reduced-motion: reduce)").matches ||')   # az üdvözlőlap nélkül, rögtön a fejléccel indul
k = re.search(r'<section[^>]*class="hero[^>]*>', s); j = s.index('</section>', k.end()) + len('</section>')
s = s[:j] + '\n<div class="elo-sav">Ez az előnézet csak az új fejlécet mutatja.<br>A bal felső <b>kis logóra kattintva</b> a jelenet elölről indul.</div>' + s[j:]
s += '''<script>
/* csak ebben az előnézetben: ami nincs benne, arra egy rövid üzenet jelenik meg */
(() => { const uz = (t) => { let d = document.getElementById("eloUz"); if (!d) { d = document.createElement("div"); d.id = "eloUz"; d.style.cssText = "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483000;max-width:min(92vw,560px);background:#0b2f5e;color:#fff;font:600 18px/1.45 Manrope,system-ui,sans-serif;padding:14px 22px;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.45);transition:opacity .3s"; document.body.appendChild(d); } d.textContent = t; d.style.opacity = 1; clearTimeout(uz.t); uz.t = setTimeout(() => d.style.opacity = 0, 3600); };
  addEventListener("click", (e) => { const c = e.target.closest ? (q) => e.target.closest(q) : () => null, a = c("a[href]"), h = a ? a.getAttribute("href") || "" : ""; if (c(".nav-logo")) return; if (c(".hero-cta .btn, .nav .btn") || /^#./.test(h) || /^(\\.\\.\\/)?(virtualis-seta|stegjatekok|felszereles|admin)\\//.test(h) || /\\.pdf$/.test(h)) { e.preventDefault(); e.stopImmediatePropagation(); uz("Ez az előnézet csak az új fejlécet mutatja."); } }, true); })();
</script>
'''
open(KI + '/index.html', 'w', encoding='utf-8').write(s); print('kész', len(s), 'fájl:', sum(len(f) for _, _, f in os.walk(KI)))
