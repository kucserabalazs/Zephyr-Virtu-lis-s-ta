# A fejléc új rajzolóinak beépítése: az érintetlen eredetiből indul, minden cserét ellenőriz. python3 beepit.py <kimenet index.html>
import json, sys, re
E = '/home/claude/munka/eredeti/uj/index.html'; K = '/home/claude/munka/kod/'
L = open(E, encoding='utf-8').read().split('\n'); olv = lambda f: open(K + f, encoding='utf-8').read().rstrip('\n')
A0 = next(i for i, l in enumerate(L) if l.startswith('(function heroLogo()')); A1 = next(i for i in range(A0, len(L)) if L[i].startswith('})();'))
fej, H, veg = '\n'.join(L[:A0]), '\n'.join(L[A0:A1 + 1]), '\n'.join(L[A1 + 1:])
def cs(a, b, n=1):
    global H
    if H.count(a) != n: raise SystemExit('NEM EGYEZIK (%d): %s' % (H.count(a), a[:110]))
    H = H.replace(a, b)
def blokk(kezd, vege, uj):
    """a kezd sortól a vege sor elejéig (vege nélkül) kicseréli"""
    global H
    if H.count(kezd) != 1 or H.count(vege) != 1: raise SystemExit('BLOKK: %d %d %s' % (H.count(kezd), H.count(vege), kezd[:80]))
    a, b = H.index(kezd), H.index(vege); assert a < b; H = H[:a] + uj + '\n' + H[b:]
m = json.load(open('/home/claude/munka/ki/lap/lapok.json')); VER = json.load(open('/home/claude/munka/ki/lap/nevek.json'))
def sor(k):
    q = m.get(k); src = '"img/fejlec/%s"' % VER[k]
    return '    %s: { src: %s%s }' % (k, src, ', w: %d, h: %d, c: %d, n: %d, px: %g, ox: %g, oy: %g, g: %d' % tuple(q[z] for z in ('w', 'h', 'c', 'n', 'px', 'ox', 'oy', 'g')) if q else '')
REND = ['viz', 'hab', 'csob', 'fust', 'hajoa', 'hajo', 'kajak_n', 'evezos_n', 'kajak_s', 'evezos_s', 'heli', 'heliw', 'rotor', 'rendor', 'gep', 'prop']
lapok = '{\n' + ',\n'.join(sor(k) for k in REND) + '\n  }'
# 1. járművek és segédek a régi vitorlás-rajz helyére
blokk('  /* ------------------------------------------------------------ a vitorlás: oldalnézet', '  /* ------------------------------------------------------------ hab, permet, nyomvonal */', olv('A_jarmuvek.js').replace('/*LAPOK*/{}', lapok))
# 2. hab, permet, nyomvonal
blokk('  /* ------------------------------------------------------------ hab, permet, nyomvonal */', '  /* ------------------------------------------------------------ forgatókönyv', olv('B_viz.js'))
# 3. víz, kötél
blokk('  /* a vízcsík a felirat alatt – „mintha vízen vontatnák” */', '  /* egy vontatás: a hajó behozza a feliratot', olv('C_water.js'))
# 4. kajak, rendőr, helikopter, repülő, zászló
blokk('  /* ------------------------------------------------------------ két kajakos', '  const MEGA = {', olv('E_kajak.js'))
blokk('  function police(x, y, s, dir, t, say) {', '  /* ------------------------------------------------------------ helikopter', olv('F_rendor.js'))
blokk('  /* ------------------------------------------------------------ helikopter', '  /* ------------------------------------------------------------ piros műrepülőgép', olv('G_heli.js'))
blokk('  /* ------------------------------------------------------------ piros műrepülőgép', '  /* ------------------------------------------------------------ molinó', olv('H_gep.js'))
blokk('  /* ------------------------------------------------------------ molinó', '  /* ------------------------------------------------------------ „Zamárdi”', olv('I_zaszlo.js'))
# 5. vontatás: a mozgás érintetlen, csak a víz, a kötél, a nyomvonal és a rajzolók újak
cs('back.push(() => water(wl + 2 * bs, phase === "back" ? L2X(gb.x0) : wx0, phase === "back" ? L2X(gb.x1) : wx1, wa, t, bs));',
   '{ const q = phase === "back" ? easeIO((lt - arr - reel - turn) / 1.3) : 0, b0 = Math.min(L2X(gb.x0), arriveX - 80 * bs), b1 = Math.max(L2X(gb.x1), arriveX + 80 * bs), v0 = phase === "back" ? lerp(b0, L2X(gb.x0), q) : wx0, v1 = phase === "back" ? lerp(b1, L2X(gb.x1), q) : wx1; back.push(() => water(wl + 2 * bs, v0, v1, wa, t, bs, { names, dx: wdx, k: 1 }, 0, look.kayak ? 1 : phase === "turn" ? 1 - easeIO((lt - arr - reel) / turn) : phase === "back" ? 0 : 1)); }\n'
   '    /* saját víz a visszaforduló és visszafelé tartó hajó(k) alatt: a szövegtől elszakadva is vízen haladnak */\n'
   '    if (bx != null && (phase === "turn" || phase === "back")) { const kt = look.kayak ? kGap * sc / 2 : 0, f0 = phase === "turn" ? (r2 => clamp(r2 * 2.2, 0, 1))((lt - arr - reel) / turn) : 1, kp = look.kayak && phase === "turn" ? bx - dir * kGap * sc / 2 : bx, h = (look.kayak ? kt + 60 * bs * KS : 60 * bs), yv = by + 2 * bs; back.push(() => water(yv, kp - h, kp + h, .88 * f0, t, bs, null, Math.max(0, wl - by), .3 + .7 * f0 * (phase === "turn" ? clamp((lt - arr - reel) / turn, 0, 1) : 1))); }')
