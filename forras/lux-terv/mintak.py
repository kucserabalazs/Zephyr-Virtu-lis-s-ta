# finom metszett hullámminta (hézagmentesen ismétlődik): python3 -I mintak.py <kimeneti mappa>
import math, sys
def svg(szin, op):
    W, H, N = 1200, 600, 30; o = []
    for k in range(N):
        y0 = H * k / N; pts = []
        for i in range(0, 61):
            x = W * i / 60; t = 2 * math.pi * i / 60; f = 2 * math.pi * k / N
            pts.append((x, y0 + 26 * math.sin(t + f) + 13 * math.sin(2 * t - 2 * f) + 5 * math.sin(5 * t + 3 * f)))
        d = "M%.0f %.1f" % pts[0]; 
        for a, b in zip(pts, pts[1:]): d += "L%.0f %.1f" % b
        for dy in ((0, H) if y0 < 50 else (0, -H) if y0 > H - 50 else (0,)): o.append('<path d="%s"%s/>' % (d, ' transform="translate(0 %d)"' % dy if dy else ""))
    return '<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="0 0 %d %d"><g fill="none" stroke="%s" stroke-opacity="%s" stroke-width="1">%s</g></svg>' % (W, H, W, H, szin, op, "".join(o))
D = sys.argv[1]
open(D + "/vonal-vilagos.svg", "w").write(svg("#b8904c", ".3")); open(D + "/vonal-sotet.svg", "w").write(svg("#e6cd98", ".13"))
