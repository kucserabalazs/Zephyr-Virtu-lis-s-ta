// FILE: Assets/BR2/BR2Diag.cs
// Hibakereső segéd (a hídon át hívható: method "BR2Diag.Vaszon"): a rajzvászon → textúra út és a jelenet anyagainak állapota.
using System.Linq;
using System.Text;
using UnityEngine;
using Zephyr.BR2.Three;

public static class BR2Diag
{
    public static void Vaszon()
    {
        var sb = new StringBuilder("BR2DIAG ");
        try
        {
            var cv = Dom.document.createElement("canvas") as HtmlCanvas;
            cv.width = 8; cv.height = 8;
            var g = cv.getContext("2d");
            g.fillStyle = "#ff0000"; g.fillRect(0, 0, 8, 8);
            sb.Append("vászon-pixel0=").Append(cv.pixels == null ? "null" : cv.pixels[0] + "," + cv.pixels[1] + "," + cv.pixels[2] + "," + cv.pixels[3]);
            var tex = new THREE.CanvasTexture(cv);
            var ut = tex.EnsureUnity() as Texture2D;
            sb.Append(" | textúra=").Append(ut == null ? "null" : ut.width + "x" + ut.height + " px=" + ut.GetPixel(4, 4));
        }
        catch (System.Exception e) { sb.Append(" HIBA: ").Append(e.GetType().Name).Append(": ").Append(e.Message); }
        // jelenet: az első 12 renderelő anyaga
        int db = 0;
        foreach (var r in Object.FindObjectsByType<Renderer>(FindObjectsSortMode.None).Take(400))
        {
            var m = r.sharedMaterial; if (m == null) continue;
            var t = m.HasProperty("_BaseMap") ? m.GetTexture("_BaseMap") : null;
            if (t == null) continue;
            if (db++ >= 12) break;
            sb.Append("\n  ").Append(r.name).Append(" | ").Append(m.shader.name).Append(" | tex=").Append(t.name).Append(" ").Append(t.width).Append("x").Append(t.height);
            if (t is Texture2D t2 && t2.isReadable) sb.Append(" px=").Append(t2.GetPixel(t2.width / 2, t2.height / 2));
            sb.Append(" col=").Append(m.HasProperty("_BaseColor") ? m.GetColor("_BaseColor").ToString() : "-");
        }
        var all = Object.FindObjectsByType<Renderer>(FindObjectsSortMode.None);
        sb.Append("\n  textúrás renderelők: ").Append(db).Append(" / összes renderelő: ").Append(all.Length);
        sb.Append(" | SetTex _BaseMap: null=").Append(THREE.Material.dbgBaseNull).Append(" van=").Append(THREE.Material.dbgBaseVan).Append(" üres-unity-tex=").Append(THREE.Material.dbgBaseUresTex);
        sb.Append(" | játék fut: ").Append(Application.isPlaying);
        var stat = all.Where(r => r.sharedMaterial != null).GroupBy(r => r.sharedMaterial.shader.name).Select(g => g.Key + "=" + g.Count());
        sb.Append("\n  shaderek: ").Append(string.Join(", ", stat));
        foreach (var r in all) { var m = r.sharedMaterial; if (m == null) continue; if (!m.shader.isSupported || m.shader.name.Contains("Error") || (m.HasProperty("_BaseColor") && m.GetColor("_BaseColor") == new Color(1, 0, 1, m.GetColor("_BaseColor").a)))
            sb.Append("\n  !! ").Append(r.name).Append(" | ").Append(m.name).Append(" | ").Append(m.shader.name).Append(" támogatott=").Append(m.shader.isSupported); }
        int k = 0;
        foreach (var r in all) { var m = r.sharedMaterial; if (m == null) continue; if (k++ >= 15) break;
            sb.Append("\n  * ").Append(r.name).Append(" | ").Append(m.name).Append(" | ").Append(m.shader.name)
              .Append(" | col=").Append(m.HasProperty("_BaseColor") ? m.GetColor("_BaseColor").ToString() : "-")
              .Append(" | kws=").Append(string.Join(" ", m.shaderKeywords)); }
        Debug.Log(sb.ToString());
    }
    /// 2D kép a játék kamerájából (1600×900 JPG) a BALATON_REGATTA_2.0 mappába.
    public static void Kep() { KepX(0, 0, ""); }
    /// Felülnézet: 8 m-rel feljebb, 35°-kal lefelé nézve.
    public static void KepFelul() { KepX(8, 35, "_felul"); }
    static void KepX(float fel, float le, string nev)
    {
        var cam = Camera.main; if (cam == null) cam = Object.FindObjectsByType<Camera>(FindObjectsSortMode.None).FirstOrDefault(c => c.enabled);
        if (cam == null) { Debug.Log("BR2KEP: nincs kamera"); return; }
        var rt = new RenderTexture(1600, 900, 24, RenderTextureFormat.ARGB32);
        var tp = cam.transform.position; var tr = cam.transform.rotation;
        cam.transform.position = tp + Vector3.up * fel; cam.transform.rotation = Quaternion.Euler(le, 0, 0) * tr;
        var old = cam.targetTexture; cam.targetTexture = rt; cam.Render(); cam.targetTexture = old;
        cam.transform.position = tp; cam.transform.rotation = tr;
        RenderTexture.active = rt; var t = new Texture2D(1600, 900, TextureFormat.RGB24, false); t.ReadPixels(new Rect(0, 0, 1600, 900), 0, 0); t.Apply(); RenderTexture.active = null;
        var path = System.IO.Path.GetFullPath(System.IO.Path.Combine(Application.dataPath, "../../BR2_kep_" + System.DateTime.Now.ToString("yyyy-MM-dd_HHmmss") + nev + ".jpg"));
        System.IO.File.WriteAllBytes(path, t.EncodeToJPG(88)); rt.Release();
        Debug.Log("BR2KEP: " + path + " kamera=" + cam.name + " poz=" + cam.transform.position);
    }
    /// A móló (3 × 0,22 × 46 m-es doboz) keresése a jelenetben.
    public static void Molo()
    {
        var sb = new StringBuilder("BR2MOLO ");
        foreach (var mf in Object.FindObjectsByType<MeshFilter>(FindObjectsSortMode.None))
        {
            var m = mf.sharedMesh; if (m == null) continue; var e = m.bounds.size;
            if (Mathf.Abs(e.y - .22f) < .03f && (Mathf.Abs(e.z - 46f) < .5f || Mathf.Abs(e.x - 46f) < .5f || Mathf.Abs(e.x - 3f) < .05f))
            {
                var r = mf.GetComponent<Renderer>();
                sb.Append("\n  ").Append(mf.name).Append(" méret=").Append(e).Append(" vert=").Append(m.vertexCount).Append(" idx=").Append(m.GetIndexCount(0))
                  .Append(" aktív=").Append(mf.gameObject.activeInHierarchy).Append(" ren=").Append(r != null && r.enabled)
                  .Append(" világ=").Append(r != null ? r.bounds.center.ToString() : "-").Append(" skála=").Append(mf.transform.lossyScale)
                  .Append(" anyag=").Append(r != null && r.sharedMaterial != null ? r.sharedMaterial.name + "/" + r.sharedMaterial.shader.name + " cull=" + (r.sharedMaterial.HasProperty("_Cull") ? r.sharedMaterial.GetFloat("_Cull").ToString() : "-") + " q=" + r.sharedMaterial.renderQueue : "-");
            }
        }
        Debug.Log(sb.ToString());
    }
    // ---- részek megnyitása próbához (a hídon át: method "BR2Diag.Verseny" stb.)
    static void Nyit(string kind, bool race) { var W = Zephyr.BR2.Game.G.W; W._raceGo = race; W.open(kind); Debug.Log("BR2NYIT: " + kind + " → W.kind=" + W.kind + " aktív=" + W.active); }
    public static void Kikoto() { Nyit("harbor", false); }
    public static void Verseny() { var V = Zephyr.BR2.Game.G.VRR; if (V != null) { V.nightForce = false; } Nyit("race", true); }
    public static void Ejszaka() { var V = Zephyr.BR2.Game.G.VRR; if (V != null) V.nightForce = true; Nyit("race", true); }
    public static void Vitorlazas() { Nyit("sail", false); }
    public static void Regatta() { Nyit("regatta", false); }
    public static void Hullamvasut() { Nyit("coaster", false); }
    public static void Sakk() { Nyit("chess", false); }
    public static void Makett() { Nyit("maquette", false); }
    /// A kamera előtti 0–6 m-es sávban álló átlátszó/nagy tárgyak (mi takarja a képet?).
    public static void Kozel()
    {
        var cam = Camera.main; var sb = new StringBuilder("BR2KOZEL ");
        var ray = new Ray(cam.transform.position, cam.transform.forward);
        foreach (var r in Object.FindObjectsByType<Renderer>(FindObjectsSortMode.None))
        {
            if (!r.enabled || !r.gameObject.activeInHierarchy) continue;
            float d; if (!r.bounds.IntersectRay(ray, out d) || d > 8f) continue;
            var m = r.sharedMaterial; var mf = r.GetComponent<MeshFilter>();
            sb.Append("\n  d=").Append(d.ToString("0.0")).Append(" ").Append(r.gameObject.name).Append(" < ").Append(r.transform.parent ? r.transform.parent.name : "-")
              .Append(" | ").Append(m ? m.name + " / " + m.shader.name + " q=" + m.renderQueue + (m.HasProperty("_BaseColor") ? " col=" + m.GetColor("_BaseColor") : "") : "-")
              .Append(" | méret=").Append(r.bounds.size).Append(" vert=").Append(mf && mf.sharedMesh ? mf.sharedMesh.vertexCount : 0);
        }
        Debug.Log(sb.ToString());
    }
}
