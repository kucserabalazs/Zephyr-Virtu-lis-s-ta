// FILE: Assets/BR2/Three/ThreeCore.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: three.js mag (r16x).
// A játékkód a three.js jobbsodrású rendszerében számol (x kelet, y fel, z dél). Az átváltás a Unity balsodrású
// rendszerébe KIZÁRÓLAG a Coord osztályban történik (z tükrözés, forgatás és háromszög-körüljárás).
// A színek a three.js ColorManagement szerint lineáris munkatérben tárolódnak (new Color("#fff") sRGB → lineáris).
// Ez a fájl: konstansok, belső JS-számsegédek, MathUtils, Vector2, Vector3, Vector4.
// (A THREE többi része: ThreeCore.Rotation.cs, ThreeCore.Shapes.cs, ThreeCore.Scene.cs, ThreeCore.Objects.cs, ThreeCore.Coord.cs.)
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        // ================================================================== konstansok (a three.js valódi értékeivel)
        public const int FrontSide = 0, BackSide = 1, DoubleSide = 2;
        public const int NoBlending = 0, NormalBlending = 1, AdditiveBlending = 2, SubtractiveBlending = 3, MultiplyBlending = 4, CustomBlending = 5;
        public const int RepeatWrapping = 1000, ClampToEdgeWrapping = 1001, MirroredRepeatWrapping = 1002;
        public const int NearestFilter = 1003, NearestMipmapNearestFilter = 1004, NearestMipmapLinearFilter = 1005,
                         LinearFilter = 1006, LinearMipmapNearestFilter = 1007, LinearMipmapLinearFilter = 1008;
        /// Régi írásmód (LinearMipMapLinearFilter) álneve.
        public const int LinearMipMapLinearFilter = 1008;
        public const int UnsignedByteType = 1009, ByteType = 1010, ShortType = 1011, UnsignedShortType = 1012,
                         IntType = 1013, UnsignedIntType = 1014, FloatType = 1015, HalfFloatType = 1016;
        public const int AlphaFormat = 1021, RGBFormat = 1022, RGBAFormat = 1023, LuminanceFormat = 1024, RedFormat = 1028, RGFormat = 1030;
        public const string NoColorSpace = "", SRGBColorSpace = "srgb", LinearSRGBColorSpace = "srgb-linear";
        public const int BasicDepthPacking = 3200, RGBADepthPacking = 3201;
        public const int StaticDrawUsage = 35044, DynamicDrawUsage = 35048, StreamDrawUsage = 35040;
        public const int NoToneMapping = 0, LinearToneMapping = 1, ReinhardToneMapping = 2, CineonToneMapping = 3, ACESFilmicToneMapping = 4, AgXToneMapping = 6;
        public const int TrianglesDrawMode = 0, TriangleStripDrawMode = 1, TriangleFanDrawMode = 2;
        public const int BasicShadowMap = 0, PCFShadowMap = 1, PCFSoftShadowMap = 2, VSMShadowMap = 3;
        public const int UVMapping = 300, EquirectangularReflectionMapping = 303, EquirectangularRefractionMapping = 304;

        // ================================================================== belső JS-számsegédek
        /// JS-szemantikájú számműveletek a réteg belső használatára.
        internal static class JsNum
        {
            static readonly Random _rng = new Random();
            /// Math.random().
            internal static double Random() { lock (_rng) return _rng.NextDouble(); }
            internal static void Bytes(byte[] b) { lock (_rng) _rng.NextBytes(b); }
            /// Math.round – .5 mindig +∞ felé.
            internal static double Round(double x) { return Math.Floor(x + 0.5); }
            /// ToInt32 (JS bitművelet-átváltás).
            internal static int ToInt32(double d)
            {
                if (double.IsNaN(d) || double.IsInfinity(d)) return 0;
                double t = Math.Truncate(d);
                double m = t % 4294967296.0;
                if (m < 0) m += 4294967296.0;
                return unchecked((int)(uint)m);
            }
            /// x || 1 számoknál: 0 és NaN hamis.
            internal static double Or1(double v) { return (v == 0 || double.IsNaN(v)) ? 1 : v; }
        }

        // ================================================================== matematika
        /// THREE.MathUtils – a three.js azonos képleteivel.
        public static class MathUtils
        {
            public const double DEG2RAD = Math.PI / 180;
            public const double RAD2DEG = 180 / Math.PI;
            static double _seed = 1234567;

            public static double clamp(double v, double min, double max) { return Math.Max(min, Math.Min(max, v)); }
            public static double lerp(double x, double y, double t) { return (1 - t) * x + t * y; }
            /// damp(x, y, lambda, dt) = lerp(x, y, 1 - exp(-lambda*dt)).
            public static double damp(double x, double y, double lambda, double dt) { return lerp(x, y, 1 - Math.Exp(-lambda * dt)); }
            public static double inverseLerp(double x, double y, double v) { return x != y ? (v - x) / (y - x) : 0; }
            public static double mapLinear(double x, double a1, double a2, double b1, double b2) { return b1 + (x - a1) * (b2 - b1) / (a2 - a1); }
            public static double smoothstep(double x, double min, double max)
            {
                if (x <= min) return 0;
                if (x >= max) return 1;
                x = (x - min) / (max - min);
                return x * x * (3 - 2 * x);
            }
            public static double smootherstep(double x, double min, double max)
            {
                if (x <= min) return 0;
                if (x >= max) return 1;
                x = (x - min) / (max - min);
                return x * x * x * (x * (x * 6 - 15) + 10);
            }
            public static double degToRad(double d) { return d * DEG2RAD; }
            public static double radToDeg(double r) { return r * RAD2DEG; }
            public static double euclideanModulo(double n, double m) { return ((n % m) + m) % m; }
            public static double pingpong(double x, double length = 1) { return length - Math.Abs(euclideanModulo(x, length * 2) - length); }
            public static double randInt(double low, double high) { return low + Math.Floor(JsNum.Random() * (high - low + 1)); }
            public static double randFloat(double low, double high) { return low + JsNum.Random() * (high - low); }
            public static double randFloatSpread(double range) { return range * (0.5 - JsNum.Random()); }
            /// seededRandom(s) – a three.js Mulberry32 algoritmusa, ugyanazzal a sorozattal.
            public static double seededRandom(double? s = null)
            {
                if (s.HasValue) _seed = s.Value;
                _seed += 0x6D2B79F5;
                uint t = unchecked((uint)JsNum.ToInt32(_seed));
                unchecked
                {
                    t = (t ^ (t >> 15)) * (t | 1u);
                    t ^= t + (t ^ (t >> 7)) * (t | 61u);
                }
                return (t ^ (t >> 14)) / 4294967296.0;
            }
            public static string generateUUID()
            {
                var b = new byte[16];
                JsNum.Bytes(b);
                b[6] = (byte)((b[6] & 0x0f) | 0x40);
                b[8] = (byte)((b[8] & 0x3f) | 0x80);
                var h = BitConverter.ToString(b).Replace("-", "").ToLowerInvariant();
                return h.Substring(0, 8) + "-" + h.Substring(8, 4) + "-" + h.Substring(12, 4) + "-" + h.Substring(16, 4) + "-" + h.Substring(20, 12);
            }
            public static bool isPowerOfTwo(double v)
            {
                int i = JsNum.ToInt32(v);
                return (i & (i - 1)) == 0 && v != 0;
            }
            public static double ceilPowerOfTwo(double v) { return Math.Pow(2, Math.Ceiling(Math.Log(v) / 0.6931471805599453)); }
            public static double floorPowerOfTwo(double v) { return Math.Pow(2, Math.Floor(Math.Log(v) / 0.6931471805599453)); }
        }

        /// THREE.Vector2 (referencia-típus, mint a JS-ben).
        public sealed class Vector2
        {
            public double x, y;
            public bool isVector2 => true;
            public Vector2(double x = 0, double y = 0) { this.x = x; this.y = y; }
            /// width/height álnév (x/y).
            public double width { get => x; set => x = value; }
            public double height { get => y; set => y = value; }
            public Vector2 set(double x, double y) { this.x = x; this.y = y; return this; }
            public Vector2 setScalar(double s) { x = s; y = s; return this; }
            public Vector2 setX(double v) { x = v; return this; }
            public Vector2 setY(double v) { y = v; return this; }
            public Vector2 clone() { return new Vector2(x, y); }
            public Vector2 copy(Vector2 v) { x = v.x; y = v.y; return this; }
            public Vector2 add(Vector2 v) { x += v.x; y += v.y; return this; }
            public Vector2 addScalar(double s) { x += s; y += s; return this; }
            public Vector2 addVectors(Vector2 a, Vector2 b) { x = a.x + b.x; y = a.y + b.y; return this; }
            public Vector2 addScaledVector(Vector2 v, double s) { x += v.x * s; y += v.y * s; return this; }
            public Vector2 sub(Vector2 v) { x -= v.x; y -= v.y; return this; }
            public Vector2 subVectors(Vector2 a, Vector2 b) { x = a.x - b.x; y = a.y - b.y; return this; }
            public Vector2 multiply(Vector2 v) { x *= v.x; y *= v.y; return this; }
            public Vector2 multiplyScalar(double s) { x *= s; y *= s; return this; }
            public Vector2 divideScalar(double s) { return multiplyScalar(1 / s); }
            public Vector2 applyMatrix3(Matrix3 m)
            {
                double X = x, Y = y; var e = m.elements;
                x = e[0] * X + e[3] * Y + e[6];
                y = e[1] * X + e[4] * Y + e[7];
                return this;
            }
            public Vector2 min(Vector2 v) { x = Math.Min(x, v.x); y = Math.Min(y, v.y); return this; }
            public Vector2 max(Vector2 v) { x = Math.Max(x, v.x); y = Math.Max(y, v.y); return this; }
            public Vector2 clamp(Vector2 min, Vector2 max)
            {
                x = Math.Max(min.x, Math.Min(max.x, x));
                y = Math.Max(min.y, Math.Min(max.y, y));
                return this;
            }
            public Vector2 floor() { x = Math.Floor(x); y = Math.Floor(y); return this; }
            public Vector2 round() { x = JsNum.Round(x); y = JsNum.Round(y); return this; }
            public Vector2 negate() { x = -x; y = -y; return this; }
            public double dot(Vector2 v) { return x * v.x + y * v.y; }
            /// 2D vektoriális szorzat (skalár).
            public double cross(Vector2 v) { return x * v.y - y * v.x; }
            public double lengthSq() { return x * x + y * y; }
            public double length() { return Math.Sqrt(x * x + y * y); }
            public Vector2 normalize() { return divideScalar(JsNum.Or1(length())); }
            public Vector2 setLength(double l) { return normalize().multiplyScalar(l); }
            /// angle() – atan2(-y, -x) + PI, mint a three.js.
            public double angle() { return Math.Atan2(-y, -x) + Math.PI; }
            public double distanceTo(Vector2 v) { return Math.Sqrt(distanceToSquared(v)); }
            public double distanceToSquared(Vector2 v) { double dx = x - v.x, dy = y - v.y; return dx * dx + dy * dy; }
            public Vector2 lerp(Vector2 v, double t) { x += (v.x - x) * t; y += (v.y - y) * t; return this; }
            public Vector2 lerpVectors(Vector2 a, Vector2 b, double t) { x = a.x + (b.x - a.x) * t; y = a.y + (b.y - a.y) * t; return this; }
            public Vector2 rotateAround(Vector2 center, double angle)
            {
                double c = Math.Cos(angle), s = Math.Sin(angle);
                double X = x - center.x, Y = y - center.y;
                x = X * c - Y * s + center.x;
                y = X * s + Y * c + center.y;
                return this;
            }
            public bool equals(Vector2 v) { return v.x == x && v.y == y; }
            public Vector2 fromArray(IList<double> a, int offset = 0) { x = a[offset]; y = a[offset + 1]; return this; }
            public Vector2 fromArray(float[] a, int offset = 0) { x = a[offset]; y = a[offset + 1]; return this; }
            public double[] toArray() { return new[] { x, y }; }
            public Vector2 fromBufferAttribute(BufferAttribute attr, int index) { x = attr.getX(index); y = attr.getY(index); return this; }
        }

        /// THREE.Vector3.
        public sealed class Vector3
        {
            public double x, y, z;
            public bool isVector3 => true;
            static readonly Quaternion _q = new Quaternion();
            static readonly Vector3 _v = new Vector3();
            public Vector3(double x = 0, double y = 0, double z = 0) { this.x = x; this.y = y; this.z = z; }
            public Vector3 set(double x, double y, double z) { this.x = x; this.y = y; this.z = z; return this; }
            public Vector3 setScalar(double s) { x = s; y = s; z = s; return this; }
            public Vector3 setX(double v) { x = v; return this; }
            public Vector3 setY(double v) { y = v; return this; }
            public Vector3 setZ(double v) { z = v; return this; }
            public Vector3 setComponent(int index, double v)
            {
                switch (index)
                {
                    case 0: x = v; break;
                    case 1: y = v; break;
                    case 2: z = v; break;
                    default: throw new ArgumentException("index is out of range: " + index);
                }
                return this;
            }
            public double getComponent(int index)
            {
                switch (index)
                {
                    case 0: return x;
                    case 1: return y;
                    case 2: return z;
                    default: throw new ArgumentException("index is out of range: " + index);
                }
            }
            public Vector3 clone() { return new Vector3(x, y, z); }
            public Vector3 copy(Vector3 v) { x = v.x; y = v.y; z = v.z; return this; }
            public Vector3 add(Vector3 v) { x += v.x; y += v.y; z += v.z; return this; }
            public Vector3 addScalar(double s) { x += s; y += s; z += s; return this; }
            public Vector3 addVectors(Vector3 a, Vector3 b) { x = a.x + b.x; y = a.y + b.y; z = a.z + b.z; return this; }
            public Vector3 addScaledVector(Vector3 v, double s) { x += v.x * s; y += v.y * s; z += v.z * s; return this; }
            public Vector3 sub(Vector3 v) { x -= v.x; y -= v.y; z -= v.z; return this; }
            public Vector3 subScalar(double s) { x -= s; y -= s; z -= s; return this; }
            public Vector3 subVectors(Vector3 a, Vector3 b) { x = a.x - b.x; y = a.y - b.y; z = a.z - b.z; return this; }
            public Vector3 multiply(Vector3 v) { x *= v.x; y *= v.y; z *= v.z; return this; }
            public Vector3 multiplyScalar(double s) { x *= s; y *= s; z *= s; return this; }
            public Vector3 multiplyVectors(Vector3 a, Vector3 b) { x = a.x * b.x; y = a.y * b.y; z = a.z * b.z; return this; }
            public Vector3 divide(Vector3 v) { x /= v.x; y /= v.y; z /= v.z; return this; }
            public Vector3 divideScalar(double s) { return multiplyScalar(1 / s); }
            public Vector3 applyEuler(Euler e) { return applyQuaternion(_q.setFromEuler(e)); }
            public Vector3 applyAxisAngle(Vector3 axis, double angle) { return applyQuaternion(_q.setFromAxisAngle(axis, angle)); }
            public Vector3 applyMatrix3(Matrix3 m)
            {
                double X = x, Y = y, Z = z; var e = m.elements;
                x = e[0] * X + e[3] * Y + e[6] * Z;
                y = e[1] * X + e[4] * Y + e[7] * Z;
                z = e[2] * X + e[5] * Y + e[8] * Z;
                return this;
            }
            /// applyNormalMatrix(m) = applyMatrix3(m).normalize().
            public Vector3 applyNormalMatrix(Matrix3 m) { return applyMatrix3(m).normalize(); }
            public Vector3 applyMatrix4(Matrix4 m)
            {
                double X = x, Y = y, Z = z; var e = m.elements;
                double w = 1 / (e[3] * X + e[7] * Y + e[11] * Z + e[15]);
                x = (e[0] * X + e[4] * Y + e[8] * Z + e[12]) * w;
                y = (e[1] * X + e[5] * Y + e[9] * Z + e[13]) * w;
                z = (e[2] * X + e[6] * Y + e[10] * Z + e[14]) * w;
                return this;
            }
            public Vector3 applyQuaternion(Quaternion q)
            {
                double vx = x, vy = y, vz = z;
                double qx = q._x, qy = q._y, qz = q._z, qw = q._w;
                double tx = 2 * (qy * vz - qz * vy);
                double ty = 2 * (qz * vx - qx * vz);
                double tz = 2 * (qx * vy - qy * vx);
                x = vx + qw * tx + qy * tz - qz * ty;
                y = vy + qw * ty + qz * tx - qx * tz;
                z = vz + qw * tz + qx * ty - qy * tx;
                return this;
            }
            /// project(camera) – világ → NDC (a three.js kamera-mátrixaival).
            public Vector3 project(Camera camera) { return applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix); }
            public Vector3 unproject(Camera camera) { return applyMatrix4(camera.projectionMatrixInverse).applyMatrix4(camera.matrixWorld); }
            /// transformDirection(m) – csak a forgatás/skála rész, utána normalizál.
            public Vector3 transformDirection(Matrix4 m)
            {
                double X = x, Y = y, Z = z; var e = m.elements;
                x = e[0] * X + e[4] * Y + e[8] * Z;
                y = e[1] * X + e[5] * Y + e[9] * Z;
                z = e[2] * X + e[6] * Y + e[10] * Z;
                return normalize();
            }
            public Vector3 min(Vector3 v) { x = Math.Min(x, v.x); y = Math.Min(y, v.y); z = Math.Min(z, v.z); return this; }
            public Vector3 max(Vector3 v) { x = Math.Max(x, v.x); y = Math.Max(y, v.y); z = Math.Max(z, v.z); return this; }
            public Vector3 clamp(Vector3 min, Vector3 max)
            {
                x = Math.Max(min.x, Math.Min(max.x, x));
                y = Math.Max(min.y, Math.Min(max.y, y));
                z = Math.Max(min.z, Math.Min(max.z, z));
                return this;
            }
            public Vector3 clampScalar(double min, double max)
            {
                x = Math.Max(min, Math.Min(max, x));
                y = Math.Max(min, Math.Min(max, y));
                z = Math.Max(min, Math.Min(max, z));
                return this;
            }
            public Vector3 clampLength(double min, double max)
            {
                double l = length();
                return divideScalar(JsNum.Or1(l)).multiplyScalar(Math.Max(min, Math.Min(max, l)));
            }
            public Vector3 floor() { x = Math.Floor(x); y = Math.Floor(y); z = Math.Floor(z); return this; }
            public Vector3 ceil() { x = Math.Ceiling(x); y = Math.Ceiling(y); z = Math.Ceiling(z); return this; }
            public Vector3 round() { x = JsNum.Round(x); y = JsNum.Round(y); z = JsNum.Round(z); return this; }
            public Vector3 negate() { x = -x; y = -y; z = -z; return this; }
            public double dot(Vector3 v) { return x * v.x + y * v.y + z * v.z; }
            public double lengthSq() { return x * x + y * y + z * z; }
            public double length() { return Math.Sqrt(x * x + y * y + z * z); }
            public double manhattanLength() { return Math.Abs(x) + Math.Abs(y) + Math.Abs(z); }
            public Vector3 normalize() { return divideScalar(JsNum.Or1(length())); }
            public Vector3 setLength(double l) { return normalize().multiplyScalar(l); }
            public Vector3 lerp(Vector3 v, double t) { x += (v.x - x) * t; y += (v.y - y) * t; z += (v.z - z) * t; return this; }
            public Vector3 lerpVectors(Vector3 a, Vector3 b, double t)
            {
                x = a.x + (b.x - a.x) * t; y = a.y + (b.y - a.y) * t; z = a.z + (b.z - a.z) * t;
                return this;
            }
            public Vector3 cross(Vector3 v) { return crossVectors(this, v); }
            public Vector3 crossVectors(Vector3 a, Vector3 b)
            {
                double ax = a.x, ay = a.y, az = a.z, bx = b.x, by = b.y, bz = b.z;
                x = ay * bz - az * by;
                y = az * bx - ax * bz;
                z = ax * by - ay * bx;
                return this;
            }
            public Vector3 projectOnVector(Vector3 v)
            {
                double denominator = v.lengthSq();
                if (denominator == 0) return set(0, 0, 0);
                double scalar = v.dot(this) / denominator;
                return copy(v).multiplyScalar(scalar);
            }
            public Vector3 projectOnPlane(Vector3 planeNormal)
            {
                var t = new Vector3().copy(this).projectOnVector(planeNormal);
                return sub(t);
            }
            public Vector3 reflect(Vector3 normal)
            {
                double d = 2 * dot(normal);
                x -= normal.x * d; y -= normal.y * d; z -= normal.z * d;
                return this;
            }
            public double angleTo(Vector3 v)
            {
                double denominator = Math.Sqrt(lengthSq() * v.lengthSq());
                if (denominator == 0) return Math.PI / 2;
                double theta = dot(v) / denominator;
                return Math.Acos(MathUtils.clamp(theta, -1, 1));
            }
            public double distanceTo(Vector3 v) { return Math.Sqrt(distanceToSquared(v)); }
            public double distanceToSquared(Vector3 v) { double dx = x - v.x, dy = y - v.y, dz = z - v.z; return dx * dx + dy * dy + dz * dz; }
            public double manhattanDistanceTo(Vector3 v) { return Math.Abs(x - v.x) + Math.Abs(y - v.y) + Math.Abs(z - v.z); }
            public Vector3 setFromSphericalCoords(double radius, double phi, double theta)
            {
                double sinPhiRadius = Math.Sin(phi) * radius;
                x = sinPhiRadius * Math.Sin(theta);
                y = Math.Cos(phi) * radius;
                z = sinPhiRadius * Math.Cos(theta);
                return this;
            }
            public Vector3 setFromCylindricalCoords(double radius, double theta, double y)
            {
                x = radius * Math.Sin(theta);
                this.y = y;
                z = radius * Math.Cos(theta);
                return this;
            }
            public Vector3 setFromMatrixPosition(Matrix4 m) { var e = m.elements; x = e[12]; y = e[13]; z = e[14]; return this; }
            public Vector3 setFromMatrixScale(Matrix4 m)
            {
                double sx = setFromMatrixColumn(m, 0).length();
                double sy = setFromMatrixColumn(m, 1).length();
                double sz = setFromMatrixColumn(m, 2).length();
                x = sx; y = sy; z = sz;
                return this;
            }
            public Vector3 setFromMatrixColumn(Matrix4 m, int index) { return fromArray(m.elements, index * 4); }
            public Vector3 setFromMatrix3Column(Matrix3 m, int index) { return fromArray(m.elements, index * 3); }
            public Vector3 setFromEuler(Euler e) { x = e.x; y = e.y; z = e.z; return this; }
            public Vector3 setFromColor(Color c) { x = c.r; y = c.g; z = c.b; return this; }
            public bool equals(Vector3 v) { return v.x == x && v.y == y && v.z == z; }
            public Vector3 fromArray(IList<double> a, int offset = 0) { x = a[offset]; y = a[offset + 1]; z = a[offset + 2]; return this; }
            public Vector3 fromArray(float[] a, int offset = 0) { x = a[offset]; y = a[offset + 1]; z = a[offset + 2]; return this; }
            public double[] toArray() { return new[] { x, y, z }; }
            public float[] toArray(float[] target, int offset = 0)
            {
                if (target == null) target = new float[offset + 3];
                target[offset] = (float)x; target[offset + 1] = (float)y; target[offset + 2] = (float)z;
                return target;
            }
            /// fromBufferAttribute(attr, i) – az attribútum i-edik eleme.
            public Vector3 fromBufferAttribute(BufferAttribute attr, int index) { x = attr.getX(index); y = attr.getY(index); z = attr.getZ(index); return this; }
            /// random() – Math.random() alapú.
            public Vector3 random() { x = JsNum.Random(); y = JsNum.Random(); z = JsNum.Random(); return this; }
            public Vector3 randomDirection()
            {
                double theta = JsNum.Random() * Math.PI * 2;
                double u = JsNum.Random() * 2 - 1;
                double c = Math.Sqrt(1 - u * u);
                x = c * Math.Cos(theta); y = u; z = c * Math.Sin(theta);
                return this;
            }
        }

        /// THREE.Vector4 (shader-uniformokhoz is).
        public sealed class Vector4
        {
            public double x, y, z, w;
            public bool isVector4 => true;
            public Vector4(double x = 0, double y = 0, double z = 0, double w = 1) { this.x = x; this.y = y; this.z = z; this.w = w; }
            public Vector4 set(double x, double y, double z, double w) { this.x = x; this.y = y; this.z = z; this.w = w; return this; }
            public Vector4 setScalar(double s) { x = s; y = s; z = s; w = s; return this; }
            public Vector4 setX(double v) { x = v; return this; }
            public Vector4 setY(double v) { y = v; return this; }
            public Vector4 setZ(double v) { z = v; return this; }
            public Vector4 setW(double v) { w = v; return this; }
            public Vector4 clone() { return new Vector4(x, y, z, w); }
            public Vector4 copy(Vector4 v) { x = v.x; y = v.y; z = v.z; w = v.w; return this; }
            public Vector4 add(Vector4 v) { x += v.x; y += v.y; z += v.z; w += v.w; return this; }
            public Vector4 sub(Vector4 v) { x -= v.x; y -= v.y; z -= v.z; w -= v.w; return this; }
            public Vector4 multiplyScalar(double s) { x *= s; y *= s; z *= s; w *= s; return this; }
            public Vector4 divideScalar(double s) { return multiplyScalar(1 / s); }
            public Vector4 applyMatrix4(Matrix4 m)
            {
                double X = x, Y = y, Z = z, W = w; var e = m.elements;
                x = e[0] * X + e[4] * Y + e[8] * Z + e[12] * W;
                y = e[1] * X + e[5] * Y + e[9] * Z + e[13] * W;
                z = e[2] * X + e[6] * Y + e[10] * Z + e[14] * W;
                w = e[3] * X + e[7] * Y + e[11] * Z + e[15] * W;
                return this;
            }
            public double dot(Vector4 v) { return x * v.x + y * v.y + z * v.z + w * v.w; }
            public double length() { return Math.Sqrt(x * x + y * y + z * z + w * w); }
            public Vector4 normalize() { return divideScalar(JsNum.Or1(length())); }
            public Vector4 lerp(Vector4 v, double t) { x += (v.x - x) * t; y += (v.y - y) * t; z += (v.z - z) * t; w += (v.w - w) * t; return this; }
            public bool equals(Vector4 v) { return v.x == x && v.y == y && v.z == z && v.w == w; }
            public Vector4 fromArray(IList<double> a, int offset = 0) { x = a[offset]; y = a[offset + 1]; z = a[offset + 2]; w = a[offset + 3]; return this; }
            public double[] toArray() { return new[] { x, y, z, w }; }
            public Vector4 fromBufferAttribute(BufferAttribute attr, int index) { x = attr.getX(index); y = attr.getY(index); z = attr.getZ(index); w = attr.getW(index); return this; }
        }
    }
}