cs('''      g.save(); g.lineCap = "round";
      g.strokeStyle = "rgba(232,200,130,.95)"; g.lineWidth = Math.max(1.6, 2 * bs); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 2;
      g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo((sx + ex) / 2, Math.max(sy, ey) + sag, ex, ey); g.stroke();
      g.shadowBlur = 0; g.strokeStyle = "rgba(120,84,36,.75)"; g.lineWidth = Math.max(.8, bs); g.setLineDash([2.2 * bs, 2.2 * bs]); g.stroke(); g.setLineDash([]);
      if (k) { g.fillStyle = "#c9a25a"; g.beginPath(); g.arc(ex, ey, Math.max(2, 2.4 * bs), 0, 7); g.fill(); }''',
'''      g.save(); kotel(sx, sy, (sx + ex) / 2, Math.max(sy, ey) + sag, ex, ey, Math.max(1.7, 2.3 * bs));
      if (k) { const q = g.createRadialGradient(ex - bs, ey - bs, .2, ex, ey, 3 * bs + 1); q.addColorStop(0, "#fff0c4"); q.addColorStop(.5, "#cf9f4c"); q.addColorStop(1, "#6b4a1c"); g.fillStyle = q; g.beginPath(); g.arc(ex, ey, Math.max(2.1, 2.7 * bs), 0, 7); g.fill(); }   /* a kötél csomója a feliratnál */''')
cs('''      if (sag > 10 * bs && rand() < .3) foam((sx + ex) / 2, wl, 1, 6 * bs, 0, -10, .4, .9 * bs);''',
'''      if (sag > 10 * bs) { const q = (t * 1.3) % 1, xx = (sx + ex) / 2; for (const d of [-1, 1]) { const w2 = d * Math.min(Math.abs(ex - sx) * .2, sag * .5), p = (q + (d > 0 ? .5 : 0)) % 1; gyuru(xx + w2, wl + 3.4 * bs, (2 + p * 9) * bs, (.5 + p * 2) * bs, .5 * (1 - p), Math.max(.7, .7 * bs)); } if (rand() < .3) foam(xx, wl, 1, 6 * bs, 0, -10, .4, .9 * bs); }''')
cs('''        if (phase !== "back") wake(bx - dir * 30 * bs, by, 110 * bs, dir, phase === "tow" ? 1 : .4, bs);
        else wake(bx + dir * 30 * bs * sc, by, 90 * bs * sc, -dir, .7, bs * sc);''',
'''        const seb = clamp(Math.abs(boatV) / (90 * bs + 40), 0, 1), h2 = by + 2 * bs;
        if (!look.kayak) { if (phase !== "back") { wake(names[0], bx - dir * 42 * bs, h2 + 1.5 * bs, dir, phase === "tow" ? .4 + .6 * seb : .22, bs, t); } else wake(names[0], bx + dir * 42 * bs * sc, h2 + 1.5 * bs, -dir, .85, bs * sc, t); }''')
cs('''            [bx - sgn * half, bx + sgn * half].forEach((xx) => { if (mood !== 1) wake(xx - sgn * 30 * ks, by + 1, (flee ? 120 : 70) * ks, sgn, flee ? .8 : .45, ks * .7); });''',
'''            const kv = clamp(st.kv / (70 * bs + 30), 0, 1), TB = out * 1.9, sim = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }, fel = sim((st.kk - .38) * TB / .36) * (1 - sim((st.kk - .555) * TB / .36)), nez = sim((st.kk - .56) * TB / .3);   /* fel: mennyire van a fejük fölött az evező; nez: mennyire néznek hátra menekülés közben */
            g.save(); g.globalAlpha *= clamp((1 - st.kk) / .03, 0, 1);
            [bx - dir * half, bx + dir * half].forEach((xx, q) => { wake("k" + q, xx - sgn * 44 * ks, by + 3 * bs, sgn, (flee ? .95 : .55) * kv, ks * .62, t); });''')
cs('''          kayak(xr, by + .5 * bs, ks, phase === "turn" ? fx : dir, t, "#f2b233", "#e2483d", 1.3, fast);
          kayak(bx, by, ks, fx, t, "#e85d2a", "#f2b233", 0, fast);''',
'''          if (phase !== "turn") [xr, bx].forEach((xx, q) => wake("k" + q, xx - dir * 44 * ks, by + 3 * bs, dir, phase === "tow" ? .25 + .5 * seb : .12, ks * .62, t));
          kayak(xr, by + .5 * bs, ks, phase === "turn" ? fx : dir, t, "#f2b233", "#e2483d", 1.3, fast);
          kayak(bx, by, ks, fx, t, "#e85d2a", "#f2b233", 0, fast);
          if (phase === "tow") [xr, bx].forEach((xx) => orrhullam(xx + dir * 46 * ks, by + 2.6 * bs, dir, .5 * seb, ks * .52, t));''')
cs('''            kayak(bx + sgn * half, by, ks, fx, t, "#e85d2a", "#f2b233", 0, flee, mood);''',
'''            kayak(bx + dir * half, by, ks, fx, t, "#e85d2a", "#f2b233", 0, flee, mood, evez, fel, nez);
            [bx - dir * half, bx + dir * half].forEach((xx) => orrhullam(xx + sgn * 46 * ks, by + 2.6 * bs, sgn, (flee ? .85 : .42) * kv, ks * .52, t)); g.restore();''')
cs('''        } else sailBoat(Object.assign({ x: bx, y: by, s: bs * sc, dir: fx >= 0 ? 1 : -1, fx }, look), t);''',
'''        } else { sailBoat({ x: bx, y: by, s: bs * sc, fx, ph: look.ph }, t); if (phase === "tow" || phase === "back") orrhullam(bx + Math.sign(fx) * 44 * bs * sc, h2 + .4 * bs, Math.sign(fx), phase === "tow" ? .25 + .75 * seb : .8, bs * sc * .92, t); }
        /* a felirat elülső éle is hullámot tol maga előtt */
        if (phase === "tow" || phase === "stop") orrhullam(target + wdx + dir * 3 * bs, wl + 3 * bs, dir, clamp(Math.abs(st.vw) / (110 * bs + 40), 0, 1) * .9, bs * .8, t);''')
