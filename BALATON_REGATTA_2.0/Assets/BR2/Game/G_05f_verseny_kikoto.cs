// FILE: Assets/BR2/Game/G_05f_verseny_kikoto.cs
// 05f-verseny-kikoto.js → C#. A közös G osztály része.
using System;
using System.Collections.Generic;
using UnityEngine.Scripting;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/F. A KIKÖTŐ – a vitorlásverseny kezdőhelye (2026. nov. 14., a tulajdonos 8., 10., 15. kérése)
           A verseny nem a futammal indul, hanem a zamárdi kikötőben: fapallós móló, a kikötőhelyeken ringanak a választható hajók (Zephyr, Finn dingi, 420-as,
           rönktutaj, flamingó). Egy hajóra bökve a hajó a móló előtti forgókorongra kerül, és előtted forog – ott döntöd el, ezt választod-e.
           A kikötői menü: játékos (név a grószra, fénykép), hajó, beállítások (nehézség, kormány, ülő mód, táblák), oktató futam, eredmények és trófeák,
           többjátékos mód (meghívás, saját futam), indulás. Ide minden futam után vissza lehet térni. */
        public static readonly HbState HB = new HbState();

        public static JsObj buildHarbor()
        {
            var root = W.root; HB.clear();
            var far = new THREE.Group(); var env = new THREE.Group(); root.add(far); root.add(env); HB.env = env;
            HB.far = far; var oldSky = makeSky(far); HB.water = makeWater(env); makePhotoSky(far, oldSky, HB.water);
            /* part: Zamárdi, szemben Tihany */
            VRR.shoreG = new THREE.Group(); env.add(VRR.shoreG);
            try
            {
                var nl0 = (int)(VRR.lvl != 0 ? VRR.lvl : 1); stmLevels(vrCourse(nl0), vrVenue(nl0));
                var vz0 = VENUES.find((q) => q.str("id") == "zamardi"); var v0 = new Venue(); JsObject.assign(v0, vz0); v0.lat = vz0.lat; v0.lon = vz0.lon; v0.harbor = true;
                var c0 = new VrCourse(); c0.u = new double[] { 0, -1 };
                vrShoresSet(c0, v0);
            }
            catch (Exception e) { console.warn(e); }
            HB.lights = addLights(SUN.clone(), false);
            var wood = std(new THREE.MatParams
            {
                map = canvasTex(256, 256, (g, w, h) =>
                {
                    g.fillStyle = "#8a6a4a"; g.fillRect(0, 0, w, h);
                    for (var k = 0; k < 8; k++) { g.fillStyle = k % 2 != 0 ? "#7f5f40" : "#93724f"; g.fillRect(0, k * h / 8.0, w, h / 8.0 - 3); g.fillStyle = "rgba(30,18,8,.6)"; g.fillRect(0, (k + 1) * h / 8.0 - 3, w, 3); }
                    for (var k = 0; k < 160; k++) { g.fillStyle = $"rgba(40,25,10,{Js.str(JsMath.random() * .2)})"; g.fillRect(JsMath.random() * w, JsMath.random() * h, 20 + JsMath.random() * 60, 1); }
                }, new JsObj { ["repeat"] = new List<double> { 1, 12 } }),
                roughness = .9
            });
            var post = std(new THREE.MatParams { color = "#5d4630", roughness = .95 }); var white = std(new THREE.MatParams { color = "#f4f4f0", roughness = .5 }); var red = std(new THREE.MatParams { color = "#c8102e", roughness = .5 }); var steel = std(new THREE.MatParams { color = "#c9ccd0", metalness = .7, roughness = .3 });
            /* főmóló: 3 m széles, 46 m hosszú, a néző a móló elején áll, a móló a −z irányba fut */
            double pierL = 46; var pier = mesh(new THREE.BoxGeometry(3, .22, pierL), wood, env); pier.position.set(0, .55, -pierL / 2 + 2);
            for (double z = 2; z > -pierL + 2; z -= 3.2) { var zz = z; new double[] { -1.45, 1.45 }.forEach((x) => { var p = mesh(new THREE.CylinderGeometry(.13, .15, 2.4, 8), post, env); p.position.set(x, -.3, zz); }); }
            /* ujjmólók és kikötőhelyek mindkét oldalon */
            HB.berths = new List<HbBerth>(); var order = BOAT_ORDER.slice(); var slots = new List<double[]> { new double[] { -1, -8 }, new double[] { 1, -8 }, new double[] { -1, -18 }, new double[] { 1, -18 }, new double[] { -1, -31 } };
            order.forEach((id, i) =>
            {
                double sd = slots[i][0], z = slots[i][1]; bool big = id == "zephyr"; double fl = big ? 13 : 6; var f = mesh(new THREE.BoxGeometry(fl, .18, 1.1), wood, env); f.position.set(sd * (1.5 + fl / 2), .52, z + (big ? 4.2 : 2.6));
                for (var k = 0; k < 3; k++) { var p = mesh(new THREE.CylinderGeometry(.11, .12, 2.2, 8), post, env); p.position.set(sd * (1.6 + (k + .5) * fl / 3), -.3, z + (big ? 4.2 : 2.6)); }
                var bol = mesh(new THREE.CylinderGeometry(.09, .12, .35, 10), steel, env); bol.position.set(sd * 1.3, .8, z);
                HB.berths.push(new HbBerth { id = id, sd = sd, z = z, x = sd * (1.5 + (big ? 8.8 : 3.1)), big = big });
            });
            /* lámpák, mentőöv, zászlók, kikötői iroda „ZEPHYR KIKÖTŐ” felirattal */
            for (double z = -4; z > -pierL; z -= 12) { var zz = z; new double[] { -1.35, 1.35 }.forEach((x) => { var lp = mesh(new THREE.CylinderGeometry(.04, .05, 2.6, 8), std(new THREE.MatParams { color = "#1d232b" }), env); lp.position.set(x, 1.95, zz); var lh = mesh(new THREE.SphereGeometry(.13, 12, 8), std(new THREE.MatParams { color = "#fff6d6", emissive = "#ffe9a8", emissiveIntensity = .6 }), env); lh.position.set(x, 3.3, zz); }); }
            { var ring = mesh(new THREE.TorusGeometry(.32, .08, 10, 24), std(new THREE.MatParams { color = "#ff7a1a", roughness = .5 }), env); ring.position.set(1.42, 1.3, -2.5); ring.rotation.y = JsMath.PI / 2; }
            /* 2026-11-15 este: a móló elején a régi fehér „iroda-doboz” helyett (eltakarta a mólót) kapu: két fehér oszlop, rajta a sötétkék, arany szegélyű
               „ZEPHYR KIKÖTŐ” tábla – mindkét oldalán felirattal; a mólón végigsétálva a végén a versenyiroda (a rajt) vár */
            {
                var A = new THREE.Group(); A.position.set(0, .66, 1.5); env.add(A); var wpost = std(new THREE.MatParams { color = "#f5f4ef", roughness = .5 }); var navyA = std(new THREE.MatParams { color = "#0b2f5e", roughness = .5 }); var goldA = std(new THREE.MatParams { color = "#d4a13a", metalness = .8, roughness = .3 });
                new double[] { -1.75, 1.75 }.forEach((x) => { mesh(new THREE.CylinderGeometry(.11, .13, 3.6, 16).translate(x, 1.8, 0), wpost, A); mesh(new THREE.SphereGeometry(.15, 16, 12).translate(x, 3.66, 0), goldA, A); mesh(new THREE.CylinderGeometry(.2, .22, .2, 16).translate(x, .1, 0), navyA, A); });
                mesh(new THREE.BoxGeometry(3.9, .7, .16).translate(0, 3.15, 0), navyA, A); mesh(new THREE.BoxGeometry(3.98, .05, .2).translate(0, 3.52, 0), goldA, A); mesh(new THREE.BoxGeometry(3.98, .05, .2).translate(0, 2.78, 0), goldA, A);
                var sg = canvasTex(1536, 280, (g, w, h) => { g.fillStyle = "#0b2f5e"; g.fillRect(0, 0, w, h); g.textAlign = "center"; g.fillStyle = "#ffd166"; g.font = $"900 132px {UIF}"; g.fillText("ZEPHYR KIKÖTŐ", w / 2.0, 140); g.fillStyle = "#fff"; g.font = $"700 58px {UIF}"; g.fillText("Balaton Sailing VR  ·  a rajt a móló végén  ▸", w / 2.0, 236); }, null);
                new double[] { 1, -1 }.forEach((sd) => { var pl = mesh(new THREE.PlaneGeometry(3.8, .66), basic(new THREE.MatParams { map = sg }), A); pl.position.set(0, 3.15, sd * .085); if (sd < 0) pl.rotation.y = JsMath.PI; });
            }
            /* (a móló végi két zászló a versenyirodára költözött – 05t) */
            /* a kikötött hajók – mindegyik rámutatható / rábökhető */
            HB.boats = HB.berths.map((b) =>
            {
                THREE.Object3D g;
                if (b.id == "zephyr")
                {
                    g = makeBoat(new JsObj { ["detail"] = 0.0, ["vis"] = true, ["crew"] = 0.0, ["hull"] = "#f5f2e8", ["boot"] = "#141d4d", ["stripe"] = "#141d4d", ["jib"] = "#f6f4ec", ["main"] = "#d61f26", ["num"] = " ", ["cls"] = " ", ["logoImg"] = "img/zephyr-hajo-logo.png", ["reg"] = "H-30381", ["lazyBag"] = "#6e1423", ["nsCol"] = "#3f6fa6", ["teakDeck"] = true, ["spin"] = new List<string> { "#ffffff", "#ffffff", "#f3f3ee" }, ["spinArt"] = true, ["sailName"] = or_(vrProfile().name, "") }); g.scale.setScalar(VR_SC);
                    /* 2026-11-15 (kikötő-jelentés 2.1): fedélzet + kokpitpadló (vis: true) és vízmaszk – a hajótestben nem látszik a tó */
                    {
                        var bb = new THREE.Box3(); g.updateMatrixWorld(true); g.userData["body"] = g.children[0];
                        var hm = g.children[0].children.Count > 0 ? g.children[0].children[0] : null;
                        if (hm != null && hm.geometry != null) { hm.geometry.computeBoundingBox(); bb.copy(hm.geometry.boundingBox); var sz0 = bb.getSize(new THREE.Vector3()); g.userData["hullLB"] = new List<double> { sz0.z * .47, sz0.x * .46 }; }
                    }
                }
                else g = makeClassBoat(b.id, new JsObj { ["zephyr"] = b.id == "j420" || b.id == "finn", ["crew"] = 0.0, ["name"] = or_(vrProfile().name, ""), ["num"] = "HUN " + (b.id == "j420" ? "420" : "7"), ["seed"] = 3.0 });
                g.position.set(b.x, 0, b.z); g.rotation.y = b.sd > 0 ? JsMath.PI / 2 : -JsMath.PI / 2; env.add(g);
                var S = g.userData.Get<JsObj>("S"); S["awa"] = 160.0; S["aws"] = 3.0; S["side"] = 1.0; if (S["spin"] != null) S["spin"] = 0.0;
                var sz = b.big ? new double[] { 6, 12, 16 } : new double[] { 3.2, 5, 5.5 }; var hit = mesh(new THREE.BoxGeometry(sz[2], sz[1], sz[0]), basic(new THREE.MatParams { visible = false }), env); hit.position.set(b.x, sz[1] / 2, b.z); hit.material.visible = false;
                var lbl = labelSprite(new List<string> { BOATCLS[b.id].n, "bökj rá – megnézem" }, new JsObj { ["size"] = b.big ? 3.6 : 2.4, ["fs"] = 60.0, ["w"] = 760.0 }); env.add(lbl); lbl.position.set(b.x, b.big ? 15 : 7.5, b.z);
                var o = new HbBoat { b = b, g = g, hit = hit, lbl = lbl, hov = false, ph = rand() * 9 };
                hit.userData["xr"] = new XrHandler { hover = (on, h0, key) => { o.hov = on; }, click = (h0, s0, key) => { if (HB.walk && SCH.R == null && hbNearBoat(o)) hbPreview(b.id); } }; T.xr.extra.add(hit); W.objs.push(hit); return o;
            });
            HB.sel = vrClsId(); HB.prev = null; HB.mode = "menu";
            HB.gulls = makeGulls(env);
            try { hbDecor(env); } catch (Exception e) { console.warn("kikötő-díszlet", e); }
            try { hbStation(env); } catch (Exception e) { console.warn("versenyiroda", e); }   /* 2026-11-15 este: a rajt a móló végén (05t) */
            /* 2026-11-15 (kikötő-jelentés): saját part (strand, sétány, napozórét, platánok, hullámtörő), a 8 oktatóház és a tantermek */
            try { harborLand(env); } catch (Exception e) { console.warn("kikötő-part", e); }
            try { schoolBuild(env); } catch (Exception e) { console.warn("vitorlásiskola", e); }
            try { housesBuild(env); } catch (Exception e) { console.warn("oktatóházak", e); }
            try { roomsBuild(env); } catch (Exception e) { console.warn("tantermek", e); }
            try { hzInnerSplit(); } catch (Exception e) { console.warn("házbelsők", e); }   /* 2026-11-15: a házak belseje csak közelről rajzolódik */
            try { hbPolish(env); } catch (Exception e) { console.warn("kikötő-hangulat", e); }   /* 2026-11-15 este: horgony-emlékmű, fényfüzér, sétányi lámpák, virágládák (05u) */
            /* szakértői jelentés B.25: nyilvános hálózathoz csak online módban kapcsolódunk (egyedül játszva nem) */
            try { var z = wzLoad(); if (z != null && z.mode == "online") netStart(); } catch (Exception) { }
            faceYaw(0);
            audioStart(new JsObj { ["water"] = .05, ["wind"] = .02 });
            try { msStart(W.root, 3); } catch (Exception) { }
            /* 2026-11-14 22:48: a fekete bemutatóterem (Balaton Sailing VR menü) és a mólón járható felületek (séta a kikötőben) */
            try { wzBuild(root); } catch (Exception e) { console.warn("menü-terem", e); }
            hbTpSurf(env, 0, -pierL / 2 + 2, 2.8, pierL, .67, .45); HB.berths.forEach((b) => { double fl = b.big ? 13 : 6; hbTpSurf(env, b.sd * (1.5 + fl / 2), b.z + (b.big ? 4.2 : 2.6), fl, 1.0, .67, .4); }); HB.pos = new VrPt { x = 0, z = 0 };
            HB.wz = wzLoad();
            {
                var st = W._hbState; var at = W._hbAt; W._hbState = null; W._hbAt = null; W._hbWalk = false;
                /* 2026-11-15 este (tulajdonos: „a kikötőben kezdődik a játék, a móló végén a vitorlázás megkezdése”): a kikötő mindig sétával indul a kikötői téren;
                   futam után („Kikötő”) a versenyirodánál; VR-be lépéskor / kilépéskor ott folytatódik, ahol voltál (a menüben is) */
                if (st != null && st.truthy("wiz")) { HB.pos = st.Get<VrPt>("pos") ?? new VrPt { x = 0, z = -45.5 }; wzGo((int)or_(st.num("step", 0), 1)); }
                else { hbWalk(true); if (st != null && st["pos"] != null) { HB.pos = st.Get<VrPt>("pos"); } else if (at == "station") { HB.pos = new VrPt { x = 0, z = -45.5 }; } else { HB.pos = new VrPt { x = -1.0, z = 4.6 }; } faceYaw(st != null && st["yaw"] != null ? st.num("yaw") : 0); }
            }
            W._hb = new JsObj { ["preview"] = (Action<string>)hbPreview, ["board"] = (Action<string>)hbBoard, ["go"] = (Action<bool, double, bool, bool>)hbGo, ["HB"] = HB, ["wz"] = (Action<double>)(s => wzGo((int)s)), ["walk"] = (Action<bool>)(on => hbWalk(on)), ["school"] = (Action)(() => hbSchool()), ["SCH"] = SCH, ["rooms"] = ROOMS, ["sit"] = (Action<object>)(r => roomSit((Room)r)), ["stand"] = (Action)(() => roomStand()), ["houses"] = HOUSES, ["LAND"] = LAND, ["greet"] = GREET, ["vhash"] = (Func<string, object>)(s => vHash(s)), ["start"] = (Action)(() => { wzPlan(); wzStart(); }) };
            /* 2026-11-15 (tulajdonos: „nem lehet megfordulni … ott a tenyér menü, ha valamire szükség van”): a tenyérmenüben forgás és lépés,
               a házban a tanterem minden gombja; a kontroller karjával is fordulsz (balra/jobbra 45°) és lépsz (előre/hátra) */
            return new JsObj { ["noPanel"] = true, ["menu"] = (Action)(() => hbMenu()), ["tick"] = (Action<double>)hbTick, ["panel"] = (Action<PanelApi>)hbPanel, ["hud"] = (Action<HudApi>)hbHud, ["stick"] = (Action<double, double>)hbStick, ["wrist"] = (Func<List<object[]>>)hbWrist };
        }

        /* ---------------------------------------------------------------- 2026-11-14: balatoni kikötői részletek – viharjelző oszlop (a keleti medence valódi fokozatával),
           hattyúk, nádas a part mentén, útjelző tábla a valódi távolságokkal, pad, virágládák */
        public static void hbDecor(THREE.Group env)
        {
            var white = std(new THREE.MatParams { color = "#f2f2ee", roughness = .5 }); var dark = std(new THREE.MatParams { color = "#2a2e33", roughness = .6 }); var yel = std(new THREE.MatParams { color = "#f2c21a", roughness = .45 });
            /* (a viharjelző lámpa a versenyiroda jelzőárbocára költözött – 05t) */
            /* útjelző tábla a móló elején: a valódi távolságok légvonalban */
            {
                var hc = balHarborCentre(); double hx = hc[0], hz = hc[1];
                Func<double, double, string> dist = (la, lo) => { var xz = balXY(la, lo); double x = xz[0], z = xz[1]; return (JsMath.hypot(x - hx, z - hz) / 1000).toFixed(1).replace(".", ","); };
                Func<double, double, double> brg = (la, lo) => { var xz = balXY(la, lo); double x = xz[0], z = xz[1]; return JsMath.atan2(x - hx, -(z - hz)); };
                var T0 = new List<(string n, double la, double lo)> { ("Tihanyi apátság", 46.91389, 17.88944), ("Balatonfüred", 46.9537, 17.8955), ("Siófok, víztorony", 46.90541, 18.0522), ("Szántódi rév", 46.8793, 17.9006), ("Badacsony", 46.80351, 17.49584) };
                var G0 = new THREE.Group(); G0.position.set(-6.0, .66, 2.0); env.add(G0);   /* 2026-11-15 este: a tér nyugati sarkán (eddig az iskola névtáblája elé lógott) */
                mesh(new THREE.CylinderGeometry(.06, .07, 3.2, 8).translate(0, 1.6, 0), std(new THREE.MatParams { color = "#5d4630", roughness = .9 }), G0);
                T0.forEach((r, i) =>
                {
                    string n = r.n; double la = r.la, lo = r.lo;
                    var tx = canvasTex(512, 96, (g, w, h) => { g.fillStyle = "#0b3a5e"; g.fillRect(0, 0, w, h); g.strokeStyle = "#e9c46a"; g.lineWidth = 6; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = "#fff"; g.font = "800 40px system-ui, sans-serif"; g.fillText(n, 22, 62); g.textAlign = "right"; g.fillStyle = "#ffd166"; g.fillText(dist(la, lo) + " km", w - 22, 62); }, null);
                    // BR2-TODO: a réteg nem ismer anyagtömböt (6 lapanyag a dobozon) – a dobozt a sötétkék anyaggal rajzoljuk, az elő- és hátlap (+z/−z) feliratát két síklap adja ugyanott.
                    var b = mesh(new THREE.BoxGeometry(1.5, .28, .04), std(new THREE.MatParams { color = "#0b3a5e" }), G0);
                    var fA = mesh(new THREE.PlaneGeometry(1.5, .28), basic(new THREE.MatParams { map = tx }), b); fA.position.set(0, 0, .0201);
                    var fB = mesh(new THREE.PlaneGeometry(1.5, .28), basic(new THREE.MatParams { map = tx }), b); fB.position.set(0, 0, -.0201); fB.rotation.y = JsMath.PI;
                    var a = brg(la, lo);
                    b.position.set(JsMath.sin(a) * .7, 2.95 - i * .34, -JsMath.cos(a) * .7); b.rotation.y = -a + JsMath.PI / 2;
                });
                var lbl = labelSprite(new List<string> { "Zamárdi · Balaton", "a táblán a valódi távolságok, légvonalban" }, new JsObj { ["size"] = 1.4, ["fs"] = 54.0, ["w"] = 760.0 }); lbl.position.set(0, 3.7, 0); G0.add(lbl); HB.signLbl = lbl;
            }
            /* pad és virágládák a móló elején */
            {
                var wood = std(new THREE.MatParams { color = "#8a6a4a", roughness = .8 }); var G0 = new THREE.Group(); G0.position.set(-1.15, .66, -10); env.add(G0); mesh(new THREE.BoxGeometry(.45, .06, 1.6).translate(0, .45, 0), wood, G0); mesh(new THREE.BoxGeometry(.06, .45, 1.6).translate(-.2, .7, 0), wood, G0); new double[] { -.7, .7 }.forEach((z) => mesh(new THREE.BoxGeometry(.4, .45, .06).translate(0, .22, z), dark, G0));
                new List<double[]> { new double[] { -1.25, -2.8 }, new double[] { 1.25, -20.5 }, new double[] { -1.25, -27 } }.forEach((xz) =>
                {
                    double x = xz[0], z = xz[1]; var b = mesh(new THREE.BoxGeometry(.32, .3, .9), wood, env); b.position.set(x, .8, z);
                    for (var k = 0; k < 9; k++) { var f = mesh(new THREE.SphereGeometry(.07, 6, 5), std(new THREE.MatParams { color = new[] { "#e63946", "#ffb703", "#f1faee", "#c77dff" }[k % 4], roughness = .7 }), env); f.position.set(x + (JsMath.random() - .5) * .24, 1.0 + JsMath.random() * .08, z + (JsMath.random() - .5) * .8); }
                });
            }
            /* nádas a part közelében, a móló két oldalán */
            {
                var rm = std(new THREE.MatParams { color = "#9a9a58", roughness = .9 }); var hm = std(new THREE.MatParams { color = "#6b4a2a", roughness = .9 }); var parts = new List<THREE.BufferGeometry>();
                var RgL = new double[][] { new double[] { -52, -31 }, new double[] { -24, -9 }, new double[] { 19.5, 23 } };
                for (var k = 0; k < 420; k++)
                {
                    var Rg = RgL[k % 3]; double x = Rg[0] + JsMath.random() * (Rg[1] - Rg[0]), z = landShore(x) - .6 - JsMath.pow(JsMath.random(), 1.6) * 6, h = 1.6 + JsMath.random() * 1.2;   /* 2026-11-15: a nádas a vízben, a strand mellett */
                    var g = new THREE.CylinderGeometry(.012, .02, h, 3); g.rotateZ((JsMath.random() - .5) * .25); g.translate(x, h / 2 - .2, z); parts.push(g);
                    if (k % 4 == 0) { var t = new THREE.CylinderGeometry(.035, .035, .22, 5); t.translate(x, h - .2, z); parts.push(t); }
                }
                var merged = mergeGeoms(parts.map((g) => (g, new THREE.Matrix4()))); W.disposables.push(merged); var m = new THREE.Mesh(merged, rm); env.add(m); _ = hm;
            }
            /* hattyúk */
            HB.swans = new List<double[]> { new double[] { -14, -26, 7, .05 }, new double[] { 16, -34, 9, -.04 }, new double[] { -22, -55, 6, .06 } }.map((q0) =>
            {
                double cx = q0[0], cz = q0[1], r = q0[2], w2 = q0[3];
                var g = new THREE.Group(); var wm = std(new THREE.MatParams { color = "#fbfbf8", roughness = .55 });
                var body = mesh(new THREE.SphereGeometry(.3, 14, 10), wm, g); body.scale.set(1, .62, 1.6); body.position.y = .12; var tail = mesh(new THREE.ConeGeometry(.16, .3, 10), wm, g); tail.rotation.x = -2.2; tail.position.set(0, .26, -.48);
                new double[] { -1, 1 }.forEach((sd) => { var wg = mesh(new THREE.SphereGeometry(.2, 10, 8), wm, g); wg.scale.set(.5, .55, 1.4); wg.position.set(sd * .2, .25, -.05); wg.rotation.x = -.25; });
                var neck = new THREE.Group(); neck.position.set(0, .22, .36); g.add(neck); double py = 0, pz = 0;
                for (var i = 0; i < 7; i++) { double a = -.15 + i * .2; var sg = mesh(new THREE.SphereGeometry(.065 - i * .003, 8, 6), wm, neck); py += JsMath.cos(a) * .1; pz += JsMath.sin(a) * .045 - (i > 4 ? .03 : 0); sg.position.set(0, py, pz); }
                var head = mesh(new THREE.SphereGeometry(.075, 10, 8), wm, neck); head.position.set(0, py + .03, pz + .04); head.scale.set(.85, .85, 1.3);
                var beak = mesh(new THREE.ConeGeometry(.035, .14, 8), std(new THREE.MatParams { color = "#ff7a1a", roughness = .5 }), neck); beak.rotation.x = JsMath.PI / 2 + .35; beak.position.set(0, py + .0, pz + .16); var knob = mesh(new THREE.SphereGeometry(.03, 8, 6), dark, neck); knob.position.set(0, py + .04, pz + .1);
                env.add(g); return new HbSwan { g = g, neck = neck, cx = cx, cz = cz, r = r, w = w2, a = JsMath.random() * TAU };
            });
        }

        /* 2026-11-15 (szakértői jelentés F.5): KIKÖTŐI HANGKÉP – időnként a móló deszkáinak nyikorgása; a víz csobogása a cölöpökön (a környezeti csatornán).
           (Az árbocok „ting-ting”-je 2026-11-16-án a tulajdonos kérésére kikerült.) */
        public static void hbAmbience(double dt)
        {
            var a = T.ac(); if (a == null || HB.boats == null || HB.boats.Count == 0) return; HB.amb = HB.amb ?? new HbAmb { ting = 1.5, creak = 6, lap = 2 };
            var A = HB.amb; A.ting -= dt; A.creak -= dt; A.lap -= dt;
            /* 2026-11-16 02:40 (tulajdonos: „ezt a csilingelő hangot szüntesd meg … a kikötő hangját akartad utánozni, de ez egy üveg eolhárfa hangja – és idegesítő”):
               az árbocok szintetizált „ting-ting”-je TÖRÖLVE – a kikötőben csak a víz csobogása és a móló nyikorgása szól */
            if (A.creak <= 0 && HB.walk)
            {
                A.creak = 7 + JsMath.random() * 12;
                try
                {
                    var t = a.currentTime; var n = a.createBufferSource(); n.buffer = T.noiseBuf; // BR2-TODO: a JS T.noiseBuf(.8) hosszt kér; a réteg egy közös 2 s-os puffert ad
                    var f = a.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 18;
                    f.frequency.setValueAtTime(380 + JsMath.random() * 200, t); f.frequency.linearRampToValueAtTime(220 + JsMath.random() * 120, t + .6); var g = a.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .08); g.gain.exponentialRampToValueAtTime(.001, t + .7);
                    n.connect(f).connect(g).connect(T.outBus); // BR2-TODO: T.outBus("amb") – a rétegben egyetlen busz van
                    n.start(t); n.stop(t + .8);
                }
                catch (Exception) { }
            }
            if (A.lap <= 0)
            {
                A.lap = .7 + JsMath.random() * 1.8;
                try
                {
                    var t = a.currentTime; var n = a.createBufferSource(); n.buffer = T.noiseBuf; // BR2-TODO: T.noiseBuf(.4)
                    var f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 500 + JsMath.random() * 400;
                    var g = a.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06 + JsMath.random() * .05, t + .05); g.gain.exponentialRampToValueAtTime(.001, t + .35); n.connect(f).connect(g).connect(T.outBus); n.start(t); n.stop(t + .4);
                }
                catch (Exception) { }
            }
        }

        public static void hbTick(double dt)
        {
            if (HB.wizOn) { try { msTick(dt); } catch (Exception) { } wzTick(dt); try { locTick(dt); } catch (Exception) { } return; }
            try { stmTick(dt, false); } catch (Exception) { }
            try { hbAmbience(dt); } catch (Exception) { }
            try { msTick(dt); } catch (Exception) { }
            try
            {
                var list = (HB.boats ?? new List<HbBoat>()).map((o) => o.g).concat(HB.prev != null ? new List<THREE.Object3D> { HB.prev.g } : new List<THREE.Object3D>());
                hullMaskSet(HB.water != null ? HB.water.userData.Get<THREE.Material>("mat") : null, list);
            }
            catch (Exception) { }
            var hp = HB.pos ?? new VrPt { x = 0, z = 0 };
            double hpx = hp.x, hpz = hp.z; if (HB.walk) { var lp = locP(); hpx = lp.x; hpz = lp.z; }
            double fy = HB.walk ? landWalkY(hpx, hpz) : .66, sit = HB.seat ? (T.inVR ? (VRR.seated ? 0 : .42) : .44) : 0; W.root.position.set(-hp.x, (T.inVR ? -fy : -fy - 1.62) + sit, -hp.z); W.root.quaternion.identity();   /* 2026-11-15: a parton a felszín, a házakban a padló a talaj; ülve 42–44 cm-rel lejjebb a szem */   /* séta: a választott pallópontra lépsz · a móló felszíne a padló (VR) / a szemmagasság alatt 1,62 m (2D) */
            var wmat = HB.water.userData.Get<THREE.Material>("mat"); wmat.uniforms["uT"].f = W.t; wmat.uniforms["uOff"].v2.set(0, 0);
            if (HB.storm != null)
            {
                double l = or_(STM.lv.get("keleti"), 0); double per = l == 2 ? 60.0 / 90 : l == 1 ? 60.0 / 45 : 0; bool on = per != 0 && (W.t % per) / per < .34;
                HB.storm.Get<THREE.Object3D>("glow").visible = on; HB.storm.Get<THREE.Object3D>("lamp").material.color.set(on ? "#ffe066" : l != 0 ? "#7a6420" : "#4a4a40");
            }
            (HB.swans ?? new List<HbSwan>()).forEach((q, i) => { q.a += dt * q.w; q.g.position.set(q.cx + JsMath.cos(q.a) * q.r, JsMath.sin(W.t * 1.3 + i) * .03, q.cz + JsMath.sin(q.a) * q.r * .6); q.g.rotation.y = -q.a + (q.w > 0 ? JsMath.PI : 0); q.neck.rotation.x = .08 * JsMath.sin(W.t * .7 + i * 2); });
            HB.boats.forEach((o) =>
            {
                var S = o.g.userData.Get<JsObj>("S"); S["heel"] = JsMath.sin(W.t * .9 + o.ph) * .03; S["pitch"] = JsMath.sin(W.t * .71 + o.ph) * .003;   /* 2026-11-16 03:06: a dőlés az eredeti (tulajdonos); csak a bólintás csendesebb */
                o.g.position.y = JsMath.sin(W.t * .55 + o.ph) * .015; S["awa"] = 150 + 20 * JsMath.sin(W.t * .2 + o.ph); S["aws"] = 2.5;
                o.g.visible = !(HB.prev != null && HB.prev.id == o.b.id); if (o.g.visible) o.g.userData.Get<Action<double>>("update")(dt);
                o.lbl.visible = HB.prev == null && !SCH.inside && (!HB.walk || JsMath.hypot(hp.x - o.b.x, hp.z - o.b.z) < (o.b.big ? 11 : 7.5)); o.hit.visible = !SCH.inside && (!HB.walk || hbNearBoat(o));   /* kikötő-jelentés 2.3: csak a közeli hajó felirata */
                o.lbl.material.opacity = o.hov ? 1 : .85; double k = o.hov ? 1.12 : 1; o.lbl.scale.set((o.b.big ? 3.6 : 2.4) * k, o.lbl.scale.y / o.lbl.scale.x * (o.b.big ? 3.6 : 2.4) * k, 1);
            });
            new List<string> { "flag0", "flag1" }.forEach((k) =>
            {
                var f = k == "flag0" ? HB.flag0 : HB.flag1; if (f == null) return; var pa = f.geometry.attributes.position; var b0 = f.userData.Get<float[]>("base");
                for (var i = 0; i < pa.count; i++) { double x = b0[i * 3]; pa.array[i * 3 + 2] = (float)(JsMath.sin(x * 5 - W.t * 6) * .08 * (x + .7)); }
                pa.needsUpdate = true;
            });
            if (HB.gulls != null) HB.gulls.tick(dt, 0, -20);
            /* előnézet: a hajó a móló előtti forgókorongon forog */
            if (HB.prev != null)
            {
                var P = HB.prev; P.rot += dt * .45; P.g.rotation.y = P.rot; P.g.position.y = P.y0 + JsMath.sin(W.t * 1.2) * .04; var S = P.g.userData.Get<JsObj>("S"); S["awa"] = 70 + 50 * JsMath.sin(W.t * .3); S["aws"] = 5.0; S["side"] = JsMath.sin(W.t * .15) > 0 ? 1.0 : -1.0;
                if (S["spin"] != null && P.id != "zephyr") S["spin"] = clamp(JsMath.sin(W.t * .25) * 2, 0, 1); P.g.userData.Get<Action<double>>("update")(dt); P.disc.rotation.y = P.rot;
            }
            try { schoolTick(dt); } catch (Exception e) { console.warn("iskola", e); }
            try { hbStationTick(dt); } catch (Exception e) { if (HB.stErr == 0) { HB.stErr = 1; console.warn("versenyiroda", e); } }
            try { locTick(dt); } catch (Exception e) { if (HB.locErr == 0) { HB.locErr = 1; console.warn("mozgás", e); } }
            try { houseTick(dt); var foam = LAND.Get<THREE.Texture>("foam"); if (foam != null) foam.offset.set((W.t * .01) % 1, JsMath.sin(W.t * .7) * .06); } catch (Exception) { }
            uiTickAll(dt); if (NET.on) { vrNetTick(dt); if (HB.page == "net" && HB.B != null) HB.B.dirty = 1; }
        }

        public static void hbPanel(PanelApi P)
        {
            P.title("Zephyr kikötő · vitorlásverseny", $"Hajó: {boatCls(HB.sel).n} · játékos: {or_(vrProfile().name, "névtelen")}");
            P.row(0, "Bökj rá egy kikötött hajóra: előtted megforog, és kiválaszthatod. A kikötői menüben minden beállítás megvan.", "#ffd166");
            P.buttons(new List<(string, Action, bool)> { ("⛵ Indulás", () => hbGo(false), false), ("⚓ Kikötői menü", (Action)hbMenu, false), ("‹ " + BACK_T(), () => W.close(), false) });
        }

        public static void hbHud(HudApi H)
        {
            H.title("Zephyr kikötő · vitorlásverseny", $"Hajó: {boatCls(HB.sel).n} · bökj rá egy kikötött hajóra"); H.steer(new List<(string, Action, bool)> { ("⛵ A rajthoz", () => hbToStation(), false), ("🏁 Verseny indítása", () => hbStationGo(), false) }, () => { });
            bool coarse = false; // BR2-TODO (2D felület): matchMedia("(pointer: coarse)").matches – a rétegben nincs matchMedia
            H.hint(coarse ? "Séta: a bal alsó kör-karral · nézelődés: húzd az ujjad · a móló végén, a versenyirodánál indul a verseny" : "Séta: W A S D vagy a nyilak · fordulás: Q / E vagy egérrel húzva · a móló végén, a versenyirodánál indul a verseny");
        }

        /* indulás a versenyre (W.open("race") a kikötő helyett közvetlenül a futamot nyitja) */
        public static void hbGo(bool tut, double lvl = 0, bool force = false, bool night = false)
        {
            if (night) VRR.nightForce = true; else if (!HB.wzKeep) VRR.nightForce = null;
            if (!tut && !force && NET.on && netActive().Count > 0 && NET.queue == null) { NET.queue = new NetQueue { t = Date.now(), ann = 0 }; netPost(new JsObj { ["k"] = "q", ["on"] = 1.0, ["cls"] = HB.sel }); hbBoard("net"); return; }
            try { localStorage.setItem("zephyr-hajo", or_(HB.sel, vrClsId())); } catch (Exception) { }
            uiCloseAll(); VRR.forceCls = null; if (tut) VRR.lvl = 0; else if (lvl != 0) VRR.lvl = lvl; else if (VRR.lvl == 0) VRR.lvl = (VRR.series != null && VRR.series.races != null ? VRR.series.races.Count % 5 : 0) + 1;
            setTimeout(() => { W._raceGo = true; W.open("race"); }, 30);
        }

        /* ---------------------------------------------------------------- hajó-előnézet a forgókorongon */
        /* egy kikötött hajó csak a sétán, házon kívül és a közeléből választható ki (a falon át véletlenül se ugorjon elő a forgó hajó) */
        public static bool hbNearBoat(HbBoat o) { var p = HB.pos ?? new VrPt { x = 0, z = 0 }; return JsMath.hypot(p.x - o.b.x, p.z - o.b.z) < (o.b.big ? 16 : 12); }

        /* 2026-12-16: a séta-motor vrPanel.turn-je nincs meg (a csonk csak a panelt forgatta, a játékost nem) – a játékos fordítása közvetlenül */
        public static void hbTurn(double a) { try { faceYaw(T.camYaw() + a); } catch (Exception) { } }

        /* lépés 1,2 m-t a nézés irányába – csak járható felületre (a teleport-felületekre lefelé nézve) */
        public static void hbStep(double dir)
        {
            if (!HB.walk) return; if (HB.seat) { roomStand(); return; } var p = HB.pos ?? new VrPt { x = 0, z = 0 }; double yaw = 0; try { yaw = T.camYaw(); } catch (Exception) { }
            double nx = p.x - JsMath.sin(yaw) * 1.2 * dir, nz = p.z - JsMath.cos(yaw) * 1.2 * dir;
            var rc = new THREE.Raycaster(); var surf = new List<THREE.Object3D>(); try { T.xr.extra.forEach((o) => { if (o.userData != null && o.userData.truthy("tp") && o.parent != null) surf.push(o); }); } catch (Exception) { }
            var o0 = new THREE.Vector3(nx, 6, nz); W.root.localToWorld(o0); rc.set(o0, new THREE.Vector3(0, -1, 0)); rc.far = 12; var hits = rc.intersectObjects(surf, false); var h = hits.Count > 0 ? hits[0] : null;
            var xh = h != null ? h.@object.userData.Get<XrHandler>("xr") : null;
            if (h != null && xh != null && xh.click != null) xh.click(h, null, null); else { try { uiSnd("warn"); } catch (Exception) { } }
        }

        public static void hbStick(double ax, double ay) { if (locActive()) return;   /* sétában a kar folyamatosan működik (05s – Mozgás 2.0) */ if (JsMath.abs(ax) >= JsMath.abs(ay)) hbTurn(ax > 0 ? -JsMath.PI / 4 : JsMath.PI / 4); else hbStep(ay < 0 ? 1 : -1); }

        public static List<object[]> hbWrist()
        {
            var it = new List<object[]> { new object[] { "🧭", "Forgás és mozgás", locMenu() } };
            var R = SCH.R;
            if (R != null)
            {
                var n = R.h.name;
                it.push(new object[] { "🎓", n, new List<object[]> {
                    HB.seat ? new object[] { "🧍", "Felállok", (Action)(() => roomStand()) } : new object[] { "🪑", "Leülök a táblával szemben", (Action)(() => roomSit(R)) },
                    new object[] { R.playing ? "⏸" : "▶", R.playing ? "Szünet" : (R.t > 0 ? "Folytatás" : "Teljes anyag sorban"), (Action)(() => { if (R.playing || R.t > 0) roomPause(R); else { R.mode = "all"; roomGo(R, 0, true); } }) },
                    new object[] { "⏭", "Következő lecke", (Action)(() => roomGo(R, R.i + 1, true)) }, new object[] { "⏮", "Előző lecke", (Action)(() => roomGo(R, R.i - 1, true)) },
                    new object[] { SCH.voice ? "🔇" : "🔊", SCH.voice ? "Hang ki" : "Hang be", (Action)(() => { SCH.voice = !SCH.voice; if (!SCH.voice) roomHush(); }) },
                    new object[] { "🚪", "Ki a házból", (Action)(() => schoolLeave(false)) } } });
            }
            it.push(new object[] { "⛵", "A rajthoz (a móló végére)", (Action)(() => hbToStation()) }, new object[] { "🏁", "Verseny indítása", (Action)(() => hbStationGo()) }, new object[] { "⚓", "Kikötői menü", (Action)hbMenu },
                new object[] { "↩", "Vissza a kikötői térre", (Action)(() => { roomOut(); try { locBlink(200); } catch (Exception) { } HB.pos = new VrPt { x = -1.0, z = 4.6 }; faceYaw(0); }) },
                new object[] { "‹", GM_ON() ? "Játékok főmenü" : "A sétához", (Action)(() => W.close()) });
            return it;
        }

        public static void hbPreview(string id)
        {
            if (HB.prev != null) { var o = HB.prev; HB.env.remove(o.g); HB.env.remove(o.disc); }
            bool big = id == "zephyr"; THREE.Object3D g;
            if (big) { g = makeBoat(new JsObj { ["detail"] = 0.0, ["vis"] = true, ["crew"] = 0.0, ["hull"] = "#f5f2e8", ["boot"] = "#141d4d", ["stripe"] = "#141d4d", ["jib"] = "#f6f4ec", ["main"] = "#d61f26", ["num"] = " ", ["cls"] = " ", ["logoImg"] = "img/zephyr-hajo-logo.png", ["reg"] = "H-30381", ["lazyBag"] = "#6e1423", ["nsCol"] = "#3f6fa6", ["teakDeck"] = true, ["spin"] = new List<string> { "#ffffff", "#ffffff", "#f3f3ee" }, ["spinArt"] = true, ["sailName"] = or_(vrProfile().name, "") }); g.scale.setScalar(1); }   /* 22:48: valódi méretarány (8,2 m) – eddig 0,62-szeresre kicsinyítve forgott */
            else g = makeClassBoat(id, new JsObj { ["full"] = true, ["zephyr"] = id == "j420" || id == "finn", ["crew"] = id == "j420" ? 2.0 : 1.0, ["name"] = or_(vrProfile().name, ""), ["num"] = "HUN " + (id == "j420" ? "420" : "7"), ["seed"] = 5.0 });
            /* a forgókorong a móló jobb oldalán, a víz fölött; a nézet odafordul */
            var P0 = big ? new double[] { -8.6, -4.6 } : id == "flamingo" ? new double[] { -5.6, -3.6 } : new double[] { -6.2, -3.8 };   /* 2026-11-15: a móló bal oldalán, nyílt víz fölött (jobbra már az oktatóházak állnak) */
            double y0 = big ? .42 : id == "finn" || id == "j420" ? .62 : .36;   /* a dingi hajóteste a forgókorongon ül (nem süllyed bele) */
            g.position.set(P0[0], y0, P0[1]); HB.env.add(g);
            var disc = new THREE.Group(); disc.position.set(P0[0], .26, P0[1]); HB.env.add(disc); if (HB.walk) { roomOut(); HB.pos = new VrPt { x = -.4, z = -1.5 }; }
            { var pp = HB.walk ? HB.pos : new VrPt { x = 0, z = 0 }; faceYaw(JsMath.atan2(-(P0[0] - pp.x), -(P0[1] - pp.z)) + .25); }
            { var dg = new THREE.CylinderGeometry(big ? 4.5 : 3.2, big ? 4.6 : 3.3, .5, 48); dg.translate(0, -.2, 0); mesh(dg, std(new THREE.MatParams { color = "#8a6a4a", roughness = .8 }), disc); var rg = new THREE.TorusGeometry(big ? 4.55 : 3.25, .06, 8, 64); rg.rotateX(JsMath.PI / 2); rg.translate(0, .07, 0); mesh(rg, std(new THREE.MatParams { color = "#d4a13a", metalness = .8, roughness = .3 }), disc); }
            HB.prev = new HbPrev { id = id, g = g, disc = disc, rot = 0, y0 = y0 }; HB.sel = id; hbBoard("boat");
        }

        /* ---------------------------------------------------------------- a kikötő táblái (menü, hajó, játékos, beállítások, eredmények, többjátékos) */
        public static void hbMenu() { if (HB.prev != null) { HB.env.remove(HB.prev.g); HB.env.remove(HB.prev.disc); HB.prev = null; } if (HB.walk) hbBoard("walk"); else wzGo(1); }

        public static void hbBoard(string page)
        {
            HB.page = page; bool wzp = new RegExp(@"^w\d|^acct").test(page); double sd = wzp ? -.36 : page == "boat" ? .62 : 0;
            if (HB.B == null) HB.B = uiBoard(new JsObj { ["w"] = 1500.0, ["h"] = 1000.0, ["mw"] = 1.45, ["dist"] = 1.25, ["side"] = sd, ["y"] = -.08, ["fps"] = 4.0, ["bar"] = 140.0, ["draw"] = (Action<Board, Canvas2D>)hbDraw });
            HB.B.o.side = sd; HB.B.show(true); if (T.inVR) HB.B.place(); HB.B.dirty = 1;
            /* 2D: a menü lépéseinél a tábla jobbra húzódik, bal oldalt látszik a forgó 3D hajó */
            if (HB.B.dom != null && HB.B.dcv != null) { HB.B.dom.style["justifyContent"] = wzp ? "flex-end" : "center"; HB.B.dom.style["background"] = wzp ? "transparent" : "rgba(3,12,26,.35)"; HB.B.dom.style["paddingRight"] = wzp ? "2vw" : "0"; HB.B.dcv.style["maxWidth"] = wzp ? "64vw" : "97vw"; } // BR2-TODO (2D felület)
        }

        public static void hbDraw(Board B, Canvas2D g)
        {
            var p = HB.page; var pr = vrProfile();
            if (new RegExp(@"^w\d|^acct").test(p)) { wzDraw(B, g); return; }
            if (p == "walk") { hbDrawWalk(B, g); return; }
            if (p == "menu")
            {
                /* 2026-11-14 (tulajdonos: „a kikötő és az egész kezelőfelület legyen sokkal érthetőbb, kidolgozottabb, részletgazdagabb, balatoni hangulatú”):
                   bal oldalt a Balaton térképe a következő futam helyével, a széllel és a hivatalos viharjelzéssel; jobb oldalt a játékos, a hajó és az indítás;
                   alul minden gomb ikonnal és egy sornyi magyarázattal. */
                var nl = (int)(VRR.lvl != 0 ? VRR.lvl : ((VRR.series != null && VRR.series.races != null ? VRR.series.races.Count % 5 : 0) + 1)); var ven = vrVenue(nl);
                var C0 = HB.C0 != null && HB.C0.num("lvl") == nl ? HB.C0 : (HB.C0 = vrCourse(nl));
                uiFrame(B, g, "⚓ ZEPHYR KIKÖTŐ · ZAMÁRDI", "Balatoni vitorlásverseny – válassz hajót, nézd meg a pályát, és indulhatsz");
                /* --- a mai futam térképe --- */
                uiCard(g, 36, 152, 724, 604, null); uiH(g, $"A KÖVETKEZŐ FUTAM: {Js.str(nl)}. · {C0.str("name").toUpperCase()}", 58, 196, "map");
                drawBalMap(g, 54, 212, 688, 350, new JsObj { ["venue"] = ven, ["wf"] = C0.num("wf"), ["t"] = B.t });
                g.fillStyle = "#fff"; g.font = $"800 26px {UIF}"; uiFit(g, ven.str("n"), 680, 26, 800); g.fillText(ven.str("n"), 58, 594);
                g.fillStyle = "rgba(225,238,250,.88)"; g.font = $"500 19px {UIF}"; uiWrap(g, ven.str("d"), 58, 622, 684, 23, 2);
                {
                    var dirs = new List<string> { "É", "ÉK", "K", "DK", "D", "DNy", "Ny", "ÉNy" }; var wd = dirs[(int)(JsMath.round(((C0.num("wf") * R2D) % 360 + 360) % 360 / 45) % 8)];
                    var wxn = or_(C0.str("wxn"), "");
                    g.fillStyle = "#9fd8ff"; g.font = $"700 19px {UIF}"; uiFit(g, $"Szél: {wd} felől, {(C0.num("tws") / KN).toFixed(0)} csomó ({wxn}) · {(vrIsNight(nl) ? "🌙 éjszakai futam" : "nappali futam")}", 684, 19, 700); g.fillText($"Szél: {wd} felől, {(C0.num("tws") / KN).toFixed(0)} csomó ({wxn}) · {(vrIsNight(nl) ? "éjszakai futam" : "nappali futam")}", 58, 676);
                }
                {
                    var L = STM.lv; Func<double, string> col = (l) => l == 2 ? "rgb(230,57,53)" : l == 1 ? "rgb(255,200,26)" : "rgb(120,200,140)"; Func<double, string> tx = (l) => l == 2 ? "másodfok" : l == 1 ? "elsőfok" : "alapfok"; double fl = JsMath.floor(B.t * 1.5) % 2;
                    new List<(string k, string n)> { ("nyugati", "Nyugati"), ("kozepso", "Középső"), ("keleti", "Keleti") }.forEach((kn, i) => { var lv = L.get(kn.k); uiChip(g, 58 + i * 230, 690, 218, 34, $"{kn.n}: {tx(lv)}", col(lv), lv != 0 ? fl != 0 : true); });
                    g.fillStyle = "rgba(225,238,250,.6)"; g.font = $"500 14px {UIF}"; uiFit(g, $"Balatoni viharjelzés medencénként (sárga villogás: 45/perc = elsőfok, 90/perc = másodfok) · {STM.src}", 684, 14, 500); g.fillText($"Balatoni viharjelzés medencénként (sárga villogás: 45/perc = elsőfok, 90/perc = másodfok) · {STM.src}", 58, 744);
                }
                /* --- játékos --- */
                uiCard(g, 784, 152, 680, 168, null); uiH(g, "JÁTÉKOS", 806, 196, "user");
                {
                    var im = Js.truthy(pr.photo) ? uiImg(pr.photo) : null; g.save(); g.beginPath(); g.arc(860, 260, 46, 0, TAU); g.fillStyle = "#123b6b"; g.fill(); g.clip();
                    if (im != null && im.complete && im.naturalWidth != 0) g.drawImage(im, 814, 214, 92, 92); else { g.fillStyle = "#f2c14e"; g.font = $"900 52px {UIF}"; g.textAlign = "center"; g.fillText(or_(pr.name, "?").slice(0, 1).toUpperCase(), 860, 278); g.textAlign = "left"; }
                    g.restore(); g.strokeStyle = "#d4a13a"; g.lineWidth = 3; g.beginPath(); g.arc(860, 260, 47, 0, TAU); g.stroke();
                    g.fillStyle = "#fff"; uiFit(g, or_(pr.name, "Nincs még neved"), 300, 34, 900); g.fillText(or_(pr.name, "Nincs még neved"), 924, 254); g.fillStyle = "rgba(225,238,250,.8)"; g.font = $"500 18px {UIF}"; g.fillText("a neved a nagyvitorlára kerül", 924, 284);
                }
                B.btn(1250, 214, 194, 84, "✎ Név, fotó", () => hbBoard("profile"), new JsObj { ["fs"] = 24.0 });
                /* --- hajó --- */
                uiCard(g, 784, 336, 680, 206, null); uiH(g, "HAJÓ", 806, 380, "boat"); var c = boatCls(HB.sel);
                g.fillStyle = "#fff"; g.font = $"900 32px {UIF}"; uiFit(g, c.n, 440, 32, 900); g.fillText(c.n, 806, 426); g.font = $"600 18px {UIF}"; g.fillStyle = "#9fd8ff"; uiFit(g, $"{c.len} · {c.crew}", 440, 18, 600); g.fillText($"{c.len} · {c.crew}", 806, 454); g.fillStyle = "rgba(225,238,250,.85)"; g.font = $"500 17px {UIF}"; uiWrap(g, c.d, 806, 480, 440, 22, 2);
                B.btn(1268, 360, 84, 76, "◀", () => { var i = BOAT_ORDER.indexOf(HB.sel); hbPreview(BOAT_ORDER[(i + BOAT_ORDER.Count - 1) % BOAT_ORDER.Count]); }, null); B.btn(1362, 360, 84, 76, "", () => { var i = BOAT_ORDER.indexOf(HB.sel); hbPreview(BOAT_ORDER[(i + 1) % BOAT_ORDER.Count]); }, new JsObj { ["ic"] = "right" });
                g.fillStyle = "rgba(225,238,250,.7)"; g.font = $"500 15px {UIF}"; uiWrap(g, "vagy bökj rá egy kikötött hajóra a mólón", 1268, 462, 180, 19, 3);
                /* --- indulás --- */
                var ser = VRR.series != null && VRR.series.races != null && !VRR.series.done ? VRR.series.races.Count : 0;
                B.btn(784, 560, 680, 196, "⛵ INDULÁS A VERSENYRE", () => hbGo(false), new JsObj { ["gold"] = true, ["fs"] = 44.0, ["sub"] = ser != 0 ? $"{ser + 1}. futam a sorozatban (5 futam, RRS A4 pontozás)" : "új, 5 futamos sorozat · RRS A4 pontozás – a legkevesebb pont nyer" });
                /* --- további lehetőségek --- */
                double bw = 464, bh = 96, y1 = 776, y2 = 884;
                B.btn(36, y1, bw, bh, "🌙 Éjszakai futam", () => hbGo(false, 0, false, true), new JsObj { ["night"] = true, ["sub"] = "holdfény, csillagok, világító bóják, parti fények" });
                B.btn(36 + bw + 14, y1, bw, bh, "🎓 Oktatás", () => hbSchool(), new JsObj { ["sub"] = "1. szabályok a nagypapával · 2. oktatópálya" });
                B.btn(36 + 2 * (bw + 14), y1, bw, bh, "👥 Többjátékos", () => hbBoard("net"), new JsObj { ["sub"] = "négyes csoportok, meghívás, saját futam" });
                B.btn(36, y2, bw, bh, "🏆 Eredmények és trófeák", () => hbBoard("trophy"), new JsObj { ["sub"] = "a sorozatok állása és a serlegek" });
                B.btn(36 + bw + 14, y2, bw, bh, "⚙ Beállítások", () => hbBoard("set"), new JsObj { ["sub"] = "ellenfelek, kormány, napszak, ülve/állva" });
                B.btn(36 + 2 * (bw + 14), y2, bw, bh, "‹ " + BACK_T(), () => { uiCloseAll(); W.close(); }, new JsObj { ["sub"] = BACK_S("a Zephyr Apartmanház virtuális sétája") });
            }
            else if (p == "boat")
            {
                var c = boatCls(HB.sel); uiFrame(B, g, c.n.toUpperCase(), "előtted forog a forgókorongon");
                uiCard(g, 40, 160, 1420, 560, null); g.fillStyle = "#fff"; g.font = $"800 30px {UIF}"; g.fillText(c.len, 70, 220); g.fillText(c.crew, 70, 262); g.font = $"600 27px {UIF}"; uiWrap(g, c.d, 70, 320, 1360, 38, 4);
                var specs = new Dictionary<string, List<string>> {
                    ["zephyr"] = new List<string> { "Kormánykerék vagy botkormány", "Grósz, génua, spinakker – a Zephyr logójával", "A legénység trimmel, te kormányzol" },
                    ["finn"] = new List<string> { "Osztályszabály (World Sailing, 2025): 4495 mm, ≥ 116 kg, árboc 6,56 m", "Egyetlen grósz: 5 léc, ablak, a neved rajta", "Kötélzet nélküli, forgó árboc; bronz uszony" },
                    ["j420"] = new List<string> { "Osztályszabály (2014): 4,20 × 1,63 m, 80 kg, árboc 6,26 m", "Grósz 7,45 m² · fock 2,8 m² · spinakker 9 m²", "Trapéz – a legénység kilóg a víz fölé" },
                    ["tutaj"] = new List<string> { "Kötéllel összefogott rönkök, foltozott ponyvavitorla", "Hátszélben egy sáros esőkabát dagad spinakkerként", "Kókusz Kata (rúzs, kókuszkóc haj) az árboc tövében – és egy koszos zokni a zászló" },
                    ["flamingo"] = new List<string> { "Felfújható óriás flamingó: S-nyak, fekete hegyű csőr", "Horgászbot az árboc, strandtörölköző a grósz – a neveddel", "Hátszélben egy nagy pöttyös melltartó dagad ki spinakkerként" } };
                var spec = specs.get(c.id) ?? new List<string>();
                g.font = $"700 26px {UIF}"; spec.forEach((s, i) => { g.fillStyle = "#ffd166"; g.fillText("•", 70, 520 + i * 52); g.fillStyle = "#fff"; g.fillText(s, 100, 520 + i * 52); });
                B.btn(40, 750, 820, 120, "✓ Ezt választom – tovább a beállításokhoz", () => { HB.sel = c.id; HB.wz = HB.wz ?? wzLoad(); HB.wz.cls = c.id; wzSave(); wzGo(2); }, new JsObj { ["gold"] = true, ["fs"] = 34.0 });
                B.btn(880, 750, 280, 120, "◀ Másik", () => { var i = BOAT_ORDER.indexOf(HB.sel); hbPreview(BOAT_ORDER[(i + BOAT_ORDER.Count - 1) % BOAT_ORDER.Count]); }, null);
                B.btn(1180, 750, 280, 120, "Másik ▶", () => { var i = BOAT_ORDER.indexOf(HB.sel); hbPreview(BOAT_ORDER[(i + 1) % BOAT_ORDER.Count]); }, null);
                B.btn(40, 890, 1420, 80, "‹ Vissza a sétához a mólón", () => { if (HB.prev != null) { HB.env.remove(HB.prev.g); HB.env.remove(HB.prev.disc); HB.prev = null; } hbBoard("walk"); }, new JsObj { ["fs"] = 30.0 });
            }
            else if (p == "profile") hbDrawProfile(B, g);
            else if (p == "set")
            {
                uiFrame(B, g, "⚙ BEÁLLÍTÁSOK", "a versenyre vonatkoznak; mindent megjegyez");
                string diff; try { diff = or_(localStorage.getItem("zephyr-vr-nehezseg"), "halado"); } catch (Exception) { diff = "halado"; }
                bool tl; try { tl = localStorage.getItem("zephyr-kormany") != "kerek"; } catch (Exception) { tl = true; }
                bool seat; try { seat = localStorage.getItem("zephyr-vr-ules") == "1"; } catch (Exception) { seat = false; }
                bool signs; try { signs = localStorage.getItem("zephyr-verseny-tablak") != "0"; } catch (Exception) { signs = true; }
                void row(double y, string label, List<(object v, string t)> opts, object cur, Action<object> set)
                {
                    g.fillStyle = "#fff"; g.font = $"800 32px {UIF}"; g.fillText(label, 60, y + 52); double w = (1400 - 480) / (double)opts.Count;
                    opts.forEach((vt, i) => B.btn(500 + i * w, y, w - 16, 76, vt.t, () => { set(vt.v); B.dirty = 1; }, Equals(cur, vt.v) ? new JsObj { ["gold"] = true } : new JsObj()));
                }
                row(170, "Ellenfelek szintje", new List<(object, string)> { ("kezdo", "Kezdő"), ("halado", "Haladó"), ("versenyzo", "Versenyző") }, diff, (v) => { try { localStorage.setItem("zephyr-vr-nehezseg", v); } catch (Exception) { } VRR.diff = (string)v; });
                row(280, "Kormány (Zephyr)", new List<(object, string)> { (true, "Botkormány"), (false, "Kormánykerék") }, tl, (v) => { try { localStorage.setItem("zephyr-kormany", (bool)v ? "bot" : "kerek"); } catch (Exception) { } });
                row(390, "Testhelyzet VR-ben", new List<(object, string)> { (false, "Állva"), (true, "Ülve") }, seat, (v) => { try { localStorage.setItem("zephyr-vr-ules", (bool)v ? "1" : "0"); } catch (Exception) { } });
                row(610, "Napszak", new List<(object, string)> { ("nap", "Nappal"), ("valt", "Minden 3. éjjel"), ("ej", "Mindig éjjel") }, vrNightPref(), (v) => { try { localStorage.setItem("zephyr-napszak", v); } catch (Exception) { } });
                row(500, "Táblák a vízen", new List<(object, string)> { (true, "Mutasd"), (false, "Rejtsd") }, signs, (v) => { try { localStorage.setItem("zephyr-verseny-tablak", (bool)v ? "1" : "0"); } catch (Exception) { } });
                g.fillStyle = "rgba(255,255,255,.8)"; g.font = $"600 24px {UIF}"; g.fillText("Kis hajókon (Finn, 420, tutaj, flamingó) mindig botkormánnyal kormányzol – zárd ökölbe a kezed, és mozdítsd balra-jobbra.", 60, 735);
                B.btn(60, 760, 640, 80, "↺ Sorozat újrakezdése", () => { VRR.series = new VrSeries { races = new List<VrSeriesRace>(), done = false, id = Date.now() }; vrSeriesSave(); VRR.lvl = 1; B.dirty = 1; }, null);
                B.btn(60, 860, 1380, 100, "‹ Vissza a kikötői menübe", hbMenu, new JsObj { ["gold"] = true });
            }
            else if (p == "trophy") hbDrawTrophy(B, g);
            else if (p == "net" || p == "inv" || p == "wait") { hbDrawNet(B, g); }
        }

        /* ---------------------------------------------------------------- JÁTÉKOS: név (VR-billentyűzet is), fénykép */
        public static readonly List<string> KB_ROWS = new List<string> { "1234567890ÖÜÓ", "QWERTZUIOPŐÚ", "ASDFGHJKLÉÁŰ", "YXCVBNMÍ.-" };

        public static void hbDrawProfile(Board B, Canvas2D g)
        {
            var pr = vrProfile(); if (HB.edit == null) HB.edit = or_(pr.name, "");
            uiFrame(B, g, "✎ JÁTÉKOS", "a neved a nagyvitorlára kerül, és ezzel kerülsz az eredménylistára");
            uiCard(g, 40, 150, 1420, 140, null); g.fillStyle = "#fff"; g.font = $"900 64px {UIF}"; var txt = HB.edit + (JsMath.floor(B.t * 2) % 2 != 0 ? "|" : " "); g.fillText(txt, 70, 245); g.fillStyle = "rgba(255,255,255,.6)"; g.font = $"600 22px {UIF}"; g.fillText("Név (legfeljebb 16 betű) – írhatsz a billentyűzeteden is", 70, 280);
            double kw = 98, kh = 84;
            KB_ROWS.forEach((row, r) => { double x0 = 40 + r * 30; row.split("").forEach((ch, i) => B.btn(x0 + i * (kw + 8), 310 + r * (kh + 8), kw, kh, ch, () => { if (HB.edit.Length < 16) HB.edit += HB.edit.Length != 0 ? ch.toLowerCase() : ch; }, new JsObj { ["fs"] = 40.0 })); });
            B.btn(40 + 4 * 30 + 10 * (kw + 8), 310 + 3 * (kh + 8), 2 * kw + 8, kh, "⌫", () => { HB.edit = HB.edit.slice(0, -1); }, new JsObj { ["fs"] = 40.0 });
            B.btn(340, 310 + 4 * (kh + 8), 640, kh, "szóköz", () => { if (HB.edit.Length < 16 && Js.truthy(HB.edit) && !new RegExp(" $").test(HB.edit)) HB.edit += " "; }, null);
            /* fénykép */
            {
                var im = Js.truthy(pr.photo) ? uiImg(pr.photo) : null; g.save(); g.beginPath(); g.arc(1060, 818, 44, 0, TAU); g.fillStyle = "#123b6b"; g.fill(); g.clip(); if (im != null && im.complete && im.naturalWidth != 0) g.drawImage(im, 1016, 774, 88, 88); g.restore();
                g.fillStyle = "rgba(255,255,255,.75)"; g.font = $"600 20px {UIF}"; g.fillText(Js.truthy(pr.photo) ? "a fényképed" : "nincs fénykép", 1120, 826);
            }
            B.btn(40, 776, 520, 84, "📷 Fénykép választása", hbPhoto, null); B.btn(580, 776, 380, 84, "Fotó törlése", () => { var p = vrProfile(); p.photo = ""; vrProfileSave(p); }, Js.truthy(pr.photo) ? new JsObj() : new JsObj { ["off"] = true });
            if (T.inVR) { g.fillStyle = "#ffd166"; g.font = $"600 18px {UIF}"; g.fillText("Tipp: a fényképet szemüveg nélkül (telefonon, gépen) a legkönnyebb megadni.", 1120, 856); }
            B.btn(40, 884, 900, 96, "✓ Mentés", () => { var p = vrProfile(); p.name = HB.edit.trim().slice(0, 16); vrProfileSave(p); HB.edit = null; hbRebuildBoats(); hbMenu(); }, new JsObj { ["gold"] = true });
            B.btn(960, 884, 500, 96, "Mégse", () => { HB.edit = null; hbMenu(); }, null);
            if (HB.kbd == null)
            {
                HB.kbd = (e) =>
                {
                    if (HB.page != "profile" || HB.edit == null) return; var key = or_(e.str("key"), "");
                    if (key == "Backspace") { HB.edit = HB.edit.slice(0, -1); /* BR2-TODO (2D felület): e.preventDefault() */ }
                    else if (key == "Enter") { var p = vrProfile(); p.name = HB.edit.trim().slice(0, 16); vrProfileSave(p); HB.edit = null; hbRebuildBoats(); hbMenu(); }
                    else if (key.Length == 1 && HB.edit.Length < 16) HB.edit += key;
                    if (HB.B != null) HB.B.dirty = 1;
                };
                window.addEventListener("keydown", HB.kbd); // BR2-TODO (2D felület)
                W.upd.push((dt) => { }); var prevClose = W.onClose; W.onClose = () => { window.removeEventListener("keydown", HB.kbd); HB.kbd = null; if (prevClose != null) prevClose(); };
            }
        }

        public static void hbPhoto()
        {
            var inp = document.createElement("input"); inp.setAttribute("type", "file"); inp.setAttribute("accept", "image/*"); inp.style.display = "none"; document.body.appendChild(inp); // BR2-TODO (2D felület)
            void onImage(Image im)
            {
                var c = document.createElement("canvas"); c.width = c.height = 192; var g = c.getContext("2d"); double s = JsMath.min(im.width, im.height); g.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 192, 192);
                var p = vrProfile(); p.photo = c.toDataURL("image/jpeg", .82); vrProfileSave(p); if (HB.B != null) HB.B.dirty = 1;
            }
            // BR2-TODO (2D felület): az input.onchange / FileReader fájlválasztás a rétegben nincs; a kiválasztott képet onImage(new Image { src = … }) dolgozná fel.
            _ = (Action<Image>)onImage;
            inp.remove(); // BR2-TODO (2D felület): eredetileg inp.click(), utána az onchange-ben inp.remove()
        }

        /* a név megváltozott: a kikötött hajók vitorláján is frissüljön */
        public static void hbRebuildBoats()
        {
            try
            {
                HB.boats.forEach((o) =>
                {
                    var nm = or_(vrProfile().name, ""); THREE.Object3D g;
                    if (o.b.id == "zephyr") { g = makeBoat(new JsObj { ["detail"] = 0.0, ["vis"] = true, ["crew"] = 0.0, ["hull"] = "#f5f2e8", ["boot"] = "#141d4d", ["stripe"] = "#141d4d", ["jib"] = "#f6f4ec", ["main"] = "#d61f26", ["num"] = " ", ["cls"] = " ", ["logoImg"] = "img/zephyr-hajo-logo.png", ["reg"] = "H-30381", ["lazyBag"] = "#6e1423", ["nsCol"] = "#3f6fa6", ["teakDeck"] = true, ["spin"] = new List<string> { "#ffffff", "#ffffff", "#f3f3ee" }, ["spinArt"] = true, ["sailName"] = nm }); g.scale.setScalar(VR_SC); }
                    else g = makeClassBoat(o.b.id, new JsObj { ["zephyr"] = o.b.id == "j420" || o.b.id == "finn", ["crew"] = 0.0, ["name"] = nm, ["num"] = "HUN " + (o.b.id == "j420" ? "420" : "7"), ["seed"] = 3.0 });
                    g.position.copy(o.g.position); g.rotation.copy(o.g.rotation); HB.env.remove(o.g); HB.env.add(g); var S = g.userData.Get<JsObj>("S"); S["awa"] = 160.0; S["aws"] = 3.0; o.g = g;
                });
            }
            catch (Exception e) { console.warn(e); }
        }

        /* ---------------------------------------------------------------- EREDMÉNYEK ÉS TRÓFEÁK */
        public static void hbDrawTrophy(Board B, Canvas2D g)
        {
            uiFrame(B, g, "🏆 EREDMÉNYEK ÉS TRÓFEÁK", "a sorozatok első három helyezettjének serlege a nevük alatt");
            var list = vrTrophies(); var keys0 = new List<string>(); list.forEach((t) => { if (!keys0.includes(t.name)) keys0.push(t.name); });
            Func<string, int> wins = (n) => list.filter((q) => q.name == n && q.place == 1).Count; Func<string, int> cnt = (n) => list.filter((q) => q.name == n).Count;
            var names = keys0.sort((a, b) => { var d = wins(b) - wins(a); return d != 0 ? d : cnt(b) - cnt(a); });
            uiCard(g, 40, 150, 1420, 470, null);
            if (names.Count == 0) { g.fillStyle = "#fff"; g.font = $"800 32px {UIF}"; g.fillText("Még nincs serleg. Nyerj egy 5 futamos sorozatot!", 70, 230); g.font = $"600 24px {UIF}"; g.fillText("A pontozás a Vitorlázás Versenyszabályai A függeléke szerint: helyezési pontok, a legkevesebb nyer.", 70, 280); }
            names.slice(0, 5).forEach((n, i) =>
            {
                double y = 200 + i * 86; var t = list.filter((q) => q.name == n); g.fillStyle = "#fff"; uiFit(g, n, 330, 32, 900); g.fillText(n, 70, y + 32);
                var tt = t.slice(-10); tt.forEach((q, k) => uiCup(g, 440 + k * 62, y + 36, 50, (int)q.place)); g.fillStyle = "rgba(255,255,255,.8)"; g.font = $"600 19px {UIF}"; var l = t[t.Count - 1];
                g.fillText($"{t.Count} serleg · utoljára: {l.date} · {l.cls} · {Js.str(l.place)}. hely", 440 + tt.Count * 62 + 20, y + 40);
            });
            /* a futó sorozat */
            var ser = VRR.series ?? vrSeriesLoad(); uiCard(g, 40, 640, 1420, 210, null); uiH(g, $"A JELENLEGI SOROZAT · {ser.races.Count}/5 futam", 70, 686, null);
            if (ser.races.Count > 0) { var tab = vrSeriesTable(ser); g.font = $"700 26px {UIF}"; tab.slice(0, 4).forEach((e, i) => { g.fillStyle = e.me ? "#ffd166" : "#fff"; g.fillText($"{i + 1}. {e.n} – {Js.str(e.sum)} pont ({e.pts.join(", ")})", 70 + (i % 2) * 700, 740 + JsMath.floor(i / 2.0) * 44); }); }
            else { g.fillStyle = "#fff"; g.font = $"600 24px {UIF}"; g.fillText("Még nem futottál ebben a sorozatban.", 70, 740); }
            B.btn(40, 880, 1420, 96, "‹ Vissza a kikötői menübe", hbMenu, new JsObj { ["gold"] = true });
        }

        // ------------------------------------------------------------------ a fájl legfelső szintű utasításai (csak deklarációk vannak)
        static void Load_05f() { }

        // ------------------------------------------------------------------ típusok
        /* EGYESÍTVE: VrPt – a definíció az egyesített osztályban */
        /// Kikötőhely.
        public sealed class HbBerth : JsObj { public string id; public double sd, z, x; public bool big; }
        /// Kikötött hajó.
        public sealed class HbBoat : JsObj { public HbBerth b; public THREE.Object3D g; public THREE.Mesh hit; public THREE.Sprite lbl; public bool hov; public double ph; }
        /// Hattyú.
        public sealed class HbSwan : JsObj { public THREE.Group g, neck; public double cx, cz, r, w, a; }
        /// Forgókorongos előnézet.
        public sealed class HbPrev : JsObj { public string id; public THREE.Object3D g; public THREE.Group disc; public double rot, y0; }
        /// Hangkép-időzítők.
        public sealed class HbAmb : JsObj { public double ting, creak, lap; }

        /// A kikötő állapota (JS: const HB = {} – tetszőleges kulcsokkal; a többi modul által írt mezők is itt).
        public sealed class HbState : JsObj
        {
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public readonly JsObj _dyn = new JsObj();
            public T Get<T>(string key, T def = default) { var f = GetType().GetField(key); if (f != null) { var v = f.GetValue(this); return v is T tv ? tv : def; } return _dyn.Get<T>(key, def); }
            // (a saját str/num/truthy helyett a JsObj típusos hídja szolgál)
            public bool _frz;
            public string acctBack;
            public object bulbs;
            public bool night;
            public List<JsObj> solids;
            public List<HbTp> tps;
            public Dictionary<int, VrCourse> wzC;
            public THREE.Group wzG;
            public WzModelRec wzM;
            public THREE.Vector3 wzP;
            public THREE.Object3D wzPed;
            public List<double> wzPlan;

            public THREE.Group env, far;
            public THREE.Object3D water;
            public object lights;
            public List<HbBerth> berths;
            public List<HbBoat> boats;
            public List<HbSwan> swans;
            public HbPrev prev;
            public HbAmb amb;
            public string sel, mode, page, edit;
            public JsObj storm, C0;
            public Gulls gulls;
            public WzState wz;
            public THREE.Mesh flag0, flag1;
            public THREE.Sprite signLbl;
            public VrPt pos;
            public bool walk, seat, wizOn, wzKeep;
            public Board B;
            public Action<JsObj> kbd;
            public int stErr, locErr;
            /// A többi, dinamikusan ráírt kulcs.
            public JsObj extra = new JsObj();
            /// Object.keys(HB).forEach((k) => delete HB[k]).
            public void clear()
            {
                env = null; far = null; water = null; lights = null; berths = null; boats = null; swans = null; prev = null; amb = null;
                sel = null; mode = null; page = null; edit = null; gulls = null; storm = null; wz = null; C0 = null; flag0 = null; flag1 = null; signLbl = null;
                pos = null; walk = false; seat = false; wizOn = false; wzKeep = false; B = null; kbd = null; stErr = 0; locErr = 0; extra = new JsObj();
            }
        }
    }
}
