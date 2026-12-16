// FILE: Assets/Editor/BR2/BR2Nemitas.cs
// Balázs kérése (2026-12-15 19:24): a Unity hangja legyen lenémítva – szerkesztőben és próbafutáskor is.
using UnityEditor;

[InitializeOnLoad]
public static class BR2Nemitas
{
    static BR2Nemitas() { EditorApplication.delayCall += Nemit; EditorApplication.playModeStateChanged += _ => Nemit(); }
    public static void Nemit() { EditorUtility.audioMasterMute = true; }
}
