"""CC0 MakeHuman-alapú karakteradatok (ara3d-data) olvasója – saját kód, csak adatot olvas"""
import gzip, json, struct, numpy as np
import os
A = os.environ.get('EMBER_ADAT', '/home/claude/mh/pk/ara3d-data/d/package/assets') + '/'     # npm: ara3d-data@1.4.0 (CC0 1.0), csak adat
TY = {'Float32Array': '<f4', 'Uint32Array': '<u4', 'Uint16Array': '<u2', 'Int16Array': '<i2', 'Uint8Array': '<u1'}
def pack(n):
    b = open(A + n, 'rb').read()
    if b[:2] == b'\x1f\x8b': b = gzip.decompress(b)
    assert struct.unpack('<I', b[:4])[0] == 827344973; r = struct.unpack('<I', b[4:8])[0]; h = json.loads(b[8:8 + r]); d = b[8 + r:]
    return h['meta'], {e['name']: np.frombuffer(d, TY[e['type']], e['length'], e['offset']).copy() for e in h['arrays']}
def targets():
    m, a = pack('targets.pack')
    if m.get('format') == 2:
        n = len(a['xlo']); r = []
        for lo, hi in (('xlo', 'xhi'), ('ylo', 'yhi'), ('zlo', 'zhi')):
            d = a[lo].astype(np.int64) | (a[hi].astype(np.int64) << 8); o = np.zeros(n, np.int64)
            for q in m['targets'].values(): t, c = q[0], q[1]; o[t:t + c] = np.cumsum(d[t:t + c])
            o &= 65535; o[o > 32767] -= 65536; r.append(o)
        a = {'idx': a['idx'], 'd': np.stack(r, 1)}
    return m, a
cat = json.load(open(A + 'catalog.json'))
