# Az ember alapja: MakeHuman / MPFB2 alaptest (CC0, github.com/makehumancommunity/mpfb2). Itt olvassuk be, alakítjuk férfivá / nővé / gyerekké.
# Saját tengelyek: +x előre (arc), +y fel, +z a jobb keze felé; méter; talp y=0.
import numpy as np, gzip, json, collections, os
B = os.environ.get('MPFB', '/home/claude/mv/src/mpfb2/src/mpfb/data/')
def olvas():
    V, G, g = [], collections.OrderedDict(), None
    for l in open(B + '3dobjs/base.obj'):
        if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '): g = l.split()[1]; G.setdefault(g, [])
        elif l.startswith('f '): G[g].append([int(q.split('/')[0]) - 1 for q in l.split()[1:]])
    return np.array(V), G
def cel(nev, n):
    D = np.zeros((n, 3))
    for l in gzip.open(B + 'targets/macrodetails/' + nev + '.target.gz', 'rt'):
        if l.startswith('#') or not l.strip(): continue
        a = l.split(); D[int(a[0])] = [float(x) for x in a[1:4]]
    return D
def at(V): return np.stack([V[:, 2], V[:, 1], -V[:, 0]], 1)/10
V0, G = olvas(); N = len(V0)
ALAK = dict(ferfi=V0 + cel('caucasian-male-young', N) + .35*cel('proportions/male-young-averagemuscle-averageweight-idealproportions', N), no=V0 + cel('caucasian-female-young', N) + .5*cel('proportions/female-young-averagemuscle-averageweight-idealproportions', N), gyerek=V0 + cel('caucasian-male-child', N))
for k in ALAK: ALAK[k] = at(ALAK[k])
def izulet(V, nev): i = np.unique(np.concatenate(G['joint-' + nev])); return V[i].mean(0)
CS = json.load(open(B + 'rigs/standard/rig.game_engine.json')); CS = CS.get('bones', CS)
SULY = json.load(open(B + 'rigs/standard/weights.game_engine.json'))['weights']
CSONT = ['medence', 'derek', 'mell', 'nyak', 'fej', 'kulcsJ', 'karJ', 'alkarJ', 'kezJ', 'kulcsB', 'karB', 'alkarB', 'kezB', 'combJ', 'szarJ', 'fejJ', 'combB', 'szarB', 'fejB']   # J = az ő jobbja
TERKEP = {'pelvis': 0, 'spine_01': 1, 'spine_02': 1, 'spine_03': 2, 'neck_01': 3, 'head': 4, 'clavicle_r': 5, 'upperarm_r': 6, 'lowerarm_r': 7, 'hand_r': 8, 'clavicle_l': 9, 'upperarm_l': 10, 'lowerarm_l': 11, 'hand_l': 12, 'thigh_r': 13, 'calf_r': 14, 'foot_r': 15, 'ball_r': 15, 'thigh_l': 16, 'calf_l': 17, 'foot_l': 18, 'ball_l': 18}
for q in ('index', 'middle', 'ring', 'pinky', 'thumb'):
    for i in (1, 2, 3): TERKEP[f'{q}_0{i}_r'] = 8; TERKEP[f'{q}_0{i}_l'] = 12
def sulyok():
    W = np.zeros((N, 19))
    for b, l in SULY.items():
        if b in TERKEP:
            for i, w in l: W[i, TERKEP[b]] += w
    s = W.sum(1, keepdims=True); return W/np.where(s > 0, s, 1)
def csontfejek(V):
    H = np.zeros((19, 3)); vk = {'pelvis': 0, 'spine_01': 1, 'spine_03': 2, 'neck_01': 3, 'head': 4, 'clavicle_r': 5, 'upperarm_r': 6, 'lowerarm_r': 7, 'hand_r': 8, 'clavicle_l': 9, 'upperarm_l': 10, 'lowerarm_l': 11, 'hand_l': 12, 'thigh_r': 13, 'calf_r': 14, 'foot_r': 15, 'thigh_l': 16, 'calf_l': 17, 'foot_l': 18}
    for b, k in vk.items(): H[k] = izulet(V, CS[b]['head']['cube_name'].replace('joint-', ''))
    return H
if __name__ == '__main__':
    for k, V in ALAK.items():
        i = np.unique(np.concatenate([np.array(f) for f in G['body']])); lo, hi = V[i].min(0), V[i].max(0); H = csontfejek(V) - np.array([0, lo[1], 0]); print(k, 'magas', round(hi[1] - lo[1], 3), 'széles', round(hi[2] - lo[2], 2))
        if k == 'ferfi':
            for n, h in zip(CSONT, H): print('  ', n, h.round(3))
    print(CS['pelvis']['head'], CS['spine_01']['head'], CS['hand_r']['tail'], CS['foot_r']['tail'])
    W = sulyok(); print((W.sum(1) > 0).sum(), N)