cs('''back.push(() => { if (!(k > .42 && k < .6)) wake(pxx - pd * 50 * bs, pyy, 200 * bs, pd, .9, bs * 1.3); police(pxx, pyy, bs * 1.45, pd, t, say);''',
'''back.push(() => { const pv = clamp(st.pv / (110 * bs + 40), 0, 1); g.save(); g.globalAlpha *= clamp((1 - k) / .03, 0, 1); { const uszo = 170 * bs * (k < .42 ? 1 : k < .6 ? Math.exp(-(k - .42) * 22) : 1 - Math.exp(-(k - .6) * 22)), x2 = pxx - pd * (86 * bs + uszo), x3 = pxx + pd * 86 * bs; water(pyy + 2 * bs, Math.min(x2, x3), Math.max(x2, x3), .88 * clamp((k - .12) * 14, 0, 1), t, bs); } wake("r", pxx - pd * 62 * bs, pyy + 3.6 * bs, pd, pv, bs * 1.35, t); police(pxx, pyy, bs * 1.45, pd, t, say); orrhullam(pxx + pd * 52 * bs, pyy + 3 * bs, pd, pv, bs * 1.5, t);''')
cs('''        if (Math.floor(t * 6) % 2) { g.save(); g.translate(pxx, pyy + 6 * bs); g.scale(1, .3); const rg = g.createRadialGradient(0, 0, 0, 0, 0, 70 * bs); rg.addColorStop(0, "rgba(80,190,255,.32)"); rg.addColorStop(1, "rgba(80,190,255,0)"); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, 70 * bs, 0, 7); g.fill(); g.restore(); }''',
'''        { const vk = Math.pow(1 - (t * 6) % 1, .6), bal = Math.floor(t * 6) % 2 ? -1 : 1; g.save(); g.globalCompositeOperation = "lighter"; g.translate(pxx + bal * 13 * bs, pyy + 9 * bs); g.scale(1, .17); fenyfolt(0, 0, 78 * bs, "70,165,255", .62 * vk); g.restore(); for (let q = 0; q < 7; q++) { const w2 = (22 - q * 2.2) * bs * (.7 + .3 * Math.sin(t * 9 + q * 2)); g.fillStyle = `rgba(150,215,255,${.34 * vk * (1 - q / 7)})`; g.fillRect(pxx + bal * 13 * bs - w2 / 2 + Math.sin(t * 6 + q) * 3 * bs, pyy + (5 + q * 2.3) * bs, w2, 1 * bs); } } g.restore();''')
cs('''            kayak(bx - sgn * half, by + .5 * bs, ks, fx, t, "#f2b233", "#e2483d", 1.3, flee, mood);''', '''            kayak(bx - dir * half, by + .5 * bs, ks, fx, t, "#f2b233", "#e2483d", 1.3, flee, mood, evez, fel, nez);''')
cs('''st.kc = cx; st.kk = k; bx = cx; if (k >= 1) bx = null;''', '''if (dtS > 0) st.kv = lerp(st.kv || 0, Math.abs(cx - (st.kc == null ? cx : st.kc)) / dtS, Math.min(1, dtS * 9)); st.kc = cx; st.kk = k; bx = cx; if (k >= 1) bx = null;''')
cs('''    const wordIn = 1;''', '''    const wordIn = 1;
    /* az evezés üteme folyamatos: meneküléskor fokozatosan gyorsul fel */
    const evq = Math.max(0, lt - arr - reel - turn - out * 1.9 * .56), evez = 4.2 * t + 2.8 * (evq - .35 * (1 - Math.exp(-evq / .35)));''')
cs('''          if (phase === "tow" || phase === "stop") rope2(bx - dir * stern * ks, wl - 3 * bs, st.xr + dir * 50 * ks, wl - 3 * bs, kGap - (stern + 50) * ks + 8 * bs, false);''',
'''          if (phase === "tow" || phase === "stop") {   /* a két kajak közti kötél: a fordulás előtt leakasztják, és az első kajakos behúzza */
            const kb = lt < arr ? 0 : easeIO((lt - arr - reel * .5) / (reel * .5)), sx = bx - dir * stern * ks, ex = st.xr + dir * 50 * ks; if (kb < .985) rope2(sx, wl - 3 * bs, ex + (sx - ex) * kb, wl - (3 + 2 * Math.sin(Math.PI * kb)) * bs, (kGap - (stern + 50) * ks + 8 * bs) * (1 - kb * .94), false);
          }''')
cs('''(Math.sin(t * 3 + base) * 1.2 * (Math.abs(st.vw) > 15 ? 1 : 0) - st.jerk * 3) * bs''', '''(Math.sin(t * 3 + base) * 1.2 * (st.ring = lerp(st.ring == null ? 1 : st.ring, Math.abs(st.vw) > 15 ? 1 : 0, Math.min(1, dtS * 3))) - st.jerk * 3) * bs''')
# a rendőrhajó sebessége: ezzel erősödik-gyengül az orrhulláma és a sodra
cs('''      if (k < 1 && pxx > -320 * bs && pxx < W + 320 * bs) back.push(''', '''      if (k < 1 && pxx > -1500 * bs && pxx < W + 1500 * bs) back.push(''')   # a sodra még látszik, amikor a hajó már kiment a képből
cs('''      const pd = dir;   /*''', '''      if (dtS > 0) st.pv = lerp(st.pv || 0, Math.abs(pxx - (st.ppx == null ? pxx : st.ppx)) / dtS, Math.min(1, dtS * 9)); st.ppx = pxx;
      const pd = dir;   /*''')
cs('''if (markA) MK.forEach((n) => pcs.unshift(''', '''if (markA) ["sail", "red"].forEach((n) => pcs.unshift(''')
cs('''          const xr = phase === "tow" || phase === "stop" ? st.xr : bx - fx * kGap * sc * (phase === "turn" ? Math.abs(fx) : 1);''', '''          const xr = phase === "tow" || phase === "stop" ? st.xr : bx - dir * kGap * sc;   /* mindkét kajak a saját helyén fordul meg */''')
cs('''          if (phase === "back") {   /* két kajak egymás mögött; a menetirány szerinti első vezet */''', '''          if (phase === "back") {   /* két kajak egymás mögött, állandó sorrendben: visszafelé a sárga, menekülésnél a narancssárga vezet */''')
cs('''      if (!(k > .42 && k < .6) && rand() < .6) foam(pxx + pd * 40 * bs,''', '''      if (say != null && k < 1 && pxx > -320 * bs && pxx < W + 320 * bs) front.push(() => buborek(pxx, pyy, bs * 1.45, pd, t, say));
      if (!(k > .42 && k < .6) && rand() < .6) foam(pxx + pd * 40 * bs,''')
