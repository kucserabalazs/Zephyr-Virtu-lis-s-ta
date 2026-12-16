// FILE: Assets/BR2/Game/G_05k_verseny_optim.cs
// BALATON REGATTA 2.0 – játékkód: 05k-verseny-optim.js átirata (a közös G osztály része).
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/K. KISÜTÉS MODELLÉ, AKADÁS ELLEN (2026. nov. 14. 16:56, a tulajdonos: „nagyon akadozik … a környezetet, a zsűrihajót
           és minden dekorációs hajót süsd ki modellnek, de ne olyan megoldással, ami a látványban zavaró”)
           Mérés (2D, egy futam): ~1350 látható háló, ~490 rajzolási hívás képkockánként – VR-ben szemenként, tehát ~1000. Ez fojtja a Questet.
           MEGOLDÁS: ugyanannak a szülőnek a mozdulatlan gyerek-hálóit egyetlen hálóvá olvasztjuk (a színük csúcsszínné válik, az anyag típusa és árnyalása
           ugyanaz marad: alap / matcap / standard), így a kép pixelre ugyanaz, de a hívások száma töredékére esik.
           • Hogy mi mozdulatlan, azt NEM mi döntjük el kézzel: a futam elején 3 másodpercig figyeljük az összes hálót (helyzet, láthatóság, geometria, szín),
             és csak a meg nem mozdultakat olvasztjuk össze. A szülő mozoghat (pl. a dőlő hajótest) – az összeolvasztott háló vele mozog.
           • ŐRSZEM: félmásodpercenként ellenőrizzük az eredetieket – ha bármelyik később mégis megmozdul, eltűnik/megjelenik vagy színt vált
             (pl. a zsűrihajó zászlói, éjszakai színezés), az a csoport azonnal visszaáll eredeti formájára. Így a játék viselkedése nem változhat.
           • Az eredetiek a fáknál maradnak, csak egy nem rajzolt rétegre (31) kerülnek – a játék kódja továbbra is hozzájuk nyúlhat. */
        public static readonly MsState MS = new MsState();

        // BR2-TODO: a W (01-mag.js) itt JsObj-ként érhető el (W._ms, W.noMerge, W.objs, W.disposables).
        // 2026-12-16 (szemüveges sebesség): az aláírás ugyanazokból az értékekből, de szöveg-összefűzés helyett 64 bites
        // ujjlenyomatként (az őrszem 1,5 mp-enként ~1900 tárgyat néz – a listás/szöveges változat a Questen ~10 ms kiugrás volt).
        static ulong _msH(ulong h, double v) { unchecked { ulong x = (ulong)BitConverter.DoubleToInt64Bits(v); h ^= x + 0x9E3779B97F4A7C15UL + (h << 6) + (h >> 2); return h; } }
        static ulong _msT(THREE.Object3D o)
        {
            ulong h = 1469598103934665603UL;
            h = _msH(h, o.position.x); h = _msH(h, o.position.y); h = _msH(h, o.position.z);
            h = _msH(h, o.quaternion.x); h = _msH(h, o.quaternion.y); h = _msH(h, o.quaternion.z); h = _msH(h, o.quaternion.w);
            h = _msH(h, o.scale.x); h = _msH(h, o.scale.y); h = _msH(h, o.scale.z); h = _msH(h, o.visible ? 1.0 : 0.0);
            return h;
        }
        public static string msSig(THREE.Object3D o)
        {
            var m = o.material; double c = m != null && m.color != null ? m.color.getHex() : 0;
            ulong h = _msT(o);
            h = _msH(h, (o.geometry != null && o.geometry.attributes.position != null) ? (double)o.geometry.attributes.position.version : 0.0);
            h = _msH(h, c); h = _msH(h, m != null ? m.opacity : 1.0);
            unchecked { h ^= (ulong)(m != null && m.uuid != null ? m.uuid.GetHashCode() : 0) * 0x100000001B3UL; }
            return h.ToString("x16");
        }

        public static string msNSig(THREE.Object3D o)
        {
            return _msT(o).ToString("x16");
        }

        public static bool msOk(THREE.Object3D o)
        {
            if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.visible || o.parent == null) return false; var m = o.material; if (m == null || JsArray.isArray(m)) return false;
            /* 2026-11-15 (szakértői jelentés B.2 – kikötő 560 hívás): a TEXTÚRÁS, átlátszatlan anyagú hálók is összeolvadhatnak, de csak az UGYANAZT az anyagot használók
               egymással (az eredeti anyag marad, a textúra-koordinátákkal együtt) – a kép pixelre ugyanaz */
            // BR2-TODO: a JS az onBeforeCompile forrásszövegének hosszát (> 40) nézi; C#-ban egy delegált szövege nem kérhető le, ezért minden onBeforeCompile-os anyag kimarad.
            if (m.alphaMap != null || m.envMap != null || m.transparent || m.opacity < 1 || m.wireframe || (m.emissive != null && m.emissive.getHex() != 0 && m.map == null) || m.isShaderMaterial || m.onBeforeCompile != null) return false;
            if (m.map != null && (o.geometry.attributes.uv == null || m.isMeshMatcapMaterial)) return false;
            if (!(m.isMeshBasicMaterial || m.isMeshMatcapMaterial || m.isMeshStandardMaterial)) return false; if (m.isMeshMatcapMaterial && m.matcap == null) return false;
            var ud = o.userData;
            if (o.renderOrder != 0 || (ud != null && (ud.truthy("xr") || ud.truthy("night") || ud.truthy("noMerge"))) || (o.geometry.morphAttributes != null && o.geometry.morphAttributes.Count > 0)) return false;
            if (T.xr != null && T.xr.extra != null && T.xr.extra.has(o)) return false;
            var objs = W.Get<List<THREE.Object3D>>("objs"); if (objs != null && objs.indexOf(o) >= 0) return false;
            for (var p = o.parent; p != null; p = p.parent) if ((!p.visible && !(p.userData != null && p.userData.truthy("msHidable"))) || (p.userData != null && (p.userData.truthy("noMerge") || p.userData.truthy("night")))) return false;   /* 2026-11-15: a házak belseje (msHidable) rejtve is összeolvad – a saját csoportjában marad */   /* rejtett ős alatt nem olvasztunk */
            return o.layers.mask == 1;
        }

        /* indítás: minden korábbi összeolvasztás visszaáll, és kezdődik a 3 mp-es figyelés */
        public static void msStart(THREE.Object3D root, double delay = 0) { msReset(); if (W._dyn != null && W._dyn.truthy("noMerge")) return; MS.re = 0; MS.pend = new MsPend { root = root, delay = or_(delay, 3.0) }; }   // BR2-TODO: W.noMerge → W._dyn["noMerge"]

        public static void msSnap()
        {
            var P = MS.pend; MS.pend = null; MS.root = P.root; MS.t = P.delay; MS.snap = new Dictionary<THREE.Object3D, string>(); MS.nsnap = new Dictionary<THREE.Object3D, string>();
            P.root.traverse((o) => { if (msOk(o)) MS.snap.set(o, msSig(o)); else if (!o.isMesh && o != P.root) MS.nsnap.set(o, msNSig(o)); });
            MS.stat["snap"] = (double)MS.snap.Count; if (W._dyn != null) W._dyn["_ms"] = MS;   // BR2-TODO: W._ms → W._dyn["_ms"]
        }

        public static void msReset() { MS.list.forEach(msDissolve); MS.list = new List<MsGroup>(); MS.snap = null; }

        public static void msDissolve(MsGroup G)
        {
            if (G.gone) return; MS.stat["diss"] = MS.stat.num("diss", 0) + 1; G.gone = true; if (G.mesh.parent != null) G.mesh.parent.remove(G.mesh); G.mesh.geometry.dispose(); G.src.forEach((s) => { s.o.layers.set(0); });
        }

        public static void msTick(double dt)
        {
            if (MS.pend != null) { msSnap(); return; }
            if (MS.snap != null)
            {
                MS.t -= dt;
                if (MS.t <= 0)
                {
                    var keep = new List<THREE.Object3D>();
                    foreach (var kv in MS.snap) { var o = kv.Key; var sig = kv.Value; if (o.parent != null && msOk(o) && msSig(o) == sig) keep.push(o); }
                    MS.stat["keep"] = (double)keep.Count;
                    var stat = new HashSet<THREE.Object3D>();
                    foreach (var kv in MS.nsnap) { var o = kv.Key; var sig = kv.Value; if (msNSig(o) == sig && !(o.userData != null && (o.userData.truthy("noMerge") || o.userData.truthy("night") || o.userData.truthy("xr")))) stat.add(o); }
                    MS.snap = null; MS.nsnap = null; msMerge(keep, stat);
                }
                return;
            }
            MS.re = or_(MS.re, 0.0) + dt; if (MS.re > 24 && MS.root != null && MS.root.parent != null) { MS.re = 0; MS.pend = new MsPend { root = MS.root, delay = 3 }; return; }   /* időnként újra: ami közben megállt (pl. a távoli nézők), azt is kisütjük */
            MS.wd += dt; if (MS.wd < 1.5 || MS.list.Count == 0) return; MS.wd = 0;   /* 2026-11-15 (akadás a szemüvegben): ritkábban ellenőrzünk */
            MS.list.forEach((G) =>
            {
                if (G.gone) return;
                for (int i = 0; i < G.src.Count; i++) { var s = G.src[i]; if (s.o.parent == null || msSig(s.o) != s.sig) { msDissolve(G); return; } }
                for (int i = 0; i < G.chain.Count; i++) if (msNSig(G.chain[i].Key) != G.chain[i].Value) { msDissolve(G); return; }
            });
            MS.list = MS.list.filter((G) => !G.gone);
        }

        public static string msKey(THREE.Object3D o)
        {
            var m = o.material; var side = m.side;
            object nkv = m.userData != null ? m.userData["nightK"] : null;
            string nk = Js.truthy(nkv) && nkv is IEnumerable en ? en.Cast<object>().join(",") : "";
            if (m.map != null) return $"X|{m.uuid}";
            if (m.isMeshBasicMaterial) return $"B|{side}|{Js.str(m.fog)}|{Js.str(m.depthTest)}|{Js.str(m.depthWrite)}|{Js.str(m.toneMapped)}|{nk}";
            if (m.isMeshMatcapMaterial) return $"M|{side}|{m.matcap.uuid}|{Js.str(m.flatShading)}|{nk}";
            return $"S|{side}|{Js.str(JsMath.round(m.roughness * 4))}|{Js.str(JsMath.round(m.metalness * 2))}|{Js.str(m.flatShading)}|{nk}";
        }

        public static void msMerge(List<THREE.Object3D> list, HashSet<THREE.Object3D> stat)
        {
            /* horgony: a legközelebbi MOZGÓ ős (vagy a gyökér) – a köztes, mozdulatlan csoportokon át az egész mozdulatlan részt egybeolvasztjuk */
            var root = MS.root; var anc = new Dictionary<THREE.Object3D, THREE.Object3D>();
            list.forEach((o) => { var A = o.parent; while (A != null && A != root && stat.has(A) && A.parent != null && !(A.userData != null && A.userData.truthy("msAnchor"))) A = A.parent; anc.set(o, A); });   /* msAnchor: itt megáll (pl. a ház belseje külön olvad össze, így elrejthető) */
            var groups = new Dictionary<string, List<THREE.Object3D>>();
            list.forEach((o) => { var k = anc.get(o).uuid + "#" + msKey(o); if (!groups.has(k)) groups.set(k, new List<THREE.Object3D>()); groups.get(k).push(o); });
            var rel = new THREE.Matrix4(); var inv = new THREE.Matrix4(); root.updateMatrixWorld(true);
            int saved = 0;
            foreach (var arr in groups.Values)
            {
                if (arr.Count < 2) continue;
                var P = anc.get(arr[0]); var m0 = arr[0].material; int n = 0; inv.copy(P.matrixWorld).invert(); var chain = new Dictionary<THREE.Object3D, string>();
                arr.forEach((o) => { for (var q = o.parent; q != null && q != P; q = q.parent) if (!chain.has(q)) chain.set(q, msNSig(q)); });
                var parts = arr.map((o) => { var g = o.geometry.index != null ? o.geometry.toNonIndexed() : o.geometry; n += g.attributes.position.count; return (o: o, g: g); });
                if (n > 200000) continue;
                var pos = new float[n * 3]; var nor = new float[n * 3]; var col = new float[n * 3]; int k = 0; var v = new THREE.Vector3(); var nm = new THREE.Matrix3(); var c = new THREE.Color();
                parts.forEach((part) =>
                {
                    var o = part.o; var g = part.g;
                    rel.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(rel); bool flip = rel.determinant() < 0; int k0 = k;
                    var pa = g.attributes.position; var na = g.attributes.normal; var ca = o.material.vertexColors && g.attributes.color != null ? g.attributes.color : null; c.copy(o.material.color ?? c.setRGB(1, 1, 1));
                    for (int i = 0; i < pa.count; i++, k++)
                    {
                        v.fromBufferAttribute(pa, i).applyMatrix4(rel); pos[k * 3] = (float)v.x; pos[k * 3 + 1] = (float)v.y; pos[k * 3 + 2] = (float)v.z;
                        if (na != null) { v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); nor[k * 3] = (float)v.x; nor[k * 3 + 1] = (float)v.y; nor[k * 3 + 2] = (float)v.z; } else nor[k * 3 + 1] = 1;
                        col[k * 3] = (float)(c.r * (ca != null ? ca.getX(i) : 1)); col[k * 3 + 1] = (float)(c.g * (ca != null ? ca.getY(i) : 1)); col[k * 3 + 2] = (float)(c.b * (ca != null ? ca.getZ(i) : 1));
                    }
                    if (flip) for (int t = k0; t < k; t += 3) foreach (var A in new[] { pos, nor, col }) for (int q = 0; q < 3; q++) { var x = A[(t + 1) * 3 + q]; A[(t + 1) * 3 + q] = A[(t + 2) * 3 + q]; A[(t + 2) * 3 + q] = x; }   /* tükrözött elem: a háromszögek körüljárása megfordul */
                    if (g != o.geometry) g.dispose();
                });
                { bool bad = false; for (int z = 0; z < pos.Length; z++) if (float.IsNaN(pos[z]) || float.IsInfinity(pos[z])) { bad = true; break; }
                  if (bad) { var nv = new List<string>(); foreach (var o in arr) { bool mb = false; foreach (var e in o.matrixWorld.elements) if (double.IsNaN(e)) mb = true; nv.Add((o.name ?? "?") + (mb ? "[mátrix NaN]" : "") + "<" + (o.parent != null ? o.parent.name : "-")); } { var lanc = new List<string>(); for (var q = arr[0]; q != null; q = q.parent) { bool pn = double.IsNaN(q.position.x + q.position.y + q.position.z), sn = double.IsNaN(q.scale.x + q.scale.y + q.scale.z), rn = double.IsNaN(q.quaternion.x + q.quaternion.y + q.quaternion.z + q.quaternion.w); lanc.Add((string.IsNullOrEmpty(q.name) ? q.GetType().Name : q.name) + "#" + q.id + (pn ? "[poz NaN]" : "") + (sn ? "[méret NaN]" : "") + (rn ? "[forg NaN]" : "") + (q.userData != null && q.userData.truthy("lbl") ? "[lbl]" : "")); } UnityEngine.Debug.LogWarning("BR2MS lánc: " + string.Join(" < ", lanc) + " geo=" + arr[0].geometry?.type + " anyag=" + arr[0].material?.type); }
                  UnityEngine.Debug.LogWarning("BR2MS NaN-csoport kihagyva (" + arr.Count + "): " + string.Join(", ", nv.Take(8))); continue; } }
                var geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); if (m0.map == null) geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
                if (m0.map != null)
                {
                    var uv = new float[n * 2]; int q = 0;
                    parts.forEach((part) => { var o = part.o; var g0 = part.g; var g = o.geometry.index != null ? o.geometry.toNonIndexed() : o.geometry; var ua = g.attributes.uv; for (int i = 0; i < ua.count; i++, q++) { uv[q * 2] = (float)ua.getX(i); uv[q * 2 + 1] = (float)ua.getY(i); } if (g != o.geometry) g.dispose(); _ = g0; });
                    geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
                    /* tükrözött elemnél a háromszögek körüljárása megfordult – az uv-t is ugyanígy cseréljük */
                    { int k2 = 0; parts.forEach((part) => { var o = part.o; int c2 = (o.geometry.index != null ? o.geometry.index.count : o.geometry.attributes.position.count); rel.multiplyMatrices(inv, o.matrixWorld); if (rel.determinant() < 0) for (int t = k2; t < k2 + c2; t += 3) for (int q2 = 0; q2 < 2; q2++) { var x = uv[(t + 1) * 2 + q2]; uv[(t + 1) * 2 + q2] = uv[(t + 2) * 2 + q2]; uv[(t + 2) * 2 + q2] = x; } k2 += c2; }); }
                }
                geo.computeBoundingSphere();
                THREE.Material mat; if (m0.map != null) mat = m0; else if (m0.isMeshBasicMaterial) mat = new THREE.MeshBasicMaterial(new THREE.MatParams { vertexColors = true, side = m0.side, fog = m0.fog, depthTest = m0.depthTest, depthWrite = m0.depthWrite, toneMapped = m0.toneMapped });
                else if (m0.isMeshMatcapMaterial) mat = new THREE.MeshMatcapMaterial(new THREE.MatParams { vertexColors = true, matcap = m0.matcap, side = m0.side, flatShading = m0.flatShading });
                else mat = new THREE.MeshStandardMaterial(new THREE.MatParams { vertexColors = true, side = m0.side, roughness = m0.roughness, metalness = m0.metalness, flatShading = m0.flatShading });
                if (mat != m0) { if (mat.userData == null) mat.userData = new JsObj(); if (m0.userData != null && m0.userData.truthy("nightK")) mat.userData["nightK"] = m0.userData["nightK"]; mat.userData["msMerged"] = 1.0; }
                var disp = W.Get<List<object>>("disposables");
                disp.push(geo); if (mat != m0) disp.push(mat); var mesh = new THREE.Mesh(geo, mat); mesh.castShadow = arr.some((o) => o.castShadow); mesh.receiveShadow = arr.some((o) => o.receiveShadow); if (mesh.userData == null) mesh.userData = new JsObj(); mesh.userData["msMerged"] = 1.0; P.add(mesh);
                arr.forEach((o) => o.layers.set(31)); MS.list.push(new MsGroup { mesh = mesh, src = arr.map((o) => new MsSrc { o = o, sig = msSig(o) }), chain = chain.ToList() }); saved += arr.Count - 1;
            }
            MS.stat["saved"] = (double)saved; MS.stat["groups"] = (double)MS.list.Count;
        }

        static void Load_05k()
        {
            if (W._dyn != null) W._dyn["_ms"] = MS;   // BR2-TODO: W._ms → W._dyn["_ms"]
        }

        // ------------------------------------------------------------------ típusok
        public sealed class MsPend : JsObj { public THREE.Object3D root; public double delay; }
        public sealed class MsSrc : JsObj { public THREE.Object3D o; public string sig; }
        public sealed class MsGroup : JsObj
        {
            public THREE.Mesh mesh;
            public List<MsSrc> src;
            public List<KeyValuePair<THREE.Object3D, string>> chain;
            public bool gone;
        }
        public sealed class MsState : JsObj
        {
            public List<MsGroup> list = new List<MsGroup>();
            public Dictionary<THREE.Object3D, string> snap = null;
            public Dictionary<THREE.Object3D, string> nsnap = null;
            public double t = 0, wd = 0, re = 0;
            public THREE.Object3D root = null;
            public JsObj stat = new JsObj();
            public MsPend pend;
        }
    }
}
