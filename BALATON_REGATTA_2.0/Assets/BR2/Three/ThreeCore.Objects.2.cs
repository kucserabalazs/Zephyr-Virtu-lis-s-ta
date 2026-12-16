// FILE: Assets/BR2/Three/ThreeCore.Objects.2.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: Coord (a jobb→bal sodrású átváltás EGYETLEN helye) és SceneSync (Unity-szinkron).
using System;
using System.Collections.Generic;
using U = UnityEngine;

namespace Zephyr.BR2.Three
{
    /// three.js (jobbsodrású) ↔ Unity (balsodrású): z tükrözése.
    public static class Coord
    {
        public static U.Vector3 ToUnityPos(THREE.Vector3 v) { return new U.Vector3((float)v.x, (float)v.y, (float)-v.z); }
        public static U.Vector3 ToUnityPos(double x, double y, double z) { return new U.Vector3((float)x, (float)y, (float)-z); }
        public static U.Vector3 ToUnityDir(THREE.Vector3 v) { return new U.Vector3((float)v.x, (float)v.y, (float)-v.z); }
        public static U.Vector3 ToUnityScale(THREE.Vector3 s) { return new U.Vector3((float)s.x, (float)s.y, (float)s.z); }
        public static U.Quaternion ToUnityRot(THREE.Quaternion q) { return new U.Quaternion((float)-q.x, (float)-q.y, (float)q.z, (float)q.w); }
        public static U.Matrix4x4 ToUnityMatrix(THREE.Matrix4 m)
        {
            var e = m.elements; var r = new U.Matrix4x4();
            for (int col = 0; col < 4; col++)
                for (int row = 0; row < 4; row++)
                {
                    double v = e[col * 4 + row];
                    if ((row == 2) ^ (col == 2)) v = -v;
                    r[row, col] = (float)v;
                }
            return r;
        }
        public static U.Color ToUnityColor(THREE.Color c, double alpha = 1) { return new U.Color((float)c.r, (float)c.g, (float)c.b, (float)alpha); }
        public static THREE.Vector3 FromUnityPos(U.Vector3 v, THREE.Vector3 target = null) { return (target ?? new THREE.Vector3()).set(v.x, v.y, -v.z); }
        public static THREE.Vector3 FromUnityDir(U.Vector3 v, THREE.Vector3 target = null) { return (target ?? new THREE.Vector3()).set(v.x, v.y, -v.z); }
        public static THREE.Quaternion FromUnityRot(U.Quaternion q, THREE.Quaternion target = null) { return (target ?? new THREE.Quaternion()).set(-q.x, -q.y, q.z, q.w); }
        public static THREE.Matrix4 FromUnityMatrix(U.Matrix4x4 m, THREE.Matrix4 target = null)
        {
            if (target == null) target = new THREE.Matrix4();
            var e = target.elements;
            for (int col = 0; col < 4; col++)
                for (int row = 0; row < 4; row++)
                {
                    double v = m[row, col];
                    if ((row == 2) ^ (col == 2)) v = -v;
                    e[col * 4 + row] = v;
                }
            return target;
        }
        public static void ToUnityMesh(THREE.BufferGeometry g, U.Mesh target) { ToUnityMesh(g, target, U.MeshTopology.Triangles, false); }