cs('function tow(o, t, bs, pcs, back) {', 'function tow(o, t, bs, pcs, back, front) {')
cs('num: "HUN 27", name: "ZEPHYR", crew: 2, emb: true } }, t, bs, pcs, back);', 'num: "HUN 27", name: "ZEPHYR", crew: 2, emb: true } }, t, bs, pcs, back, front);')
cs('look: { kayak: true } }, t, bs, pcs, back);', 'look: { kayak: true } }, t, bs, pcs, back, front);')
cs('look: { ph: 1, main: "#ffffff", jib: RED, hull: "#ffffff", stripe: NAVY, deco: RED, num: "HUN 27", name: "ZEPHYR", crew: 2, emb: true } }', 'look: { ph: 1 } }')
cs('const ex0 = target + wdx, ey0 =', 'const ex0 = L2X(dir > 0 ? 1579 : 764) + wdx, ey0 =')   # a kötél pontosan a betű szélén köt ki (eddig mellette lebegett)
# 6. helikopter-jelenet: a mozgás érintetlen; új kötél és horog, vízpára a rotor alatt, árnyék a betűkön
cs('''        if (wash > .2 && rand() < .7 * wash) foam(hang.x + (rand() - .5) * 220 * hs, L2Y(GM.y1 + OFF.red) - 6, 1, 4, (rand() - .5) * 260, -30, .55, 1.3 * hs, "235,242,250");''',
'''        if (wash > .2 && rand() < .7 * wash) foam(hang.x + (rand() - .5) * 220 * hs, L2Y(GM.y1 + OFF.red) - 6, 1, 4, (rand() - .5) * 260, -30, .55, 1.3 * hs, "235,242,250");
        if (wash > .15 && Math.random() < .42 * wash) { const sg = Math.random() < .5 ? -1 : 1; para(hang.x + sg * (30 + Math.random() * 60) * hs, L2Y(GM.y1 + OFF.red) - 5 * hs, sg * (120 + Math.random() * 90) * hs, -8 * hs, 1.1, (15 + Math.random() * 12) * hs, .30 * wash); }   /* a rotor szele: szétfújt vízpára */
        heliArny = { x: hx + 16 * hs, y: L2Y(140), r: 118 * hs, a: clamp(1.15 - Math.abs(hx - hoverX) / (420 * hs), 0, 1) * .22, t };''')
a = H.index('          /* emelőkötél: feszes, letételkor belóg; a végén horog és kötélszem */'); b = H.index('          heli(hx, hy, hs, t, Math.abs(hdir)'); H = H[:a] + '''          /* emelőkötél: feszes, letételkor belóg; a végén horogtömb */
          emelokotel(hookX, hookY, (hookX + endX) / 2 + slack * .8, (hookY + endY) / 2 + slack * .3, endX, endY - 1.5 * hs, hs * Math.min(1, .35 + lineLen / (L0 * 1.5)));
''' + H[b:]
cs('heli(hx, hy, hs, t, Math.abs(hdir) < .08 ? (hdir < 0 ? -.08 : .08) : hdir, tilt);', 'heli(hx, hy, hs, t, hdir, tilt, wash);')
cs('''    const back = [], front = [], pcs = [];''' if '''    const back = [], front = [], pcs = [];''' in H else '''    const bs = boatScale(), back = [], front = [], pcs = [];''', '''    const bs = boatScale(), back = [], front = [], pcs = []; let heliArny = null;''')
cs('''    pcs.forEach(([n, dx, dy, o]) => drawPiece(n, dx, dy, Object.assign({}, o, { layer: "col" })));
    front.forEach((f) => f());''', '''    pcs.forEach(([n, dx, dy, o]) => drawPiece(n, dx, dy, Object.assign({}, o, { layer: "col" })));
    if (heliArny && heliArny.a > .01) { const q = heliArny; g.save(); g.globalCompositeOperation = "source-atop"; g.translate(q.x, q.y); g.scale(1, .42); const ra = g.createRadialGradient(0, 0, 0, 0, 0, q.r), v = q.a * (.86 + .14 * Math.sin(q.t * 68)); ra.addColorStop(0, `rgba(2,10,26,${v})`); ra.addColorStop(.55, `rgba(2,10,26,${v * .7})`); ra.addColorStop(1, "rgba(2,10,26,0)"); g.fillStyle = ra; g.beginPath(); g.arc(0, 0, q.r, 0, 7); g.fill(); g.restore(); }   /* a helikopter árnyéka a betűkön */
    koronak(dv); front.forEach((f) => f()); koronak(dv, true);''')
cs('''    stepParts(dt);
    back.forEach''', '''    stepParts(dv);
    back.forEach''')
cs('''    stepParts(dt, true);''', '''    stepParts(dv, true);''')
# 6/b. a vitorlajel útja: a szakaszok találkozásánál az eredetiben három rándulás volt – érintőlegesen összesimítva (az út, az idő és a végső hely változatlan)
cs('''      let hx, hy, tilt = 0, lineLen = L0, attached = true, swing = 0, extraRot = 0, wash = 0, hdir = -1;
      if (ht < P1) {''', '''      const repul = (ht) => { let hx, hy, tilt = 0, swing = 0, extraRot = 0, wash = 0;
      if (ht < P1) {''')
