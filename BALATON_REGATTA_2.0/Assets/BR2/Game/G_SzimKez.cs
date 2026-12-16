// FILE: Assets/BR2/Game/G_SzimKez.cs
// Gépi kezelés-próba (2026-12-16): a szemüvegen, viselés nélkül egy szimulált jobb kéz végigmegy a kikötő alap-kezelésén:
// 1) a nyitótábla „Séta a kikötőben” gombjára céloz és csippent, 2) a talajra céloz és csippent (ugrás), 3) csippentés +
// oldalra rántás (fordulás). Minden lépés eredménye BR2SZIM naplósorba kerül. Csak a br2_kapcsolok.txt „szimkez=1” sora indítja.
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        static double _szT0 = -1, _szStepT = 0; static int _szStep = 0; static bool _szKesz = false;
        static double _szYaw0; static int _szMenuN, _szVar; static string _szKind; static double _szPx, _szPz; static int _szBtn = -1;

        static void szLog(string s) { UnityEngine.Debug.Log("BR2SZIM " + s); }

        static string szHov()
        {
            try
            {
                var h = T.xr.hov.get("right"); if (h == null) return "-";
                return h.kind + ":" + (h.o != null ? h.o.name + (h.o.userData != null && h.o.userData.truthy("tp") ? "(tp)" : "") : "?");
            }
            catch (Exception e) { return "hiba:" + e.Message; }
        }

        /* a tábla adott gombjának világpontja */
        static THREE.Vector3 szGombPont(Board B, int i)
        {
            var q = B.btns[i]; double mw = B.o.mw > 0 ? B.o.mw : 1.2, mh = mw * B.o.h / B.o.w;
            double cx = q.x + q.w * .5, cy = q.y + q.h * .5;
            var p = new THREE.Vector3((cx / B.o.w - .5) * mw, (.5 - cy / B.o.h) * mh, 0);
            B.m.updateMatrixWorld(true);
            return B.m.localToWorld(p);
        }

        static void szCeloz(THREE.Vector3 pont)
        {
            var h = T.headPos(); Tour.simO.set(h.x + .15, h.y - .25, h.z);
            Tour.simD.copy(pont).sub(Tour.simO).normalize();
        }

        static void szLefele(double fok)
        {
            var h = T.headPos(); double yaw = T.camYaw(), a = fok * Math.PI / 180;
            Tour.simO.set(h.x, h.y - .25, h.z);
            Tour.simD.set(-Math.Sin(yaw) * Math.Cos(a), -Math.Sin(a), -Math.Cos(yaw) * Math.Cos(a)).normalize();
        }

        public static void szimKezTick()
        {
            if (!BR2Kapcsolok.szimkez || _szKesz || !T.inVR) return;
            double now = performance.now();
            string kind = null; try { kind = W.kind; } catch (Exception) { }
            if (kind != _szKind) { _szKind = kind; if (kind == "race") _szT0 = -1; }
            if (kind == "race") { szVersenyTick(now); return; }
            if (_szT0 < 0)
            {
                if (kind != "harbor") return;
                _szT0 = now; _szStepT = now + 6000; _szStep = 0; szLog("indul: világ=" + kind + " tábla=" + (HB.B != null && HB.B.open) + " séta=" + HB.walk);
                return;
            }
            if (now < _szStepT) return;
            try
            {
                switch (_szStep)
                {
                    case 0: /* gombkeresés és célzás */
                        {
                            if (HB.B == null || !HB.B.open) { szLog("1. lépés: nincs nyitott tábla (séta=" + HB.walk + ") – a sétával folytatom"); if (!HB.walk) hbWalk(true); Tour.simOn = true; szLefele(38); _szStep = 4; _szStepT = now + 1000; return; }
                            _szBtn = -1;
                            for (int i = 0; i < HB.B.btns.Count; i++) if ((HB.B.btns[i].label ?? "").Contains("Séta a kikötőben")) { _szBtn = i; break; }
                            var lab = new List<string>(); foreach (var q in HB.B.btns) lab.Add(q.label);
                            szLog("1. lépés – tábla gombjai (" + HB.B.btns.Count + "): " + string.Join(" | ", lab));
                            if (_szBtn < 0) { szLog("1. lépés HIBA: nincs „Séta a kikötőben” gomb"); _szKesz = true; Tour.simOn = false; return; }
                            szCeloz(szGombPont(HB.B, _szBtn)); Tour.simOn = true; Tour.simPinch = false;
                            _szStep = 1; _szStepT = now + 1000; return;
                        }
                    case 1:
                        szLog("1. lépés – célzás a gombra: hov=" + szHov() + " tábla-kijelölt=" + (HB.B.hov?.ToString() ?? "-") + " (várt " + _szBtn + ")");
                        Tour.simPinch = true; _szStep = 2; _szStepT = now + 250; return;
                    case 2:
                        Tour.simPinch = false; _szStep = 3; _szStepT = now + 1500; return;
                    case 3:
                        szLog("1. lépés EREDMÉNY: séta=" + HB.walk + " tábla nyitva=" + HB.B.open + (HB.walk ? " → JÓ" : " → HIBA"));
                        szLefele(38); _szStep = 4; _szStepT = now + 1000; return;
                    case 4:
                        {
                            var p = HB.pos; _szPx = p != null ? p.x : double.NaN; _szPz = p != null ? p.z : double.NaN;
                            szLog("2. lépés – célzás a talajra: hov=" + szHov() + " helyzet=" + _szPx.ToString("0.00") + "," + _szPz.ToString("0.00"));
                            Tour.simPinch = true; _szStep = 5; _szStepT = now + 250; return;
                        }
                    case 5:
                        Tour.simPinch = false; _szStep = 6; _szStepT = now + 1500; return;
                    case 6:
                        {
                            var p = HB.pos; double d = p != null ? Math.Sqrt((p.x - _szPx) * (p.x - _szPx) + (p.z - _szPz) * (p.z - _szPz)) : double.NaN;
                            szLog("2. lépés EREDMÉNY: új helyzet=" + (p != null ? p.x.ToString("0.00") + "," + p.z.ToString("0.00") : "-") + " elmozdulás=" + d.ToString("0.00") + " m" + (d > .5 ? " → JÓ" : " → HIBA"));
                            /* 3. lépés: égre célzás (nincs cél), csippentés + oldalra rántás */
                            var h = T.headPos(); double yaw = T.camYaw();
                            Tour.simO.set(h.x, h.y - .25, h.z); Tour.simD.set(-Math.Sin(yaw) * .3, .95, -Math.Cos(yaw) * .3).normalize();
                            _szYaw0 = yaw; _szStep = 7; _szStepT = now + 800; return;
                        }
                    case 7:
                        szLog("3. lépés – fordulás: hov=" + szHov() + " szög előtte=" + (_szYaw0 * 180 / Math.PI).ToString("0.0") + "°");
                        Tour.simPinch = true; _szStep = 8; _szStepT = now + 120; return;
                    case 8:
                    case 9:
                    case 10:
                    case 11:
                        {   /* 4 lépésben 16 cm jobbra, 240 ms alatt */
                            double yaw = _szYaw0; Tour.simO.x += Math.Cos(yaw) * .04; Tour.simO.z += -Math.Sin(yaw) * .04;
                            _szStep++; _szStepT = now + 60; return;
                        }
                    case 12:
                        Tour.simPinch = false; _szStep = 13; _szStepT = now + 1000; return;
                    case 13:
                        {
                            double y1 = T.camYaw(); double dd = (y1 - _szYaw0) * 180 / Math.PI; while (dd > 180) dd -= 360; while (dd < -180) dd += 360;
                            szLog("3. lépés EREDMÉNY: szög utána=" + (y1 * 180 / Math.PI).ToString("0.0") + "° változás=" + dd.ToString("0.0") + "°" + (Math.Abs(dd) > 10 ? " → JÓ" : " → HIBA"));
                            _szStep = 20; _szStepT = now + 500; return;
                        }
                    case 20: /* 5. lépés: a móló végi versenyiroda (rajt) */
                        {
                            if (STN.hit == null) { szLog("5. lépés HIBA: nincs versenyiroda-cél"); Tour.simOn = false; _szKesz = true; return; }
                            STN.hit.updateMatrixWorld(true); var bb = new THREE.Box3().setFromObject(STN.hit); var c = bb.getCenter(new THREE.Vector3());
                            szCeloz(c); szLog("5. lépés – célzás a versenyirodára (" + c.distanceTo(T.headPos()).ToString("0.0") + " m): hov=" + szHov());
                            _szStep = 21; _szStepT = now + 900; return;
                        }
                    case 21: szLog("5. lépés – hov=" + szHov()); Tour.simPinch = true; _szStep = 22; _szStepT = now + 250; return;
                    case 22: Tour.simPinch = false; _szStep = 23; _szStepT = now + 1800; _szMenuN = 0; return;
                    case 23: /* menü: TOVÁBB … START */
                        {
                            bool nyitva = HB.B != null && HB.B.open; string vk = null; try { vk = W.kind; } catch (Exception) { }
                            if (vk == "race") { szLog("6. lépés EREDMÉNY: a futam elindult → JÓ"); _szT0 = -1; return; }
                            if (!nyitva && _szMenuN > 0) { _szStep = 30; _szVar = 0; _szStepT = now + 1000; return; }
                            if (!nyitva) { szLog((_szMenuN == 0 ? "5" : "6") + ". lépés HIBA: nincs nyitott tábla (világ=" + vk + ")"); Tour.simOn = false; _szKesz = true; szLog("VÉGE"); return; }
                            var lab = new List<string>(); int gi = -1;
                            for (int i = 0; i < HB.B.btns.Count; i++) { var l = HB.B.btns[i].label ?? ""; lab.Add(l); if (gi < 0 && HB.B.btns[i].fn != null && (l.Contains("TOVÁBB") || l.Contains("START"))) gi = i; }
                            szLog((_szMenuN == 0 ? "5. lépés EREDMÉNY: tábla nyitva → JÓ; " : "") + "6. lépés – tábla gombjai: " + string.Join(" | ", lab));
                            if (gi < 0 || _szMenuN > 6) { szLog("6. lépés: nincs több TOVÁBB/START gomb"); Tour.simOn = false; _szKesz = true; szLog("VÉGE"); return; }
                            _szBtn = gi; szCeloz(szGombPont(HB.B, gi)); _szStep = 24; _szStepT = now + 900; return;
                        }
                    case 30:
                        {
                            string vk = null; try { vk = W.kind; } catch (Exception) { }
                            _szVar++; szLog("6. lépés – START után " + _szVar + " mp: világ=" + vk + " tábla=" + (HB.B != null && HB.B.open));
                            if (vk == "race") { szLog("6. lépés EREDMÉNY: a futam elindult → JÓ"); _szT0 = -1; return; }
                            if (_szVar >= 30) { szLog("6. lépés HIBA: 30 mp alatt sem indult a futam"); Tour.simOn = false; _szKesz = true; szLog("VÉGE"); return; }
                            _szStepT = now + 1000; return;
                        }
                    case 24: szLog("6. lépés – „" + HB.B.btns[_szBtn].label + "” célozva: hov=" + szHov() + " kijelölt=" + (HB.B.hov?.ToString() ?? "-") + " (várt " + _szBtn + ")"); Tour.simPinch = true; _szStep = 25; _szStepT = now + 250; return;
                    case 25: Tour.simPinch = false; _szMenuN++; _szStep = 23; _szStepT = now + 2500; return;
                }
            }
            catch (Exception e) { szLog("HIBA a " + _szStep + ". lépésben: " + e); Tour.simOn = false; Tour.simPinch = false; _szKesz = true; }
        }

        /* futam: csippentés az égre célozva (nem menüre) = a kormány a kézben; a kéz 10 cm-t jobbra visz → a kormány kitér; elengedve ott marad */
        static double _szWa0, _szWa1, _szLastA;
        static void szVersenyTick(double now)
        {
            if (_szT0 < 0) { _szT0 = now; _szStepT = now + 10000; _szStep = 100; szLog("indul: világ=race"); }
            if (now - _szLastA > 1000) { _szLastA = now; try { szLog("futam: st=" + VRR.st + " lvl=" + VRR.lvl + " t=" + VRR.t.ToString("0.0") + " eredmény=" + VRR.res.Count + "/" + (VRR.riv.Count + 1) + " dnf=" + VRR.dnf + " msg=" + VRR.msg); } catch (Exception e) { szLog("futam-napló hiba " + e.Message); } }
            if (now < _szStepT) return;
            try
            {
                double yaw = T.camYaw();
                switch (_szStep)
                {
                    case 100:
                        {
                            var h = T.headPos(); _szYaw0 = yaw;
                            Tour.simO.set(h.x - Math.Sin(yaw) * .35 + Math.Cos(yaw) * .1, h.y - .4, h.z - Math.Cos(yaw) * .35 - Math.Sin(yaw) * .1);
                            Tour.simD.set(-Math.Sin(yaw) * .3, .95, -Math.Cos(yaw) * .3).normalize();
                            Tour.simPalm = true; Tour.simOn = true; Tour.simPinch = false; _szWa0 = VRR.wa;
                            szLog("4. lépés – kormány: állás előtte=" + _szWa0.ToString("0.000") + " futam-állapot=" + VRR.st);
                            _szStep = 101; _szStepT = now + 800; return;
                        }
                    case 101: szLog("4. lépés – hov=" + szHov()); Tour.simPinch = true; _szStep = 102; _szStepT = now + 700; return;
                    default:
                        if (_szStep >= 102 && _szStep < 112) { Tour.simO.x += Math.Cos(_szYaw0) * .01; Tour.simO.z += -Math.Sin(_szYaw0) * .01; _szStep++; _szStepT = now + 50; return; }
                        if (_szStep == 112) { _szStep = 113; _szStepT = now + 600; return; }
                        if (_szStep == 113) { _szWa1 = VRR.wa; szLog("4. lépés – 10 cm jobbra után: állás=" + _szWa1.ToString("0.000") + " változás=" + (_szWa1 - _szWa0).ToString("0.000") + (Math.Abs(_szWa1 - _szWa0) > .05 ? " → JÓ" : " → HIBA")); Tour.simPinch = false; Tour.simPalm = false; _szStep = 114; _szStepT = now + 1500; return; }
                        if (_szStep == 114) { szLog("4. lépés – elengedés után 1,5 mp: állás=" + VRR.wa.ToString("0.000") + (Math.Abs(VRR.wa - _szWa1) < .05 ? " (ott maradt) → JÓ" : " → HIBA (elmozdult)")); Tour.simOn = false; _szKesz = true; szLog("VÉGE"); return; }
                        return;
                }
            }
            catch (Exception e) { szLog("HIBA a " + _szStep + ". lépésben: " + e); Tour.simOn = false; Tour.simPinch = false; Tour.simPalm = false; _szKesz = true; }
        }
    }
}
