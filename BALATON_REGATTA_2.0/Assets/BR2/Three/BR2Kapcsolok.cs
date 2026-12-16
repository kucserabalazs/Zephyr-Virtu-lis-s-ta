// FILE: Assets/BR2/Three/BR2Kapcsolok.cs
// Beállító kapcsolók (2026-12-16, a szemüveges kép- és sebességhibák felderítése).
// A szemüvegen a játék saját mappájában lévő br2_kapcsolok.txt felülírhatja őket (kulcs=érték soronként) – újrafordítás nélküli méréshez.
using System;
using System.Collections.Generic;
using System.IO;
using U = UnityEngine;

namespace Zephyr.BR2.Three
{
    public static class BR2Kapcsolok
    {
        /// Menet közbeni foveáció-állítás (a játék fovAdapt-ja) – KI: jobb szemes csempehibát okozott.
        public static bool foveacio = false;
        /// Állandó foveáció (0 = ki). 2026-12-16: a Questen bármely szint jobb szemes csempehibát okozott → 0.
        public static float foveacioSzint = 0f;
        /// A szem-képek felbontásának szorzója (1 = ajánlott).
        public static float skala = 0.9f;   // 2026-12-16: mérve a Quest 2-n (72 kép/mp a kikötőben)
        /// Élsimítás (1, 2, 4).
        public static int msaa = 2;   // 2026-12-16: a 4-es élsimítás a Quest 2-n túl sok
        /// Mérési célra elrejtett shaderek (név-részlet), vesszővel.
        public static readonly List<string> rejt = new List<string>();
        /// Egyszerűbb fényszámítás (Simple Lit) a nem fémes MeshStandardMaterial-okra.
        public static bool egyszeru = true;
        /// Mérési célra: indításkor melyik rész nyíljon („race”, „harbor”, „sail”), és éjszaka legyen-e.
        public static string indit = ""; public static bool ejszaka = false;
        /// Mérési célra: szimulált jobb kéz (célzás + csippentés) – a kezelés gépi próbája a szemüvegen, viselés nélkül.
        public static bool szimkez = false;
        public static string forras = "alap";

        public static void Betolt()
        {
            try
            {
                string f = Path.Combine(U.Application.persistentDataPath, "br2_kapcsolok.txt");
                if (!File.Exists(f)) return;
                forras = "fájl";
                foreach (var raw in File.ReadAllLines(f))
                {
                    var l = raw.Trim(); if (l.Length == 0 || l.StartsWith("#")) continue;
                    int i = l.IndexOf('='); if (i < 0) continue;
                    string k = l.Substring(0, i).Trim(), v = l.Substring(i + 1).Trim();
                    var ci = System.Globalization.CultureInfo.InvariantCulture;
                    if (k == "skala") skala = float.Parse(v, ci);
                    else if (k == "msaa") msaa = int.Parse(v);
                    else if (k == "fov") foveacioSzint = float.Parse(v, ci);
                    else if (k == "egyszeru") egyszeru = v == "1";
                    else if (k == "indit") indit = v;
                    else if (k == "ejszaka") ejszaka = v == "1";
                    else if (k == "szimkez") szimkez = v == "1";
                    else if (k == "rejt") foreach (var x in v.Split(',')) if (x.Trim().Length > 0) rejt.Add(x.Trim());
                }
            }
            catch (Exception e) { U.Debug.Log("BR2KAPCS hiba: " + e.Message); }
        }

        public static void Alkalmaz()
        {
            try { U.XR.XRSettings.eyeTextureResolutionScale = skala; } catch (Exception) { }
            try
            {
                var a = U.Rendering.GraphicsSettings.currentRenderPipeline as U.Rendering.Universal.UniversalRenderPipelineAsset;
                if (a != null) { a.msaaSampleCount = msaa; a.renderScale = skala; }
            }
            catch (Exception) { }
            U.Debug.Log("BR2KAPCS forrás=" + forras + " skala=" + skala + " msaa=" + msaa + " fov=" + foveacioSzint + " egyszeru=" + egyszeru + " rejt=" + string.Join(",", rejt));
        }

        static readonly Dictionary<U.Shader, bool> _rejtC = new Dictionary<U.Shader, bool>();
        public static bool Rejtett(U.Material m)
        {
            if (rejt.Count == 0 || m == null || m.shader == null) return false;
            if (_rejtC.TryGetValue(m.shader, out var r)) return r;
            r = false; foreach (var x in rejt) if (m.shader.name.Contains(x)) { r = true; break; }
            _rejtC[m.shader] = r; return r;
        }
    }
}
// f1