cs('''      } else if (ht < P4) {   ''', '''      } else {                ''')
cs('''extraRot = .06 * Math.sin(r * 3.4 + .4) * d; wash = 1;
      } else if (ht < P5) {''', '''extraRot = .06 * Math.sin(r * 3.4 + .4) * d; wash = 1;
      } return [hx, hy, tilt, swing, extraRot, wash]; };
      let hx, hy, tilt = 0, lineLen = L0, attached = true, swing = 0, extraRot = 0, wash = 0, hdir = -1;
      if (ht < P4) {
        let m = repul(ht); const Pj = ht >= P3 ? P3 : ht >= P2 ? P2 : ht >= P1 ? P1 : -9, r = ht - Pj, ta = .32;
        if (r < 3) {   /* a szakaszok illesztése: a helyzet és a sebesség is folytonos, a lengés nem rándul meg */
          const E = 1e-3, a0 = repul(Pj - 2 * E), a1 = repul(Pj - E), b0 = repul(Pj + E), b1 = repul(Pj + 2 * E), q = Math.exp(-r / ta);
          m = m.map((v, i) => { if (i > 4) return v; const d = a1[i] - b0[i], dv = (a1[i] - a0[i] - b1[i] + b0[i]) / E; return v + (d + (dv + d / ta) * r) * q; });
        }
        [hx, hy, tilt, swing, extraRot, wash] = m;
      } else if (ht < P5) {''')
cs('''endY = attached ? hang.y + markDy : hookY + lineLen;''', '''endY = attached ? hang.y + markDy : hookY + lineLen - 6 * hs * Math.max(0, 1 - (ht - P5) / .2);''')
# 7. repülő és zászló: a füst a zászló mögött, szikrázó leválás
cs('''        if (detached && !ban.splashed) { ban.splashed = true; for (let k = 0; k < 40; k++) foam(ban.tx + Math.random() * ban.w, ban.ty + ban.h * (.3 + Math.random() * .4), 1, 4, (Math.random() - .5) * 40, 20, 1, 1.4 * ps, "255,236,180"); }''',
'''        if (detached && !ban.splashed) { ban.splashed = true; for (let k = 0; k < 40; k++) foam(ban.tx + Math.random() * ban.w, ban.ty + ban.h * (.3 + Math.random() * .4), 1, 4, (Math.random() - .5) * 40, 20, 1, 1.0 * ps, "255,236,180"); for (let k = 0; k < 46; k++) szikra(ban.tx + Math.random() * ban.w, ban.ty + ban.h * (.2 + Math.random() * .6), (Math.random() - .5) * 50, -10 - Math.random() * 34, .9 + Math.random() * 1.1, (2.2 + Math.random() * 3) * ps); }''')
cs('''            g.strokeStyle = "rgba(60,60,60,.85)"; g.lineWidth = Math.max(1, 1.2 * ps); g.beginPath(); g.moveTo(px + 58 * ps, py - 1 * ps); g.quadraticCurveTo((px + 58 * ps + bx - 26) / 2, Math.max(py, by + ban.h / 2) + 8 * ps, bx - 26, by + ban.h / 2); g.stroke();''',
'''            kotel(px + 57.4 * ps, py - 4.6 * ps, (px + 58 * ps + bx - 26) / 2, Math.max(py, by + ban.h / 2) + 8 * ps, bx - 28.6, by + ban.h / 2, 1.7 * ps);''')
cs('''        if (!ban.gone) front.push(() => {
          if (!flagGone) {''', '''        front.push(() => fust(px + 60 * ps, py - 2 * ps, ps, dt));
        if (!ban.gone) front.push(() => {
          if (!flagGone) {''')
# 7/b. a felirat átadása a lapnak: a rajzolt felirat megvárja, amíg a lap felirata teljesen előjön (0,6 mp), és csak utána halványul el – nincs pislanás
cs('''const textGone = r > 2.9, flagGone''', '''const textGone = r > 3.95, flagGone''')
cs('''if (detached && !textGone) drawFlagText(t, r, 1);''', '''if (detached && !textGone) { const el = clamp((3.95 - r) / .55, 0, 1); drawFlagText(t, r, el < 1 ? el : 1, el < 1); }''')
# 8. Zamárdi: korona-csobbanás, gazdagabb vízfilm, élénkebb víz alatti kép és tükörkép
cs('''        foam(l.x + l.w / 2, z.wy, 26, l.w * 1.1, 0, -170 * z.sc, .9, 1.7 * z.sc, "240,248,255");''', '''        [[10, -62], [9, -112], [7, -165]].forEach(([n2, v2]) => foam(l.x + l.w / 2, z.wy, n2, l.w * 1.1, 0, v2 * z.sc, .9, .95 * z.sc, "240,248,255")); korona(l.x + l.w * .55, z.wy + 1.5 * z.sc, l.w * 1.7, true); for (let q = 0; q < 3; q++) para(l.x + l.w * rand(), z.wy - 3 * z.sc, (rand() - .5) * 30, -16 * z.sc, .9, (8 + rand() * 6) * z.sc, .34);''')
cs('''          for (let q = 0; q < 3; q++) { const xx = z.pad + ((l.seed * 37 + q * 53) % 100) / 100 * l.w, y0 = z.pad + ((q * 29 + l.seed * 11) % 40) / 100 * z.asc; o.beginPath(); o.moveTo(xx, y0); o.lineTo(xx + Math.sin(t * 3 + q) * .8, y0 + z.asc * .55 * (1 - wet * .3)); o.stroke(); }''',
'''          for (let q = 0; q < 6; q++) {   /* lefutó vízerek, a végükön csillogó cseppel */
            const xx = z.pad + ((l.seed * 37 + q * 53) % 100) / 100 * l.w, y0 = z.pad + ((q * 29 + l.seed * 11) % 46) / 100 * z.asc, fu = ((t * .8 + q * .37 + l.seed) % 1), yv = y0 + z.asc * (.18 + .72 * fu), kx = xx + Math.sin(t * 3 + q) * .8, vg = o.createLinearGradient(0, y0, 0, yv); vg.addColorStop(0, "rgba(255,255,255,0)"); vg.addColorStop(.7, `rgba(208,236,250,${.7 * wet})`); vg.addColorStop(1, `rgba(255,255,255,${.95 * wet})`);
            o.strokeStyle = vg; o.lineWidth = Math.max(.9, .85 * z.sc); o.beginPath(); o.moveTo(xx, y0); o.quadraticCurveTo(xx + Math.sin(q * 2.1) * 1.6, (y0 + yv) / 2, kx, yv); o.stroke();
            o.fillStyle = `rgba(70,140,190,${.6 * wet})`; o.beginPath(); o.ellipse(kx + .3, yv + .5, 1.25 * z.sc, 1.7 * z.sc, 0, 0, 7); o.fill(); o.fillStyle = `rgba(255,255,255,${wet})`; o.beginPath(); o.ellipse(kx - .3 * z.sc, yv - .2, .55 * z.sc, .8 * z.sc, 0, 0, 7); o.fill();
          }''')
