// FILE: Assets/BR2/Three/ThreeGeometryCurves.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: three.js görbék (r16x algoritmusai) és BufferGeometryUtils (addons).
// FrenetFrames, Curve2, Curve3, LineCurve, QuadraticBezierCurve, CubicBezierCurve, EllipseCurve, ArcCurve, SplineCurve,
// CatmullRomCurve3, QuadraticBezierCurve3, CubicBezierCurve3, LineCurve3, BufferGeometryUtils.
// A vektor-műveletek mezőszinten, a three.js képleteivel (azonos sorrend, azonos kerekítési viselkedés).
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        // ================================================================== belső segédek (görbék)
        static class CurveMath
        {
            internal const double EPS = 2.220446049250313e-16;

            internal static Vector2 V2(Vector2 t, double x, double y) { if (t == null) t = new Vector2(); t.x = x; t.y = y; return t; }
            internal static Vector3 V3(Vector3 t, double x, double y, double z) { if (t == null) t = new Vector3(); t.x = x; t.y = y; t.z = z; return t; }

            internal static void Norm3(Vector3 v)
            {
                double inv = GeoUtil.InvLen(Math.Sqrt(v.x * v.x + v.y * v.y + v.z * v.z));
                v.x *= inv; v.y *= inv; v.z *= inv;
            }
            internal static void Norm2(Vector2 v)
            {
                double inv = GeoUtil.InvLen(Math.Sqrt(v.x * v.x + v.y * v.y));
                v.x *= inv; v.y *= inv;
            }
            internal static Vector3 Cross(Vector3 a, Vector3 b) => new Vector3(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
            internal static double Dot(Vector3 a, Vector3 b) => a.x * b.x + a.y * b.y + a.z * b.z;
            internal static double Clamp(double v, double a, double b) => Math.Max(a, Math.Min(b, v));

            /// v.applyMatrix4(new Matrix4().makeRotationAxis(axis, angle)).
            internal static void RotAxis(Vector3 v, Vector3 axis, double angle)
            {
                double c = Math.Cos(angle), s = Math.Sin(angle), t = 1 - c;
                double x = axis.x, y = axis.y, z = axis.z, tx = t * x, ty = t * y;
                double m11 = tx * x + c, m12 = tx * y - s * z, m13 = tx * z + s * y;
                double m21 = tx * y + s * z, m22 = ty * y + c, m23 = ty * z - s * x;
                double m31 = tx * z - s * y, m32 = ty * z + s * x, m33 = t * z * z + c;
                double vx = v.x, vy = v.y, vz = v.z;
                v.x = m11 * vx + m12 * vy + m13 * vz;
                v.y = m21 * vx + m22 * vy + m23 * vz;
                v.z = m31 * vx + m32 * vy + m33 * vz;
            }

            internal static double CatmullRom(double t, double p0, double p1, double p2, double p3)
            {
                double v0 = (p2 - p0) * 0.5, v1 = (p3 - p1) * 0.5, t2 = t * t, t3 = t * t2;
                return (2 * p1 - 2 * p2 + v0 + v1) * t3 + (-3 * p1 + 3 * p2 - 2 * v0 - v1) * t2 + v0 * t + p1;
            }
            internal static double Quad(double t, double p0, double p1, double p2)
            {
                double k = 1 - t;
                return k * k * p0 + 2 * (1 - t) * t * p1 + t * t * p2;
            }
            internal static double Cubic(double t, double p0, double p1, double p2, double p3)
            {
                double k = 1 - t;
                return k * k * k * p0 + 3 * k * k * t * p1 + 3 * k * t * t * p2 + t * t * t * p3;
            }

            /// getUtoTmapping közös része.
            internal static double UtoT(List<double> arcLengths, double u, double distance)
            {
                int il = arcLengths.Count;
                double targetArcLength = distance > 0 ? distance : u * arcLengths[il - 1];
                int low = 0, high = il - 1, i;
                while (low <= high)
                {
                    i = (int)Math.Floor(low + (high - low) / 2.0);
                    double comparison = arcLengths[i] - targetArcLength;
                    if (comparison < 0) low = i + 1;
                    else if (comparison > 0) high = i - 1;
                    else { high = i; break; }
                }
                i = high;
                if (i < 0) i = 0;
                if (arcLengths[i] == targetArcLength) return (double)i / (il - 1);
                if (i + 1 >= il) return 1;
                double lengthBefore = arcLengths[i], lengthAfter = arcLengths[i + 1];
                double segmentLength = lengthAfter - lengthBefore;
                double segmentFraction = (targetArcLength - lengthBefore) / segmentLength;
                return (i + segmentFraction) / (il - 1);
            }
        }

        /// Frenet-keretek (TubeGeometry, computeFrenetFrames).
        public sealed class FrenetFrames { public List<Vector3> tangents, normals, binormals; }

        // ================================================================== 2D görbe
        /// 2D görbe közös őse (THREE.Curve Vector2-vel).
        public abstract class Curve2
        {
            public double arcLengthDivisions = 200;
            public bool needsUpdate;
            List<double> cacheArcLengths;

            public abstract Vector2 getPoint(double t, Vector2 target = null);
            public virtual Vector2 getPointAt(double u, Vector2 target = null) => getPoint(getUtoTmapping(u), target);
            public virtual List<Vector2> getPoints(double divisions = 5)
            {
                var points = new List<Vector2>();
                for (int d = 0; d <= divisions; d++) points.Add(getPoint(d / divisions));
                return points;
            }
            public virtual List<Vector2> getSpacedPoints(double divisions = 5)
            {
                var points = new List<Vector2>();
                for (int d = 0; d <= divisions; d++) points.Add(getPointAt(d / divisions));
                return points;
            }
            public virtual double getLength() { var l = getLengths(); return l[l.Count - 1]; }
            public virtual List<double> getLengths(double divisions = -1)
            {
                if (divisions < 0) divisions = arcLengthDivisions;
                int div = (int)Math.Floor(divisions);
                if (cacheArcLengths != null && cacheArcLengths.Count == div + 1 && !needsUpdate) return cacheArcLengths;
                needsUpdate = false;
                var cache = new List<double> { 0 };
                var last = getPoint(0);
                double sum = 0;
                for (int p = 1; p <= div; p++)
                {
                    var current = getPoint((double)p / div);
                    double dx = current.x - last.x, dy = current.y - last.y;
                    sum += Math.Sqrt(dx * dx + dy * dy);
                    cache.Add(sum);
                    last = current;
                }
                cacheArcLengths = cache;
                return cache;
            }
            public virtual void updateArcLengths() { needsUpdate = true; getLengths(); }
            public double getUtoTmapping(double u, double distance = -1) => CurveMath.UtoT(getLengths(), u, distance);
            public virtual Vector2 getTangent(double t, Vector2 target = null)
            {
                const double delta = 0.0001;
                double t1 = t - delta, t2 = t + delta;
                if (t1 < 0) t1 = 0;
                if (t2 > 1) t2 = 1;
                var pt1 = getPoint(t1); var pt2 = getPoint(t2);
                var r = CurveMath.V2(target, pt2.x - pt1.x, pt2.y - pt1.y);
                CurveMath.Norm2(r);
                return r;
            }
            public Vector2 getTangentAt(double u, Vector2 target = null) => getTangent(getUtoTmapping(u), target);
        }

        // ================================================================== 3D görbe
        /// 3D görbe közös őse (THREE.Curve Vector3-mal).
        public abstract class Curve3
        {
            public double arcLengthDivisions = 200;
            public bool needsUpdate;
            List<double> cacheArcLengths;

            public abstract Vector3 getPoint(double t, Vector3 target = null);
            public virtual Vector3 getPointAt(double u, Vector3 target = null) => getPoint(getUtoTmapping(u), target);
            public virtual List<Vector3> getPoints(double divisions = 5)
            {
                var points = new List<Vector3>();
                for (int d = 0; d <= divisions; d++) points.Add(getPoint(d / divisions));
                return points;
            }
            public virtual List<Vector3> getSpacedPoints(double divisions = 5)
            {
                var points = new List<Vector3>();
                for (int d = 0; d <= divisions; d++) points.Add(getPointAt(d / divisions));
                return points;
            }
            public virtual double getLength() { var l = getLengths(); return l[l.Count - 1]; }
            public virtual List<double> getLengths(double divisions = -1)
            {
                if (divisions < 0) divisions = arcLengthDivisions;
                int div = (int)Math.Floor(divisions);
                if (cacheArcLengths != null && cacheArcLengths.Count == div + 1 && !needsUpdate) return cacheArcLengths;
                needsUpdate = false;
                var cache = new List<double> { 0 };
                var last = getPoint(0);
                double sum = 0;
                for (int p = 1; p <= div; p++)
                {
                    var current = getPoint((double)p / div);
                    double dx = current.x - last.x, dy = current.y - last.y, dz = current.z - last.z;
                    sum += Math.Sqrt(dx * dx + dy * dy + dz * dz);
                    cache.Add(sum);
                    last = current;
                }
                cacheArcLengths = cache;
                return cache;
            }
            public virtual void updateArcLengths() { needsUpdate = true; getLengths(); }
            public double getUtoTmapping(double u, double distance = -1) => CurveMath.UtoT(getLengths(), u, distance);
            public virtual Vector3 getTangent(double t, Vector3 target = null)
            {
                const double delta = 0.0001;
                double t1 = t - delta, t2 = t + delta;
                if (t1 < 0) t1 = 0;
                if (t2 > 1) t2 = 1;
                var pt1 = getPoint(t1); var pt2 = getPoint(t2);
                var r = CurveMath.V3(target, pt2.x - pt1.x, pt2.y - pt1.y, pt2.z - pt1.z);
                CurveMath.Norm3(r);
                return r;
            }
            public Vector3 getTangentAt(double u, Vector3 target = null) => getTangent(getUtoTmapping(u), target);

            /// computeFrenetFrames(szegmensek, zárt) – a three.js algoritmusa (kezdő normál a legkisebb tangens-komponens szerint).
            public FrenetFrames computeFrenetFrames(double segments, bool closed)
            {
                int seg = (int)Math.Floor(segments);
                var tangents = new List<Vector3>();
                var normals = new List<Vector3>();
                var binormals = new List<Vector3>();
                for (int i = 0; i <= seg; i++) tangents.Add(getTangentAt(i / segments, new Vector3()));

                var t0 = tangents[0];
                var normal = new Vector3();
                double min = double.MaxValue;
                double tx = Math.Abs(t0.x), ty = Math.Abs(t0.y), tz = Math.Abs(t0.z);
                if (tx <= min) { min = tx; normal = new Vector3(1, 0, 0); }
                if (ty <= min) { min = ty; normal = new Vector3(0, 1, 0); }
                if (tz <= min) normal = new Vector3(0, 0, 1);
                var vec = CurveMath.Cross(t0, normal);
                CurveMath.Norm3(vec);
                normals.Add(CurveMath.Cross(t0, vec));
                binormals.Add(CurveMath.Cross(t0, normals[0]));

                for (int i = 1; i <= seg; i++)
                {
                    var pn = normals[i - 1];
                    var n = new Vector3(pn.x, pn.y, pn.z);
                    normals.Add(n);
                    var v = CurveMath.Cross(tangents[i - 1], tangents[i]);
                    if (Math.Sqrt(CurveMath.Dot(v, v)) > CurveMath.EPS)
                    {
                        CurveMath.Norm3(v);
                        double theta = Math.Acos(CurveMath.Clamp(CurveMath.Dot(tangents[i - 1], tangents[i]), -1, 1));
                        CurveMath.RotAxis(n, v, theta);
                    }
                    binormals.Add(CurveMath.Cross(tangents[i], n));
                }

                if (closed)
                {
                    double theta = Math.Acos(CurveMath.Clamp(CurveMath.Dot(normals[0], normals[seg]), -1, 1));
                    theta /= seg;
                    if (CurveMath.Dot(tangents[0], CurveMath.Cross(normals[0], normals[seg])) > 0) theta = -theta;
                    for (int i = 1; i <= seg; i++)
                    {
                        CurveMath.RotAxis(normals[i], tangents[i], theta * i);
                        binormals[i] = CurveMath.Cross(tangents[i], normals[i]);
                    }
                }
                return new FrenetFrames { tangents = tangents, normals = normals, binormals = binormals };
            }
        }

        // ================================================================== 2D görbék
        public class LineCurve : Curve2
        {
            public Vector2 v1, v2;
            public LineCurve(Vector2 v1 = null, Vector2 v2 = null) { this.v1 = v1 ?? new Vector2(); this.v2 = v2 ?? new Vector2(); }
            public override Vector2 getPoint(double t, Vector2 target = null)
            {
                if (t == 1) return CurveMath.V2(target, v2.x, v2.y);
                return CurveMath.V2(target, (v2.x - v1.x) * t + v1.x, (v2.y - v1.y) * t + v1.y);
            }
            public override Vector2 getPointAt(double u, Vector2 target = null) => getPoint(u, target);
            public override Vector2 getTangent(double t, Vector2 target = null)
            {
                var r = CurveMath.V2(target, v2.x - v1.x, v2.y - v1.y);
                CurveMath.Norm2(r);
                return r;
            }
        }

        public class QuadraticBezierCurve : Curve2
        {
            public Vector2 v0, v1, v2;
            public QuadraticBezierCurve(Vector2 v0 = null, Vector2 v1 = null, Vector2 v2 = null) { this.v0 = v0 ?? new Vector2(); this.v1 = v1 ?? new Vector2(); this.v2 = v2 ?? new Vector2(); }
            public override Vector2 getPoint(double t, Vector2 target = null) =>
                CurveMath.V2(target, CurveMath.Quad(t, v0.x, v1.x, v2.x), CurveMath.Quad(t, v0.y, v1.y, v2.y));
        }

        public class CubicBezierCurve : Curve2
        {
            public Vector2 v0, v1, v2, v3;
            public CubicBezierCurve(Vector2 v0 = null, Vector2 v1 = null, Vector2 v2 = null, Vector2 v3 = null)
            { this.v0 = v0 ?? new Vector2(); this.v1 = v1 ?? new Vector2(); this.v2 = v2 ?? new Vector2(); this.v3 = v3 ?? new Vector2(); }
            public override Vector2 getPoint(double t, Vector2 target = null) =>
                CurveMath.V2(target, CurveMath.Cubic(t, v0.x, v1.x, v2.x, v3.x), CurveMath.Cubic(t, v0.y, v1.y, v2.y, v3.y));
        }

        public class EllipseCurve : Curve2
        {
            public double aX, aY, xRadius, yRadius, aStartAngle, aEndAngle, aRotation;
            public bool aClockwise;
            public EllipseCurve(double aX = 0, double aY = 0, double xRadius = 1, double yRadius = 1, double aStartAngle = 0, double aEndAngle = Math.PI * 2, bool aClockwise = false, double aRotation = 0)
            {
                this.aX = aX; this.aY = aY; this.xRadius = xRadius; this.yRadius = yRadius;
                this.aStartAngle = aStartAngle; this.aEndAngle = aEndAngle; this.aClockwise = aClockwise; this.aRotation = aRotation;
            }
            public override Vector2 getPoint(double t, Vector2 target = null)
            {
                double twoPi = Math.PI * 2;
                double deltaAngle = aEndAngle - aStartAngle;
                bool samePoints = Math.Abs(deltaAngle) < CurveMath.EPS;
                while (deltaAngle < 0) deltaAngle += twoPi;
                while (deltaAngle > twoPi) deltaAngle -= twoPi;
                if (deltaAngle < CurveMath.EPS) deltaAngle = samePoints ? 0 : twoPi;
                if (aClockwise && !samePoints)
                {
                    if (deltaAngle == twoPi) deltaAngle = -twoPi;
                    else deltaAngle = deltaAngle - twoPi;
                }
                double angle = aStartAngle + t * deltaAngle;
                double x = aX + xRadius * Math.Cos(angle);
                double y = aY + yRadius * Math.Sin(angle);
                if (aRotation != 0)
                {
                    double cos = Math.Cos(aRotation), sin = Math.Sin(aRotation);
                    double tx = x - aX, ty = y - aY;
                    x = tx * cos - ty * sin + aX;
                    y = tx * sin + ty * cos + aY;
                }
                return CurveMath.V2(target, x, y);
            }
        }

        public class ArcCurve : EllipseCurve
        {
            public ArcCurve(double aX = 0, double aY = 0, double aRadius = 1, double aStartAngle = 0, double aEndAngle = Math.PI * 2, bool aClockwise = false)
                : base(aX, aY, aRadius, aRadius, aStartAngle, aEndAngle, aClockwise) { }
        }

        /// THREE.SplineCurve (2D Catmull–Rom, a three.js képletével).
        public class SplineCurve : Curve2
        {
            public List<Vector2> points;
            public SplineCurve(IList<Vector2> points = null) { this.points = points != null ? new List<Vector2>(points) : new List<Vector2>(); }
            public override Vector2 getPoint(double t, Vector2 target = null)
            {
                var pts = points;
                int n = pts.Count;
                double p = (n - 1) * t;
                int intPoint = (int)Math.Floor(p);
                double weight = p - intPoint;
                var p0 = pts[intPoint == 0 ? intPoint : intPoint - 1];
                var p1 = pts[intPoint];
                var p2 = pts[intPoint > n - 2 ? n - 1 : intPoint + 1];
                var p3 = pts[intPoint > n - 3 ? n - 1 : intPoint + 2];
                return CurveMath.V2(target,
                    CurveMath.CatmullRom(weight, p0.x, p1.x, p2.x, p3.x),
                    CurveMath.CatmullRom(weight, p0.y, p1.y, p2.y, p3.y));
            }
        }

        // ================================================================== 3D görbék
        /// THREE.CatmullRomCurve3(pontok, zárt, "centripetal" | "chordal" | "catmullrom", feszesség).
        public class CatmullRomCurve3 : Curve3
        {
            public List<Vector3> points;
            public bool closed;
            public string curveType;
            public double tension;

            public CatmullRomCurve3(IList<Vector3> points = null, bool closed = false, string curveType = "centripetal", double tension = 0.5)
            {
                this.points = points != null ? new List<Vector3>(points) : new List<Vector3>();
                this.closed = closed; this.curveType = curveType; this.tension = tension;
            }

            struct Poly
            {
                double c0, c1, c2, c3;
                void Init(double x0, double x1, double t0, double t1) { c0 = x0; c1 = t0; c2 = -3 * x0 + 3 * x1 - 2 * t0 - t1; c3 = 2 * x0 - 2 * x1 + t0 + t1; }
                public void InitCR(double x0, double x1, double x2, double x3, double tension) => Init(x1, x2, tension * (x2 - x0), tension * (x3 - x1));
                public void InitNU(double x0, double x1, double x2, double x3, double dt0, double dt1, double dt2)
                {
                    double t1 = (x1 - x0) / dt0 - (x2 - x0) / (dt0 + dt1) + (x2 - x1) / dt1;
                    double t2 = (x2 - x1) / dt1 - (x3 - x1) / (dt1 + dt2) + (x3 - x2) / dt2;
                    t1 *= dt1; t2 *= dt1;
                    Init(x1, x2, t1, t2);
                }
                public double Calc(double t) { double t2 = t * t; return c0 + c1 * t + c2 * t2 + c3 * t2 * t; }
            }

            static double DistSq(Vector3 a, Vector3 b) { double dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z; return dx * dx + dy * dy + dz * dz; }

            public override Vector3 getPoint(double t, Vector3 target = null)
            {
                var pts = points;
                int l = pts.Count;
                double p = (l - (closed ? 0 : 1)) * t;
                int intPoint = (int)Math.Floor(p);
                double weight = p - intPoint;
                if (closed) intPoint += intPoint > 0 ? 0 : ((int)Math.Floor((double)Math.Abs(intPoint) / l) + 1) * l;
                else if (weight == 0 && intPoint == l - 1) { intPoint = l - 2; weight = 1; }

                Vector3 p0, p3;
                if (closed || intPoint > 0) p0 = pts[((intPoint - 1) % l + l) % l];
                else p0 = new Vector3(pts[0].x - pts[1].x + pts[0].x, pts[0].y - pts[1].y + pts[0].y, pts[0].z - pts[1].z + pts[0].z);
                var p1 = pts[intPoint % l];
                var p2 = pts[(intPoint + 1) % l];
                if (closed || intPoint + 2 < l) p3 = pts[(intPoint + 2) % l];
                else p3 = new Vector3(pts[l - 1].x - pts[l - 2].x + pts[l - 1].x, pts[l - 1].y - pts[l - 2].y + pts[l - 1].y, pts[l - 1].z - pts[l - 2].z + pts[l - 1].z);

                Poly px = default, py = default, pz = default;
                if (curveType == "centripetal" || curveType == "chordal")
                {
                    double pow = curveType == "chordal" ? 0.5 : 0.25;
                    double dt0 = Math.Pow(DistSq(p0, p1), pow);
                    double dt1 = Math.Pow(DistSq(p1, p2), pow);
                    double dt2 = Math.Pow(DistSq(p2, p3), pow);
                    if (dt1 < 1e-4) dt1 = 1.0;
                    if (dt0 < 1e-4) dt0 = dt1;
                    if (dt2 < 1e-4) dt2 = dt1;
                    px.InitNU(p0.x, p1.x, p2.x, p3.x, dt0, dt1, dt2);
                    py.InitNU(p0.y, p1.y, p2.y, p3.y, dt0, dt1, dt2);
                    pz.InitNU(p0.z, p1.z, p2.z, p3.z, dt0, dt1, dt2);
                }
                else if (curveType == "catmullrom")
                {
                    px.InitCR(p0.x, p1.x, p2.x, p3.x, tension);
                    py.InitCR(p0.y, p1.y, p2.y, p3.y, tension);
                    pz.InitCR(p0.z, p1.z, p2.z, p3.z, tension);
                }
                return CurveMath.V3(target, px.Calc(weight), py.Calc(weight), pz.Calc(weight));
            }
        }

        public class QuadraticBezierCurve3 : Curve3
        {
            public Vector3 v0, v1, v2;
            public QuadraticBezierCurve3(Vector3 v0 = null, Vector3 v1 = null, Vector3 v2 = null) { this.v0 = v0 ?? new Vector3(); this.v1 = v1 ?? new Vector3(); this.v2 = v2 ?? new Vector3(); }
            public override Vector3 getPoint(double t, Vector3 target = null) =>
                CurveMath.V3(target, CurveMath.Quad(t, v0.x, v1.x, v2.x), CurveMath.Quad(t, v0.y, v1.y, v2.y), CurveMath.Quad(t, v0.z, v1.z, v2.z));
        }

        public class CubicBezierCurve3 : Curve3
        {
            public Vector3 v0, v1, v2, v3;
            public CubicBezierCurve3(Vector3 v0 = null, Vector3 v1 = null, Vector3 v2 = null, Vector3 v3 = null)
            { this.v0 = v0 ?? new Vector3(); this.v1 = v1 ?? new Vector3(); this.v2 = v2 ?? new Vector3(); this.v3 = v3 ?? new Vector3(); }
            public override Vector3 getPoint(double t, Vector3 target = null) =>
                CurveMath.V3(target, CurveMath.Cubic(t, v0.x, v1.x, v2.x, v3.x), CurveMath.Cubic(t, v0.y, v1.y, v2.y, v3.y), CurveMath.Cubic(t, v0.z, v1.z, v2.z, v3.z));
        }

        public class LineCurve3 : Curve3
        {
            public Vector3 v1, v2;
            public LineCurve3(Vector3 v1 = null, Vector3 v2 = null) { this.v1 = v1 ?? new Vector3(); this.v2 = v2 ?? new Vector3(); }
            public override Vector3 getPoint(double t, Vector3 target = null)
            {
                if (t == 1) return CurveMath.V3(target, v2.x, v2.y, v2.z);
                return CurveMath.V3(target, (v2.x - v1.x) * t + v1.x, (v2.y - v1.y) * t + v1.y, (v2.z - v1.z) * t + v1.z);
            }
            public override Vector3 getPointAt(double u, Vector3 target = null) => getPoint(u, target);
            public override Vector3 getTangent(double t, Vector3 target = null)
            {
                var r = CurveMath.V3(target, v2.x - v1.x, v2.y - v1.y, v2.z - v1.z);
                CurveMath.Norm3(r);
                return r;
            }
        }

        // ================================================================== BufferGeometryUtils
        /// THREE.BufferGeometryUtils (addons) – azonos szabályokkal és ugyanazokkal a console.error üzenetekkel.
        public static class BufferGeometryUtils
        {
            /// mergeGeometries(lista, csoportok) – hibánál console.error + null.
            public static BufferGeometry mergeGeometries(IList<BufferGeometry> geometries, bool useGroups = false)
            {
                bool isIndexed = geometries[0].index != null;
                var attributesUsed = new HashSet<string>(geometries[0].attributes.Keys);
                var morphAttributesUsed = new HashSet<string>(geometries[0].morphAttributes.Keys);
                var attributes = new Dictionary<string, List<BufferAttribute>>();
                var attrOrder = new List<string>();
                var morphAttributes = new Dictionary<string, List<List<BufferAttribute>>>();
                var morphOrder = new List<string>();
                bool morphTargetsRelative = geometries[0].morphTargetsRelative;
                var mergedGeometry = new BufferGeometry();
                int offset = 0;

                for (int i = 0; i < geometries.Count; ++i)
                {
                    var geometry = geometries[i];
                    int attributesCount = 0;
                    if (isIndexed != (geometry.index != null))
                    {
                        Js.console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");
                        return null;
                    }
                    foreach (var kv in geometry.attributes)
                    {
                        if (!attributesUsed.Contains(kv.Key))
                        {
                            Js.console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure \"" + kv.Key + "\" attribute exists among all geometries, or in none of them.");
                            return null;
                        }
                        if (!attributes.ContainsKey(kv.Key)) { attributes[kv.Key] = new List<BufferAttribute>(); attrOrder.Add(kv.Key); }
                        attributes[kv.Key].Add(kv.Value);
                        attributesCount++;
                    }
                    if (attributesCount != attributesUsed.Count)
                    {
                        Js.console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of attributes.");
                        return null;
                    }
                    if (morphTargetsRelative != geometry.morphTargetsRelative)
                    {
                        Js.console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". .morphTargetsRelative must be consistent throughout all geometries.");
                        return null;
                    }
                    foreach (var kv in geometry.morphAttributes)
                    {
                        if (!morphAttributesUsed.Contains(kv.Key))
                        {
                            Js.console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ".  .morphAttributes must be consistent throughout all geometries.");
                            return null;
                        }
                        if (!morphAttributes.ContainsKey(kv.Key)) { morphAttributes[kv.Key] = new List<List<BufferAttribute>>(); morphOrder.Add(kv.Key); }
                        morphAttributes[kv.Key].Add(kv.Value);
                    }
                    if (useGroups)
                    {
                        int count;
                        if (isIndexed) count = geometry.index.count;
                        else if (geometry.attributes.position != null) count = geometry.attributes.position.count;
                        else
                        {
                            Js.console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". The geometry must have either an index or a position attribute");
                            return null;
                        }
                        mergedGeometry.addGroup(offset, count, i);
                        offset += count;
                    }
                }

                if (isIndexed)
                {
                    int indexOffset = 0;
                    var mergedIndex = new List<int>();
                    for (int i = 0; i < geometries.Count; ++i)
                    {
                        var index = geometries[i].index;
                        for (int j = 0; j < index.count; ++j) mergedIndex.Add((int)index.getX(j) + indexOffset);
                        indexOffset += geometries[i].attributes.position.count;
                    }
                    mergedGeometry.setIndex(mergedIndex);
                }

                foreach (var name in attrOrder)
                {
                    var mergedAttribute = mergeAttributes(attributes[name]);
                    if (mergedAttribute == null)
                    {
                        Js.console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " attribute.");
                        return null;
                    }
                    mergedGeometry.setAttribute(name, mergedAttribute);
                }

                foreach (var name in morphOrder)
                {
                    int numMorphTargets = morphAttributes[name][0].Count;
                    if (numMorphTargets == 0) break;
                    mergedGeometry.morphAttributes[name] = new List<BufferAttribute>();
                    for (int i = 0; i < numMorphTargets; ++i)
                    {
                        var toMerge = new List<BufferAttribute>();
                        for (int j = 0; j < morphAttributes[name].Count; ++j) toMerge.Add(morphAttributes[name][j][i]);
                        var mergedMorph = mergeAttributes(toMerge);
                        if (mergedMorph == null)
                        {
                            Js.console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " morphAttribute.");
                            return null;
                        }
                        mergedGeometry.morphAttributes[name].Add(mergedMorph);
                    }
                }
                return mergedGeometry;
            }

            /// Régi név.
            public static BufferGeometry mergeBufferGeometries(IList<BufferGeometry> geometries, bool useGroups = false) => mergeGeometries(geometries, useGroups);

            public static BufferAttribute mergeAttributes(IList<BufferAttribute> attributes)
            {
                string type = null;
                int itemSize = -1;
                bool normalized = false;
                int arrayLength = 0;
                for (int i = 0; i < attributes.Count; ++i)
                {
                    var attribute = attributes[i];
                    if (type == null) type = attribute.itemType;
                    if (type != attribute.itemType)
                    {
                        Js.console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.");
                        return null;
                    }
                    if (itemSize < 0) itemSize = attribute.itemSize;
                    if (itemSize != attribute.itemSize)
                    {
                        Js.console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.");
                        return null;
                    }
                    if (i == 0) normalized = attribute.normalized;
                    if (normalized != attribute.normalized)
                    {
                        Js.console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.");
                        return null;
                    }
                    arrayLength += attribute.count * itemSize;
                }
                var array = new float[arrayLength];
                int offset = 0;
                for (int i = 0; i < attributes.Count; ++i)
                {
                    var a = attributes[i];
                    int n = Math.Min(a.count * itemSize, a.array.Length);
                    Array.Copy(a.array, 0, array, offset, n);
                    offset += a.count * itemSize;
                }
                var result = new BufferAttribute(array, itemSize, normalized);
                result.itemType = type ?? "Float32";
                return result;
            }

            public static BufferGeometry mergeVertices(BufferGeometry geometry, double tolerance = 1e-4)
            {
                tolerance = Math.Max(tolerance, Js.Number.EPSILON);
                var hashToIndex = new Dictionary<string, int>();
                var indices = geometry.getIndex();
                var positions = geometry.getAttribute("position");
                int vertexCount = indices != null ? indices.count : positions.count;
                int nextIndex = 0;
                var attributeNames = new List<string>(geometry.attributes.Keys);
                var tmpAttributes = new Dictionary<string, BufferAttribute>();
                var tmpMorph = new Dictionary<string, List<BufferAttribute>>();
                var newIndices = new List<int>();

                foreach (var name in attributeNames)
                {
                    var attr = geometry.attributes[name];
                    var t = new BufferAttribute(new float[attr.count * attr.itemSize], attr.itemSize, attr.normalized) { itemType = attr.itemType };
                    tmpAttributes[name] = t;
                    List<BufferAttribute> morphAttr;
                    if (geometry.morphAttributes.TryGetValue(name, out morphAttr) && morphAttr != null)
                    {
                        var l = new List<BufferAttribute>();
                        foreach (var m in morphAttr) l.Add(new BufferAttribute(new float[m.count * m.itemSize], m.itemSize, m.normalized) { itemType = m.itemType });
                        tmpMorph[name] = l;
                    }
                }

                double halfTolerance = tolerance * 0.5;
                double exponent = Math.Log10(1 / tolerance);
                double hashMultiplier = Math.Pow(10, exponent);
                double hashAdditive = halfTolerance * hashMultiplier;
                var sb = new System.Text.StringBuilder();

                for (int i = 0; i < vertexCount; i++)
                {
                    int index = indices != null ? (int)indices.getX(i) : i;
                    sb.Length = 0;
                    foreach (var name in attributeNames)
                    {
                        var attribute = geometry.getAttribute(name);
                        for (int k = 0; k < attribute.itemSize; k++)
                        {
                            sb.Append(GeoUtil.ToInt32(attribute.getComponent(index, k) * hashMultiplier + hashAdditive).ToString(CultureInfo.InvariantCulture));
                            sb.Append(',');
                        }
                    }
                    string hash = sb.ToString();
                    int found;
                    if (hashToIndex.TryGetValue(hash, out found)) newIndices.Add(found);
                    else
                    {
                        foreach (var name in attributeNames)
                        {
                            var attribute = geometry.getAttribute(name);
                            List<BufferAttribute> morphAttr;
                            geometry.morphAttributes.TryGetValue(name, out morphAttr);
                            var newarray = tmpAttributes[name];
                            for (int k = 0; k < attribute.itemSize; k++)
                            {
                                newarray.setComponent(nextIndex, k, attribute.getComponent(index, k));
                                if (morphAttr != null && tmpMorph.ContainsKey(name))
                                    for (int m = 0; m < morphAttr.Count; m++)
                                        tmpMorph[name][m].setComponent(nextIndex, k, morphAttr[m].getComponent(index, k));
                            }
                        }
                        hashToIndex[hash] = nextIndex;
                        newIndices.Add(nextIndex);
                        nextIndex++;
                    }
                }

                var result = geometry.clone();
                foreach (var name in attributeNames)
                {
                    var tmp = tmpAttributes[name];
                    var arr = new float[nextIndex * tmp.itemSize];
                    Array.Copy(tmp.array, arr, Math.Min(arr.Length, tmp.array.Length));
                    result.setAttribute(name, new BufferAttribute(arr, tmp.itemSize, tmp.normalized) { itemType = tmp.itemType });
                    if (tmpMorph.ContainsKey(name))
                    {
                        var list = new List<BufferAttribute>();
                        foreach (var tm in tmpMorph[name])
                        {
                            var ma = new float[nextIndex * tm.itemSize];
                            Array.Copy(tm.array, ma, Math.Min(ma.Length, tm.array.Length));
                            list.Add(new BufferAttribute(ma, tm.itemSize, tm.normalized) { itemType = tm.itemType });
                        }
                        result.morphAttributes[name] = list;
                    }
                }
                result.setIndex(newIndices);
                return result;
            }

            public static BufferGeometry toTrianglesDrawMode(BufferGeometry geometry, int drawMode)
            {
                if (drawMode == TrianglesDrawMode)
                {
                    Js.console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.");
                    return geometry;
                }
                if (drawMode == TriangleFanDrawMode || drawMode == TriangleStripDrawMode)
                {
                    var index = geometry.getIndex();
                    if (index == null)
                    {
                        var idx = new List<int>();
                        var position = geometry.getAttribute("position");
                        if (position != null)
                        {
                            for (int i = 0; i < position.count; i++) idx.Add(i);
                            geometry.setIndex(idx);
                            index = geometry.getIndex();
                        }
                        else
                        {
                            Js.console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.");
                            return geometry;
                        }
                    }
                    int numberOfTriangles = index.count - 2;
                    var newIndices = new List<int>();
                    if (drawMode == TriangleFanDrawMode)
                    {
                        for (int i = 1; i <= numberOfTriangles; i++)
                        {
                            newIndices.Add((int)index.getX(0)); newIndices.Add((int)index.getX(i)); newIndices.Add((int)index.getX(i + 1));
                        }
                    }
                    else
                    {
                        for (int i = 0; i < numberOfTriangles; i++)
                        {
                            if (i % 2 == 0) { newIndices.Add((int)index.getX(i)); newIndices.Add((int)index.getX(i + 1)); newIndices.Add((int)index.getX(i + 2)); }
                            else { newIndices.Add((int)index.getX(i + 2)); newIndices.Add((int)index.getX(i + 1)); newIndices.Add((int)index.getX(i)); }
                        }
                    }
                    if (newIndices.Count / 3 != numberOfTriangles)
                        Js.console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
                    var newGeometry = geometry.clone();
                    newGeometry.setIndex(newIndices);
                    newGeometry.clearGroups();
                    return newGeometry;
                }
                Js.console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", drawMode);
                return geometry;
            }

            public static BufferGeometry mergeGroups(BufferGeometry geometry)
            {
                if (geometry.groups.Count == 0)
                {
                    Js.console.warn("THREE.BufferGeometryUtils.mergeGroups(): No groups are defined. Nothing to merge.");
                    return geometry;
                }
                var groups = geometry.groups.OrderBy(g => g.materialIndex).ThenBy(g => g.start).ToList();
                if (geometry.getIndex() == null)
                {
                    var positionAttribute = geometry.getAttribute("position");
                    var idx = new List<int>();
                    for (int i = 0; i < positionAttribute.count; i += 3) { idx.Add(i); idx.Add(i + 1); idx.Add(i + 2); }
                    geometry.setIndex(idx);
                }
                var index = geometry.getIndex();
                var newIndices = new List<int>();
                foreach (var group in groups)
                {
                    long groupStart = group.start, groupLength = groupStart + group.count;
                    for (long j = groupStart; j < groupLength; j++) newIndices.Add((int)index.getX((int)j));
                }
                geometry.dispose();
                geometry.setIndex(newIndices);
                int start = 0;
                foreach (var group in groups) { group.start = start; start += group.count; }
                var currentGroup = groups[0];
                geometry.groups.Clear();
                geometry.groups.Add(currentGroup);
                for (int i = 1; i < groups.Count; i++)
                {
                    var group = groups[i];
                    if (currentGroup.materialIndex == group.materialIndex) currentGroup.count += group.count;
                    else { currentGroup = group; geometry.groups.Add(currentGroup); }
                }
                return geometry;
            }

            public static BufferGeometry toCreasedNormals(BufferGeometry geometry, double creaseAngle = Math.PI / 3)
            {
                double creaseDot = Math.Cos(creaseAngle);
                double hashMultiplier = (1 + 1e-10) * 1e2;
                string hashVertex(double x, double y, double z) =>
                    GeoUtil.ToInt32(x * hashMultiplier).ToString(CultureInfo.InvariantCulture) + "," +
                    GeoUtil.ToInt32(y * hashMultiplier).ToString(CultureInfo.InvariantCulture) + "," +
                    GeoUtil.ToInt32(z * hashMultiplier).ToString(CultureInfo.InvariantCulture);

                var resultGeometry = geometry.index != null ? geometry.toNonIndexed() : geometry;
                var posAttr = resultGeometry.attributes.position;
                var vertexMap = new Dictionary<string, List<double[]>>();

                double[] faceNormal(int i3)
                {
                    double ax = posAttr.getX(i3), ay = posAttr.getY(i3), az = posAttr.getZ(i3);
                    double bx = posAttr.getX(i3 + 1), by = posAttr.getY(i3 + 1), bz = posAttr.getZ(i3 + 1);
                    double cx = posAttr.getX(i3 + 2), cy = posAttr.getY(i3 + 2), cz = posAttr.getZ(i3 + 2);
                    double t1x = cx - bx, t1y = cy - by, t1z = cz - bz;
                    double t2x = ax - bx, t2y = ay - by, t2z = az - bz;
                    double nx = t1y * t2z - t1z * t2y, ny = t1z * t2x - t1x * t2z, nz = t1x * t2y - t1y * t2x;
                    double inv = GeoUtil.InvLen(Math.Sqrt(nx * nx + ny * ny + nz * nz));
                    return new[] { nx * inv, ny * inv, nz * inv };
                }

                int faces = posAttr.count / 3;
                for (int i = 0; i < faces; i++)
                {
                    int i3 = 3 * i;
                    var normal = faceNormal(i3);
                    for (int n = 0; n < 3; n++)
                    {
                        string hash = hashVertex(posAttr.getX(i3 + n), posAttr.getY(i3 + n), posAttr.getZ(i3 + n));
                        List<double[]> l;
                        if (!vertexMap.TryGetValue(hash, out l)) { l = new List<double[]>(); vertexMap[hash] = l; }
                        l.Add(normal);
                    }
                }

                var normAttr = new BufferAttribute(new float[posAttr.count * 3], 3, false);
                for (int i = 0; i < faces; i++)
                {
                    int i3 = 3 * i;
                    var tempNorm = faceNormal(i3);
                    for (int n = 0; n < 3; n++)
                    {
                        string hash = hashVertex(posAttr.getX(i3 + n), posAttr.getY(i3 + n), posAttr.getZ(i3 + n));
                        var otherNormals = vertexMap[hash];
                        double sx = 0, sy = 0, sz = 0;
                        foreach (var o in otherNormals)
                            if (tempNorm[0] * o[0] + tempNorm[1] * o[1] + tempNorm[2] * o[2] > creaseDot) { sx += o[0]; sy += o[1]; sz += o[2]; }
                        double inv = GeoUtil.InvLen(Math.Sqrt(sx * sx + sy * sy + sz * sz));
                        normAttr.setXYZ(i3 + n, sx * inv, sy * inv, sz * inv);
                    }
                }
                resultGeometry.setAttribute("normal", normAttr);
                return resultGeometry;
            }

            public static BufferAttribute deepCloneAttribute(BufferAttribute attribute)
            {
                if (attribute is InstancedBufferAttribute ia)
                    return new InstancedBufferAttribute(new float[0], ia.itemSize, ia.normalized, ia.meshPerAttribute).copy(ia);
                return new BufferAttribute(new float[0], attribute.itemSize, attribute.normalized).copy(attribute);
            }

            public static double estimateBytesUsed(BufferGeometry geometry)
            {
                double mem = 0;
                foreach (var kv in geometry.attributes)
                {
                    var attr = kv.Value;
                    if (attr == null) continue;
                    mem += (double)attr.count * attr.itemSize * GeoUtil.BytesPer(attr.itemType);
                }
                var indices = geometry.getIndex();
                mem += indices != null ? (double)indices.count * indices.itemSize * GeoUtil.BytesPer(indices.itemType) : 0;
                return mem;
            }
        }
    }
}
