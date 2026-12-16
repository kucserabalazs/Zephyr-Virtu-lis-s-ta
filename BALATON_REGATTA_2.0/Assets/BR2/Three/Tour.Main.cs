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
            BR2Kapcsolok.Betolt(); BR2Kapcsolok.Alkalmaz();
            XrBackend.RequestFloor();
            boot();
        }

        /// Sorrend: időzítők → xrTick → onTick → xrRaf.
        float _dbgNext;
        readonly System.Diagnostics.Stopwatch _sw = new System.Diagnostics.Stopwatch();
        static long BR2Mem() { return GC.GetTotalMemory(false); }
        static readonly U.FrameTiming[] _ft = new U.FrameTiming[1]; static double fMain, fRender, fGpu; static int fN;
        static double tJatekMax; static int nJatekNagy;
        static int _gc0; public static int nGC; public static long aJatek, aSync, aOssz, aOssz0; public static double tFej, tIdozito, tXr, tJatek, tSync; public static int nKepkocka;
        void Update()
        {
            XrBackend.Refresh();
            var T = Tour.T;
            if (T == null) return;
            bool vr = T.inVR;
            _sw.Restart();
            BR2Scheduler.Step(Js.performance.now(), !vr);
            // 2026-12-16: a játék setTimeout / requestAnimationFrame / Promise-folytatásai ide futnak be – ez a léptetés eddig hiányzott (pl. a menü START gombja nem indította a futamot).
            try { JsScheduler.Tick(); } catch (Exception e) { U.Debug.LogException(e); }
            tIdozito += _sw.Elapsed.TotalMilliseconds;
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
                    int nk = Math.Max(1, nKepkocka);
                    sb.Append(" | IDŐ/képkocka ms: időzítők=").Append((tIdozito / nk).ToString("0.0")).Append(" fej=").Append((tFej / nk).ToString("0.0")).Append(" xr(fejjel)=").Append((tXr / nk).ToString("0.0"))
                      .Append(" játék=").Append((tJatek / nk).ToString("0.0")).Append(" szinkron=").Append((tSync / nk).ToString("0.0")).Append(" UNITY[fő=").Append((fMain / Math.Max(1, fN)).ToString("0.0")).Append(" rajzoló=").Append((fRender / Math.Max(1, fN)).ToString("0.0")).Append(" gpu=").Append((fGpu / Math.Max(1, fN)).ToString("0.0")).Append("]").Append(" FORMA/kk: teljes=").Append(SceneSync.dbgFullN / (double)nk).Append(" (").Append(SceneSync.dbgFullV / nk).Append(" pont) dinamikus=").Append(SceneSync.dbgDynN / (double)nk).Append(" (").Append(SceneSync.dbgDynV / nk).Append(" pont) [").Append(string.Join(",", SceneSync.dbgNevek)).Append("]").Append(" játék-max=").Append(tJatekMax.ToString("0.0")).Append(" játék>8ms=").Append(nJatekNagy).Append(" FELTÖLTÉS: db=").Append(THREE.Texture.dbgUpN).Append(" össz=").Append(THREE.Texture.dbgUpT.ToString("0")).Append("ms max=").Append(THREE.Texture.dbgUpMax.ToString("0.0")).Append(" GC=").Append(nGC).Append(" foglalás KB/képkocka: játék=").Append(aJatek / 1024 / nk).Append(" szinkron=").Append(aSync / 1024 / nk).Append("(mátrix ").Append(SceneSync.aMatrix / 1024 / nk).Append(" geo ").Append(SceneSync.aGeo / 1024 / nk).Append(" anyag ").Append(SceneSync.aMat / 1024 / nk).Append(")").Append(" mem=").Append((GC.GetTotalMemory(false) / 1048576).ToString()).Append("MB").Append(" képkocka=").Append(nk)
                      .Append(" [mátrix=").Append((SceneSync.tMatrix / nk).ToString("0.0")).Append(" bejárás=").Append((SceneSync.tVisit / nk).ToString("0.0")).Append(" geo=").Append((SceneSync.tGeo / nk).ToString("0.0")).Append(" anyag=").Append((SceneSync.tMat / nk).ToString("0.0")).Append(" példány=").Append((SceneSync.tInst / nk).ToString("0.0")).Append("]")
                      .Append(" renderelők=").Append(SceneSync.dbgRec).Append(" láthatóból=").Append(SceneSync.dbgVis).Append(" rajzolt=").Append(SceneSync.dbgRajz);
                    try { var ms = Zephyr.BR2.Game.G.MS; sb.Append(" kisütés: csoport=").Append(ms.list.Count).Append(" stat=").Append(Js.JSON.stringify(ms.stat)); } catch (Exception e2) { sb.Append(" kisütés-hiba=").Append(e2.Message); }
                    try { sb.Append(Zephyr.BR2.Game.G.PMki(nk)); } catch (Exception) { }
                    tFej = tIdozito = tXr = tJatek = tSync = 0; nGC = 0; THREE.Texture.dbgUpN = 0; THREE.Texture.dbgUpT = THREE.Texture.dbgUpMax = 0; tJatekMax = 0; nJatekNagy = 0; SceneSync.dbgFullN = SceneSync.dbgFullV = SceneSync.dbgDynN = SceneSync.dbgDynV = 0; SceneSync.dbgNevek.Clear(); fMain = fRender = fGpu = 0; fN = 0; aJatek = aSync = 0; SceneSync.aMatrix = SceneSync.aGeo = SceneSync.aMat = 0; aOssz0 = aOssz; SceneSync.tMatrix = SceneSync.tVisit = SceneSync.tGeo = SceneSync.tMat = SceneSync.tInst = 0; nKepkocka = 0;
                    U.Debug.Log(sb.ToString());
                }
                catch (Exception e) { U.Debug.Log("BR2KEZ hiba: " + e.Message); }
            }
            _sw.Restart();
            try { T.headTick(headCamera); } catch (Exception e) { U.Debug.LogException(e); }
            tFej += _sw.Elapsed.TotalMilliseconds;
            try { T.xrTick(); } catch (Exception e) { U.Debug.LogException(e); }
            tXr += _sw.Elapsed.TotalMilliseconds; _sw.Restart();
            long a0 = BR2Mem();
            try { if (onTick != null) onTick(U.Time.unscaledDeltaTime); } catch (Exception e) { U.Debug.LogException(e); }
            { double jt = _sw.Elapsed.TotalMilliseconds; tJatek += jt; if (jt > tJatekMax) tJatekMax = jt; if (jt > 8) nJatekNagy++; } _sw.Restart();
            { long d = BR2Mem() - a0; if (d > 0) aJatek += d; }
            try { U.FrameTimingManager.CaptureFrameTimings(); if (U.FrameTimingManager.GetLatestTimings(1, _ft) > 0) { fMain += _ft[0].cpuMainThreadFrameTime; fRender += _ft[0].cpuRenderThreadFrameTime; fGpu += _ft[0].gpuFrameTime; fN++; } } catch (Exception) { }
            int gcNow = GC.CollectionCount(0); if (gcNow != _gc0) { nGC += gcNow - _gc0; _gc0 = gcNow; }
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
            long a1 = BR2Mem();
            _sw.Restart();
            try { SceneSync.Sync(T.sceneEl.scene); } catch (Exception e) { U.Debug.LogException(e); }
            tSync += _sw.Elapsed.TotalMilliseconds; nKepkocka++;
            { long d = BR2Mem() - a1; if (d > 0) aSync += d; }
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
