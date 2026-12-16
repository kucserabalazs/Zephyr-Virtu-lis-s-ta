// FILE: Assets/BR2/Game/G_Boot.cs
// A játék indítása (a böngészőben: a vilag-fájlok betöltése sorban, majd a VR Zephyr Games oldal openWorld("race") hívása).
using System;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        public static void Boot()
        {
            Action[] sor = { Load_01, Load_02, Load_03, Load_04, Load_05, Load_05b, Load_05bz, Load_05c, Load_05d, Load_05e, Load_05f, Load_05g, Load_05h, Load_05i,
                             Load_05j, Load_05k, Load_05l, Load_05m, Load_05n, Load_05na, Load_05o, Load_05p, Load_05q, Load_05qa, Load_05qb, Load_05r, Load_05s,
                             Load_05t, Load_05u, Load_05v, Load_05w, Load_05x, Load_05y, Load_05z, Load_05za, Load_05zb, Load_05zc, Load_05zd, Load_07 };
            try { HvShoreBetolt(); } catch (Exception e) { UnityEngine.Debug.LogError("BR2: HV_SHORE hiba: " + e); }
            foreach (var f in sor)
            {
                try { f(); }
                catch (Exception e) { UnityEngine.Debug.LogError("BR2 betöltés hiba (" + f.Method.Name + "): " + e); }
            }
            // A világ órája: a böngészőben a túra-motor minden képkockán hívta a W.tick(dt)-t (hullám, szél, hajók, séta, táblák).
            // 2026-12-16: ez a bekötés hiányzott – nélküle minden állt („élettelen, fotószerű”, „nem tudok semerre menni”).
            Zephyr.BR2.Three.BR2Main.onTick = (dt) => { try { if (W != null && W.tick != null) W.tick(System.Math.Min(dt, .1)); } catch (Exception e) { UnityEngine.Debug.LogException(e); } };
            if (!string.IsNullOrEmpty(Zephyr.BR2.Three.BR2Kapcsolok.indit))
            {
                try { if (VRR != null) VRR.nightForce = Zephyr.BR2.Three.BR2Kapcsolok.ejszaka; W._raceGo = Zephyr.BR2.Three.BR2Kapcsolok.indit == "race"; W.open(Zephyr.BR2.Three.BR2Kapcsolok.indit); return; }
                catch (Exception e) { UnityEngine.Debug.LogError("BR2: mérési indítás hiba: " + e); }
            }
            try { if (W != null && W.open != null) W.open("race"); else UnityEngine.Debug.LogWarning("BR2: W.open nincs beállítva"); }
            catch (Exception e) { UnityEngine.Debug.LogError("BR2: W.open(\"race\") hiba: " + e); }
        }
    }
}
