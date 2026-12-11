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
        sb.Append("\n  textúrás renderelők: ").Append(db);
        Debug.Log(sb.ToString());
    }
}