        /// Topológiával: háromszögnél körüljárás-fordítás; vonalnál/pontnál csak z tükrözés. loop: LineLoop zárása.
        internal static void ToUnityMesh(THREE.BufferGeometry g, U.Mesh target, U.MeshTopology topo, bool loop)
        {
            if (topo == U.MeshTopology.Points) { ToUnityPointQuads(g, target); return; }
            target.Clear();
            var at = g.attributes;
            var pos = at.position;
            if (pos == null) return;
            int n = pos.count;
            target.indexFormat = n > 65535 ? U.Rendering.IndexFormat.UInt32 : U.Rendering.IndexFormat.UInt16;
            var v = new U.Vector3[n];
            for (int i = 0; i < n; i++) v[i] = new U.Vector3((float)pos.getX(i), (float)pos.getY(i), pos.itemSize > 2 ? (float)-pos.getZ(i) : 0f);
            target.vertices = v;
            if (at.normal != null && at.normal.count >= n)
            {
                var nn = new U.Vector3[n]; var a = at.normal;
                for (int i = 0; i < n; i++) nn[i] = new U.Vector3((float)a.getX(i), (float)a.getY(i), (float)-a.getZ(i));
                target.normals = nn;
            }
            if (at.uv != null && at.uv.count >= n)
            {
                var uv = new U.Vector2[n]; var a = at.uv;
                for (int i = 0; i < n; i++) uv[i] = new U.Vector2((float)a.getX(i), (float)a.getY(i));
                target.SetUVs(0, uv);
            }
            if (at.uv1 != null && at.uv1.count >= n)
            {
                var uv = new U.Vector2[n]; var a = at.uv1;
                for (int i = 0; i < n; i++) uv[i] = new U.Vector2((float)a.getX(i), (float)a.getY(i));
                target.SetUVs(1, uv);
            }
            if (at.color != null && at.color.count >= n)
            {
                var a = at.color; var cs = new U.Color[n];
                float k = (a.normalized && a.itemType == "Uint8") ? 1f / 255f : (a.normalized && a.itemType == "Uint16") ? 1f / 65535f : 1f;
                for (int i = 0; i < n; i++)
                    cs[i] = new U.Color((float)a.getX(i) * k, (float)a.getY(i) * k, (float)a.getZ(i) * k, a.itemSize > 3 ? (float)a.getW(i) * k : 1f);
                target.colors = cs;
            }
            if (at.tangent != null && at.tangent.count >= n)
            {
                var a = at.tangent; var ts = new U.Vector4[n];
                for (int i = 0; i < n; i++) ts[i] = new U.Vector4((float)a.getX(i), (float)a.getY(i), (float)-a.getZ(i), a.itemSize > 3 ? (float)-a.getW(i) : -1f);
                target.tangents = ts;
            }
            CustomAttrs(g, target, n);
            int[] full;
            if (g.index != null) { full = new int[g.index.count]; for (int i = 0; i < full.Length; i++) full[i] = (int)g.index.getX(i); }
            else { full = new int[n]; for (int i = 0; i < n; i++) full[i] = i; }
            long dStart = Math.Max(0, g.drawRange.start), dEnd = Math.Min((long)full.Length, (long)g.drawRange.start + g.drawRange.count);
            var ranges = new List<long[]>();
            if (topo == U.MeshTopology.Triangles && g.groups.Count > 0)
                foreach (var gr in g.groups) ranges.Add(new long[] { Math.Max(dStart, gr.start), Math.Min(dEnd, (long)gr.start + gr.count) });
            else ranges.Add(new long[] { dStart, dEnd });
            target.subMeshCount = ranges.Count;
            for (int k = 0; k < ranges.Count; k++)
            {
                long s = ranges[k][0], e = Math.Max(s, ranges[k][1]);
                int len = (int)(e - s);
                if (topo == U.MeshTopology.Triangles) len -= len % 3;
                else if (topo == U.MeshTopology.Lines) len -= len % 2;
                var seg = new List<int>(len + 1);
                for (int i = 0; i < len; i++) seg.Add(full[s + i]);
                if (topo == U.MeshTopology.Triangles)
                    for (int i = 0; i < len; i += 3) { int t = seg[i + 1]; seg[i + 1] = seg[i + 2]; seg[i + 2] = t; }
                if (loop && seg.Count > 0) seg.Add(seg[0]);
                target.SetIndices(seg.ToArray(), topo, k, false);
            }
            target.RecalculateBounds();
        }

        // ---- egyedi (nem szabványos) csúcsattribútumok → UV-csatornák (a BR2 shaderek ezeket a csatornákat olvassák)
        // név → (csatorna, első komponens). Háromszög/vonal geometriáknál; a pontfelhőknél lásd ToUnityPointQuads.
        static readonly Dictionary<string, int[]> AttrMap = new Dictionary<string, int[]>
        {
            ["alpha"] = new[] { 1, 0 }, ["ae"] = new[] { 1, 0 }, ["bu"] = new[] { 1, 0 },
            ["aT"] = new[] { 1, 0 }, ["aPhase"] = new[] { 1, 1 }, ["aLen"] = new[] { 1, 2 }, ["aSway"] = new[] { 1, 0 },
            ["aux"] = new[] { 0, 0 }, ["aS"] = new[] { 0, 0 },
        };
        static readonly HashSet<string> StdAttrs = new HashSet<string> { "position", "normal", "uv", "uv1", "color", "tangent" };

        static void CustomAttrs(THREE.BufferGeometry g, U.Mesh target, int n)
        {
            Dictionary<int, U.Vector4[]> ch = null;
            foreach (var kv in g.attributes)
            {
                if (kv.Value == null || StdAttrs.Contains(kv.Key)) continue;
                if (!AttrMap.TryGetValue(kv.Key, out var dst)) { ThreeUtil.WarnOnce("attr:" + kv.Key, "BR2-TODO: ismeretlen egyedi attribútum: " + kv.Key); continue; }
                var a = kv.Value; if (a.count < n) continue;
                if (ch == null) ch = new Dictionary<int, U.Vector4[]>();
                if (!ch.TryGetValue(dst[0], out var arr)) { arr = new U.Vector4[n]; ch[dst[0]] = arr; }
                int k0 = dst[1];
                for (int i = 0; i < n; i++)
                    for (int c = 0; c < a.itemSize && k0 + c < 4; c++)
                    {
                        double x = c == 0 ? a.getX(i) : c == 1 ? a.getY(i) : c == 2 ? a.getZ(i) : a.getW(i);
                        arr[i][k0 + c] = (float)x;
                    }
            }
            if (ch != null) foreach (var kv in ch) target.SetUVs(kv.Key, new List<U.Vector4>(kv.Value));
        }

