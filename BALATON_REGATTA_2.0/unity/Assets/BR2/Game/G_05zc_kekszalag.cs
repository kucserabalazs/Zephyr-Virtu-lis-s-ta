// FILE: Assets/BR2/Game/G_05zc_kekszalag.cs
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;
using Math = Zephyr.BR2.Three.JsMath;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 5/ZC. KÉKSZALAG – a Balaton-kerülő túraverseny (2026. nov. 15., a tulajdonos kérése, 18:39 és 18:50:
           „a kékszalag pályát is szeretném megrendezni, ahol az egész Balaton-kört meg lehet tenni … más-más, már meglévő helyszíneken áthaladva be is esteledik,
           és éjszaka fut be … A legjobb hibátlan futamidő, ami úgy szinte lehetetlen legyen, 1 óra, az időkeret pedig 3 óra. Ez egy túraverseny, ahol a szél változik,
           nem mindegy, északi vagy déli parton megyünk vagy középen; ezeket véletlenszerűen csinálja a gép, hogy melyik szakasz hol jobb … A versenyen legalább
           200 hajó legyen; rönkhajó és flamingó ne, azoknak külön Kékszalag legyen, ahol persze a nagyhajók is jelen vannak – az a Bolondok Kékszalagja.”)
           FELÉPÍTÉS (a valódi Kékszalag útvonala: Balatonfüred → Tihanyi-szoros → Badacsony → keszthelyi forduló → déli part → Siófok → kenesei forduló → Füred):
           • KILENC SZAKASZ a tó valódi pontjain (a meglévő helyszínek tájával és nevezetességeivel); minden szakasz végén széles KAPU keresztben a tavon –
             bárhol át lehet menni rajta: északon, középen vagy délen. A 4. szakaszban a keszthelyi, a 8.-ban a kenesei fordulóbóját kell megkerülni.
           • A SZÉL szakaszonként más (irány, erő), és a tó egyik részén erősebb: hol az északi part, hol a déli, hol a közép – véletlenszerűen. A szelesebb rész
             a vízen is látszik: sötétebb, fodrosabb; a gyengébb világosabb, simább (és a műszer térképén is).
           • NAPSZAK: délután rajt (nappal) → Badacsonynál aranyló délután → Keszthelynél naplemente → a déli parton alkonyat → Siófoktól éjszaka, éjjel befutó Füreden.
           • IDŐ: a szakaszidők összeadódnak (összetett idő). A tökéletes vitorlázás kb. 1 óra; az időkeret 3 óra.
           • MEZŐNY: 200 hajó (a három ismert versenytárs teljes modellel, a többi könnyített, példányosított modellel; éjjel mindegyiken helyzetfény) – a szakaszok
             között a mezőny az időkülönbségek szerint áll fel (üldözéses rajt): aki előrébb jár az összetettben, előrébb rajtol.
           • BOLONDOK KÉKSZALAGJA: ugyanaz az útvonal, de a mezőny harmada rönktutaj, harmada flamingó, a többi nagyhajó; itt a játékos is bármelyik hajóval indulhat.
           Pályaszámok: 201 = Kékszalag, 202 = Bolondok Kékszalagja. */
        public static readonly List<KekSt> KEK_ST = new List<KekSt> {
            new KekSt { n = "Balatonfüred – a rajt", a = new[] { 46.9440, 17.9010 }, b = new[] { 46.9251, 17.8923 }, tod = "day", ven = "Balatonfüred", d = "Rajt Füred előtt, irány dél-délnyugat, a Tihanyi-szoros felé." },
            new KekSt { n = "A Tihanyi-szoros", a = new[] { 46.9010, 17.9020 }, b = new[] { 46.8790, 17.8920 }, tod = "day", ven = "Tihany", d = "Át a tó legszűkebb pontján, a félsziget és Szántód között; fent az apátság." },
            new KekSt { n = "Badacsony előtt", a = new[] { 46.7860, 17.6030 }, b = new[] { 46.7813, 17.5749 }, tod = "day", ven = "Badacsony", d = "A tanúhegyek alatt nyugatnak: szemközt a Badacsony koporsója, a Gulács kúpja." },
            new KekSt { n = "A keszthelyi forduló", a = new[] { 46.7360, 17.3580 }, mk = new[] { 46.7310, 17.3360 }, b = new[] { 46.7370, 17.3550 }, tod = "gold", ven = "Keszthely", d = "Ki a keszthelyi öbölbe, a fordulóbóját BAL kéz felől kerüld, aztán vissza keletnek – lemenő napban." },
            new KekSt { n = "Fonyód – a déli part", a = new[] { 46.7700, 17.5350 }, b = new[] { 46.7732, 17.5635 }, tod = "sunset", ven = "Fonyód", d = "Kelet felé a déli part mentén, a fonyódi ikerhegy előtt – naplemente." },
            new KekSt { n = "Boglár és Szemes", a = new[] { 46.8080, 17.6900 }, b = new[] { 46.8158, 17.7166 }, tod = "dusk", ven = "Balatonboglár", d = "Alkonyat: a gömbkilátó fényjátéka a Várdombon, előtted a tó keleti medencéje." },
            new KekSt { n = "Siófok – éjszaka", a = new[] { 46.9230, 18.0230 }, b = new[] { 46.9371, 18.0433 }, tod = "night", ven = "Siófok", d = "Siófok fényei: az óriáskerék, az Aranyangyal, a víztorony – irány északkelet, Kenese." },
            new KekSt { n = "A kenesei forduló", a = new[] { 46.9880, 18.0870 }, mk = new[] { 46.9971, 18.0980 }, b = new[] { 46.9866, 18.0820 }, tod = "night", ven = "Balatonkenese", d = "A tó keleti csücske: a fordulóbóját BAL kéz felől kerüld, aztán vissza nyugatnak." },
            new KekSt { n = "Füred – éjszakai befutó", a = new[] { 46.9400, 17.9800 }, b = new[] { 46.9434, 17.9489 }, tod = "night", ven = "Balatonfüred", d = "Az utolsó szakasz Füred fényei felé; a célkapu a kikötő előtt." } };
        public static readonly KekState KEK = new KekState { on = false };
        public const double KEK_GW = 800;   /* a szakaszkapu szélessége (m) */
        public static readonly Func<int, bool> kekIs = (lvl) => lvl == 201 || lvl == 202;

        static void Load_05zc()
        {
            W._kek = KEK; W._kekApi = new JsObj {
                ["begin"] = (Action<int>)((l) => kekBegin(l)), ["next"] = (Action)(() => kekNext()), ["done"] = (Action)(() => kekStageDone()), ["rank"] = (Func<List<KekRankRow>>)(() => kekRank()),
                ["pol"] = (Func<double, bool, double>)((a, s) => polar(a, s)), ["wet"] = (Func<double, double, bool>)((x, z) => vrWet(x, z)), ["legT"] = (Func<int, double, double, double>)((i, wf, kn) => kekLegT(i, wf, kn)),
                ["raw"] = (Func<int, KekWind>)((i) => kekWindRaw(i)), ["winds"] = (Func<List<KekWind>>)(() => kekWinds()) };   /* (tesztekhez) */
        }

        public static JsObj kekVenue(int si) { var s = KEK_ST[si]; return new JsObj { ["id"] = "kek" + si, ["n"] = s.n.indexOf(s.ven) == 0 ? s.n : $"{s.ven} – {s.n}", ["lat"] = s.a[0], ["lon"] = s.a[1], ["basin"] = s.a[1] < 17.6 ? "nyugati" : s.a[1] < 17.9 ? "kozepso" : "keleti", ["d"] = s.d }; }
        /* a szakasz szele: irány és erő a futam magjából; a „jobb oldal” (észak / dél / közép) is innen */
        /* a szakasz ideális (hibátlan, robotkormányos) menetideje adott szélben: szakaszonként a cél felé vett legjobb VMG a poláris diagramból (ugyanaz a fizika, mint a hajódé) */
        public static double kekLegT(int si, double wf, double kn)
        {
            var s = KEK_ST[si];
            var P = new List<double[]> { s.a }.concat(s.mk != null ? new List<double[]> { s.mk } : new List<double[]>(), new List<double[]> { s.b }).map((q) => balXY(q[0], q[1])); double t = 0;
            for (int i = 0; i + 1 < P.Count; i++)
            {
                double dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1], d = Math.hypot(dx, dz), brg = Math.atan2(dx, -dz); double best = .1;
                for (int h = 0; h < 360; h += 2) { double hb = h * D2R, twa = Math.abs(wrapA(wf - hb)) * R2D, v = polar(twa, twa > 105) * Math.cos(hb - brg); if (v > best) best = v; }
                t += d / (best * KN * VR_SPD * 1.05 * Math.sqrt(kn / 12));
            }
            return t;
        }
        /* 2026-11-15 (tulajdonos: „a legjobb hibátlan futamidő, ami úgy szinte lehetetlen legyen, 1 óra”): a kilenc szakasz szele együtt készül – irány, erősebb oldal és
           a szakaszok egymáshoz mért ereje véletlenszerű, de az erőket közösen úgy hangoljuk, hogy a robotpontosságú (fordulóveszteség nélküli) vitorlázás kb. 53 perc legyen:
           így a tökéletes emberi futam kb. 1 óra, jobb idő szinte lehetetlen. Az időkeret 3 óra. */
        public const double KEK_IDEAL = 3180;
        /* (a tökéletes vitorlázó a szelesebb sávot használja: középen a tengelyen, parti oldalnál részben – a becslés ezzel a szélerővel számol) */
        public static readonly Func<KekWind, double> kekEffKn = (w) => w.kn * (1 + w.amp * (w.side == "közép" ? 1 : .6));
        public static List<KekWind> kekWinds()
        {
            if (KEK.W != null && KEK.Wseed == KEK.seed) return KEK.W; var W0 = KEK_ST.map((s, i) => kekWindRaw(i));
            for (int it = 0; it < 4; it++) { double T = W0.reduce((acc, w, i) => acc + kekLegT(i, w.wf, kekEffKn(w)), 0.0), sc = Math.pow(T / KEK_IDEAL, 2); W0.forEach((w) => { w.kn = clamp(w.kn * sc, 5.5, 19); }); }
            for (int i = 0; i < W0.Count; i++) { var w = W0[i]; w.ideal = kekLegT(i, w.wf, kekEffKn(w)); }
            KEK.W = W0; KEK.Wseed = KEK.seed; return W0;
        }
        public static KekWind kekWind(int si) { return kekWinds()[si]; }
        public static KekWind kekWindRaw(int si)
        {
            var R = vrRng(or_(KEK.seed, 7.0) * 31 + si * 977 + 3);
            var dirs = new double[][] { new[] { 315, .34 }, new[] { 335, .16 }, new[] { 290, .12 }, new[] { 0, .08 }, new[] { 225, .1 }, new[] { 180, .08 }, new[] { 110, .07 }, new[] { 45, .05 } };
            double u = R(), wd = 315; foreach (var dp in dirs) { if (u < dp[1]) { wd = dp[0]; break; } u -= dp[1]; } wd += (R() - .5) * 26;
            double kn = 8 + R() * 8; string side = new[] { "észak", "dél", "közép" }[(int)Math.floor(R() * 3)]; double amp = .2 + R() * .14;
            return new KekWind { wf = ((wd % 360) + 360) % 360 * D2R, kn = kn, side = side, amp = amp };
        }
        public static VrCourse kekCourse(int si)
        {
            var s = KEK_ST[si]; var axz = balXY(s.a[0], s.a[1]); double ax = axz[0], az = axz[1];
            Func<double[], KekP> rel = (ll) => { var xz = balXY(ll[0], ll[1]); return new KekP { x = xz[0] - ax, z = xz[1] - az }; };
            var B = rel(s.b); var M = s.mk != null ? rel(s.mk) : null; var first = M ?? B; double dl = or_(Math.hypot(first.x, first.z), 1.0);
            var u = new[] { first.x / dl, first.z / dl }; var c = new[] { -u[1], u[0] }; double L = si == 0 ? 520 : 70 * Math.max(.6, vrCs());   /* a Kékszalag rajtvonala széles: 200 hajó rajtol egyszerre */
            var w = kekWind(si); var marks = new List<VrPt>();
            if (M != null) marks.push(new VrPt { x = M.x, z = M.z, sd = 1, nm = si == 3 ? "Keszthelyi forduló" : "Kenesei forduló" });
            marks.push(new VrPt { x = B.x, z = B.z, gate = new JsObj { ["w"] = KEK_GW }, nm = si == KEK_ST.Count - 1 ? "CÉL – Füred" : $"{si + 1}. szakaszkapu" });
            var C = new VrCourse {
                name = $"{(KEK.fun ? "Bolondok Kékszalagja" : "Kékszalag")} {si + 1}/{KEK_ST.Count}: {s.n}", lvl = KEK.lvl != 0 ? KEK.lvl : 201, wf = w.wf, tws = w.kn * KN,
                wxn = $"{w.kn.toFixed(0)} csomó, {(w.side == "közép" ? "középen" : w.side + "i part felé")} erősebb", marks = marks, u = u, c = c,
                line = new VrLine { a = new VrPt { x = -c[0] * L / 2, z = -c[1] * L / 2 }, b = new VrPt { x = c[0] * L / 2, z = c[1] * L / 2 } },
                kek = true, isNew = true, storm = false };
            C["kek"] = new KekC { si = si, w = w, tod = s.tod, o = new[] { ax, az } }; C["night"] = s.tod == "dusk" || s.tod == "night";   // BR2-TODO: a VrCourse.kek bool – a Kékszalag-adat a JsObj "kek" kulcsán
            vrMarksPrep(C);
            /* a szél erősebb oldala: a kapu keresztirányában (a kapu két vége közül az északibb / délibb, vagy a közép) */
            var G = marks[marks.Count - 1].gate; int nside = (kgP(G, "b", "z") < kgP(G, "a", "z")) ? 1 : -1;   /* +1: a kapu „b” vége esik északabbra (kisebb z) */
            kekC(C).grad = new KekGrad { ox = B.x, oz = B.z, cx = (kgP(G, "b", "x") - kgP(G, "a", "x")) / KEK_GW, cz = (kgP(G, "b", "z") - kgP(G, "a", "z")) / KEK_GW, hw = KEK_GW * .62, mode = w.side == "közép" ? 0 : (w.side == "észak" ? nside : -nside), amp = w.amp };
            return C;
        }
        /* a lateralis szélszorzó egy pontban (a kapu vonala mentén kiterjesztve a teljes szakaszra) */
        public static double kekGradK(double x, double z)
        {
            var g = KEK_GRADC; if (g == null) return 1; double s = clamp(((x - g.ox) * g.cx + (z - g.oz) * g.cz) / g.hw, -1.3, 1.3);
            double f = g.mode == 0 ? 1 - 2 * Math.min(1, s * s) : clamp(s * g.mode, -1, 1); return 1 + g.amp * f;
        }

        /* ---------------------------------------------------------------- indítás / szakaszváltás */
        public static void kekBegin(int lvl)
        {
            KEK.on = true; KEK.lvl = lvl; KEK.fun = lvl == 202; KEK.si = 0; KEK.T = 0; KEK.seed = (double)(unchecked((int)(long)(Date.now() / 1000)) % 100000); KEK.res = new List<KekRes>(); KEK.fleet = null;
            KEK.riv = new Dictionary<int, double>(); KEK.done = false; KEK.over = 0; KEK.stageEnd = -1; KEK.board = null; KEK.W = null; KEK.t0 = performance.now();
            if (KEK.fl != null) { KEK.fl.T.fill(0f); KEK.fl.off.fill(0f); }
        }   /* (a mezőny összetett ideje is nulláról indul – a hajók újrahasznosulnak) */
        public static void kekEnd()
        {
            KEK.on = false; KEK_GRADC = null; RW.kekGrad = false; if (KEK.fl != null) KEK.fl.G.visible = false; try { kekSkyReset(); } catch (Exception) { }
            try { VRR.water.userData.Get<THREE.Material>("mat").uniforms["uKg2"].v4.w = 0; } catch (Exception) { }
            if (NGT != null) { NGT.tw = 0; try { NGT.sky.material.uniforms["uTw"].f = 0; } catch (Exception) { } }   /* (typeof NGT !== "undefined") */
            kekBoard(false);
        }
        /* a vrSetup ELEJÉN (pl. „Újrakezdés” a szakaszvégi tábla alatt): a már teljesített szakasz helyett a következő jön, a befejezett Kékszalag elölről indul */
        public static void kekPreSetup(int lvl)
        {
            if (!KEK.on || !kekIs(lvl)) return; if (KEK.B != null) kekBoard(false);
            if (KEK.stageEnd == KEK.si) { if (KEK.board != null && KEK.board.last) kekBegin(KEK.lvl); else { KEK.si++; KEK.stageEnd = -1; } }
        }
        /* a vrSetup végén: üldözéses rajt a 2. szakasztól; a rajtvonal kellékei csak az első szakaszban látszanak */
        public static void kekSetupHook(VrCourse C)
        {
            var S = VRR; var KC = kekC(C); if (!KEK.on || KC == null) return; int si = KC.si;
            KEK_GRADC = KC.grad; RW.kekGrad = KC.grad != null; try { var U = S.water.userData.Get<THREE.Material>("mat").uniforms; if (U["uKg"] != null) { U["uKg"].v4.set(KC.grad.ox, KC.grad.oz, KC.grad.cx, KC.grad.cz); U["uKg2"].v4.set(KC.grad.mode, KC.grad.amp, KC.grad.hw, 1); } } catch (Exception) { }
            C.limit = 0; C.ideal = 0; S.kekT0 = KEK.T;   /* (az időkeret a teljes versenyre: 3 óra – kekTick) */
            kekFleetBuild(); kekFleetPlace(C, si);
            bool vis = si == 0; foreach (var o in new List<THREE.Object3D> { S.cb, S.pin, S.pin2, S.lineM }) { if (o != null) o.visible = vis; } if (S.cbCrew != null) S.cbCrew.forEach((c) => { if (c.p != null) { THREE.Object3D pg = ((object)c.p as PersonP)?.g ?? (c.p.userData != null ? c.p.userData["g"] as THREE.Object3D : null); if (pg != null) pg.visible = vis; } });   // BR2-TODO: a c.p itt Object3D – a JS c.p.g a PersonP.g vagy a userData "g" kulcsa
            if (si > 0)
            { /* repülő rajt: a mezőny már úton van */
                /* a repülő rajt iránya: a cél felé – ha az szembeszél volna, a közelebbi csapáson, élesszélben (szélben állva nem indulhat a szakasz) */
                var d = C.u; double brg = Math.atan2(d[0], -d[1]), rel = wrapA(brg - C.wf), hd = Math.abs(rel) < 46 * D2R ? C.wf + (rel >= 0 ? 1 : -1) * 46 * D2R : brg; var p0 = kekGapPos(0, C);
                S.st = "race"; S.started = true; S.t = 0; S.ocs = 0; S.x = p0.x; S.z = p0.z; S.b = (hd + TAU) % TAU; S.v = 4.2; S.horns = new JsObj { ["warn"] = 1.0, ["prep"] = 1.0, ["one"] = 1.0 }; for (int k = 1; k <= 10; k++) S.horns["c" + k] = 1.0;
                for (int i = 0; i < S.riv.Count; i++)
                {
                    var r = S.riv[i]; var lats = new double[] { -75, 75, 150 };
                    double g = KEK.riv.get(i) - KEK.T; var p = kekGapPos(g, C, i < lats.Length ? lats[i] : (i + 1) * 70);   /* oldalt a játékostól: azonos idejű hajó se ütközzön a rajtnál */
                    r.x = p.x; r.z = p.z; r.b = (hd + TAU) % TAU; r.v = 4.2; r.tack = wrapA(hd - C.wf) > 0 ? 1 : -1; r.started = true; r.next = 0; r.fin = double.NaN; /* BR2-TODO: JS null */ r._mi = -1; r.prevSide = null;
                }
                S.msg = $"🏁 {KEK_ST[si].n} – {KEK_ST[si].d}"; S.msgT = 9;
            }
            else { S.msg = $"🏁 KÉKSZALAG – rajt Füred előtt! 9 szakasz a tó körül; a szél {(KC.w.side == "közép" ? "a tó KÖZEPÉN" : KC.w.side == "észak" ? "az ÉSZAKI part felé" : "a DÉLI part felé")} erősebb – a sötétebb, fodros víz a szelesebb."; S.msgT = 10; }
            try { kekTod(KEK_ST[si].tod); } catch (Exception e) { console.warn("napszak", e); }
        }
        /* egy hajó helye az üldözéses rajtnál: g mp-cel az élboly mögött (negatív: előtte), oldalt ‘lat’ méterrel */
        public static KekP kekGapPos(double g, VrCourse C, double lat = 0) { double vref = 5.2, d = clamp(g * vref, -700, 900); return new KekP { x = -C.u[0] * d + C.c[0] * (or_(lat, 0.0)), z = -C.u[1] * d + C.c[1] * (or_(lat, 0.0)) }; }
        /* a játékos átment a szakaszkapun */
        public static void kekStageDone()
        {
            var S = VRR; int si = KEK.si; double tp = S.t; if (KEK.stageEnd == si) return; KEK.stageEnd = si;
            KEK.T += tp; KEK.res.push(new KekRes { si = si, t = tp });
            /* a még úton lévők ideje: a hátralévő távolság becsült menetidővel */
            var C = S.C; var gm = S.marks[S.marks.Count - 1];
            Func<double, double, int, double> est = (x, z, nx) => { double rem = Math.hypot(gm.x - x, gm.z - z) + (nx == 0 && S.marks.Count > 1 ? Math.hypot(S.marks[0].x - x, S.marks[0].z - z) * 0 : 0); return S.t + rem / 4.6; };
            for (int i = 0; i < S.riv.Count; i++) { var r = S.riv[i]; double bs = KEK.riv.has(i) ? KEK.riv[i] : 0, rt = rkT(r) != null ? rkT(r).Value : est(r.x, r.z, r.next); KEK.riv[i] = bs + rt; }
            var F = KEK.fl; if (F != null) for (int i = 0; i < F.n; i++) { double rt = F.st[i] >= 0 ? F.st[i] : est(F.x[i], F.z[i], F.nx[i]); F.T[i] = (float)(F.T[i] + rt + F.off[i]); F.off[i] = 0; }
            bool last = si >= KEK_ST.Count - 1 || KEK.over != 0; KEK.board = new KekBoardInfo { si = si, tp = tp, last = last };   /* (a 3 órás időkeret lejártával a verseny véget ér) */ S.st = "kek"; S.paused = true;
            uiSnd("success"); if (last) { foreach (var d in new double[] { 0, 400, 800 }) setTimeout(() => horn(.35, .12), d); vrApplause(5); }
            kekBoard(true);
        }
        public static void kekNext()
        {
            kekBoard(false); var S = VRR;
            if (KEK.board != null && KEK.board.last)
            {
                var rk = kekRank(); int me = rk.findIndex((q) => q.me) + 1; KEK.done = true; S.st = "done"; S.paused = false;
                S.msg = S.dnf ? "KÉKSZALAG – vége: a 3 órás időkeretbe nem fértél bele." : $"{(KEK.fun ? "BOLONDOK KÉKSZALAGJA" : "KÉKSZALAG")} – vége! Összetett idő {kekHms(KEK.T)}, {me}. hely a {rk.Count} hajóból."; S.msgT = 14; return;
            }
            KEK.si++; KEK.stageEnd = -1; S.paused = false; vrSetup(KEK.lvl);
        }
        /* összetett helyezés: a játékos és a mezőny becsült összetett ideje */
        public static List<KekRankRow> kekRank()
        {
            var S = VRR; var C = S.C; var gm = S.marks[S.marks.Count - 1]; double vref = 4.6, my = KEK.T + (S.st == "kek" ? 0 : S.t + Math.hypot(gm.x - S.x, gm.z - S.z) / vref);
            var all = new List<KekRankRow> { new KekRankRow { me = true, n = or_(S.meName, "Te"), T = my } };
            for (int i = 0; i < S.riv.Count; i++) { var r = S.riv[i]; all.push(new KekRankRow { n = r.o.name, T = KEK.riv.get(i) + (S.st == "kek" ? 0 : (rkT(r) != null ? rkT(r).Value : S.t + Math.hypot(gm.x - r.x, gm.z - r.z) / vref)) }); }
            var F = KEK.fl; if (F != null) for (int i = 0; i < F.n; i++) all.push(new KekRankRow { n = F.nm[i], T = F.T[i] + (S.st == "kek" ? 0 : (F.st[i] >= 0 ? F.st[i] : S.t + Math.hypot(gm.x - F.x[i], gm.z - F.z[i]) / vref)) + F.off[i] });
            all.sort((a, b) => a.T - b.T); return all;
        }
        /* képkockánként (a verseny tickjéből) */
        public static void kekTick(double dt)
        {
            var S = VRR; if (!KEK.on || S.C == null || kekC(S.C) == null) return;
            /* a három ismert versenytárs: a szakaszkapun átérve az idejük rögzül, és tovább sodródnak */
            S.riv.forEach((r) => { if (r.next >= S.marks.Count && rkT(r) == null) { r["kekT"] = S.t; r.fin = S.t; } });
            if (S.st == "race" && !S.paused) kekFleetTick(dt); else kekFleetDraw();
            if (KEK.skyOn != null) kekSkyEnforce();
            /* időkeret: 3 óra összesen */
            if (S.st == "race" && KEK.T + S.t > 10800 && KEK.over == 0) { KEK.over = 1; S.dnf = true; S.msg = "⏱ Lejárt a 3 órás időkeret – a Kékszalagot nem fejezted be."; S.msgT = 12; kekStageDone(); }
        }
        /* ---------------------------------------------------------------- szakaszvégi tábla: térkép az útvonallal, szakasz- és összetett eredmény */
        public static void kekBoard(bool on)
        {
            var S = VRR; if (!on) { if (KEK.B != null) { KEK.B.destroy(); KEK.B = null; } return; }
            if (KEK.B != null) KEK.B.destroy();
            KEK.B = uiBoard(new JsObj {
                ["w"] = 1500.0, ["h"] = 1000.0, ["mw"] = 1.5, ["dist"] = 1.5, ["y"] = -.02, ["fps"] = 3.0, ["bar"] = 120.0, ["draw"] = (Action<Board, Canvas2D>)((B, g) => {
                    var b = KEK.board ?? new KekBoardInfo(); var rk = kekRank(); int me = rk.findIndex((q) => q.me) + 1, N = rk.Count;
                    uiCard(g, 20, 20, 1460, 960); g.textAlign = "left"; g.textBaseline = "alphabetic";
                    g.fillStyle = "#ffd166"; g.font = $"900 30px {UIF}"; g.fillText(KEK.fun ? "BOLONDOK KÉKSZALAGJA" : "KÉKSZALAG – Balaton-kerülő túraverseny", 60, 84);
                    g.fillStyle = "#fff"; g.font = $"900 52px {UIF}"; g.fillText(b.last ? (S.dnf ? "Nem értél célba" : "🏁 BEFUTOTTÁL!") : $"{b.si + 1}. szakasz kész: {KEK_ST[b.si].n}", 60, 150);
                    g.font = $"700 30px {UIF}"; g.fillStyle = "#cfe3f2"; g.fillText($"Szakaszidő {mmss(b.tp)}  ·  összetett idő {kekHms(KEK.T)}  ·  helyezés: {me}. a {N} hajóból", 60, 200);
                    /* a tó körvonala és az útvonal */
                    var Bd = balData(); var P = Bd.P; double x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; P.forEach((p) => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); });
                    double mx = 60, my = 250, mw = 860, mh = 430, k = Math.min(mw / (x1 - x0), mh / (z1 - z0)), ox = mx + (mw - (x1 - x0) * k) / 2, oy = my + (mh - (z1 - z0) * k) / 2;
                    Func<double, double, double[]> Q = (x, z) => new[] { ox + (x - x0) * k, oy + (z - z0) * k };
                    uiRR(g, mx - 10, my - 10, mw + 20, mh + 20, 18); g.fillStyle = "#0a2a40"; g.fill();
                    g.beginPath(); for (int i = 0; i < P.Count; i++) { var q = Q(P[i][0], P[i][1]); if (i != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.closePath(); g.fillStyle = "#1c6f8c"; g.fill(); g.lineWidth = 2; g.strokeStyle = "#9fd6ea"; g.stroke();
                    var pts = new List<double[]>(); KEK_ST.forEach((s) => { pts.push(balXY(s.a[0], s.a[1])); if (s.mk != null) pts.push(balXY(s.mk[0], s.mk[1])); pts.push(balXY(s.b[0], s.b[1])); });
                    g.setLineDash(10, 8); g.lineWidth = 4; g.strokeStyle = "rgba(255,209,102,.85)"; g.beginPath(); for (int i = 0; i < pts.Count; i++) { var q = Q(pts[i][0], pts[i][1]); if (i != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.stroke(); g.setLineDash();
                    for (int i = 0; i < KEK_ST.Count; i++) { var s = KEK_ST[i]; var xy = balXY(s.a[0], s.a[1]); var q = Q(xy[0], xy[1]); bool done = i <= b.si; g.fillStyle = done ? "#3ddc84" : "#ffd166"; g.beginPath(); g.arc(q[0], q[1], done ? 11 : 8, 0, TAU); g.fill(); g.fillStyle = "#04121f"; g.font = $"900 14px {UIF}"; g.textAlign = "center"; g.fillText(str(i + 1), q[0], q[1] + 5); g.textAlign = "left"; }
                    /* jobb oldal: az összetett első 10 + te */
                    double y = 270; g.fillStyle = "#ffd166"; g.font = $"800 28px {UIF}"; g.fillText("ÖSSZETETT", 960, y); y += 14;
                    var top = rk.slice(0, 10); if (me > 10) top.push(rk[me - 1]);
                    top.forEach((q) => { int pos = rk.indexOf(q) + 1; y += 40; g.fillStyle = q.me ? "#ffd166" : "#fff"; g.font = $"{(q.me ? 900 : 700)} 26px {UIF}"; g.fillText($"{pos}.", 960, y); string nm = str(q.n).slice(0, 18); g.fillText(nm, 1020, y); g.textAlign = "right"; g.fillText(kekHms(q.T), 1430, y); g.textAlign = "left"; });
                    /* következő szakasz */
                    if (!b.last)
                    {
                        var n = KEK_ST[b.si + 1]; var w = kekWind(b.si + 1); g.fillStyle = "#7dffb0"; g.font = $"800 30px {UIF}"; g.fillText($"Következik: {b.si + 2}. {n.n}", 60, 740); g.fillStyle = "#cfe3f2"; g.font = $"600 25px {UIF}";
                        var todT = new Dictionary<string, string> { ["day"] = "Nappal.", ["gold"] = "Aranyló délután.", ["sunset"] = "Naplemente.", ["dusk"] = "Alkonyat.", ["night"] = "Éjszaka." };
                        uiWrap(g, $"{n.d} Szél: {w.kn.toFixed(0)} csomó, {(w.side == "közép" ? "középen" : w.side + "i part felé")} erősebb. {todT.get(n.tod)}", 60, 780, 1360, 34, 3);
                    }
                    else { g.fillStyle = "#7dffb0"; g.font = $"800 32px {UIF}"; g.fillText(S.dnf ? "Legközelebb sikerül – a 3 órás időkeret szoros." : $"Összetett idő: {kekHms(KEK.T)} – {me}. hely a {N} hajóból!", 60, 760); }
                    B.btn(980, 880, 470, 84, b.last ? "✓ Bezárás" : "TOVÁBB ▶  következő szakasz", () => kekNext(), new JsObj { ["gold"] = true, ["fs"] = 30.0 });
                }) });
            KEK.B.show(true);
        }
        public static readonly Func<double, string> kekHms = (t) => { double s = Math.max(0, Math.round(t)); return $"{Math.floor(s / 3600)}:{str(Math.floor(s / 60) % 60).padStart(2, "0")}:{str(s % 60).padStart(2, "0")}"; };

        /* ---------------------------------------------------------------- MEZŐNY: 200 könnyített hajó (példányosítva), egyszerű kormányossal */
        public static readonly List<string> KEK_HULL = new List<string> { "#f4f4f0", "#f4f4f0", "#1f3a6a", "#ffffff", "#c62828", "#1f4d2b", "#2b2f36", "#d9dde1", "#0e5a8a", "#f2f2ea" };
        public static readonly List<string> KEK_NAMES = new List<string> { "Szélvész", "Hableány", "Libella", "Albatrosz", "Tramontana", "Fecske", "Napfény", "Viharmadár", "Délibáb", "Csillag", "Szellő", "Sirály", "Nádas", "Holdfény", "Ezüstpart", "Bóra", "Kékes", "Pajkos", "Vándor", "Hullám" };
        public static void kekFleetBuild()
        {
            if (KEK.fl != null && KEK.fl.G.parent == VRR.env && KEK.fl.fun == KEK.fun) { KEK.fl.G.visible = true; return; }
            if (KEK.fl != null && KEK.fl.G.parent != null) KEK.fl.G.parent.remove(KEK.fl.G);   /* a másik Kékszalag (nagyhajós ↔ bolondok) mezőnye más összetételű – újraépül */
            var S = VRR; int N = 200; var R = vrRng(or_(KEK.seed, 7.0) * 3 + 11); bool fun = KEK.fun;
            var F = KEK.fl = new KekFleet { fun = fun, n = N, x = new float[N], z = new float[N], b = new float[N], v = new float[N], tk = new float[N], lane = new float[N], sk = new float[N], T = new float[N], st = new float[N], off = new float[N], nx = new byte[N], lt = new float[N], cls = new byte[N], sc = new float[N], nm = new List<string>(), G = new THREE.Group() };
            for (int i = 0; i < N; i++)
            {
                double u = R(); F.cls[i] = (byte)(fun ? (u < .34 ? 1 : u < .68 ? 2 : 0) : 0); F.sk[i] = (float)(.86 + R() * .15 + (R() < .04 ? .04 : 0)); F.sc[i] = (float)(F.cls[i] != 0 ? 1 : .8 + R() * .55); F.tk[i] = R() < .5 ? 1 : -1;
                F.nm.push((F.cls[i] == 1 ? "Tutaj " : F.cls[i] == 2 ? "Flamingó " : "") + KEK_NAMES[i % KEK_NAMES.Count] + (i >= KEK_NAMES.Count ? " " + (Math.floor(i / (double)KEK_NAMES.Count) + 1) : ""));
            }
            S.env.add(F.G); F.G.userData["noMerge"] = 1.0;
            /* geometriák: jacht (hajótest + fedélzet + árboc), nagyvitorla, orrvitorla; tutaj (rönkök + árboc) és vitorlája; flamingó */
            var I = new THREE.Matrix4(); THREE.BufferGeometry hullG;
            {
                var pts = new List<double>(); int st = 10; var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>();
                /* hajótest: hegyes orr, széles far, felfelé ívelő fedélzetvonal (sheer), oldalt kifelé dőlő palánk, V-fenék */
                var prof = new List<double[]>(); for (int k = 0; k <= st; k++) { double t = (double)k / st, z = -7 + 14 * t, hb = t < .62 ? 2.1 * (.78 + .22 * Math.sin(Math.PI * t / 1.24)) : 2.1 * Math.pow(Math.cos((t - .62) / .38 * Math.PI / 2), .75), sh = .95 + .55 * t * t; prof.push(new[] { z, Math.max(.03, hb), sh }); }
                var pos = new List<double>(); var idx = new List<int>();
                foreach (var pr in prof) { double z = pr[0], hb = pr[1], sh = pr[2]; double t = (z + 7) / 14, keel = -(.55 + .25 * Math.sin(Math.PI * t)) * (t > .9 ? 1 - (t - .9) * 6 : 1);
                    foreach (var xy in new double[][] { new[] { -hb, sh }, new[] { -hb * .96, .25 }, new[] { -hb * .62, keel * .55 }, new[] { 0, keel }, new[] { hb * .62, keel * .55 }, new[] { hb * .96, .25 }, new[] { hb, sh } }) pos.push(xy[0], xy[1], z); }
                for (int k = 0; k < st; k++) for (int j = 0; j < 6; j++) { int a = k * 7 + j, b2 = a + 1, c2 = a + 7, d2 = c2 + 1; idx.push(a, c2, b2, b2, c2, d2); }
                var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); parts.push((g, I));
                var dk = new List<double>(); var dpos = new List<double>(); var didx = new List<int>(); foreach (var pr in prof) { double z = pr[0], hb = pr[1], sh = pr[2]; dpos.push(-hb * .98, sh + .02, z, hb * .98, sh + .02, z); } for (int k = 0; k < st; k++) { int a = k * 2; didx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
                var dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.Float32BufferAttribute(dpos, 3)); dg.setIndex(didx); dg.computeVertexNormals(); parts.push((dg, I)); _ = dk; _ = pts;
                var cab = new THREE.BoxGeometry(2.1, .62, 4.4); cab.translate(0, 1.42, .2); parts.push((cab, I));
                hullG = mergeGeoms(parts);
            }
            THREE.BufferGeometry mastG; { var m = new THREE.CylinderGeometry(.09, .12, 18.5, 5); m.translate(0, 10.1, 1.2); var bm = new THREE.CylinderGeometry(.07, .07, 6, 4); bm.rotateX(Math.PI / 2); bm.translate(0, 2.2, -1.8); mastG = mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { (m, I), (bm, I) }); }
            THREE.BufferGeometry sailMain;
            {
                var g = new THREE.BufferGeometry(); var pos = new List<double>(); var idx = new List<int>(); int NY = 6; for (int j = 0; j <= NY; j++) { double t = (double)j / NY, y = 2.3 + t * 16.6, ch = 5.6 * (1 - t * .92), cam = .55 * (1 - t); pos.push(0, y, 0, cam * .6, y, -ch * .5, 0, y, -ch); }
                for (int j = 0; j < NY; j++) { int a = j * 3; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5); } g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); sailMain = g;
            }
            THREE.BufferGeometry sailJib;
            {
                var g = new THREE.BufferGeometry(); var pos = new List<double>(); var idx = new List<int>(); int NY = 5; for (int j = 0; j <= NY; j++) { double t = (double)j / NY, y = 1.4 + t * 15.2, zf = 6.6 - t * 5.2, ch = 5.0 * (1 - t * .95), cam = .5 * (1 - t); pos.push(0, y, zf, cam * .6, y, zf - ch * .5, 0, y, zf - ch); }
                for (int j = 0; j < NY; j++) { int a = j * 3; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5); } g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); sailJib = g;
            }
            THREE.BufferGeometry raftG; { var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); for (int k = 0; k < 7; k++) { var lgR = new THREE.CylinderGeometry(.24, .26, 4.2, 6); lgR.rotateX(Math.PI / 2); lgR.translate((k - 3) * .5, .15, 0); parts.push((lgR, I)); } var m = new THREE.CylinderGeometry(.07, .09, 4.6, 5); m.translate(0, 2.5, .4); parts.push((m, I)); raftG = mergeGeoms(parts); }
            THREE.BufferGeometry raftSail; { var g = new THREE.PlaneGeometry(2.6, 2.8, 2, 2); g.translate(0, 2.9, .4); var P = g.attributes.position; for (int i = 0; i < P.count; i++) P.setX(i, P.getX(i) * .25 + Math.sin((P.getY(i) - 1.5) * 1.2) * .25); g.computeVertexNormals(); raftSail = g; }
            THREE.BufferGeometry flamG;
            {
                var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var body = new THREE.SphereGeometry(1, 12, 8); body.scale(.75, .42, 1.1); body.translate(0, .32, 0); parts.push((body, I));
                var pts = new List<THREE.Vector3> { new THREE.Vector3(0, .5, .8), new THREE.Vector3(0, 1.4, 1.05), new THREE.Vector3(0, 2.1, .7), new THREE.Vector3(0, 2.25, 1.1) }; parts.push((new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, .17, 6, false), I));
                var hd = new THREE.SphereGeometry(.26, 8, 6); hd.translate(0, 2.3, 1.2); parts.push((hd, I)); flamG = mergeGeoms(parts);
            }
            Func<THREE.BufferGeometry, THREE.Material, int, THREE.InstancedMesh> mkI = (geo, mat, n) => { var m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.count = 0; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); F.G.add(m); W.disposables.push(geo); return m; };
            Func<THREE.MatParams, THREE.Material> lam = (o) => { var m = new THREE.MeshLambertMaterial(THREE.MatParams.assign(new THREE.MatParams { side = THREE.DoubleSide }, o)); W.disposables.push(m); return m; };
            F.hull = mkI(hullG, lam(new THREE.MatParams { color = "#ffffff" }), N); F.mast = mkI(mastG, lam(new THREE.MatParams { color = "#9aa3ab" }), N); F.main = mkI(sailMain, lam(new THREE.MatParams { color = "#ffffff" }), N); F.jib = mkI(sailJib, lam(new THREE.MatParams { color = "#ffffff" }), N);
            F.raft = mkI(raftG, lam(new THREE.MatParams { color = "#7a5a3a" }), N); F.rsail = mkI(raftSail, lam(new THREE.MatParams { color = "#e9dfc8" }), N); F.flam = mkI(flamG, lam(new THREE.MatParams { color = "#ff6fae" }), N);
            var cc = new THREE.Color(); for (int i = 0; i < N; i++) { F.hull.setColorAt(i, cc.set(KEK_HULL[i % KEK_HULL.Count])); double sv = R(); F.main.setColorAt(i, cc.set(sv < .7 ? "#f5f4ee" : sv < .85 ? "#e8dfc6" : "#5b6168")); F.jib.setColorAt(i, cc.set(sv < .75 ? "#f7f7f2" : "#d9d3c2")); }
            foreach (var m in new[] { F.hull, F.main, F.jib }) { if (m.instanceColor != null) m.instanceColor.needsUpdate = true; }
            /* éjjeli helyzetfények: egy pontfelhő (zöld, vörös, fehér hajónként) */
            var lp = new float[N * 9]; var lc = new float[N * 9]; var lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.BufferAttribute(lp, 3)); lg.setAttribute("color", new THREE.BufferAttribute(lc, 3)); W.disposables.push(lg);
            var lm = new THREE.PointsMaterial(new THREE.MatParams { size = 7, sizeAttenuation = false, vertexColors = true, transparent = true, depthWrite = false, blending = THREE.AdditiveBlending, map = glowTex() }); W.disposables.push(lm);
            F.lights = new THREE.Points(lg, lm); F.lights.frustumCulled = false; F.lights.renderOrder = 7; F.G.add(F.lights);
        }
        /* a mezőny felállítása a szakasz elején: a játékoshoz mért összetett időkülönbség szerint előrébb / hátrébb, a kapu szélességében szétszórva */
        public static void kekFleetPlace(VrCourse C, int si)
        {
            var F = KEK.fl; var R = vrRng(or_(KEK.seed, 7.0) * 7 + si * 131 + 5); var g = kekC(C).grad; if (F == null) return;
            var o = kekC(C).o; Func<KekP, bool> wet = (q) => balInLake(q.x + o[0], q.z + o[1]);
            for (int i = 0; i < F.n; i++)
            {
                double gap = si == 0 ? 0 : F.T[i] - KEK.T, lat0 = (R() * 2 - 1) * (si == 0 ? 260 : 330), bk = 40 + R() * 260;
                Func<double, double, KekP> at = (lat, k) => si == 0 ? new KekP { x = -C.u[0] * bk * k + C.c[0] * lat, z = -C.u[1] * bk * k + C.c[1] * lat } : kekGapPos(gap * k, C, lat);
                /* csak vízre: a szűk helyeken (Tihanyi-szoros, keszthelyi öböl) a mezőny keskenyebben, szükség esetén közelebb áll fel */
                KekP p = null; foreach (var kf in new[] { 1, .75, .5 }) { foreach (var f in new[] { 1, .7, .45, .2, 0 }) { var q = at(lat0 * f, kf); if (wet(q)) { p = q; break; } } if (p != null) break; } if (p == null) p = new KekP { x = 0, z = 0 };
                if (si > 0) { double dd = -(p.x * C.u[0] + p.z * C.u[1]); F.off[i] = (float)(gap - dd / 5.2); }
                { double brg = Math.atan2(C.u[0], -C.u[1]), rel = wrapA(brg - C.wf); F.b[i] = (float)((Math.abs(rel) < 46 * D2R ? C.wf + F.tk[i] * 46 * D2R : brg + (R() - .5) * .6) + TAU); F.b[i] = (float)(F.b[i] % TAU); }
                F.x[i] = (float)p.x; F.z[i] = (float)p.z; F.v[i] = si == 0 ? 0 : 4; F.st[i] = -1; F.nx[i] = 0; F.lt[i] = -99;
                /* oldalválasztás: aki „jól tippel”, a szelesebb oldal felé tart; mások középre vagy a másik oldalra */
                bool smart = R() < .45 + (F.sk[i] - .86) * 2; double side = g.mode == 0 ? 0 : g.mode; F.lane[i] = (float)clamp(smart ? (side == 0 ? (R() - .5) * .3 : side * (.35 + R() * .35)) : (R() * 2 - 1) * .7, -.8, .8);
            }
            kekFleetDraw();
        }
        public static readonly THREE.Matrix4 _km = new THREE.Matrix4();
        public static readonly THREE.Quaternion _kq = new THREE.Quaternion();
        public static readonly THREE.Vector3 _kp = new THREE.Vector3(), _ks = new THREE.Vector3();
        public static readonly THREE.Euler _ke = new THREE.Euler(0, 0, 0, "YXZ");
        public static readonly THREE.Matrix4 _km2 = new THREE.Matrix4();
        public static readonly THREE.Vector3 _kc = new THREE.Vector3();
        public static void kekFleetTick(double dt)
        {
            var S = VRR; var F = KEK.fl; var C = S.C; if (F == null || kekC(C) == null) return; double UPA = 44 * D2R; var gm = S.marks[S.marks.Count - 1]; var G = gm.gate; var ms = S.marks; var o = kekC(C).o;
            double Gw = G != null ? G.num("w") : double.NaN, Gax = kgP(G, "a", "x"), Gaz = kgP(G, "a", "z"), Gbx = kgP(G, "b", "x"), Gbz = kgP(G, "b", "z"), Gd0 = kgDir(G, 0), Gd1 = kgDir(G, 1);
            for (int i = 0; i < F.n; i++)
            {
                if (S.st != "race" && S.st != "pre") break; if (S.st == "pre") { F.v[i] = (float)(F.v[i] * Math.max(0, 1 - dt)); continue; }
                int nx = F.nx[i]; var tgtM = ms[Math.min(nx, ms.Count - 1)]; double tx, tz;
                if (F.st[i] >= 0) { tx = F.x[i] + Math.sin(F.b[i]) * 50; tz = F.z[i] - Math.cos(F.b[i]) * 50; }
                else if (tgtM.gate != null) { double L = F.lane[i] * Gw * .5; tx = tgtM.x + (Gbx - Gax) / Gw * L + Gd0 * 40; tz = tgtM.z + (Gbz - Gaz) / Gw * L + Gd1 * 40; }
                else { var O = new[] { tgtM.x - (nx != 0 ? ms[nx - 1].x : 0), tgtM.z - (nx != 0 ? ms[nx - 1].z : 0) }; double ol = or_(Math.hypot(O[0], O[1]), 1.0); tx = tgtM.x + O[0] / ol * 35 + O[1] / ol * 25; tz = tgtM.z + O[1] / ol * 35 - O[0] / ol * 25; }
                double brg = Math.atan2(tx - F.x[i], -(tz - F.z[i])), rel = wrapA(brg - S.wf); double want = brg;
                if (Math.abs(rel) < UPA) { want = S.wf + F.tk[i] * UPA; if (W.t - F.lt[i] > 18 && ((F.tk[i] > 0 && rel < -.12) || (F.tk[i] < 0 && rel > .12))) { F.tk[i] = -F.tk[i]; F.lt[i] = (float)W.t; } }
                else if (Math.abs(rel) > 2.7) { want = S.wf + Math.PI - F.tk[i] * .42; double rd = wrapA(brg - S.wf - Math.PI); if (W.t - F.lt[i] > 22 && ((F.tk[i] > 0 && rd > .3) || (F.tk[i] < 0 && rd < -.3))) { F.tk[i] = -F.tk[i]; F.lt[i] = (float)W.t; } }
                double db = clamp(wrapA(want - F.b[i]), -.32 * dt, .32 * dt); F.b[i] = (float)((F.b[i] + db + TAU) % TAU);
                double twa = Math.abs(wrapA(S.wf - F.b[i])) * R2D, lw = rwWindAt(F.x[i], F.z[i]).k; int cls = F.cls[i];
                double vt; if (cls == 2) { double up = .25 + .75 * clamp((twa - 28) / 42, 0, 1); vt = 7.2 * KN * VR_SPD * .5 * up * Math.sqrt(S.tws * lw / (12 * KN)); }
                else vt = polar(twa, twa > 105) * KN * VR_SPD * (cls == 1 ? .55 : .9 + (F.sc[i] - .8) * .22) * F.sk[i] * Math.sqrt(S.tws * lw / (12 * KN));
                if (F.st[i] >= 0) vt *= .35; F.v[i] = (float)(F.v[i] + (vt - F.v[i]) * Math.min(1, dt / 3.5));
                double ox = F.x[i], oz = F.z[i]; F.x[i] = (float)(F.x[i] + Math.sin(F.b[i]) * F.v[i] * dt); F.z[i] = (float)(F.z[i] - Math.cos(F.b[i]) * F.v[i] * dt);
                /* a part elől: aki a szárazra futna, visszafordul a másik csapásra, és a sávja a közép felé húzódik */
                if (!balInLake(F.x[i] + o[0], F.z[i] + o[1])) { F.x[i] = (float)ox; F.z[i] = (float)oz; F.v[i] = (float)(F.v[i] * .6); if (W.t - F.lt[i] > 4) { F.tk[i] = -F.tk[i]; F.lt[i] = (float)W.t; F.lane[i] = (float)(F.lane[i] * .6); F.b[i] = (float)((F.b[i] + F.tk[i] * .9 + TAU) % TAU); } }
                /* jel / kapu teljesítése */
                if (F.st[i] < 0)
                {
                    if (tgtM.gate != null)
                    {
                        double s0 = (ox - tgtM.x) * Gd0 + (oz - tgtM.z) * Gd1, s1 = (F.x[i] - tgtM.x) * Gd0 + (F.z[i] - tgtM.z) * Gd1, al = ((F.x[i] - Gax) * (Gbx - Gax) + (F.z[i] - Gaz) * (Gbz - Gaz)) / (Gw * Gw);
                        if (s0 < 0 && s1 >= 0 && al > -.05 && al < 1.05) { F.st[i] = (float)S.t; F.nx[i] = (byte)ms.Count; }
                    }
                    else if (Math.hypot(F.x[i] - tgtM.x, F.z[i] - tgtM.z) < 45 && nx < ms.Count - 1) { double dO = (F.x[i] - tgtM.x) * (tgtM.x - (nx != 0 ? ms[nx - 1].x : 0)) + (F.z[i] - tgtM.z) * (tgtM.z - (nx != 0 ? ms[nx - 1].z : 0)); if (dO > 0) F.nx[i] = (byte)(nx + 1); }
                }
            }
            /* egymásba ne csússzanak: rács szerinti szétválasztás (másodpercenként ~15-ször – elég, és kíméli a processzort) */
            F.sepT = or_(F.sepT, 0.0) + dt;
            if (F.sepT >= .066)
            {
                F.sepT = 0; double cell = 24; var H = new Dictionary<int, List<int>>();
                for (int i = 0; i < F.n; i++) { int k = unchecked((int)(long)(Math.floor(F.x[i] / cell) * 73856093)) ^ unchecked((int)(long)(Math.floor(F.z[i] / cell) * 19349663)); var a = H.get(k); if (a == null) H.set(k, a = new List<int>()); a.push(i); }
                foreach (var a in H.Values) { for (int p = 0; p < a.Count; p++) for (int q = p + 1; q < a.Count; q++) { int i = a[p], j = a[q]; double dx = F.x[i] - F.x[j], dz = F.z[i] - F.z[j], d = Math.hypot(dx, dz), D = 13; if (d < D && d > .01) { double k2 = (D - d) / 2 / d; F.x[i] = (float)(F.x[i] + dx * k2); F.z[i] = (float)(F.z[i] + dz * k2); F.x[j] = (float)(F.x[j] - dx * k2); F.z[j] = (float)(F.z[j] - dz * k2); } } }
                /* a játékostól és a három versenytárstól is tartsanak távolságot */
                var obs = new List<double[]> { new[] { S.x, S.z } }; S.riv.forEach((r) => obs.push(new[] { r.x, r.z }));
                foreach (var ob in obs) { for (int i = 0; i < F.n; i++) { double dx = F.x[i] - ob[0], dz = F.z[i] - ob[1]; if (Math.abs(dx) > 16 || Math.abs(dz) > 16) continue; double d = Math.hypot(dx, dz); if (d < 15 && d > .01) { F.x[i] = (float)(F.x[i] + dx / d * (15 - d)); F.z[i] = (float)(F.z[i] + dz / d * (15 - d)); } } }
            }
            kekFleetDraw();
        }
        public static void kekFleetDraw()
        {
            var S = VRR; var F = KEK.fl; if (F == null) return; int nY = 0, nR = 0, nF = 0; bool night = NGT != null && NGT.on; double t = W.t;
            var LP = F.lights.geometry.attributes.position.array; var LC = F.lights.geometry.attributes.color.array; int nl = 0;
            T.camObj.getWorldPosition(_kc); S.env.worldToLocal(_kc);
            /* 2026-11-16: a hajók a test hossza menti átlagos felszínt követik, simítva (nehéz test – kis vízben alig mozdul; ld. 05z rwHullMotion) */
            double dtF = clamp(W.t - (F.lt0 == null ? W.t : F.lt0.Value), 0, .2); F.lt0 = W.t; if (F.hy == null) { F.hy = new float[F.n]; F.hp = new float[F.n]; F.hyOk = 0; }
            for (int i = 0; i < F.n; i++)
            {
                double x = F.x[i], z = F.z[i], b = F.b[i], twa = wrapA(S.wf - b), heel = clamp(Math.abs(Math.sin(twa)) * .32 * (F.v[i] / 6), 0, .3) * Math.sign(twa), sc = F.sc[i]; int cls = F.cls[i];
                {
                    double Lh = (cls == 2 ? 1 : cls == 1 ? 2 : 5.5) * sc, fx = Math.sin(b) * Lh, fz = -Math.cos(b) * Lh, h0 = rwHeight(x, z), h1 = rwHeight(x + fx, z + fz), h2 = rwHeight(x - fx, z - fz), ty = (h0 * 2 + h1 + h2) / 4, tp = Math.atan((h1 - h2) / (2 * Lh)) * (cls != 0 ? .9 : .8);
                    double kk = F.hyOk != 0 ? Math.min(1, dtF / (cls == 2 ? .25 : cls == 1 ? .55 : 1.1)) : 1; F.hy[i] = (float)(F.hy[i] + (ty - F.hy[i]) * kk); F.hp[i] = (float)(F.hp[i] + (tp - F.hp[i]) * kk * .8);
                }
                double y = F.hy[i]; _ke.set(-F.hp[i], Math.PI - b, heel); _kq.setFromEuler(_ke); _kp.set(x, y, z); _ks.set(sc, sc, sc); _km.compose(_kp, _kq, _ks);
                if (cls == 0)
                {
                    F.hull.setMatrixAt(nY, _km); F.mast.setMatrixAt(nY, _km);
                    double ta = Math.abs(twa) * R2D, sa = clamp((ta - 22) / 158 * 1.45, .1, 1.45) * -Math.sign(twa);
                    _ke.set(0, sa, 0); _kq.setFromEuler(_ke); _km2.makeRotationFromQuaternion(_kq); _km2.setPosition(0, 0, 1.2); F.main.setMatrixAt(nY, _km2.premultiply(_km));
                    _ke.set(0, sa * .75, 0); _kq.setFromEuler(_ke); _km2.makeRotationFromQuaternion(_kq); _km2.setPosition(0, 0, 0); F.jib.setMatrixAt(nY, _km2.premultiply(_km)); nY++;
                }
                else if (cls == 1) { F.raft.setMatrixAt(nR, _km); _ke.set(0, clamp(twa, -1.2, 1.2) * -.8, 0); _kq.setFromEuler(_ke); _km2.makeRotationFromQuaternion(_kq); F.rsail.setMatrixAt(nR, _km2.premultiply(_km)); nR++; }
                else { F.flam.setMatrixAt(nF, _km); nF++; }
                /* éjjel: oldalfények (zöld jobbra, vörös balra), farfény – a néző felől látható szektorban */
                if (night && nl < F.n * 3)
                {
                    double dx = _kc.x - x, dz = _kc.z - z, ang = wrapA(Math.atan2(dx, -dz) - b) * R2D, fx = Math.sin(b), fz = -Math.cos(b), rx = -fz, rz = fx, L2 = 6.5 * sc, Y = y + 1.8 * sc;
                    Action<double, double, double, double, double, double> put = (px, py, pz, r, g2, b2) => { LP[nl * 3] = (float)px; LP[nl * 3 + 1] = (float)py; LP[nl * 3 + 2] = (float)pz; LC[nl * 3] = (float)r; LC[nl * 3 + 1] = (float)g2; LC[nl * 3 + 2] = (float)b2; nl++; };
                    if (ang >= -2 && ang <= 114) put(x + fx * L2 + rx * .9 * sc, Y, z + fz * L2 + rz * .9 * sc, .1, 1, .3);
                    if (ang <= 2 && ang >= -114) put(x + fx * L2 - rx * .9 * sc, Y, z + fz * L2 - rz * .9 * sc, 1, .15, .1);
                    if (Math.abs(ang) >= 110) put(x - fx * 6.8 * sc, Y, z - fz * 6.8 * sc, 1, .95, .85);
                }
            }
            F.hyOk = 1;
            foreach (var mn in new (THREE.InstancedMesh m, int n)[] { (F.hull, nY), (F.mast, nY), (F.main, nY), (F.jib, nY), (F.raft, nR), (F.rsail, nR), (F.flam, nF) }) { mn.m.count = mn.n; mn.m.instanceMatrix.needsUpdate = true; }
            F.lights.geometry.setDrawRange(0, nl); F.lights.geometry.attributes.position.needsUpdate = true; F.lights.geometry.attributes.color.needsUpdate = true; F.lights.visible = night;
            /* a mezőny anyagai éjjel a holdfényhez sötétülnek */
            double k = night ? .32 : 1;
            foreach (var m in new[] { F.hull, F.main, F.jib, F.mast, F.raft, F.rsail, F.flam }) { var ud = m.material.userData; if (ud.num("k") != k) { ud["k"] = k; if (ud["c0"] == null) ud["c0"] = m.material.color.clone(); m.material.color.copy(ud.Get<THREE.Color>("c0")).multiplyScalar(k); } }
            _ = t;
        }
        /* ---------------------------------------------------------------- NAPSZAK: aranyló délután, naplemente (saját ég), alkonyat és éjszaka (az éjszakai rendszer)
           2026-11-15 (tulajdonos: „legyen valósághű … élethű”): a nappali égfotón a nap 48° magasan áll – naplementét abból nem lehet hitelesen csinálni. Ezért a két késő
           délutáni szakasznak saját, számolt ege van: a nap a valódi helyén (júliusi Kékszalag: lemenő nap nyugat-északnyugaton, 282° / 13°, illetve 300° / 1°),
           körülötte a szóródó fény (Mie-udvar), a láthatár a nap felé narancs, a túloldalon rózsás-lila, fölötte mélyülő kék; a felhők alja a nap felőli oldalon
           izzik, a túloldalon sötét lilásszürke. A víz ugyanazt tükrözi: hosszú, aranyló napút a lemenő nap felé; a fények melegek és alacsonyról jönnek; a táj
           (a part, a házak, a fák) színe is a napszakhoz hangolódik. Alkonyatkor (6. szakasz) a nap már lement: az éjszakai ég nyugati derengése ugyanabban az irányban. */
        public static readonly Dictionary<string, KekSun> KEK_SUN = new Dictionary<string, KekSun> { ["gold"] = new KekSun { az = 282, el = 13, k = 0 }, ["sunset"] = new KekSun { az = 300, el = 1.1, k = 1 } };
        public static void kekTod(string tod)
        {
            var S = VRR; kekSkySet(tod == "gold" || tod == "sunset" ? tod : null);
            if (NGT != null)
            {
                NGT.tw = tod == "dusk" ? .75 : 0; try { if (NGT.sky != null && NGT.sky.material.uniforms["uTw"] != null) { NGT.sky.material.uniforms["uTw"].f = NGT.tw; NGT.sky.material.uniforms["uTwA"].f = KEK_SUN["sunset"].az * D2R; } } catch (Exception) { }
                if (tod == "dusk" && S.lights != null) { S.lights.hemi.intensity = .22; S.lights.sun.intensity = .7; }
            }
        }
        public static THREE.Mesh kekSkyBuild()
        {
            var S = VRR; if (KEK.sky != null && KEK.sky.parent == S.far) return KEK.sky;
            var mat = new THREE.ShaderMaterial(new THREE.MatParams { side = THREE.BackSide, depthWrite = false, fog = false, unityShader = "BR2/05zc/KekSky",
                uniforms = new THREE.Uniforms { ["uSunD"] = new THREE.Uniform(new THREE.Vector3(0, .1, -1).normalize()), ["uK"] = new THREE.Uniform(1), ["uN"] = new THREE.Uniform(stNoiseTex()) },
                vertexShader = "varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }",
                fragmentShader = @"uniform vec3 uSunD; uniform float uK; uniform sampler2D uN; varying vec3 vD;
        void main(){ vec3 d = normalize(vD); float el = d.y, he = clamp(el, 0., 1.), cs = dot(d, uSunD), cp = max(cs, 0.);
          float sAz = .5 + .5 * dot(normalize(d.xz + vec2(1e-5)), normalize(uSunD.xz + vec2(1e-5)));
          vec3 zen = mix(vec3(.11, .27, .60), vec3(.06, .12, .31), uK), mid = mix(vec3(.38, .55, .80), vec3(.30, .31, .52), uK);
          vec3 horA = mix(vec3(.78, .77, .76), vec3(.58, .43, .52), uK), horS = mix(vec3(1., .83, .58), vec3(1., .47, .17), uK), hor = mix(horA, horS, pow(sAz, 2.6));
          vec3 col = mix(mid, zen, smoothstep(.12, .85, he)); col = mix(col, hor, pow(1. - he, mix(6.5, 4.2, uK)));
          col += mix(vec3(1., .78, .45), vec3(1., .40, .10), uK) * (pow(cp, 5.) * .26 + pow(cp, 40.) * .42 + pow(cp, 500.) * .9);   /* a nap körüli szórt fény */
          if (el > .004) { vec2 q = d.xz / (el + .07);   /* felhőréteg: alacsony, foszló gomoly- és párnafelhők; a nap felőli oldalon az aljuk izzik */
            float c = texture2D(uN, q * .035 + vec2(.13, .41)).r * .6 + texture2D(uN, q * .11 + vec2(.7, .2)).g * .4;
            float cov = smoothstep(.55, .8, c) * smoothstep(.0, .05, el) * (1. - smoothstep(.3, .62, el)) * .92;
            vec3 lit = mix(vec3(1., .88, .70), vec3(1., .50, .26), uK), dk = mix(vec3(.56, .58, .64), vec3(.28, .22, .33), uK);
            vec3 cc = mix(dk, lit, clamp(pow(sAz, 3.) * .85 + (c - .62) * 1.6, 0., 1.)) + mix(vec3(1., .72, .42), vec3(1., .42, .14), uK) * pow(cp, 14.) * .9;
            col = mix(col, cc, cov); }
          float disc = smoothstep(.99972, .99986, cs); col = mix(col, mix(vec3(1., .96, .84), vec3(1., .64, .30), uK) * mix(2.8, 2.1, uK), disc);
          if (el < 0.) col = mix(hor * .92, hor * .6, clamp(-el * 6., 0., 1.));
          gl_FragColor = vec4(col, 1.);
          #include <colorspace_fragment>
        }" });
            W.disposables.push(mat); var m = mesh(new THREE.SphereGeometry(8600, 64, 32), mat, S.far); m.renderOrder = -19; m.frustumCulled = false; m.visible = false; m.userData["kekSky"] = 1.0; KEK.sky = m; return m;
        }
        /* a víz, a fények és a táj hangolása a két napszakhoz (k: 0 = aranyló délután, 1 = naplemente) */
        public static KekSkyV kekSkyVals(double k)
        {
            Func<double, double, double> L = (a, b) => a + (b - a) * k; return new KekSkyV {
                skyH = new[] { L(.86, .95), L(.74, .55), L(.58, .38) }, skyZ = new[] { L(.22, .17), L(.36, .17), L(.62, .36) }, haze = new[] { L(.80, .74), L(.72, .50), L(.62, .44) }, deep = new[] { L(.03, .025), L(.12, .06), L(.15, .09) }, sh = new[] { L(.09, .07), L(.26, .14), L(.26, .16) },
                sunC = new[] { L(1.5, 1.9), L(1.08, .74), L(.62, .30) }, light = L(.9, .66), spec = L(1.2, 1.6),
                sun = new[] { L(1.25, 1.08), L(.9, .56), L(.62, .3) }, sunI = L(.95, .85), hemi = new[] { L(.95, .62), L(.86, .5), L(.78, .62) }, hemiG = new[] { L(.42, .26), L(.34, .16), L(.26, .18) }, hemiI = L(.8, .38), amb = L(.85, .42),
                tint = new[] { L(1.02, .76), L(.9, .54), L(.76, .47) } };
        }
        public static void kekSkySet(string mode)
        {
            kekSkyReset(); if (mode == null) return; var S = VRR; if (S.water == null || S.lights == null) return;
            var sk = kekSkyBuild(); var P = KEK_SUN[mode]; var U = S.water.userData.Get<THREE.Material>("mat").uniforms; var L = S.lights; var V = kekSkyVals(P.k);
            var sd = new THREE.Vector3(Math.sin(P.az * D2R) * Math.cos(P.el * D2R), Math.sin(P.el * D2R), -Math.cos(P.az * D2R) * Math.cos(P.el * D2R));
            KEK.w0 = new KekW0 { skyOn = U["uSkyOn"].f, skyH = U["uSkyH"].c.clone(), skyZ = U["uSkyZ"].c.clone(), deep = U["uDeep"].c.clone(), sh = U["uShallow"].c.clone(), haze = U["uHaze"].c.clone(), sun = U["uSun"].value, sunC = U["uSunC"].c.clone(), light = U["uLight"].f, spec = U["uSpec"].f };
            KEK.l0 = new KekL0 { h = L.hemi.intensity, hc = L.hemi.color.clone(), hg = L.hemi.groundColor.clone(), s = L.sun.intensity, sc = L.sun.color.clone(), sp = L.sun.position.clone(), a = L.amb != null ? L.amb.intensity : 0 };
            sk.material.uniforms["uSunD"].v3.copy(sd); sk.material.uniforms["uK"].f = P.k; sk.visible = true; KEK.sunD = sd; KEK.skyV = V; KEK.skyOn = mode;
            kekSkyEnforce();
            L.sun.color.setRGB(V.sun[0], V.sun[1], V.sun[2]); L.sun.intensity = KEK.l0.s * V.sunI; L.sun.position.copy(sd).multiplyScalar(100); L.hemi.color.setRGB(V.hemi[0], V.hemi[1], V.hemi[2]); L.hemi.groundColor.setRGB(V.hemiG[0], V.hemiG[1], V.hemiG[2]); L.hemi.intensity = KEK.l0.h * V.hemiI; if (L.amb != null) L.amb.intensity = KEK.l0.a * V.amb;
            kekTint(V.tint); kekDefLights(P.k);
        }
        /* az A-Frame alapfényei (szórt + irányított, fehér) a napszakhoz: alacsony, meleg fény, kevesebb szórt világosság */
        public static void kekDefLights(double? k)
        {
            try
            {
                document.querySelectorAll("[data-aframe-default-light]").forEach((el) => {
                    THREE.Light L = null;   // BR2-TODO (2D felület): el.getObject3D("light") – az A-Frame alapfényei Unity-ben nem DOM-elemek; a csonk üres listát ad.
                    if (L == null) return; if (L.userData["dayI"] == null) L.userData["dayI"] = L.intensity; if (L.userData["dayC"] == null) L.userData["dayC"] = L.color.clone();
                    if (k == null) { L.intensity = L.userData.num("dayI"); L.color.copy(L.userData.Get<THREE.Color>("dayC")); return; }
                    bool amb = L is THREE.AmbientLight; double f = amb ? .85 - .42 * k.Value : .8 - .48 * k.Value; L.intensity = L.userData.num("dayI") * f; if (amb) L.color.setRGB(1 - .14 * k.Value, .93 - .26 * k.Value, .86 - .14 * k.Value); else L.color.setRGB(1, .9 - .32 * k.Value, .76 - .44 * k.Value);
                });
            }
            catch (Exception) { }
        }
        /* képkockánként is (az égfotó és a tükrözött kép később töltődhet be, és visszaállítaná a nappali értékeket) */
        public static void kekSkyEnforce()
        {
            var S = VRR; var V = KEK.skyV; if (KEK.skyOn == null || V == null || S.water == null) return; var U = S.water.userData.Get<THREE.Material>("mat").uniforms;
            U["uSkyOn"].f = 0; U["uSkyH"].c.setRGB(V.skyH[0], V.skyH[1], V.skyH[2]); U["uSkyZ"].c.setRGB(V.skyZ[0], V.skyZ[1], V.skyZ[2]); U["uHaze"].c.setRGB(V.haze[0], V.haze[1], V.haze[2]); U["uDeep"].c.setRGB(V.deep[0], V.deep[1], V.deep[2]); U["uShallow"].c.setRGB(V.sh[0], V.sh[1], V.sh[2]);
            U["uSun"].value = KEK.sunD; U["uSunC"].c.setRGB(V.sunC[0], V.sunC[1], V.sunC[2]); U["uLight"].f = V.light; U["uSpec"].f = V.spec;
            var fm = S.foto != null ? S.foto.Get<THREE.Object3D>("mesh") : null; if (fm != null && fm.visible) fm.visible = false; if (KEK.sky != null && !KEK.sky.visible) KEK.sky.visible = true;
        }
        public static void kekSkyReset()
        {
            var S = VRR; if (KEK.skyOn == null) return; KEK.skyOn = null; if (KEK.sky != null) KEK.sky.visible = false;
            var U = S.water != null ? S.water.userData.Get<THREE.Material>("mat").uniforms : null; var W0 = KEK.w0;
            if (U != null && W0 != null) { U["uSkyOn"].f = W0.skyOn; U["uSkyH"].c.copy(W0.skyH); U["uSkyZ"].c.copy(W0.skyZ); U["uDeep"].c.copy(W0.deep); U["uShallow"].c.copy(W0.sh); U["uHaze"].c.copy(W0.haze); U["uSun"].value = W0.sun; U["uSunC"].c.copy(W0.sunC); U["uLight"].f = W0.light; U["uSpec"].f = W0.spec; }
            var L = S.lights; var L0 = KEK.l0; if (L != null && L0 != null) { L.hemi.intensity = L0.h; L.hemi.color.copy(L0.hc); L.hemi.groundColor.copy(L0.hg); L.sun.intensity = L0.s; L.sun.color.copy(L0.sc); L.sun.position.copy(L0.sp); if (L.amb != null) L.amb.intensity = L0.a; }
            var fm = S.foto != null ? S.foto.Get<THREE.Object3D>("mesh") : null; if (fm != null) fm.visible = true; kekTint(null); kekDefLights(null);
        }
        /* a táj (alapanyagú és matcap anyagok) színe a napszakhoz – ugyanazzal az alapszínnel (_dc), amit az éjszakai színezés is használ */
        public static void kekTint(double[] k)
        {
            var S = VRR; var keep = new List<THREE.Texture> { S.ck != null ? S.ck.Get<THREE.Texture>("instT") : null, S.ck != null ? S.ck.Get<THREE.Texture>("chartT") : null, (object)S.mastT as THREE.Texture /* BR2-TODO: a mastT itt Object3D */ }.filter((x) => x != null);
            W.root.traverse((o) => {
                if (o.material == null || o.isSprite || o.userData.truthy("night") || o.userData.truthy("kekSky")) return; for (var p = o.parent; p != null; p = p.parent) if (p.userData != null && p.userData.truthy("night")) return;
                foreach (var m in new List<THREE.Material> { o.material })
                {
                    if (m == null || m.isShaderMaterial || m.isSpriteMaterial || m.blending == THREE.AdditiveBlending || m.color == null) continue; if (m.map != null && keep.indexOf(m.map) >= 0) continue;
                    if (!(m.isMeshBasicMaterial || m.isMeshMatcapMaterial || m.isPointsMaterial)) continue;
                    if (k != null) { if (m.userData["_dc"] == null) m.userData["_dc"] = m.color.clone(); var dc = m.userData.Get<THREE.Color>("_dc"); m.color.setRGB(dc.r * k[0], dc.g * k[1], dc.b * k[2]); m.userData["_kt"] = 1.0; }
                    else if (m.userData.truthy("_kt")) { m.color.copy(m.userData.Get<THREE.Color>("_dc")); m.userData["_kt"] = 0.0; }
                }
            });
        }

        /* a kapitányi tájékoztató a Kékszalaghoz (a varázsló 4. lépése és a futam közbeni „Tájékoztató”): az egész kör, a szakaszok, a szabályok */
        public static readonly Dictionary<string, string> KEK_TODN = new Dictionary<string, string> { ["day"] = "nappal", ["gold"] = "aranyló délután", ["sunset"] = "naplemente", ["dusk"] = "alkonyat", ["night"] = "éjszaka" };
        public static void drawKekBrief(Board B, Canvas2D g, double x, double y, bool fun, int cur)
        {
            wzPanel(g, x, y, 900, 590, false); kekMapDraw(g, x + 10, y + 10, 880, 350, B.t);
            g.textAlign = "left";
            for (int i = 0; i < KEK_ST.Count; i++)
            {
                var s = KEK_ST[i]; int col = i < 5 ? 0 : 1, row = i < 5 ? i : i - 5; double xx = x + 22 + col * 444, yy = y + 392 + row * 39; bool on = i == cur;
                if (on) { uiRR(g, xx - 10, yy - 26, 436, 36, 10); g.fillStyle = "rgba(255,209,102,.16)"; g.fill(); }
                g.fillStyle = on ? "#ffd166" : "#7dffb0"; g.font = $"900 19px {UIF}"; g.fillText($"{i + 1}.", xx, yy); g.fillStyle = "#fff"; g.font = $"{(on ? 800 : 700)} 18px {UIF}";
                string tx = $"{s.n}{(s.mk != null && !new RegExp("forduló").test(s.n) ? " (forduló)" : "")}{(new RegExp("éjszak|alkony|naplem").test(s.n) ? "" : " · " + KEK_TODN[s.tod])}"; uiFit(g, tx, 384, 18, on ? 800 : 700); g.fillText(tx, xx + 34, yy);
            }
            double rx = x + 920, rw = 1402 - 920; wzPanel(g, rx, y, rw, 590, true);
            var rows = new List<string[]> { new[] { "map", "Útvonal", "a Balaton körül, 9 szakasz: Füred → Tihanyi-szoros → Badacsony → Keszthely → déli part → Siófok → Kenese → Füred" },
                new[] { "wind", "Szél", "szakaszonként változik; hol az északi, hol a déli part, hol a közép a szelesebb – ott sötétebb, fodrosabb a víz" },
                new[] { "moon", "Napszak", "délutáni rajt → aranyló délután → naplemente → alkonyat → éjszakai befutó Füreden" },
                new[] { "clock", "Időkeret", "3 óra az egész körre · a hibátlan, tökéletes futam kb. 1 óra" },
                new[] { "boat", "Kapuk, fordulók", "minden szakasz végén széles KAPU – bárhol átmehetsz rajta; a keszthelyi és a kenesei fordulóbóját BAL kéz felől kerüld" },
                new[] { "people", "Mezőny", fun ? "200 hajó: rönktutajok, flamingók és nagyhajók – bármelyik hajóval indulhatsz" : "200 nagyhajó + a három ismert versenytárs; az összetett idő dönt" } };
            for (int i = 0; i < rows.Count; i++)
            {
                string ic = rows[i][0], a2 = rows[i][1], b2 = rows[i][2]; double yy = y + 44 + i * 93; uiIcon(g, ic, rx + 40, yy - 8, 30, "#ffd166"); g.fillStyle = "#ffd166"; g.font = $"800 18px {UIF}"; g.fillText(a2.toUpperCase(), rx + 74, yy - 14);
                g.fillStyle = "#fff"; g.font = $"600 16px {UIF}"; uiWrap(g, b2, rx + 74, yy + 10, rw - 96, 19.5, 3);
            }
        }
        /* a menü előnézete: a tó körvonala az útvonallal és a szakaszokkal */
        public static void kekMapDraw(Canvas2D g, double x, double y, double w, double h, double t)
        {
            var Bd = balData(); var P = Bd.P; double x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; P.forEach((p) => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); });
            uiRR(g, x, y, w, h, 18); g.fillStyle = "#0a2a40"; g.fill(); double pad = 16, k = Math.min((w - pad * 2) / (x1 - x0), (h - pad * 2) / (z1 - z0)), ox = x + (w - (x1 - x0) * k) / 2, oy = y + (h - (z1 - z0) * k) / 2;
            Func<double, double, double[]> Q = (px, pz) => new[] { ox + (px - x0) * k, oy + (pz - z0) * k };
            g.beginPath(); for (int i = 0; i < P.Count; i++) { var q = Q(P[i][0], P[i][1]); if (i != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.closePath(); g.fillStyle = "#1c6f8c"; g.fill(); g.lineWidth = 1.5; g.strokeStyle = "#9fd6ea"; g.stroke();
            var pts = new List<double[]>(); KEK_ST.forEach((s) => { pts.push(balXY(s.a[0], s.a[1])); if (s.mk != null) pts.push(balXY(s.mk[0], s.mk[1])); pts.push(balXY(s.b[0], s.b[1])); });
            g.setLineDash(8, 6); g.lineWidth = 3; g.strokeStyle = "rgba(255,209,102,.9)"; g.beginPath(); for (int i = 0; i < pts.Count; i++) { var q = Q(pts[i][0], pts[i][1]); if (i != 0) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } g.stroke(); g.setLineDash();
            for (int i = 0; i < KEK_ST.Count; i++) { var s = KEK_ST[i]; var xy = balXY(s.a[0], s.a[1]); var q = Q(xy[0], xy[1]); g.fillStyle = i == 0 ? "#3ddc84" : "#ffd166"; g.beginPath(); g.arc(q[0], q[1], 9, 0, TAU); g.fill(); g.fillStyle = "#04121f"; g.font = $"900 12px {UIF}"; g.textAlign = "center"; g.fillText(str(i + 1), q[0], q[1] + 4); g.textAlign = "left"; }
            /* a kis hajó körbejár */
            var segs = new List<(double[] a, double[] b, double l)>(); for (int i = 0; i + 1 < pts.Count; i++) segs.push((pts[i], pts[i + 1], Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])));
            double tot = segs.reduce((a, s2) => a + s2.l, 0.0); double u = ((t * .04) % 1) * tot; int si = 0; while (si < segs.Count - 1 && u > segs[si].l) { u -= segs[si].l; si++; }
            var s0 = segs[si]; double f = u / s0.l; var qq = Q(s0.a[0] + (s0.b[0] - s0.a[0]) * f, s0.a[1] + (s0.b[1] - s0.a[1]) * f); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(qq[0], qq[1], 6, 0, TAU); g.fill(); g.strokeStyle = "#c8102e"; g.lineWidth = 3; g.stroke();
        }

        // ================================================================== segédek (dinamikus elérés)
        public static KekGrad KEK_GRADC;
        public static KekC kekC(VrCourse C) { return C == null ? null : C["kek"] as KekC; }
        public static double? rkT(VrBoat r) { var v = r["kekT"]; return v == null ? (double?)null : Js.num(v); }
        public static double kgP(JsObj gt, string end, string c)
        {
            if (gt == null) return double.NaN; var v = gt[end]; if (v == null) return double.NaN;
            var f = v.GetType().GetField(c); if (f != null) return Js.num(f.GetValue(v));
            if (v is JsObj j) return j.num(c);
            if (v is double[] a) return c == "x" ? a[0] : a[1];
            if (v is IList<double> l) return c == "x" ? l[0] : l[1];
            return double.NaN;
        }
        public static double kgDir(JsObj gt, int i)
        {
            if (gt == null) return double.NaN; var v = gt["dir"];
            if (v is double[] a) return a[i]; if (v is IList<double> l) return l[i]; if (v is IList<object> lo) return Js.num(lo[i]);
            return double.NaN;
        }

        // ================================================================== a fájl saját típusai
        public sealed class KekSt { public string n; public double[] a, mk, b; public string tod, ven, d; }
        public sealed class KekP { public double x, z; }
        public sealed class KekRes { public int si; public double t; }
        public sealed class KekBoardInfo { public int si; public double tp; public bool last; }
        public sealed class KekRankRow { public bool me; public string n; public double T; }
        public sealed class KekWind { public double wf, kn; public string side; public double amp, ideal; }
        public sealed class KekGrad { public double ox, oz, cx, cz, hw, mode, amp; }
        public sealed class KekC { public int si; public KekWind w; public string tod; public double[] o; public KekGrad grad; }
        public sealed class KekSun { public double az, el, k; }
        public sealed class KekSkyV { public double[] skyH, skyZ, haze, deep, sh, sunC, sun, hemi, hemiG, tint; public double light, spec, sunI, hemiI, amb; }
        public sealed class KekW0 { public double skyOn; public THREE.Color skyH, skyZ, deep, sh, haze, sunC; public object sun; public double light, spec; }
        public sealed class KekL0 { public double h, s, a; public THREE.Color hc, hg, sc; public THREE.Vector3 sp; }
        public sealed class KekFleet
        {
            public bool fun; public int n;
            public float[] x, z, b, v, tk, lane, sk, T, st, off, lt, sc, hy, hp;
            public byte[] nx, cls;
            public List<string> nm; public THREE.Group G;
            public THREE.InstancedMesh hull, mast, main, jib, raft, rsail, flam;
            public THREE.Points lights;
            public double sepT; public double? lt0; public int hyOk;
        }
        public sealed class KekState
        {
            // --- gépi tag-egyeztetés (2026-12-11) ---
            public readonly JsObj _dyn = new JsObj();
            public double num(string key, double def = double.NaN) { var f = GetType().GetField(key); if (f != null) { var v = f.GetValue(this); return v == null ? def : Js.num(v); } return _dyn.num(key, def); }
            public bool truthy(string key) { var f = GetType().GetField(key); return Js.truthy(f != null ? f.GetValue(this) : _dyn[key]); }

            public bool on; public int lvl; public bool fun; public int si; public double T; public double seed;
            public List<KekRes> res; public object fleet; public Dictionary<int, double> riv = new Dictionary<int, double>();
            public bool done; public int over; public int stageEnd = -1; public KekBoardInfo board;
            public List<KekWind> W; public double? Wseed; public double t0; public KekFleet fl; public Board B;
            public THREE.Mesh sky; public THREE.Vector3 sunD; public KekSkyV skyV; public string skyOn; public KekW0 w0; public KekL0 l0;
        }
    }
}
