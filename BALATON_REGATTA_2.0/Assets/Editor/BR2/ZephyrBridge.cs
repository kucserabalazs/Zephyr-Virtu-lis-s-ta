// Zephyr: Balaton Regatta – Claude-híd (2. változat)
// A projekt melletti Bridge/inbox mappából olvas parancsfájlokat (*.json), végrehajtja őket a Unity szerkesztőben,
// és az eredményt a Bridge/outbox mappába írja.
// Parancsok (egy fájlban több is lehet):
//   {"refresh":true}                         – a megváltozott fájlok beolvasása és fordítása
//   {"menu":"Zephyr/1 Quest beallitas"}      – menüpont végrehajtása
//   {"method":"Teljes.Tipus.Nev.Metodus"}    – paraméter nélküli statikus metódus hívása
//   {"status":true}                          – állapotjelentés (fordít-e, fut-e a játék, volt-e fordítási hiba)
//   {"playtest":"nev","scene":"Assets/..."}  – gépi próbafutam: megnyitja a jelenetet, és elindítja a játékot a szerkesztőben
//   {"stop":true}                            – a szerkesztőben futó játék leállítása
// Fordítás után a hibák a Bridge/outbox/_compile.txt fájlba kerülnek (ha nincs hiba: „0 hiba”).
using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
using UnityEditor;
using UnityEditor.Compilation;
using UnityEditor.SceneManagement;
using UnityEngine;

[InitializeOnLoad]
public static class ZephyrBridge
{
    static readonly string Root = Path.GetFullPath(Path.Combine(Application.dataPath, "..", "..", "Bridge"));
    static readonly string Inbox = Path.Combine(Root, "inbox");
    static readonly string Outbox = Path.Combine(Root, "outbox");
    static double _next;
    static StringBuilder _log;
    static readonly List<string> CompileErrors = new List<string>();
    static int _compileWarnings; static readonly System.Collections.Generic.List<string> _warnList = new System.Collections.Generic.List<string>();
    // állandó napló: a Unity konzol utolsó sorai a Bridge/outbox/_naplo.txt fájlban (hogy Claude a képernyő nélkül is lássa a hibákat)
    static readonly List<string> LogLines = new List<string>();
    static readonly object LogLock = new object();
    static bool _logDirty; static int _ticks; static double _tickT0; static float _tickRate;

    [Serializable] class Cmd { public string menu; public string method; public bool refresh; public bool status; public string playtest; public string scene; public bool stop; }

    static ZephyrBridge()
    {
        try
        {
            Directory.CreateDirectory(Inbox);
            Directory.CreateDirectory(Outbox);
            EditorApplication.update += Tick;
            CompilationPipeline.compilationStarted += OnCompileStart;
            CompilationPipeline.assemblyCompilationFinished += OnAssembly;
            CompilationPipeline.compilationFinished += OnCompileEnd;
            Application.logMessageReceivedThreaded += OnAnyLog;
            File.WriteAllText(Path.Combine(Outbox, "_bridge_alive.txt"), DateTime.Now.ToString("s") + " – a híd (2. változat) betöltődött; játék fut: " + EditorApplication.isPlayingOrWillChangePlaymode + "\n");
        }
        catch (Exception e) { Debug.LogError("[Zephyr híd] indulási hiba: " + e); }
    }

    static void OnCompileStart(object ctx)
    {
        CompileErrors.Clear(); _compileWarnings = 0; _warnList.Clear();
        try { File.WriteAllText(Path.Combine(Outbox, "_compile.txt"), DateTime.Now.ToString("s") + "\nFORDÍTÁS FOLYAMATBAN\n"); } catch { }
    }
    static void OnAssembly(string asm, CompilerMessage[] msgs)
    {
        foreach (var m in msgs)
        {
            if (m.type == CompilerMessageType.Error) CompileErrors.Add(Path.GetFileName(asm) + ": " + m.message);
            else { _compileWarnings++; _warnList.Add(m.message); }
        }
    }
    static void OnCompileEnd(object ctx)
    {
        var sb = new StringBuilder();
        sb.AppendLine(DateTime.Now.ToString("s"));
        sb.AppendLine(CompileErrors.Count + " hiba, " + _compileWarnings + " figyelmeztetés");
        foreach (var e in CompileErrors) sb.AppendLine(e);
        try { File.WriteAllText(Path.Combine(Outbox, "_compile.txt"), sb.ToString()); } catch { }
        try { File.WriteAllText(Path.Combine(Outbox, "_figyelmeztetesek.txt"), string.Join("\n", _warnList)); } catch { }
    }

    static void OnAnyLog(string msg, string stack, LogType type)
    {
        if (type == LogType.Log && (msg == null || !msg.StartsWith("[Zephyr"))) return;   // a sima üzenetek közül csak a sajátjaink
        string line = DateTime.Now.ToString("HH:mm:ss") + " [" + type + "] " + (msg != null && msg.Length > 700 ? msg.Substring(0, 700) + "…" : msg);
        if ((type == LogType.Error || type == LogType.Exception || type == LogType.Assert) && !string.IsNullOrEmpty(stack))
        {
            var st = stack.Split('\n'); for (int i = 0; i < st.Length && i < 5; i++) line += "\n      " + st[i];
        }
        lock (LogLock) { LogLines.Add(line); if (LogLines.Count > 250) LogLines.RemoveRange(0, LogLines.Count - 250); _logDirty = true; }
    }