        /// THREE.Points → négyszögek (pontonként 4 csúcs): TEXCOORD0 = sarok (−0,5..0,5), az egyedi attribútumok
        /// beszúrási sorrendben TEXCOORD1, 2, … (egy attribútum = egy csatorna). A shader a csúcs-szakaszban tolja szét a sarkokat
        /// (képpontban mért méret), így nem kell geometria-shader és pontméret – Metalon és a Questen is működik.
        static void ToUnityPointQuads(THREE.BufferGeometry g, U.Mesh target)
        {
            target.Clear();
            var at = g.attributes; var pos = at.position; if (pos == null) return;
            int total = pos.count;
            int s0 = Math.Max(0, g.drawRange.start), s1 = (int)Math.Min((long)total, (long)g.drawRange.start + g.drawRange.count);
            int n = Math.Max(0, s1 - s0); int m = n * 4;
            target.indexFormat = m > 65535 ? U.Rendering.IndexFormat.UInt32 : U.Rendering.IndexFormat.UInt16;
            var v = new U.Vector3[m]; var cr = new U.Vector2[m];
            var corners = new[] { new U.Vector2(-.5f, -.5f), new U.Vector2(.5f, -.5f), new U.Vector2(.5f, .5f), new U.Vector2(-.5f, .5f) };
            for (int i = 0; i < n; i++)
            {
                int p = s0 + i; var q = new U.Vector3((float)pos.getX(p), (float)pos.getY(p), pos.itemSize > 2 ? (float)-pos.getZ(p) : 0f);
                for (int k = 0; k < 4; k++) { v[i * 4 + k] = q; cr[i * 4 + k] = corners[k]; }
            }
            target.vertices = v; target.SetUVs(0, cr);
            if (at.color != null && at.color.count >= total)
            {
                var a = at.color; var cs = new U.Color[m];
                float kk = (a.normalized && a.itemType == "Uint8") ? 1f / 255f : (a.normalized && a.itemType == "Uint16") ? 1f / 65535f : 1f;
                for (int i = 0; i < n; i++) { int p = s0 + i; var c = new U.Color((float)a.getX(p) * kk, (float)a.getY(p) * kk, (float)a.getZ(p) * kk, a.itemSize > 3 ? (float)a.getW(p) * kk : 1f); for (int k = 0; k < 4; k++) cs[i * 4 + k] = c; }
                target.colors = cs;
            }
            int chn = 1;
            foreach (var kv in at)
            {
                if (kv.Value == null || StdAttrs.Contains(kv.Key)) continue;
                if (chn > 7) break;
                var a = kv.Value; if (a.count < total) { chn++; continue; }
                var arr = new List<U.Vector4>(m);
                for (int i = 0; i < n; i++)
                {
                    int p = s0 + i;
                    var x = new U.Vector4((float)a.getX(p), a.itemSize > 1 ? (float)a.getY(p) : 0f, a.itemSize > 2 ? (float)a.getZ(p) : 0f, a.itemSize > 3 ? (float)a.getW(p) : 0f);
                    for (int k = 0; k < 4; k++) arr.Add(x);
                }
                target.SetUVs(chn++, arr);
            }
            var idx = new int[n * 6];
            for (int i = 0; i < n; i++) { int b = i * 4, o = i * 6; idx[o] = b; idx[o + 1] = b + 2; idx[o + 2] = b + 1; idx[o + 3] = b; idx[o + 4] = b + 3; idx[o + 5] = b + 2; }
            target.subMeshCount = 1;
            target.SetIndices(idx, U.MeshTopology.Triangles, 0, false);
            target.RecalculateBounds();
        }
    }

    /// A three.js-jelenetgráf tükrözése Unity GameObject-ekre.
    public static class SceneSync
    {
        static U.Transform _root;
        public static U.Transform worldRoot
        {
            get { if (_root == null) _root = new U.GameObject("BR2World").transform; return _root; }
            set { _root = value; }
        }

        sealed class Rec
        {
            public U.GameObject go; public U.MeshFilter mf; public U.MeshRenderer mr; public U.Light light; public int seen;
            // gyorsítótár: csak a változást írjuk át a Unity-objektumra (2026-12-16, szemüveges sebesség)
            public bool hasT; public U.Vector3 lp, ls; public U.Quaternion lr; public bool active = true;
            public int mVer = -1; public U.Transform tr, par; public U.Matrix4x4[][] instChunks; public int instVer = -1, instCnt = -1, instChunk; public U.Matrix4x4 instPm; public U.Mesh lMesh; public U.Material lMat; public int lSubs = -1; public bool lCast, lRecv, lEn, hasR; public int lOrder; public bool lBig;
        }
        public static int dbgRec, dbgVis, dbgRajz; public static long dbgFullN, dbgFullV, dbgDynN, dbgDynV; public static readonly List<string> dbgNevek = new List<string>(); static int _seenN;
        static readonly System.Diagnostics.Stopwatch _sw = new System.Diagnostics.Stopwatch(), _sw2 = new System.Diagnostics.Stopwatch();
        public static double tMatrix, tVisit, tGeo, tMat, tInst; public static long aMatrix, aGeo, aMat;
        static readonly Dictionary<THREE.Object3D, Rec> _recs = new Dictionary<THREE.Object3D, Rec>();
        static readonly Dictionary<THREE.BufferGeometry, long> _geoSig = new Dictionary<THREE.BufferGeometry, long>();
        static int _frame;
        static U.Mesh _quad;
        static readonly THREE.Vector3 _p = new THREE.Vector3(), _s = new THREE.Vector3(), _w1 = new THREE.Vector3(), _w2 = new THREE.Vector3();
        static readonly THREE.Quaternion _q = new THREE.Quaternion();
        static readonly THREE.Matrix4 _im = new THREE.Matrix4();
        static readonly U.Matrix4x4[] _batch = new U.Matrix4x4[1023];

