// FILE: Assets/BR2/Three/ThreeCore.Render.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: rajzolható különleges objektumok, fények és kamerák (three.js r16x).
// InstancedMesh, Points, Line, LineSegments, LineLoop, Sprite, LightShadow, Light, PointLight, DirectionalLight,
// AmbientLight, HemisphereLight, Camera, PerspectiveCamera, OrthographicCamera, ArrayCamera.
// A raycast-szabályok a three.js algoritmusait követik (three.js-koordinátákban; Unity-átváltás csak a Coord-ban).
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        // ================================================================== belső raycast-segédek
        internal static class RenderRay
        {
            /// raycaster.params[kind].threshold (hiányzó → 1, mint a three.js alapértéke).
            internal static double Threshold(Raycaster rc, string kind)
            {
                if (rc == null || rc.@params == null) return 1;
                var o = rc.@params[kind] as JsObj;
                if (o == null) return 1;
                double t = o.num("threshold", 1);
                return double.IsNaN(t) ? 1 : t;
            }

            static readonly Vector3 _segCenter = new Vector3(), _segDir = new Vector3(), _diff = new Vector3();

            /// Ray.distanceSqToSegment – a three.js képletével.
            internal static double DistanceSqToSegment(Ray ray, Vector3 v0, Vector3 v1, Vector3 pointOnRay, Vector3 pointOnSegment)
            {
                _segCenter.copy(v0).add(v1).multiplyScalar(0.5);
                _segDir.copy(v1).sub(v0).normalize();
                _diff.copy(ray.origin).sub(_segCenter);
                double segExtent = v0.distanceTo(v1) * 0.5;
                double a01 = -ray.direction.dot(_segDir);
                double b0 = _diff.dot(ray.direction);
                double b1 = -_diff.dot(_segDir);
                double c = _diff.lengthSq();
                double det = Math.Abs(1 - a01 * a01);
                double s0, s1, sqrDist, extDet;
                if (det > 0)
                {
                    s0 = a01 * b1 - b0;
                    s1 = a01 * b0 - b1;
                    extDet = segExtent * det;
                    if (s0 >= 0)
                    {
                        if (s1 >= -extDet)
                        {
                            if (s1 <= extDet)
                            {
                                double invDet = 1 / det;
                                s0 *= invDet; s1 *= invDet;
                                sqrDist = s0 * (s0 + a01 * s1 + 2 * b0) + s1 * (a01 * s0 + s1 + 2 * b1) + c;
                            }
                            else
                            {
                                s1 = segExtent;
                                s0 = Math.Max(0, -(a01 * s1 + b0));
                                sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
                            }
                        }
                        else
                        {
                            s1 = -segExtent;
                            s0 = Math.Max(0, -(a01 * s1 + b0));
                            sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
                        }
                    }
                    else
                    {
                        if (s1 <= -extDet)
                        {
                            s0 = Math.Max(0, -(-a01 * segExtent + b0));
                            s1 = (s0 > 0) ? -segExtent : Math.Min(Math.Max(-segExtent, -b1), segExtent);
                            sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
                        }
                        else if (s1 <= extDet)
                        {
                            s0 = 0;
                            s1 = Math.Min(Math.Max(-segExtent, -b1), segExtent);
                            sqrDist = s1 * (s1 + 2 * b1) + c;
                        }
                        else
                        {
                            s0 = Math.Max(0, -(a01 * segExtent + b0));
                            s1 = (s0 > 0) ? segExtent : Math.Min(Math.Max(-segExtent, -b1), segExtent);
                            sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
                        }
                    }
                }
                else
                {
                    s1 = (a01 > 0) ? -segExtent : segExtent;
                    s0 = Math.Max(0, -(a01 * s1 + b0));
                    sqrDist = -s0 * s0 + s1 * (s1 + 2 * b1) + c;
                }
                if (pointOnRay != null) pointOnRay.copy(ray.origin).addScaledVector(ray.direction, s0);
                if (pointOnSegment != null) pointOnSegment.copy(_segCenter).addScaledVector(_segDir, s1);
                return sqrDist;
            }

            /// drawRange-vég túlcsordulás nélkül.
            internal static int End(int total, DrawRange dr)
            {
                long e = (long)dr.start + dr.count;
                return (int)Math.Min(total, e);
            }
        }

        // ================================================================== InstancedMesh
        /// THREE.InstancedMesh – Unity: Graphics.RenderMeshInstanced (vagy példányonkénti GameObject); a count változtatható.
        public class InstancedMesh : Mesh
        {
            static Mesh _mesh;
            static readonly Matrix4 _local = new Matrix4(), _world = new Matrix4();
            static readonly Sphere _sphere = new Sphere();
            static readonly Box3 _box = new Box3();
            static readonly List<Intersection> _hits = new List<Intersection>();

            public InstancedMesh(BufferGeometry geometry, Material material, int count) : base(geometry, material)
            {
                var a = new float[count * 16];
                for (int i = 0; i < count; i++) { int o = i * 16; a[o] = 1; a[o + 5] = 1; a[o + 10] = 1; a[o + 15] = 1; }
                instanceMatrix = new InstancedBufferAttribute(a, 16);
                instanceColor = null;
                this.count = count;
                boundingBox = null;
                boundingSphere = null;
                frustumCulled = false;
            }
            public override string type => "InstancedMesh";
            public override bool isInstancedMesh => true;
            /// A ténylegesen rajzolt példányok száma (≤ a létrehozáskori szám).
            public int count;
            /// 16 float/példány, oszlopfolytonos (three.js-koordinátákban).
            public InstancedBufferAttribute instanceMatrix;
            /// 3 float/példány, null amíg az első setColorAt nem jön.
            public InstancedBufferAttribute instanceColor;
            public Box3 boundingBox;
            public Sphere boundingSphere;

            public void getMatrixAt(int index, Matrix4 target) { target.fromArray(instanceMatrix.array, index * 16); }
            public void setMatrixAt(int index, Matrix4 m) { m.toArray(instanceMatrix.array, index * 16); }
            public void getColorAt(int index, Color target)
            {
                if (instanceColor == null) return;
                var a = instanceColor.array; int o = index * 3;
                target.r = a[o]; target.g = a[o + 1]; target.b = a[o + 2];
            }
            public void setColorAt(int index, Color c)
            {
                if (instanceColor == null)
                {
                    int n = instanceMatrix.array.Length / 16;
                    var arr = new float[n * 3];
                    for (int i = 0; i < arr.Length; i++) arr[i] = 1;
                    instanceColor = new InstancedBufferAttribute(arr, 3);
                }
                var a = instanceColor.array; int o = index * 3;
                a[o] = (float)c.r; a[o + 1] = (float)c.g; a[o + 2] = (float)c.b;
            }
            public void computeBoundingBox()
            {
                if (boundingBox == null) boundingBox = new Box3();
                if (geometry.boundingBox == null) geometry.computeBoundingBox();
                boundingBox.makeEmpty();
                for (int i = 0; i < count; i++)
                {
                    getMatrixAt(i, _local);
                    _box.copy(geometry.boundingBox).applyMatrix4(_local);
                    boundingBox.union(_box);
                }
            }
            public void computeBoundingSphere()
            {
                if (boundingSphere == null) boundingSphere = new Sphere();
                if (geometry.boundingSphere == null) geometry.computeBoundingSphere();
                boundingSphere.makeEmptySafe();
                for (int i = 0; i < count; i++)
                {
                    getMatrixAt(i, _local);
                    _sphere.copy(geometry.boundingSphere).applyMatrix4(_local);
                    boundingSphere.union(_sphere);
                }
            }
            public void dispose() { dispatchEvent(new JsObj { ["type"] = "dispose" }); }

            public override void raycast(Raycaster raycaster, List<Intersection> intersects)
            {
                if (material == null) return;
                if (_mesh == null) _mesh = new Mesh();
                _mesh.geometry = geometry;
                _mesh.material = material;
                if (boundingSphere == null) computeBoundingSphere();
                _sphere.copy(boundingSphere).applyMatrix4(matrixWorld);
                if (!raycaster.ray.intersectsSphere(_sphere)) return;
                for (int i = 0; i < count; i++)
                {
                    getMatrixAt(i, _local);
                    _world.multiplyMatrices(matrixWorld, _local);
                    _mesh.matrixWorld.copy(_world);
                    _mesh.raycast(raycaster, _hits);
                    for (int j = 0; j < _hits.Count; j++)
                    {
                        var h = _hits[j];
                        h.instanceId = i;
                        h.@object = this;
                        intersects.Add(h);
                    }
                    _hits.Clear();
                }
            }

            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var s = source as InstancedMesh;
                if (s != null)
                {
                    instanceMatrix = new InstancedBufferAttribute((float[])s.instanceMatrix.array.Clone(), 16);
                    instanceColor = s.instanceColor != null ? new InstancedBufferAttribute((float[])s.instanceColor.array.Clone(), 3) : null;
                    count = s.count;
                    boundingBox = s.boundingBox != null ? s.boundingBox.clone() : null;
                    boundingSphere = s.boundingSphere != null ? s.boundingSphere.clone() : null;
                }
                return this;
            }
        }

        /// Gömb-ürítő a példány-befoglalóhoz (three.js: makeEmpty → center 0, radius −1).
        internal static Sphere makeEmptySafe(this Sphere s) { s.center.set(0, 0, 0); s.radius = -1; return s; }

        // ================================================================== Points
        /// THREE.Points – Unity: saját pont-shader (négyzet-sprite csúcsonként, size/sizeAttenuation a three.js képletével).
        public class Points : Object3D
        {
            static readonly Matrix4 _inv = new Matrix4();
            static readonly Ray _ray = new Ray();
            static readonly Sphere _sphere = new Sphere();
            static readonly Vector3 _pos = new Vector3();

            public Points(BufferGeometry geometry = null, Material material = null)
            {
                this.geometry = geometry ?? new BufferGeometry();
                this.material = material ?? new PointsMaterial();
            }
            public override string type => "Points";
            public override bool isPoints => true;

            public override void raycast(Raycaster raycaster, List<Intersection> intersects)
            {
                var g = geometry;
                double threshold = RenderRay.Threshold(raycaster, "Points");
                if (g.boundingSphere == null) g.computeBoundingSphere();
                _sphere.copy(g.boundingSphere).applyMatrix4(matrixWorld);
                _sphere.radius += threshold;
                if (!raycaster.ray.intersectsSphere(_sphere)) return;
                _inv.copy(matrixWorld).invert();
                _ray.copy(raycaster.ray).applyMatrix4(_inv);
                double localThreshold = threshold / ((scale.x + scale.y + scale.z) / 3);
                double localThresholdSq = localThreshold * localThreshold;
                var index = g.index;
                var position = g.attributes.position;
                if (position == null) return;
                if (index != null)
                {
                    int start = Math.Max(0, g.drawRange.start);
                    int end = RenderRay.End(index.count, g.drawRange);
                    for (int i = start; i < end; i++)
                    {
                        int a = (int)index.getX(i);
                        _pos.fromBufferAttribute(position, a);
                        TestPoint(_pos, a, localThresholdSq, raycaster, intersects);
                    }
                }
                else
                {
                    int start = Math.Max(0, g.drawRange.start);
                    int end = RenderRay.End(position.count, g.drawRange);
                    for (int i = start; i < end; i++)
                    {
                        _pos.fromBufferAttribute(position, i);
                        TestPoint(_pos, i, localThresholdSq, raycaster, intersects);
                    }
                }
            }

            void TestPoint(Vector3 point, int index, double localThresholdSq, Raycaster raycaster, List<Intersection> intersects)
            {
                double rayPointDistanceSq = _ray.distanceSqToPoint(point);
                if (rayPointDistanceSq < localThresholdSq)
                {
                    var intersectPoint = new Vector3();
                    _ray.closestPointToPoint(point, intersectPoint);
                    intersectPoint.applyMatrix4(matrixWorld);
                    double distance = raycaster.ray.origin.distanceTo(intersectPoint);
                    if (distance < raycaster.near || distance > raycaster.far) return;
                    intersects.Add(new Intersection
                    {
                        distance = distance,
                        distanceToRay = Math.Sqrt(rayPointDistanceSq),
                        point = intersectPoint,
                        index = index,
                        face = null,
                        @object = this
                    });
                }
            }

            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                material = source.material;
                geometry = source.geometry;
                return this;
            }
        }

        // ================================================================== Line, LineSegments, LineLoop
        /// THREE.Line – Unity: MeshTopology.LineStrip (1 px vastag, mint a WebGL).
        public class Line : Object3D
        {
            static readonly Matrix4 _inv = new Matrix4();
            static readonly Ray _ray = new Ray();
            static readonly Sphere _sphere = new Sphere();
            static readonly Vector3 _ls = new Vector3(), _le = new Vector3(), _ir = new Vector3(), _is = new Vector3();

            public Line(BufferGeometry geometry = null, Material material = null)
            {
                this.geometry = geometry ?? new BufferGeometry();
                this.material = material ?? new LineBasicMaterial();
            }
            public override string type => "Line";
            public override bool isLine => true;

            public Line computeLineDistances()
            {
                var g = geometry;
                if (g.index != null)
                {
                    UnityEngine.Debug.LogWarning("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
                    return this;
                }
                var pos = g.attributes.position;
                if (pos == null) return this;
                var d = new float[pos.count];
                var a = new Vector3(); var b = new Vector3();
                if (isLineSegments)
                {
                    for (int i = 0; i + 1 < pos.count; i += 2)
                    {
                        a.fromBufferAttribute(pos, i); b.fromBufferAttribute(pos, i + 1);
                        d[i] = i == 0 ? 0 : d[i - 1];
                        d[i + 1] = (float)(d[i] + a.distanceTo(b));
                    }
                }
                else
                {
                    double acc = 0;
                    if (pos.count > 0) d[0] = 0;
                    for (int i = 1; i < pos.count; i++)
                    {
                        a.fromBufferAttribute(pos, i - 1); b.fromBufferAttribute(pos, i);
                        acc = d[i - 1] + a.distanceTo(b);
                        d[i] = (float)acc;
                    }
                }
                g.setAttribute("lineDistance", new Float32BufferAttribute(d, 1));
                return this;
            }

            public override void raycast(Raycaster raycaster, List<Intersection> intersects)
            {
                var g = geometry;
                double threshold = RenderRay.Threshold(raycaster, "Line");
                if (g.boundingSphere == null) g.computeBoundingSphere();
                _sphere.copy(g.boundingSphere).applyMatrix4(matrixWorld);
                _sphere.radius += threshold;
                if (!raycaster.ray.intersectsSphere(_sphere)) return;
                _inv.copy(matrixWorld).invert();
                _ray.copy(raycaster.ray).applyMatrix4(_inv);
                double localThreshold = threshold / ((scale.x + scale.y + scale.z) / 3);
                double localThresholdSq = localThreshold * localThreshold;
                int step = isLineSegments ? 2 : 1;
                bool loop = this is LineLoop;
                var index = g.index;
                var position = g.attributes.position;
                if (position == null) return;
                if (index != null)
                {
                    int start = Math.Max(0, g.drawRange.start);
                    int end = RenderRay.End(index.count, g.drawRange);
                    for (int i = start, l = end - 1; i < l; i += step)
                    {
                        var h = Check(raycaster, localThresholdSq, (int)index.getX(i), (int)index.getX(i + 1));
                        if (h != null) intersects.Add(h);
                    }
                    if (loop && end > start)
                    {
                        var h = Check(raycaster, localThresholdSq, (int)index.getX(end - 1), (int)index.getX(start));
                        if (h != null) intersects.Add(h);
                    }
                }
                else
                {
                    int start = Math.Max(0, g.drawRange.start);
                    int end = RenderRay.End(position.count, g.drawRange);
                    for (int i = start, l = end - 1; i < l; i += step)
                    {
                        var h = Check(raycaster, localThresholdSq, i, i + 1);
                        if (h != null) intersects.Add(h);
                    }
                    if (loop && end > start)
                    {
                        var h = Check(raycaster, localThresholdSq, end - 1, start);
                        if (h != null) intersects.Add(h);
                    }
                }
            }

            Intersection Check(Raycaster raycaster, double thresholdSq, int a, int b)
            {
                var pos = geometry.attributes.position;
                _ls.fromBufferAttribute(pos, a);
                _le.fromBufferAttribute(pos, b);
                double distSq = RenderRay.DistanceSqToSegment(_ray, _ls, _le, _ir, _is);
                if (distSq > thresholdSq) return null;
                _ir.applyMatrix4(matrixWorld);
                double distance = raycaster.ray.origin.distanceTo(_ir);
                if (distance < raycaster.near || distance > raycaster.far) return null;
                return new Intersection
                {
                    distance = distance,
                    point = _is.clone().applyMatrix4(matrixWorld),
                    index = a,
                    face = null,
                    faceIndex = null,
                    @object = this
                };
            }

            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                material = source.material;
                geometry = source.geometry;
                return this;
            }
        }

        /// THREE.LineSegments – MeshTopology.Lines.
        public class LineSegments : Line
        {
            public LineSegments(BufferGeometry geometry = null, Material material = null) : base(geometry, material) { }
            public override string type => "LineSegments";
            public override bool isLineSegments => true;
        }

        /// THREE.LineLoop.
        public class LineLoop : Line
        {
            public LineLoop(BufferGeometry geometry = null, Material material = null) : base(geometry, material) { }
            public override string type => "LineLoop";
        }

        // ================================================================== Sprite
        /// THREE.Sprite – mindig a kamera felé néz (XR-ben szemenként), center (0.5, 0.5).
        public class Sprite : Object3D
        {
            static BufferGeometry _geometry;
            static readonly Vector3 _ip = new Vector3(), _ws = new Vector3(), _mv = new Vector3();
            static readonly Vector3 _vA = new Vector3(), _vB = new Vector3(), _vC = new Vector3();
            static readonly Matrix4 _mvm = new Matrix4(), _vw = new Matrix4();

            public Sprite(Material material = null)
            {
                if (_geometry == null)
                {
                    _geometry = new BufferGeometry();
                    _geometry.setIndex(new List<int> { 0, 1, 2, 0, 2, 3 });
                    _geometry.setAttribute("position", new Float32BufferAttribute(new float[] { -0.5f, -0.5f, 0, 0.5f, -0.5f, 0, 0.5f, 0.5f, 0, -0.5f, 0.5f, 0 }, 3));
                    _geometry.setAttribute("uv", new Float32BufferAttribute(new float[] { 0, 0, 1, 0, 1, 1, 0, 1 }, 2));
                }
                geometry = _geometry;
                this.material = material ?? new SpriteMaterial();
                center = new Vector2(0.5, 0.5);
            }
            public override string type => "Sprite";
            public override bool isSprite => true;
            public Vector2 center;

            public override void raycast(Raycaster raycaster, List<Intersection> intersects)
            {
                if (raycaster.camera == null)
                {
                    UnityEngine.Debug.LogError("THREE.Sprite: \"Raycaster.camera\" needs to be set in order to raycast against sprites.");
                    return;
                }
                _ws.setFromMatrixScale(matrixWorld);
                _vw.copy(raycaster.camera.matrixWorld);
                _mvm.multiplyMatrices(raycaster.camera.matrixWorldInverse, matrixWorld);
                _mv.setFromMatrixPosition(_mvm);
                if (raycaster.camera is PerspectiveCamera && material != null && material.sizeAttenuation == false)
                    _ws.multiplyScalar(-_mv.z);
                double rotation = material != null ? material.rotation : 0;
                bool rot = rotation != 0;
                double s = 0, c = 0;
                if (rot) { c = Math.Cos(rotation); s = Math.Sin(rotation); }

                Transform(_vA.set(-0.5, -0.5, 0), rot, s, c);
                Transform(_vB.set(0.5, -0.5, 0), rot, s, c);
                Transform(_vC.set(0.5, 0.5, 0), rot, s, c);
                Vector2 uvA = new Vector2(0, 0), uvB = new Vector2(1, 0), uvC = new Vector2(1, 1);

                var hit = raycaster.ray.intersectTriangle(_vA, _vB, _vC, false, _ip);
                if (hit == null)
                {
                    Transform(_vB.set(-0.5, 0.5, 0), rot, s, c);
                    uvB.set(0, 1);
                    hit = raycaster.ray.intersectTriangle(_vA, _vC, _vB, false, _ip);
                    if (hit == null) return;
                    // a második háromszög sorrendje: A, C, D
                    var t = uvB; uvB = uvC; uvC = t;
                    var tv = new Vector3().copy(_vB); _vB.copy(_vC); _vC.copy(tv);
                }
                double distance = raycaster.ray.origin.distanceTo(_ip);
                if (distance < raycaster.near || distance > raycaster.far) return;
                intersects.Add(new Intersection
                {
                    distance = distance,
                    point = _ip.clone(),
                    uv = Bary(_ip, _vA, _vB, _vC, uvA, uvB, uvC),
                    face = null,
                    @object = this
                });
            }

            void Transform(Vector3 v, bool rot, double s, double c)
            {
                double ax = (v.x - center.x + 0.5) * _ws.x;
                double ay = (v.y - center.y + 0.5) * _ws.y;
                double rx = ax, ry = ay;
                if (rot) { rx = c * ax - s * ay; ry = s * ax + c * ay; }
                v.copy(_mv);
                v.x += rx; v.y += ry;
                v.applyMatrix4(_vw);
            }

            static Vector2 Bary(Vector3 p, Vector3 a, Vector3 b, Vector3 c, Vector2 ua, Vector2 ub, Vector2 uc)
            {
                var v0 = new Vector3().subVectors(c, a);
                var v1 = new Vector3().subVectors(b, a);
                var v2 = new Vector3().subVectors(p, a);
                double d00 = v0.dot(v0), d01 = v0.dot(v1), d02 = v0.dot(v2), d11 = v1.dot(v1), d12 = v1.dot(v2);
                double denom = d00 * d11 - d01 * d01;
                if (denom == 0) return null;
                double inv = 1 / denom;
                double u = (d11 * d02 - d01 * d12) * inv;
                double v = (d00 * d12 - d01 * d02) * inv;
                double wa = 1 - u - v, wb = v, wc = u;
                return new Vector2(ua.x * wa + ub.x * wb + uc.x * wc, ua.y * wa + ub.y * wb + uc.y * wc);
            }

            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var s = source as Sprite;
                if (s != null && s.center != null) center = s.center.clone();
                material = source.material;
                geometry = source.geometry;
                return this;
            }
        }

        // ================================================================== fények
        /// Fényárnyék beállításai.
        public class LightShadow
        {
            public Camera camera;
            public Vector2 mapSize = new Vector2(512, 512);
            public double bias, normalBias, radius = 1, blurSamples = 8;
            public bool autoUpdate = true, needsUpdate;
        }

        /// THREE.Light közös őse.
        public abstract class Light : Object3D
        {
            public Color color;
            public double intensity;
            public override bool isLight => true;
            protected Light(object color, double intensity)
            {
                this.color = color == null ? new Color() : new Color().set(color);
                this.intensity = intensity;
            }
            public virtual void dispose() { }
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var l = source as Light;
                if (l != null) { color.copy(l.color); intensity = l.intensity; }
                return this;
            }
        }

        /// THREE.PointLight(szín, intenzitás, távolság, lecsengés).
        public class PointLight : Light
        {
            public PointLight(object color = null, double intensity = 1, double distance = 0, double decay = 2) : base(color, intensity)
            {
                this.distance = distance;
                this.decay = decay;
                shadow = new LightShadow { camera = new PerspectiveCamera(90, 1, 0.5, 500) };
            }
            public override string type => "PointLight";
            public double distance, decay;
            public double power { get => intensity * 4 * Math.PI; set => intensity = value / (4 * Math.PI); }
            public LightShadow shadow;
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var l = source as PointLight;
                if (l != null) { distance = l.distance; decay = l.decay; }
                return this;
            }
        }

        /// THREE.DirectionalLight – a fény a position → target.position irányba mutat.
        public class DirectionalLight : Light
        {
            public DirectionalLight(object color = null, double intensity = 1) : base(color, intensity)
            {
                position.copy(DEFAULT_UP);
                updateMatrix();
                target = new Object3D();
                shadow = new LightShadow { camera = new OrthographicCamera(-5, 5, 5, -5, 0.5, 500) };
            }
            public override string type => "DirectionalLight";
            public Object3D target;
            public LightShadow shadow;
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var l = source as DirectionalLight;
                if (l != null && l.target != null) target = l.target.clone();
                return this;
            }
        }

        /// THREE.AmbientLight.
        public class AmbientLight : Light
        {
            public AmbientLight(object color = null, double intensity = 1) : base(color, intensity) { }
            public override string type => "AmbientLight";
        }

        /// THREE.HemisphereLight.
        public class HemisphereLight : Light
        {
            public Color groundColor;
            public HemisphereLight(object skyColor = null, object groundColor = null, double intensity = 1) : base(skyColor, intensity)
            {
                position.copy(DEFAULT_UP);
                updateMatrix();
                this.groundColor = groundColor == null ? new Color() : new Color().set(groundColor);
            }
            public override string type => "HemisphereLight";
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var l = source as HemisphereLight;
                if (l != null) groundColor.copy(l.groundColor);
                return this;
            }
        }

        // ================================================================== kamerák
        /// THREE.Camera közös őse.
        public class Camera : Object3D
        {
            public Camera() { }
            public override string type => "Camera";
            public override bool isCamera => true;
            public readonly Matrix4 matrixWorldInverse = new Matrix4();
            public readonly Matrix4 projectionMatrix = new Matrix4();
            public readonly Matrix4 projectionMatrixInverse = new Matrix4();
            public override Vector3 getWorldDirection(Vector3 target = null)
            {
                if (target == null) target = new Vector3();
                updateWorldMatrix(true, false);
                var e = matrixWorld.elements;
                return target.set(-e[8], -e[9], -e[10]).normalize();
            }
            public override void updateMatrixWorld(bool force = false)
            {
                base.updateMatrixWorld(force);
                matrixWorldInverse.copy(matrixWorld).invert();
            }
            public override void updateWorldMatrix(bool updateParents, bool updateChildren)
            {
                base.updateWorldMatrix(updateParents, updateChildren);
                matrixWorldInverse.copy(matrixWorld).invert();
            }
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var c = source as Camera;
                if (c != null)
                {
                    matrixWorldInverse.copy(c.matrixWorldInverse);
                    projectionMatrix.copy(c.projectionMatrix);
                    projectionMatrixInverse.copy(c.projectionMatrixInverse);
                }
                return this;
            }
        }

        /// THREE.PerspectiveCamera (fov függőleges, fokban).
        public class PerspectiveCamera : Camera
        {
            public double fov, aspect, near, far, zoom = 1;
            public PerspectiveCamera(double fov = 50, double aspect = 1, double near = 0.1, double far = 2000)
            {
                this.fov = fov; this.aspect = aspect; this.near = near; this.far = far;
                updateProjectionMatrix();
            }
            public override string type => "PerspectiveCamera";
            public void updateProjectionMatrix()
            {
                double top = near * Math.Tan(MathUtils.DEG2RAD * 0.5 * fov) / zoom;
                double height = 2 * top;
                double width = aspect * height;
                double left = -0.5 * width;
                projectionMatrix.makePerspective(left, left + width, top, top - height, near, far);
                projectionMatrixInverse.copy(projectionMatrix).invert();
            }
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var c = source as PerspectiveCamera;
                if (c != null) { fov = c.fov; aspect = c.aspect; near = c.near; far = c.far; zoom = c.zoom; }
                return this;
            }
        }

        /// THREE.OrthographicCamera.
        public class OrthographicCamera : Camera
        {
            public double left, right, top, bottom, near, far, zoom = 1;
            public OrthographicCamera(double left = -1, double right = 1, double top = 1, double bottom = -1, double near = 0.1, double far = 2000)
            {
                this.left = left; this.right = right; this.top = top; this.bottom = bottom; this.near = near; this.far = far;
                updateProjectionMatrix();
            }
            public override string type => "OrthographicCamera";
            public void updateProjectionMatrix()
            {
                double dx = (right - left) / (2 * zoom);
                double dy = (top - bottom) / (2 * zoom);
                double cx = (right + left) / 2;
                double cy = (top + bottom) / 2;
                projectionMatrix.makeOrthographic(cx - dx, cx + dx, cy + dy, cy - dy, near, far);
                projectionMatrixInverse.copy(projectionMatrix).invert();
            }
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                var c = source as OrthographicCamera;
                if (c != null) { left = c.left; right = c.right; top = c.top; bottom = c.bottom; near = c.near; far = c.far; zoom = c.zoom; }
                return this;
            }
        }

        /// THREE.ArrayCamera – XR-ben a renderer.xr.getCamera(): két szem-kamera, a fő a fej közepe.
        public class ArrayCamera : PerspectiveCamera
        {
            public List<PerspectiveCamera> cameras;
            public ArrayCamera(List<PerspectiveCamera> cameras = null) { this.cameras = cameras ?? new List<PerspectiveCamera>(); }
            public override string type => "ArrayCamera";
        }
    }
}