    static void Tick()
    {
        // amíg a szerkesztőben fut a játék, kérünk tőle képkockát akkor is, ha a Unity ablaka nem látszik
        _ticks++;
        if (EditorApplication.isPlaying && !EditorApplication.isPaused) EditorApplication.QueuePlayerLoopUpdate();
        if (EditorApplication.timeSinceStartup < _next) return;
        _next = EditorApplication.timeSinceStartup + 0.5;
        { double now = EditorApplication.timeSinceStartup; if (now - _tickT0 > 0.01) _tickRate = (float)(_ticks / (now - _tickT0)); _ticks = 0; _tickT0 = now; }
        if (_logDirty)
        {
            string all; lock (LogLock) { all = string.Join("\n", LogLines); _logDirty = false; }
            try { File.WriteAllText(Path.Combine(Outbox, "_naplo.txt"), all + "\n"); } catch { }
        }
        string[] files;
        try { files = Directory.GetFiles(Inbox, "*.json"); } catch { return; }
        if (files.Length == 0) return;
        Array.Sort(files);
        string f = files[0];
        string name = Path.GetFileNameWithoutExtension(f);
        string text;
        try { text = File.ReadAllText(f); } catch { return; }
        Cmd c = null;
        try { c = JsonUtility.FromJson<Cmd>(text); } catch { }
        // állapotkérésre és leállításra fordítás közben is válaszolunk; minden más megvárja a fordítás végét
        bool busy = EditorApplication.isCompiling || EditorApplication.isUpdating;
        if (busy && !(c != null && (c.status || c.stop) && string.IsNullOrEmpty(c.menu) && string.IsNullOrEmpty(c.method))) return;
        try { if (File.Exists(f + ".kesz")) File.Delete(f + ".kesz"); File.Move(f, f + ".kesz"); } catch { return; }
        Run(name, c, text);
    }

    static string Status()
    {
        return "fordít: " + EditorApplication.isCompiling + " · frissít: " + EditorApplication.isUpdating + " · játék fut: " + EditorApplication.isPlaying
            + " · fordítási hiba: " + EditorUtility.scriptCompilationFailed + " · platform: " + EditorUserBuildSettings.activeBuildTarget
            + " · jelenet: " + EditorSceneManager.GetActiveScene().path + " · Unity: " + Application.unityVersion
            + " · szerkesztő-ütem: " + _tickRate.ToString("0") + "/mp · képkocka: " + Time.frameCount;
    }

    static void Run(string name, Cmd c, string json)
    {
        _log = new StringBuilder();
        Application.logMessageReceived += Capture;
        string status = "ok";
        try
        {
            if (c == null) throw new Exception("érthetetlen parancs: " + json);
            if (c.stop && EditorApplication.isPlaying) EditorApplication.ExitPlaymode();
            if (c.refresh) AssetDatabase.Refresh();
            if (!string.IsNullOrEmpty(c.menu))
            {
                if (!EditorApplication.ExecuteMenuItem(c.menu)) status = "hiba: nincs ilyen menüpont: " + c.menu;
            }
            if (!string.IsNullOrEmpty(c.method))
            {
                int dot = c.method.LastIndexOf('.');
                var typeName = c.method.Substring(0, dot);
                var methodName = c.method.Substring(dot + 1);
                Type t = null;
                foreach (var a in AppDomain.CurrentDomain.GetAssemblies()) { t = a.GetType(typeName); if (t != null) break; }
                if (t == null) status = "hiba: nincs ilyen típus: " + typeName;
                else
                {
                    var m = t.GetMethod(methodName, System.Reflection.BindingFlags.Static | System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.NonPublic);
                    if (m == null) status = "hiba: nincs ilyen metódus: " + c.method;
                    else { var r = m.Invoke(null, null); if (r != null) _log.AppendLine("Visszatérés: " + r); }
                }
            }
            if (!string.IsNullOrEmpty(c.playtest))
            {
                if (EditorUtility.scriptCompilationFailed) status = "hiba: fordítási hiba van, a próbafutam nem indítható";
                else if (EditorApplication.isPlaying) status = "hiba: a játék már fut";
                else
                {
                    if (!string.IsNullOrEmpty(c.scene)) EditorSceneManager.OpenScene(c.scene, OpenSceneMode.Single);
                    PlayerSettings.runInBackground = true;
                    File.WriteAllText(Path.Combine(Root, "probafutam.txt"), c.playtest);
                    EditorApplication.EnterPlaymode();
                    _log.AppendLine("Próbafutam indítva: " + c.playtest);
                }
            }
            if (c.status) _log.AppendLine(Status());
        }
        catch (Exception e) { status = "kivétel: " + (e.InnerException ?? e); }
        finally { Application.logMessageReceived -= Capture; }
        try { File.WriteAllText(Path.Combine(Outbox, name + ".eredmeny.txt"), DateTime.Now.ToString("s") + "\n" + status + "\n---\n" + _log); } catch { }
    }

    static void Capture(string msg, string stack, LogType type)
    {
        _log?.AppendLine("[" + type + "] " + msg + (type == LogType.Exception || type == LogType.Error ? "\n" + stack : ""));
    }

    // Egy hosszú folyamat (pl. build) végén ide írhat jelentést bármelyik szkript.
    public static void Report(string name, string text)
    {
        Directory.CreateDirectory(Outbox);
        File.WriteAllText(Path.Combine(Outbox, name + ".eredmeny.txt"), DateTime.Now.ToString("s") + "\n" + text);
    }
}
// frissítés 1796954235