        public static U.GameObject Realize(THREE.Object3D o)
        {
            var pt = (o.parent != null && o.parent.unityGO != null) ? o.parent.unityGO.transform : worldRoot;
            var rec = Ensure(o, pt);
            Apply(o, rec);
            foreach (var c in o.children.ToArray()) Realize(c);
            return rec.go;
        }

        public static void Sync(THREE.Scene scene)
        {
            if (scene == null) return;
            _frame++; dbgVis = 0; dbgRajz = 0; dbgRec = _recs.Count; _seenN = 0;
            _sw.Restart(); long x0 = GC.GetTotalMemory(false);
            scene.updateMatrixWorld();
            tMatrix += _sw.Elapsed.TotalMilliseconds; _sw.Restart(); { long d = GC.GetTotalMemory(false) - x0; if (d > 0) aMatrix += d; }
            Env(scene);
            Visit(scene, worldRoot);
            tVisit += _sw.Elapsed.TotalMilliseconds;
            // felszabadítás csak akkor, ha nem minden ismert objektumot láttunk (különben a 5500 elemes bejárás fölösleges)
            if (_seenN != _recs.Count)
            {
                var dead = new List<THREE.Object3D>();
                foreach (var kv in _recs) if (kv.Value.seen != _frame) dead.Add(kv.Key);
                foreach (var o in dead) ReleaseOne(o);
            }
        }

        public static void Release(THREE.Object3D o) { if (o != null) o.traverse(ReleaseOne); }

        static void ReleaseOne(THREE.Object3D o)
        {
            if (_recs.TryGetValue(o, out var r))
            {
                _recs.Remove(o);
                if (r.go != null) U.Object.Destroy(r.go);
            }
            o.unityGO = null; o.syncRec = null;
        }

        static void Visit(THREE.Object3D o, U.Transform parentTr)
        {
            var rec = Ensure(o, parentTr);
            if (!o.visible)
            {
                // rejtett ág: a Unity-objektum kikapcsolva, a gyerekeket nem dolgozzuk fel (csak „láttuk”, hogy ne szabaduljanak fel)
                if (rec.active) { rec.go.SetActive(false); rec.active = false; }
                MarkSeen(o);
                return;
            }
            dbgVis++;
            Apply(o, rec);
            var ch = o.children;
            for (int i = 0; i < ch.Count; i++) Visit(ch[i], rec.tr);
        }

        static void MarkSeen(THREE.Object3D o)
        {
            var ch = o.children;
            for (int i = 0; i < ch.Count; i++)
            {
                var r = ch[i].syncRec as Rec;
                if (r != null && r.seen != _frame) { r.seen = _frame; _seenN++; }
                MarkSeen(ch[i]);
            }
        }

        static Rec Ensure(THREE.Object3D o, U.Transform parentTr)
        {
            var rec = o.syncRec as Rec;
            if (rec == null || rec.go == null)
            {
                rec = new Rec { go = new U.GameObject(string.IsNullOrEmpty(o.name) ? o.type : o.name) };
                if (o.isMesh || o.isPoints || o.isLine || o.isSprite)
                {
                    rec.mf = rec.go.AddComponent<U.MeshFilter>();
                    rec.mr = rec.go.AddComponent<U.MeshRenderer>();
                }
                if (o is THREE.DirectionalLight || o is THREE.PointLight) rec.light = rec.go.AddComponent<U.Light>();
                _recs[o] = rec; o.syncRec = rec;
                o.unityGO = rec.go;
            }
            if (rec.tr == null) rec.tr = rec.go.transform;
            if (rec.par != parentTr) { rec.tr.SetParent(parentTr, false); rec.par = parentTr; }
            if (rec.seen != _frame) { rec.seen = _frame; _seenN++; }
            return rec;
        }

        static bool Bad(U.Quaternion q) { return float.IsNaN(q.x) || float.IsNaN(q.y) || float.IsNaN(q.z) || float.IsNaN(q.w); }

