# A mini vitorlásverseny új programjának beépítése az oldalakba (a régi, rajzolt verseny kódja kikerül).
# Használat: python3 beepit.py  – a weboldal/uj/index.html és a weboldal/virtualis-seta/index.html fájlt írja át; többször is futtatható.
import re, os, sys, hashlib
GY = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); W = os.path.join(GY, 'weboldal'); M = os.path.join(W, 'mini-verseny')
def valtozat(): h = hashlib.sha1(); [h.update(open(os.path.join(M, f), 'rb').read()) for f in ('verseny.js', 'modellek.bin.gz', 'modellek2.bin.gz')]; return h.hexdigest()[:8]
KEZD, VEGE = '<!-- mini-verseny -->', '<!-- /mini-verseny -->'
def modul(helyek, v): return f'''{KEZD}
<script type="module">
/* Mini vitorlásverseny (2026-12-23): térbeli, élethű hajókkal. A program és a modellek: weboldal/mini-verseny/ – a forrása: forras/mini-verseny/ */
const $ = (i) => document.getElementById(i), H = document.documentElement, van = (e) => e && e.offsetParent !== null; let ben = true;
{helyek}
const kezd = async () => {{ try {{ const {{ indit }} = await import("../mini-verseny/verseny.js?v={v}"); window.miniVerseny = await indit(helyek, {{ alap: "../mini-verseny/", v: "{v}", csendes: matchMedia("(prefers-reduced-motion: reduce)").matches }}); }} catch (e) {{ console.warn("mini verseny:", e); const k = new Image(); k.onload = () => helyek.forEach((h) => {{ const c = h.el, m = c.clientHeight || 130, w = c.clientWidth || innerWidth; c.width = w * 2; c.height = m * 2; const s = c.height / k.height, g = c.getContext("2d"); for (let x = 0; x < c.width; x += k.width * s) g.drawImage(k, x, 0, k.width * s, c.height); }}); k.src = "../mini-verseny/allokep.webp"; }} }};
document.readyState === "complete" ? setTimeout(kezd, 200) : addEventListener("load", () => setTimeout(kezd, 200));
</script>
{VEGE}'''
UJ = '''const ho = $("regatta"), ev = $("evpRegatta"), lb = $("lbRegatta"), evH = ev.parentNode, lbH = lb.parentNode; new IntersectionObserver((e) => { ben = e[e.length - 1].isIntersecting; }).observe(ho.parentNode);
const helyek = [{ el: ho, lathat: () => ben && !document.body.classList.contains("walk-on") && !H.classList.contains("evp-lock") && !H.classList.contains("lb-lock") }, { el: lb, lathat: () => van(lbH) && lbH.clientHeight > 0 }, { el: ev, lathat: () => van(evH) }];'''
SETA = '''const ho = $("regatta"); const helyek = [{ el: ho, lathat: () => H.dataset.device === "pc" && !["walk-on", "world-on", "in-vr", "ts-on", "mk-nyitva"].some((n) => document.body.classList.contains(n)) }];'''
def uj():
    f = os.path.join(W, 'uj/index.html'); s = open(f, encoding='utf-8').read(); m = modul(UJ, valtozat())
    if KEZD in s: s = s[:s.index(KEZD)] + m + s[s.index(VEGE) + len(VEGE):]
    else:
        a = s.index('<script>\n/* Zephyr – vitorlásverseny a kezdőoldalon (a virtuális séta regatta-animációja, hang nélkül) */'); z = 'zephyrRegatta("regatta", "home"); zephyrRegatta("evpRegatta", "evp"); zephyrRegatta("lbRegatta", "lb");\n</script>'; b = s.index(z, a) + len(z); print('kezdőoldal: régi kód törölve', b - a, 'betű'); s = s[:a] + m + s[b:]
    open(f, 'w', encoding='utf-8').write(s)
def seta():
    f = os.path.join(W, 'virtualis-seta/index.html'); s = open(f, encoding='utf-8').read(); m = modul(SETA, valtozat())
    if KEZD in s: s = s[:s.index(KEZD)] + m + s[s.index(VEGE) + len(VEGE):]
    else:
        a = s.index('  /* ---------- Regatta: kis vitorlások versenypályán, bóják körül ---------- */'); i = s.index('  (function regatta() {', a); b = s.index('\n  })();\n', i) + len('\n  })();\n'); print('séta: régi kód törölve', b - a, 'betű'); s = s[:a] + s[b:]; k = s.rfind('</body>'); k = len(s) if k < 0 else k; s = s[:k] + m + '\n' + s[k:]
    open(f, 'w', encoding='utf-8').write(s)
if __name__ == '__main__': uj(); (seta() if 'seta' in sys.argv else None); print('változat', valtozat())
