# Előnézet összeállítása (claude.ai artifact): a valódi kezdőoldal az új mini versennyel, plusz egy próbapult (csak az előnézetben).
# Használat: python3 elonezet.py /tmp/elon
import os, shutil, sys
GY = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); W = GY + '/weboldal'; KI = sys.argv[1]
shutil.rmtree(KI, ignore_errors=True); os.makedirs(KI)
KELL = ['uj/index.html', 'uj/img/hero-video.jpg', 'uj/img/hero.jpg', 'uj/img/zephyr-logo-parts.png', 'uj/img/zephyr-logo-s.png', 'uj/img/zephyr-logo.png', 'uj/video/dron.mp4', 'uj/video/dron-mobil.mp4', 'foglalas/zephyr-foglalo.js', 'mini-verseny/verseny.js', 'mini-verseny/modellek.bin.gz', 'mini-verseny/modellek2.bin.gz'] + ['uj/fonts/' + f for f in sorted(os.listdir(W + '/uj/fonts')) if f.startswith(('manrope-latin', 'big-shoulders-display-latin', 'saira-semi-condensed-latin-9'))]
for f in KELL: os.makedirs(os.path.dirname(f'{KI}/{f}'), exist_ok=True); shutil.copy(f'{W}/{f}', f'{KI}/{f}')
p = f'{KI}/uj/index.html'; s = open(p, encoding='utf-8').read(); t = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'probapult.html'), encoding='utf-8').read(); k = s.rfind('</body>'); k = len(s) if k < 0 else k; s = s[:k] + t + s[k:]; open(p, 'w', encoding='utf-8').write(s)
open(f'{KI}/index.html', 'w', encoding='utf-8').write('<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Mini vitorlásverseny – előnézet</title><style>body{margin:0;background:#0b1f3a}</style><script>location.replace("uj/index.html" + location.hash);</script></head><body></body></html>')
L = sorted(os.path.relpath(os.path.join(d, x), KI) for d, _, f in os.walk(KI) for x in f); open('/tmp/elon.lista', 'w').write('\n'.join(L)); n = sum(len(f) for _, _, f in os.walk(KI)); m = sum(os.path.getsize(os.path.join(d, x)) for d, _, f in os.walk(KI) for x in f); print(n, 'fájl', m // 1048576, 'MB')