        static void Apply(THREE.Object3D o, Rec rec)
        {
            if (o.onBeforeRender != null && o.visible)
            {
                try
                {
                    var T = Tour.T;
                    o.onBeforeRender(T?.sceneEl?.renderer, T?.sceneEl?.scene, T?.sceneEl?.camera, o.geometry, o.material, null);
                }
                catch (Exception e) { U.Debug.LogException(e); }
            }
            // a kisütés nem rajzolt eredetije (31. réteg, gyerek nélkül): helyzetét nem kell átírni
            if (o.layers != null && (o.layers.mask & 7) == 0 && o.children.Count == 0 && !(o is THREE.InstancedMesh) && rec.mr != null)
            {
                if (!rec.active) { rec.go.SetActive(true); rec.active = true; }
                if (!rec.hasR || rec.lEn) { rec.mr.enabled = false; rec.lEn = false; rec.hasR = true; }
                return;
            }
            var t = rec.tr;
            U.Vector3 np, ns; U.Quaternion nr;
            if (o.matrixAutoUpdate && rec.hasT && rec.mVer == o.matrixVer) { np = rec.lp; nr = rec.lr; ns = rec.ls; /* változatlan helyzet */ }
            else if (o.matrixAutoUpdate)
            {
                rec.mVer = o.matrixVer;
                o.SyncRot();
                np = Coord.ToUnityPos(o.position); nr = Coord.ToUnityRot(o.quaternion); ns = Coord.ToUnityScale(o.scale);
            }
            else
            {
                o.matrix.decompose(_p, _q, _s);
                np = Coord.ToUnityPos(_p); nr = Coord.ToUnityRot(_q); ns = Coord.ToUnityScale(_s);
            }
            if (!rec.hasT || np != rec.lp) { t.localPosition = np; rec.lp = np; }
            if (!Bad(nr) && (!rec.hasT || nr != rec.lr)) { t.localRotation = nr; rec.lr = nr; }
            if (!rec.hasT || ns != rec.ls) { t.localScale = ns; rec.ls = ns; }
            rec.hasT = true;
            if (!rec.active) { rec.go.SetActive(true); rec.active = true; }

            if (rec.mr != null) ApplyRenderer(o, rec);
            if (rec.light != null) ApplyLight(o, rec);
        }

        static void ApplyRenderer(THREE.Object3D o, Rec rec)
        {
            var mat = o.material;
            if (o.isSprite)
            {
                rec.mf.sharedMesh = Quad();
                var cam = U.Camera.main;
                // BR2-TODO: XR-ben szemenként kellene; itt a fej-kamera felé fordul. A SpriteMaterial.rotation és center nincs alkalmazva.
                if (cam != null) rec.go.transform.rotation = cam.transform.rotation;
            }
            else if (o.geometry != null && !(o.layers != null && (o.layers.mask & 7) == 0 && !(o is THREE.InstancedMesh)))
            {
                var topo = o.isPoints ? U.MeshTopology.Points : o.isLineSegments ? U.MeshTopology.Lines : o.isLine ? U.MeshTopology.LineStrip : U.MeshTopology.Triangles;
                _sw2.Restart(); long g0 = GC.GetTotalMemory(false);
                var gm = GeoMesh(o.geometry, topo, o.type == "LineLoop");
                tGeo += _sw2.Elapsed.TotalMilliseconds; { long d = GC.GetTotalMemory(false) - g0; if (d > 0) aGeo += d; }
                bool big = !o.frustumCulled;
                if (gm != rec.lMesh) { rec.mf.sharedMesh = gm; rec.lMesh = gm; rec.lBig = false; }
                if (big && gm != null && (!rec.lBig || gm.bounds.size.x < 1e5f)) { gm.bounds = new U.Bounds(U.Vector3.zero, U.Vector3.one * 1e6f); rec.lBig = true; }
            }
            if (o.layers != null && (o.layers.mask & 7) == 0 && !(o is THREE.InstancedMesh))
            {
                // a kisütés eredetije (31. réteg): nem rajzoljuk, anyagot/geometriát sem frissítünk hozzá
                if (!rec.hasR || rec.lEn) { rec.mr.enabled = false; rec.lEn = false; rec.hasR = true; }
                return;
            }
            _sw2.Restart(); long m0 = GC.GetTotalMemory(false);
            var um = UMat(mat);
            tMat += _sw2.Elapsed.TotalMilliseconds; { long d = GC.GetTotalMemory(false) - m0; if (d > 0) aMat += d; }
            // Egyetlen anyag + csoportokra (groups) bontott geometria (pl. BoxGeometry 6 lapja): a three.js ilyenkor
            // a teljes geometriát rajzolja – itt minden részhálóra ugyanaz az anyag kerül.
            int subs = rec.lMesh != null ? rec.lMesh.subMeshCount : 1;
            if (um != rec.lMat || subs != rec.lSubs)
            {
                if (subs > 1 && um != null) { var arr = new U.Material[subs]; for (int i = 0; i < subs; i++) arr[i] = um; rec.mr.sharedMaterials = arr; }
                else rec.mr.sharedMaterial = um;
                rec.lMat = um; rec.lSubs = subs;
            }
            bool cast = o.castShadow, recv = o.receiveShadow; int ord = o.renderOrder;
            if (!rec.hasR || cast != rec.lCast) { rec.mr.shadowCastingMode = cast ? U.Rendering.ShadowCastingMode.On : U.Rendering.ShadowCastingMode.Off; rec.lCast = cast; }
            if (!rec.hasR || recv != rec.lRecv) { rec.mr.receiveShadows = recv; rec.lRecv = recv; }
            if (!rec.hasR || ord != rec.lOrder) { rec.mr.sortingOrder = ord; rec.lOrder = ord; }
            bool en;
            // three.js: csak az a háló rajzolódik, amelynek rétege a kameráéval (0; XR-ben 1–2 a szemeké) közös – a kisütés (05k) az
            // összeolvasztott eredetiket a 31. rétegre teszi, hogy NE rajzolódjanak (2026-12-16: ezt eddig figyelmen kívül hagytuk → dupla rajz)
            bool layerOk = o.layers == null || (o.layers.mask & 7) != 0;
            if (o is THREE.InstancedMesh im)
            {
                en = false;
                _sw2.Restart();
                if (layerOk && um != null && rec.lMesh != null && (mat == null || mat.visible)) DrawInstanced(im, rec, um);
                tInst += _sw2.Elapsed.TotalMilliseconds;
            }
            else en = layerOk && (mat == null || mat.visible) && !BR2Kapcsolok.Rejtett(um);
            if (en) dbgRajz++;
            if (!rec.hasR || en != rec.lEn) { rec.mr.enabled = en; rec.lEn = en; }
            rec.hasR = true;
        }

