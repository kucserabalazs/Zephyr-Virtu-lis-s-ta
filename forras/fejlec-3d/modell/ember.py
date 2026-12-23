# Emberi alak ízületekből: az arányok valódiak (175 cm-es felnőtt), a csontok hossza rögzített, a könyök és a térd két csontból számolva.
from kozos import *
def ik(a, c, l1, l2, pole):
    """két csont: a -> ? -> c, a hajlás a pole irányba"""
    a, c, pole = Vector(a), Vector(c), Vector(pole); d = c - a; L = max(1e-4, min(d.length, (l1 + l2) * .999)); n = d.normalized(); c2 = a + n * L
    x = (l1 * l1 - l2 * l2 + L * L) / (2 * L); h = math.sqrt(max(0, l1 * l1 - x * x)); p = (pole - n * pole.dot(n)); p = p.normalized() if p.length > 1e-5 else Vector((0, 0, 1))
    return a + n * x + p * h, c2
def ember(root, m, pelvis, fel, arc, kezek, labak, K, kez_pole=((0, 0, -1), (0, 0, -1)), terd_pole=(0, 0, 1), sisak=None, sapka=None, haj=None, melleny=None, szemuveg=True, fej_fordul=0, labbal=True, kesztyu=None, ov=None):
    """m: egység/méter; pelvis: medence közepe; fel: törzs iránya; arc: a mellkas előre-iránya; kezek/lábak: [bal, jobb] végpontok; K: anyagok"""
    P, U = Vector(pelvis), Vector(fel).normalized(); F = Vector(arc); F = (F - U * F.dot(U)).normalized(); R = F.cross(U).normalized()       # R: a test jobb oldala
    N = P + U * .50 * m; H = N + U * .165 * m + F * .02 * m
    # törzs: medence -> derék -> mellkas -> vállak, gyűrűkből
    rings = []
    for h, w, d, f in ((-.05, .155, .11, 0), (.04, .165, .118, 0), (.16, .150, .108, .0), (.28, .172, .122, .01), (.37, .186, .120, .012), (.435, .182, .102, .006), (.475, .128, .082, .0), (.505, .070, .064, .0), (.54, .054, .056, .0)):
        c = P + U * h * m + F * f * m; rings.append([c + (R * math.cos(q) * w + F * math.sin(q) * d) * m for q in [2 * math.pi * k / 20 for k in range(20)]])
    loft('torzs', rings, K['felso'], parent=root, sub=1)
    if ov:   # láthatósági csík a mellkason
        for h in (.26, .36): c = P + U * h * m + F * .011 * m; tube('lathatosagi', [c + (R * math.cos(q) * .183 + F * math.sin(q) * .130) * m for q in [2 * math.pi * k / 24 for k in range(24)]], .016 * m, ov, root, cyclic=True)
    if melleny:   # mentőmellény: habbetétes panelek, vállpántok, lapos hevederek csattal, fényvisszaverő sáv, cipzár
        def gy(h, w, d, n=36): c = P + U * h * m + F * .008 * m; return [c + (R * math.copysign(abs(math.cos(q)) ** .85, math.cos(q)) * w + F * math.copysign(abs(math.sin(q)) ** .85, math.sin(q)) * d) * m for q in [2 * math.pi * k / n for k in range(n)]]
        loft('melleny', [gy(.045, .166, .128), (gy(.055, .180, .146)), gy(.10, .186, .153), gy(.20, .188, .157), gy(.30, .191, .158), gy(.365, .188, .150), gy(.395, .172, .132)], melleny, parent=root, sub=1)
        def pant(h0, h1, w, d, mt, nev='heveder'): loft(nev, [gy(h0, w - .012, d - .012), gy(h0 + .004, w, d), gy(h1 - .004, w, d), gy(h1, w - .012, d - .012)], mt, caps=(False, False), parent=root)
        pant(.105, .135, .1935, .1605, K['sotet']); pant(.205, .235, .1955, .1645, K['sotet']); pant(.312, .345, .1975, .1645, K['csik'], 'fenyvisszavero')
        for h in (.12, .22): box('csat', P + U * h * m + F * (.008 + .166) * m, (.02 * m, .055 * m, .04 * m), K['csik'], .004 * m, parent=root) if abs(F.x) > .9 else None
        for sg in (-1, 1):
            pts = [P + (U * h + R * sg * w + F * f) * m for h, w, f in ((.375, .088, .128), (.44, .094, .10), (.492, .098, .02), (.468, .096, -.06), (.375, .088, -.118))]; tube('vallpant', pts, .031 * m, melleny, root, smooth_pts=True)
        tube('cipzar', [P + (U * h + F * (.008 + .160)) * m for h in (.06, .2, .37)], .006 * m, K['sotet'], root)
    # nyak, fej (koponya + állkapocs), fül, orr
    tube('nyak', [N - U * .02 * m, N + U * .09 * m], .056 * m, K['bor'], root)
    for s_ in (-1, 1): ball('vall', P + (U * .425 + R * s_ * .178) * m, (.062 * m,) * 3, K['felso'], root, seg=20)
    a = math.radians(fej_fordul); FF = (F * math.cos(a) + R * math.sin(a)).normalized(); RR = FF.cross(U).normalized()
    B = Matrix((RR, FF, U)).transposed()
    def fejd(nev, off, r, mt, seg=48):
        o = ball(nev, (0, 0, 0), 1, mt, None, seg); o.matrix_world = Matrix.Translation(H + (RR * off[0] + FF * off[1] + U * off[2]) * m) @ B.to_4x4() @ Matrix.Diagonal((r[0] * m, r[1] * m, r[2] * m, 1)); o.parent = root; o.matrix_parent_inverse = Matrix.Identity(4); return o
    fejd('koponya', (0, -.005, .035), (.078, .098, .095), K['bor']); fejd('allkapocs', (0, .025, -.045), (.058, .068, .062), K['bor']); fejd('orr', (0, .102, .0), (.013, .018, .022), K['bor'])
    for s in (-1, 1): fejd('ful', (s * .079, -.005, .0), (.012, .022, .032), K['bor'])
    if haj: fejd('haj', (0, -.028, .045), (.083, .092, .094), haj)
    if szemuveg: fejd('szemuveg', (0, .078, .022), (.072, .032, .020), K['szemuveg'])
    if sapka:
        fejd('sapka', (0, -.006, .062), (.087, .106, .080), sapka)
        fejd('ellenzo', (0, .125, .062), (.066, .070, .010), sapka)
    if sisak:
        fejd('sisak', (0, -.012, .040), (.118, .132, .125), sisak); fejd('plexi', (0, .062, .035), (.098, .078, .058), K['plexi']); fejd('mikrofon', (.045, .115, -.06), (.012, .012, .012), K['sotet'])
        tube('mikrofonkar', [H + (RR * .10 + FF * .02 - U * .03) * m, H + (RR * .09 + FF * .09 - U * .06) * m, H + (RR * .045 + FF * .115 - U * .06) * m], .006 * m, K['sotet'], root)
    # karok
    for s, kz, pl in ((-1, kezek[0], kez_pole[0]), (1, kezek[1], kez_pole[1])):
        if kz is None: continue
        S = P + U * .43 * m + R * s * .185 * m; E, W = ik(S, kz, .29 * m, .26 * m, pl)
        limb('kar', [S, S.lerp(E, .5), E], [.056 * m, .049 * m, .042 * m], K['felso'], root); limb('alkar', [E, E.lerp(W, .45), W], [.041 * m, .038 * m, .027 * m], K.get('alkar', K['felso']), root)
        ball('kez', W + (W - E).normalized() * .035 * m, (.036 * m,) * 3, kesztyu or K['bor'], root, seg=14)
    if labbal:
        for s, lb in ((-1, labak[0]), (1, labak[1])):
            Hj = P + R * s * .09 * m - U * .02 * m; T, A = ik(Hj, lb, .43 * m, .42 * m, terd_pole)
            limb('comb', [Hj, Hj.lerp(T, .5), T], [.082 * m, .070 * m, .053 * m], K['also'], root); limb('labszar', [T, T.lerp(A, .35), A], [.051 * m, .049 * m, .034 * m], K['also'], root)
            fw = (F * .8 + Vector((0, 0, -.12))).normalized(); o = ball('cipo', A + fw * .07 * m - Vector((0, 0, .03 * m)), (.13 * m, .045 * m, .04 * m), K['cipo'], root, seg=14); o.rotation_euler = fw.to_track_quat('X', 'Z').to_euler()
    return H, F, U, R
