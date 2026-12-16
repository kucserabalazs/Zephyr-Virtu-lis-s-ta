// FILE: Assets/BR2/Three/Tour.Main.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: belépési pont (BR2Main).
// A jelenet egyetlen MonoBehaviour-ja: XR Origin, kamera, hang, ütemező; képkockánként a játék, a séta-motor és a SceneSync.
using System;
using System.Reflection;
using U = UnityEngine;

namespace Zephyr.BR2.Three
{
    /// A jelenet egyetlen MonoBehaviour-ja: XR Origin, kamera, hang, ütemező; képkockánként a játék, a séta-motor és a SceneSync.
    public sealed class BR2Main : U.MonoBehaviour
    {
        /// Az XR Origin „játéktér” Transformja (a rig).
        public U.Transform xrOrigin;
        /// A fej-kamera.
        public U.Camera headCamera;
        /// A WebAudioOutput-ot hordozó AudioSource.
        public U.AudioSource audioSource;
        /// Betűk (StreamingAssets/BR2/fonts) regisztrálása induláskor.
        /// Bejegyzés: "Család|fájl|súly|stílus" (pl. "Arial|Inter-Black.ttf|900|normal") vagy csak "fájl" (a család a fájlnév).
        public string[] fontFiles;
        /// A játék indítója (a Game szerelvény állítja be, pl. G.Boot – a Load_… metódusokat sorban hívja).
        public static Action onBoot;
        /// Képkockánkénti játékhívás (a JS requestAnimationFrame/tick megfelelője), paraméter: dt másodpercben.
        public static Action<double> onTick;

        internal static BR2Main instance;
        /// document.hidden / visibilitychange forrása (Dom.cs).
        internal static bool appPaused;
        internal static event Action<bool> pauseChanged;
        /// pagehide / beforeunload forrása (Dom.cs).
        internal static event Action quitting;
        internal WebAudioOutput audioOut;

        /// A játékfájlok sorrendje (a böngészős betöltés sorrendje) – a Load_<kód>() hívásokhoz, ha nincs onBoot / G.Boot.
        static readonly string[] LOAD_ORDER =
        {
            "01", "02", "03", "04", "05", "05b", "05bz", "05c", "05d", "05e", "05f", "05g", "05h", "05i", "05j", "05k", "05l",
            "05m", "05n", "05na", "05o", "05p", "05q", "05qa", "05qb", "05r", "05s", "05t", "05u", "05v", "05w", "05x", "05y",
            "05z", "05za", "05zb", "05zc", "05zd", "07"
        };

        void Awake()
        {
            instance = this;
            if (headCamera == null) headCamera = U.Camera.main;
            if (xrOrigin == null && headCamera != null)
            {
                var t = headCamera.transform;
                while (t.parent != null) t = t.parent;
                xrOrigin = t != headCamera.transform ? t : null;
            }
            registerFonts();
            var root = new U.GameObject("BR2_World");
            root.transform.SetPositionAndRotation(U.Vector3.zero, U.Quaternion.identity);
            SceneSync.worldRoot = root.transform;
            setupAudio();
            XrBackend.Refresh();
            var T = new Tour();
            Tour.T = T;
            T.init(this);
        }

        void Start()
        {
            XrBackend.RequestFloor();
            boot();
        }

        /// Sorrend: időzítők → xrTick → onTick → xrRaf.
        float _dbgNext;
        void Update()
        {
            XrBackend.Refresh();
            var T = Tour.T;
            if (T == null) return;
            bool vr = T.inVR;
            BR2Scheduler.Step(Js.performance.now(), !vr);
            if (U.Time.unscaledTime > _dbgNext)
            {
                _dbgNext = U.Time.unscaledTime + 3f;
                try
                {
                    var ses = T.xr.session; var sb = new System.Text.StringBuilder("BR2KEZ vr=").Append(vr).Append(" hands=").Append(XrBackend.hands != null)
                        .Append(" session=").Append(ses != null).Append(" src=").Append(ses != null ? ses.inputSources.Count : -1)
                        .Append(" fired=").Append(Tour.dbgFired).Append(" fired-session-nélkül=").Append(Tour.dbgFiredNoSession).Append(" utolsó=").Append(Tour.dbgLast);
                    if (ses != null) foreach (var src in ses.inputSources) sb.Append(" [").Append(src.handedness).Append(src.hand != null ? " kéz" : " kontroller").Append("]");
                    foreach (var kv in T.xr.pinch) sb.Append(" pinch-").Append(kv.Key).Append('=').Append(kv.Value);
                    try { sb.Append(" világ=").Append(Zephyr.BR2.Game.G.W.kind); } catch (Exception) { }
                    try { sb.Append(" busy=").Append(T.busy).Append(" célok=").Append(T.xr.extra.Count); } catch (Exception) { }
                    foreach (var kv in T.xr.hov) { var h = kv.Value; sb.Append(" hov-").Append(kv.Key).Append('=').Append(h == null ? "-" : h.kind + ":" + (h.o != null ? h.o.name + (h.o.userData != null && h.o.userData.truthy("tp") ? "(tp)" : "") : "?")); }
                    foreach (var kv in T.xr.src) { var s0 = kv.Value; if (s0 == null) continue; sb.Append(" src-").Append(kv.Key).Append(" o=").Append(s0.o != null ? s0.o.x.ToString("0.00") + "," + s0.o.y.ToString("0.00") + "," + s0.o.z.ToString("0.00") : "-").Append(" d=").Append(s0.d != null ? s0.d.x.ToString("0.00") + "," + s0.d.y.ToString("0.00") + "," + s0.d.z.ToString("0.00") : "-").Append(s0.palmUp ? " tenyér-fel" : "").Append(s0.fist ? " ököl" : ""); }
                    sb.Append(" példány-rajz=").Append(SceneSync.dbgInstDraws);
                    U.Debug.Log(sb.ToString());
                }
                catch (Exception e) { U.Debug.Log("BR2KEZ hiba: " + e.Message); }
            }
            try { T.headTick(headCamera); } catch (Exception e) { U.Debug.LogException(e); }
            try { T.xrTick(); } catch (Exception e) { U.Debug.LogException(e); }
            try { if (onTick != null) onTick(U.Time.unscaledDeltaTime); } catch (Exception e) { U.Debug.LogException(e); }
            if (T.inVR && T.xrRaf.Count > 0)
            {
                var now = Js.performance.now();
                foreach (var f in T.xrRaf.ToArray())
                {
                    if (f == null) continue;
                    try { f(now); } catch (Exception e) { U.Debug.LogException(e); }
                }
            }
        }