        public static int dbgInstDraws;
        static void DrawInstanced(THREE.InstancedMesh im, Rec rec, U.Material um)
        {
            // BR2-TODO: instanceColor még nincs átadva a shadernek.
            if (!um.enableInstancing) um.enableInstancing = true;
            var ia = im.instanceMatrix; var arr = ia?.array;
            if (arr == null) return;
            int cnt = Math.Min(im.count, arr.Length / 16);
            var pm = rec.tr != null ? rec.tr.localToWorldMatrix : rec.go.transform.localToWorldMatrix;
            var rp = new U.RenderParams(um)
            {
                shadowCastingMode = im.castShadow ? U.Rendering.ShadowCastingMode.On : U.Rendering.ShadowCastingMode.Off,
                receiveShadows = im.receiveShadow,
                layer = rec.go.layer
            };
            var mesh = rec.mf.sharedMesh;
            // 2026-12-16: a szemüveg egymenetes sztereójában („single pass instanced”) a shader a példány-sorszám alsó bitjéből
            // választ szemet, a többiből adatot (i>>1). Ezért szemüvegben kétszer annyi példányt kérünk, mint ahány mátrix van:
            // a 0..2N-1 sorszámok mindkét szemre a 0..N-1 adatot olvassák.
            bool xr = XrBackend.Presenting;
            int chunk = xr ? 511 : 1023;
            // gyorsítótár: a mátrixtömböt csak akkor számoljuk újra, ha a példányok, a darabszám vagy a szülő helyzete változott
            if (rec.instChunks == null || rec.instVer != ia.version || rec.instCnt != cnt || rec.instPm != pm || rec.instChunk != chunk)
            {
                int nCh = (cnt + chunk - 1) / chunk;
                if (rec.instChunks == null || rec.instChunks.Length < nCh) { var old = rec.instChunks; rec.instChunks = new U.Matrix4x4[nCh][]; if (old != null) Array.Copy(old, rec.instChunks, old.Length); }
                for (int c = 0; c < nCh; c++)
                {
                    if (rec.instChunks[c] == null) rec.instChunks[c] = new U.Matrix4x4[1023];
                    var dst = rec.instChunks[c]; int i0 = c * chunk, n = Math.Min(chunk, cnt - i0);
                    for (int j = 0; j < n; j++) { _im.fromArray(arr, (i0 + j) * 16); dst[j] = pm * Coord.ToUnityMatrix(_im); }
                }
                rec.instVer = ia.version; rec.instCnt = cnt; rec.instPm = pm; rec.instChunk = chunk;
            }
            int nC = (cnt + chunk - 1) / chunk;
            for (int c = 0; c < nC; c++)
            {
                int n = Math.Min(chunk, cnt - c * chunk); if (n <= 0) break;
                for (int sm = 0; sm < mesh.subMeshCount; sm++) U.Graphics.RenderMeshInstanced(rp, mesh, sm, rec.instChunks[c], xr ? n * 2 : n);
            }
            dbgInstDraws += cnt;
        }

        static void ApplyLight(THREE.Object3D o, Rec rec)
        {
            var L = rec.light;
            var tl = (THREE.Light)o;
            L.color = Coord.ToUnityColor(tl.color).gamma;
            // BR2-TODO: a three.js fizikai egységei (cd, lux, decay) közelítve: az intenzitás közvetlenül.
            L.intensity = (float)tl.intensity;
            L.shadows = o.castShadow ? U.LightShadows.Soft : U.LightShadows.None;
            if (o is THREE.DirectionalLight dl)
            {
                L.type = U.LightType.Directional;
                if (dl.target != null)
                {
                    dl.target.updateMatrixWorld();
                    o.getWorldPosition(_w1);
                    dl.target.getWorldPosition(_w2);
                    _w2.sub(_w1);
                    if (_w2.lengthSq() > 0) rec.go.transform.rotation = worldRoot.rotation * U.Quaternion.LookRotation(Coord.ToUnityDir(_w2));
                }
            }
            else if (o is THREE.PointLight pl)
            {
                L.type = U.LightType.Point;
                L.range = pl.distance > 0 ? (float)pl.distance : 1000f;
            }
        }

