#!/usr/bin/env python3
"""Részletcsempék telefonra és táblagépre: a 8192 × 4096-os fotók 16 × 8 részre vágva (weboldal/virtualis-seta/cs/).

  python3 forras/tools/csempek.py            – ami hiányzik vagy aminek a fotója változott
  python3 forras/tools/csempek.py hely …     – csak a megadott helyek

cs/<hely>.bin  a csempék (514 × 514 képpontos WebP, 1 képpontnyi átfedéssel) egymás után, oszloponként, az 1–6. sor; a két sark sora (mennyezet és padló közepe) kimarad.
cs/cs.json     helyenként: [a fotó ujjlenyomata, a 96 csempe mérete bájtban …]. Beolvassa: csempe.js
Utána: python3 forras/tools/foglalo_verzio.py"""
import sys, os, io, json, hashlib, re
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
ALAP = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "weboldal", "virtualis-seta")
O, S, S0, S1, M, Q = 16, 8, 1, 6, 512, 80
SOK, QK = 1.9e6, 66      # a lombos, kavicsos kinti képek 80-as minőségen sokszoros méretűek; ott a 66-os sem látszik gyengébbnek

def helyek():
    """azok a fotók, amelyekből van nagy felbontású a sétában (index.html, HI8K_LIST)"""
    t = open(os.path.join(ALAP, "index.html"), encoding="utf-8").read()
    return json.loads(re.search(r"/\*HI8K_LIST\*/(\[.*?\])", t, re.S).group(1))

def egy(k):
    f = os.path.join(ALAP, "img", k + "-8k.jpg")
    im = np.asarray(Image.open(f).convert("RGB"))
    assert im.shape == (S * M, O * M, 3), (k, im.shape)
    im = np.concatenate([im[:, -1:], im, im[:, :1]], 1)
    def cs(os_, q=Q):
        o, s = os_
        b = io.BytesIO(); Image.fromarray(im[s * M - 1:(s + 1) * M + 1, o * M:(o + 1) * M + 2].copy()).save(b, "WEBP", quality=q, method=5)
        return b.getvalue()
    H = [(o, s) for o in range(O) for s in range(S0, S1 + 1)]
    with ThreadPoolExecutor(os.cpu_count()) as ex:
        L = list(ex.map(cs, H))
        if sum(map(len, L)) > SOK: L = list(ex.map(lambda h: cs(h, QK), H))
    open(os.path.join(ALAP, "cs", k + ".bin"), "wb").write(b"".join(L))
    return [len(b) for b in L]

if __name__ == "__main__":
    os.makedirs(os.path.join(ALAP, "cs"), exist_ok=True); J = os.path.join(ALAP, "cs", "cs.json")
    A = json.load(open(J)) if os.path.exists(J) else {}
    h = A.get("h", {}); H = helyek(); csak = sys.argv[1:]
    for k in csak or H:
        m = hashlib.md5(open(os.path.join(ALAP, "img", k + "-8k.jpg"), "rb").read()).hexdigest()[:8]
        if not csak and k in h and h[k][0] == m and os.path.exists(os.path.join(ALAP, "cs", k + ".bin")): continue
        h[k] = [m] + egy(k); print(k, round(sum(h[k][1:]) / 1e6, 2), "MB", flush=True)
        json.dump({"v": 1, "o": O, "s": S, "s0": S0, "s1": S1, "h": h}, open(J, "w"), separators=(",", ":"))
    for k in [k for k in h if k not in H]:   # ami már nincs a sétában
        del h[k]; f = os.path.join(ALAP, "cs", k + ".bin"); os.path.exists(f) and os.remove(f); print("törölve:", k)
    json.dump({"v": 1, "o": O, "s": S, "s0": S0, "s1": S1, "h": {k: h[k] for k in sorted(h)}}, open(J, "w"), separators=(",", ":"))
    print(len(h), "hely", round(sum(sum(v[1:]) for v in h.values()) / 1e6, 1), "MB")
