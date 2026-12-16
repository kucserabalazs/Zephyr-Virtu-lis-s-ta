// FILE: Assets/Editor/BR2/BR2Build.cs
// Balaton Regatta 2.0 – szemüveges (Quest, Android) csomag készítése és telepítése; a hídon át hívható (method "BR2Build.…").
// A régi Zephyr: Balaton Regatta bevált telepítőjének mintájára. Eredmények: Bridge/outbox/<név>.eredmeny.txt
using System.IO;
using System.Text;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;

public static class BR2Build
{
    const string ScenePath = "Assets/Scenes/BR2.unity";
    const string Package = "com.kucserabalazs.balatonregatta2";
    const string ApkName = "balaton_regatta_2.apk";
    static string Root => Path.GetFullPath(Path.Combine(Application.dataPath, "..", ".."));
    static string BuildsDir => Path.Combine(Root, "Builds");

    static string AdbPath()
    {
        var adb = Path.Combine(EditorApplication.applicationContentsPath, "PlaybackEngines/AndroidPlayer/SDK/platform-tools/adb");
        if (!File.Exists(adb)) adb = Path.Combine(Path.GetDirectoryName(EditorApplication.applicationPath), "PlaybackEngines/AndroidPlayer/SDK/platform-tools/adb");
        return adb;
    }
    static string Adb(string args, int timeoutMs = 240000)
    {
        if (!File.Exists(AdbPath())) return "$ adb " + args + "\n(NINCS adb: " + AdbPath() + ")\n";
        var psi = new System.Diagnostics.ProcessStartInfo(AdbPath(), args) { RedirectStandardOutput = true, RedirectStandardError = true, UseShellExecute = false };
        using (var p = System.Diagnostics.Process.Start(psi))
        {
            var o = p.StandardOutput.ReadToEndAsync(); var e = p.StandardError.ReadToEndAsync();
            if (!p.WaitForExit(timeoutMs)) { try { p.Kill(); } catch { } return "$ adb " + args + "\n(időtúllépés)\n"; }
            return "$ adb " + args + "\n" + (o.Result + e.Result).Trim() + "\n";
        }
    }

    /// Szemüveg állapota: csatlakozik-e, típus, töltöttség, telepítve van-e a játék.
    public static void Allapot()
    {
        var sb = new StringBuilder();
        sb.Append("Android-modul: ").Append(BuildPipeline.IsBuildTargetSupported(BuildTargetGroup.Android, BuildTarget.Android)).Append('\n');
        sb.Append(Adb("devices -l", 20000));
        sb.Append(Adb("shell getprop ro.product.model", 20000));
        sb.Append(Adb("shell dumpsys battery | grep level", 20000));
        sb.Append(Adb("shell pm list packages " + Package, 20000));
        ZephyrBridge.Report("szemuveg", sb.ToString());
    }

    /// Csomag (APK) készítése; ha a szemüveg csatlakozik, telepítés és indítás is.
    public static void Csomag()
    {
        var txt = new StringBuilder();
        try
        {
            Directory.CreateDirectory(BuildsDir);
            string apk = Path.Combine(BuildsDir, ApkName);
            PlayerSettings.bundleVersion = "2.0.4";
            PlayerSettings.Android.bundleVersionCode = System.Math.Max(PlayerSettings.Android.bundleVersionCode, 5);
            // 2026-12-16 (szemüveges sebesség): gépi kód sebességre optimalizálva, a legerősebb fordítói beállítással
            try
            {
                var nbt = UnityEditor.Build.NamedBuildTarget.Android;
                PlayerSettings.SetIl2CppCodeGeneration(nbt, UnityEditor.Build.Il2CppCodeGeneration.OptimizeSpeed);
                PlayerSettings.SetIl2CppCompilerConfiguration(nbt, File.Exists(Path.Combine(Root, "Bridge", "vegleges.txt")) ? Il2CppCompilerConfiguration.Master : Il2CppCompilerConfiguration.Release);   // próbákhoz Release (gyorsabb fordítás), a végleges csomaghoz Master
                EditorUserBuildSettings.development = false;
                PlayerSettings.enableFrameTimingStats = true;
            }
            catch (System.Exception e) { txt.AppendLine("IL2CPP-beállítás hiba: " + e.Message); }
            if (EditorUserBuildSettings.activeBuildTarget != BuildTarget.Android)
                EditorUserBuildSettings.SwitchActiveBuildTarget(BuildTargetGroup.Android, BuildTarget.Android);
            var opts = new BuildPlayerOptions { scenes = new[] { ScenePath }, locationPathName = apk, target = BuildTarget.Android, targetGroup = BuildTargetGroup.Android, options = BuildOptions.None };
            var report = BuildPipeline.BuildPlayer(opts); var s = report.summary;
            txt.AppendLine("Eredmény: " + s.result); txt.AppendLine("Idő: " + s.totalTime); txt.AppendLine("Hibák: " + s.totalErrors);
            txt.AppendLine("Fájl: " + apk + (File.Exists(apk) ? " (" + (new FileInfo(apk).Length / 1048576f).ToString("0.0") + " MB)" : " (NINCS)"));
            foreach (var step in report.steps) foreach (var m in step.messages) if (m.type == LogType.Error || m.type == LogType.Exception) txt.AppendLine("HIBA: " + m.content);
            if (s.result == BuildResult.Succeeded) { txt.AppendLine(); txt.AppendLine("TELEPÍTÉS:"); txt.Append(Telepit(apk)); }
        }
        catch (System.Exception e) { txt.AppendLine("KIVÉTEL: " + e); }
        ZephyrBridge.Report("csomag", txt.ToString());
        Debug.Log("BR2CSOMAG: " + txt);
    }