        static void Env(THREE.Scene scene)
        {
            var f = scene.fog;
            U.RenderSettings.fog = f != null;
            if (f != null)
            {
                U.RenderSettings.fogColor = Coord.ToUnityColor(f.color).gamma;
                if (f is THREE.Fog lf)
                {
                    U.RenderSettings.fogMode = U.FogMode.Linear;
                    U.RenderSettings.fogStartDistance = (float)lf.near;
                    U.RenderSettings.fogEndDistance = (float)lf.far;
                }
                else if (f is THREE.FogExp2 ef)
                {
                    U.RenderSettings.fogMode = U.FogMode.ExponentialSquared;
                    U.RenderSettings.fogDensity = (float)ef.density;
                }
            }
            var cam = U.Camera.main;
            if (cam != null && scene.background is THREE.Color bc)
            {
                cam.clearFlags = U.CameraClearFlags.SolidColor;
                cam.backgroundColor = Coord.ToUnityColor(bc, 1).gamma;
            }
            // BR2-TODO: Texture-háttér (égbolt-kép) itt nincs kezelve.

            double ar = 0, ag = 0, ab = 0, sr = 0, sg = 0, sb = 0, gr = 0, gg = 0, gb = 0;
            bool hemi = false;
            scene.traverseVisible(o =>
            {
                if (o is THREE.AmbientLight al) { ar += al.color.r * al.intensity; ag += al.color.g * al.intensity; ab += al.color.b * al.intensity; }
                else if (o is THREE.HemisphereLight hl)
                {
                    hemi = true;
                    sr += hl.color.r * hl.intensity; sg += hl.color.g * hl.intensity; sb += hl.color.b * hl.intensity;
                    if (hl.groundColor != null) { gr += hl.groundColor.r * hl.intensity; gg += hl.groundColor.g * hl.intensity; gb += hl.groundColor.b * hl.intensity; }
                }
            });
            if (hemi)
            {
                U.RenderSettings.ambientMode = U.Rendering.AmbientMode.Trilight;
                U.RenderSettings.ambientSkyColor = new U.Color((float)(sr + ar), (float)(sg + ag), (float)(sb + ab)).gamma;
                U.RenderSettings.ambientEquatorColor = new U.Color((float)((sr + gr) / 2 + ar), (float)((sg + gg) / 2 + ag), (float)((sb + gb) / 2 + ab)).gamma;
                U.RenderSettings.ambientGroundColor = new U.Color((float)(gr + ar), (float)(gg + ag), (float)(gb + ab)).gamma;
            }
            else
            {
                U.RenderSettings.ambientMode = U.Rendering.AmbientMode.Flat;
                U.RenderSettings.ambientLight = new U.Color((float)ar, (float)ag, (float)ab).gamma;
            }
        }

        /// Szerkezeti aláírás: minden, ami a háló felépítését érinti – a helyzet/normál/szín tömbök TARTALMÁT (verzióját) nem.
        static long Sig(THREE.BufferGeometry g, U.MeshTopology topo, bool loop)
        {
            unchecked
            {
                long h = (long)topo * 31 + (loop ? 7 : 3);
                foreach (var kv in g.attributes)
                {
                    var a = kv.Value; if (a == null) continue;
                    bool dyn = ReferenceEquals(a, g.attributes.position) || ReferenceEquals(a, g.attributes.normal) || ReferenceEquals(a, g.attributes.color);
                    h = h * 1000003 + (dyn ? 0 : a.version * 7) + a.array.Length;
                    h = h * 1000003 + System.Runtime.CompilerServices.RuntimeHelpers.GetHashCode(a);
                }
                if (g.index != null) h = h * 1000003 + g.index.version * 13 + g.index.array.Length + System.Runtime.CompilerServices.RuntimeHelpers.GetHashCode(g.index);
                h = h * 1000003 + g.drawRange.start; h = h * 1000003 + g.drawRange.count;
                foreach (var gr in g.groups) h = (h * 1000003 + gr.start) * 31 + gr.count;
                return h;
            }
        }
        static long DynVer(THREE.BufferGeometry g)
        {
            var at = g.attributes; long v = 0;
            unchecked { if (at.position != null) v += at.position.version; if (at.normal != null) v += (long)at.normal.version * 7919; if (at.color != null) v += (long)at.color.version * 104729; }
            return v;
        }