        /// SceneSync.Sync(T.sceneEl.scene).
        void LateUpdate()
        {
            var T = Tour.T;
            if (T == null) return;
            try { T.placeRig(this); } catch (Exception e) { U.Debug.LogException(e); }
            try { SceneSync.Sync(T.sceneEl.scene); } catch (Exception e) { U.Debug.LogException(e); }
        }

        void OnApplicationPause(bool paused)
        {
            appPaused = paused;
            try { pauseChanged?.Invoke(paused); } catch (Exception e) { U.Debug.LogException(e); }
        }

        void OnDestroy()
        {
            try { quitting?.Invoke(); } catch (Exception e) { U.Debug.LogException(e); }
            try { if (Tour.T != null) Tour.T.xrStop(); } catch (Exception e) { U.Debug.LogException(e); }
            if (instance == this) instance = null;
        }

        // ------------------------------------------------------------------ belső segédek
        void registerFonts()
        {
            if (fontFiles == null) return;
            foreach (var f in fontFiles)
            {
                if (string.IsNullOrEmpty(f)) continue;
                try
                {
                    var parts = f.Split('|');
                    string fam, file;
                    int w = 400;
                    string st = "normal";
                    if (parts.Length >= 2)
                    {
                        fam = parts[0].Trim();
                        file = parts[1].Trim();
                        if (parts.Length >= 3 && !int.TryParse(parts[2].Trim(), out w)) w = 400;
                        if (parts.Length >= 4) st = parts[3].Trim();
                    }
                    else
                    {
                        file = f.Trim();
                        fam = System.IO.Path.GetFileNameWithoutExtension(file);
                    }
                    Css.RegisterFont(fam, file, w, st);
                }
                catch (Exception e) { U.Debug.LogWarning("BR2: a betű nem regisztrálható: " + f + " – " + e.Message); }
            }
        }

        void setupAudio()
        {
            if (audioSource == null)
            {
                audioSource = gameObject.GetComponent<U.AudioSource>();
                if (audioSource == null) audioSource = gameObject.AddComponent<U.AudioSource>();
            }
            audioOut = audioSource.GetComponent<WebAudioOutput>();
            if (audioOut == null) audioOut = audioSource.gameObject.AddComponent<WebAudioOutput>();
            // Néma, ismétlődő klip: így az AudioSource folyamatosan szól, és az OnAudioFilterRead mindig fut.
            int sr = U.AudioSettings.outputSampleRate > 0 ? U.AudioSettings.outputSampleRate : 48000;
            var clip = U.AudioClip.Create("BR2_csend", sr, 1, sr, false);
            clip.SetData(new float[sr], 0);
            audioSource.clip = clip;
            audioSource.loop = true;
            audioSource.playOnAwake = false;
            audioSource.spatialBlend = 0;
            audioSource.volume = 1;
            audioSource.Play();
        }

        void boot()
        {
            try
            {
                if (onBoot != null) onBoot();
                else bootByReflection();
            }
            catch (Exception e) { U.Debug.LogException(unwrap(e)); }
            // ZephyrWorld.open
            try
            {
                var zw = Dom.window.ZephyrWorld;
                if (zw != null)
                {
                    var open = zw.extra["open"];
                    if (open is Action a) a();
                    else if (open is Action<JsObj> b) b(null);
                }
            }
            catch (Exception e) { U.Debug.LogException(unwrap(e)); }
        }

        static Exception unwrap(Exception e)
        {
            while (e is TargetInvocationException && e.InnerException != null) e = e.InnerException;
            return e;
        }

        /// A játék indítása reflexióval: G.Boot(), különben G.Load_<kód>() a fájlsorrendben (hiba esetén megáll, mint a közös IIFE).
        static void bootByReflection()
        {
            Type g = null;
            foreach (var asm in AppDomain.CurrentDomain.GetAssemblies())
            {
                try { g = asm.GetType("Zephyr.BR2.Game.G", false); } catch (Exception) { g = null; }
                if (g != null) break;
            }
            if (g == null)
            {
                U.Debug.LogWarning("BR2: a játékkód (Zephyr.BR2.Game.G) nem található.");
                return;
            }
            const BindingFlags BF = BindingFlags.Static | BindingFlags.Public | BindingFlags.NonPublic;
            var bootM = g.GetMethod("Boot", BF, null, Type.EmptyTypes, null);
            if (bootM != null)
            {
                bootM.Invoke(null, null);
                return;
            }
            foreach (var code in LOAD_ORDER)
            {
                var m = g.GetMethod("Load_" + code, BF, null, Type.EmptyTypes, null);
                if (m != null) m.Invoke(null, null);
            }
        }
    }
}
