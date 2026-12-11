// FILE: Assets/BR2/Three/ThreeGeometryPrimitives.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: three.js alap geometriák (r16x forráskód szerinti algoritmusok, azonos csúcssorrend/UV/normál).
// Box, Plane, Circle, Ring, Cylinder, Cone, Sphere, Torus, Lathe, Capsule, Polyhedron (+ Ico/Octa/Dodeca/Tetra), Tube, Edges, Wireframe.
using System;
using System.Collections.Generic;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        public class BoxGeometry : BufferGeometry
        {
            public BoxGeometry(double width = 1, double height = 1, double depth = 1, double widthSegments = 1, double heightSegments = 1, double depthSegments = 1)
            {
                _type = "BoxGeometry";
                parameters = JsObj.of("width", width, "height", height, "depth", depth,
                    "widthSegments", widthSegments, "heightSegments", heightSegments, "depthSegments", depthSegments);
                int wS = (int)Math.Floor(widthSegments), hS = (int)Math.Floor(heightSegments), dS = (int)Math.Floor(depthSegments);

                var indices = new List<int>();
                var vertices = new List<double>();
                var normals = new List<double>();
                var uvs = new List<double>();
                int numberOfVertices = 0;
                int groupStart = 0;

                void buildPlane(int u, int v, int w, double udir, double vdir, double pw, double ph, double pd, int gridX, int gridY, int materialIndex)
                {
                    double segmentWidth = pw / gridX;
                    double segmentHeight = ph / gridY;
                    double widthHalf = pw / 2, heightHalf = ph / 2, depthHalf = pd / 2;
                    int gridX1 = gridX + 1, gridY1 = gridY + 1;
                    int vertexCounter = 0, groupCount = 0;
                    var vec = new double[3];
                    for (int iy = 0; iy < gridY1; iy++)
                    {
                        double y = iy * segmentHeight - heightHalf;
                        for (int ix = 0; ix < gridX1; ix++)
                        {
                            double x = ix * segmentWidth - widthHalf;
                            vec[u] = x * udir; vec[v] = y * vdir; vec[w] = depthHalf;
                            vertices.Add(vec[0]); vertices.Add(vec[1]); vertices.Add(vec[2]);
                            vec[u] = 0; vec[v] = 0; vec[w] = pd > 0 ? 1 : -1;
                            normals.Add(vec[0]); normals.Add(vec[1]); normals.Add(vec[2]);
                            uvs.Add((double)ix / gridX);
                            uvs.Add(1 - ((double)iy / gridY));
                            vertexCounter += 1;
                        }
                    }
                    for (int iy = 0; iy < gridY; iy++)
                    {
                        for (int ix = 0; ix < gridX; ix++)
                        {
                            int a = numberOfVertices + ix + gridX1 * iy;
                            int b = numberOfVertices + ix + gridX1 * (iy + 1);
                            int c = numberOfVertices + (ix + 1) + gridX1 * (iy + 1);
                            int d = numberOfVertices + (ix + 1) + gridX1 * iy;
                            indices.Add(a); indices.Add(b); indices.Add(d);
                            indices.Add(b); indices.Add(c); indices.Add(d);
                            groupCount += 6;
                        }
                    }
                    addGroup(groupStart, groupCount, materialIndex);
                    groupStart += groupCount;
                    numberOfVertices += vertexCounter;
                }

                buildPlane(2, 1, 0, -1, -1, depth, height, width, dS, hS, 0); // px
                buildPlane(2, 1, 0, 1, -1, depth, height, -width, dS, hS, 1); // nx
                buildPlane(0, 2, 1, 1, 1, width, depth, height, wS, dS, 2); // py
                buildPlane(0, 2, 1, 1, -1, width, depth, -height, wS, dS, 3); // ny
                buildPlane(0, 1, 2, 1, -1, width, height, depth, wS, hS, 4); // pz
                buildPlane(0, 1, 2, -1, -1, width, height, -depth, wS, hS, 5); // nz

                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        public class PlaneGeometry : BufferGeometry
        {
            public PlaneGeometry(double width = 1, double height = 1, double widthSegments = 1, double heightSegments = 1)
            {
                _type = "PlaneGeometry";
                parameters = JsObj.of("width", width, "height", height, "widthSegments", widthSegments, "heightSegments", heightSegments);
                double width_half = width / 2, height_half = height / 2;
                int gridX = (int)Math.Floor(widthSegments), gridY = (int)Math.Floor(heightSegments);
                int gridX1 = gridX + 1, gridY1 = gridY + 1;
                double segment_width = width / gridX, segment_height = height / gridY;
                var indices = new List<int>();
                var vertices = new List<double>();
                var normals = new List<double>();
                var uvs = new List<double>();
                for (int iy = 0; iy < gridY1; iy++)
                {
                    double y = iy * segment_height - height_half;
                    for (int ix = 0; ix < gridX1; ix++)
                    {
                        double x = ix * segment_width - width_half;
                        vertices.Add(x); vertices.Add(-y); vertices.Add(0);
                        normals.Add(0); normals.Add(0); normals.Add(1);
                        uvs.Add((double)ix / gridX);
                        uvs.Add(1 - ((double)iy / gridY));
                    }
                }
                for (int iy = 0; iy < gridY; iy++)
                {
                    for (int ix = 0; ix < gridX; ix++)
                    {
                        int a = ix + gridX1 * iy;
                        int b = ix + gridX1 * (iy + 1);
                        int c = (ix + 1) + gridX1 * (iy + 1);
                        int d = (ix + 1) + gridX1 * iy;
                        indices.Add(a); indices.Add(b); indices.Add(d);
                        indices.Add(b); indices.Add(c); indices.Add(d);
                    }
                }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        public class CircleGeometry : BufferGeometry
        {
            public CircleGeometry(double radius = 1, double segments = 32, double thetaStart = 0, double thetaLength = Math.PI * 2)
            {
                _type = "CircleGeometry";
                parameters = JsObj.of("radius", radius, "segments", segments, "thetaStart", thetaStart, "thetaLength", thetaLength);
                segments = Math.Max(3, segments);
                var indices = new List<int>();
                var vertices = new List<double>();
                var normals = new List<double>();
                var uvs = new List<double>();
                vertices.Add(0); vertices.Add(0); vertices.Add(0);
                normals.Add(0); normals.Add(0); normals.Add(1);
                uvs.Add(0.5); uvs.Add(0.5);
                for (int s = 0, i = 3; s <= segments; s++, i += 3)
                {
                    double segment = thetaStart + s / segments * thetaLength;
                    double vx = radius * Math.Cos(segment), vy = radius * Math.Sin(segment);
                    vertices.Add(vx); vertices.Add(vy); vertices.Add(0);
                    normals.Add(0); normals.Add(0); normals.Add(1);
                    uvs.Add((vertices[i] / radius + 1) / 2);
                    uvs.Add((vertices[i + 1] / radius + 1) / 2);
                }
                for (int i = 1; i <= segments; i++) { indices.Add(i); indices.Add(i + 1); indices.Add(0); }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        public class RingGeometry : BufferGeometry
        {
            public RingGeometry(double innerRadius = 0.5, double outerRadius = 1, double thetaSegments = 32, double phiSegments = 1, double thetaStart = 0, double thetaLength = Math.PI * 2)
            {
                _type = "RingGeometry";
                parameters = JsObj.of("innerRadius", innerRadius, "outerRadius", outerRadius, "thetaSegments", thetaSegments,
                    "phiSegments", phiSegments, "thetaStart", thetaStart, "thetaLength", thetaLength);
                thetaSegments = Math.Max(3, thetaSegments);
                phiSegments = Math.Max(1, phiSegments);
                var indices = new List<int>();
                var vertices = new List<double>();
                var normals = new List<double>();
                var uvs = new List<double>();
                double radius = innerRadius;
                double radiusStep = ((outerRadius - innerRadius) / phiSegments);
                for (int j = 0; j <= phiSegments; j++)
                {
                    for (int i = 0; i <= thetaSegments; i++)
                    {
                        double segment = thetaStart + i / thetaSegments * thetaLength;
                        double vx = radius * Math.Cos(segment), vy = radius * Math.Sin(segment);
                        vertices.Add(vx); vertices.Add(vy); vertices.Add(0);
                        normals.Add(0); normals.Add(0); normals.Add(1);
                        uvs.Add((vx / outerRadius + 1) / 2);
                        uvs.Add((vy / outerRadius + 1) / 2);
                    }
                    radius += radiusStep;
                }
                for (int j = 0; j < phiSegments; j++)
                {
                    double thetaSegmentLevel = j * (thetaSegments + 1);
                    for (int i = 0; i < thetaSegments; i++)
                    {
                        double segment = i + thetaSegmentLevel;
                        int a = (int)segment;
                        int b = (int)(segment + thetaSegments + 1);
                        int c = (int)(segment + thetaSegments + 2);
                        int d = (int)(segment + 1);
                        indices.Add(a); indices.Add(b); indices.Add(d);
                        indices.Add(b); indices.Add(c); indices.Add(d);
                    }
                }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        public class CylinderGeometry : BufferGeometry
        {
            public CylinderGeometry(double radiusTop = 1, double radiusBottom = 1, double height = 1, double radialSegments = 32, double heightSegments = 1, bool openEnded = false, double thetaStart = 0, double thetaLength = Math.PI * 2)
            {
                _type = "CylinderGeometry";
                parameters = JsObj.of("radiusTop", radiusTop, "radiusBottom", radiusBottom, "height", height, "radialSegments", radialSegments,
                    "heightSegments", heightSegments, "openEnded", openEnded, "thetaStart", thetaStart, "thetaLength", thetaLength);
                int rS = (int)Math.Floor(radialSegments);
                int hS = (int)Math.Floor(heightSegments);
                var indices = new List<int>();
                var vertices = new List<double>();
                var normals = new List<double>();
                var uvs = new List<double>();
                int vIndex = 0;
                var indexArray = new List<List<int>>();
                double halfHeight = height / 2;
                int groupStart = 0;

                void generateTorso()
                {
                    int groupCount = 0;
                    double slope = (radiusBottom - radiusTop) / height;
                    for (int y = 0; y <= hS; y++)
                    {
                        var indexRow = new List<int>();
                        double v = (double)y / hS;
                        double radius = v * (radiusBottom - radiusTop) + radiusTop;
                        for (int x = 0; x <= rS; x++)
                        {
                            double u = (double)x / rS;
                            double theta = u * thetaLength + thetaStart;
                            double sinTheta = Math.Sin(theta), cosTheta = Math.Cos(theta);
                            vertices.Add(radius * sinTheta); vertices.Add(-v * height + halfHeight); vertices.Add(radius * cosTheta);
                            double nx = sinTheta, ny = slope, nz = cosTheta;
                            double inv = GeoUtil.InvLen(Math.Sqrt(nx * nx + ny * ny + nz * nz));
                            normals.Add(nx * inv); normals.Add(ny * inv); normals.Add(nz * inv);
                            uvs.Add(u); uvs.Add(1 - v);
                            indexRow.Add(vIndex++);
                        }
                        indexArray.Add(indexRow);
                    }
                    for (int x = 0; x < rS; x++)
                    {
                        for (int y = 0; y < hS; y++)
                        {
                            int a = indexArray[y][x], b = indexArray[y + 1][x], c = indexArray[y + 1][x + 1], d = indexArray[y][x + 1];
                            indices.Add(a); indices.Add(b); indices.Add(d);
                            indices.Add(b); indices.Add(c); indices.Add(d);
                            groupCount += 6;
                        }
                    }
                    addGroup(groupStart, groupCount, 0);
                    groupStart += groupCount;
                }

                void generateCap(bool top)
                {
                    int centerIndexStart = vIndex;
                    int groupCount = 0;
                    double radius = top ? radiusTop : radiusBottom;
                    double sign = top ? 1 : -1;
                    for (int x = 1; x <= rS; x++)
                    {
                        vertices.Add(0); vertices.Add(halfHeight * sign); vertices.Add(0);
                        normals.Add(0); normals.Add(sign); normals.Add(0);
                        uvs.Add(0.5); uvs.Add(0.5);
                        vIndex++;
                    }
                    int centerIndexEnd = vIndex;
                    for (int x = 0; x <= rS; x++)
                    {
                        double u = (double)x / rS;
                        double theta = u * thetaLength + thetaStart;
                        double cosTheta = Math.Cos(theta), sinTheta = Math.Sin(theta);
                        vertices.Add(radius * sinTheta); vertices.Add(halfHeight * sign); vertices.Add(radius * cosTheta);
                        normals.Add(0); normals.Add(sign); normals.Add(0);
                        uvs.Add((cosTheta * 0.5) + 0.5);
                        uvs.Add((sinTheta * 0.5 * sign) + 0.5);
                        vIndex++;
                    }
                    for (int x = 0; x < rS; x++)
                    {
                        int c = centerIndexStart + x;
                        int i = centerIndexEnd + x;
                        if (top) { indices.Add(i); indices.Add(i + 1); indices.Add(c); }
                        else { indices.Add(i + 1); indices.Add(i); indices.Add(c); }
                        groupCount += 3;
                    }
                    addGroup(groupStart, groupCount, top ? 1 : 2);
                    groupStart += groupCount;
                }

                generateTorso();
                if (!openEnded)
                {
                    if (radiusTop > 0) generateCap(true);
                    if (radiusBottom > 0) generateCap(false);
                }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        public class ConeGeometry : CylinderGeometry
        {
            public ConeGeometry(double radius = 1, double height = 1, double radialSegments = 32, double heightSegments = 1, bool openEnded = false, double thetaStart = 0, double thetaLength = Math.PI * 2)
                : base(0, radius, height, radialSegments, heightSegments, openEnded, thetaStart, thetaLength)
            {
                _type = "ConeGeometry";
                parameters = JsObj.of("radius", radius, "height", height, "radialSegments", radialSegments, "heightSegments", heightSegments,
                    "openEnded", openEnded, "thetaStart", thetaStart, "thetaLength", thetaLength);
            }
        }

        public class SphereGeometry : BufferGeometry
        {
            public SphereGeometry(double radius = 1, double widthSegments = 32, double heightSegments = 16, double phiStart = 0, double phiLength = Math.PI * 2, double thetaStart = 0, double thetaLength = Math.PI)
            {
                _type = "SphereGeometry";
                parameters = JsObj.of("radius", radius, "widthSegments", widthSegments, "heightSegments", heightSegments,
                    "phiStart", phiStart, "phiLength", phiLength, "thetaStart", thetaStart, "thetaLength", thetaLength);
                int wS = (int)Math.Max(3, Math.Floor(widthSegments));
                int hS = (int)Math.Max(2, Math.Floor(heightSegments));
                double thetaEnd = Math.Min(thetaStart + thetaLength, Math.PI);
                int vIndex = 0;
                var grid = new List<List<int>>();
                var indices = new List<int>();
                var vertices = new List<double>();
                var normals = new List<double>();
                var uvs = new List<double>();
                for (int iy = 0; iy <= hS; iy++)
                {
                    var verticesRow = new List<int>();
                    double v = (double)iy / hS;
                    double uOffset = 0;
                    if (iy == 0 && thetaStart == 0) uOffset = 0.5 / wS;
                    else if (iy == hS && thetaEnd == Math.PI) uOffset = -0.5 / wS;
                    for (int ix = 0; ix <= wS; ix++)
                    {
                        double u = (double)ix / wS;
                        double vx = -radius * Math.Cos(phiStart + u * phiLength) * Math.Sin(thetaStart + v * thetaLength);
                        double vy = radius * Math.Cos(thetaStart + v * thetaLength);
                        double vz = radius * Math.Sin(phiStart + u * phiLength) * Math.Sin(thetaStart + v * thetaLength);
                        vertices.Add(vx); vertices.Add(vy); vertices.Add(vz);
                        double inv = GeoUtil.InvLen(Math.Sqrt(vx * vx + vy * vy + vz * vz));
                        normals.Add(vx * inv); normals.Add(vy * inv); normals.Add(vz * inv);
                        uvs.Add(u + uOffset); uvs.Add(1 - v);
                        verticesRow.Add(vIndex++);
                    }
                    grid.Add(verticesRow);
                }
                for (int iy = 0; iy < hS; iy++)
                {
                    for (int ix = 0; ix < wS; ix++)
                    {
                        int a = grid[iy][ix + 1], b = grid[iy][ix], c = grid[iy + 1][ix], d = grid[iy + 1][ix + 1];
                        if (iy != 0 || thetaStart > 0) { indices.Add(a); indices.Add(b); indices.Add(d); }
                        if (iy != hS - 1 || thetaEnd < Math.PI) { indices.Add(b); indices.Add(c); indices.Add(d); }
                    }
                }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        public class TorusGeometry : BufferGeometry
        {
            public TorusGeometry(double radius = 1, double tube = 0.4, double radialSegments = 12, double tubularSegments = 48, double arc = Math.PI * 2)
            {
                _type = "TorusGeometry";
                parameters = JsObj.of("radius", radius, "tube", tube, "radialSegments", radialSegments, "tubularSegments", tubularSegments, "arc", arc);
                int rS = (int)Math.Floor(radialSegments);
                int tS = (int)Math.Floor(tubularSegments);
                var indices = new List<int>();
                var vertices = new List<double>();
                var normals = new List<double>();
                var uvs = new List<double>();
                for (int j = 0; j <= rS; j++)
                {
                    for (int i = 0; i <= tS; i++)
                    {
                        double u = (double)i / tS * arc;
                        double v = (double)j / rS * Math.PI * 2;
                        double vx = (radius + tube * Math.Cos(v)) * Math.Cos(u);
                        double vy = (radius + tube * Math.Cos(v)) * Math.Sin(u);
                        double vz = tube * Math.Sin(v);
                        vertices.Add(vx); vertices.Add(vy); vertices.Add(vz);
                        double cx = radius * Math.Cos(u), cy = radius * Math.Sin(u);
                        double nx = vx - cx, ny = vy - cy, nz = vz;
                        double inv = GeoUtil.InvLen(Math.Sqrt(nx * nx + ny * ny + nz * nz));
                        normals.Add(nx * inv); normals.Add(ny * inv); normals.Add(nz * inv);
                        uvs.Add((double)i / tS);
                        uvs.Add((double)j / rS);
                    }
                }
                for (int j = 1; j <= rS; j++)
                {
                    for (int i = 1; i <= tS; i++)
                    {
                        int a = (tS + 1) * j + i - 1;
                        int b = (tS + 1) * (j - 1) + i - 1;
                        int c = (tS + 1) * (j - 1) + i;
                        int d = (tS + 1) * j + i;
                        indices.Add(a); indices.Add(b); indices.Add(d);
                        indices.Add(b); indices.Add(c); indices.Add(d);
                    }
                }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        /// THREE.LatheGeometry(pontok, szegmensek, phiStart, phiLength).
        public class LatheGeometry : BufferGeometry
        {
            public LatheGeometry(IList<Vector2> points = null, double segments = 12, double phiStart = 0, double phiLength = Math.PI * 2)
            {
                _type = "LatheGeometry";
                if (points == null) points = new List<Vector2> { new Vector2(0, -0.5), new Vector2(0.5, 0), new Vector2(0, 0.5) };
                parameters = JsObj.of("points", points, "segments", segments, "phiStart", phiStart, "phiLength", phiLength);
                int seg = (int)Math.Floor(segments);
                phiLength = Math.Max(0, Math.Min(Math.PI * 2, phiLength));
                var indices = new List<int>();
                var vertices = new List<double>();
                var uvs = new List<double>();
                var initNormals = new List<double>();
                var normals = new List<double>();
                double inverseSegments = 1.0 / seg;
                double nX = 0, nY = 0, nZ = 0, pX = 0, pY = 0, pZ = 0, cX, cY, cZ;
                double dx, dy;
                int last = points.Count - 1;
                for (int j = 0; j <= last; j++)
                {
                    if (j == 0)
                    {
                        dx = points[j + 1].x - points[j].x;
                        dy = points[j + 1].y - points[j].y;
                        nX = dy * 1.0; nY = -dx; nZ = dy * 0.0;
                        pX = nX; pY = nY; pZ = nZ;
                        double inv = GeoUtil.InvLen(Math.Sqrt(nX * nX + nY * nY + nZ * nZ));
                        nX *= inv; nY *= inv; nZ *= inv;
                        initNormals.Add(nX); initNormals.Add(nY); initNormals.Add(nZ);
                    }
                    else if (j == last)
                    {
                        initNormals.Add(pX); initNormals.Add(pY); initNormals.Add(pZ);
                    }
                    else
                    {
                        dx = points[j + 1].x - points[j].x;
                        dy = points[j + 1].y - points[j].y;
                        nX = dy * 1.0; nY = -dx; nZ = dy * 0.0;
                        cX = nX; cY = nY; cZ = nZ;
                        nX += pX; nY += pY; nZ += pZ;
                        double inv = GeoUtil.InvLen(Math.Sqrt(nX * nX + nY * nY + nZ * nZ));
                        nX *= inv; nY *= inv; nZ *= inv;
                        initNormals.Add(nX); initNormals.Add(nY); initNormals.Add(nZ);
                        pX = cX; pY = cY; pZ = cZ;
                    }
                }
                for (int i = 0; i <= seg; i++)
                {
                    double phi = phiStart + i * inverseSegments * phiLength;
                    double sin = Math.Sin(phi), cos = Math.Cos(phi);
                    for (int j = 0; j <= last; j++)
                    {
                        vertices.Add(points[j].x * sin); vertices.Add(points[j].y); vertices.Add(points[j].x * cos);
                        uvs.Add((double)i / seg); uvs.Add((double)j / last);
                        normals.Add(initNormals[3 * j + 0] * sin); normals.Add(initNormals[3 * j + 1]); normals.Add(initNormals[3 * j + 0] * cos);
                    }
                }
                for (int i = 0; i < seg; i++)
                {
                    for (int j = 0; j < last; j++)
                    {
                        int bse = j + i * points.Count;
                        int a = bse, b = bse + points.Count, c = bse + points.Count + 1, d = bse + 1;
                        indices.Add(a); indices.Add(b); indices.Add(d);
                        indices.Add(c); indices.Add(d); indices.Add(b);
                    }
                }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
                setAttribute("normal", new Float32BufferAttribute(normals, 3));
            }
        }

        /// THREE.CapsuleGeometry – r16x-változat (LatheGeometry alapú, paraméterek: radius, length, capSegments, radialSegments).
        public class CapsuleGeometry : LatheGeometry
        {
            public CapsuleGeometry(double radius = 1, double length = 1, double capSegments = 4, double radialSegments = 8)
                : base(CapsulePoints(radius, length, capSegments), radialSegments)
            {
                _type = "CapsuleGeometry";
                parameters = JsObj.of("radius", radius, "length", length, "capSegments", capSegments, "radialSegments", radialSegments);
            }

            static List<Vector2> CapsulePoints(double radius, double length, double capSegments)
            {
                var path = new Path();
                path.absarc(0, -length / 2, radius, Math.PI * 1.5, 0);
                path.absarc(0, length / 2, radius, 0, Math.PI * 0.5);
                return path.getPoints(capSegments);
            }
        }

        /// THREE.PolyhedronGeometry (nem indexelt kimenet, a three.js felosztásával és UV-javításával).
        public class PolyhedronGeometry : BufferGeometry
        {
            public PolyhedronGeometry(IList<double> vertices = null, IList<int> indices = null, double radius = 1, double detail = 0)
            {
                _type = "PolyhedronGeometry";
                if (vertices == null) vertices = new List<double>();
                if (indices == null) indices = new List<int>();
                parameters = JsObj.of("vertices", vertices, "indices", indices, "radius", radius, "detail", detail);
                var vertexBuffer = new List<double>();
                var uvBuffer = new List<double>();
                var srcV = vertices;

                Vector3 getVertexByIndex(int vi)
                {
                    int stride = vi * 3;
                    double g(int k) => (k >= 0 && k < srcV.Count) ? srcV[k] : double.NaN;
                    return new Vector3(g(stride + 0), g(stride + 1), g(stride + 2));
                }
                void pushVertex(Vector3 v) { vertexBuffer.Add(v.x); vertexBuffer.Add(v.y); vertexBuffer.Add(v.z); }
                Vector3 lerp(Vector3 a, Vector3 b, double t) => new Vector3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t);

                void subdivideFace(Vector3 a, Vector3 b, Vector3 c, double det)
                {
                    double cols = det + 1;
                    var v = new List<List<Vector3>>();
                    for (int i = 0; i <= cols; i++)
                    {
                        var row = new List<Vector3>();
                        v.Add(row);
                        var aj = lerp(a, c, i / cols);
                        var bj = lerp(b, c, i / cols);
                        double rows = cols - i;
                        for (int j = 0; j <= rows; j++)
                        {
                            if (j == 0 && i == cols) row.Add(aj);
                            else row.Add(lerp(aj, bj, j / rows));
                        }
                    }
                    for (int i = 0; i < cols; i++)
                    {
                        for (int j = 0; j < 2 * (cols - i) - 1; j++)
                        {
                            int k = (int)Math.Floor(j / 2.0);
                            if (j % 2 == 0)
                            {
                                pushVertex(v[i][k + 1]);
                                pushVertex(v[i + 1][k]);
                                pushVertex(v[i][k]);
                            }
                            else
                            {
                                pushVertex(v[i][k + 1]);
                                pushVertex(v[i + 1][k + 1]);
                                pushVertex(v[i + 1][k]);
                            }
                        }
                    }
                }

                double azimuth(double x, double y, double z) => Math.Atan2(z, -x);
                double inclination(double x, double y, double z) => Math.Atan2(-y, Math.Sqrt((x * x) + (z * z)));

                void correctUV(double ux, int stride, Vector3 vec, double azi)
                {
                    if ((azi < 0) && (ux == 1)) uvBuffer[stride] = ux - 1;
                    if ((vec.x == 0) && (vec.z == 0)) uvBuffer[stride] = azi / 2 / Math.PI + 0.5;
                }

                // subdivide
                for (int i = 0; i + 2 < indices.Count; i += 3)
                {
                    var a = getVertexByIndex(indices[i + 0]);
                    var b = getVertexByIndex(indices[i + 1]);
                    var c = getVertexByIndex(indices[i + 2]);
                    subdivideFace(a, b, c, detail);
                }
                // applyRadius
                for (int i = 0; i < vertexBuffer.Count; i += 3)
                {
                    double x = vertexBuffer[i], y = vertexBuffer[i + 1], z = vertexBuffer[i + 2];
                    double inv = GeoUtil.InvLen(Math.Sqrt(x * x + y * y + z * z));
                    vertexBuffer[i] = x * inv * radius;
                    vertexBuffer[i + 1] = y * inv * radius;
                    vertexBuffer[i + 2] = z * inv * radius;
                }
                // generateUVs
                for (int i = 0; i < vertexBuffer.Count; i += 3)
                {
                    double x = vertexBuffer[i], y = vertexBuffer[i + 1], z = vertexBuffer[i + 2];
                    double u = azimuth(x, y, z) / 2 / Math.PI + 0.5;
                    double v = inclination(x, y, z) / Math.PI + 0.5;
                    uvBuffer.Add(u); uvBuffer.Add(1 - v);
                }
                // correctUVs
                for (int i = 0, j = 0; i < vertexBuffer.Count; i += 9, j += 6)
                {
                    var a = new Vector3(vertexBuffer[i + 0], vertexBuffer[i + 1], vertexBuffer[i + 2]);
                    var b = new Vector3(vertexBuffer[i + 3], vertexBuffer[i + 4], vertexBuffer[i + 5]);
                    var c = new Vector3(vertexBuffer[i + 6], vertexBuffer[i + 7], vertexBuffer[i + 8]);
                    double uvAx = uvBuffer[j + 0], uvBx = uvBuffer[j + 2], uvCx = uvBuffer[j + 4];
                    double cx = (a.x + b.x + c.x) / 3, cy = (a.y + b.y + c.y) / 3, cz = (a.z + b.z + c.z) / 3;
                    double azi = azimuth(cx, cy, cz);
                    correctUV(uvAx, j + 0, a, azi);
                    correctUV(uvBx, j + 2, b, azi);
                    correctUV(uvCx, j + 4, c, azi);
                }
                // correctSeam
                for (int i = 0; i + 4 < uvBuffer.Count; i += 6)
                {
                    double x0 = uvBuffer[i + 0], x1 = uvBuffer[i + 2], x2 = uvBuffer[i + 4];
                    double max = Math.Max(x0, Math.Max(x1, x2));
                    double min = Math.Min(x0, Math.Min(x1, x2));
                    if (max > 0.9 && min < 0.1)
                    {
                        if (x0 < 0.2) uvBuffer[i + 0] += 1;
                        if (x1 < 0.2) uvBuffer[i + 2] += 1;
                        if (x2 < 0.2) uvBuffer[i + 4] += 1;
                    }
                }
                setAttribute("position", new Float32BufferAttribute(vertexBuffer, 3));
                setAttribute("normal", new Float32BufferAttribute(new List<double>(vertexBuffer), 3));
                setAttribute("uv", new Float32BufferAttribute(uvBuffer, 2));
                if (detail == 0) computeVertexNormals();
                else normalizeNormals();
            }
        }

        public class IcosahedronGeometry : PolyhedronGeometry
        {
            static readonly double T = (1 + Math.Sqrt(5)) / 2;
            static readonly double[] V = { -1, T, 0, 1, T, 0, -1, -T, 0, 1, -T, 0, 0, -1, T, 0, 1, T, 0, -1, -T, 0, 1, -T, T, 0, -1, T, 0, 1, -T, 0, -1, -T, 0, 1 };
            static readonly int[] I = { 0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1 };
            public IcosahedronGeometry(double radius = 1, double detail = 0) : base(V, I, radius, detail)
            {
                _type = "IcosahedronGeometry";
                parameters = JsObj.of("radius", radius, "detail", detail);
            }
        }

        public class OctahedronGeometry : PolyhedronGeometry
        {
            static readonly double[] V = { 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 0, 0, -1 };
            static readonly int[] I = { 0, 2, 4, 0, 4, 3, 0, 3, 5, 0, 5, 2, 1, 2, 5, 1, 5, 3, 1, 3, 4, 1, 4, 2 };
            public OctahedronGeometry(double radius = 1, double detail = 0) : base(V, I, radius, detail)
            {
                _type = "OctahedronGeometry";
                parameters = JsObj.of("radius", radius, "detail", detail);
            }
        }

        public class DodecahedronGeometry : PolyhedronGeometry
        {
            static readonly double T = (1 + Math.Sqrt(5)) / 2;
            static readonly double R = 1 / T;
            static readonly double[] V =
            {
                // (±1, ±1, ±1)
                -1, -1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1,
                // (0, ±1/φ, ±φ)
                0, -R, -T, 0, -R, T, 0, R, -T, 0, R, T,
                // (±1/φ, ±φ, 0)
                -R, -T, 0, -R, T, 0, R, -T, 0, R, T, 0,
                // (±φ, 0, ±1/φ)
                -T, 0, -R, T, 0, -R, -T, 0, R, T, 0, R
            };
            static readonly int[] I =
            {
                3, 11, 7, 3, 7, 15, 3, 15, 13,
                7, 19, 17, 7, 17, 6, 7, 6, 15,
                17, 4, 8, 17, 8, 10, 17, 10, 6,
                8, 0, 16, 8, 16, 2, 8, 2, 10,
                0, 12, 1, 0, 1, 18, 0, 18, 16,
                6, 10, 2, 6, 2, 13, 6, 13, 15,
                2, 16, 18, 2, 18, 3, 2, 3, 13,
                18, 1, 9, 18, 9, 11, 18, 11, 3,
                4, 14, 12, 4, 12, 0, 4, 0, 8,
                11, 9, 5, 11, 5, 19, 11, 19, 7,
                19, 5, 14, 19, 14, 4, 19, 4, 17,
                1, 12, 14, 1, 14, 5, 1, 5, 9
            };
            public DodecahedronGeometry(double radius = 1, double detail = 0) : base(V, I, radius, detail)
            {
                _type = "DodecahedronGeometry";
                parameters = JsObj.of("radius", radius, "detail", detail);
            }
        }

        public class TetrahedronGeometry : PolyhedronGeometry
        {
            static readonly double[] V = { 1, 1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1 };
            static readonly int[] I = { 2, 1, 0, 0, 3, 2, 1, 3, 0, 2, 3, 1 };
            public TetrahedronGeometry(double radius = 1, double detail = 0) : base(V, I, radius, detail)
            {
                _type = "TetrahedronGeometry";
                parameters = JsObj.of("radius", radius, "detail", detail);
            }
        }

        /// THREE.TubeGeometry(görbe, hosszmenti szegm., sugár, körmenti szegm., zárt).
        public class TubeGeometry : BufferGeometry
        {
            public List<Vector3> tangents, normals, binormals;

            public TubeGeometry(Curve3 path = null, double tubularSegments = 64, double radius = 1, double radialSegments = 8, bool closed = false)
            {
                _type = "TubeGeometry";
                if (path == null) path = new QuadraticBezierCurve3(new Vector3(-1, -1, 0), new Vector3(-1, 1, 0), new Vector3(1, 1, 0));
                parameters = JsObj.of("path", path, "tubularSegments", tubularSegments, "radius", radius, "radialSegments", radialSegments, "closed", closed);
                var frames = path.computeFrenetFrames(tubularSegments, closed);
                tangents = frames.tangents;
                normals = frames.normals;
                binormals = frames.binormals;

                var vertices = new List<double>();
                var normalsB = new List<double>();
                var uvs = new List<double>();
                var indices = new List<int>();
                var P = new Vector3();
                var fN = frames.normals;
                var fB = frames.binormals;

                void generateSegment(int i)
                {
                    P = path.getPointAt(i / tubularSegments, P);
                    var N = fN[i];
                    var B = fB[i];
                    for (int j = 0; j <= radialSegments; j++)
                    {
                        double v = j / radialSegments * Math.PI * 2;
                        double sin = Math.Sin(v);
                        double cos = -Math.Cos(v);
                        double nx = (cos * N.x + sin * B.x), ny = (cos * N.y + sin * B.y), nz = (cos * N.z + sin * B.z);
                        double inv = GeoUtil.InvLen(Math.Sqrt(nx * nx + ny * ny + nz * nz));
                        nx *= inv; ny *= inv; nz *= inv;
                        normalsB.Add(nx); normalsB.Add(ny); normalsB.Add(nz);
                        vertices.Add(P.x + radius * nx); vertices.Add(P.y + radius * ny); vertices.Add(P.z + radius * nz);
                    }
                }

                for (int i = 0; i < tubularSegments; i++) generateSegment(i);
                generateSegment(closed == false ? (int)tubularSegments : 0);

                for (int i = 0; i <= tubularSegments; i++)
                {
                    for (int j = 0; j <= radialSegments; j++)
                    {
                        uvs.Add(i / tubularSegments);
                        uvs.Add(j / radialSegments);
                    }
                }
                for (int j = 1; j <= tubularSegments; j++)
                {
                    for (int i = 1; i <= radialSegments; i++)
                    {
                        int rs1 = (int)radialSegments + 1;
                        int a = rs1 * (j - 1) + (i - 1);
                        int b = rs1 * j + (i - 1);
                        int c = rs1 * j + i;
                        int d = rs1 * (j - 1) + i;
                        indices.Add(a); indices.Add(b); indices.Add(d);
                        indices.Add(b); indices.Add(c); indices.Add(d);
                    }
                }
                setIndex(indices);
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
                setAttribute("normal", new Float32BufferAttribute(normalsB, 3));
                setAttribute("uv", new Float32BufferAttribute(uvs, 2));
            }
        }

        /// THREE.EdgesGeometry(geometria, küszöbszög fokban) – vonalpárok.
        public class EdgesGeometry : BufferGeometry
        {
            sealed class EdgeRec { public int index0, index1; public double nx, ny, nz; }

            public EdgesGeometry(BufferGeometry geometry = null, double thresholdAngle = 1)
            {
                _type = "EdgesGeometry";
                parameters = JsObj.of("geometry", geometry, "thresholdAngle", thresholdAngle);
                if (geometry == null) return;
                const int precisionPoints = 4;
                double precision = Math.Pow(10, precisionPoints);
                double thresholdDot = Math.Cos(MathUtils.DEG2RAD * thresholdAngle);
                var indexAttr = geometry.getIndex();
                var positionAttr = geometry.getAttribute("position");
                int indexCount = indexAttr != null ? indexAttr.count : positionAttr.count;
                var indexArr = new int[3];
                var hashes = new string[3];
                var edgeData = new Dictionary<string, EdgeRec>();
                var edgeOrder = new List<string>();
                var vertices = new List<double>();
                var tv = new double[3][];
                string hashOf(double[] p) => GeoUtil.Num(GeoUtil.JsRound(p[0] * precision)) + "," + GeoUtil.Num(GeoUtil.JsRound(p[1] * precision)) + "," + GeoUtil.Num(GeoUtil.JsRound(p[2] * precision));

                for (int i = 0; i < indexCount; i += 3)
                {
                    if (indexAttr != null)
                    {
                        indexArr[0] = (int)indexAttr.getX(i);
                        indexArr[1] = (int)indexAttr.getX(i + 1);
                        indexArr[2] = (int)indexAttr.getX(i + 2);
                    }
                    else
                    {
                        indexArr[0] = i; indexArr[1] = i + 1; indexArr[2] = i + 2;
                    }
                    for (int k = 0; k < 3; k++)
                        tv[k] = new[] { positionAttr.getX(indexArr[k]), positionAttr.getY(indexArr[k]), positionAttr.getZ(indexArr[k]) };
                    // Triangle.getNormal
                    double tx = tv[2][0] - tv[1][0], ty = tv[2][1] - tv[1][1], tz = tv[2][2] - tv[1][2];
                    double ux = tv[0][0] - tv[1][0], uy = tv[0][1] - tv[1][1], uz = tv[0][2] - tv[1][2];
                    double nx = ty * uz - tz * uy, ny = tz * ux - tx * uz, nz = tx * uy - ty * ux;
                    double lsq = nx * nx + ny * ny + nz * nz;
                    if (lsq > 0) { double s = 1 / Math.Sqrt(lsq); nx *= s; ny *= s; nz *= s; }
                    else { nx = 0; ny = 0; nz = 0; }

                    hashes[0] = hashOf(tv[0]);
                    hashes[1] = hashOf(tv[1]);
                    hashes[2] = hashOf(tv[2]);
                    if (hashes[0] == hashes[1] || hashes[1] == hashes[2] || hashes[2] == hashes[0]) continue;

                    for (int j = 0; j < 3; j++)
                    {
                        int jNext = (j + 1) % 3;
                        string vecHash0 = hashes[j], vecHash1 = hashes[jNext];
                        var v0 = tv[j]; var v1 = tv[jNext];
                        string hash = vecHash0 + "_" + vecHash1;
                        string reverseHash = vecHash1 + "_" + vecHash0;
                        EdgeRec rev;
                        if (edgeData.TryGetValue(reverseHash, out rev) && rev != null)
                        {
                            if (nx * rev.nx + ny * rev.ny + nz * rev.nz <= thresholdDot)
                            {
                                vertices.Add(v0[0]); vertices.Add(v0[1]); vertices.Add(v0[2]);
                                vertices.Add(v1[0]); vertices.Add(v1[1]); vertices.Add(v1[2]);
                            }
                            edgeData[reverseHash] = null;
                        }
                        else if (!edgeData.ContainsKey(hash))
                        {
                            edgeData[hash] = new EdgeRec { index0 = indexArr[j], index1 = indexArr[jNext], nx = nx, ny = ny, nz = nz };
                            edgeOrder.Add(hash);
                        }
                    }
                }
                foreach (var key in edgeOrder)
                {
                    var e = edgeData[key];
                    if (e == null) continue;
                    vertices.Add(positionAttr.getX(e.index0)); vertices.Add(positionAttr.getY(e.index0)); vertices.Add(positionAttr.getZ(e.index0));
                    vertices.Add(positionAttr.getX(e.index1)); vertices.Add(positionAttr.getY(e.index1)); vertices.Add(positionAttr.getZ(e.index1));
                }
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
            }
        }

        /// THREE.WireframeGeometry.
        public class WireframeGeometry : BufferGeometry
        {
            public WireframeGeometry(BufferGeometry geometry = null)
            {
                _type = "WireframeGeometry";
                parameters = JsObj.of("geometry", geometry);
                if (geometry == null) return;
                var vertices = new List<double>();
                var edges = new HashSet<string>();
                var position = geometry.attributes.get("position");

                bool isUniqueEdge(double sx, double sy, double sz, double ex, double ey, double ez)
                {
                    string hash1 = GeoUtil.Num(sx) + "," + GeoUtil.Num(sy) + "," + GeoUtil.Num(sz) + "-" + GeoUtil.Num(ex) + "," + GeoUtil.Num(ey) + "," + GeoUtil.Num(ez);
                    string hash2 = GeoUtil.Num(ex) + "," + GeoUtil.Num(ey) + "," + GeoUtil.Num(ez) + "-" + GeoUtil.Num(sx) + "," + GeoUtil.Num(sy) + "," + GeoUtil.Num(sz);
                    if (edges.Contains(hash1) || edges.Contains(hash2)) return false;
                    edges.Add(hash1); edges.Add(hash2);
                    return true;
                }
                void edge(int index1, int index2)
                {
                    double sx = position.getX(index1), sy = position.getY(index1), sz = position.getZ(index1);
                    double ex = position.getX(index2), ey = position.getY(index2), ez = position.getZ(index2);
                    if (isUniqueEdge(sx, sy, sz, ex, ey, ez))
                    {
                        vertices.Add(sx); vertices.Add(sy); vertices.Add(sz);
                        vertices.Add(ex); vertices.Add(ey); vertices.Add(ez);
                    }
                }

                if (geometry.index != null)
                {
                    var indices = geometry.index;
                    var grp = new List<GeometryGroup>(geometry.groups);
                    if (grp.Count == 0) grp.Add(new GeometryGroup { start = 0, count = indices.count, materialIndex = 0 });
                    for (int o = 0; o < grp.Count; o++)
                    {
                        long groupStart = grp[o].start, l = groupStart + grp[o].count;
                        for (long i = groupStart; i < l; i += 3)
                        {
                            for (int j = 0; j < 3; j++)
                            {
                                int index1 = (int)indices.getX((int)(i + j));
                                int index2 = (int)indices.getX((int)(i + (j + 1) % 3));
                                edge(index1, index2);
                            }
                        }
                    }
                }
                else
                {
                    double l = position.count / 3.0;
                    for (int i = 0; i < l; i++)
                    {
                        for (int j = 0; j < 3; j++)
                        {
                            int index1 = 3 * i + j;
                            int index2 = 3 * i + ((j + 1) % 3);
                            edge(index1, index2);
                        }
                    }
                }
                setAttribute("position", new Float32BufferAttribute(vertices, 3));
            }
        }
    }
}