cs('''          g.save(); g.beginPath(); g.rect(0, z.wy + 1, W, H); g.clip(); g.globalAlpha *= .3;''', '''          g.save(); g.beginPath(); g.rect(0, z.wy + 1, W, H); g.clip(); g.globalAlpha *= .42;''')
cs('''        g.restore();
      });
    });
    /* gyűrűző hullámok a felszínen */''', '''        /* a kiemelkedett betű tükörképe a vízen */
        if (wa > .05 && u > .3) { const mely = 15 * z.sc, lep = 1.6, n = Math.floor(mely / lep), ny = .62, bb = (z.wy - py) * dpr; g.save(); for (let q = 0; q < n; q++) { const sy = bb - (q + 1) * lep / ny * dpr; if (sy < 0) break; g.globalAlpha = (1 - fadeK) * wa * .42 * (1 - q / n); g.drawImage(l.c, 0, sy, l.c.width, lep / ny * dpr, px + (Math.sin(q * .9 + t * 5.2 + l.seed) * (.5 + q * .12)) * z.sc, z.wy + 2 + q * lep, l.cw, lep + .4); } g.restore(); }
        g.restore();
      });
    });
    /* gyűrűző hullámok a felszínen */''')
cs('''        for (let q = 0; q < 2; q++) {
          const a = r.age - q * .35; if (a <= 0) continue;
          const rx = r.w * .5 + a * 46 * r.sc, ry = rx * .16;
          g.strokeStyle = `rgba(255,255,255,${.7 * (1 - a / 2) * (1 - fadeK * .5)})`; g.lineWidth = Math.max(1, 1.3 * r.sc * (1 - a / 2.4));
          g.beginPath(); g.ellipse(r.x, r.y, rx, ry, 0, 0, Math.PI * 2); g.stroke();
        }''', '''        for (let q = 0; q < 3; q++) {
          const a = r.age - q * .3; if (a <= 0) continue;
          const rx = r.w * .5 + a * 46 * r.sc; gyuru(r.x, r.y, rx, rx * .16, .7 * Math.max(0, 1 - a / 2) * (1 - fadeK * .5) * (1 - q * .22), Math.max(.9, 1.3 * r.sc * (1 - a / 2.4)));
        }''')
cs('''          const sl = Math.max(2, Math.round(3 * z.sc));''', '''          const sl = 2 / dpr, py2 = Math.round(py * dpr) / dpr;   /* képpontra igazított finom szeletek: sima, hullámzó fénytörés */''')
cs('''g.drawImage(l.c, 0, yy * dpr, l.c.width, sl * dpr, px + ox, py + yy, l.cw, sl); }''', '''const mk = 1 - (py2 + yy - z.wy) / (27 * z.sc); if (mk <= 0) break; g.globalAlpha = .46 * (1 - fadeK) * Math.min(1, mk * 1.3); g.drawImage(l.c, 0, yy * dpr, l.c.width, sl * dpr, px + ox, py2 + yy, l.cw, sl); }   /* a mélyben elvész */''')
cs('''const L = r.left - hr0.left, w = r.width, top = r.top - hr0.top, wy = top - dyNow + r.height - 3, sc2 = clamp(r.height / 46, .7, 1.6);''', '''const w = el.offsetWidth || r.width, L = r.left - hr0.left + (r.width - w) / 2, top = r.top - hr0.top, wy = top - dyNow + r.height - 3, sc2 = clamp((el.offsetHeight || r.height) / 46, .7, 1.6);   /* a méret a gomb ringatózó dőlésétől független */''', 2)
# 9. bóják: korona-csobbanás a kiemelkedéskor és az elsüllyedéskor
cs('''foam(L + w / 2, wy, 30, w * .95, 0, -175 * sc2, .9, 1.7 * sc2, "240,248,255"); CTA_RIP.push(''', '''[[14, -64], [12, -118], [10, -172]].forEach(([n2, v2]) => foam(L + w / 2, wy, n2, w * .95, 0, v2 * sc2, .9, 1.1 * sc2, "240,248,255")); koronaSor(L, L + w, wy + 1.5 * sc2, 58 * sc2, true); for (let q = 0; q < 6; q++) para(L + w * rand(), wy - 4 * sc2, (rand() - .5) * 50, -20 * sc2, 1, (10 + rand() * 9) * sc2, .3); CTA_RIP.push(''')
cs('''foam(L + w / 2, wy, 20, w * .7, 0, -120 * sc2, .8, 1.5 * sc2, "240,248,255"); CTA_RIP.push(''', '''foam(L + w / 2, wy, 20, w * .7, 0, -120 * sc2, .8, 1.05 * sc2, "240,248,255"); koronaSor(L + w * .14, L + w * .86, wy + 1.5 * sc2, 48 * sc2, true); CTA_RIP.push(''')
cs('''      sinkFx(now);
      stepParts(1 / 60); stepParts(1 / 60, true); if (CTA_RIP.length) drawCtaRip();''', '''      g.globalAlpha = veg; sinkFx(now);
      utDt = Math.max(0, now - sl) / 1000; sl = now; if (CTA_RIP.length) drawCtaRip(); stepParts(utDt); stepParts(utDt, true); koronak(utDt); koronak(utDt, true); g.globalAlpha = 1;''')