        sealed class DynCache { public U.Vector3[] v, n; public U.Color[] c; }
        /// Csak a helyzet/normál/szín frissítése, újrahasznosított tömbökkel (mozgó vitorla, zászló – 2026-12-16).
        static bool UpdateDyn(THREE.BufferGeometry g, U.Mesh m)
        {
            var at = g.attributes; var pos = at.position; if (pos == null) return false;
            int n = pos.count; if (m.vertexCount != n) return false;
            var dc = g.syncCache as DynCache; if (dc == null) { dc = new DynCache(); g.syncCache = dc; }
            if (dc.v == null || dc.v.Length != n) dc.v = new U.Vector3[n];
            for (int i = 0; i < n; i++) dc.v[i] = new U.Vector3((float)pos.getX(i), (float)pos.getY(i), pos.itemSize > 2 ? (float)-pos.getZ(i) : 0f);
            m.SetVertices(dc.v);
            var nr = at.normal;
            if (nr != null && nr.count >= n)
            {
                if (dc.n == null || dc.n.Length != n) dc.n = new U.Vector3[n];
                for (int i = 0; i < n; i++) dc.n[i] = new U.Vector3((float)nr.getX(i), (float)nr.getY(i), (float)-nr.getZ(i));
                m.SetNormals(dc.n);
            }
            var cl = at.color;
            if (cl != null && cl.count >= n)
            {
                if (dc.c == null || dc.c.Length != n) dc.c = new U.Color[n];
                float k = (cl.normalized && cl.itemType == "Uint8") ? 1f / 255f : (cl.normalized && cl.itemType == "Uint16") ? 1f / 65535f : 1f;
                for (int i = 0; i < n; i++) dc.c[i] = new U.Color((float)cl.getX(i) * k, (float)cl.getY(i) * k, (float)cl.getZ(i) * k, cl.itemSize > 3 ? (float)cl.getW(i) * k : 1f);
                m.SetColors(dc.c);
            }
            m.RecalculateBounds();
            return true;
        }

        static readonly Dictionary<THREE.BufferGeometry, int> _geoFrame = new Dictionary<THREE.BufferGeometry, int>();
        static U.Mesh GeoMesh(THREE.BufferGeometry g, U.MeshTopology topo, bool loop)
        {
            // képkockánként geometriánként egyszer (sok háló osztozik ugyanazon a geometrián)
            if (g.unityMesh != null && g.syncFrame == _frame) return g.unityMesh;
            g.syncFrame = _frame;
            if (g.unityMesh == null) { g.unityMesh = new U.Mesh { name = string.IsNullOrEmpty(g.name) ? g.type : g.name }; g.syncSig = long.MinValue; }
            // a régóta változatlan geometriát csak minden 8. képkockában ellenőrizzük (a változók – vitorla, zászló – minden képkockában)
            if (g.syncStable > 30 && ((_frame + g.id) & 7) != 0) return g.unityMesh;
            long s = Sig(g, topo, loop), dv = DynVer(g);
            if (g.syncSig != s || (g.syncDyn != dv && (topo == U.MeshTopology.Points || !UpdateDyn(g, g.unityMesh))))
            {
                dbgFullN++; dbgFullV += g.attributes.position != null ? g.attributes.position.count : 0;
                if (dbgNevek.Count < 12) dbgNevek.Add((string.IsNullOrEmpty(g.name) ? g.type : g.name) + ":" + (g.attributes.position != null ? g.attributes.position.count : 0));
                Coord.ToUnityMesh(g, g.unityMesh, topo, loop);
                g.syncSig = s; g.syncDyn = dv; g.syncStable = 0;
            }
            else if (g.syncDyn != dv) { g.syncDyn = dv; g.syncStable = 0; dbgDynN++; dbgDynV += g.attributes.position != null ? g.attributes.position.count : 0; if (dbgNevek.Count < 12) dbgNevek.Add("d:" + (string.IsNullOrEmpty(g.name) ? g.type : g.name) + ":" + g.attributes.position.count); }
            else if (g.syncStable < 1000) g.syncStable++;
            return g.unityMesh;
        }

        static U.Material UMat(THREE.Material mat)
        {
            if (mat == null) return null;
            // A teljes leképezés (textúrák, átlátszóság, oldalak, csúcsszínek) – képkockánként egyszer fut.
            try { var full = mat.SyncUnity(); if (full != null) return full; }
            catch (System.Exception e) { ThreeUtil.WarnOnce("umat:" + mat.id, "BR2: anyag-leképezés hiba (" + mat.type + "): " + e.Message); }
            var um = mat.unityMaterial;
            if (um == null)
            {
                // Tartalék, ha az anyagréteg még nem építette fel. BR2-TODO: a teljes leképezés a ThreeMaterial dolga.
                bool lit = mat.isMeshStandardMaterial || mat.isMeshLambertMaterial || mat.isMeshPhongMaterial;
                var sh = U.Shader.Find(lit ? "Universal Render Pipeline/Lit" : "Universal Render Pipeline/Unlit");
                if (sh == null) return null;
                um = new U.Material(sh) { name = mat.type };
                if (mat.color != null) um.SetColor("_BaseColor", Coord.ToUnityColor(mat.color, mat.opacity).gamma);
                mat.unityMaterial = um;
            }
            return um;
        }

        static U.Mesh Quad()
        {
            if (_quad != null) return _quad;
            _quad = new U.Mesh { name = "BR2SpriteQuad" };
            _quad.vertices = new[] { new U.Vector3(-.5f, -.5f, 0), new U.Vector3(-.5f, .5f, 0), new U.Vector3(.5f, .5f, 0), new U.Vector3(.5f, -.5f, 0) };
            _quad.uv = new[] { new U.Vector2(0, 0), new U.Vector2(0, 1), new U.Vector2(1, 1), new U.Vector2(1, 0) };
            _quad.normals = new[] { U.Vector3.back, U.Vector3.back, U.Vector3.back, U.Vector3.back };
            _quad.triangles = new[] { 0, 1, 2, 0, 2, 3 };
            _quad.RecalculateBounds();
            return _quad;
        }
    }
}
