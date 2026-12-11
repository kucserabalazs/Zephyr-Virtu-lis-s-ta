// FILE: Assets/BR2/Game/G_05c_verseny_hajok_3.cs
// BALATON REGATTA 2.0 – 05c-verseny-hajok.js, 3/3. darab (eredeti sorok: 889–998).
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /// A melltartó-spinakker egy kosara (JS: { m, g, sd, ph, rim }).
        public sealed class FlamingoCup : JsObj
        {
            public THREE.Mesh m;
            public THREE.BufferGeometry g;
            public double sd;
            public double ph;
            public THREE.Object3D rim;
        }

        /// A 3. darabban nincs fájlszintű végrehajtható utasítás.
        static void Load_05c_3() { }

        /* =============================================================== FELFÚJHATÓ FLAMINGÓ (horgászbot-árboc, strandtörölköző-grósz, melltartó-spinakker) */
        public static THREE.Group makeFlamingo(JsObj o)
        {
            o = JsObject.assign(new JsObj { ["crew"] = 1.0, ["pink"] = "#ff7eb6" }, o ?? new JsObj());
            var G = new THREE.Group(); var body = new THREE.Group(); G.add(body);
            var pinkM = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = new THREE.Color(o.str("pink")), roughness = .28, clearcoat = .9, clearcoatRoughness = .12, sheen = .3 }); W.disposables.push(pinkM);
            var pink2 = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#ff5fa0", roughness = .3, clearcoat = .8 }); W.disposables.push(pink2);
            var seamM = std(new THREE.MatParams { color = "#ffd0e4", roughness = .5 }); var blk = std(new THREE.MatParams { color = "#141414", roughness = .35 }); var wht = std(new THREE.MatParams { color = "#ffffff", roughness = .3 });
            /* test: felfújt gyűrű-test (tórusz, ellipszis alakban) + belső ülőpárna */
            {
                var tg = new THREE.TorusGeometry(.62, .3, 22, 48); tg.rotateX(JsMath.PI / 2); tg.scale(1, 1, 1.35); tg.translate(0, .22, 0); mesh(tg, pinkM, body);
                var sg = new THREE.CylinderGeometry(.62, .62, .12, 32); sg.scale(1, 1, 1.35); sg.translate(0, .1, 0); mesh(sg, pink2, body);
                var sm = new THREE.TorusGeometry(.62, .012, 6, 64); sm.rotateX(JsMath.PI / 2); sm.scale(1, 1, 1.35); sm.translate(0, .22, 0); mesh(sm, seamM, body);
            }
            /* szárnyak: két nagy felfújt párna oldalt, tollmintás csíkkal */
            new List<double> { -1, 1 }.forEach((double sd) =>
            {
                var wg = new THREE.SphereGeometry(.42, 20, 14); wg.scale(.45, .55, 1.15); wg.rotateZ(sd * -.35); wg.translate(sd * .78, .45, -.05); mesh(wg, pinkM, body);
                for (int k = 0; k < 3; k++) { var fg = new THREE.TorusGeometry(.2 - k * .03, .012, 5, 16, JsMath.PI); fg.rotateY(JsMath.PI / 2); fg.rotateZ(sd * -.35); fg.translate(sd * .93, .52 - k * .06, -.25 - k * .12); mesh(fg, seamM, body); }
            });
            /* farok: felálló tollcsokor */
            { var tg = new THREE.ConeGeometry(.22, .5, 14); tg.rotateX(-JsMath.PI / 2 - .6); tg.translate(0, .45, -.95); mesh(tg, pinkM, body); }
            /* nyak: S-ív a test elejéből, felfújt cső */
            var neckPts = new List<THREE.Vector3> { new THREE.Vector3(0, .35, .7), new THREE.Vector3(0, .85, .85), new THREE.Vector3(0, 1.35, .62), new THREE.Vector3(0, 1.75, .78), new THREE.Vector3(0, 1.98, 1.05) };
            mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(neckPts), 40, .12, 14, false), pinkM, body);
            /* fej: gömb, szemek, kétszínű görbe csőr (fehér-rózsaszín tő, fekete hegy) */
            var head = new THREE.Group(); head.position.set(0, 2.02, 1.1); body.add(head);
            {
                var hg = new THREE.SphereGeometry(.17, 18, 14); hg.scale(1, .95, 1.15); mesh(hg, pinkM, head);
                new List<double> { -1, 1 }.forEach((double sd) =>
                {
                    var e = mesh(new THREE.SphereGeometry(.05, 12, 10), wht, head); e.position.set(sd * .12, .05, .06);
                    var pu = mesh(new THREE.SphereGeometry(.026, 10, 8), blk, head); pu.position.set(sd * .155, .055, .08);
                    var ll = mesh(new THREE.TorusGeometry(.05, .008, 4, 10, JsMath.PI), blk, head); ll.position.set(sd * .12, .08, .07); ll.rotation.y = sd * JsMath.PI / 2;
                });
                var bk1 = new THREE.CylinderGeometry(.075, .06, .2, 12); bk1.rotateX(JsMath.PI / 2 + .3); bk1.translate(0, -.02, .23); mesh(bk1, std(new THREE.MatParams { color = "#ffe6ef", roughness = .3 }), head);
                var bk2 = new THREE.ConeGeometry(.06, .2, 12); bk2.rotateX(JsMath.PI / 2 + 1.0); bk2.translate(0, -.1, .36); mesh(bk2, blk, head);
            }
            /* HORGÁSZBOT-ÁRBOC: nyél parafával, orsó, gyűrűk, vékonyodó spicc; a zsinóron csüng a „vitorla” */
            /* 2026-11-14 (tulajdonos: „a vitorla zavarja a felemet és a látómezőmet álló módban”): a bot-árboc előre, a nyak mellé került, a törölköző alja fejmagasság fölé –
               így előre és oldalra szabad a kilátás, a vitorla a fejed fölött lobog */
            const double RX = .36, RZ = .8; var rod = new THREE.Group(); rod.position.set(RX, .2, RZ); body.add(rod);
            const double rodH = 3.3;
            {
                var cork = new THREE.CylinderGeometry(.035, .04, .45, 10); cork.translate(0, .22, 0); mesh(cork, std(new THREE.MatParams { color = "#c9a27a", roughness = .95 }), rod);
                var bl = new THREE.CylinderGeometry(.008, .028, rodH, 10); bl.translate(0, .45 + rodH / 2, 0); mesh(bl, std(new THREE.MatParams { color = "#1d2a3a", roughness = .3, metalness = .3 }), rod);
                var reel = new THREE.Group(); reel.position.set(.07, .3, .02); rod.add(reel); var sp = new THREE.CylinderGeometry(.06, .06, .06, 16); sp.rotateZ(JsMath.PI / 2); mesh(sp, std(new THREE.MatParams { color = "#c0c4ca", metalness = .8, roughness = .25 }), reel); var hd2 = new THREE.CylinderGeometry(.01, .01, .1, 6); hd2.rotateZ(JsMath.PI / 2); hd2.translate(.07, -.03, 0); mesh(hd2, blk, reel);
                for (int k = 0; k < 6; k++) { double y = .7 + k * (rodH - .5) / 6, r = .03 - k * .003; var gg = new THREE.TorusGeometry(r, .004, 4, 10); gg.translate(0, y, .03); mesh(gg, std(new THREE.MatParams { color = "#d8dce0", metalness = .8, roughness = .2 }), rod); }
                /* a spicc piros csúcsa és a zsinór */
                var tip = mesh(new THREE.SphereGeometry(.02, 8, 6), std(new THREE.MatParams { color = "#ff2a2a" }), rod); tip.position.set(0, .45 + rodH, 0);
            }
            var lineMat = std(new THREE.MatParams { color = "#e8f4ff", roughness = .3 });
            /* GRÓSZ = STRANDTÖRÖLKÖZŐ: csíkos frottír, rojtos szélekkel, rajta a játékos neve; a horgászbot mentén felhúzva (a bot gyűrűihez kötve), alul egy bambusz
               bum feszíti – ugyanúgy trimmelődik, dagad, belobog és csapkod, mint egy valódi grósz */
            var towT = canvasTex(512, 768, (g, w0, h0) =>
            {
                double w = w0, h = h0;
                var stL = o.Get<List<object>>("towel");
                var st = stL != null ? stL.map(x => Js.str(x)) : new List<string> { "#ff4f6d", "#ffffff", "#2fb7e8", "#ffd23a", "#ffffff", "#2fa85a" };
                for (int k = 0; k < 12; k++) { g.fillStyle = st[k % st.Count]; g.fillRect(0, k * h / 12, w, h / 12 + 1); }
                for (int k = 0; k < 4000; k++) { g.fillStyle = $"rgba(0,0,0,{Js.str(JsMath.random() * .05)})"; g.fillRect(JsMath.random() * w, JsMath.random() * h, 2, 2); }   /* frottír */
                g.fillStyle = "rgba(255,255,255,.85)"; for (double x = 0; x < w; x += 10) { g.fillRect(x, h - 14, 4, 14); g.fillRect(x, 0, 4, 12); }   /* rojt */
                var nm = Js.str(or_<object>(o["name"], "STRAND")).toUpperCase().slice(0, 12); double fs = 110; g.font = $"900 {Js.str(fs)}px system-ui, sans-serif"; while (g.measureText(nm).width > w * .86 && fs > 36) { fs -= 4; g.font = $"900 {Js.str(fs)}px system-ui, sans-serif"; }
                g.save(); g.translate(w * .52, h * .5); g.rotate(-JsMath.PI / 2); g.textAlign = "center"; g.textBaseline = "middle"; g.lineWidth = 14; g.strokeStyle = "#0b2f5e"; g.strokeText(nm, 0, 0); g.fillStyle = "#ffffff"; g.fillText(nm, 0, 0); g.restore();
            });
            var towG = new THREE.Group(); towG.position.set(0, .45, -.02); rod.add(towG);
            const double boomY = 1.5, towH = rodH - .45, towW = 1.0; var boom = new THREE.Group(); boom.position.set(0, .45 + boomY, -.02); rod.add(boom);
            {
                var bg = new THREE.CylinderGeometry(.018, .018, towW + .1, 7); bg.rotateX(JsMath.PI / 2); bg.translate(0, 0, -(towW + .1) / 2); mesh(bg, std(new THREE.MatParams { color = "#c9a96a", roughness = .8 }), boom);
                for (int k = 1; k < 4; k++) { var n = new THREE.TorusGeometry(.021, .005, 4, 10); n.rotateX(JsMath.PI / 2); n.translate(0, 0, -k * .28); mesh(n, std(new THREE.MatParams { color = "#8a6a3a" }), boom); }
            }
            var towel = softSail(new JsObj
            {
                ["parent"] = towG, ["nu"] = 9.0, ["nv"] = 14.0, ["bend"] = .12, ["telltales"] = false, ["mat"] = std(new THREE.MatParams { map = towT, roughness = 1, side = THREE.DoubleSide }), ["camber"] = .14, ["twist"] = .22, ["sag"] = .03,
                ["luff"] = (Func<double, THREE.Vector3>)((v) => new THREE.Vector3(0, boomY + .02 + v * (towH - boomY), -.02)), ["chord"] = (Func<double, double>)((v) => towW * (1 - .12 * v))
            });
            /* SPINAKKER = NAGY MELLTARTÓ: hátszélben a bot csúcsáról az orr elé húzzák fel; a két kosár a széltől kidagad (egymástól kicsit eltérő ütemben ring),
               félig telve a széle csapkod; a pántok a bot csúcsához, a kapocs a csőrhöz kötve */
            var braT = canvasTex(256, 256, (g, w0, h0) =>
            {
                double w = w0, h = h0;
                g.fillStyle = or_<object>(o["braC"], "#ff5fa0"); g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,255,255,.9)";
                for (double y = 10; y < h; y += 34) for (double x = (y / 34 % 2) * 17 + 8; x < w; x += 34) { g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill(); }
                g.strokeStyle = "#ffffff"; g.lineWidth = 10; g.setLineDash(5, 9); g.beginPath(); g.arc(w / 2, h / 2, w * .47, 0, TAU); g.stroke();
            });
            var braM = std(new THREE.MatParams { map = braT, roughness = .65, side = THREE.DoubleSide });
            var spin = new THREE.Group(); spin.position.set(0, 1.55, 1.75); body.add(spin);
            const int CUPN = 16, CUPM = 10; var cups = new List<FlamingoCup>();
            new List<double> { -1, 1 }.forEach((double sd) =>
            {
                var pos = new float[(CUPN + 1) * (CUPM + 1) * 3]; var uvA = new float[(CUPN + 1) * (CUPM + 1) * 2]; var id = new List<int>();
                for (int j = 0; j <= CUPM; j++) for (int i = 0; i <= CUPN; i++) { int k = j * (CUPN + 1) + i; double a = (double)i / CUPN * TAU, r = (double)j / CUPM; uvA[k * 2] = (float)(.5 + JsMath.cos(a) * r * .5); uvA[k * 2 + 1] = (float)(.5 + JsMath.sin(a) * r * .5); }
                for (int j = 0; j < CUPM; j++) for (int i = 0; i < CUPN; i++) { int a2 = j * (CUPN + 1) + i, b2 = a2 + 1, c2 = a2 + CUPN + 1, d2 = c2 + 1; id.push(a2, c2, b2, b2, c2, d2); }
                var gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); gg.setAttribute("uv", new THREE.BufferAttribute(uvA, 2)); gg.setIndex(id); W.disposables.push(gg);
                var cm = new THREE.Mesh(gg, braM); cm.frustumCulled = false; cm.position.set(sd * .52, 0, 0); spin.add(cm);
                var rim = mesh(new THREE.TorusGeometry(.55, .028, 6, 32), std(new THREE.MatParams { color = "#ffffff", roughness = .5 }), cm); rim.scale.set(1, 1.12, 1);
                cups.push(new FlamingoCup { m = cm, g = gg, sd = sd, ph = JsMath.random() * 6, rim = rim });
            });
            { var br = mesh(new THREE.BoxGeometry(.16, .14, .06), std(new THREE.MatParams { color = "#ffffff" }), spin); var bow = mesh(new THREE.TorusGeometry(.06, .02, 6, 12), std(new THREE.MatParams { color = "#ff2a6a" }), spin); bow.position.set(0, -.1, .05); }
            var straps = JsArray.range(4).map((int _i) => rodBetween(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), .009, std(new THREE.MatParams { color = "#ffffff", roughness = .6 }), body, 4));
            var lineMat2 = std(new THREE.MatParams { color = "#e8f4ff", roughness = .3 }); var towLine = rodBetween(new THREE.Vector3(), new THREE.Vector3(0, 1, 0), .003, lineMat2, body, 3);
            /* a strandoló: napszemüveg, szalmakalap, mentőmellény; fogja a botot */
            var crew = new List<THREE.Object3D>();
            if (o.truthy("crew"))
            {
                var p = makePerson(new JsObj { ["top"] = or_<object>(o["top"], "#2fa85a"), ["bot"] = or_<object>(o["bot"], "#ff7a1a"), ["vest"] = "#ff7a1a", ["sunhat"] = or_<object>(o["hat"], "#e8d29a"), ["glasses"] = true, ["bareLegs"] = true, ["shoe"] = "#e8bc96", ["sleeve"] = false, ["seed"] = or_<object>(o["seed"], 4.0) });
                body.add(p); crew.push(p);
            }
            var S = new JsObj { ["side"] = 1.0, ["boom"] = .2, ["luff"] = 0.0, ["heel"] = 0.0, ["pitch"] = 0.0, ["spin"] = 0.0, ["awa"] = null, ["aws"] = 6.0, ["rud"] = 0.0, ["t"] = 0.0 };
            /* FELFÚJHATÓ KORMÁNYKERÉK (játékos, a flamingóhoz illő): rózsaszín úszógumi-kerék fehér küllőkkel, sárga labda-aggyal, felfújt oszlopon – feléd fordítva */
            var wheelG = new THREE.Group(); wheelG.position.set(-.05, .72, .3); body.add(wheelG); wheelG.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(0, 1.25, -.15), wheelG.position, new THREE.Vector3(0, 1, 0)));   /* a kerék a kormányos felé néz */
            var whR = new THREE.Group(); wheelG.add(whR);
            {
                var pk = std(new THREE.MatParams { color = "#ff6fae", roughness = .35, metalness = 0 }); var wh = std(new THREE.MatParams { color = "#ffffff", roughness = .35 }); var ye = std(new THREE.MatParams { color = "#ffd21a", roughness = .3 });
                var ring = mesh(new THREE.TorusGeometry(.2, .055, 12, 32), pk, whR); for (int k = 0; k < 8; k++) { var st = mesh(new THREE.TorusGeometry(.2, .057, 4, 4, TAU / 32), wh, whR); st.rotation.z = k * TAU / 8; }   /* fehér csíkok az úszógumin */
                for (int k = 0; k < 4; k++) { var sp = mesh(new THREE.CapsuleGeometry(.025, .26, 4, 8), wh, whR); sp.rotation.z = k * JsMath.PI / 4 * 2 + JsMath.PI / 4; }
                mesh(new THREE.SphereGeometry(.07, 16, 12), ye, whR); var valve = mesh(new THREE.CylinderGeometry(.012, .012, .03, 8), wh, whR); valve.rotation.x = JsMath.PI / 2; valve.position.set(.13, .13, .05);
                var post = new THREE.CylinderGeometry(.07, .1, .62, 16); post.translate(-.05, .72 - .31, .3 + .05); mesh(post, pk, body); _ = ring;
            }
            G.userData = JsObject.assign(G.userData ?? new JsObj(), new JsObj { ["S"] = S, ["body"] = body, ["mast"] = rod, ["deckY"] = .16, ["seat"] = new THREE.Vector3(0, .15, -.15), ["cls"] = "flamingo", ["hullLB"] = new List<double> { 1.12, .84 }, ["chartAt"] = new THREE.Vector3(.36, .78, .42), ["wheel"] = whR, ["toyChart"] = true });
            var _a = new THREE.Vector3(); var _b = new THREE.Vector3(); var _up = new THREE.Vector3(0, 1, 0);
            Action<THREE.Object3D, THREE.Vector3, THREE.Vector3> setLine = (m, a, b) => { _b.subVectors(b, a); double L = _b.length(); m.position.copy(a); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(_up, _b.normalize()); };
            Action<double> update = (dt) =>
            {
                S["t"] = S.num("t") + dt; double A = S["awa"] != null ? S.num("awa") : 60, U = or_(S.num("aws", 0), 6.0), sp = or_(S.num("spin", 0), 0.0);
                double side = S.num("side");
                /* törölköző-grósz: a szél alá áll (hátszélben kint, élesen behúzva), dagad, belobog */
                double bT = clamp(A - 18, 5, 82) * D2R * side;
                S["boomS"] = S["boomS"] == null ? bT : S.num("boomS") + (bT - S.num("boomS")) * JsMath.min(1, dt * (JsMath.sign(bT) != JsMath.sign(S.num("boomS")) ? 3 : 1.6)); S["boom"] = S.num("boomS");
                double sBoom = S.num("boom");
                double lf = JsMath.max(clamp(1 - (A - JsMath.abs(sBoom) * R2D - 4) / 8, 0, 1), clamp(1 - (A - 26) / 10, 0, 1)); S["luff"] = lf;
                boom.rotation.y = -sBoom; towel.update(dt, sBoom, lf, U, side, 1 - sp * .25);
                rod.rotation.z = -side * .05 * clamp(U / 7, .3, 1.2) * (1 - lf); rod.rotation.x = -.04 * clamp(U / 7, .3, 1.2);
                body.updateMatrixWorld(true); _b.set(RX + JsMath.sin(sBoom) * towW, .2 + .45 + boomY - .01, RZ - .02 - JsMath.cos(sBoom) * towW); setLine(towLine, _a.set(RX * .4, .7, .3), _b);   /* a szkóta a bum végétől a strandoló kezéhez */
                /* melltartó-spinakker */
                spin.visible = sp > .03; straps.forEach((m) => { m.visible = spin.visible; });
                if (spin.visible)
                {
                    double t = S.num("t");
                    double fill = clamp(U / 6, .35, 1.25), sa = -side * clamp(A - 100, 0, 75) * D2R * .55, flap = clamp(1 - sp * 1.4, 0, 1) + clamp((115 - A) / 20, 0, 1) * .6;
                    spin.rotation.set(-.12 * sp * fill, sa, JsMath.sin(t * 1.3) * .05 * sp); double hoist = .25 + .75 * JsMath.min(1, sp * 1.6); spin.scale.setScalar(hoist); spin.position.set(JsMath.sin(sa) * .5 * sp, 2.15 + .55 * sp + .05 * JsMath.sin(t * 1.7), 2.0 + .6 * sp);
                    cups.forEach((c) =>
                    {
                        var pa = c.g.attributes.position.array; double depth = .62 * sp * fill * (1 - .6 * clamp(flap, 0, 1)) * (1 + .08 * JsMath.sin(t * 2.2 + c.ph)), R0 = .55;
                        for (int j = 0; j <= CUPM; j++) for (int i = 0; i <= CUPN; i++)
                            {
                                int k = (j * (CUPN + 1) + i) * 3; double a = (double)i / CUPN * TAU, r = (double)j / CUPM, wob = flap > .05 ? .07 * flap * JsMath.sin(t * 11 - a * 2 + r * 4 + c.ph) * r : 0, bulge = JsMath.cos(r * JsMath.PI / 2) * depth;
                                pa[k] = (float)(JsMath.cos(a) * r * R0 * (1 + .04 * JsMath.sin(t * 3 + a))); pa[k + 1] = (float)(JsMath.sin(a) * r * R0 * 1.12); pa[k + 2] = (float)(bulge + wob);
                            }
                        c.g.attributes.position.needsUpdate = true; c.g.computeVertexNormals(); c.m.rotation.y = c.sd * (.18 + .1 * sp) + .04 * JsMath.sin(t * 2.6 + c.ph); c.m.rotation.x = -.08;
                    });
                    /* pántok: a két felső a bot csúcsához, a két oldalsó a csőrhöz és a strandolóhoz */
                    spin.updateMatrixWorld(true); body.updateMatrixWorld(true); var tip = new THREE.Vector3(RX, .2 + .45 + rodH, RZ); var beak = new THREE.Vector3(0, 1.9, 1.38); var hand = new THREE.Vector3(.2, .7, -.1);
                    cups.forEach((FlamingoCup c, int i) =>
                    {
                        var top = body.worldToLocal(c.m.localToWorld(new THREE.Vector3(c.sd * .15, .58, 0))); var sideP = body.worldToLocal(c.m.localToWorld(new THREE.Vector3(c.sd * .55, 0, 0)));
                        setLine(straps[i], top, tip); setLine(straps[2 + i], sideP, i != 0 ? hand : beak);
                    });
                }
                whR.rotation.z = or_(S.num("rud", 0), 0.0) * 2.4;   /* a felfújható kerék a kormányzással együtt fordul */
                double tt = S.num("t");
                body.rotation.set(S.num("pitch") + .04 * JsMath.sin(tt * 1.9), 0, S.num("heel") + .05 * JsMath.sin(tt * 1.4) + .025 * JsMath.sin(tt * 3.3), "YXZ");   /* 18:39: a matrac billeg és dől – a szél felőli oldala megemelkedik */
                head.rotation.y = .25 * JsMath.sin(tt * .6); head.rotation.x = .08 * JsMath.sin(tt * .9);
                crew.forEach((p) => { p.position.set(0, .14 - .45, -.25); p.rotation.y = 0; posePerson(p, dt, new JsObj { ["sit"] = 1.0, ["pull"] = true, ["armR"] = .2, ["legs"] = .35, ["turn"] = .3 * JsMath.sin(tt * .4), ["wave"] = S.num("waveT", 0) > 0 ? 1.0 : 0.0 }); });
            };
            G.userData["update"] = update;
            update(0); return G;
        }

        /* egy osztály hajómodellje (a Zephyr kivételével – az a 05b-ben készül) */
        public static THREE.Object3D makeClassBoat(string id, JsObj o)
        {
            var pf = W._famFull; W._famFull = o != null && o.truthy("full");
            try { return id == "finn" ? (THREE.Object3D)makeFinn(o) : id == "j420" ? (THREE.Object3D)make420(o) : id == "tutaj" ? (THREE.Object3D)makeRaft(o) : id == "flamingo" ? (THREE.Object3D)makeFlamingo(o) : null; }
            finally { W._famFull = pf; }
        }
    }
}
