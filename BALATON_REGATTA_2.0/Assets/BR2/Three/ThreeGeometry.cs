// FILE: Assets/BR2/Three/ThreeGeometry.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: three.js geometriák (r16x algoritmusai: azonos csúcssorrend, UV, normál, alapértékek).
// Minden szám-paraméter double (mint a JS-ben); a szegmensszámokat a geometria Math.floor-ral egészíti, ahogy a three.js.
// Ez a rész: BufferAttribute-család, AttributeMap, BufferGeometry, InstancedBufferGeometry és a Unity-hálóba töltés (GeometryUpload).
// A többi rész ugyanebben a mappában: ThreeGeometryPrimitives.cs, ThreeGeometryShape.cs, ThreeCurves.cs, ThreeGeometryUtils.cs.
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Runtime.CompilerServices;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        // ================================================================== attribútumok
        /// THREE.BufferAttribute. Az adat mindig float[]-ben él (az egész típusú indexek is – 2^24-ig pontos);
        /// az eredeti típust az itemType őrzi ("Float32", "Uint16", "Uint32", "Uint8").
        public class BufferAttribute
        {
            public float[] array;
            public int itemSize;
            public bool normalized;
            public int usage = StaticDrawUsage;
            public string itemType = "Float32";
            public string name = "";
            public int version;
            public bool isBufferAttribute => true;
            public virtual bool isInstancedBufferAttribute => false;
            public bool isInterleavedBufferAttribute => false;
            /// addUpdateRange tartománylistája ({ start, count }) – a feltöltés jelenleg mindig teljes.
            internal List<int[]> updateRanges = new List<int[]>();

            public BufferAttribute(float[] array, int itemSize, bool normalized = false)
            {
                this.array = array ?? new float[0];
                this.itemSize = itemSize;
                this.normalized = normalized;
            }
            /// Uint16Array index / adat.
            public BufferAttribute(ushort[] array, int itemSize, bool normalized = false)
            {
                int n = array == null ? 0 : array.Length;
                this.array = new float[n];
                for (int i = 0; i < n; i++) this.array[i] = array[i];
                this.itemSize = itemSize; this.normalized = normalized; itemType = "Uint16";
            }
            /// Uint32Array index / adat.
            public BufferAttribute(uint[] array, int itemSize, bool normalized = false)
            {
                int n = array == null ? 0 : array.Length;
                this.array = new float[n];
                for (int i = 0; i < n; i++) this.array[i] = array[i];
                this.itemSize = itemSize; this.normalized = normalized; itemType = "Uint32";
            }
            public BufferAttribute(int[] array, int itemSize, bool normalized = false)
            {
                int n = array == null ? 0 : array.Length;
                this.array = new float[n];
                for (int i = 0; i < n; i++) this.array[i] = array[i];
                this.itemSize = itemSize; this.normalized = normalized; itemType = "Int32";
            }
            /// Uint8Array (pl. normalizált szín).
            public BufferAttribute(byte[] array, int itemSize, bool normalized = false)
            {
                int n = array == null ? 0 : array.Length;
                this.array = new float[n];
                for (int i = 0; i < n; i++) this.array[i] = array[i];
                this.itemSize = itemSize; this.normalized = normalized; itemType = "Uint8";
            }

            /// Elemszám = array.Length / itemSize.
            public int count => itemSize > 0 ? array.Length / itemSize : 0;
            /// needsUpdate = true → a következő szinkronkor feltölti (version++).
            public bool needsUpdate { set { if (value) version++; } }

            // ---- belső elérők (JS: tartományon kívüli olvasás undefined → NaN, írás hatástalan)
            internal double Raw(int i) => (i >= 0 && i < array.Length) ? array[i] : double.NaN;
            internal void Put(int i, double v) { if (i >= 0 && i < array.Length) array[i] = GeoUtil.Store(itemType, v); }
            double GetC(int index, int comp)
            {
                double v = Raw(index * itemSize + comp);
                if (normalized) v = GeoUtil.Denorm(itemType, v);
                return v;
            }
            void SetC(int index, int comp, double v)
            {
                if (normalized) v = GeoUtil.Norm(itemType, v);
                Put(index * itemSize + comp, v);
            }

            public BufferAttribute setUsage(int usage) { this.usage = usage; return this; }
            public void addUpdateRange(int start, int count) { updateRanges.Add(new[] { start, count }); }
            public void clearUpdateRanges() { updateRanges.Clear(); }

            public BufferAttribute copy(BufferAttribute src)
            {
                name = src.name;
                array = (float[])src.array.Clone();
                itemSize = src.itemSize;
                normalized = src.normalized;
                usage = src.usage;
                itemType = src.itemType;
                if (this is InstancedBufferAttribute ia && src is InstancedBufferAttribute sa) ia.meshPerAttribute = sa.meshPerAttribute;
                return this;
            }

            public BufferAttribute copyAt(int index1, BufferAttribute attr, int index2)
            {
                index1 *= itemSize;
                index2 *= attr.itemSize;
                for (int i = 0, l = itemSize; i < l; i++) Put(index1 + i, attr.Raw(index2 + i));
                return this;
            }

            public BufferAttribute copyArray(IList<float> array)
            {
                if (array.Count > this.array.Length) throw new ArgumentOutOfRangeException("array", "RangeError: offset is out of bounds");
                for (int i = 0; i < array.Count; i++) Put(i, array[i]);
                return this;
            }

            public BufferAttribute applyMatrix3(Matrix3 m)
            {
                var e = m.elements;
                if (itemSize == 2)
                {
                    for (int i = 0, l = count; i < l; i++)
                    {
                        double x = getX(i), y = getY(i);
                        setXY(i, e[0] * x + e[3] * y + e[6], e[1] * x + e[4] * y + e[7]);
                    }
                }
                else if (itemSize == 3)
                {
                    for (int i = 0, l = count; i < l; i++)
                    {
                        double x = getX(i), y = getY(i), z = getZ(i);
                        setXYZ(i, e[0] * x + e[3] * y + e[6] * z, e[1] * x + e[4] * y + e[7] * z, e[2] * x + e[5] * y + e[8] * z);
                    }
                }
                return this;
            }

            public BufferAttribute applyMatrix4(Matrix4 m) { ApplyM4(m.elements); return this; }

            internal void ApplyM4(double[] e)
            {
                for (int i = 0, l = count; i < l; i++)
                {
                    double x = getX(i), y = getY(i), z = getZ(i);
                    double w = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]);
                    setXYZ(i, (e[0] * x + e[4] * y + e[8] * z + e[12]) * w,
                              (e[1] * x + e[5] * y + e[9] * z + e[13]) * w,
                              (e[2] * x + e[6] * y + e[10] * z + e[14]) * w);
                }
            }

            public BufferAttribute applyNormalMatrix(Matrix3 m) { ApplyNormal3(m.elements); return this; }

            internal void ApplyNormal3(double[] e)
            {
                for (int i = 0, l = count; i < l; i++)
                {
                    double x = getX(i), y = getY(i), z = getZ(i);
                    double nx = e[0] * x + e[3] * y + e[6] * z, ny = e[1] * x + e[4] * y + e[7] * z, nz = e[2] * x + e[5] * y + e[8] * z;
                    double inv = GeoUtil.InvLen(Math.Sqrt(nx * nx + ny * ny + nz * nz));
                    setXYZ(i, nx * inv, ny * inv, nz * inv);
                }
            }

            public BufferAttribute transformDirection(Matrix4 m) { TransformDir(m.elements); return this; }

            internal void TransformDir(double[] e)
            {
                for (int i = 0, l = count; i < l; i++)
                {
                    double x = getX(i), y = getY(i), z = getZ(i);
                    double nx = e[0] * x + e[4] * y + e[8] * z, ny = e[1] * x + e[5] * y + e[9] * z, nz = e[2] * x + e[6] * y + e[10] * z;
                    double inv = GeoUtil.InvLen(Math.Sqrt(nx * nx + ny * ny + nz * nz));
                    setXYZ(i, nx * inv, ny * inv, nz * inv);
                }
            }

            /// set(tömb, eltolás).
            public BufferAttribute set(IList<double> value, int offset = 0)
            {
                if (offset < 0 || offset + value.Count > array.Length) throw new ArgumentOutOfRangeException("offset", "RangeError: offset is out of bounds");
                for (int i = 0; i < value.Count; i++) Put(offset + i, value[i]);
                return this;
            }
            public BufferAttribute set(float[] value, int offset = 0)
            {
                if (offset < 0 || offset + value.Length > array.Length) throw new ArgumentOutOfRangeException("offset", "RangeError: offset is out of bounds");
                for (int i = 0; i < value.Length; i++) Put(offset + i, value[i]);
                return this;
            }

            public double getComponent(int index, int component) => GetC(index, component);
            public BufferAttribute setComponent(int index, int component, double value) { SetC(index, component, value); return this; }
            public double getX(int index) => GetC(index, 0);
            public double getY(int index) => GetC(index, 1);
            public double getZ(int index) => GetC(index, 2);
            public double getW(int index) => GetC(index, 3);
            public BufferAttribute setX(int index, double x) { SetC(index, 0, x); return this; }
            public BufferAttribute setY(int index, double y) { SetC(index, 1, y); return this; }
            public BufferAttribute setZ(int index, double z) { SetC(index, 2, z); return this; }
            public BufferAttribute setW(int index, double w) { SetC(index, 3, w); return this; }
            public BufferAttribute setXY(int index, double x, double y) { SetC(index, 0, x); SetC(index, 1, y); return this; }
            public BufferAttribute setXYZ(int index, double x, double y, double z) { SetC(index, 0, x); SetC(index, 1, y); SetC(index, 2, z); return this; }
            public BufferAttribute setXYZW(int index, double x, double y, double z, double w) { SetC(index, 0, x); SetC(index, 1, y); SetC(index, 2, z); SetC(index, 3, w); return this; }

            public virtual BufferAttribute clone()
            {
                var c = (BufferAttribute)MemberwiseClone();
                c.array = (float[])array.Clone();
                c.version = 0;
                c.updateRanges = new List<int[]>();
                return c;
            }
        }

        /// THREE.Float32BufferAttribute – listából, float[]-ből vagy elemszámból (nullákkal).
        public class Float32BufferAttribute : BufferAttribute
        {
            public Float32BufferAttribute(IList<double> array, int itemSize, bool normalized = false) : base(new float[0], itemSize, normalized)
            {
                int n = array == null ? 0 : array.Count;
                this.array = new float[n];
                for (int i = 0; i < n; i++) this.array[i] = (float)array[i];
            }
            public Float32BufferAttribute(float[] array, int itemSize, bool normalized = false) : base(array, itemSize, normalized)
            {
                // JS: new Float32Array(array) – másolat
                this.array = array == null ? new float[0] : (float[])array.Clone();
            }
            /// new Float32BufferAttribute(n, itemSize) – n darab nulla.
            public Float32BufferAttribute(int length, int itemSize, bool normalized = false) : base(new float[0], itemSize, normalized)
            {
                this.array = new float[Math.Max(0, length)];
            }
        }

        /// THREE.Uint16BufferAttribute.
        public class Uint16BufferAttribute : BufferAttribute
        {
            public Uint16BufferAttribute(IList<int> array, int itemSize, bool normalized = false) : base(new float[0], itemSize, normalized)
            {
                itemType = "Uint16";
                int n = array == null ? 0 : array.Count;
                this.array = new float[n];
                for (int i = 0; i < n; i++) this.array[i] = GeoUtil.Store("Uint16", array[i]);
            }
        }

        /// THREE.Uint32BufferAttribute.
        public class Uint32BufferAttribute : BufferAttribute
        {
            public Uint32BufferAttribute(IList<int> array, int itemSize, bool normalized = false) : base(new float[0], itemSize, normalized)
            {
                itemType = "Uint32";
                int n = array == null ? 0 : array.Count;
                this.array = new float[n];
                for (int i = 0; i < n; i++) this.array[i] = GeoUtil.Store("Uint32", array[i]);
            }
        }

        /// THREE.InstancedBufferAttribute (példányonkénti adat; Unity: StructuredBuffer / példány-tulajdonság).
        public class InstancedBufferAttribute : BufferAttribute
        {
            public int meshPerAttribute;
            public InstancedBufferAttribute(float[] array, int itemSize, bool normalized = false, int meshPerAttribute = 1) : base(array, itemSize, normalized)
            {
                this.meshPerAttribute = meshPerAttribute;
            }
            public override bool isInstancedBufferAttribute => true;
        }

        /// geometry.attributes – név szerinti szótár; a gyakori nevek tulajdonságként is (hiányzó → null), JS: attributes.position.
        public sealed class AttributeMap : Dictionary<string, BufferAttribute>
        {
            public BufferAttribute position => get("position");
            public BufferAttribute normal => get("normal");
            public BufferAttribute uv => get("uv");
            public BufferAttribute uv1 => get("uv1");
            public BufferAttribute color => get("color");
            public BufferAttribute tangent => get("tangent");
            /// Hiányzó kulcsra null (JS undefined), nem kivétel.
            public BufferAttribute get(string name)
            {
                BufferAttribute a;
                return name != null && TryGetValue(name, out a) ? a : null;
            }
        }

        /// geometry.groups eleme.
        public sealed class GeometryGroup { public int start, count, materialIndex; }
        /// geometry.drawRange.
        public sealed class DrawRange { public int start; public int count = int.MaxValue; }

        // ================================================================== BufferGeometry
        /// THREE.BufferGeometry.
        public class BufferGeometry
        {
            static int _idCount;

            public int id { get; }
            public string uuid { get; }
            public string name = "";
            /// A konkrét típus neve (a leszármazott konstruktora állítja, a clone megőrzi).
            internal string _type = "BufferGeometry";
            public virtual string type => _type;
            public BufferAttribute index;
            public readonly AttributeMap attributes = new AttributeMap();
            public Dictionary<string, List<BufferAttribute>> morphAttributes = new Dictionary<string, List<BufferAttribute>>();
            public bool morphTargetsRelative;
            public readonly List<GeometryGroup> groups = new List<GeometryGroup>();
            public Box3 boundingBox;
            public Sphere boundingSphere;
            public readonly DrawRange drawRange = new DrawRange();
            public JsObj userData = new JsObj();
            /// A konstruktor paraméterei (pl. BoxGeometry: width, height, depth …), mint a three.js .parameters.
            public JsObj parameters;
            public bool isBufferGeometry => true;
            public virtual bool isInstancedBufferGeometry => false;

            public BufferGeometry()
            {
                id = _idCount++;
                uuid = GeoUtil.NewUUID();
            }

            public BufferAttribute getIndex() => index;

            /// setIndex(számlista | BufferAttribute). Törléshez: setIndex((THREE.BufferAttribute)null).
            public BufferGeometry setIndex(IList<int> idx)
            {
                if (idx == null) { index = null; return this; }
                bool u32 = false;
                for (int i = 0; i < idx.Count; i++) if (idx[i] >= 65535) { u32 = true; break; }
                index = u32 ? (BufferAttribute)new Uint32BufferAttribute(idx, 1) : new Uint16BufferAttribute(idx, 1);
                return this;
            }
            public BufferGeometry setIndex(IList<double> idx)
            {
                if (idx == null) { index = null; return this; }
                bool u32 = false;
                var ints = new List<int>(idx.Count);
                for (int i = 0; i < idx.Count; i++)
                {
                    if (idx[i] >= 65535) u32 = true;
                    ints.Add(unchecked((int)GeoUtil.ToUint32(idx[i])));
                }
                index = u32 ? (BufferAttribute)new Uint32BufferAttribute(ints, 1) : new Uint16BufferAttribute(ints, 1);
                return this;
            }
            public BufferGeometry setIndex(BufferAttribute idx) { index = idx; return this; }

            /// getAttribute – hiányzó → null.
            public BufferAttribute getAttribute(string name) => attributes.get(name);
            public BufferGeometry setAttribute(string name, BufferAttribute attribute) { attributes[name] = attribute; return this; }
            public BufferGeometry deleteAttribute(string name) { attributes.Remove(name); return this; }
            public bool hasAttribute(string name) => attributes.get(name) != null;

            public void addGroup(int start, int count, int materialIndex = 0)
            {
                groups.Add(new GeometryGroup { start = start, count = count, materialIndex = materialIndex });
            }
            public void clearGroups() { groups.Clear(); }

            public void setDrawRange(double start, double count)
            {
                drawRange.start = GeoUtil.ClampInt(start);
                drawRange.count = GeoUtil.ClampInt(count);
            }

            public BufferGeometry applyMatrix4(Matrix4 m) { ApplyM4(m.elements); return this; }

            internal void ApplyM4(double[] e)
            {
                var position = attributes.get("position");
                if (position != null) { position.ApplyM4(e); position.needsUpdate = true; }
                var normal = attributes.get("normal");
                if (normal != null) { normal.ApplyNormal3(GeoUtil.NormalMatrix(e)); normal.needsUpdate = true; }
                var tangent = attributes.get("tangent");
                if (tangent != null) { tangent.TransformDir(e); tangent.needsUpdate = true; }
                if (boundingBox != null) computeBoundingBox();
                if (boundingSphere != null) computeBoundingSphere();
            }

            public BufferGeometry applyQuaternion(Quaternion q)
            {
                double x = q.x, y = q.y, z = q.z, w = q.w;
                double x2 = x + x, y2 = y + y, z2 = z + z;
                double xx = x * x2, xy = x * y2, xz = x * z2;
                double yy = y * y2, yz = y * z2, zz = z * z2;
                double wx = w * x2, wy = w * y2, wz = w * z2;
                var e = new double[]
                {
                    1 - (yy + zz), xy + wz, xz - wy, 0,
                    xy - wz, 1 - (xx + zz), yz + wx, 0,
                    xz + wy, yz - wx, 1 - (xx + yy), 0,
                    0, 0, 0, 1
                };
                ApplyM4(e);
                return this;
            }

            public BufferGeometry rotateX(double angle)
            {
                double c = Math.Cos(angle), s = Math.Sin(angle);
                ApplyM4(GeoUtil.Rows(1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1));
                return this;
            }
            public BufferGeometry rotateY(double angle)
            {
                double c = Math.Cos(angle), s = Math.Sin(angle);
                ApplyM4(GeoUtil.Rows(c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1));
                return this;
            }
            public BufferGeometry rotateZ(double angle)
            {
                double c = Math.Cos(angle), s = Math.Sin(angle);
                ApplyM4(GeoUtil.Rows(c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1));
                return this;
            }
            public BufferGeometry translate(double x, double y, double z)
            {
                ApplyM4(GeoUtil.Rows(1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1));
                return this;
            }
            public BufferGeometry scale(double x, double y, double z)
            {
                ApplyM4(GeoUtil.Rows(x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1));
                return this;
            }

            /// lookAt(v) – a three.js szerint: egy segéd-Object3D +Z tengelye a v felé néz, a mátrixát alkalmazza.
            public BufferGeometry lookAt(Vector3 v)
            {
                double ux = 0, uy = 1, uz = 0;
                double zx = v.x, zy = v.y, zz = v.z;
                if (zx * zx + zy * zy + zz * zz == 0) zz = 1;
                double inv = GeoUtil.InvLen(Math.Sqrt(zx * zx + zy * zy + zz * zz));
                zx *= inv; zy *= inv; zz *= inv;
                double xx = uy * zz - uz * zy, xy = uz * zx - ux * zz, xz = ux * zy - uy * zx;
                if (xx * xx + xy * xy + xz * xz == 0)
                {
                    if (Math.Abs(uz) == 1) zx += 0.0001; else zz += 0.0001;
                    inv = GeoUtil.InvLen(Math.Sqrt(zx * zx + zy * zy + zz * zz));
                    zx *= inv; zy *= inv; zz *= inv;
                    xx = uy * zz - uz * zy; xy = uz * zx - ux * zz; xz = ux * zy - uy * zx;
                }
                inv = GeoUtil.InvLen(Math.Sqrt(xx * xx + xy * xy + xz * xz));
                xx *= inv; xy *= inv; xz *= inv;
                double yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
                ApplyM4(new double[] { xx, xy, xz, 0, yx, yy, yz, 0, zx, zy, zz, 0, 0, 0, 0, 1 });
                return this;
            }

            public BufferGeometry center()
            {
                computeBoundingBox();
                double cx, cy, cz;
                GeoUtil.BoxCenter(boundingBox, out cx, out cy, out cz);
                translate(-cx, -cy, -cz);
                return this;
            }

            public BufferGeometry setFromPoints(IList<Vector3> points)
            {
                var position = new List<double>(points.Count * 3);
                for (int i = 0; i < points.Count; i++)
                {
                    var p = points[i];
                    position.Add(p.x); position.Add(p.y); position.Add(GeoUtil.OrZero(p.z));
                }
                setAttribute("position", new Float32BufferAttribute(position, 3));
                return this;
            }
            public BufferGeometry setFromPoints(IList<Vector2> points)
            {
                var position = new List<double>(points.Count * 3);
                for (int i = 0; i < points.Count; i++)
                {
                    var p = points[i];
                    position.Add(p.x); position.Add(p.y); position.Add(0);
                }
                setAttribute("position", new Float32BufferAttribute(position, 3));
                return this;
            }

            public void computeBoundingBox()
            {
                if (boundingBox == null) boundingBox = new Box3();
                var position = attributes.get("position");
                List<BufferAttribute> morphPos;
                morphAttributes.TryGetValue("position", out morphPos);
                double[] b;
                if (position != null)
                {
                    b = GeoUtil.BoxOf(position);
                    if (morphPos != null)
                    {
                        for (int i = 0; i < morphPos.Count; i++)
                        {
                            var mb = GeoUtil.BoxOf(morphPos[i]);
                            if (morphTargetsRelative)
                            {
                                GeoUtil.Expand(b, b[0] + mb[0], b[1] + mb[1], b[2] + mb[2]);
                                GeoUtil.Expand(b, b[3] + mb[3], b[4] + mb[4], b[5] + mb[5]);
                            }
                            else
                            {
                                GeoUtil.Expand(b, mb[0], mb[1], mb[2]);
                                GeoUtil.Expand(b, mb[3], mb[4], mb[5]);
                            }
                        }
                    }
                }
                else b = GeoUtil.EmptyBox();
                GeoUtil.WriteBox(boundingBox, b);
                if (double.IsNaN(b[0]) || double.IsNaN(b[1]) || double.IsNaN(b[2]))
                    Js.console.error("THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The \"position\" attribute is likely to have NaN values.", this);
            }

            public void computeBoundingSphere()
            {
                if (boundingSphere == null) boundingSphere = new Sphere();
                var position = attributes.get("position");
                List<BufferAttribute> morphPos;
                morphAttributes.TryGetValue("position", out morphPos);
                if (position == null) return;
                var b = GeoUtil.BoxOf(position);
                if (morphPos != null)
                {
                    for (int i = 0; i < morphPos.Count; i++)
                    {
                        var mb = GeoUtil.BoxOf(morphPos[i]);
                        if (morphTargetsRelative)
                        {
                            GeoUtil.Expand(b, b[0] + mb[0], b[1] + mb[1], b[2] + mb[2]);
                            GeoUtil.Expand(b, b[3] + mb[3], b[4] + mb[4], b[5] + mb[5]);
                        }
                        else
                        {
                            GeoUtil.Expand(b, mb[0], mb[1], mb[2]);
                            GeoUtil.Expand(b, mb[3], mb[4], mb[5]);
                        }
                    }
                }
                double cx, cy, cz;
                GeoUtil.BoxCenterArr(b, out cx, out cy, out cz);
                if (boundingSphere.center == null) boundingSphere.center = new Vector3();
                boundingSphere.center.x = cx; boundingSphere.center.y = cy; boundingSphere.center.z = cz;
                double maxRadiusSq = 0;
                for (int i = 0, il = position.count; i < il; i++)
                {
                    double dx = position.getX(i) - cx, dy = position.getY(i) - cy, dz = position.getZ(i) - cz;
                    maxRadiusSq = Math.Max(maxRadiusSq, dx * dx + dy * dy + dz * dz);
                }
                if (morphPos != null)
                {
                    for (int i = 0; i < morphPos.Count; i++)
                    {
                        var ma = morphPos[i];
                        for (int j = 0, jl = ma.count; j < jl; j++)
                        {
                            double x = ma.getX(j), y = ma.getY(j), z = ma.getZ(j);
                            if (morphTargetsRelative) { x += position.getX(j); y += position.getY(j); z += position.getZ(j); }
                            double dx = x - cx, dy = y - cy, dz = z - cz;
                            maxRadiusSq = Math.Max(maxRadiusSq, dx * dx + dy * dy + dz * dz);
                        }
                    }
                }
                boundingSphere.radius = Math.Sqrt(maxRadiusSq);
                if (double.IsNaN(boundingSphere.radius))
                    Js.console.error("THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The \"position\" attribute is likely to have NaN values.", this);
            }

            public void computeTangents()
            {
                var idx = index;
                var positionAttribute = attributes.get("position");
                var normalAttribute = attributes.get("normal");
                var uvAttribute = attributes.get("uv");
                if (idx == null || positionAttribute == null || normalAttribute == null || uvAttribute == null)
                {
                    Js.console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
                    return;
                }
                if (!hasAttribute("tangent")) setAttribute("tangent", new BufferAttribute(new float[4 * positionAttribute.count], 4));
                var tangentAttribute = getAttribute("tangent");
                int vc = positionAttribute.count;
                var tan1 = new double[vc * 3];
                var tan2 = new double[vc * 3];

                void handleTriangle(int a, int b, int c)
                {
                    double vAx = positionAttribute.getX(a), vAy = positionAttribute.getY(a), vAz = positionAttribute.getZ(a);
                    double vBx = positionAttribute.getX(b) - vAx, vBy = positionAttribute.getY(b) - vAy, vBz = positionAttribute.getZ(b) - vAz;
                    double vCx = positionAttribute.getX(c) - vAx, vCy = positionAttribute.getY(c) - vAy, vCz = positionAttribute.getZ(c) - vAz;
                    double uAx = uvAttribute.getX(a), uAy = uvAttribute.getY(a);
                    double uBx = uvAttribute.getX(b) - uAx, uBy = uvAttribute.getY(b) - uAy;
                    double uCx = uvAttribute.getX(c) - uAx, uCy = uvAttribute.getY(c) - uAy;
                    double r = 1.0 / (uBx * uCy - uCx * uBy);
                    if (double.IsNaN(r) || double.IsInfinity(r)) return;
                    double sx = (vBx * uCy + vCx * -uBy) * r, sy = (vBy * uCy + vCy * -uBy) * r, sz = (vBz * uCy + vCz * -uBy) * r;
                    double tx = (vCx * uBx + vBx * -uCx) * r, ty = (vCy * uBx + vBy * -uCx) * r, tz = (vCz * uBx + vBz * -uCx) * r;
                    foreach (int k in new[] { a, b, c })
                    {
                        if (k < 0 || k >= vc) continue;
                        tan1[k * 3] += sx; tan1[k * 3 + 1] += sy; tan1[k * 3 + 2] += sz;
                        tan2[k * 3] += tx; tan2[k * 3 + 1] += ty; tan2[k * 3 + 2] += tz;
                    }
                }

                var grp = new List<GeometryGroup>(groups);
                if (grp.Count == 0) grp.Add(new GeometryGroup { start = 0, count = idx.count });
                for (int i = 0; i < grp.Count; i++)
                {
                    int start = grp[i].start; long end = (long)start + grp[i].count;
                    for (long j = start; j + 2 < end && j + 2 < idx.count; j += 3)
                        handleTriangle((int)idx.getX((int)j), (int)idx.getX((int)j + 1), (int)idx.getX((int)j + 2));
                }

                void handleVertex(int v)
                {
                    if (v < 0 || v >= vc) return;
                    double nx = normalAttribute.getX(v), ny = normalAttribute.getY(v), nz = normalAttribute.getZ(v);
                    double n2x = nx, n2y = ny, n2z = nz;
                    double tx = tan1[v * 3], ty = tan1[v * 3 + 1], tz = tan1[v * 3 + 2];
                    double d = nx * tx + ny * ty + nz * tz;
                    double ax = tx - nx * d, ay = ty - ny * d, az = tz - nz * d;
                    double inv = GeoUtil.InvLen(Math.Sqrt(ax * ax + ay * ay + az * az));
                    ax *= inv; ay *= inv; az *= inv;
                    double cx = n2y * tz - n2z * ty, cy = n2z * tx - n2x * tz, cz = n2x * ty - n2y * tx;
                    double test = cx * tan2[v * 3] + cy * tan2[v * 3 + 1] + cz * tan2[v * 3 + 2];
                    double w = (test < 0.0) ? -1.0 : 1.0;
                    tangentAttribute.setXYZW(v, ax, ay, az, w);
                }

                for (int i = 0; i < grp.Count; i++)
                {
                    int start = grp[i].start; long end = (long)start + grp[i].count;
                    for (long j = start; j + 2 < end && j + 2 < idx.count; j += 3)
                    {
                        handleVertex((int)idx.getX((int)j));
                        handleVertex((int)idx.getX((int)j + 1));
                        handleVertex((int)idx.getX((int)j + 2));
                    }
                }
            }

            /// computeVertexNormals – a three.js algoritmusa (indexeltnél lapnormál-összeg csúcsonként, nem súlyozott szöggel).
            public void computeVertexNormals()
            {
                var idx = index;
                var positionAttribute = getAttribute("position");
                if (positionAttribute == null) return;
                var normalAttribute = getAttribute("normal");
                if (normalAttribute == null)
                {
                    normalAttribute = new BufferAttribute(new float[positionAttribute.count * 3], 3);
                    setAttribute("normal", normalAttribute);
                }
                else
                {
                    for (int i = 0, il = normalAttribute.count; i < il; i++) normalAttribute.setXYZ(i, 0, 0, 0);
                }

                if (idx != null)
                {
                    for (int i = 0, il = idx.count; i + 2 < il; i += 3)
                    {
                        int vA = (int)idx.getX(i + 0), vB = (int)idx.getX(i + 1), vC = (int)idx.getX(i + 2);
                        double ax = positionAttribute.getX(vA), ay = positionAttribute.getY(vA), az = positionAttribute.getZ(vA);
                        double bx = positionAttribute.getX(vB), by = positionAttribute.getY(vB), bz = positionAttribute.getZ(vB);
                        double cx = positionAttribute.getX(vC), cy = positionAttribute.getY(vC), cz = positionAttribute.getZ(vC);
                        double cbx = cx - bx, cby = cy - by, cbz = cz - bz;
                        double abx = ax - bx, aby = ay - by, abz = az - bz;
                        double nx = cby * abz - cbz * aby, ny = cbz * abx - cbx * abz, nz = cbx * aby - cby * abx;
                        normalAttribute.setXYZ(vA, normalAttribute.getX(vA) + nx, normalAttribute.getY(vA) + ny, normalAttribute.getZ(vA) + nz);
                        normalAttribute.setXYZ(vB, normalAttribute.getX(vB) + nx, normalAttribute.getY(vB) + ny, normalAttribute.getZ(vB) + nz);
                        normalAttribute.setXYZ(vC, normalAttribute.getX(vC) + nx, normalAttribute.getY(vC) + ny, normalAttribute.getZ(vC) + nz);
                    }
                }
                else
                {
                    for (int i = 0, il = positionAttribute.count; i < il; i += 3)
                    {
                        double ax = positionAttribute.getX(i), ay = positionAttribute.getY(i), az = positionAttribute.getZ(i);
                        double bx = positionAttribute.getX(i + 1), by = positionAttribute.getY(i + 1), bz = positionAttribute.getZ(i + 1);
                        double cx = positionAttribute.getX(i + 2), cy = positionAttribute.getY(i + 2), cz = positionAttribute.getZ(i + 2);
                        double cbx = cx - bx, cby = cy - by, cbz = cz - bz;
                        double abx = ax - bx, aby = ay - by, abz = az - bz;
                        double nx = cby * abz - cbz * aby, ny = cbz * abx - cbx * abz, nz = cbx * aby - cby * abx;
                        normalAttribute.setXYZ(i + 0, nx, ny, nz);
                        normalAttribute.setXYZ(i + 1, nx, ny, nz);
                        normalAttribute.setXYZ(i + 2, nx, ny, nz);
                    }
                }
                normalizeNormals();
                normalAttribute.needsUpdate = true;
            }

            public void normalizeNormals()
            {
                var normals = attributes.get("normal");
                if (normals == null) return;
                for (int i = 0, il = normals.count; i < il; i++)
                {
                    double x = normals.getX(i), y = normals.getY(i), z = normals.getZ(i);
                    double inv = GeoUtil.InvLen(Math.Sqrt(x * x + y * y + z * z));
                    normals.setXYZ(i, x * inv, y * inv, z * inv);
                }
            }

            static BufferAttribute convertBufferAttribute(BufferAttribute attribute, float[] indices)
            {
                int itemSize = attribute.itemSize;
                var array2 = new float[indices.Length * itemSize];
                int index2 = 0;
                for (int i = 0, l = indices.Length; i < l; i++)
                {
                    int ix = (int)indices[i] * itemSize;
                    for (int j = 0; j < itemSize; j++)
                    {
                        double v = attribute.Raw(ix++);
                        array2[index2++] = double.IsNaN(v) && attribute.itemType != "Float32" ? 0f : (float)v;
                    }
                }
                var a = new BufferAttribute(array2, itemSize, attribute.normalized);
                a.itemType = attribute.itemType;
                return a;
            }

            /// toNonIndexed – indexeltből „szétszedett” háromszögek; nem indexeltre figyelmeztet és önmagát adja (mint a three.js).
            public BufferGeometry toNonIndexed()
            {
                if (index == null)
                {
                    Js.console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.");
                    return this;
                }
                var geometry2 = new BufferGeometry();
                var indices = index.array;
                foreach (var kv in attributes) geometry2.setAttribute(kv.Key, convertBufferAttribute(kv.Value, indices));
                foreach (var kv in morphAttributes)
                {
                    var morphArray = new List<BufferAttribute>();
                    for (int i = 0; i < kv.Value.Count; i++) morphArray.Add(convertBufferAttribute(kv.Value[i], indices));
                    geometry2.morphAttributes[kv.Key] = morphArray;
                }
                geometry2.morphTargetsRelative = morphTargetsRelative;
                for (int i = 0; i < groups.Count; i++) geometry2.addGroup(groups[i].start, groups[i].count, groups[i].materialIndex);
                return geometry2;
            }

            public virtual BufferGeometry clone()
            {
                BufferGeometry g = this is InstancedBufferGeometry ? new InstancedBufferGeometry() : new BufferGeometry();
                g.copy(this);
                g._type = _type;
                return g;
            }

            public virtual BufferGeometry copy(BufferGeometry source)
            {
                index = null;
                attributes.Clear();
                morphAttributes = new Dictionary<string, List<BufferAttribute>>();
                groups.Clear();
                boundingBox = null;
                boundingSphere = null;
                name = source.name;
                if (source.index != null) setIndex(source.index.clone());
                foreach (var kv in source.attributes) setAttribute(kv.Key, kv.Value.clone());
                foreach (var kv in source.morphAttributes)
                {
                    var arr = new List<BufferAttribute>();
                    for (int i = 0; i < kv.Value.Count; i++) arr.Add(kv.Value[i].clone());
                    morphAttributes[kv.Key] = arr;
                }
                morphTargetsRelative = source.morphTargetsRelative;
                for (int i = 0; i < source.groups.Count; i++) addGroup(source.groups[i].start, source.groups[i].count, source.groups[i].materialIndex);
                if (source.boundingBox != null) boundingBox = GeoUtil.CloneBox(source.boundingBox);
                if (source.boundingSphere != null) boundingSphere = GeoUtil.CloneSphere(source.boundingSphere);
                drawRange.start = source.drawRange.start;
                drawRange.count = source.drawRange.count;
                userData = source.userData;
                parameters = source.parameters != null ? source.parameters.clone() : null;
                return this;
            }

            /// dispose – a Unity-hálót felszabadítja.
            public void dispose()
            {
                if (unityMesh != null)
                {
                    if (UnityEngine.Application.isPlaying) UnityEngine.Object.Destroy(unityMesh);
                    else UnityEngine.Object.DestroyImmediate(unityMesh);
                    unityMesh = null;
                }
                _uSig = long.MinValue;
            }

            /// A Unity-oldali háló (Coord.ToUnityMesh tölti, verzióváltáskor újra).
            public UnityEngine.Mesh unityMesh { get; internal set; }
            /// a Unity-szinkron gyorsítótára (képkocka, aláírás) – szótár helyett közvetlenül a geometrián (2026-12-16)
            internal int syncFrame = -1; internal long syncSig = long.MinValue, syncDyn = long.MinValue; internal int syncStable; internal object syncCache;

            // ---- Unity-feltöltés állapota (a rajzoló réteg használja)
            internal long _uSig = long.MinValue;
            /// Submesh → geometry.groups[i].materialIndex (a rajzoló ebből válogatja az anyagtömböt).
            internal readonly List<int> unitySubmeshMaterials = new List<int>();
            /// Nem szabványos attribútumok → Unity UV-csatorna (4..7) – a kézzel átírt shaderek ebből olvassák.
            internal readonly Dictionary<string, int> unityCustomChannels = new Dictionary<string, int>();

            static void Mix(ref long h, long v) { h = unchecked((h ^ v) * 1099511628211L); }

            internal long Signature(GeoTopo topo)
            {
                long h = unchecked((long)14695981039346656037UL);
                Mix(ref h, (int)topo);
                Mix(ref h, index == null ? 0 : RuntimeHelpers.GetHashCode(index));
                Mix(ref h, index == null ? -1 : index.version);
                Mix(ref h, index == null ? -1 : RuntimeHelpers.GetHashCode(index.array));
                foreach (var kv in attributes)
                {
                    Mix(ref h, kv.Key.GetHashCode());
                    Mix(ref h, kv.Value == null ? 0 : RuntimeHelpers.GetHashCode(kv.Value));
                    Mix(ref h, kv.Value == null ? 0 : kv.Value.version);
                    Mix(ref h, kv.Value == null ? 0 : RuntimeHelpers.GetHashCode(kv.Value.array));
                }
                Mix(ref h, drawRange.start);
                Mix(ref h, drawRange.count);
                for (int i = 0; i < groups.Count; i++) { Mix(ref h, groups[i].start); Mix(ref h, groups[i].count); Mix(ref h, groups[i].materialIndex); }
                return h;
            }

            /// A Unity-háló létrehozása / frissítése, ha a geometria változott (attribútum-verzió, index, csoportok, drawRange).
            internal UnityEngine.Mesh EnsureUnityMesh(GeoTopo topo = GeoTopo.Triangles)
            {
                long sig = Signature(topo);
                if (unityMesh != null && sig == _uSig) return unityMesh;
                if (unityMesh == null) unityMesh = new UnityEngine.Mesh { name = string.IsNullOrEmpty(name) ? type : name };
                GeometryUpload.Fill(this, unityMesh, topo);
                _uSig = sig;
                return unityMesh;
            }
        }

        /// THREE.InstancedBufferGeometry – instanceCount példány; a példány-attribútumok InstancedBufferAttribute-ok.
        public class InstancedBufferGeometry : BufferGeometry
        {
            public int instanceCount = int.MaxValue;
            public InstancedBufferGeometry() { _type = "InstancedBufferGeometry"; }
            public override bool isInstancedBufferGeometry => true;
            public override BufferGeometry copy(BufferGeometry source)
            {
                base.copy(source);
                if (source is InstancedBufferGeometry ib) instanceCount = ib.instanceCount;
                return this;
            }
        }
    }

    /// A Unity-háló topológiája (a rajzolt objektum típusa szerint: Mesh, LineSegments, Line, LineLoop, Points).
    internal enum GeoTopo { Triangles, Lines, LineStrip, LineLoop, Points }

    /// Belső segédek (típusos tömbök JS-szemantikája, mátrixok, dobozok).
    internal static class GeoUtil
    {
        internal static string NewUUID() => Guid.NewGuid().ToString("D").ToUpperInvariant();

        /// JS ToUint32.
        internal static uint ToUint32(double v)
        {
            if (double.IsNaN(v) || double.IsInfinity(v)) return 0;
            double t = Math.Truncate(v);
            double m = t % 4294967296.0;
            if (m < 0) m += 4294967296.0;
            return (uint)m;
        }
        /// JS ToInt32 (x | 0, ~~x).
        internal static int ToInt32(double v) => unchecked((int)ToUint32(v));

        internal static int ClampInt(double v)
        {
            if (double.IsNaN(v)) return 0;
            if (v >= int.MaxValue) return int.MaxValue;
            if (v <= int.MinValue) return int.MinValue;
            return (int)Math.Truncate(v);
        }

        /// Írás típusos tömbbe (a JS konverziós szabályaival).
        internal static float Store(string t, double v)
        {
            switch (t)
            {
                case "Uint8": return ToUint32(v) & 0xFF;
                case "Uint16": return ToUint32(v) & 0xFFFF;
                case "Uint32": return ToUint32(v);
                case "Int32": return ToInt32(v);
                default: return (float)v;
            }
        }

        internal static double Denorm(string t, double v)
        {
            switch (t)
            {
                case "Uint32": return v / 4294967295.0;
                case "Uint16": return v / 65535.0;
                case "Uint8": return v / 255.0;
                case "Int32": return Math.Max(v / 2147483647.0, -1.0);
                default: return v;
            }
        }

        internal static double Norm(string t, double v)
        {
            switch (t)
            {
                case "Uint32": return JsRound(v * 4294967295.0);
                case "Uint16": return JsRound(v * 65535.0);
                case "Uint8": return JsRound(v * 255.0);
                case "Int32": return JsRound(v * 2147483647.0);
                default: return v;
            }
        }

        internal static int BytesPer(string t)
        {
            switch (t)
            {
                case "Uint8": return 1;
                case "Uint16": return 2;
                default: return 4;
            }
        }

        internal static double JsRound(double x) => Math.Floor(x + 0.5);
        internal static double JsSign(double x) => double.IsNaN(x) ? double.NaN : (x > 0 ? 1 : x < 0 ? -1 : x);
        internal static bool Truthy(double x) => x != 0 && !double.IsNaN(x);
        /// 1 / (hossz || 1) – a three.js normalize() szabálya.
        internal static double InvLen(double l) => 1 / ((l == 0 || double.IsNaN(l)) ? 1 : l);
        internal static double OrZero(double x) => Truthy(x) ? x : 0;

        /// JS szám → szöveg kulcsokhoz (-0 → "0").
        internal static string Num(double v) => v == 0 ? "0" : v.ToString("R", CultureInfo.InvariantCulture);

        /// Sor szerinti 4x4 → oszlopfolytonos elemek.
        internal static double[] Rows(double n11, double n12, double n13, double n14, double n21, double n22, double n23, double n24,
                                      double n31, double n32, double n33, double n34, double n41, double n42, double n43, double n44)
        {
            return new[] { n11, n21, n31, n41, n12, n22, n32, n42, n13, n23, n33, n43, n14, n24, n34, n44 };
        }

        /// Matrix3().getNormalMatrix(m4) – a bal felső 3x3 inverz-transzponáltja (szingulárisnál nullmátrix).
        internal static double[] NormalMatrix(double[] me)
        {
            var te = new[] { me[0], me[1], me[2], me[4], me[5], me[6], me[8], me[9], me[10] };
            double n11 = te[0], n21 = te[1], n31 = te[2], n12 = te[3], n22 = te[4], n32 = te[5], n13 = te[6], n23 = te[7], n33 = te[8];
            double t11 = n33 * n22 - n32 * n23, t12 = n32 * n13 - n33 * n12, t13 = n23 * n12 - n22 * n13;
            double det = n11 * t11 + n21 * t12 + n31 * t13;
            if (det == 0) return new double[9];
            double detInv = 1 / det;
            var r = new double[9];
            r[0] = t11 * detInv;
            r[1] = (n31 * n23 - n33 * n21) * detInv;
            r[2] = (n32 * n21 - n31 * n22) * detInv;
            r[3] = t12 * detInv;
            r[4] = (n33 * n11 - n31 * n13) * detInv;
            r[5] = (n31 * n12 - n32 * n11) * detInv;
            r[6] = t13 * detInv;
            r[7] = (n21 * n13 - n23 * n11) * detInv;
            r[8] = (n22 * n11 - n21 * n12) * detInv;
            // transzponálás
            double tmp;
            tmp = r[1]; r[1] = r[3]; r[3] = tmp;
            tmp = r[2]; r[2] = r[6]; r[6] = tmp;
            tmp = r[5]; r[5] = r[7]; r[7] = tmp;
            return r;
        }

        // ---- dobozok: [minX, minY, minZ, maxX, maxY, maxZ]
        internal static double[] EmptyBox() => new[] { double.PositiveInfinity, double.PositiveInfinity, double.PositiveInfinity, double.NegativeInfinity, double.NegativeInfinity, double.NegativeInfinity };

        internal static void Expand(double[] b, double x, double y, double z)
        {
            b[0] = Math.Min(b[0], x); b[1] = Math.Min(b[1], y); b[2] = Math.Min(b[2], z);
            b[3] = Math.Max(b[3], x); b[4] = Math.Max(b[4], y); b[5] = Math.Max(b[5], z);
        }

        internal static double[] BoxOf(THREE.BufferAttribute a)
        {
            var b = EmptyBox();
            for (int i = 0, il = a.count; i < il; i++) Expand(b, a.getX(i), a.getY(i), a.getZ(i));
            return b;
        }

        internal static void BoxCenterArr(double[] b, out double cx, out double cy, out double cz)
        {
            bool empty = b[3] < b[0] || b[4] < b[1] || b[5] < b[2];
            if (empty) { cx = cy = cz = 0; return; }
            cx = (b[0] + b[3]) * 0.5; cy = (b[1] + b[4]) * 0.5; cz = (b[2] + b[5]) * 0.5;
        }

        internal static void BoxCenter(THREE.Box3 box, out double cx, out double cy, out double cz)
        {
            BoxCenterArr(new[] { box.min.x, box.min.y, box.min.z, box.max.x, box.max.y, box.max.z }, out cx, out cy, out cz);
        }

        internal static void WriteBox(THREE.Box3 box, double[] b)
        {
            if (box.min == null) box.min = new THREE.Vector3();
            if (box.max == null) box.max = new THREE.Vector3();
            box.min.x = b[0]; box.min.y = b[1]; box.min.z = b[2];
            box.max.x = b[3]; box.max.y = b[4]; box.max.z = b[5];
        }

        internal static THREE.Box3 CloneBox(THREE.Box3 src)
        {
            var b = new THREE.Box3();
            b.min = new THREE.Vector3(src.min.x, src.min.y, src.min.z);
            b.max = new THREE.Vector3(src.max.x, src.max.y, src.max.z);
            return b;
        }

        internal static THREE.Sphere CloneSphere(THREE.Sphere src)
        {
            var s = new THREE.Sphere();
            s.center = src.center != null ? new THREE.Vector3(src.center.x, src.center.y, src.center.z) : new THREE.Vector3();
            s.radius = src.radius;
            return s;
        }
    }

    /// BufferGeometry → UnityEngine.Mesh. A Coord.ToUnityMesh ezt hívja (GeometryUpload.ToUnityMesh) – a tükrözési szabály
    /// a Coord-éval azonos: csúcs/normál z → −z, érintő (x, y, −z, −w), háromszög-körüljárás megfordítva (a, c, b).
    internal static class GeometryUpload
    {
        static readonly HashSet<string> Std = new HashSet<string> { "position", "normal", "uv", "uv1", "uv2", "uv3", "color", "tangent" };

        internal static void ToUnityMesh(THREE.BufferGeometry g, UnityEngine.Mesh target) => Fill(g, target, GeoTopo.Triangles);

        static UnityEngine.Vector2[] UV(THREE.BufferAttribute a, int n)
        {
            var r = new UnityEngine.Vector2[n];
            for (int i = 0; i < n; i++) r[i] = new UnityEngine.Vector2((float)a.getX(i), a.itemSize > 1 ? (float)a.getY(i) : 0f);
            return r;
        }

        internal static void Fill(THREE.BufferGeometry g, UnityEngine.Mesh mesh, GeoTopo topo)
        {
            mesh.Clear();
            g.unitySubmeshMaterials.Clear();
            g.unityCustomChannels.Clear();
            var pos = g.attributes.get("position");
            if (pos == null || pos.count == 0) return;
            int n = pos.count;
            mesh.indexFormat = n > 65535 ? UnityEngine.Rendering.IndexFormat.UInt32 : UnityEngine.Rendering.IndexFormat.UInt16;

            var verts = new UnityEngine.Vector3[n];
            for (int i = 0; i < n; i++)
            {
                double x = pos.getX(i), y = pos.itemSize > 1 ? pos.getY(i) : 0, z = pos.itemSize > 2 ? pos.getZ(i) : 0;
                verts[i] = new UnityEngine.Vector3((float)x, (float)y, (float)-z);
            }
            mesh.SetVertices(verts);

            var na = g.attributes.get("normal");
            if (na != null && na.itemSize >= 3 && na.count >= n)
            {
                var nr = new UnityEngine.Vector3[n];
                for (int i = 0; i < n; i++) nr[i] = new UnityEngine.Vector3((float)na.getX(i), (float)na.getY(i), (float)-na.getZ(i));
                mesh.SetNormals(nr);
            }

            var ua = g.attributes.get("uv");
            if (ua != null && ua.count >= n) mesh.SetUVs(0, UV(ua, n));
            // r16x: a második UV-csatorna neve "uv1" (aoMap/lightMap), utána "uv2", "uv3".
            var u1 = g.attributes.get("uv1");
            if (u1 != null && u1.count >= n) mesh.SetUVs(1, UV(u1, n));
            var u2 = g.attributes.get("uv2");
            if (u2 != null && u2.count >= n) mesh.SetUVs(2, UV(u2, n));
            var u3 = g.attributes.get("uv3");
            if (u3 != null && u3.count >= n) mesh.SetUVs(3, UV(u3, n));

            var ca = g.attributes.get("color");
            if (ca != null && ca.count >= n && ca.itemSize >= 3)
            {
                var cr = new UnityEngine.Color[n];
                for (int i = 0; i < n; i++)
                    cr[i] = new UnityEngine.Color((float)ca.getX(i), (float)ca.getY(i), (float)ca.getZ(i), ca.itemSize >= 4 ? (float)ca.getW(i) : 1f);
                mesh.SetColors(cr);
            }

            var ta = g.attributes.get("tangent");
            if (ta != null && ta.count >= n && ta.itemSize >= 4)
            {
                var tr = new UnityEngine.Vector4[n];
                for (int i = 0; i < n; i++)
                    tr[i] = new UnityEngine.Vector4((float)ta.getX(i), (float)ta.getY(i), (float)-ta.getZ(i), (float)-ta.getW(i));
                mesh.SetTangents(tr);
            }

            // BR2-TODO: a nem szabványos (shader-) attribútumok tükrözés NÉLKÜL kerülnek a 4..7 UV-csatornára;
            // ha egy ilyen attribútum pozíció/irány, a kézzel átírt shadernek kell a z-t tükröznie.
            int ch = 4;
            foreach (var kv in g.attributes)
            {
                if (Std.Contains(kv.Key) || kv.Value == null || kv.Value.isInstancedBufferAttribute) continue;
                if (ch > 7 || kv.Value.count < n || kv.Value.itemSize > 4) continue;
                var a = kv.Value;
                var arr = new UnityEngine.Vector4[n];
                for (int i = 0; i < n; i++)
                    arr[i] = new UnityEngine.Vector4((float)a.getX(i), a.itemSize > 1 ? (float)a.getY(i) : 0f, a.itemSize > 2 ? (float)a.getZ(i) : 0f, a.itemSize > 3 ? (float)a.getW(i) : 0f);
                mesh.SetUVs(ch, arr);
                g.unityCustomChannels[kv.Key] = ch;
                ch++;
            }

            // ---- indexek: csoportonként submesh, drawRange-dzsel metszve (a three.js WebGLRenderer szabálya)
            var idxA = g.index;
            int dataCount = idxA != null ? idxA.count : n;
            var ranges = new List<int[]>();
            if (g.groups.Count == 0 || topo != GeoTopo.Triangles) ranges.Add(new[] { 0, dataCount, 0 });
            else for (int i = 0; i < g.groups.Count; i++) ranges.Add(new[] { g.groups[i].start, g.groups[i].count, g.groups[i].materialIndex });

            long drStart = g.drawRange.start;
            long drEnd = drStart + g.drawRange.count;
            var lists = new List<int[]>();
            foreach (var r in ranges)
            {
                long s = Math.Max(r[0], drStart);
                long e = Math.Min(Math.Min((long)dataCount, drEnd), (long)r[0] + r[1]);
                var outL = new List<int>();
                if (e > s)
                {
                    int I(long k) => idxA != null ? (int)idxA.array[k] : (int)k;
                    bool ok(int v) => v >= 0 && v < n;
                    switch (topo)
                    {
                        case GeoTopo.Triangles:
                            for (long k = s; k + 2 < e; k += 3)
                            {
                                int a = I(k), b = I(k + 1), c = I(k + 2);
                                if (!ok(a) || !ok(b) || !ok(c)) continue;
                                outL.Add(a); outL.Add(c); outL.Add(b);
                            }
                            break;
                        case GeoTopo.Lines:
                            for (long k = s; k + 1 < e; k += 2)
                            {
                                int a = I(k), b = I(k + 1);
                                if (!ok(a) || !ok(b)) continue;
                                outL.Add(a); outL.Add(b);
                            }
                            break;
                        case GeoTopo.LineStrip:
                        case GeoTopo.LineLoop:
                        case GeoTopo.Points:
                            for (long k = s; k < e; k++) { int a = I(k); if (ok(a)) outL.Add(a); }
                            if (topo == GeoTopo.LineLoop && outL.Count > 1) outL.Add(outL[0]);
                            break;
                    }
                }
                lists.Add(outL.ToArray());
                g.unitySubmeshMaterials.Add(r[2]);
            }

            UnityEngine.MeshTopology mt;
            switch (topo)
            {
                case GeoTopo.Lines: mt = UnityEngine.MeshTopology.Lines; break;
                case GeoTopo.LineStrip:
                case GeoTopo.LineLoop: mt = UnityEngine.MeshTopology.LineStrip; break;
                case GeoTopo.Points: mt = UnityEngine.MeshTopology.Points; break;
                default: mt = UnityEngine.MeshTopology.Triangles; break;
            }
            mesh.subMeshCount = lists.Count;
            for (int i = 0; i < lists.Count; i++) mesh.SetIndices(lists[i], mt, i, false);

            bool dyn = idxA != null && idxA.usage != THREE.StaticDrawUsage;
            foreach (var kv in g.attributes) if (kv.Value != null && kv.Value.usage != THREE.StaticDrawUsage) dyn = true;
            if (dyn) mesh.MarkDynamic();
            mesh.RecalculateBounds();
        }
    }
}
