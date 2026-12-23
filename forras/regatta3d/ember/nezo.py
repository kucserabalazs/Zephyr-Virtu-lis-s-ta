"""részek kiírása a nézegető oldalhoz: [{v,n,uv,ix, tex, col, a}] → nez.json + nez.bin"""
import json, numpy as np
def ki(reszek, n='nez'):
    b = b''; h = []
    for r in reszek:
        e = {k: r[k] for k in r if k in ('tex', 'col', 'alpha', 'dx', 'dz', 'ry', 'nm', 'two', 'rough')}
        for k, t in (('v', '<f4'), ('n', '<f4'), ('uv', '<f4'), ('ix', '<u4')): q = np.asarray(r[k]).astype(t).tobytes(); e[k] = [len(b), len(q) // 4]; b += q
        h.append(e)
    open(f'/home/claude/munka/{n}.bin', 'wb').write(b); json.dump(h, open(f'/home/claude/munka/{n}.json', 'w'))
