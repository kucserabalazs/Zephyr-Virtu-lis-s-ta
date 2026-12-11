// FILE: Assets/BR2/Game/G_05g_verseny_halozat.cs
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/G. TÖBBJÁTÉKOS MÓD (2026. nov. 14., a tulajdonos 11–13. kérése)
           • Kapcsolat szerver nélkül: a böngészők közvetlenül kapcsolódnak (WebRTC, Trystero – p2p.js), a találkozást nyilvános nostr-továbbítók intézik;
             ugyanazon a gépen több lap között BroadcastChannel is (teszteléshez). A hálózaton csak a játékosnév, a hajóosztály és a hajók helyzete megy át.
           • JELENLÉT: aki a kikötőben vagy versenyen van, 2 mp-enként jelzi magát; a listában az aktív (meghívható) játékosok FELÜL, ZÖLDDEL; alattuk szürkén
             a korábban látott, most nem elérhető nevek.
           • AUTOMATIKUS CSOPORT: „Indulás” megnyomásakor, ha más is a kikötőben van, 8 mp-ig gyűjti az indulókat, és legfeljebb négyes csoportokat alkot; a hiányzó
             helyekre gépi ellenfél kerül. A csoport „házigazdája” (a legkisebb azonosító) vezeti a gépi hajókat.
           • SAJÁT FUTAM: kijelölt játékosok meghívása; aki elfogadja, azzal (és csak azzal – gépi ellenfél nélkül) indul a futam.
           • KIESÉS: ha egy játékos 4 mp-ig nem jelez (kiugrott, leszakadt), a házigazda gépe ÉSZREVÉTLENÜL tovább vezeti a hajóját onnan, ahol volt; a futam annak
             a játékosnak semmis (DNC – nem számít), és a futam utáni kapitányi tájékoztatóban mindenki látja, hogy gépi vezetés volt. Ha a házigazda esik ki,
             a következő legkisebb azonosítójú játékos veszi át a gépi hajókat. */
        public static NetState NET = new NetState();

        // BR2-TODO: a sessionStorage nincs a rétegben – a folyamat élettartamáig élő szótár (egy „lap” = egy alkalmazásfutás).
        static readonly Dictionary<string, string> _netSession = new Dictionary<string, string>();

        public static string netId()
        {
            if (Js.truthy(NET.id)) return NET.id; string id = null;
            try { id = _netSession.get("zephyr-net-id"); } catch (Exception) { }
            if (!Js.truthy(id)) { id = "p" + JsMath.random().toString(36).slice(2, 10); try { _netSession.set("zephyr-net-id", id); } catch (Exception) { } }
            return (NET.id = id);
        }

        public static bool netEnabled() { try { return localStorage.getItem("zephyr-net") != "0"; } catch (Exception) { return true; } }

        public static void netStart()
        {
            if (NET.on || !netEnabled()) return; NET.on = true; netId();
            // BR2-TODO: BroadcastChannel nincs Unity-ben – a NetChannel helyi csonk (nincs másik „lap”).
            try { NET.bc = new NetChannel("zephyr-net"); NET.bc.onmessage = (e) => netRecv(e); } catch (Exception) { }
            Action join = () =>
            {
                try
                {
                    var P = NetP2P.ZephyrP2P; if (P == null || NET.room != null) return;
                    NET.room = P.joinRoom(JsObj.of("appId", "zephyr-apartmanhaz-vitorlas"), "kikoto-1");
                    var sg = NET.room.makeAction("z"); var s = sg.Item1; var g = sg.Item2; NET.send = s; g((d) => netRecv(d));
                    NET.room.onPeerJoin(() => { NET.hiT = 0; });
                }
                catch (Exception e) { console.warn("p2p", e); }
            };
            if (NetP2P.ZephyrP2P != null) join();
            else
            {
                // BR2-TODO (2D felület): a p2p.js <script>-tel töltődne; Unity-ben nincs JS-futtatás, az onload (join) sosem fut – WebRTC/Trystero-pótlás kell.
                var sc = document.createElement("script"); sc.setAttribute("src", "p2p.js"); document.head.appendChild(sc);
            }
        }

        public static void netStop()
        {
            NET.on = false; try { if (NET.bc != null) NET.bc.close(); } catch (Exception) { }
            NET.bc = null; try { if (NET.room != null) NET.room.leave(); } catch (Exception) { }
            NET.room = null; NET.send = null; NET.peers = new Dictionary<string, NetPeer>();
        }

        public static void netPost(JsObj m)
        {
            if (!NET.on) return; m["f"] = NET.id; m["ts"] = Date.now();
            try { if (NET.bc != null) NET.bc.postMessage(m); } catch (Exception) { }
            try { if (NET.send != null) NET.send(m); } catch (Exception) { }
        }

        public static List<NetPeer> netActive() { var now = Date.now(); return JsObject.values(NET.peers).filter((p) => now - p.seen < 7000); }

        public static void netKnownSave(NetPeer p)
        {
            try
            {
                var k = (JsObj)JSON.parse(or_(localStorage.getItem("zephyr-net-ismerosok"), "{}"));
                k[p.name] = JsObj.of("name", p.name, "last", Date.now());
                var arr = k.values().map((v) => (JsObj)v).sort((a, b) => b.num("last") - a.num("last")).slice(0, 30);
                var o = new JsObj(); arr.forEach((q) => { o[q.str("name")] = q; });
                localStorage.setItem("zephyr-net-ismerosok", JSON.stringify(o));
            }
            catch (Exception) { }
        }

        public static void netRecv(JsObj m)
        {
            if (m == null || m.str("f") == NET.id || !NET.on) return;
            if (Js.truthy(m["to"]) && m.Get<List<string>>("to").indexOf(NET.id) < 0) return;
            var f = m.str("f");
            var p = NET.peers.get(f) ?? (NET.peers[f] = new NetPeer { id = f, name = "?", seen = 0 }); p.seen = Date.now();
            var kk = m.str("k");
            if (kk == "hi") { p.name = or_(m.str("name"), "Névtelen"); p.cls = m.str("cls"); p.st = m.str("st"); p.gid = m.str("gid"); if (p.name != "Névtelen") netKnownSave(p); if (HB.B != null && HB.page == "net") HB.B.dirty = 1; }
            else if (kk == "q") { p.q = Js.truthy(m["on"]) ? or_(p.q, m.num("ts")) : 0; p.cls = m.str("cls"); }
            else if (kk == "inv") { NET.inv = new NetInv { from = f, name = p.name, gid = m.str("gid"), cls = m.str("cls"), t = Date.now() }; netInvShow(); }
            else if (kk == "acc") { if (NET.myInv != null && NET.myInv.gid == m.str("gid")) { NET.acc[f] = Js.truthy(m["ok"]) ? 1 : -1; if (HB.B != null) HB.B.dirty = 1; } }
            else if (kk == "grp") netGroupStart(m, false);
            else if (kk == "st") netState(m);
        }

        /* ---------------------------------------------------------------- jelenlét és a verseny állapotának küldése */
        public static void vrNetTick(double dt)
        {
            if (!NET.on) return; var now = Date.now();
            if (now - NET.hiT > 2000)
            {
                NET.hiT = now; var pr = vrProfile();
                netPost(JsObj.of("k", "hi", "name", or_(pr.name, "Névtelen"),
                    "cls", W.kind == "race" ? (VRR.cls != null ? VRR.cls.id : null) : or_(HB.sel, vrClsId()),
                    "st", W.kind == "race" ? (VRR.net != null ? "verseny (online)" : "versenyez") : NET.queue != null ? "indulna" : "a kikötőben",
                    "gid", VRR.net != null ? VRR.net.gid : null));
            }
            /* automatikus csoport: a sorban állók közül a legkisebb azonosítójú alkotja a csoportot */
            if (NET.queue != null && W.kind == "harbor")
            {
                var q = netActive().filter((p) => Js.truthy(p.q)).map((p) => new NetMember { id = p.id, name = p.name, t = p.q });
                q.push(new NetMember { id = NET.id, name = or_(vrProfile().name, "Névtelen"), t = NET.queue.t });
                q.sort((a, b) => { var d = a.t - b.t; return Js.truthy(d) ? d : (string.CompareOrdinal(a.id, b.id) < 0 ? -1 : 1); });
                var master = q.slice().sort((a, b) => (string.CompareOrdinal(a.id, b.id) < 0 ? -1 : 1))[0];
                if (now - NET.queue.ann > 1500) { NET.queue.ann = now; netPost(JsObj.of("k", "q", "on", 1.0, "cls", HB.sel)); }
                if (master.id == NET.id && (now - NET.queue.t > 8000 || q.Count >= 4))
                {
                    var mem = q.slice(0, 4);
                    if (mem.Count > 1) netGroupSend(mem, false);
                    else { NET.queue = null; netPost(JsObj.of("k", "q", "on", 0.0)); hbGo(false, 0, true); }
                }
            }
            /* verseny: a saját (és a házigazdánál a gépi) hajók helyzete 10 Hz-cel */
            var S = VRR; var N = S.net; if (W.kind != "race" || N == null || S.C == null) return;
            if (now - or_(N.sendT, 0) > 100)
            {
                N.sendT = now;
                var boats = new List<JsObj> { JsObj.of("key", NET.id, "o", NET.id, "x", S.x, "z", S.z, "b", S.b, "v", S.v, "heel", or_(S.heel, 0), "next", S.next, "fin", or_(S.fin, 0), "pen", or_(S.pen, 0), "dnf", Js.truthy(S.dnf)) };
                S.riv.forEach((r) => { if (!r.remote && !Js.truthy(r["out"]) && Js.truthy(r.key)) boats.push(JsObj.of("key", r.key, "o", NET.id, "x", r.x, "z", r.z, "b", r.b, "v", r.v, "heel", or_(r.heel, 0), "next", r.next, "fin", or_(r.fin, 0), "pen", or_(r.pen, 0), "ai", Js.truthy(r.aiTook))); });
                netPost(JsObj.of("k", "st", "gid", N.gid, "boats", boats));
            }
            /* kiesés-figyelés: aki 4 mp-ig hallgat, annak a hajóját a (mostani) házigazda veszi át */
            Func<string, bool> alive = (id) => id == NET.id || (N.seen.has(id) && Js.truthy(N.seen[id]) && now - N.seen[id] < 4000);
            var hl = N.members.map((m) => m.id).filter((id) => alive(id)).sort();
            var host = hl.Count > 0 ? hl[0] : null;
            S.riv.forEach((r) => { if (!Js.truthy(r.key) || Js.truthy(r["out"])) return; var owner = r.owner; if (r.remote && !alive(owner) && host == NET.id) { r.remote = false; r.owner = NET.id; if (r.human) r.aiTook = true; r.errNext = 0; } });
        }

        /* ---------------------------------------------------------------- csoport indítása (automatikus vagy saját futam) */
        public static void netGroupSend(List<NetMember> mem, bool priv)
        {
            var gid = "g" + JsMath.random().toString(36).slice(2, 9);
            double lvl = (Js.truthy(VRR.lvl) && VRR.st == "done") ? VRR.lvl + 1 : 1;
            var m = JsObj.of("k", "grp", "gid", gid, "priv", priv, "host", NET.id,
                "members", mem.map((q) => new NetMember { id = q.id, name = q.name }),
                "cls", or_(HB.sel, vrClsId()), "lvl", lvl, "seed", (double)(int)(JsMath.random() * 1e9), "startAt", Date.now() + 4000);
            m["night"] = Js.truthy(VRR.nightForce) || vrIsNight(m.num("lvl"));
            netPost(m); netGroupStart(m, true);
        }

        public static void netGroupStart(JsObj m, bool self)
        {
            var members = m.Get<List<NetMember>>("members");
            if (!self && !members.some((q) => q.id == NET.id)) return;
            NET.queue = null; NET.myInv = null; NET.inv = null; uiCloseAll();
            int seed = unchecked((int)(uint)(long)m.num("seed"));
            Func<double> rnd = () =>
            {
                unchecked
                {
                    seed = seed + 0x6D2B79F5;
                    int t = JsMath.imul(seed ^ (int)((uint)seed >> 15), 1 | seed);
                    t = (t + JsMath.imul(t ^ (int)((uint)t >> 7), 61 | t)) ^ t;
                    return ((uint)(t ^ (int)((uint)t >> 14))) / 4294967296.0;
                }
            };
            VRR.net = new NetGroup { gid = m.str("gid"), host = m.str("host"), members = members, priv = Js.truthy(m["priv"]), startAt = m.num("startAt"), night = Js.truthy(m["night"]), seen = new Dictionary<string, double>(), me = members.findIndex((q) => q.id == NET.id) };
            VRR.netRnd = rnd; VRR.forceCls = m.str("cls"); VRR.lvl = m.num("lvl");
            members.forEach((q) => { VRR.net.seen[q.id] = Date.now(); });
            setTimeout(() => { W._raceGo = true; W.open("race"); }, 30);
        }

        /* vrSetup hívja: a rajthelyek kiosztása a csoport sorrendjében, az emberi ellenfelek nevei, a gépi hajók gazdája */
        public static JsObj vrNetSetup0(JsObj ST)
        {
            var N = VRR.net; var slots = new List<object> { ST["me"] }.concat(ST.Get<List<object>>("riv"));
            return JsObj.of("me", (N.me >= 0 && N.me < slots.Count ? slots[N.me] : null) ?? ST["me"], "riv", slots.filter((q, i) => i != N.me));
        }

        public static JsObj vrNetSetup(JsObj ST)
        {
            var S = VRR; var N = S.net; if (N == null) return ST;
            int hi = 0;
            S.riv.forEach((r, i) => { r.human = false; r.remote = false; r.aiTook = false; r["out"] = false; r.key = "ai" + Js.str(i); r.owner = N.host; r.netS = null; });
            N.members.forEach((mm, i) =>
            {
                if (i == N.me) return; var r = hi < S.riv.Count ? S.riv[hi] : null; hi++; if (r == null) return;
                r.human = true; r.key = mm.id; r.owner = mm.id; r.remote = true;
                // BR2-TODO: r.o itt THREE.Object3D – a JS { ...r.o, name, num } másolata: új objektum, name → .name, num → userData["num"].
                var no = new THREE.Object3D(); if (r.o != null) { no.name = r.o.name; no.userData = r.o.userData != null ? r.o.userData.clone() : null; }
                if (no.userData == null) no.userData = new JsObj();
                no.name = or_(mm.name, "Játékos"); no.userData["num"] = "HUN " + Js.str(11 + i); r.o = no;
                if (r.lbl != null) r.lbl.userData.Get<Action<List<string>>>("set")(new List<string> { r.o.name, "" });
            });
            for (int i = hi; i < S.riv.Count; i++)
            {
                var r = S.riv[i];
                if (N.priv) { r["out"] = true; r.g.visible = false; r.lbl.visible = false; r.x += 9e4; r.z += 9e4; }
                else if (N.host != NET.id) r.remote = true;
            }
            S.t = (Date.now() - N.startAt) / 1000 - 45; S.t0 = -45;
            S.msg = N.priv ? "SAJÁT FUTAM – a meghívott játékosokkal" : $"ONLINE FUTAM – {Js.str(N.members.Count)} játékos + gépi ellenfelek"; S.msgT = 6;
            return ST;
        }

        public static void netState(JsObj m)
        {
            var S = VRR; var N = S.net; if (N == null || m.str("gid") != N.gid || W.kind != "race") return; N.seen[m.str("f")] = Date.now();
            (m.Get<List<JsObj>>("boats") ?? new List<JsObj>()).forEach((q) =>
            {
                if (q.str("key") == NET.id) return; var r = S.riv.find((o) => o.key == q.str("key")); if (r == null || Js.truthy(r["out"])) return;
                var qo = q.str("o");
                if (!r.remote && qo != NET.id) { if (r.owner == NET.id && string.CompareOrdinal(qo, NET.id) < 0) { r.remote = true; r.owner = qo; } else if (r.owner != NET.id) r.remote = true; }
                if (!r.remote) return; r.owner = qo;
                r.netS = new NetS { x = q.num("x"), z = q.num("z"), b = q.num("b"), v = q.num("v"), heel = q.num("heel", 0), t = performance.now() };
                r.next = (int)q.num("next"); r.pen = q.num("pen"); if (q.truthy("ai")) r.aiTook = true;
                if (q.truthy("fin") && !Js.truthy(r.fin)) { r.fin = q.num("fin"); S.res.push(JsObj.of("n", r.o.name, "t", q.num("fin"), "human", r.human, "ai", Js.truthy(r.aiTook), "dnf", q.truthy("dnf"))); horn(.4, .06); }
            });
        }

        /* távoli hajó: a kapott helyzet felé simán (és a sebességével előre becsülve) mozog; a vitorlák a szokásos módon */
        public static void vrNetRemoteTick(VrBoat r, double dt)
        {
            var S = VRR; var q = r.netS;
            if (q != null)
            {
                double age = (performance.now() - q.t) / 1000, ex = q.x + JsMath.sin(q.b) * q.v * JsMath.min(age, .6), ez = q.z - JsMath.cos(q.b) * q.v * JsMath.min(age, .6), k = JsMath.min(1, dt * 6);
                if (JsMath.hypot(ex - r.x, ez - r.z) > 30) { r.x = ex; r.z = ez; r.b = q.b; }
                r.x += (ex - r.x) * k; r.z += (ez - r.z) * k; r.b += wrapA(q.b - r.b) * k; r.v = q.v;
                r.heel = or_(r.heel, 0) + (or_(q.heel, 0) - or_(r.heel, 0)) * k;
            }
            var f = vfwd(r.b); r.g.position.set(r.x, JsMath.sin(W.t * 1.5 + r.ph) * .06, r.z); r.g.rotation.y = JsMath.atan2(f[0], f[1]);
            var OS = r.g.userData.Get<JsObj>("S"); var wfv = vfwd(S.wf); var Xv = new double[] { JsMath.cos(r.g.rotation.y), -JsMath.sin(r.g.rotation.y) };
            var twa = JsMath.abs(wrapA(S.wf - r.b)) * R2D; OS["side"] = (wfv[0] * Xv[0] + wfv[1] * Xv[1]) > 0 ? -1.0 : 1.0;
            OS["boom"] = clamp((twa - 28) * .78, 7, 82) * D2R * OS.num("side"); OS["jib"] = clamp((twa - 28) * .55, 8, 52) * D2R; OS["awa"] = twa; OS["aws"] = S.tws / KN * .6 + 3;
            OS["spin"] = OS.num("spin") + (((twa > 108 && S.st == "race") ? 1 : 0) - OS.num("spin")) * JsMath.min(1, dt * .35);
            OS["heel"] = -OS.num("side") * or_(r.heel, 0); OS["pitch"] = JsMath.sin(W.t * 1.2 + r.ph) * .025;
            r.g.userData.Get<Action<double>>("update")(dt); r.wk.push(r.x, r.z, r.g.rotation.y, r.v, dt); // BR2-TODO: a JS 6. argumentuma (.05) a push-ban nem szerepel – a JS is figyelmen kívül hagyja
            var d2 = JsMath.hypot(r.x - S.x, r.z - S.z); r.lbl.visible = d2 > 12 * S.kz && d2 < 220;
            if (r.lbl.visible)
            {
                r.lbl.position.set(r.x, (Js.truthy(S.pb) ? 8 : 22) + JsMath.sin(W.t + r.i) * .3, r.z); var k = clamp(d2 * .03, 2.5, 7); r.lbl.scale.set(k, k * .32, 1);
                r.lbl.userData.Get<Action<List<string>>>("set")(new List<string> { r.o.name + (r.human ? " 👤" : ""), Js.truthy(r.fin) ? "befutott" : $"{Js.str(JsMath.round(d2))} m" });
            }
            r.prevSide = lineSide(r);
            /* ütközés a saját hajóddal (a büntetést mindkét gépen a saját hajójára ítélik meg) */
            var hg = vrHullGap(S, r); double HT = S.cls != null ? S.cls.hit : 4.6;
            if (hg.d < HT)
            {
                var k = (HT - hg.d); S.x -= hg.nx * k; S.z -= hg.nz * k;
                if (!Js.truthy(r.bumpT) || W.t - r.bumpT > 3)
                {
                    r.bumpT = W.t; S.v *= .6;
                    if (S.st == "race" && !Js.truthy(S.fin)) { var rule = vrRule(S, r); if (rule.keep == (object)S) { vrFoulMe(r, rule.n); vrHail("Protest!"); } }
                }
            }
        }

        public static void vrNetLeaveRace() { var S = VRR; if (S.net != null) { S.net = null; S.netRnd = null; S.forceCls = null; } }

        /* ---------------------------------------------------------------- meghívás */
        public static void netInvShow() { if (W.kind != "harbor") return; hbBoard("inv"); }

        public static void hbDrawNet(Board B, Canvas2D g)
        {
            if (HB.page == "inv")
            {
                var I = NET.inv; uiFrame(B, g, "✉ MEGHÍVÁS", "saját futamra hívtak"); uiCard(g, 40, 170, 1420, 400, null);
                g.fillStyle = "#fff"; g.font = $"900 52px {UIF}"; g.fillText(I != null ? $"{I.name} meghív a saját futamára" : "A meghívás lejárt.", 80, 280); g.font = $"600 30px {UIF}";
                if (I != null) g.fillText($"Hajó: {boatCls(I.cls).n} · csak a meghívottak versenyeznek", 80, 350);
                if (I != null)
                {
                    B.btn(40, 640, 700, 140, "✓ Elfogadom", () => { netPost(JsObj.of("k", "acc", "gid", I.gid, "ok", 1.0, "to", new List<string> { I.from })); NET.inv = null; HB.page = "wait"; B.dirty = 1; }, JsObj.of("gold", true, "fs", 44.0));
                    B.btn(760, 640, 700, 140, "✕ Most nem", () => { netPost(JsObj.of("k", "acc", "gid", I.gid, "ok", 0.0, "to", new List<string> { I.from })); NET.inv = null; hbMenu(); }, JsObj.of("fs", 40.0));
                }
                else B.btn(40, 640, 1420, 120, "‹ Kikötői menü", () => hbMenu(), null);
                return;
            }
            if (HB.page == "wait") { uiFrame(B, g, "⏳ VÁRAKOZÁS", "a házigazda indítja a futamot"); g.fillStyle = "#fff"; g.font = $"800 40px {UIF}"; g.fillText("Elfogadtad a meghívást – a futam a házigazda indítására kezdődik.", 60, 300); B.btn(40, 860, 1420, 100, "Mégse", () => hbMenu(), null); return; }
            uiFrame(B, g, "👥 TÖBBJÁTÉKOS", NET.on ? $"online vagy · azonosító: {NET.id}" : "offline – kapcsold be, hogy lássanak és meghívhassanak");
            B.btn(1100, 150, 360, 70, NET.on ? "● Online" : "○ Offline", () => { if (NET.on) { try { localStorage.setItem("zephyr-net", "0"); } catch (Exception) { } netStop(); } else { try { localStorage.setItem("zephyr-net", "1"); } catch (Exception) { } netStart(); } }, NET.on ? JsObj.of("green", true) : new JsObj());
            uiCard(g, 40, 236, 1420, 470, null); uiH(g, "JÁTÉKOSOK", 70, 282, null, 0);
            var act = netActive().sort((a, b) => or_(a.name, "").localeCompare(or_(b.name, ""))); double y = 300;
            act.slice(0, 5).forEach((p) =>
            {
                var on = NET.sel.get(p.id); var acc = NET.acc.has(p.id) ? NET.acc[p.id] : 0;
                g.fillStyle = "rgba(30,142,79,.35)"; uiRR(g, 60, y, 1380, 64, 14); g.fill(); g.fillStyle = "#3be37a"; g.beginPath(); g.arc(92, y + 32, 12, 0, TAU); g.fill();
                g.fillStyle = "#7CFC9A"; uiFit(g, or_(p.name, "?"), 520, 32, 900); g.fillText(or_(p.name, "?"), 120, y + 43); g.fillStyle = "#d8ffe4"; g.font = $"600 22px {UIF}";
                g.fillText($"{or_(p.st, "")} · {boatCls(p.cls).sh}{(acc == 1 ? " · ✓ elfogadta" : acc == -1 ? " · ✕ nem" : "")}", 660, y + 41);
                var py = y;
                B.btn(1180, py + 6, 250, 52, on ? "✓ kijelölve" : "kijelölöm", () => { NET.sel[p.id] = !NET.sel.get(p.id); }, on ? JsObj.of("gold", true, "fs", 24.0) : JsObj.of("fs", 24.0)); y += 74;
            });
            if (act.Count == 0) { g.fillStyle = "#fff"; g.font = $"600 26px {UIF}"; g.fillText(NET.on ? "Most senki más nincs a kikötőben. Ha valaki megjön, itt felül zölddel jelenik meg." : "Offline vagy.", 70, 340); y = 360; }
            /* korábban látott, most nem elérhető játékosok (szürkén, nem meghívhatók) */
            try
            {
                var k = JsObject.values((JsObj)JSON.parse(or_(localStorage.getItem("zephyr-net-ismerosok"), "{}"))).map((v) => (JsObj)v).filter((q) => !act.some((p) => p.name == q.str("name")));
                g.font = $"600 22px {UIF}"; g.fillStyle = "rgba(255,255,255,.45)";
                k.slice(0, 6).forEach((q, i) => g.fillText("○ " + q.str("name") + " – nem elérhető", 70 + (i % 2) * 700, JsMath.max(y, 380) + 30 + JsMath.floor(i / 2.0) * 32));
            }
            catch (Exception) { }
            var selIds = NET.sel.keys().filter((id) => NET.sel[id] && act.some((p) => p.id == id));
            var accIds = NET.acc.keys().filter((id) => NET.acc[id] == 1 && act.some((p) => p.id == id));
            B.btn(40, 730, 700, 100, "👥 Online futam (automatikus négyes csoport)", () => { NET.queue = new NetQueue { t = Date.now(), ann = 0 }; netPost(JsObj.of("k", "q", "on", 1.0, "cls", HB.sel)); B.dirty = 1; }, NET.on ? (NET.queue != null ? JsObj.of("green", true, "fs", 28.0) : JsObj.of("fs", 28.0)) : JsObj.of("off", true));
            B.btn(760, 730, 700, 100, selIds.Count > 0 ? $"✉ Meghívás saját futamra ({Js.str(selIds.Count)})" : "✉ Jelölj ki játékost a meghíváshoz", () => { var gid = "g" + JsMath.random().toString(36).slice(2, 9); NET.myInv = new NetMyInv { gid = gid, to = selIds }; NET.acc = new Dictionary<string, int>(); netPost(JsObj.of("k", "inv", "gid", gid, "cls", HB.sel, "to", selIds)); }, selIds.Count > 0 ? JsObj.of("fs", 28.0) : JsObj.of("off", true, "fs", 26.0));
            if (NET.queue != null) { g.fillStyle = "#7CFC9A"; g.font = $"800 26px {UIF}"; g.fillText($"Indulók keresése… {Js.str(JsMath.max(0, 8 - JsMath.floor((Date.now() - NET.queue.t) / 1000)))} mp (ha senki nem jön, gépi ellenfelekkel indul)", 40, 860); }
            if (NET.myInv != null && accIds.Count > 0) B.btn(40, 870, 900, 100, $"▶ Saját futam indítása ({Js.str(accIds.Count + 1)} játékos)", () => netGroupSend(new List<NetMember> { new NetMember { id = NET.id, name = or_(vrProfile().name, "Névtelen"), t = 0 } }.concat(accIds.map((id, i) => new NetMember { id = id, name = NET.peers[id].name, t = i + 1 })), true), JsObj.of("gold", true));
            bool two = NET.myInv != null && accIds.Count > 0;
            B.btn(two ? 960 : 40, 870, two ? 500 : 1420, 100, "‹ Kikötői menü", () => { NET.queue = null; netPost(JsObj.of("k", "q", "on", 0.0)); hbMenu(); }, null);
        }

        static void Load_05g()
        {
            W._net = NET; W._netf = JsObj.of("post", (Action<JsObj>)((m) => netPost(m)), "send", (Action<List<NetMember>, bool>)((mem, priv) => netGroupSend(mem, priv)));   /* (tesztekhez) */
        }

        // ------------------------------------------------------------------ típusok
        public sealed class NetPeer : JsObj { public string id, name, cls, st, gid; public double seen, q; }
        public sealed class NetMember : JsObj { public string id, name; public double t; }
        public sealed class NetInv : JsObj { public string from, name, gid, cls; public double t; }
        public sealed class NetMyInv : JsObj { public string gid; public List<string> to; }
        public sealed class NetQueue : JsObj { public double t, ann; }
        public sealed class NetS : JsObj { public double x, z, b, v, heel, t; }
        public sealed class NetGroup : JsObj
        {
            public string gid, host; public List<NetMember> members; public bool priv, night; public double startAt, sendT;
            public Dictionary<string, double> seen; public int me;
        }
        public sealed class NetState : JsObj
        {
            public bool on; public string id; public Dictionary<string, NetPeer> peers = new Dictionary<string, NetPeer>();
            public NetChannel bc; public NetRoom room; public Action<JsObj> send; public string st = "off"; public double sendT, hiT;
            public NetInv inv; public NetMyInv myInv; public Dictionary<string, bool> sel = new Dictionary<string, bool>();
            public Dictionary<string, int> acc = new Dictionary<string, int>(); public NetQueue queue;
        }
        /// BR2-TODO: BroadcastChannel-csonk (helyi, üzenetet nem továbbít).
        public sealed class NetChannel : JsObj
        {
            public Action<JsObj> onmessage; public NetChannel(string name) { }
            public void postMessage(JsObj m) { } public void close() { }
        }
        /// BR2-TODO: a Trystero-szoba (p2p.js) csonkja – Unity-ben saját WebRTC/nostr megvalósítás kell.
        public sealed class NetRoom : JsObj
        {
            public Tuple<Action<JsObj>, Action<Action<JsObj>>> makeAction(string name) { return Tuple.Create<Action<JsObj>, Action<Action<JsObj>>>((m) => { }, (cb) => { }); }
            public void onPeerJoin(Action f) { } public void leave() { }
        }
        /// BR2-TODO: window.ZephyrP2P megfelelője – amíg nincs megvalósítás, null.
        public sealed class NetP2P : JsObj
        {
            public static NetP2P ZephyrP2P;
            public NetRoom joinRoom(JsObj cfg, string room) { return new NetRoom(); }
        }
    }
}
