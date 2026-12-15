// FILE: Assets/Editor/BR2/BR2Variansok.cs
// A szemüveges csomagba csak azok a shader-változatok kerülnek, amelyeket egy csomagolt anyag használ.
// Ez a segéd a futó próbában (a hídon át: method "BR2Variansok.Gyujt") a játék által épített összes anyagot
// shader + kulcsszó + keverési állapot szerint eltárolja anyagfájlként a Resources mappába – így a csomag mindet tartalmazza.
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEngine;

public static class BR2Variansok
{
    const string Dir = "Assets/BR2/Resources/BR2Variansok";
    public static void Gyujt()
    {
        Directory.CreateDirectory(Dir);
        int uj = 0, osszes = 0;
        foreach (var m in Resources.FindObjectsOfTypeAll<Material>())
        {
            if (m == null || m.shader == null || !m.name.StartsWith("BR2 ")) continue;
            if (AssetDatabase.Contains(m)) continue;
            osszes++;
            var kws = string.Join(" ", m.shaderKeywords.OrderBy(k => k));
            string key = m.shader.name + "|" + kws + "|" + m.GetTag("RenderType", false) + "|" + m.renderQueue;
            string file = Dir + "/v_" + Hash(key) + ".mat";
            if (File.Exists(file)) continue;
            var c = new Material(m) { name = "v_" + Hash(key) };
            AssetDatabase.CreateAsset(c, file); uj++;
        }
        AssetDatabase.SaveAssets();
        int db = Directory.GetFiles(Dir, "*.mat").Length;
        Debug.Log("BR2VARIANS: futó anyag " + osszes + ", új változat " + uj + ", összesen " + db);
    }
    static string Hash(string s) { unchecked { ulong h = 1469598103934665603UL; foreach (char ch in s) { h ^= ch; h *= 1099511628211UL; } return h.ToString("x16"); } }
    /// Minden BR2 shaderhez egy anyag (ezek akkor is a csomagba kerülnek, ha a próbában nem futottak).
    public static void MindenShader()
    {
        Directory.CreateDirectory(Dir); int uj = 0;
        foreach (var guid in AssetDatabase.FindAssets("t:Shader", new[] { "Assets/BR2" }))
        {
            var sh = AssetDatabase.LoadAssetAtPath<Shader>(AssetDatabase.GUIDToAssetPath(guid)); if (sh == null) continue;
            string file = Dir + "/s_" + Hash(sh.name) + ".mat"; if (File.Exists(file)) continue;
            AssetDatabase.CreateAsset(new Material(sh) { name = "s_" + sh.name.Replace('/', '_') }, file); uj++;
        }
        AssetDatabase.SaveAssets();
        Debug.Log("BR2VARIANS: shader-anyagok újak: " + uj);
    }
}
