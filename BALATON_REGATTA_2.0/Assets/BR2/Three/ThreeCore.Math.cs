// FILE: Assets/BR2/Three/ThreeCore.Math.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: three.js mag (r16x) – forgatás, mátrixok, szín, befoglalók, sík, sugár, rétegek.
// Ez a fájl: Quaternion, Euler, Matrix3, Matrix4, Color, HSL, Box3, Sphere, Plane, Ray, Layers.
// Minden képlet a three.js r16x forrását követi (ugyanazok a számok, ugyanaz a sorrend), three.js-koordinátákban.
using System;
using System.Collections.Generic;
using System.Globalization;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        // ================================================================== Quaternion
        /// THREE.Quaternion. Az Object3D.quaternion változása frissíti az Object3D.rotation-t (és fordítva), mint a three.js-ben.
        public sealed class Quaternion
        {
            internal double _x, _y, _z, _w;
            /// Változás-értesítő (az Object3D köti a rotation-höz).
            internal Action _onChangeCallback;
            internal Quaternion _onChange(Action cb) { _onChangeCallback = cb; return this; }
            void changed() { _onChangeCallback?.Invoke(); }

            public double x { get => _x; set { _x = value; changed(); } }
            public double y { get => _y; set { _y = value; changed(); } }
            public double z { get => _z; set { _z = value; changed(); } }
            public double w { get => _w; set { _w = value; changed(); } }
            public bool isQuaternion => true;
            public Quaternion(double x = 0, double y = 0, double z = 0, double w = 1) { _x = x; _y = y; _z = z; _w = w; }
            public Quaternion set(double x, double y, double z, double w) { _x = x; _y = y; _z = z; _w = w; changed(); return this; }
            public Quaternion clone() { return new Quaternion(_x, _y, _z, _w); }
            public Quaternion copy(Quaternion q) { _x = q._x; _y = q._y; _z = q._z; _w = q._w; changed(); return this; }
            public Quaternion identity() { return set(0, 0, 0, 1); }
            public Quaternion setFromEuler(Euler e, bool update = true)
            {
                double x = e._x, y = e._y, z = e._z; string order = e._order;
                double c1 = Math.Cos(x / 2), c2 = Math.Cos(y / 2), c3 = Math.Cos(z / 2);
                double s1 = Math.Sin(x / 2), s2 = Math.Sin(y / 2), s3 = Math.Sin(z / 2);
                switch (order)
                {
                    case "XYZ":
                        _x = s1 * c2 * c3 + c1 * s2 * s3; _y = c1 * s2 * c3 - s1 * c2 * s3;
                        _z = c1 * c2 * s3 + s1 * s2 * c3; _w = c1 * c2 * c3 - s1 * s2 * s3; break;
                    case "YXZ":
                        _x = s1 * c2 * c3 + c1 * s2 * s3; _y = c1 * s2 * c3 - s1 * c2 * s3;
                        _z = c1 * c2 * s3 - s1 * s2 * c3; _w = c1 * c2 * c3 + s1 * s2 * s3; break;
                    case "ZXY":
                        _x = s1 * c2 * c3 - c1 * s2 * s3; _y = c1 * s2 * c3 + s1 * c2 * s3;
                        _z = c1 * c2 * s3 + s1 * s2 * c3; _w = c1 * c2 * c3 - s1 * s2 * s3; break;
                    case "ZYX":
                        _x = s1 * c2 * c3 - c1 * s2 * s3; _y = c1 * s2 * c3 + s1 * c2 * s3;
                        _z = c1 * c2 * s3 - s1 * s2 * c3; _w = c1 * c2 * c3 + s1 * s2 * s3; break;
                    case "YZX":
                        _x = s1 * c2 * c3 + c1 * s2 * s3; _y = c1 * s2 * c3 + s1 * c2 * s3;
                        _z = c1 * c2 * s3 - s1 * s2 * c3; _w = c1 * c2 * c3 - s1 * s2 * s3; break;
                    case "XZY":
                        _x = s1 * c2 * c3 - c1 * s2 * s3; _y = c1 * s2 * c3 - s1 * c2 * s3;
                        _z = c1 * c2 * s3 + s1 * s2 * c3; _w = c1 * c2 * c3 + s1 * s2 * s3; break;
                    default:
                        UnityEngine.Debug.LogWarning("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + order); break;
                }
                if (update) changed();
                return this;
            }
            public Quaternion setFromAxisAngle(Vector3 axis, double angle)
            {
                double half = angle / 2, s = Math.Sin(half);
                _x = axis.x * s; _y = axis.y * s; _z = axis.z * s; _w = Math.Cos(half);
                changed(); return this;
            }
            public Quaternion setFromRotationMatrix(Matrix4 m)
            {
                var te = m.elements;
                double m11 = te[0], m12 = te[4], m13 = te[8], m21 = te[1], m22 = te[5], m23 = te[9], m31 = te[2], m32 = te[6], m33 = te[10];
                double trace = m11 + m22 + m33;
                if (trace > 0)
                {
                    double s = 0.5 / Math.Sqrt(trace + 1.0);
                    _w = 0.25 / s; _x = (m32 - m23) * s; _y = (m13 - m31) * s; _z = (m21 - m12) * s;
                }
                else if (m11 > m22 && m11 > m33)
                {
                    double s = 2.0 * Math.Sqrt(1.0 + m11 - m22 - m33);
                    _w = (m32 - m23) / s; _x = 0.25 * s; _y = (m12 + m21) / s; _z = (m13 + m31) / s;
                }
                else if (m22 > m33)
                {
                    double s = 2.0 * Math.Sqrt(1.0 + m22 - m11 - m33);
                    _w = (m13 - m31) / s; _x = (m12 + m21) / s; _y = 0.25 * s; _z = (m23 + m32) / s;
                }
                else
                {
                    double s = 2.0 * Math.Sqrt(1.0 + m33 - m11 - m22);
                    _w = (m21 - m12) / s; _x = (m13 + m31) / s; _y = (m23 + m32) / s; _z = 0.25 * s;
                }
                changed(); return this;
            }
            /// setFromUnitVectors(a, b) – a three.js algoritmusa (ellentétes vektoroknál ugyanazt a tengelyt választja).
            public Quaternion setFromUnitVectors(Vector3 vFrom, Vector3 vTo)
            {
                double r = vFrom.dot(vTo) + 1;
                if (r < 2.220446049250313e-16)
                {
                    r = 0;
                    if (Math.Abs(vFrom.x) > Math.Abs(vFrom.z)) { _x = -vFrom.y; _y = vFrom.x; _z = 0; _w = r; }
                    else { _x = 0; _y = -vFrom.z; _z = vFrom.y; _w = r; }
                }
                else
                {
                    _x = vFrom.y * vTo.z - vFrom.z * vTo.y;
                    _y = vFrom.z * vTo.x - vFrom.x * vTo.z;
                    _z = vFrom.x * vTo.y - vFrom.y * vTo.x;
                    _w = r;
                }
                return normalize();
            }
            public double angleTo(Quaternion q) { return 2 * Math.Acos(Math.Abs(MathUtils.clamp(dot(q), -1, 1))); }
            public Quaternion rotateTowards(Quaternion q, double step)
            {
                double angle = angleTo(q);
                if (angle == 0) return this;
                double t = Math.Min(1, step / angle);
                slerp(q, t);
                return this;
            }
            public Quaternion invert() { return conjugate(); }
            public Quaternion conjugate() { _x *= -1; _y *= -1; _z *= -1; changed(); return this; }
            public double dot(Quaternion q) { return _x * q._x + _y * q._y + _z * q._z + _w * q._w; }
            public double lengthSq() { return _x * _x + _y * _y + _z * _z + _w * _w; }
            public double length() { return Math.Sqrt(lengthSq()); }
            public Quaternion normalize()
            {
                double l = length();
                if (l == 0) { _x = 0; _y = 0; _z = 0; _w = 1; }
                else { l = 1 / l; _x *= l; _y *= l; _z *= l; _w *= l; }
                changed(); return this;
            }
            public Quaternion multiply(Quaternion q) { return multiplyQuaternions(this, q); }
            public Quaternion premultiply(Quaternion q) { return multiplyQuaternions(q, this); }
            public Quaternion multiplyQuaternions(Quaternion a, Quaternion b)
            {
                double qax = a._x, qay = a._y, qaz = a._z, qaw = a._w;
                double qbx = b._x, qby = b._y, qbz = b._z, qbw = b._w;
                _x = qax * qbw + qaw * qbx + qay * qbz - qaz * qby;
                _y = qay * qbw + qaw * qby + qaz * qbx - qax * qbz;
                _z = qaz * qbw + qaw * qbz + qax * qby - qay * qbx;
                _w = qaw * qbw - qax * qbx - qay * qby - qaz * qbz;
                changed(); return this;
            }
            public Quaternion slerp(Quaternion qb, double t)
            {
                if (t == 0) return this;
                if (t == 1) return copy(qb);
                double x = _x, y = _y, z = _z, w = _w;
                double cosHalfTheta = w * qb._w + x * qb._x + y * qb._y + z * qb._z;
                if (cosHalfTheta < 0)
                {
                    _w = -qb._w; _x = -qb._x; _y = -qb._y; _z = -qb._z;
                    cosHalfTheta = -cosHalfTheta;
                }
                else { _w = qb._w; _x = qb._x; _y = qb._y; _z = qb._z; }
                if (cosHalfTheta >= 1.0) { _w = w; _x = x; _y = y; _z = z; return this; }
                double sqrSinHalfTheta = 1.0 - cosHalfTheta * cosHalfTheta;
                if (sqrSinHalfTheta <= 2.220446049250313e-16)
                {
                    double s = 1 - t;
                    _w = s * w + t * _w; _x = s * x + t * _x; _y = s * y + t * _y; _z = s * z + t * _z;
                    normalize();
                    return this;
                }
                double sinHalfTheta = Math.Sqrt(sqrSinHalfTheta);
                double halfTheta = Math.Atan2(sinHalfTheta, cosHalfTheta);
                double ratioA = Math.Sin((1 - t) * halfTheta) / sinHalfTheta, ratioB = Math.Sin(t * halfTheta) / sinHalfTheta;
                _w = w * ratioA + _w * ratioB; _x = x * ratioA + _x * ratioB; _y = y * ratioA + _y * ratioB; _z = z * ratioA + _z * ratioB;
                changed(); return this;
            }
            public Quaternion slerpQuaternions(Quaternion qa, Quaternion qb, double t) { return copy(qa).slerp(qb, t); }
            public bool equals(Quaternion q) { return q._x == _x && q._y == _y && q._z == _z && q._w == _w; }
            public Quaternion fromArray(IList<double> a, int offset = 0)
            {
                _x = a[offset]; _y = a[offset + 1]; _z = a[offset + 2]; _w = a[offset + 3];
                changed(); return this;
            }
            public double[] toArray() { return new[] { _x, _y, _z, _w }; }
            public Quaternion fromBufferAttribute(BufferAttribute attr, int index)
            {
                _x = attr.getX(index); _y = attr.getY(index); _z = attr.getZ(index); _w = attr.getW(index);
                changed(); return this;
            }
        }

        // ================================================================== Euler
        /// THREE.Euler (alap sorrend "XYZ"; a játék gyakran "YXZ"-t ad meg).
        public sealed class Euler
        {
            internal double _x, _y, _z;
            internal string _order;
            internal Action _onChangeCallback;
            internal Euler _onChange(Action cb) { _onChangeCallback = cb; return this; }
            void changed() { _onChangeCallback?.Invoke(); }
            static readonly Matrix4 _matrix = new Matrix4();
            static readonly Quaternion _quaternion = new Quaternion();

            public double x { get => _x; set { _x = value; changed(); } }
            public double y { get => _y; set { _y = value; changed(); } }
            public double z { get => _z; set { _z = value; changed(); } }
            public string order { get => _order; set { _order = value; changed(); } }
            public bool isEuler => true;
            public Euler(double x = 0, double y = 0, double z = 0, string order = "XYZ") { _x = x; _y = y; _z = z; _order = order ?? "XYZ"; }
            public Euler set(double x, double y, double z, string order = null)
            {
                _x = x; _y = y; _z = z; _order = order ?? _order;
                changed(); return this;
            }
            public Euler clone() { return new Euler(_x, _y, _z, _order); }
            public Euler copy(Euler e) { _x = e._x; _y = e._y; _z = e._z; _order = e._order; changed(); return this; }
            public Euler setFromRotationMatrix(Matrix4 m, string order = null, bool update = true)
            {
                order = order ?? _order;
                var te = m.elements;
                double m11 = te[0], m12 = te[4], m13 = te[8];
                double m21 = te[1], m22 = te[5], m23 = te[9];
                double m31 = te[2], m32 = te[6], m33 = te[10];
                switch (order)
                {
                    case "XYZ":
                        _y = Math.Asin(MathUtils.clamp(m13, -1, 1));
                        if (Math.Abs(m13) < 0.9999999) { _x = Math.Atan2(-m23, m33); _z = Math.Atan2(-m12, m11); }
                        else { _x = Math.Atan2(m32, m22); _z = 0; }
                        break;
                    case "YXZ":
                        _x = Math.Asin(-MathUtils.clamp(m23, -1, 1));
                        if (Math.Abs(m23) < 0.9999999) { _y = Math.Atan2(m13, m33); _z = Math.Atan2(m21, m22); }
                        else { _y = Math.Atan2(-m31, m11); _z = 0; }
                        break;
                    case "ZXY":
                        _x = Math.Asin(MathUtils.clamp(m32, -1, 1));
                        if (Math.Abs(m32) < 0.9999999) { _y = Math.Atan2(-m31, m33); _z = Math.Atan2(-m12, m22); }
                        else { _y = 0; _z = Math.Atan2(m21, m11); }
                        break;
                    case "ZYX":
                        _y = Math.Asin(-MathUtils.clamp(m31, -1, 1));
                        if (Math.Abs(m31) < 0.9999999) { _x = Math.Atan2(m32, m33); _z = Math.Atan2(m21, m11); }
                        else { _x = 0; _z = Math.Atan2(-m12, m22); }
                        break;
                    case "YZX":
                        _z = Math.Asin(MathUtils.clamp(m21, -1, 1));
                        if (Math.Abs(m21) < 0.9999999) { _x = Math.Atan2(-m23, m22); _y = Math.Atan2(-m31, m11); }
                        else { _x = 0; _y = Math.Atan2(m13, m33); }
                        break;
                    case "XZY":
                        _z = Math.Asin(-MathUtils.clamp(m12, -1, 1));
                        if (Math.Abs(m12) < 0.9999999) { _x = Math.Atan2(m32, m22); _y = Math.Atan2(m13, m11); }
                        else { _x = Math.Atan2(-m23, m33); _y = 0; }
                        break;
                    default:
                        UnityEngine.Debug.LogWarning("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + order); break;
                }
                _order = order;
                if (update) changed();
                return this;
            }
            public Euler setFromQuaternion(Quaternion q, string order = null, bool update = true)
            {
                _matrix.makeRotationFromQuaternion(q);
                return setFromRotationMatrix(_matrix, order, update);
            }
            public Euler setFromVector3(Vector3 v, string order = null) { return set(v.x, v.y, v.z, order ?? _order); }
            public Euler reorder(string newOrder)
            {
                _quaternion.setFromEuler(this);
                return setFromQuaternion(_quaternion, newOrder);
            }
            public bool equals(Euler e) { return e._x == _x && e._y == _y && e._z == _z && e._order == _order; }
            public object[] toArray() { return new object[] { _x, _y, _z, _order }; }
        }

        // ================================================================== Matrix3
        /// THREE.Matrix3 (elements oszlopfolytonos, mint a three.js).
        public sealed class Matrix3
        {
            [ThreadStatic] static double[] _mm9;
            public readonly double[] elements = new double[9];
            public bool isMatrix3 => true;
            public Matrix3() { identity(); }
            /// set(n11, n12, … n33) – SOR szerinti bemenet, mint a three.js.
            public Matrix3 set(double n11, double n12, double n13, double n21, double n22, double n23, double n31, double n32, double n33)
            {
                var te = elements;
                te[0] = n11; te[1] = n21; te[2] = n31;
                te[3] = n12; te[4] = n22; te[5] = n32;
                te[6] = n13; te[7] = n23; te[8] = n33;
                return this;
            }
            public Matrix3 identity() { return set(1, 0, 0, 0, 1, 0, 0, 0, 1); }
            public Matrix3 copy(Matrix3 m) { Array.Copy(m.elements, elements, 9); return this; }
            public Matrix3 clone() { return new Matrix3().copy(this); }
            public Matrix3 setFromMatrix4(Matrix4 m)
            {
                var me = m.elements;
                return set(me[0], me[4], me[8], me[1], me[5], me[9], me[2], me[6], me[10]);
            }
            /// getNormalMatrix(m4) – a bal felső 3x3 inverz-transzponáltja.
            public Matrix3 getNormalMatrix(Matrix4 m) { return setFromMatrix4(m).invert().transpose(); }
            public Matrix3 multiply(Matrix3 m) { return multiplyMatrices(this, m); }
            public Matrix3 premultiply(Matrix3 m) { return multiplyMatrices(m, this); }
            public Matrix3 multiplyMatrices(Matrix3 a, Matrix3 b)
            {
                var ae = a.elements; var be = b.elements; var r = _mm9 ?? (_mm9 = new double[9]);
                for (int i = 0; i < 3; i++)
                    for (int j = 0; j < 3; j++)
                        r[j * 3 + i] = ae[i] * be[j * 3] + ae[3 + i] * be[j * 3 + 1] + ae[6 + i] * be[j * 3 + 2];
                Array.Copy(r, elements, 9);
                return this;
            }
            public Matrix3 multiplyScalar(double s) { for (int i = 0; i < 9; i++) elements[i] *= s; return this; }
            public double determinant()
            {
                var te = elements;
                double a = te[0], b = te[1], c = te[2], d = te[3], e = te[4], f = te[5], g = te[6], h = te[7], i = te[8];
                return a * e * i - a * f * h - b * d * i + b * f * g + c * d * h - c * e * g;
            }
            public Matrix3 invert()
            {
                var te = elements;
                double n11 = te[0], n21 = te[1], n31 = te[2], n12 = te[3], n22 = te[4], n32 = te[5], n13 = te[6], n23 = te[7], n33 = te[8];
                double t11 = n33 * n22 - n32 * n23, t12 = n32 * n13 - n33 * n12, t13 = n23 * n12 - n22 * n13;
                double det = n11 * t11 + n21 * t12 + n31 * t13;
                if (det == 0) return set(0, 0, 0, 0, 0, 0, 0, 0, 0);
                double inv = 1 / det;
                te[0] = t11 * inv;
                te[1] = (n31 * n23 - n33 * n21) * inv;
                te[2] = (n32 * n21 - n31 * n22) * inv;
                te[3] = t12 * inv;
                te[4] = (n33 * n11 - n31 * n13) * inv;
                te[5] = (n31 * n12 - n32 * n11) * inv;
                te[6] = t13 * inv;
                te[7] = (n21 * n13 - n23 * n11) * inv;
                te[8] = (n22 * n11 - n21 * n12) * inv;
                return this;
            }
            public Matrix3 transpose()
            {
                var m = elements; double t;
                t = m[1]; m[1] = m[3]; m[3] = t;
                t = m[2]; m[2] = m[6]; m[6] = t;
                t = m[5]; m[5] = m[7]; m[7] = t;
                return this;
            }
            public Matrix3 setUvTransform(double tx, double ty, double sx, double sy, double rotation, double cx, double cy)
            {
                double c = Math.Cos(rotation), s = Math.Sin(rotation);
                return set(sx * c, sx * s, -sx * (c * cx + s * cy) + cx + tx,
                           -sy * s, sy * c, -sy * (-s * cx + c * cy) + cy + ty,
                           0, 0, 1);
            }
            public Matrix3 fromArray(IList<double> a, int offset = 0) { for (int i = 0; i < 9; i++) elements[i] = a[i + offset]; return this; }
            public double[] toArray() { return (double[])elements.Clone(); }
        }

        // ================================================================== Matrix4
        /// THREE.Matrix4 (elements oszlopfolytonos, three.js-koordinátákban; Unity-be csak a Coord váltja át).
        public sealed class Matrix4
        {
            [ThreadStatic] static double[] _mm16;
            public readonly double[] elements = new double[16];
            public bool isMatrix4 => true;
            static readonly Vector3 _v1 = new Vector3();
            static readonly Matrix4 _m1 = new Matrix4(true);
            static readonly Vector3 _zero = new Vector3(0, 0, 0), _one = new Vector3(1, 1, 1);
            static readonly Vector3 _x = new Vector3(), _y = new Vector3(), _z = new Vector3();
            static readonly Quaternion _q = new Quaternion();
            Matrix4(bool _) { identity(); }
            /// new Matrix4() – egységmátrix.
            public Matrix4() { identity(); }
            /// set(n11 … n44) – SOR szerinti bemenet.
            public Matrix4 set(double n11, double n12, double n13, double n14, double n21, double n22, double n23, double n24,
                               double n31, double n32, double n33, double n34, double n41, double n42, double n43, double n44)
            {
                var te = elements;
                te[0] = n11; te[4] = n12; te[8] = n13; te[12] = n14;
                te[1] = n21; te[5] = n22; te[9] = n23; te[13] = n24;
                te[2] = n31; te[6] = n32; te[10] = n33; te[14] = n34;
                te[3] = n41; te[7] = n42; te[11] = n43; te[15] = n44;
                return this;
            }
            public Matrix4 identity() { return set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1); }
            public Matrix4 clone() { return new Matrix4().fromArray(elements); }
            public Matrix4 copy(Matrix4 m) { Array.Copy(m.elements, elements, 16); return this; }
            public Matrix4 copyPosition(Matrix4 m)
            {
                elements[12] = m.elements[12]; elements[13] = m.elements[13]; elements[14] = m.elements[14];
                return this;
            }
            public Matrix4 setFromMatrix3(Matrix3 m)
            {
                var me = m.elements;
                return set(me[0], me[3], me[6], 0, me[1], me[4], me[7], 0, me[2], me[5], me[8], 0, 0, 0, 0, 1);
            }
            public Matrix4 extractBasis(Vector3 xAxis, Vector3 yAxis, Vector3 zAxis)
            {
                xAxis.setFromMatrixColumn(this, 0); yAxis.setFromMatrixColumn(this, 1); zAxis.setFromMatrixColumn(this, 2);
                return this;
            }
            public Matrix4 makeBasis(Vector3 xAxis, Vector3 yAxis, Vector3 zAxis)
            {
                return set(xAxis.x, yAxis.x, zAxis.x, 0, xAxis.y, yAxis.y, zAxis.y, 0, xAxis.z, yAxis.z, zAxis.z, 0, 0, 0, 0, 1);
            }
            public Matrix4 extractRotation(Matrix4 m)
            {
                var te = elements; var me = m.elements;
                double sX = 1 / _v1.setFromMatrixColumn(m, 0).length();
                double sY = 1 / _v1.setFromMatrixColumn(m, 1).length();
                double sZ = 1 / _v1.setFromMatrixColumn(m, 2).length();
                te[0] = me[0] * sX; te[1] = me[1] * sX; te[2] = me[2] * sX; te[3] = 0;
                te[4] = me[4] * sY; te[5] = me[5] * sY; te[6] = me[6] * sY; te[7] = 0;
                te[8] = me[8] * sZ; te[9] = me[9] * sZ; te[10] = me[10] * sZ; te[11] = 0;
                te[12] = 0; te[13] = 0; te[14] = 0; te[15] = 1;
                return this;
            }
            public Matrix4 makeRotationFromEuler(Euler e)
            {
                // a forgatási rész a three.js-ével azonos (kvaternión-úton), a pozíció 0, az alsó sor (0,0,0,1)
                return makeRotationFromQuaternion(_q.setFromEuler(e, false));
            }
            public Matrix4 makeRotationFromQuaternion(Quaternion q) { return compose(_zero, q, _one); }
            /// lookAt(eye, target, up) – a three.js szabálya szerint (a mátrix +Z tengelye eye−target irányú).
            public Matrix4 lookAt(Vector3 eye, Vector3 target, Vector3 up)
            {
                var te = elements;
                _z.subVectors(eye, target);
                if (_z.lengthSq() == 0) _z.z = 1;
                _z.normalize();
                _x.crossVectors(up, _z);
                if (_x.lengthSq() == 0)
                {
                    if (Math.Abs(up.z) == 1) _z.x += 0.0001; else _z.z += 0.0001;
                    _z.normalize();
                    _x.crossVectors(up, _z);
                }
                _x.normalize();
                _y.crossVectors(_z, _x);
                te[0] = _x.x; te[4] = _y.x; te[8] = _z.x;
                te[1] = _x.y; te[5] = _y.y; te[9] = _z.y;
                te[2] = _x.z; te[6] = _y.z; te[10] = _z.z;
                return this;
            }
            public Matrix4 multiply(Matrix4 m) { return multiplyMatrices(this, m); }
            public Matrix4 premultiply(Matrix4 m) { return multiplyMatrices(m, this); }
            public Matrix4 multiplyMatrices(Matrix4 a, Matrix4 b)
            {
                var ae = a.elements; var be = b.elements; var r = _mm16 ?? (_mm16 = new double[16]);   /* 2026-12-16: újrahasznosított átmeneti tömb (nincs képkockánkénti szemét) */
                for (int i = 0; i < 4; i++)
                    for (int j = 0; j < 4; j++)
                        r[j * 4 + i] = ae[i] * be[j * 4] + ae[4 + i] * be[j * 4 + 1] + ae[8 + i] * be[j * 4 + 2] + ae[12 + i] * be[j * 4 + 3];
                Array.Copy(r, elements, 16);
                return this;
            }
            public Matrix4 multiplyScalar(double s) { for (int i = 0; i < 16; i++) elements[i] *= s; return this; }
            public double determinant()
            {
                var te = elements;
                double n11 = te[0], n12 = te[4], n13 = te[8], n14 = te[12];
                double n21 = te[1], n22 = te[5], n23 = te[9], n24 = te[13];
                double n31 = te[2], n32 = te[6], n33 = te[10], n34 = te[14];
                double n41 = te[3], n42 = te[7], n43 = te[11], n44 = te[15];
                return n41 * (+n14 * n23 * n32 - n13 * n24 * n32 - n14 * n22 * n33 + n12 * n24 * n33 + n13 * n22 * n34 - n12 * n23 * n34)
                     + n42 * (+n11 * n23 * n34 - n11 * n24 * n33 + n14 * n21 * n33 - n13 * n21 * n34 + n13 * n24 * n31 - n14 * n23 * n31)
                     + n43 * (+n11 * n24 * n32 - n11 * n22 * n34 - n14 * n21 * n32 + n12 * n21 * n34 + n14 * n22 * n31 - n12 * n24 * n31)
                     + n44 * (-n13 * n22 * n31 - n11 * n23 * n32 + n11 * n22 * n33 + n13 * n21 * n32 - n12 * n21 * n33 + n12 * n23 * n31);
            }
            public Matrix4 transpose()
            {
                var te = elements; double t;
                t = te[1]; te[1] = te[4]; te[4] = t;
                t = te[2]; te[2] = te[8]; te[8] = t;
                t = te[6]; te[6] = te[9]; te[9] = t;
                t = te[3]; te[3] = te[12]; te[12] = t;
                t = te[7]; te[7] = te[13]; te[13] = t;
                t = te[11]; te[11] = te[14]; te[14] = t;
                return this;
            }
            public Matrix4 setPosition(double x, double y, double z) { elements[12] = x; elements[13] = y; elements[14] = z; return this; }
            public Matrix4 setPosition(Vector3 v) { return setPosition(v.x, v.y, v.z); }
            /// invert() – szinguláris mátrixra nullmátrix, mint a three.js.
            public Matrix4 invert()
            {
                var te = elements;
                double n11 = te[0], n21 = te[1], n31 = te[2], n41 = te[3],
                       n12 = te[4], n22 = te[5], n32 = te[6], n42 = te[7],
                       n13 = te[8], n23 = te[9], n33 = te[10], n43 = te[11],
                       n14 = te[12], n24 = te[13], n34 = te[14], n44 = te[15];
                double t11 = n23 * n34 * n42 - n24 * n33 * n42 + n24 * n32 * n43 - n22 * n34 * n43 - n23 * n32 * n44 + n22 * n33 * n44;
                double t12 = n14 * n33 * n42 - n13 * n34 * n42 - n14 * n32 * n43 + n12 * n34 * n43 + n13 * n32 * n44 - n12 * n33 * n44;
                double t13 = n13 * n24 * n42 - n14 * n23 * n42 + n14 * n22 * n43 - n12 * n24 * n43 - n13 * n22 * n44 + n12 * n23 * n44;
                double t14 = n14 * n23 * n32 - n13 * n24 * n32 - n14 * n22 * n33 + n12 * n24 * n33 + n13 * n22 * n34 - n12 * n23 * n34;
                double det = n11 * t11 + n21 * t12 + n31 * t13 + n41 * t14;
                if (det == 0) return set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
                double d = 1 / det;
                te[0] = t11 * d;
                te[1] = (n24 * n33 * n41 - n23 * n34 * n41 - n24 * n31 * n43 + n21 * n34 * n43 + n23 * n31 * n44 - n21 * n33 * n44) * d;
                te[2] = (n22 * n34 * n41 - n24 * n32 * n41 + n24 * n31 * n42 - n21 * n34 * n42 - n22 * n31 * n44 + n21 * n32 * n44) * d;
                te[3] = (n23 * n32 * n41 - n22 * n33 * n41 - n23 * n31 * n42 + n21 * n33 * n42 + n22 * n31 * n43 - n21 * n32 * n43) * d;
                te[4] = t12 * d;
                te[5] = (n13 * n34 * n41 - n14 * n33 * n41 + n14 * n31 * n43 - n11 * n34 * n43 - n13 * n31 * n44 + n11 * n33 * n44) * d;
                te[6] = (n14 * n32 * n41 - n12 * n34 * n41 - n14 * n31 * n42 + n11 * n34 * n42 + n12 * n31 * n44 - n11 * n32 * n44) * d;
                te[7] = (n12 * n33 * n41 - n13 * n32 * n41 + n13 * n31 * n42 - n11 * n33 * n42 - n12 * n31 * n43 + n11 * n32 * n43) * d;
                te[8] = t13 * d;
                te[9] = (n14 * n23 * n41 - n13 * n24 * n41 - n14 * n21 * n43 + n11 * n24 * n43 + n13 * n21 * n44 - n11 * n23 * n44) * d;
                te[10] = (n12 * n24 * n41 - n14 * n22 * n41 + n14 * n21 * n42 - n11 * n24 * n42 - n12 * n21 * n44 + n11 * n22 * n44) * d;
                te[11] = (n13 * n22 * n41 - n12 * n23 * n41 - n13 * n21 * n42 + n11 * n23 * n42 + n12 * n21 * n43 - n11 * n22 * n43) * d;
                te[12] = t14 * d;
                te[13] = (n13 * n24 * n31 - n14 * n23 * n31 + n14 * n21 * n33 - n11 * n24 * n33 - n13 * n21 * n34 + n11 * n23 * n34) * d;
                te[14] = (n14 * n22 * n31 - n12 * n24 * n31 - n14 * n21 * n32 + n11 * n24 * n32 + n12 * n21 * n34 - n11 * n22 * n34) * d;
                te[15] = (n12 * n23 * n31 - n13 * n22 * n31 + n13 * n21 * n32 - n11 * n23 * n32 - n12 * n21 * n33 + n11 * n22 * n33) * d;
                return this;
            }
            public Matrix4 scale(Vector3 v)
            {
                var te = elements;
                te[0] *= v.x; te[4] *= v.y; te[8] *= v.z;
                te[1] *= v.x; te[5] *= v.y; te[9] *= v.z;
                te[2] *= v.x; te[6] *= v.y; te[10] *= v.z;
                te[3] *= v.x; te[7] *= v.y; te[11] *= v.z;
                return this;
            }
            public double getMaxScaleOnAxis()
            {
                var te = elements;
                double sx = te[0] * te[0] + te[1] * te[1] + te[2] * te[2];
                double sy = te[4] * te[4] + te[5] * te[5] + te[6] * te[6];
                double sz = te[8] * te[8] + te[9] * te[9] + te[10] * te[10];
                return Math.Sqrt(Math.Max(sx, Math.Max(sy, sz)));
            }
            public Matrix4 makeTranslation(double x, double y, double z) { return set(1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z, 0, 0, 0, 1); }
            public Matrix4 makeTranslation(Vector3 v) { return makeTranslation(v.x, v.y, v.z); }
            public Matrix4 makeRotationX(double theta)
            {
                double c = Math.Cos(theta), s = Math.Sin(theta);
                return set(1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0, 0, 0, 0, 1);
            }
            public Matrix4 makeRotationY(double theta)
            {
                double c = Math.Cos(theta), s = Math.Sin(theta);
                return set(c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0, 0, 0, 0, 1);
            }
            public Matrix4 makeRotationZ(double theta)
            {
                double c = Math.Cos(theta), s = Math.Sin(theta);
                return set(c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
            }
            public Matrix4 makeRotationAxis(Vector3 axis, double angle)
            {
                double c = Math.Cos(angle), s = Math.Sin(angle), t = 1 - c;
                double x = axis.x, y = axis.y, z = axis.z, tx = t * x, ty = t * y;
                return set(tx * x + c, tx * y - s * z, tx * z + s * y, 0,
                           tx * y + s * z, ty * y + c, ty * z - s * x, 0,
                           tx * z - s * y, ty * z + s * x, t * z * z + c, 0,
                           0, 0, 0, 1);
            }
            public Matrix4 makeScale(double x, double y, double z) { return set(x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1); }
            public Matrix4 makeShear(double xy, double xz, double yx, double yz, double zx, double zy)
            {
                return set(1, yx, zx, 0, xy, 1, zy, 0, xz, yz, 1, 0, 0, 0, 0, 1);
            }
            public Matrix4 compose(Vector3 position, Quaternion quaternion, Vector3 scale)
            {
                var te = elements;
                double x = quaternion._x, y = quaternion._y, z = quaternion._z, w = quaternion._w;
                double x2 = x + x, y2 = y + y, z2 = z + z;
                double xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2;
                double wx = w * x2, wy = w * y2, wz = w * z2;
                double sx = scale.x, sy = scale.y, sz = scale.z;
                te[0] = (1 - (yy + zz)) * sx; te[1] = (xy + wz) * sx; te[2] = (xz - wy) * sx; te[3] = 0;
                te[4] = (xy - wz) * sy; te[5] = (1 - (xx + zz)) * sy; te[6] = (yz + wx) * sy; te[7] = 0;
                te[8] = (xz + wy) * sz; te[9] = (yz - wx) * sz; te[10] = (1 - (xx + yy)) * sz; te[11] = 0;
                te[12] = position.x; te[13] = position.y; te[14] = position.z; te[15] = 1;
                return this;
            }
            public Matrix4 decompose(Vector3 position, Quaternion quaternion, Vector3 scale)
            {
                var te = elements;
                double sx = _v1.set(te[0], te[1], te[2]).length();
                double sy = _v1.set(te[4], te[5], te[6]).length();
                double sz = _v1.set(te[8], te[9], te[10]).length();
                if (determinant() < 0) sx = -sx;
                position.x = te[12]; position.y = te[13]; position.z = te[14];
                _m1.copy(this);
                double isx = 1 / sx, isy = 1 / sy, isz = 1 / sz;
                var m = _m1.elements;
                m[0] *= isx; m[1] *= isx; m[2] *= isx;
                m[4] *= isy; m[5] *= isy; m[6] *= isy;
                m[8] *= isz; m[9] *= isz; m[10] *= isz;
                quaternion.setFromRotationMatrix(_m1);
                scale.x = sx; scale.y = sy; scale.z = sz;
                return this;
            }
            public Matrix4 makePerspective(double left, double right, double top, double bottom, double near, double far)
            {
                var te = elements;
                double x = 2 * near / (right - left), y = 2 * near / (top - bottom);
                double a = (right + left) / (right - left), b = (top + bottom) / (top - bottom);
                double c = -(far + near) / (far - near), d = -2 * far * near / (far - near);
                te[0] = x; te[4] = 0; te[8] = a; te[12] = 0;
                te[1] = 0; te[5] = y; te[9] = b; te[13] = 0;
                te[2] = 0; te[6] = 0; te[10] = c; te[14] = d;
                te[3] = 0; te[7] = 0; te[11] = -1; te[15] = 0;
                return this;
            }
            public Matrix4 makeOrthographic(double left, double right, double top, double bottom, double near, double far)
            {
                var te = elements;
                double w = 1.0 / (right - left), h = 1.0 / (top - bottom), p = 1.0 / (far - near);
                double x = (right + left) * w, y = (top + bottom) * h, z = (far + near) * p;
                te[0] = 2 * w; te[4] = 0; te[8] = 0; te[12] = -x;
                te[1] = 0; te[5] = 2 * h; te[9] = 0; te[13] = -y;
                te[2] = 0; te[6] = 0; te[10] = -2 * p; te[14] = -z;
                te[3] = 0; te[7] = 0; te[11] = 0; te[15] = 1;
                return this;
            }
            public bool equals(Matrix4 m) { for (int i = 0; i < 16; i++) if (elements[i] != m.elements[i]) return false; return true; }
            /// fromArray – oszlopfolytonos tömbből (pl. WebXR pose.transform.matrix).
            public Matrix4 fromArray(IList<double> a, int offset = 0) { for (int i = 0; i < 16; i++) elements[i] = a[i + offset]; return this; }
            public Matrix4 fromArray(float[] a, int offset = 0) { for (int i = 0; i < 16; i++) elements[i] = a[i + offset]; return this; }
            public double[] toArray() { return (double[])elements.Clone(); }
            public float[] toArray(float[] target, int offset = 0)
            {
                if (target == null) target = new float[offset + 16];
                for (int i = 0; i < 16; i++) target[offset + i] = (float)elements[i];
                return target;
            }
        }

        // ================================================================== Color
        /// THREE.Color – lineáris munkatérben (r,g,b 0..1). CSS-szöveg és hex szám is megadható.
        public sealed class Color
        {
            public double r, g, b;
            public bool isColor => true;
            static readonly HSL _hslA = new HSL(), _hslB = new HSL();

            internal static double SRGBToLinear(double c) { return c < 0.04045 ? c * 0.0773993808 : Math.Pow(c * 0.9478672986 + 0.0521327014, 2.4); }
            internal static double LinearToSRGB(double c) { return c < 0.0031308 ? c * 12.92 : 1.055 * Math.Pow(c, 0.41666) - 0.055; }
            /// munkatérből (lineáris) a kért színtérbe.
            void toSpace(string cs, out double R, out double G, out double B)
            {
                if (cs == SRGBColorSpace) { R = LinearToSRGB(r); G = LinearToSRGB(g); B = LinearToSRGB(b); }
                else { R = r; G = g; B = b; }
            }
            /// a megadott színtérből a munkatérbe (lineáris).
            void fromSpace(string cs)
            {
                if (cs == SRGBColorSpace) { r = SRGBToLinear(r); g = SRGBToLinear(g); b = SRGBToLinear(b); }
            }

            /// new Color() – fehér.
            public Color() { r = 1; g = 1; b = 1; }
            /// new Color("#8a6a4a" | "rgb(…)" | "hsl(…)" | "white" …) – sRGB-ből lineárisra.
            public Color(string css) { r = 1; g = 1; b = 1; setStyle(css); }
            /// new Color(0xffd166) – sRGB hex.
            public Color(int hex) { setHex(hex); }
            /// new Color(r, g, b) – közvetlenül a munkatérben (lineáris), mint setRGB.
            public Color(double r, double g, double b) { setRGB(r, g, b); }
            public Color(Color c) { copy(c); }
            public static implicit operator Color(string css) { return css == null ? null : new Color(css); }
            public static implicit operator Color(int hex) { return new Color(hex); }
            /// set(x) – Color, string, int vagy szám.
            public Color set(object value)
            {
                if (value is Color c) copy(c);
                else if (value is string s) setStyle(s);
                else if (value is int i) setHex(i);
                else if (value is long l) setHex((int)l);
                else if (value is uint u) setHex(unchecked((int)u));
                else if (value is double d) setHex((int)Math.Floor(d));
                else if (value is float f) setHex((int)Math.Floor(f));
                return this;
            }
            public Color setScalar(double s) { r = s; g = s; b = s; return this; }
            public Color setHex(int hex, string colorSpace = SRGBColorSpace)
            {
                hex = (int)Math.Floor((double)hex);
                r = ((hex >> 16) & 255) / 255.0;
                g = ((hex >> 8) & 255) / 255.0;
                b = (hex & 255) / 255.0;
                fromSpace(colorSpace);
                return this;
            }
            public Color setRGB(double r, double g, double b, string colorSpace = LinearSRGBColorSpace)
            {
                this.r = r; this.g = g; this.b = b;
                fromSpace(colorSpace);
                return this;
            }
            static double hue2rgb(double p, double q, double t)
            {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1.0 / 6) return p + (q - p) * 6 * t;
                if (t < 1.0 / 2) return q;
                if (t < 2.0 / 3) return p + (q - p) * 6 * (2.0 / 3 - t);
                return p;
            }
            public Color setHSL(double h, double s, double l, string colorSpace = LinearSRGBColorSpace)
            {
                h = MathUtils.euclideanModulo(h, 1);
                s = MathUtils.clamp(s, 0, 1);
                l = MathUtils.clamp(l, 0, 1);
                if (s == 0) { r = g = b = l; }
                else
                {
                    double p = l <= 0.5 ? l * (1 + s) : l + s - (l * s);
                    double q = (2 * l) - p;
                    r = hue2rgb(q, p, h + 1.0 / 3);
                    g = hue2rgb(q, p, h);
                    b = hue2rgb(q, p, h - 1.0 / 3);
                }
                fromSpace(colorSpace);
                return this;
            }
            public Color setStyle(string css, string colorSpace = SRGBColorSpace)
            {
                if (css == null) return this;
                if (Css.ParseColor(css, out double R, out double G, out double B, out double A))
                {
                    if (A < 1) UnityEngine.Debug.LogWarning("THREE.Color: Alpha component of " + css + " will be ignored.");
                    setRGB(R, G, B, colorSpace);
                }
                else UnityEngine.Debug.LogWarning("THREE.Color: Unknown color " + css);
                return this;
            }
            public Color setColorName(string name, string colorSpace = SRGBColorSpace)
            {
                if (name != null && Css.ParseColor(name.ToLowerInvariant(), out double R, out double G, out double B, out double A)) setRGB(R, G, B, colorSpace);
                else UnityEngine.Debug.LogWarning("THREE.Color: Unknown color " + name);
                return this;
            }
            public Color clone() { return new Color(r, g, b); }
            public Color copy(Color c) { r = c.r; g = c.g; b = c.b; return this; }
            public Color copySRGBToLinear(Color c) { r = SRGBToLinear(c.r); g = SRGBToLinear(c.g); b = SRGBToLinear(c.b); return this; }
            public Color copyLinearToSRGB(Color c) { r = LinearToSRGB(c.r); g = LinearToSRGB(c.g); b = LinearToSRGB(c.b); return this; }
            public Color convertSRGBToLinear() { return copySRGBToLinear(this); }
            public Color convertLinearToSRGB() { return copyLinearToSRGB(this); }
            public int getHex(string colorSpace = SRGBColorSpace)
            {
                toSpace(colorSpace, out double R, out double G, out double B);
                int ri = (int)JsNum.Round(MathUtils.clamp(R * 255, 0, 255));
                int gi = (int)JsNum.Round(MathUtils.clamp(G * 255, 0, 255));
                int bi = (int)JsNum.Round(MathUtils.clamp(B * 255, 0, 255));
                return ri * 65536 + gi * 256 + bi;
            }
            /// getHexString() – "ffd166" (sRGB, kisbetűs, 6 jegy).
            public string getHexString(string colorSpace = SRGBColorSpace) { return getHex(colorSpace).ToString("x6"); }
            public HSL getHSL(HSL target, string colorSpace = SRGBColorSpace)
            {
                toSpace(colorSpace, out double R, out double G, out double B);
                double max = Math.Max(R, Math.Max(G, B)), min = Math.Min(R, Math.Min(G, B));
                double hue, saturation, lightness = (min + max) / 2.0;
                if (min == max) { hue = 0; saturation = 0; }
                else
                {
                    double delta = max - min;
                    saturation = lightness <= 0.5 ? delta / (max + min) : delta / (2 - max - min);
                    if (max == R) hue = (G - B) / delta + (G < B ? 6 : 0);
                    else if (max == G) hue = (B - R) / delta + 2;
                    else hue = (R - G) / delta + 4;
                    hue /= 6;
                }
                target.h = hue; target.s = saturation; target.l = lightness;
                return target;
            }
            public string getStyle(string colorSpace = SRGBColorSpace)
            {
                toSpace(colorSpace, out double R, out double G, out double B);
                var ci = CultureInfo.InvariantCulture;
                if (colorSpace != SRGBColorSpace)
                    return "color(" + colorSpace + " " + R.ToString("0.000", ci) + " " + G.ToString("0.000", ci) + " " + B.ToString("0.000", ci) + ")";
                return "rgb(" + ((int)JsNum.Round(R * 255)).ToString(ci) + "," + ((int)JsNum.Round(G * 255)).ToString(ci) + "," + ((int)JsNum.Round(B * 255)).ToString(ci) + ")";
            }
            public Color offsetHSL(double h, double s, double l)
            {
                // a three.js munkatérben (lineáris) számol
                getHSL(_hslA, LinearSRGBColorSpace);
                return setHSL(_hslA.h + h, _hslA.s + s, _hslA.l + l);
            }
            public Color add(Color c) { r += c.r; g += c.g; b += c.b; return this; }
            public Color addColors(Color a, Color c) { r = a.r + c.r; g = a.g + c.g; b = a.b + c.b; return this; }
            public Color addScalar(double s) { r += s; g += s; b += s; return this; }
            public Color sub(Color c) { r = Math.Max(0, r - c.r); g = Math.Max(0, g - c.g); b = Math.Max(0, b - c.b); return this; }
            public Color multiply(Color c) { r *= c.r; g *= c.g; b *= c.b; return this; }
            public Color multiplyScalar(double s) { r *= s; g *= s; b *= s; return this; }
            public Color lerp(Color c, double alpha) { r += (c.r - r) * alpha; g += (c.g - g) * alpha; b += (c.b - b) * alpha; return this; }
            public Color lerpColors(Color a, Color c, double alpha)
            {
                r = a.r + (c.r - a.r) * alpha; g = a.g + (c.g - a.g) * alpha; b = a.b + (c.b - a.b) * alpha;
                return this;
            }
            public Color lerpHSL(Color c, double alpha)
            {
                getHSL(_hslA, LinearSRGBColorSpace);
                c.getHSL(_hslB, LinearSRGBColorSpace);
                double h = MathUtils.lerp(_hslA.h, _hslB.h, alpha);
                double s = MathUtils.lerp(_hslA.s, _hslB.s, alpha);
                double l = MathUtils.lerp(_hslA.l, _hslB.l, alpha);
                setHSL(h, s, l);
                return this;
            }
            public bool equals(Color c) { return c.r == r && c.g == g && c.b == b; }
            public Color fromArray(IList<double> a, int offset = 0) { r = a[offset]; g = a[offset + 1]; b = a[offset + 2]; return this; }
            public double[] toArray() { return new[] { r, g, b }; }
            public Color fromBufferAttribute(BufferAttribute attr, int index) { r = attr.getX(index); g = attr.getY(index); b = attr.getZ(index); return this; }
        }

        /// getHSL célobjektuma ({ h, s, l }).
        public sealed class HSL { public double h, s, l; }

        // ================================================================== Box3
        /// THREE.Box3.
        public sealed class Box3
        {
            public Vector3 min, max;
            public bool isBox3 => true;
            static readonly Vector3 _vector = new Vector3();
            static readonly Box3 _box = new Box3();
            static readonly Vector3[] _points = { new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3() };
            /// new Box3() – üres doboz (min = +∞, max = −∞).
            public Box3(Vector3 min = null, Vector3 max = null)
            {
                this.min = min ?? new Vector3(double.PositiveInfinity, double.PositiveInfinity, double.PositiveInfinity);
                this.max = max ?? new Vector3(double.NegativeInfinity, double.NegativeInfinity, double.NegativeInfinity);
            }
            public Box3 set(Vector3 min, Vector3 max) { this.min.copy(min); this.max.copy(max); return this; }
            public Box3 setFromArray(IList<double> a)
            {
                makeEmpty();
                for (int i = 0; i + 2 < a.Count; i += 3) expandByPoint(_vector.fromArray(a, i));
                return this;
            }
            public Box3 setFromBufferAttribute(BufferAttribute attr)
            {
                makeEmpty();
                for (int i = 0, n = attr.count; i < n; i++) expandByPoint(_vector.fromBufferAttribute(attr, i));
                return this;
            }
            public Box3 setFromPoints(IList<Vector3> points)
            {
                makeEmpty();
                for (int i = 0; i < points.Count; i++) expandByPoint(points[i]);
                return this;
            }
            public Box3 setFromCenterAndSize(Vector3 center, Vector3 size)
            {
                var half = _vector.copy(size).multiplyScalar(0.5);
                min.copy(center).sub(half);
                max.copy(center).add(half);
                return this;
            }
            /// setFromObject(o, precise) – a világtérbeli befoglaló doboz (updateMatrixWorld-del).
            public Box3 setFromObject(Object3D o, bool precise = false) { makeEmpty(); return expandByObject(o, precise); }
            public Box3 clone() { return new Box3().copy(this); }
            public Box3 copy(Box3 b) { min.copy(b.min); max.copy(b.max); return this; }
            public Box3 makeEmpty()
            {
                min.x = min.y = min.z = double.PositiveInfinity;
                max.x = max.y = max.z = double.NegativeInfinity;
                return this;
            }
            public bool isEmpty() { return (max.x < min.x) || (max.y < min.y) || (max.z < min.z); }
            public Vector3 getCenter(Vector3 target)
            {
                return isEmpty() ? target.set(0, 0, 0) : target.addVectors(min, max).multiplyScalar(0.5);
            }
            public Vector3 getSize(Vector3 target)
            {
                return isEmpty() ? target.set(0, 0, 0) : target.subVectors(max, min);
            }
            public Box3 expandByPoint(Vector3 p) { min.min(p); max.max(p); return this; }
            public Box3 expandByVector(Vector3 v) { min.sub(v); max.add(v); return this; }
            public Box3 expandByScalar(double s) { min.addScalar(-s); max.addScalar(s); return this; }
            public Box3 expandByObject(Object3D o, bool precise = false)
            {
                o.updateWorldMatrix(false, false);
                var geometry = o.geometry;
                if (geometry != null)
                {
                    var positionAttribute = geometry.getAttribute("position");
                    if (precise && positionAttribute != null && !o.isInstancedMesh)
                    {
                        var mesh = o as Mesh;
                        for (int i = 0, l = positionAttribute.count; i < l; i++)
                        {
                            if (mesh != null) mesh.getVertexPosition(i, _vector);
                            else _vector.fromBufferAttribute(positionAttribute, i);
                            _vector.applyMatrix4(o.matrixWorld);
                            expandByPoint(_vector);
                        }
                    }
                    else
                    {
                        if (o is InstancedMesh im)
                        {
                            if (im.boundingBox == null) im.computeBoundingBox();
                            _box.copy(im.boundingBox);
                        }
                        else
                        {
                            if (geometry.boundingBox == null) geometry.computeBoundingBox();
                            _box.copy(geometry.boundingBox);
                        }
                        _box.applyMatrix4(o.matrixWorld);
                        union(_box);
                    }
                }
                var children = o.children.ToArray();
                for (int i = 0; i < children.Length; i++) expandByObject(children[i], precise);
                return this;
            }
            public bool containsPoint(Vector3 p)
            {
                return !(p.x < min.x || p.x > max.x || p.y < min.y || p.y > max.y || p.z < min.z || p.z > max.z);
            }
            public bool containsBox(Box3 b)
            {
                return min.x <= b.min.x && b.max.x <= max.x && min.y <= b.min.y && b.max.y <= max.y && min.z <= b.min.z && b.max.z <= max.z;
            }
            public bool intersectsBox(Box3 b)
            {
                return !(b.max.x < min.x || b.min.x > max.x || b.max.y < min.y || b.min.y > max.y || b.max.z < min.z || b.min.z > max.z);
            }
            public bool intersectsSphere(Sphere s)
            {
                clampPoint(s.center, _vector);
                return _vector.distanceToSquared(s.center) <= (s.radius * s.radius);
            }
            public Vector3 clampPoint(Vector3 p, Vector3 target) { return target.copy(p).clamp(min, max); }
            public double distanceToPoint(Vector3 p) { return clampPoint(p, _vector).distanceTo(p); }
            public Box3 intersect(Box3 b)
            {
                min.max(b.min); max.min(b.max);
                if (isEmpty()) makeEmpty();
                return this;
            }
            public Box3 union(Box3 b) { min.min(b.min); max.max(b.max); return this; }
            public Box3 applyMatrix4(Matrix4 m)
            {
                if (isEmpty()) return this;
                _points[0].set(min.x, min.y, min.z).applyMatrix4(m);
                _points[1].set(min.x, min.y, max.z).applyMatrix4(m);
                _points[2].set(min.x, max.y, min.z).applyMatrix4(m);
                _points[3].set(min.x, max.y, max.z).applyMatrix4(m);
                _points[4].set(max.x, min.y, min.z).applyMatrix4(m);
                _points[5].set(max.x, min.y, max.z).applyMatrix4(m);
                _points[6].set(max.x, max.y, min.z).applyMatrix4(m);
                _points[7].set(max.x, max.y, max.z).applyMatrix4(m);
                return setFromPoints(_points);
            }
            public Box3 translate(Vector3 offset) { min.add(offset); max.add(offset); return this; }
            public bool equals(Box3 b) { return b.min.equals(min) && b.max.equals(max); }
        }

        // ================================================================== Sphere
        /// THREE.Sphere (boundingSphere).
        public sealed class Sphere
        {
            public Vector3 center;
            public double radius;
            static readonly Box3 _box = new Box3();
            static readonly Vector3 _v1 = new Vector3(), _v2 = new Vector3(), _toPoint = new Vector3();
            public Sphere(Vector3 center = null, double radius = -1) { this.center = center ?? new Vector3(); this.radius = radius; }
            public Sphere set(Vector3 center, double radius) { this.center.copy(center); this.radius = radius; return this; }
            public Sphere setFromPoints(IList<Vector3> points, Vector3 optionalCenter = null)
            {
                if (optionalCenter != null) center.copy(optionalCenter);
                else _box.setFromPoints(points).getCenter(center);
                double maxRadiusSq = 0;
                for (int i = 0; i < points.Count; i++) maxRadiusSq = Math.Max(maxRadiusSq, center.distanceToSquared(points[i]));
                radius = Math.Sqrt(maxRadiusSq);
                return this;
            }
            public Sphere copy(Sphere s) { center.copy(s.center); radius = s.radius; return this; }
            public Sphere clone() { return new Sphere().copy(this); }
            public bool isEmpty() { return radius < 0; }
            public bool containsPoint(Vector3 p) { return p.distanceToSquared(center) <= (radius * radius); }
            public double distanceToPoint(Vector3 p) { return p.distanceTo(center) - radius; }
            public Sphere applyMatrix4(Matrix4 m)
            {
                center.applyMatrix4(m);
                radius = radius * m.getMaxScaleOnAxis();
                return this;
            }
            public Sphere translate(Vector3 offset) { center.add(offset); return this; }
            Sphere expandByPoint(Vector3 p)
            {
                if (isEmpty()) { center.copy(p); radius = 0; return this; }
                _toPoint.subVectors(p, center);
                double lengthSq = _toPoint.lengthSq();
                if (lengthSq > radius * radius)
                {
                    double length = Math.Sqrt(lengthSq);
                    double delta = (length - radius) * 0.5;
                    center.addScaledVector(_toPoint, delta / length);
                    radius += delta;
                }
                return this;
            }
            public Sphere union(Sphere s)
            {
                if (s.isEmpty()) return this;
                if (isEmpty()) { copy(s); return this; }
                if (center.equals(s.center)) radius = Math.Max(radius, s.radius);
                else
                {
                    _v2.subVectors(s.center, center).setLength(s.radius);
                    expandByPoint(_v1.copy(s.center).add(_v2));
                    expandByPoint(_v1.copy(s.center).sub(_v2));
                }
                return this;
            }
        }

        // ================================================================== Plane
        /// THREE.Plane (normal·p + constant = 0). Anyagok clippingPlanes listájában is.
        public sealed class Plane
        {
            public Vector3 normal;
            public double constant;
            public bool isPlane => true;
            static readonly Vector3 _v1 = new Vector3(), _v2 = new Vector3();
            static readonly Matrix3 _m3 = new Matrix3();
            public Plane(Vector3 normal = null, double constant = 0) { this.normal = normal ?? new Vector3(1, 0, 0); this.constant = constant; }
            public Plane set(Vector3 normal, double constant) { this.normal.copy(normal); this.constant = constant; return this; }
            public Plane setComponents(double x, double y, double z, double w) { normal.set(x, y, z); constant = w; return this; }
            public Plane setFromNormalAndCoplanarPoint(Vector3 normal, Vector3 point)
            {
                this.normal.copy(normal);
                constant = -point.dot(this.normal);
                return this;
            }
            public Plane setFromCoplanarPoints(Vector3 a, Vector3 b, Vector3 c)
            {
                var n = _v1.subVectors(c, b).cross(_v2.subVectors(a, b)).normalize();
                return setFromNormalAndCoplanarPoint(n, a);
            }
            public Plane copy(Plane p) { normal.copy(p.normal); constant = p.constant; return this; }
            public Plane clone() { return new Plane().copy(this); }
            public Plane normalize()
            {
                double inv = 1.0 / normal.length();
                normal.multiplyScalar(inv);
                constant *= inv;
                return this;
            }
            public Plane negate() { constant *= -1; normal.negate(); return this; }
            public double distanceToPoint(Vector3 p) { return normal.dot(p) + constant; }
            public Vector3 projectPoint(Vector3 p, Vector3 target) { return target.copy(p).addScaledVector(normal, -distanceToPoint(p)); }
            public Vector3 coplanarPoint(Vector3 target) { return target.copy(normal).multiplyScalar(-constant); }
            public Plane applyMatrix4(Matrix4 m, Matrix3 optionalNormalMatrix = null)
            {
                var normalMatrix = optionalNormalMatrix ?? _m3.getNormalMatrix(m);
                var referencePoint = coplanarPoint(_v1).applyMatrix4(m);
                var n = normal.applyMatrix3(normalMatrix).normalize();
                constant = -referencePoint.dot(n);
                return this;
            }
            public Plane translate(Vector3 offset) { constant -= offset.dot(normal); return this; }
        }

        // ================================================================== Ray
        /// THREE.Ray.
        public sealed class Ray
        {
            public Vector3 origin, direction;
            static readonly Vector3 _vector = new Vector3(), _diff = new Vector3(), _edge1 = new Vector3(), _edge2 = new Vector3(), _normal = new Vector3();
            public Ray(Vector3 origin = null, Vector3 direction = null)
            {
                this.origin = origin ?? new Vector3();
                this.direction = direction ?? new Vector3(0, 0, -1);
            }
            public Ray set(Vector3 origin, Vector3 direction) { this.origin.copy(origin); this.direction.copy(direction); return this; }
            public Ray copy(Ray r) { origin.copy(r.origin); direction.copy(r.direction); return this; }
            public Ray clone() { return new Ray().copy(this); }
            public Vector3 at(double t, Vector3 target) { return target.copy(origin).addScaledVector(direction, t); }
            public Ray lookAt(Vector3 v) { direction.copy(v).sub(origin).normalize(); return this; }
            public Ray recast(double t) { origin.copy(at(t, _vector)); return this; }
            public Vector3 closestPointToPoint(Vector3 p, Vector3 target)
            {
                target.subVectors(p, origin);
                double directionDistance = target.dot(direction);
                if (directionDistance < 0) return target.copy(origin);
                return target.copy(origin).addScaledVector(direction, directionDistance);
            }
            public double distanceToPoint(Vector3 p) { return Math.Sqrt(distanceSqToPoint(p)); }
            public double distanceSqToPoint(Vector3 p)
            {
                double directionDistance = _vector.subVectors(p, origin).dot(direction);
                if (directionDistance < 0) return origin.distanceToSquared(p);
                _vector.copy(origin).addScaledVector(direction, directionDistance);
                return _vector.distanceToSquared(p);
            }
            /// distanceToPlane – nincs metszés → null (JS: null).
            public double? distanceToPlane(Plane p)
            {
                double denominator = p.normal.dot(direction);
                if (denominator == 0)
                {
                    if (p.distanceToPoint(origin) == 0) return 0;
                    return null;
                }
                double t = -(origin.dot(p.normal) + p.constant) / denominator;
                return t >= 0 ? t : (double?)null;
            }
            /// intersectPlane(pl, cél) – nincs metszés → null.
            public Vector3 intersectPlane(Plane p, Vector3 target)
            {
                var t = distanceToPlane(p);
                if (t == null) return null;
                return at(t.Value, target);
            }
            public bool intersectsPlane(Plane p)
            {
                double distToPoint = p.distanceToPoint(origin);
                if (distToPoint == 0) return true;
                double denominator = p.normal.dot(direction);
                return denominator * distToPoint < 0;
            }
            public Vector3 intersectSphere(Sphere s, Vector3 target)
            {
                _vector.subVectors(s.center, origin);
                double tca = _vector.dot(direction);
                double d2 = _vector.dot(_vector) - tca * tca;
                double radius2 = s.radius * s.radius;
                if (d2 > radius2) return null;
                double thc = Math.Sqrt(radius2 - d2);
                double t0 = tca - thc, t1 = tca + thc;
                if (t1 < 0) return null;
                if (t0 < 0) return at(t1, target);
                return at(t0, target);
            }
            public bool intersectsSphere(Sphere s) { return distanceSqToPoint(s.center) <= (s.radius * s.radius); }
            public Vector3 intersectBox(Box3 b, Vector3 target)
            {
                double tmin, tmax, tymin, tymax, tzmin, tzmax;
                double invdirx = 1 / direction.x, invdiry = 1 / direction.y, invdirz = 1 / direction.z;
                if (invdirx >= 0) { tmin = (b.min.x - origin.x) * invdirx; tmax = (b.max.x - origin.x) * invdirx; }
                else { tmin = (b.max.x - origin.x) * invdirx; tmax = (b.min.x - origin.x) * invdirx; }
                if (invdiry >= 0) { tymin = (b.min.y - origin.y) * invdiry; tymax = (b.max.y - origin.y) * invdiry; }
                else { tymin = (b.max.y - origin.y) * invdiry; tymax = (b.min.y - origin.y) * invdiry; }
                if ((tmin > tymax) || (tymin > tmax)) return null;
                if (tymin > tmin || double.IsNaN(tmin)) tmin = tymin;
                if (tymax < tmax || double.IsNaN(tmax)) tmax = tymax;
                if (invdirz >= 0) { tzmin = (b.min.z - origin.z) * invdirz; tzmax = (b.max.z - origin.z) * invdirz; }
                else { tzmin = (b.max.z - origin.z) * invdirz; tzmax = (b.min.z - origin.z) * invdirz; }
                if ((tmin > tzmax) || (tzmin > tmax)) return null;
                if (tzmin > tmin || double.IsNaN(tmin)) tmin = tzmin;
                if (tzmax < tmax || double.IsNaN(tmax)) tmax = tzmax;
                if (tmax < 0) return null;
                return at(tmin >= 0 ? tmin : tmax, target);
            }
            public bool intersectsBox(Box3 b) { return intersectBox(b, _vector) != null; }
            public Vector3 intersectTriangle(Vector3 a, Vector3 b, Vector3 c, bool backfaceCulling, Vector3 target)
            {
                _edge1.subVectors(b, a);
                _edge2.subVectors(c, a);
                _normal.crossVectors(_edge1, _edge2);
                double DdN = direction.dot(_normal);
                int sign;
                if (DdN > 0)
                {
                    if (backfaceCulling) return null;
                    sign = 1;
                }
                else if (DdN < 0) { sign = -1; DdN = -DdN; }
                else return null;
                _diff.subVectors(origin, a);
                double DdQxE2 = sign * direction.dot(_edge2.crossVectors(_diff, _edge2));
                if (DdQxE2 < 0) return null;
                double DdE1xQ = sign * direction.dot(_edge1.cross(_diff));
                if (DdE1xQ < 0) return null;
                if (DdQxE2 + DdE1xQ > DdN) return null;
                double QdN = -sign * _diff.dot(_normal);
                if (QdN < 0) return null;
                return at(QdN / DdN, target);
            }
            public Ray applyMatrix4(Matrix4 m)
            {
                origin.applyMatrix4(m);
                direction.transformDirection(m);
                return this;
            }
        }

        // ================================================================== Layers
        /// THREE.Layers (32 bites maszk).
        public sealed class Layers
        {
            public int mask = 1;
            public void set(int channel) { mask = 1 << channel; }
            public void enable(int channel) { mask |= 1 << channel; }
            public void enableAll() { mask = unchecked((int)0xffffffff); }
            public void toggle(int channel) { mask ^= 1 << channel; }
            public void disable(int channel) { mask &= ~(1 << channel); }
            public void disableAll() { mask = 0; }
            public bool test(Layers other) { return (mask & other.mask) != 0; }
            public bool isEnabled(int channel) { return (mask & (1 << channel)) != 0; }
        }
    }
}