cs('''      parts.length = 0; ripples.length = 0; smoke.length = 0;''', '''      parts.length = 0; ripples.length = 0; smoke.length = 0; KORONA.length = 0; Object.keys(NYOM).forEach((k2) => delete NYOM[k2]);''')
a = H.index('        const kk = clamp((k - ri * .12) / .85, 0, 1), e = kk * kk * (3 - 2 * kk);'); b = H.index('      });\n', H.index('foam(L2X(rand() * 1600), wl, 2, 6,', a))
H = H[:a] + '''        const kk0 = (k - ri * .12) / .85, kk = clamp(kk0, 0, 1), e = kk * kk * (3 - 2 * kk), ss = box.s * 1.4;
        const wl = L2Y(baseY) + 4 * box.s, depth = (baseY - 0 + 60) * box.s, betu = (n, i, layer) => drawPiece(n, Math.sin(t * 7 + i) * 2 * e, e * depth, { layer, rot: Math.sin(i * 1.7) * .08 * e });
        g.save(); g.beginPath(); g.rect(0, 0, W, wl + 4 * ss); g.clip();
        g.shadowColor = "rgba(0,0,0,.3)"; g.shadowBlur = 14; g.shadowOffsetY = 5; ns.forEach((n, i) => betu(n, i, "out"));
        g.shadowBlur = 0; g.shadowColor = "transparent"; ns.forEach((n, i) => betu(n, i, "col"));
        g.restore();
        /* a víz a betűk előtt: rajta a süllyedő felirat tükörképe */
        g.globalAlpha = veg; water(wl, L2X(-20), L2X(1640), clamp(kk * 4, 0, 1) * clamp((1.3 - kk0) * 3, 0, 1) * .97, t, ss, { k: 1 - e * .4, rajz: () => ns.forEach((n, i) => betu(n, i)) }); g.globalAlpha = 1;
        /* ahol egy betű teteje is lebukik, összecsapódik fölötte a víz: csobbanás, gyűrűző hullám, pára; utána buborékok jönnek fel */
        foamFront = true;
        ns.forEach((n) => {
          const p = piece[n], cx = L2X(p.x + p.w * (n === "red" ? .4 : .56)), cw = p.w * box.s;
          if (kk > .04 && !lent[n] && rand() < .22) foam(cx + (rand() - .5) * cw * .8, wl, 1, 3, (rand() - .5) * 30, -46 * ss, .5, (.9 + rand() * .7) * ss, "235,245,255");
          if (!lent[n] && e * depth > (baseY - 12 - (p.y + OFF[n])) * box.s) {
            lent[n] = t; foam(cx, wl, 14, cw * .6, 0, -105 * ss, .85, 1.15 * ss, "240,248,255"); for (let q = 0; q < 2; q++) para(cx + (rand() - .5) * cw * .6, wl - 3 * ss, (rand() - .5) * 40, -16 * ss, 1, (9 + rand() * 8) * ss, .3);
            for (let q = 0; q < 3; q++) korona(cx + (q - 1 + (rand() - .5) * .6) * cw * .26, wl + 1.5 * ss, cw * (.2 + rand() * .22), true, rand() * .15);
            CTA_RIP.push({ x: cx, y: wl + 2 * ss, w: cw * .5, age: 0, sc: ss });
          }
          if (lent[n] && t - lent[n] < 1.1 && rand() < .16) foam(cx + (rand() - .5) * cw * .5, wl + 3 * ss, 1, 3, (rand() - .5) * 10, -26, .45, (.8 + rand()) * ss, "210,235,250");
        });
        foamFront = false;
''' + H[b:]
cs('''      const k = (now - s0) / 2600; size();''', '''      const k = (now - s0) / 2600, veg = clamp((1.25 - k) / .14, 0, 1); size();   /* veg: a végén minden vízfolt együtt simul el */''')
cs('''    const rows = [[ZW.concat(MK), 416 + OFF.Z]''', '''    let sl = s0; const lent = {}, rows = [[ZW.concat(MK), 416 + OFF.Z]''')
cs('''        const st = CTA_ST[i] || (CTA_ST[i] = { splashed: false });''', '''        const st = CTA_ST[i] || (CTA_ST[i] = { splashed: false }); st.wy = st.wy == null || Math.abs(st.wy - wy) > 40 ? wy : lerp(st.wy, wy, Math.min(1, dt * 4));
        { const va = clamp((u + .6) / .5, 0, 1) * clamp((CTA_DUR + 1.15 - u) / 1, 0, 1); if (va > 0) front.push(() => water(st.wy + 1.5 * sc2, L + 10 * sc2, L + w - 10 * sc2, va * .92, t, sc2 * .6, null, 15 * sc2 * clamp((.78 - u) / .36, 0, 1))); }   /* víz a kiemelkedő bója körül */''')
cs('CTA_RIP.push({ x: L + w / 2, y: wy + 1, w: w * .55, age: 0, sc: sc2 }); }', 'CTA_RIP.push({ x: L + w / 2, y: wy + 1, w: w * .55, age: 0, sc: sc2, bw: w, bh: r.height }); }')
cs('''        const st = CTA_ST[i] || (CTA_ST[i] = { closed: false, tc: 0 });''', '''        const st = CTA_ST[i] || (CTA_ST[i] = { closed: false, tc: 0 });
        water(wy + 1.5 * sc2, L + 10 * sc2, L + w - 10 * sc2, clamp(u / .3, 0, 1) * clamp((SINK_DUR + 1.3 - u) / .7, 0, 1) * .92, now / 1000, sc2 * .6);''')
# 10. záró fény: a fénycsík nyomán a betűsarkokon csillagok villannak; csak a fénycsík kerül a kész logóra (a betűk szélei nem vastagodnak meg közben)
cs('''    o.globalCompositeOperation = "source-atop";
    const x = box.x - 200''', '''    o.globalCompositeOperation = "source-in";
    const x = box.x - 200''')
cs('''    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(off, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function drawFinal() {''', '''    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(off, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    [[212, 4, 1.2], [22, 480, .9], [330, 150, 1], [596, 182, .8], [760, 184, 1.1], [985, 184, .8], [1168, 184, .9], [1418, 184, 1.1], [1628, 190, 1], [842, 438, .7], [1130, 438, .8], [1350, 438, .7], [1548, 440, 1]].forEach(([lx, ly, m], i) => { const d = (L2X(lx) + (ly * box.s) * .35 - x) / (120 * box.s + 30), a = Math.exp(-d * d * 2.2); csillag(L2X(lx), L2Y(ly), (46 * m) * box.s + 8, a, .2 + i * .3 + k, i % 3 ? "255,255,255" : "255,240,205"); });
  }
  function drawFinal() {''')
