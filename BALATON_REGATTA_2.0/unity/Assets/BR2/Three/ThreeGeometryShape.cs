// FILE: Assets/BR2/Three/ThreeGeometryShape.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: alakzat-geometriák (r16x algoritmusai).
// CurvePath2, Path, Shape, ShapePoints, ShapeUtils (Earcut-háromszögelővel), ShapeGeometry, ExtrudeOptions, ExtrudeGeometry.
using System;
using System.Collections.Generic;
using System.Linq;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        // ================================================================== CurvePath (2D)
        /// THREE.CurvePath (2D) – görbék láncolata.
        public class CurvePath2 : Curve2
        {
            public List<Curve2> curves;
            public bool autoClose;
            List<double> cacheLengths;

            public CurvePath2()
            {
                curves = new List<Curve2>();
                autoClose = false;
            }

            public void add(Curve2 curve) { curves.Add(curve); }

            public CurvePath2 closePath()
            {
                if (curves.Count == 0) return this;
                var startPoint = curves[0].getPoint(0);
                var endPoint = curves[curves.Count - 1].getPoint(1);
                if (startPoint != null && endPoint != null && !(startPoint.x == endPoint.x && startPoint.y == endPoint.y))
                    curves.Add(new LineCurve(endPoint, startPoint));
                return this;
            }

            public override Vector2 getPoint(double t, Vector2 target = null)
            {
                double d = t * getLength();
                var curveLengths = getCurveLengths();
                int i = 0;
                while (i < curveLengths.Count)
                {
                    if (curveLengths[i] >= d)
                    {
                        double diff = curveLengths[i] - d;
                        var curve = curves[i];
                        double segmentLength = curve.getLength();
                        double u = segmentLength == 0 ? 0 : 1 - diff / segmentLength;
                        return curve.getPointAt(u, target);
                    }
                    i++;
                }
                return null;
            }

            public override double getLength()
            {
                var lens = getCurveLengths();
                return lens.Count > 0 ? lens[lens.Count - 1] : 0;
            }

            public override void updateArcLengths()
            {
                needsUpdate = true;
                cacheLengths = null;
                getCurveLengths();
            }

            public List<double> getCurveLengths()
            {
                if (cacheLengths != null && cacheLengths.Count == curves.Count) return cacheLengths;
                var lengths = new List<double>();
                double sums = 0;
                for (int i = 0; i < curves.Count; i++)
                {
                    sums += curves[i].getLength();
                    lengths.Add(sums);
                }
                cacheLengths = lengths;
                return lengths;
            }

            public override List<Vector2> getSpacedPoints(double divisions = 40)
            {
                var points = new List<Vector2>();
                for (int i = 0; i <= divisions; i++) points.Add(getPoint(i / divisions));
                if (autoClose && points.Count > 0) points.Add(points[0]);
                return points;
            }

            /// getPoints – CurvePath-nál az alap felosztás 12 (three.js).
            public override List<Vector2> getPoints(double divisions = 12)
            {
                var points = new List<Vector2>();
                Vector2 last = null;
                for (int i = 0; i < curves.Count; i++)
                {
                    var curve = curves[i];
                    double resolution = curve is EllipseCurve ? divisions * 2
                        : curve is LineCurve ? 1
                        : curve is SplineCurve sc ? divisions * sc.points.Count
                        : divisions;
                    var pts = curve.getPoints(resolution);
                    for (int j = 0; j < pts.Count; j++)
                    {
                        var point = pts[j];
                        if (last != null && last.x == point.x && last.y == point.y) continue;
                        points.Add(point);
                        last = point;
                    }
                }
                if (autoClose && points.Count > 1)
                {
                    var a = points[points.Count - 1]; var b = points[0];
                    if (!(a.x == b.x && a.y == b.y)) points.Add(b);
                }
                return points;
            }
        }

        // ================================================================== Path
        /// THREE.Path – rajzoló parancsok (moveTo/lineTo/…), a three.js szerint.
        public class Path : CurvePath2
        {
            public Vector2 currentPoint;

            public Path(IList<Vector2> points = null)
            {
                currentPoint = new Vector2();
                if (points != null) setFromPoints(points);
            }

            public Path setFromPoints(IList<Vector2> points)
            {
                if (points.Count == 0) return this;
                moveTo(points[0].x, points[0].y);
                for (int i = 1, l = points.Count; i < l; i++) lineTo(points[i].x, points[i].y);
                return this;
            }

            public Path moveTo(double x, double y) { currentPoint.x = x; currentPoint.y = y; return this; }

            public Path lineTo(double x, double y)
            {
                curves.Add(new LineCurve(new Vector2(currentPoint.x, currentPoint.y), new Vector2(x, y)));
                currentPoint.x = x; currentPoint.y = y;
                return this;
            }

            public Path quadraticCurveTo(double aCPx, double aCPy, double aX, double aY)
            {
                curves.Add(new QuadraticBezierCurve(new Vector2(currentPoint.x, currentPoint.y), new Vector2(aCPx, aCPy), new Vector2(aX, aY)));
                currentPoint.x = aX; currentPoint.y = aY;
                return this;
            }

            public Path bezierCurveTo(double aCP1x, double aCP1y, double aCP2x, double aCP2y, double aX, double aY)
            {
                curves.Add(new CubicBezierCurve(new Vector2(currentPoint.x, currentPoint.y), new Vector2(aCP1x, aCP1y), new Vector2(aCP2x, aCP2y), new Vector2(aX, aY)));
                currentPoint.x = aX; currentPoint.y = aY;
                return this;
            }

            public Path splineThru(IList<Vector2> pts)
            {
                var npts = new List<Vector2> { new Vector2(currentPoint.x, currentPoint.y) };
                npts.AddRange(pts);
                curves.Add(new SplineCurve(npts));
                if (pts.Count > 0) { currentPoint.x = pts[pts.Count - 1].x; currentPoint.y = pts[pts.Count - 1].y; }
                return this;
            }

            /// arc – a currentPoint-hoz relatív középpont (three.js!).
            public Path arc(double aX, double aY, double aRadius, double aStartAngle, double aEndAngle, bool aClockwise = false)
            {
                double x0 = currentPoint.x, y0 = currentPoint.y;
                absarc(aX + x0, aY + y0, aRadius, aStartAngle, aEndAngle, aClockwise);
                return this;
            }

            public Path absarc(double aX, double aY, double aRadius, double aStartAngle, double aEndAngle, bool aClockwise = false)
            {
                absellipse(aX, aY, aRadius, aRadius, aStartAngle, aEndAngle, aClockwise);
                return this;
            }

            public Path ellipse(double aX, double aY, double xRadius, double yRadius, double aStartAngle, double aEndAngle, bool aClockwise = false, double aRotation = 0)
            {
                double x0 = currentPoint.x, y0 = currentPoint.y;
                absellipse(aX + x0, aY + y0, xRadius, yRadius, aStartAngle, aEndAngle, aClockwise, aRotation);
                return this;
            }

            public Path absellipse(double aX, double aY, double xRadius, double yRadius, double aStartAngle, double aEndAngle, bool aClockwise = false, double aRotation = 0)
            {
                var curve = new EllipseCurve(aX, aY, xRadius, yRadius, aStartAngle, aEndAngle, aClockwise, aRotation);
                if (curves.Count > 0)
                {
                    var firstPoint = curve.getPoint(0);
                    if (!(firstPoint.x == currentPoint.x && firstPoint.y == currentPoint.y)) lineTo(firstPoint.x, firstPoint.y);
                }
                curves.Add(curve);
                var lastPoint = curve.getPoint(1);
                currentPoint.x = lastPoint.x; currentPoint.y = lastPoint.y;
                return this;
            }
        }

        /// Shape.extractPoints eredménye.
        public sealed class ShapePoints { public List<Vector2> shape; public List<List<Vector2>> holes; }

        /// THREE.Shape – Path + lyukak.
        public class Shape : Path
        {
            public string uuid { get; }
            public List<Path> holes;

            public Shape(IList<Vector2> points = null) : base(points)
            {
                uuid = GeoUtil.NewUUID();
                holes = new List<Path>();
            }

            public List<List<Vector2>> getPointsHoles(double divisions)
            {
                var holesPts = new List<List<Vector2>>();
                for (int i = 0, l = holes.Count; i < l; i++) holesPts.Add(holes[i].getPoints(divisions));
                return holesPts;
            }

            public ShapePoints extractPoints(double divisions)
            {
                return new ShapePoints { shape = getPoints(divisions), holes = getPointsHoles(divisions) };
            }
        }

        // ================================================================== ShapeUtils + Earcut
        /// THREE.ShapeUtils (a three.js Earcut-háromszögelésével, azonos háromszögsorrenddel).
        public static class ShapeUtils
        {
            public static double area(IList<Vector2> contour)
            {
                int n = contour.Count;
                double a = 0.0;
                for (int p = n - 1, q = 0; q < n; p = q++) a += contour[p].x * contour[q].y - contour[q].x * contour[p].y;
                return a * 0.5;
            }

            public static bool isClockWise(IList<Vector2> pts) => area(pts) < 0;

            public static List<int[]> triangulateShape(IList<Vector2> contour, IList<List<Vector2>> holes)
            {
                var vertices = new List<double>();
                var holeIndices = new List<int>();
                var faces = new List<int[]>();
                removeDupEndPts(contour);
                addContour(vertices, contour);
                int holeIndex = contour.Count;
                if (holes != null)
                {
                    foreach (var h in holes) removeDupEndPts(h);
                    for (int i = 0; i < holes.Count; i++)
                    {
                        holeIndices.Add(holeIndex);
                        holeIndex += holes[i].Count;
                        addContour(vertices, holes[i]);
                    }
                }
                var triangles = Earcut.triangulate(vertices, holeIndices);
                for (int i = 0; i + 2 < triangles.Count; i += 3) faces.Add(new[] { triangles[i], triangles[i + 1], triangles[i + 2] });
                return faces;
            }

            static void removeDupEndPts(IList<Vector2> points)
            {
                int l = points.Count;
                if (l > 2 && !points.IsReadOnly && points[l - 1].x == points[0].x && points[l - 1].y == points[0].y) points.RemoveAt(l - 1);
            }

            static void addContour(List<double> vertices, IList<Vector2> contour)
            {
                for (int i = 0; i < contour.Count; i++) { vertices.Add(contour[i].x); vertices.Add(contour[i].y); }
            }
        }

        /// Earcut (a three.js-be ágyazott változat, 2.2.x).
        internal static class Earcut
        {
            sealed class Node
            {
                public int i; public double x, y;
                public Node prev, next, prevZ, nextZ;
                public int z;
                public bool steiner;
                public Node(int i, double x, double y) { this.i = i; this.x = x; this.y = y; }
            }

            internal static List<int> triangulate(List<double> data, List<int> holeIndices, int dim = 2)
            {
                bool hasHoles = holeIndices != null && holeIndices.Count > 0;
                int outerLen = hasHoles ? holeIndices[0] * dim : data.Count;
                var outerNode = linkedList(data, 0, outerLen, dim, true);
                var triangles = new List<int>();
                if (outerNode == null || outerNode.next == outerNode.prev) return triangles;
                double minX = 0, minY = 0, maxX, maxY, invSize = 0;
                if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim);
                if (data.Count > 80 * dim)
                {
                    minX = maxX = data[0]; minY = maxY = data[1];
                    for (int i = dim; i < outerLen; i += dim)
                    {
                        double x = data[i], y = data[i + 1];
                        if (x < minX) minX = x;
                        if (y < minY) minY = y;
                        if (x > maxX) maxX = x;
                        if (y > maxY) maxY = y;
                    }
                    invSize = Math.Max(maxX - minX, maxY - minY);
                    invSize = invSize != 0 ? 32767 / invSize : 0;
                }
                earcutLinked(outerNode, triangles, dim, minX, minY, invSize, 0);
                return triangles;
            }

            static Node linkedList(List<double> data, int start, int end, int dim, bool clockwise)
            {
                Node last = null;
                if (clockwise == (signedArea(data, start, end, dim) > 0))
                    for (int i = start; i < end; i += dim) last = insertNode(i, data[i], data[i + 1], last);
                else
                    for (int i = end - dim; i >= start; i -= dim) last = insertNode(i, data[i], data[i + 1], last);
                if (last != null && equals(last, last.next)) { removeNode(last); last = last.next; }
                return last;
            }

            static Node filterPoints(Node start, Node end = null)
            {
                if (start == null) return start;
                if (end == null) end = start;
                Node p = start; bool again;
                do
                {
                    again = false;
                    if (!p.steiner && (equals(p, p.next) || area(p.prev, p, p.next) == 0))
                    {
                        removeNode(p);
                        p = end = p.prev;
                        if (p == p.next) break;
                        again = true;
                    }
                    else p = p.next;
                } while (again || p != end);
                return end;
            }

            static void earcutLinked(Node ear, List<int> triangles, int dim, double minX, double minY, double invSize, int pass)
            {
                if (ear == null) return;
                if (pass == 0 && invSize != 0) indexCurve(ear, minX, minY, invSize);
                Node stop = ear, prev, next;
                while (ear.prev != ear.next)
                {
                    prev = ear.prev; next = ear.next;
                    if (invSize != 0 ? isEarHashed(ear, minX, minY, invSize) : isEar(ear))
                    {
                        triangles.Add(prev.i / dim); triangles.Add(ear.i / dim); triangles.Add(next.i / dim);
                        removeNode(ear);
                        ear = next.next; stop = next.next;
                        continue;
                    }
                    ear = next;
                    if (ear == stop)
                    {
                        if (pass == 0) earcutLinked(filterPoints(ear), triangles, dim, minX, minY, invSize, 1);
                        else if (pass == 1)
                        {
                            ear = cureLocalIntersections(filterPoints(ear), triangles, dim);
                            earcutLinked(ear, triangles, dim, minX, minY, invSize, 2);
                        }
                        else if (pass == 2) splitEarcut(ear, triangles, dim, minX, minY, invSize);
                        break;
                    }
                }
            }

            static bool isEar(Node ear)
            {
                Node a = ear.prev, b = ear, c = ear.next;
                if (area(a, b, c) >= 0) return false;
                double ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y;
                double x0 = ax < bx ? (ax < cx ? ax : cx) : (bx < cx ? bx : cx);
                double y0 = ay < by ? (ay < cy ? ay : cy) : (by < cy ? by : cy);
                double x1 = ax > bx ? (ax > cx ? ax : cx) : (bx > cx ? bx : cx);
                double y1 = ay > by ? (ay > cy ? ay : cy) : (by > cy ? by : cy);
                Node p = c.next;
                while (p != a)
                {
                    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
                    p = p.next;
                }
                return true;
            }

            static bool isEarHashed(Node ear, double minX, double minY, double invSize)
            {
                Node a = ear.prev, b = ear, c = ear.next;
                if (area(a, b, c) >= 0) return false;
                double ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y;
                double x0 = ax < bx ? (ax < cx ? ax : cx) : (bx < cx ? bx : cx);
                double y0 = ay < by ? (ay < cy ? ay : cy) : (by < cy ? by : cy);
                double x1 = ax > bx ? (ax > cx ? ax : cx) : (bx > cx ? bx : cx);
                double y1 = ay > by ? (ay > cy ? ay : cy) : (by > cy ? by : cy);
                int minZ = zOrder(x0, y0, minX, minY, invSize), maxZ = zOrder(x1, y1, minX, minY, invSize);
                Node p = ear.prevZ, n = ear.nextZ;
                bool hit(Node q) => q.x >= x0 && q.x <= x1 && q.y >= y0 && q.y <= y1 && q != a && q != c &&
                                    pointInTriangle(ax, ay, bx, by, cx, cy, q.x, q.y) && area(q.prev, q, q.next) >= 0;
                while (p != null && p.z >= minZ && n != null && n.z <= maxZ)
                {
                    if (hit(p)) return false;
                    p = p.prevZ;
                    if (hit(n)) return false;
                    n = n.nextZ;
                }
                while (p != null && p.z >= minZ) { if (hit(p)) return false; p = p.prevZ; }
                while (n != null && n.z <= maxZ) { if (hit(n)) return false; n = n.nextZ; }
                return true;
            }

            static Node cureLocalIntersections(Node start, List<int> triangles, int dim)
            {
                Node p = start;
                do
                {
                    Node a = p.prev, b = p.next.next;
                    if (!equals(a, b) && intersects(a, p, p.next, b) && locallyInside(a, b) && locallyInside(b, a))
                    {
                        triangles.Add(a.i / dim); triangles.Add(p.i / dim); triangles.Add(b.i / dim);
                        removeNode(p); removeNode(p.next);
                        p = start = b;
                    }
                    p = p.next;
                } while (p != start);
                return filterPoints(p);
            }

            static void splitEarcut(Node start, List<int> triangles, int dim, double minX, double minY, double invSize)
            {
                Node a = start;
                do
                {
                    Node b = a.next.next;
                    while (b != a.prev)
                    {
                        if (a.i != b.i && isValidDiagonal(a, b))
                        {
                            Node c = splitPolygon(a, b);
                            a = filterPoints(a, a.next);
                            c = filterPoints(c, c.next);
                            earcutLinked(a, triangles, dim, minX, minY, invSize, 0);
                            earcutLinked(c, triangles, dim, minX, minY, invSize, 0);
                            return;
                        }
                        b = b.next;
                    }
                    a = a.next;
                } while (a != start);
            }

            static Node eliminateHoles(List<double> data, List<int> holeIndices, Node outerNode, int dim)
            {
                var queue = new List<Node>();
                for (int i = 0, len = holeIndices.Count; i < len; i++)
                {
                    int start = holeIndices[i] * dim;
                    int end = i < len - 1 ? holeIndices[i + 1] * dim : data.Count;
                    var list = linkedList(data, start, end, dim, false);
                    if (list == null) continue;
                    if (list == list.next) list.steiner = true;
                    queue.Add(getLeftmost(list));
                }
                queue = queue.OrderBy(q => q.x).ToList(); // stabil, mint a JS sort
                for (int i = 0; i < queue.Count; i++) outerNode = eliminateHole(queue[i], outerNode);
                return outerNode;
            }

            static Node eliminateHole(Node hole, Node outerNode)
            {
                var bridge = findHoleBridge(hole, outerNode);
                if (bridge == null) return outerNode;
                var bridgeReverse = splitPolygon(bridge, hole);
                filterPoints(bridgeReverse, bridgeReverse.next);
                return filterPoints(bridge, bridge.next);
            }

            static Node findHoleBridge(Node hole, Node outerNode)
            {
                Node p = outerNode, m = null;
                double qx = double.NegativeInfinity;
                double hx = hole.x, hy = hole.y;
                do
                {
                    if (hy <= p.y && hy >= p.next.y && p.next.y != p.y)
                    {
                        double x = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y);
                        if (x <= hx && x > qx)
                        {
                            qx = x;
                            m = p.x < p.next.x ? p : p.next;
                            if (x == hx) return m;
                        }
                    }
                    p = p.next;
                } while (p != outerNode);
                if (m == null) return null;
                Node stop = m;
                double mx = m.x, my = m.y, tanMin = double.PositiveInfinity, tan;
                p = m;
                do
                {
                    if (hx >= p.x && p.x >= mx && hx != p.x &&
                        pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y))
                    {
                        tan = Math.Abs(hy - p.y) / (hx - p.x);
                        if (locallyInside(p, hole) && (tan < tanMin || (tan == tanMin && (p.x > m.x || (p.x == m.x && sectorContainsSector(m, p))))))
                        {
                            m = p; tanMin = tan;
                        }
                    }
                    p = p.next;
                } while (p != stop);
                return m;
            }

            static bool sectorContainsSector(Node m, Node p) => area(m.prev, m, p.prev) < 0 && area(p.next, m, m.next) < 0;

            static void indexCurve(Node start, double minX, double minY, double invSize)
            {
                Node p = start;
                do
                {
                    if (p.z == 0) p.z = zOrder(p.x, p.y, minX, minY, invSize);
                    p.prevZ = p.prev; p.nextZ = p.next; p = p.next;
                } while (p != start);
                p.prevZ.nextZ = null;
                p.prevZ = null;
                sortLinked(p);
            }

            static Node sortLinked(Node list)
            {
                int inSize = 1, numMerges;
                do
                {
                    Node p = list, q, e, tail = null;
                    list = null; numMerges = 0;
                    while (p != null)
                    {
                        numMerges++; q = p; int pSize = 0;
                        for (int i = 0; i < inSize; i++) { pSize++; q = q.nextZ; if (q == null) break; }
                        int qSize = inSize;
                        while (pSize > 0 || (qSize > 0 && q != null))
                        {
                            if (pSize != 0 && (qSize == 0 || q == null || p.z <= q.z)) { e = p; p = p.nextZ; pSize--; }
                            else { e = q; q = q.nextZ; qSize--; }
                            if (tail != null) tail.nextZ = e; else list = e;
                            e.prevZ = tail; tail = e;
                        }
                        p = q;
                    }
                    if (tail != null) tail.nextZ = null;
                    inSize *= 2;
                } while (numMerges > 1);
                return list;
            }

            static int zOrder(double fx, double fy, double minX, double minY, double invSize)
            {
                int x = GeoUtil.ToInt32((fx - minX) * invSize), y = GeoUtil.ToInt32((fy - minY) * invSize);
                x = (x | (x << 8)) & 0x00FF00FF; x = (x | (x << 4)) & 0x0F0F0F0F; x = (x | (x << 2)) & 0x33333333; x = (x | (x << 1)) & 0x55555555;
                y = (y | (y << 8)) & 0x00FF00FF; y = (y | (y << 4)) & 0x0F0F0F0F; y = (y | (y << 2)) & 0x33333333; y = (y | (y << 1)) & 0x55555555;
                return x | (y << 1);
            }

            static Node getLeftmost(Node start)
            {
                Node p = start, leftmost = start;
                do
                {
                    if (p.x < leftmost.x || (p.x == leftmost.x && p.y < leftmost.y)) leftmost = p;
                    p = p.next;
                } while (p != start);
                return leftmost;
            }

            static bool pointInTriangle(double ax, double ay, double bx, double by, double cx, double cy, double px, double py)
            {
                return (cx - px) * (ay - py) >= (ax - px) * (cy - py) &&
                       (ax - px) * (by - py) >= (bx - px) * (ay - py) &&
                       (bx - px) * (cy - py) >= (cx - px) * (by - py);
            }

            static bool nz(double v) => v != 0 && !double.IsNaN(v);

            static bool isValidDiagonal(Node a, Node b)
            {
                return a.next.i != b.i && a.prev.i != b.i && !intersectsPolygon(a, b) &&
                       (locallyInside(a, b) && locallyInside(b, a) && middleInside(a, b) && (nz(area(a.prev, a, b.prev)) || nz(area(a, b.prev, b))) ||
                        equals(a, b) && area(a.prev, a, a.next) > 0 && area(b.prev, b, b.next) > 0);
            }

            static double area(Node p, Node q, Node r) => (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
            static bool equals(Node p1, Node p2) => p1.x == p2.x && p1.y == p2.y;

            static bool intersects(Node p1, Node q1, Node p2, Node q2)
            {
                int o1 = sign(area(p1, q1, p2)), o2 = sign(area(p1, q1, q2)), o3 = sign(area(p2, q2, p1)), o4 = sign(area(p2, q2, q1));
                if (o1 != o2 && o3 != o4) return true;
                if (o1 == 0 && onSegment(p1, p2, q1)) return true;
                if (o2 == 0 && onSegment(p1, q2, q1)) return true;
                if (o3 == 0 && onSegment(p2, p1, q2)) return true;
                if (o4 == 0 && onSegment(p2, q1, q2)) return true;
                return false;
            }

            static bool onSegment(Node p, Node q, Node r) =>
                q.x <= Math.Max(p.x, r.x) && q.x >= Math.Min(p.x, r.x) && q.y <= Math.Max(p.y, r.y) && q.y >= Math.Min(p.y, r.y);

            static int sign(double num) => num > 0 ? 1 : num < 0 ? -1 : 0;

            static bool intersectsPolygon(Node a, Node b)
            {
                Node p = a;
                do
                {
                    if (p.i != a.i && p.next.i != a.i && p.i != b.i && p.next.i != b.i && intersects(p, p.next, a, b)) return true;
                    p = p.next;
                } while (p != a);
                return false;
            }

            static bool locallyInside(Node a, Node b) =>
                area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;

            static bool middleInside(Node a, Node b)
            {
                Node p = a; bool inside = false;
                double px = (a.x + b.x) / 2, py = (a.y + b.y) / 2;
                do
                {
                    if (((p.y > py) != (p.next.y > py)) && p.next.y != p.y && (px < (p.next.x - p.x) * (py - p.y) / (p.next.y - p.y) + p.x)) inside = !inside;
                    p = p.next;
                } while (p != a);
                return inside;
            }

            static Node splitPolygon(Node a, Node b)
            {
                Node a2 = new Node(a.i, a.x, a.y), b2 = new Node(b.i, b.x, b.y), an = a.next, bp = b.prev;
                a.next = b; b.prev = a;
                a2.next = an; an.prev = a2;
                a2.prev = b2; b2.next = a2;
                b2.prev = bp; bp.next = b2;
                return b2;
            }

            static Node insertNode(int i, double x, double y, Node last)
            {
                var p = new Node(i, x, y);
                if (last == null) { p.prev = p; p.next = p; }
                else { p.next = last.next; p.prev = last; last.next.prev = p; last.next = p; }
                return p;
            }

            static void removeNode(Node p)
            {
                p.next.prev = p.prev;
                p.prev.next = p.next;
                if (p.prevZ != null) p.prevZ.nextZ = p.nextZ;
                if (p.nextZ != null) p.nextZ.prevZ = p.prevZ;
            }

            static double signedArea(List<double> data, int start, int end, int dim)
            {
                double sum = 0;
                for (int i = start, j = end - dim; i < end; i += dim) { sum += (data[j] - data[i]) * (data[i + 1] + data[j + 1]); j = i; }
                return sum;
            }
        }

        // ================================================================== ShapeGeometry
        /// THREE.ShapeGeometry(alakzat(ok), curveSegments).
        public class ShapeGeometry : BufferGeometry
        {
            static Shape DefShape() => new Shape(new List<Vector2> { new Vector2(0, 0.5), new Vector2(-0.5, -0.5), new Vector2(0.5, -0.5) });

            public ShapeGeometry(Shape shape, double curveSegments = 12) { Build(shape ?? DefShape(), null, curveSegments); }
            public ShapeGeometry(IList<Shape> shapes, double curveSegments = 12)
            {
                if (shapes == null) Build(DefShape(), null, curveSegments);
                else Build(null, shapes, curveSegments);
            }

            void Build(Shape single, IList<Shape> list, double curveSegments)
            {
                _type = "ShapeGeometry";
                parameters = JsObj.of("shapes", (object)single ?? list, "curveSegments", curveSegments);
                var indices = new List<int>();
                var vertices = new List<double>();
                var normals = new List<double>();
                var uvs = new List<double>();
                int groupStart = 0, groupCount = 0;

                void addShape(Shape shape)
                {
                    int indexOffset = vertices.Count / 3;
                    var points = shape.extractPoints(curveSegments);
                    var shapeVertices = points.shape;
                    var shapeHoles = points.holes;
                    if (!ShapeUtils.isClockWise(shapeVertices)) shapeVertices.Reverse();
                    for (int i = 0; i < shapeHoles.Count; i++)
                        if (ShapeUtils.isClockWise(shapeHoles[i])) shapeHoles[i].Reverse();
                    var faces = ShapeUtils.triangulateShape(shapeVertices, shapeHoles);
                    var all = new List<Vector2>(shapeVertices);
                    for (int i = 0; i < shapeHoles.Count; i++) all.AddRange(shapeHoles[i]);
                    for (int i = 0; i < all.Count; i++)
                    {
                        var v = all[i];
                        vertices.Add(v.x); vertices.Add(v.y); vertices.Add(0);
                        normals.Add(0); normals.Add(0); normals.Add(1);
                        uvs.Add(v.x); uvs.Add(v.y);
                    }
                    for (int i = 0; i < faces.Count; i++)
                    {
                        var f = faces[i];
                        indices.Add(f[0] + indexOffset); indices.Add(f[1] + indexOffset); indices.Add(f[2] + indexOffset);
                        groupCount += 3;
                    }
                }

                if (single != null) addShape(single);
                else
                {
                    for (int i = 0; i < list.Count; i++)
                    {
                        addShape(list[i]);
                        addGroup(groupStart, groupCount, i);
                        groupStart += groupCount;
                        groupCount = 0;
                    }
                }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        // ================================================================== ExtrudeGeometry
        /// ExtrudeGeometry beállításai (JS: { depth, bevelEnabled, … }); null = three.js alapérték.
        public sealed class ExtrudeOptions
        {
            /// alap 12
            public double? curveSegments;
            /// alap 1
            public double? steps;
            /// alap 1
            public double? depth;
            /// alap true
            public bool? bevelEnabled;
            /// alap 0.2
            public double? bevelThickness;
            /// alap bevelThickness − 0.1
            public double? bevelSize;
            /// alap 0
            public double? bevelOffset;
            /// alap 3
            public double? bevelSegments;
            public Curve3 extrudePath;
            /// Egyedi UV-generátor – BR2-TODO, ha a játék használja.
            public object UVGenerator;
        }

        /// THREE.ExtrudeGeometry (2 csoport: elő/hátlap és oldal, mint a three.js).
        public class ExtrudeGeometry : BufferGeometry
        {
            public ExtrudeGeometry(Shape shape, ExtrudeOptions options = null)
            {
                Build(new List<Shape> { shape ?? DefShape() }, options, shape);
            }
            public ExtrudeGeometry(IList<Shape> shapes, ExtrudeOptions options = null)
            {
                if (shapes == null) Build(new List<Shape> { DefShape() }, options, null);
                else Build(shapes, options, shapes);
            }

            static Shape DefShape() => new Shape(new List<Vector2> { new Vector2(0.5, 0.5), new Vector2(-0.5, 0.5), new Vector2(-0.5, -0.5), new Vector2(0.5, -0.5) });

            void Build(IList<Shape> shapes, ExtrudeOptions options, object paramShapes)
            {
                _type = "ExtrudeGeometry";
                if (options == null) options = new ExtrudeOptions();
                parameters = JsObj.of("shapes", paramShapes, "options", options);
                // BR2-TODO: options.UVGenerator nincs kezelve – mindig a WorldUVGenerator fut.
                var verticesArray = new List<double>();
                var uvArray = new List<double>();
                for (int i = 0; i < shapes.Count; i++) addShape(shapes[i], options, verticesArray, uvArray);
                setAttribute("position", new Float32BufferAttribute(verticesArray, 3));
                setAttribute("uv", new Float32BufferAttribute(uvArray, 2));
                computeVertexNormals();
            }

            void addShape(Shape shape, ExtrudeOptions options, List<double> verticesArray, List<double> uvArray)
            {
                var placeholder = new List<double>();
                double curveSegments = options.curveSegments ?? 12;
                double steps = options.steps ?? 1;
                double depth = options.depth ?? 1;
                bool bevelEnabled = options.bevelEnabled ?? true;
                double bevelThickness = options.bevelThickness ?? 0.2;
                double bevelSize = options.bevelSize ?? (bevelThickness - 0.1);
                double bevelOffset = options.bevelOffset ?? 0;
                double bevelSegments = options.bevelSegments ?? 3;
                var extrudePath = options.extrudePath;
                List<Vector3> extrudePts = null;
                bool extrudeByPath = false;
                FrenetFrames splineTube = null;

                if (extrudePath != null)
                {
                    extrudePts = extrudePath.getSpacedPoints(steps);
                    extrudeByPath = true;
                    bevelEnabled = false;
                    splineTube = extrudePath.computeFrenetFrames(steps, false);
                }
                if (!bevelEnabled) { bevelSegments = 0; bevelThickness = 0; bevelSize = 0; bevelOffset = 0; }

                var shapePoints = shape.extractPoints(curveSegments);
                var vertices = shapePoints.shape;
                var holes = shapePoints.holes;
                bool reverse = !ShapeUtils.isClockWise(vertices);
                if (reverse)
                {
                    vertices.Reverse();
                    for (int h = 0; h < holes.Count; h++)
                        if (ShapeUtils.isClockWise(holes[h])) holes[h].Reverse();
                }
                var faces = ShapeUtils.triangulateShape(vertices, holes);
                var contour = vertices;
                var allV = new List<Vector2>(vertices);
                for (int h = 0; h < holes.Count; h++) allV.AddRange(holes[h]);
                vertices = allV;

                Vector2 scalePt2(Vector2 pt, Vector2 vec, double size)
                {
                    if (vec == null) { Js.console.error("THREE.ExtrudeGeometry: vec does not exist"); return new Vector2(pt.x, pt.y); }
                    return new Vector2(pt.x + vec.x * size, pt.y + vec.y * size);
                }

                int vlen = vertices.Count, flen = faces.Count;

                Vector2 getBevelVec(Vector2 inPt, Vector2 inPrev, Vector2 inNext)
                {
                    double v_trans_x, v_trans_y, shrink_by;
                    double v_prev_x = inPt.x - inPrev.x, v_prev_y = inPt.y - inPrev.y;
                    double v_next_x = inNext.x - inPt.x, v_next_y = inNext.y - inPt.y;
                    double v_prev_lensq = (v_prev_x * v_prev_x + v_prev_y * v_prev_y);
                    double collinear0 = (v_prev_x * v_next_y - v_prev_y * v_next_x);
                    if (Math.Abs(collinear0) > Js.Number.EPSILON)
                    {
                        double v_prev_len = Math.Sqrt(v_prev_lensq);
                        double v_next_len = Math.Sqrt(v_next_x * v_next_x + v_next_y * v_next_y);
                        double ptPrevShift_x = (inPrev.x - v_prev_y / v_prev_len);
                        double ptPrevShift_y = (inPrev.y + v_prev_x / v_prev_len);
                        double ptNextShift_x = (inNext.x - v_next_y / v_next_len);
                        double ptNextShift_y = (inNext.y + v_next_x / v_next_len);
                        double sf = ((ptNextShift_x - ptPrevShift_x) * v_next_y - (ptNextShift_y - ptPrevShift_y) * v_next_x) / (v_prev_x * v_next_y - v_prev_y * v_next_x);
                        v_trans_x = (ptPrevShift_x + v_prev_x * sf - inPt.x);
                        v_trans_y = (ptPrevShift_y + v_prev_y * sf - inPt.y);
                        double v_trans_lensq = (v_trans_x * v_trans_x + v_trans_y * v_trans_y);
                        if (v_trans_lensq <= 2) return new Vector2(v_trans_x, v_trans_y);
                        shrink_by = Math.Sqrt(v_trans_lensq / 2);
                    }
                    else
                    {
                        bool direction_eq = false;
                        if (v_prev_x > Js.Number.EPSILON) { if (v_next_x > Js.Number.EPSILON) direction_eq = true; }
                        else
                        {
                            if (v_prev_x < -Js.Number.EPSILON) { if (v_next_x < -Js.Number.EPSILON) direction_eq = true; }
                            else { if (GeoUtil.JsSign(v_prev_y) == GeoUtil.JsSign(v_next_y)) direction_eq = true; }
                        }
                        if (direction_eq) { v_trans_x = -v_prev_y; v_trans_y = v_prev_x; shrink_by = Math.Sqrt(v_prev_lensq); }
                        else { v_trans_x = v_prev_x; v_trans_y = v_prev_y; shrink_by = Math.Sqrt(v_prev_lensq / 2); }
                    }
                    return new Vector2(v_trans_x / shrink_by, v_trans_y / shrink_by);
                }

                List<Vector2> movements(List<Vector2> c)
                {
                    var res = new List<Vector2>();
                    for (int i = 0, il = c.Count, j = il - 1, k = i + 1; i < il; i++, j++, k++)
                    {
                        if (j == il) j = 0;
                        if (k == il) k = 0;
                        res.Add(getBevelVec(c[i], c[j], c[k]));
                    }
                    return res;
                }

                var contourMovements = movements(contour);
                var holesMovements = new List<List<Vector2>>();
                var verticesMovements = new List<Vector2>(contourMovements);
                for (int h = 0; h < holes.Count; h++)
                {
                    var one = movements(holes[h]);
                    holesMovements.Add(one);
                    verticesMovements.AddRange(one);
                }

                void v(double x, double y, double z) { placeholder.Add(x); placeholder.Add(y); placeholder.Add(z); }

                // Loop bevelSegments, 1 for the front, 1 for the back
                for (int b = 0; b < bevelSegments; b++)
                {
                    double t = b / bevelSegments;
                    double z = bevelThickness * Math.Cos(t * Math.PI / 2);
                    double bs1 = bevelSize * Math.Sin(t * Math.PI / 2) + bevelOffset;
                    for (int i = 0; i < contour.Count; i++) { var vert = scalePt2(contour[i], contourMovements[i], bs1); v(vert.x, vert.y, -z); }
                    for (int h = 0; h < holes.Count; h++)
                    {
                        var ahole = holes[h]; var om = holesMovements[h];
                        for (int i = 0; i < ahole.Count; i++) { var vert = scalePt2(ahole[i], om[i], bs1); v(vert.x, vert.y, -z); }
                    }
                }

                double bs = bevelSize + bevelOffset;
                for (int i = 0; i < vlen; i++)
                {
                    var vert = bevelEnabled ? scalePt2(vertices[i], verticesMovements[i], bs) : vertices[i];
                    if (!extrudeByPath) v(vert.x, vert.y, 0);
                    else
                    {
                        var N = splineTube.normals[0]; var B = splineTube.binormals[0]; var P = extrudePts[0];
                        v(P.x + N.x * vert.x + B.x * vert.y, P.y + N.y * vert.x + B.y * vert.y, P.z + N.z * vert.x + B.z * vert.y);
                    }
                }

                for (int s = 1; s <= steps; s++)
                {
                    for (int i = 0; i < vlen; i++)
                    {
                        var vert = bevelEnabled ? scalePt2(vertices[i], verticesMovements[i], bs) : vertices[i];
                        if (!extrudeByPath) v(vert.x, vert.y, depth / steps * s);
                        else
                        {
                            var N = splineTube.normals[s]; var B = splineTube.binormals[s]; var P = extrudePts[s];
                            v(P.x + N.x * vert.x + B.x * vert.y, P.y + N.y * vert.x + B.y * vert.y, P.z + N.z * vert.x + B.z * vert.y);
                        }
                    }
                }

                for (int b = (int)bevelSegments - 1; b >= 0; b--)
                {
                    double t = b / bevelSegments;
                    double z = bevelThickness * Math.Cos(t * Math.PI / 2);
                    double bs1 = bevelSize * Math.Sin(t * Math.PI / 2) + bevelOffset;
                    for (int i = 0; i < contour.Count; i++)
                    {
                        var vert = scalePt2(contour[i], contourMovements[i], bs1);
                        if (!extrudeByPath) v(vert.x, vert.y, depth + z);
                        else { var P = extrudePts[(int)steps - 1]; v(vert.x, vert.y + P.y, P.x + z); }
                    }
                    for (int h = 0; h < holes.Count; h++)
                    {
                        var ahole = holes[h]; var om = holesMovements[h];
                        for (int i = 0; i < ahole.Count; i++)
                        {
                            var vert = scalePt2(ahole[i], om[i], bs1);
                            if (!extrudeByPath) v(vert.x, vert.y, depth + z);
                            else { var P = extrudePts[(int)steps - 1]; v(vert.x, vert.y + P.y, P.x + z); }
                        }
                    }
                }

                void addVertex(int index)
                {
                    verticesArray.Add(placeholder[index * 3 + 0]);
                    verticesArray.Add(placeholder[index * 3 + 1]);
                    verticesArray.Add(placeholder[index * 3 + 2]);
                }
                void addUV(double x, double y) { uvArray.Add(x); uvArray.Add(y); }

                void f3(int a, int b, int c)
                {
                    addVertex(a); addVertex(b); addVertex(c);
                    int nextIndex = verticesArray.Count / 3;
                    // WorldUVGenerator.generateTopUV
                    for (int k = 3; k >= 1; k--)
                    {
                        int ix = nextIndex - k;
                        addUV(verticesArray[ix * 3], verticesArray[ix * 3 + 1]);
                    }
                }

                void f4(int a, int b, int c, int d)
                {
                    addVertex(a); addVertex(b); addVertex(d);
                    addVertex(b); addVertex(c); addVertex(d);
                    int nextIndex = verticesArray.Count / 3;
                    // WorldUVGenerator.generateSideWallUV(nextIndex-6, -3, -2, -1)
                    int[] ids = { nextIndex - 6, nextIndex - 3, nextIndex - 2, nextIndex - 1 };
                    double ax = verticesArray[ids[0] * 3], ay = verticesArray[ids[0] * 3 + 1];
                    double bx = verticesArray[ids[1] * 3], by = verticesArray[ids[1] * 3 + 1];
                    bool useX = Math.Abs(ay - by) < Math.Abs(ax - bx);
                    var uv = new double[4, 2];
                    for (int q = 0; q < 4; q++)
                    {
                        int ix = ids[q];
                        uv[q, 0] = useX ? verticesArray[ix * 3] : verticesArray[ix * 3 + 1];
                        uv[q, 1] = 1 - verticesArray[ix * 3 + 2];
                    }
                    addUV(uv[0, 0], uv[0, 1]); addUV(uv[1, 0], uv[1, 1]); addUV(uv[3, 0], uv[3, 1]);
                    addUV(uv[1, 0], uv[1, 1]); addUV(uv[2, 0], uv[2, 1]); addUV(uv[3, 0], uv[3, 1]);
                }

                int isteps = (int)steps, ibev = (int)bevelSegments;

                // buildLidFaces
                {
                    int start = verticesArray.Count / 3;
                    if (bevelEnabled)
                    {
                        int offset = 0;
                        for (int i = 0; i < flen; i++) { var face = faces[i]; f3(face[2] + offset, face[1] + offset, face[0] + offset); }
                        int layer = isteps + ibev * 2;
                        offset = vlen * layer;
                        for (int i = 0; i < flen; i++) { var face = faces[i]; f3(face[0] + offset, face[1] + offset, face[2] + offset); }
                    }
                    else
                    {
                        for (int i = 0; i < flen; i++) { var face = faces[i]; f3(face[2], face[1], face[0]); }
                        for (int i = 0; i < flen; i++) { var face = faces[i]; f3(face[0] + vlen * isteps, face[1] + vlen * isteps, face[2] + vlen * isteps); }
                    }
                    addGroup(start, verticesArray.Count / 3 - start, 0);
                }

                void sidewalls(List<Vector2> c, int layeroffset)
                {
                    int i = c.Count;
                    while (--i >= 0)
                    {
                        int j = i;
                        int k = i - 1;
                        if (k < 0) k = c.Count - 1;
                        for (int s = 0, sl = (isteps + ibev * 2); s < sl; s++)
                        {
                            int slen1 = vlen * s, slen2 = vlen * (s + 1);
                            f4(layeroffset + j + slen1, layeroffset + k + slen1, layeroffset + k + slen2, layeroffset + j + slen2);
                        }
                    }
                }

                // buildSideFaces
                {
                    int start = verticesArray.Count / 3;
                    int layeroffset = 0;
                    sidewalls(contour, layeroffset);
                    layeroffset += contour.Count;
                    for (int h = 0; h < holes.Count; h++)
                    {
                        sidewalls(holes[h], layeroffset);
                        layeroffset += holes[h].Count;
                    }
                    addGroup(start, verticesArray.Count / 3 - start, 1);
                }
            }
        }
    }
}