    public static void Telepites() { ZephyrBridge.Report("telepites", Telepit(Path.Combine(BuildsDir, ApkName))); }

    static string Telepit(string apk)
    {
        var sb = new StringBuilder();
        sb.Append(Adb("devices -l", 20000));
        sb.Append(Adb("install -r -g \"" + apk + "\""));
        sb.Append(Adb("shell monkey -p " + Package + " -c android.intent.category.LAUNCHER 1", 30000));
        return sb.ToString();
    }

    /// A szemüvegen futó játék naplója (fut-e, volt-e hiba).
    public static void Naplo()
    {
        var sb = new StringBuilder();
        sb.Append(Adb("shell pidof " + Package, 20000));
        string log = Adb("logcat -d -t 8000 -s Unity:V AndroidRuntime:E DEBUG:E", 60000);
        File.WriteAllText(Path.Combine(Root, "Bridge", "outbox", "logcat_teljes.txt"), log);
        var lines = log.Split('\n'); int from = Mathf.Max(0, lines.Length - 300);
        for (int i = from; i < lines.Length; i++) sb.Append(lines[i].TrimEnd()).Append('\n');
        ZephyrBridge.Report("logcat", sb.ToString());
    }

    /// Gépi próbafutás a szemüvegen, felvétel nélkül (közelségérzékelő „fejen”), 40 mp, napló; utána vissza rendes működésre.
    public static void SzemuvegProba()
    {
        var sb = new StringBuilder();
        try
        {
            sb.Append(Adb("shell am force-stop " + Package, 20000));
            sb.Append(Adb("shell input keyevent 224", 20000));
            System.Threading.Thread.Sleep(1500);
            sb.Append(Adb("shell am broadcast -a com.oculus.vrpowermanager.prox_close", 20000));
            sb.Append(Adb("logcat -c", 20000));
            System.Threading.Thread.Sleep(3000);
            sb.Append(Adb("shell monkey -p " + Package + " -c android.intent.category.LAUNCHER 1", 30000));
            System.Threading.Thread.Sleep(40000);
            sb.Append(Adb("shell pidof " + Package, 20000));
            string log = Adb("logcat -d -t 8000 -s Unity:V AndroidRuntime:E DEBUG:E", 60000);
            File.WriteAllText(Path.Combine(Root, "Bridge", "outbox", "logcat_teljes.txt"), log);
            var lines = log.Split('\n'); int from = Mathf.Max(0, lines.Length - 200);
            for (int i = from; i < lines.Length; i++) sb.Append(lines[i].TrimEnd()).Append('\n');
        }
        catch (System.Exception e) { sb.Append("HIBA: " + e + "\n"); }
        finally
        {
            sb.Append(Adb("shell am force-stop " + Package, 20000));
            sb.Append(Adb("shell am broadcast -a com.oculus.vrpowermanager.automation_disable", 20000));
            sb.Append(Adb("shell input keyevent 223", 20000));
        }
        ZephyrBridge.Report("szemuvegproba", sb.ToString());
    }
    /// A Bridge/adb.txt sorait futtatja (egy sor = egy adb-parancs; „sleep N” = várakozás). Eredmény: outbox/adb.eredmeny.txt
    public static void AdbSor()
    {
        var sb = new StringBuilder(); string f = Path.Combine(Root, "Bridge", "adb.txt");
        if (!File.Exists(f)) { ZephyrBridge.Report("adb", "nincs Bridge/adb.txt"); return; }
        foreach (var raw in File.ReadAllLines(f))
        {
            string line = raw.Trim(); if (line.Length == 0 || line.StartsWith("#")) continue;
            if (line.StartsWith("sleep ")) { int sec; if (int.TryParse(line.Substring(6).Trim(), out sec)) System.Threading.Thread.Sleep(Mathf.Clamp(sec, 0, 120) * 1000); continue; }
            string o = Adb(line, 120000); if (o.Length > 300000) o = o.Substring(o.Length - 300000); sb.Append(o);
        }
        ZephyrBridge.Report("adb", sb.ToString());
    }
}