# 11. képek betöltése: az első jelenetéi az indulás előtt, a többi sorban utána; ha valami késik, a jelenet megvárja
cs('''  function start() {
    if (started) return; started = true; size();
    if (reduce) { finish(); return; }''', '''  /* a jelenet képei: az első jelenetéi az indulás előtt, a többi utána, a megjelenés sorrendjében töltődik be */
  const ELSO = ["viz", "hab", "csob", "fust", "hajoa"], TOBBI = ["hajo", "kajak_s", "evezos_s", "kajak_n", "evezos_n", "heli", "rotor", "heliw", "rendor", "gep", "prop"];
  let kepIgeret = null;
  function kepek() { return kepIgeret || (kepIgeret = Promise.race([Promise.all(ELSO.map((k) => betolt(k, true))), new Promise((ok) => setTimeout(() => ok([]), 14000))]).then((v) => { const sor = TOBBI.slice(), kov = () => { if (sor.length) betolt(sor.shift()).then(kov, kov); }; kov(); kov(); kov(); return v.length === ELSO.length && v.every(Boolean); })); }
  function start() {
    if (started) return; started = true; size();
    if (reduce || !KEP.viz || !KEP.hajoa) { finish(); return; }''')
cs('''const go = () => { if (html.classList.contains("intro-on")) return false; setTimeout(start, 120); return true; };''', '''const go = () => { if (html.classList.contains("intro-on")) return false; if (reduce) setTimeout(start, 120); else kepek().then(() => setTimeout(start, 120)); return true; };
    if (!reduce) kepek();   /* már az üdvözlőlap alatt elkezdi */''')
cs('''    if (!t0) t0 = now;
    size();
    const t = (now - t0) / 1000, dt = Math.min(.05, (now - (lastT || now)) / 1000); lastT = now;''', '''    if (!t0) t0 = now;
    /* ha a lap közben a háttérbe került, a jelenet ott folytatódik, ahol abbahagyta (nem ugrik előre) */
    if (lastT && now - lastT > 700 && now - t0 > 4000) t0 += now - lastT - 33;
    /* ha a következő jármű képe még úton van (lassú hálózat), a jelenet órája megáll, amíg megjön; 8 mp után a kész logó jön */
    { const tt = (now - t0) / 1000; if (KELL.some(([m, ks]) => tt >= m && ks.some((k) => !KEP[k]))) { const d = now - (lastT || now); lastT = now; t0 += d; vart += d; if (vart > 8000) { finish(); return; } raf = requestAnimationFrame(frame); return; } }
    size();
    const t = (now - t0) / 1000, dv = (now - (lastT || now)) / 1000, dt = Math.min(.05, dv); lastT = now; utDt = dv;   /* dv: a valódi eltelt idő – a cseppek, csobbanások háttérbe tett lap után sem ragadnak itt */''')
cs('''  T.END = T.f0 + T.fDur + 2.4;''', '''  T.END = T.f0 + T.fDur + 2.4;
  /* mikortól melyik kép kell */
  const KELL = [[T.z0 + T.zArr + T.zReel - .1, ["hajo"]], [T.a0 - .1, ["kajak_s", "evezos_s", "kajak_n", "evezos_n"]], [T.h0 - .1, ["heli", "rotor"]], [T.a0 + T.aArr + T.aReel + T.aTurn + T.aOut * 1.9 * .11, ["rendor"]], [T.f0 - .1, ["gep", "prop"]]];
  let vart = 0;''')
# a fejléc megjegyzése
cs('''(function heroLogo() {''', '''(function heroLogo() {''')
a = fej.index('/* Zephyr – nyitókép: a logó felirata vitorlások vontatják'); assert fej.count('/* Zephyr – nyitókép: a logó felirata vitorlások vontatják') == 1 and fej[a:].rstrip().endswith('*/')
fej = fej[:a] + '''/* Zephyr – a fejléc nyitó jelenete (2026-11; a teljes újrakidolgozás: 2026-12-23, a méretek, a helyek és az időrend változatlan)
   Menet: a négy bója-gomb felúszik; egy vitorlás balról behúzza a ZEPHYR, két kajakos jobbról az APARTMAN feliratot; a vízirendőrség elzavarja
   a kajakosokat; a helikopter leteszi a vitorlajelet; a Zamárdi kiemelkedik a vízből; a repülő behozza az „Isten hozott!” zászlót.
   A logó darabjai: img/zephyr-logo-parts.png (felül a színes darabok, alul a fehér körvonaluk). A járművek térbeli modellekből készült képei,
   a vízfelület, a hab, a csobbanás és a füst: img/fejlec/ (modellek, képkészítő és leírás: forras/fejlec-3d/).
   Nyugodt mozgású beállításnál (prefers-reduced-motion) azonnal a kész logót mutatja. Koppintásra a végére ugrik.
   A szabályok és a mért helyek: forras/teszt-etalonok/FEJLEC-BEALLITASOK.md */'''
# a lap „Isten hozott!” felirata: a dőlt felkiáltójel túllógó teteje eddig fehér maradt – a színes réteg kicsit szélesebb (a hely és a méret változatlan)
a2 = '.hero .hello::after { content: attr(data-text); position: absolute; left: 0; top: 0; white-space: nowrap; pointer-events: none;'
_f = fej + '\x00' + H + '\x00' + veg; assert _f.count(a2) == 1; _f = _f.replace(a2, a2 + ' padding-right: .32em;'); fej, H, veg = _f.split('\x00')
KI = fej + '\n' + H + '\n' + veg; open(sys.argv[1], 'w', encoding='utf-8').write(KI)
print('kész:', len(KI) - len('\n'.join(L)), 'karakter különbség; heroLogo:', len(H))
