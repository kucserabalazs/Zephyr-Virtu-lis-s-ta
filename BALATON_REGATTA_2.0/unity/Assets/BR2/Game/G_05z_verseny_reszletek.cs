// FILE: Assets/BR2/Game/G_05z_verseny_reszletek.cs
// BALATON REGATTA 2.0 – játékkód: 05z-verseny-reszletek.js (1/1) átírása.
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 5/Z. A VERSENY RÉSZLETEI (2026. nov. 15., a tulajdonos 18:39-es kérésére:
           „a hajókat, a bójákat és minden látványos részletet még szebbé, részletesebbé és izgalmasabbá tenni … legyen valósághű”)
           • VERSENYBÓJÁK: felfújható PVC versenybója – kissé domború oldalfal, hegesztett függőleges varratok, fényes PVC (matcap), a vízvonalon
             algás-sötét sáv és fekete gumiperem; fehér reklámcsík „BALATON SAILING VR” felirattal, a kerülőbóján háromszor körben nagy szám
             fehér korongon (a rajtbóján RAJT, a célbóján CÉL); a tetején rozsdamentes emelőfül, zászlórúd lengő háromszögletű zászlóval és lámpával,
             a vállán négy fogantyúheveder; a vízen a bója körül fodros habgallér, a szél alatt hosszan elnyúló sodorvonal.
           • ÚSZÓ TÁRGYAK A HULLÁMOKON: a bóják, a rajt- és célbóják, a rendezőhajó és a nézőhajók a VALÓDI hullámfelszínen ringanak (05x
             hullámmodell): a kis bója szinte azonnal követi a víz emelkedését és lejtését, a nagy hajó a hossza és szélessége mentén átlagol,
             lomhábban bólint és dől. A bója a szél alá kissé megdől, és lassan „táncol”.
           • A rajt- és célvonal csíkja a hullámokra simul (addig a sík csík a hullámok alá bukott, és villódzott).
           • ÉLETHŰ HAJ a saját hajó legénységén: a lófarok egyetlen, elvékonyodó, enyhén lapított, szálas tincs; a hosszú haj kilenc egymásra
             boruló tincs. A tincsek tagoltan hajlanak: a gyökérnél a fejről indulnak, lejjebb a gravitáció, a végük felé egyre jobban a
             látszólagos szél viszi; a lobogás hulláma a tövétől a vége felé fut. A fejbe és a mellény hátába nem lógnak bele.
             (Addig öt, illetve tizenegy merev, szétálló lap volt – „szalmaszálak”.) */

        /* ------------------------------------------------------------------ HAJ */
        public static THREE.Texture vrHairTex()
        {
            var key = "vr-hair"; if (TEXC.get(key) != null) return TEXC[key];
            var tex = canvasTex(128, 256, (g, w, h) =>
            {
                g.clearRect(0, 0, w, h);
                /* szálak: függőleges csíkok változó világossággal; a végük (a vászon TETEJE = a tincs vége) szabálytalanul ér véget – alfa-vágással szálas a vég */
                for (var x = 0; x < w; x++)
                {
                    double L = 150 + JsMath.round(JsMath.random() * 105), top = h - L;   /* a szál a vászon aljától (gyökér) top-ig tart */
                    double v = 150 + JsMath.round(JsMath.random() * 105);
                    g.fillStyle = "rgb(" + Js.str(v) + "," + Js.str(v) + "," + Js.str(v) + ")"; g.fillRect(x, top, 1, L);
                    if (JsMath.random() < .35) { g.fillStyle = "rgba(255,255,255,.55)"; g.fillRect(x, top + JsMath.random() * L * .5, 1, 18 + JsMath.random() * 60); }   /* fényes szálak */
                }
                /* finom keresztirányú sötétedés (a tincs belseje) */
                var gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "rgba(0,0,0,.28)"); gr.addColorStop(.5, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.28)");
                g.globalCompositeOperation = "source-atop"; g.fillStyle = gr; g.fillRect(0, 0, w, h); g.globalCompositeOperation = "source-over";
            });
            TEXC[key] = tex;
            return tex;
        }

        public static readonly THREE.Vector3 _hb = new THREE.Vector3(), _hs = new THREE.Vector3(), _hf = new THREE.Vector3(), _ht = new THREE.Vector3(), _hu = new THREE.Vector3(0, 1, 0), _hd = new THREE.Vector3();
        public static readonly THREE.Quaternion _hq = new THREE.Quaternion();

        public static VrHair vrHairBuild(THREE.Object3D hg, string style, THREE.Color color)
        {
            if (style != "pony" && style != "long") return null;
            var mat = std(new THREE.MatParams { color = color, map = vrHairTex(), roughness = .5, metalness = 0, side = THREE.DoubleSide, alphaTest = .42 });
            var H = new VrHair { ch = new List<VrHairStrand>(), hg = hg };
            Action<THREE.Vector3, THREE.Vector3, double, int, double, double, double> add = (root, @out, len, n, rw, flat, ph) =>
            {
                int R = 6, nv = (n + 1) * (R + 1); var pos = new float[nv * 3]; var uv = new float[nv * 2]; var idx = new List<int>();
                for (var j = 0; j <= n; j++) for (var r = 0; r <= R; r++) { var k = j * (R + 1) + r; uv[k * 2] = (float)((double)r / R); uv[k * 2 + 1] = (float)((double)j / n); }
                for (var j = 0; j < n; j++) for (var r = 0; r < R; r++) { int a = j * (R + 1) + r, b = a + 1, c = a + R + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
                var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
                var m = mesh(g, mat, hg); m.frustumCulled = false; m.userData["noBake"] = true; m.userData["noMerge"] = 1.0;
                H.ch.push(new VrHairStrand { m = m, g = g, pos = pos, root = root, @out = @out.clone().normalize(), ok = style == "pony" ? .85 : .7, len = len, n = n, rw = rw, flat = flat, ph = ph, R = R, pts = JsArray.from(n + 1, _ => new THREE.Vector3()) });
            };
            if (style == "pony")
            {
                add(new THREE.Vector3(0, .05, -.122), new THREE.Vector3(0, -.15, -1), .36, 11, .03, .78, rand() * 9);
            }
            else
            {
                /* 13 egymásra boruló, széles tincs a tarkón – a fejhez simulva indulnak (nem „sörényként” szétállva), két rétegben */
                for (var q = 0; q < 13; q++) { double a = ((double)q / 12 - .5) * 2.2; int lay = q % 2; double rr = .1 - lay * .006; add(new THREE.Vector3(JsMath.sin(a) * rr, .045 - JsMath.abs(JsMath.sin(a)) * .05 - lay * .02, -JsMath.cos(a) * (rr + .002)), new THREE.Vector3(JsMath.sin(a) * .55, -.7, -JsMath.cos(a) * .75), .3 + rand() * .08, 9, .05, .3, rand() * 9 + q * .4); }
                new List<double> { -1, 1 }.forEach((sd) => add(new THREE.Vector3(sd * .104, .01, -.035), new THREE.Vector3(sd * .5, -.8, -.3), .22, 7, .032, .34, rand() * 9));   /* a fül mögötti tincsek */
            }
            /* t: idő; wv: a szél iránya (amerre fúj) a fej helyi terében; U: a látszólagos szél ereje (.35–1.4) */
            H.tick = (t, wv, U) =>
            {
                /* a gravitáció a fej helyi terében (a dőlés, a kihajolás és a bólintás miatt nem mindig a fej „lefele”) */
                hg.getWorldQuaternion(_hq).invert(); _hd.set(0, -1, 0).applyQuaternion(_hq);
                foreach (var c in H.ch)
                {
                    var P = c.pts; var n = c.n; double seg = c.len / n; P[0].copy(c.root);
                    for (var j = 0; j < n; j++)
                    {
                        double q = (j + .5) / n, w = clamp(.2 + U * .62, .15, 1) * (.25 + .75 * q);
                        _hb.copy(_hd).lerp(c.@out, (1 - q) * (1 - q) * c.ok).normalize().lerp(wv, w).normalize();
                        _hs.crossVectors(_hb, _hu); if (_hs.lengthSq() < 1e-4) _hs.set(1, 0, 0); _hs.normalize(); _hf.crossVectors(_hs, _hb);
                        double f1 = JsMath.sin(t * (5.2 + 2.6 * U) - q * 6.5 + c.ph) * (.06 + .5 * q) * U, f2 = JsMath.sin(t * (3.3 + 1.7 * U) - q * 4.3 + c.ph * 1.7) * (.04 + .32 * q) * U;
                        _hb.addScaledVector(_hs, f1).addScaledVector(_hf, f2).normalize();
                        var p = P[j + 1]; p.copy(P[j]).addScaledVector(_hb, seg);
                        /* ütközés: fej (gömb) és a törzs hátoldala (a mellény) */
                        var dh = JsMath.hypot(p.x, p.y * .93, p.z + .006); if (dh < .134) p.multiplyScalar(.134 / JsMath.max(dh, 1e-4));
                        if (p.y < -.075 && p.y > -.8 && JsMath.abs(p.x) < .235 && p.z > -.168 && p.z < .17) p.z = -.168;
                    }
                    /* gyűrűk a tincs mentén: elliptikus keresztmetszet (oldalt széles, előre-hátra lapos), a vég felé elvékonyodik */
                    var pos = c.pos; var R = c.R;
                    for (var j = 0; j <= n; j++)
                    {
                        var a = P[JsMath.max(0, j - 1)]; var b = P[JsMath.min(n, j + 1)]; _ht.subVectors(b, a).normalize();
                        _hs.crossVectors(_ht, _hu); if (_hs.lengthSq() < 1e-4) _hs.set(1, 0, 0); _hs.normalize(); _hf.crossVectors(_hs, _ht);
                        double q = (double)j / n, r = c.rw * (1 - .8 * q * q) * (.84 + .3 * JsMath.sin(JsMath.PI * JsMath.min(1, q * 1.7))), ra = r, rb = r * c.flat; var p = P[j];
                        for (var k = 0; k <= R; k++)
                        {
                            double th = (double)k / R * TAU, cs = JsMath.cos(th), sn = JsMath.sin(th); var o = (j * (R + 1) + k) * 3;
                            pos[o] = (float)(p.x + _hs.x * cs * ra + _hf.x * sn * rb); pos[o + 1] = (float)(p.y + _hs.y * cs * ra + _hf.y * sn * rb); pos[o + 2] = (float)(p.z + _hs.z * cs * ra + _hf.z * sn * rb);
                        }
                    }
                    c.g.attributes.position.needsUpdate = true; c.g.computeVertexNormals();
                }
            };
            return H;
        }

        /* ------------------------------------------------------------------ VERSENYBÓJA */
        public static string vrBuoyShade(string hex, double k)
        {
            var c = new THREE.Color(hex); var h = new THREE.HSL(); c.getHSL(h, THREE.LinearSRGBColorSpace);   /* JS: munkatérben (lineáris) */
            c.setHSL(h.h, clamp(h.s * (1 - JsMath.abs(k) * .25), 0, 1), clamp(h.l + k * .5, 0, 1)); return "#" + c.getHexString();
        }

        public static THREE.Texture vrBuoyTex(string col, string label, string ring)
        {
            ring = or_(ring, "#0b2f5e"); var key = "vr-buoy|" + col + "|" + label + "|" + ring; if (TEXC.get(key) != null) return TEXC[key];
            var tex = canvasTex(1024, 512, (g, w, h) =>
            {
                /* alap: függőleges színátmenet (lent sötétebb, fent a nap fénye), a vízvonalon algás sáv */
                var gr = g.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, vrBuoyShade(col, -.3)); gr.addColorStop(.13, vrBuoyShade(col, -.1)); gr.addColorStop(.55, col); gr.addColorStop(1, vrBuoyShade(col, .08));
                g.fillStyle = gr; g.fillRect(0, 0, w, h);
                var al = g.createLinearGradient(0, h, 0, h * .84); al.addColorStop(0, "rgba(46,58,30,.7)"); al.addColorStop(.55, "rgba(70,78,40,.32)"); al.addColorStop(1, "rgba(70,78,40,0)"); g.fillStyle = al; g.fillRect(0, h * .84, w, h * .16);
                for (var k = 0; k < 900; k++) { double y = h - JsMath.pow(JsMath.random(), 2.2) * h * .16; g.fillStyle = "rgba(" + Js.str((int)(30 + JsMath.random() * 40)) + "," + Js.str((int)(45 + JsMath.random() * 30)) + "," + Js.str((int)(20 + JsMath.random() * 20)) + "," + Js.str(JsMath.random() * .3) + ")"; g.fillRect(JsMath.random() * w, y, 2 + JsMath.random() * 5, 1 + JsMath.random() * 2); }
                /* PVC-gyűrődések: halvány vízszintes ívek a váll és a talp közelében */
                for (var k = 0; k < 26; k++) { double y = JsMath.random() < .5 ? h * (.06 + JsMath.random() * .12) : h * (.18 + JsMath.random() * .1), x = JsMath.random() * w; g.strokeStyle = "rgba(255,255,255," + Js.str(.05 + JsMath.random() * .07) + ")"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 40, y - 6, x + 90 + JsMath.random() * 80, y + 2); g.stroke(); }
                /* hegesztett függőleges varratok (8 panel) */
                for (var k = 0; k < 8; k++) { double x = (k + .5) * w / 8; g.fillStyle = "rgba(0,0,0,.2)"; g.fillRect(x - 2, 0, 3, h); g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(x + 1, 0, 2, h); }
                /* reklámcsík */
                double b0 = h * (1 - .7), b1 = h * (1 - .56); g.fillStyle = "#f6f7f4"; g.fillRect(0, b0, w, b1 - b0); g.fillStyle = "#0b2f5e"; g.fillRect(0, b0, w, 6); g.fillRect(0, b1 - 6, w, 6);
                g.fillStyle = "#0b2f5e"; g.font = "900 " + Js.str(JsMath.round((b1 - b0) * .5)) + "px " + UIF; g.textAlign = "center"; g.textBaseline = "middle";
                new List<double> { .25, .75 }.forEach((u) => { var s = "BALATON SAILING VR"; var fs = JsMath.round((b1 - b0) * .5); while (g.measureText(s).width > w * .44 && fs > 20) { fs -= 2; g.font = "900 " + Js.str(fs) + "px " + UIF; } g.fillText(s, w * u, (b0 + b1) / 2 + 2); });
                /* szám / felirat háromszor körben */
                double cy = h * (1 - .36);
                new List<double> { 1.0 / 6, 3.0 / 6, 5.0 / 6 }.forEach((u) =>
                {
                    double cx = w * u;
                    if (new RegExp("^\\d+$").test(label))
                    {
                        double r = h * .135; g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); g.lineWidth = ring == "#0b2f5e" ? 7 : 14; g.strokeStyle = ring; g.stroke();
                        g.fillStyle = "#0b2f5e"; g.font = "900 " + Js.str(JsMath.round(r * 1.45)) + "px " + UIF; g.fillText(label, cx, cy + r * .06);
                    }
                    else
                    {
                        double rw = w * .2, rh = h * .2; g.fillStyle = "#ffffff"; g.beginPath();
                        g.roundRect(cx - rw / 2, cy - rh / 2, rw, rh, 22);   /* (a JS-ben: roundRect ? roundRect : rect – a rétegben mindig van roundRect) */
                        g.fill(); g.lineWidth = 6; g.strokeStyle = "#0b2f5e"; g.stroke();
                        g.fillStyle = "#0b2f5e"; var fs = JsMath.round(rh * .62); g.font = "900 " + Js.str(fs) + "px " + UIF; while (g.measureText(label).width > rw * .86 && fs > 20) { fs -= 2; g.font = "900 " + Js.str(fs) + "px " + UIF; } g.fillText(label, cx, cy + 3);
                    }
                });
            });
            TEXC[key] = tex;
            return tex;
        }

        public static THREE.Texture vrBuoyWashTex()
        {
            var key = "vr-buoy-wash"; if (TEXC.get(key) != null) return TEXC[key];
            var tex = canvasTex(256, 512, (g, w, h) =>
            {
                /* a vászon felső fele: gallér a bója körül; alsó fele: a szél alatti sodorvonal (két széttartó, foszló csík) */
                g.clearRect(0, 0, w, h); double cx = w / 2.0, cy = h * .25, R0 = w * .2;
                for (var k = 0; k < 1400; k++)
                {
                    double a = JsMath.random() * TAU, rr = R0 * (1 + JsMath.pow(JsMath.random(), 1.6) * .75), x = cx + JsMath.cos(a) * rr, y = cy + JsMath.sin(a) * rr * .92, s = 1 + JsMath.random() * 3;
                    g.fillStyle = "rgba(255,255,255," + Js.str((.25 + JsMath.random() * .5) * (1 - (rr - R0) / (R0 * .8))) + ")"; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill();
                }
                for (var k = 0; k < 1500; k++)
                {
                    double v = JsMath.random(), sd = JsMath.random() < .5 ? -1 : 1, spread = R0 * (.75 + v * 1.3), x = cx + sd * spread * (.6 + JsMath.random() * .5) * (1 - v * .2), y = cy + R0 * .6 + v * (h - cy - R0 * .6) * .95;
                    g.fillStyle = "rgba(255,255,255," + Js.str((.18 + JsMath.random() * .4) * JsMath.pow(1 - v, 1.4)) + ")"; g.fillRect(x, y, 1 + JsMath.random() * 3, 2 + JsMath.random() * 6);
                }
            });
            TEXC[key] = tex;
            return tex;
        }

        /* kind: "mark" (narancs, szám), "last" (sárga, szám), "pin" (narancs, RAJT), "fin" (sárga, CÉL); H: a test magassága (a csoport utólag skálázható) */
        public static THREE.Group vrRaceBuoy(string kind, double num, double H, JsObj opt)
        {
            opt = opt ?? new JsObj(); H = or_(H, 2.4);
            string col = kind == "last" || kind == "fin" ? "#ffcb1f" : kind == "gate" ? "#e9f23a" : "#ff6f0f", label = kind == "pin" ? "RAJT" : kind == "fin" ? "CÉL" : kind == "gate" ? "KAPU" : Js.str(or_(num, 1.0)), ring = opt.truthy("stb") ? "#1f9e4a" : "#0b2f5e", fcol = opt.truthy("stb") || kind == "gate" ? "#1fa34a" : col;
            var g = new THREE.Group(); var I = new THREE.Matrix4(); double R = .8;
            /* test: felfújt henger, kissé domború oldalfallal és kerek vállal */
            var prof = new List<double[]> { new[] { 0, -.42 }, new[] { .52, -.42 }, new[] { .72, -.33 }, new[] { .79, -.12 }, new[] { .806, H * .18 }, new[] { .812, H * .5 }, new[] { .804, H * .76 }, new[] { .77, H * .88 }, new[] { .66, H * .965 }, new[] { .46, H * 1.02 }, new[] { .2, H * 1.045 }, new[] { 0, H * 1.05 } }.map(ry => new THREE.Vector2(ry[0], ry[1]));
            var lg = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 44); var P = lg.attributes.position; var U = lg.attributes.uv; double y0 = 1e9, y1 = -1e9;
            for (var i = 0; i < P.count; i++) { y0 = JsMath.min(y0, P.getY(i)); y1 = JsMath.max(y1, P.getY(i)); }
            for (var i = 0; i < P.count; i++) U.setY(i, (P.getY(i) - y0) / (y1 - y0));
            var body = mesh(lg, std(new THREE.MatParams { color = "#ffffff", map = vrBuoyTex(col, label, ring), roughness = .3, metalness = 0 }), g); body.userData["buoyBody"] = 1.0;
            /* fekete gumiperem a talpnál, fogantyúhevederek a vállon, rozsdamentes emelőfül */
            var dk = std(new THREE.MatParams { color = "#17191d", roughness = .62 }); var ch = std(new THREE.MatParams { color = "#d9dee3", roughness = .22, metalness = .85 });
            {
                var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var rim = new THREE.TorusGeometry(.79, .075, 10, 44); rim.rotateX(JsMath.PI / 2); rim.translate(0, -.16, 0); parts.push((rim, I));
                for (var k = 0; k < 4; k++) { double a = (double)k / 4 * TAU + JsMath.PI / 4; var hd = new THREE.TorusGeometry(.13, .022, 6, 14, JsMath.PI); hd.translate(0, 0, 0); hd.rotateY(JsMath.PI / 2); hd.translate(0, H * .9, .76); hd.rotateY(a); parts.push((hd, I)); }
                mesh(mergeGeoms(parts), dk, g);
            }
            {
                var parts = new List<(THREE.BufferGeometry, THREE.Matrix4)>(); var eye = new THREE.TorusGeometry(.085, .02, 8, 16); eye.translate(0, H * 1.05 + .07, 0); parts.push((eye, I));
                var pole = new THREE.CylinderGeometry(.024, .03, 1.6, 8); pole.translate(0, H * 1.05 + .8, 0); parts.push((pole, I));
                var cap = new THREE.CylinderGeometry(.075, .085, .06, 12); cap.translate(0, H * 1.05 + .02, 0); parts.push((cap, I)); mesh(mergeGeoms(parts), ch, g);
            }
            /* lengő háromszögletű zászló (a bója színében, sötét szegéllyel) */
            var fg = new THREE.BufferGeometry();
            {
                int NX = 8; var pos = new List<double>(); var uv = new List<double>(); var idx = new List<int>();
                for (var i = 0; i <= NX; i++) { double u = (double)i / NX, hh = .42 * (1 - u * .92); pos.push(u * .78, hh / 2, 0, u * .78, -hh / 2, 0); uv.push(u, 1, u, 0); }
                for (var i = 0; i < NX; i++) { var a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
                fg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); fg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); fg.setIndex(idx); fg.computeVertexNormals();
            }
            var fT = TEXC.get("vr-flag|" + fcol);
            if (fT == null) { fT = canvasTex(64, 32, (gg, w, h) => { gg.fillStyle = fcol; gg.fillRect(0, 0, w, h); gg.fillStyle = "#0b2f5e"; gg.fillRect(0, 0, w, 3); gg.fillRect(0, h - 3, w, 3); gg.fillRect(0, 0, 5, h); }); TEXC["vr-flag|" + fcol] = fT; }   /* (gyorsítótárból – futamonként ne keletkezzen új textúra) */
            var flag = mesh(fg, std(new THREE.MatParams { map = fT, roughness = .7, side = THREE.DoubleSide }), g); flag.position.set(.03, H * 1.05 + 1.36, 0); flag.userData["noBake"] = true; flag.frustumCulled = false;
            var lamp = mesh(new THREE.SphereGeometry(.07, 12, 8), basic(new THREE.MatParams { color = "#fff3b0" }), g); lamp.position.y = H * 1.05 + 1.64; lamp.userData["noBake"] = true;
            /* habgallér + sodorvonal a vízen (a csoporttal együtt ring; a szél alá fordítjuk) */
            var wash = mesh(new THREE.PlaneGeometry(4.6, 9.2), basic(new THREE.MatParams { map = vrBuoyWashTex(), transparent = true, opacity = .62, depthWrite = false, polygonOffset = true, polygonOffsetFactor = -2, polygonOffsetUnits = -2 }), g);
            wash.geometry.translate(0, -2.3, 0); wash.rotation.x = -JsMath.PI / 2; wash.position.y = .05; wash.userData["noBake"] = true; wash.renderOrder = 3;
            /* horgonykötél */
            { var rope = new THREE.CylinderGeometry(.022, .022, 2.6, 6); rope.translate(0, -1.5, 0); rope.rotateZ(.22); mesh(rope, dk, g); }
            g.userData["buoy"] = new VrBuoy { flag = flag, fg = fg, @base = (float[])fg.attributes.position.array.Clone(), wash = wash, lamp = lamp, H = H, ph = rand() * 9 };
            return g;
        }

        /* a bója szél alá fordítása (a sodorvonal a szél irányába nyúlik) – a futam beállításakor */
        public static void vrBuoyWind(THREE.Object3D g, double wf)
        {
            var B = g != null && g.userData != null ? g.userData["buoy"] as VrBuoy : null; if (B == null) return; double dx = -JsMath.sin(wf), dz = JsMath.cos(wf), yb = or_(g.rotation.y, 0.0); B.dw = new[] { dx, dz };
            B.wash.rotation.z = JsMath.atan2(dx, dz) - yb;   /* a sodorvonal a szél alá nyúlik */
            double lx = dx * JsMath.cos(yb) - dz * JsMath.sin(yb), lz = dx * JsMath.sin(yb) + dz * JsMath.cos(yb); B.flag.rotation.y = JsMath.atan2(-lz, lx);   /* a zászló a szél alá leng */
        }

        /* ------------------------------------------------------------------ NEHÉZ HAJÓTEST A HULLÁMOKON
           2026-11-16 02:21 (tulajdonos: „versenyzésnél kis víz esetén a hajók természetellenesen ringatóznak – ezek 3500 kg-os testek, nem mozog így soha …
           a hullám okozta kisvizes mozgást tedd helyre kis ringatózásra”; hangban: „kis ringatózás lehet a kis vízen, de ilyen mozgást nem végez”).
           A hajó nem EGY pontban követi a vizet: a test alatti felszín felhajtóereje a hajó teljes hosszán és szélességén összegződik, ezért a hajónál rövidebb
           hullámok hatása kioltja egymást (a balatoni rövid fodroktól egy 10–15 m-es, 3,5 tonnás test alig mozdul), és a test a tehetetlensége miatt csak
           a saját lengésidejénél lassabb változásokat követi. A modell:
           (1) a felszínt a test talpán 5 × 3 pontban mintázzuk, és síkot illesztünk rá: átlagmagasság, hossz- és keresztirányú lejtés (térbeli aluláteresztés);
           (2) a hajó csillapított rezgő rendszerként követi ezt a síkot – emelkedés ~1,7 s, bólintás ~2,3 s, dőlés ~3,6 s saját lengésidővel (nehéz tőkesúlyos hajó),
               a dőlésre a mély test és a tőkesúly miatt csak a keresztlejtés egy része hat.
           Kis vízben így csak lassú, pár tized fokos ringás marad; erős szélben, hosszabb hullámokon természetes, határozott bólintás és emelkedés. */
        public static readonly HullP HM_HEAVY = new HullP { th = 1.7, zh = .55, tp = 2.3, zp = .45, tr = 3.6, zr = .24, kp = .85, kr = .4 };   /* 3–4 tonnás versenyjacht, nézőhajó, rendezőhajó */
        public static readonly HullP HM_LIGHT = new HullP { th = .8, zh = .5, tp = .9, zp = .42, tr = 1.6, zr = .32, kp = 1, kr = .75 };     /* dingi (Finn, 420): a rövid hullámot is érzi */
        public static readonly HullP HM_RAFT = new HullP { th = 1.0, zh = .62, tp = 1.15, zp = .55, tr = 1.5, zr = .5, kp = .95, kr = .7 };   /* rönktutaj: nehéz, lomha rönkök */
        public static readonly HullP HM_FLOAT = new HullP { th = .45, zh = .5, tp = .5, zp = .45, tr = .7, zr = .45, kp = 1, kr = 1 };        /* felfújt flamingó: a felszínnel együtt mozog */

        public static HullP rwHullP(string id) { return id == "finn" || id == "j420" ? HM_LIGHT : id == "tutaj" ? HM_RAFT : id == "flamingo" ? HM_FLOAT : HM_HEAVY; }

        /* st: állapot (hajónként), x, z: helyzet, b: irány (előre = [sin b, −cos b]), L, B: a test hossza és szélessége (m)
           visszaad: [emelkedés (m), bólintás (rad, + = orr fel), dőlés (rad, + = jobb oldal fel)] */
        public static double[] rwHullMotion(HullState st, double x, double z, double b, double L, double B, double dt, HullP P)
        {
            P = P ?? HM_HEAVY; double fx = JsMath.sin(b), fz = -JsMath.cos(b), rx = JsMath.cos(b), rz = JsMath.sin(b);
            double s0 = 0, su = 0, sv = 0, uu = 0, vv = 0;
            if (Js.truthy(RW.waves)) for (var i = 0; i < 5; i++) { double u = ((double)i / 4 - .5) * L; for (var j = 0; j < 3; j++) { double v = (j - 1) * .5 * B, hw = rwHeight(x + fx * u + rx * v, z + fz * u + rz * v); s0 += hw; su += u * hw; sv += v * hw; uu += u * u; vv += v * v; } }
            // BR2-TODO: a JS-ben a belső változó neve „h” – C#-ban ütközne a lenti h-val, ezért „hw”.
            double T0 = Js.truthy(uu) ? s0 / 15 : 0, tp = Js.truthy(uu) ? JsMath.atan(su / uu) * P.kp : 0, tr = Js.truthy(vv) ? JsMath.atan(sv / vv) * P.kr : 0;
            if (st.y == null || dt > .5 || !(dt >= 0)) { st.y = new[] { T0, tp, tr }; st.v = new double[] { 0, 0, 0 }; return st.y; }
            double[] tg = { T0, tp, tr }, T = { P.th, P.tp, P.tr }, Z = { P.zh, P.zp, P.zr }; double n = JsMath.max(1, JsMath.ceil(dt / .02)), h = dt / n;
            for (var k = 0; k < 3; k++) { double w = TAU / T[k]; for (var q = 0; q < n; q++) { st.v[k] += (w * w * (tg[k] - st.y[k]) - 2 * Z[k] * w * st.v[k]) * h; st.y[k] += st.v[k] * h; } }
            return st.y;
        }

        /* nehéz úszó test (néző- és rendezőhajó) a fenti modellel – a forgatás a test saját tengelyei szerint, mint az rwFloatOne-nál */
        public static void rwFloatHull(THREE.Object3D o, double L, double B, double dt, HullP P)
        {
            if (o == null || o.visible == false) return; var ud = o.userData; if (o.rotation.order != "YXZ") o.rotation.order = "YXZ";
            var hm = ud["hm"] as HullState; if (hm == null) { hm = new HullState(); ud["hm"] = hm; }
            var m = rwHullMotion(hm, o.position.x, o.position.z, JsMath.PI - o.rotation.y, L, B, dt, P);
            o.position.y = m[0] + ud.num("fy0", 0); o.rotation.x = -m[1]; o.rotation.z = -m[2];
        }

        /* ------------------------------------------------------------------ ÚSZÓ TÁRGYAK A HULLÁMOKON */
        public static void rwFloatOne(THREE.Object3D o, double L, double B, double kT, double rate, double dt, double[] lean)
        {
            if (o == null || o.visible == false) return; var p = o.position; var ud = o.userData; double b = o.rotation.y, sb = JsMath.sin(b), cb = JsMath.cos(b);
            if (o.rotation.order != "YXZ") o.rotation.order = "YXZ";
            double hC = rwHeight(p.x, p.z), hF = rwHeight(p.x + sb * L / 2, p.z + cb * L / 2), hA = rwHeight(p.x - sb * L / 2, p.z - cb * L / 2), hR = rwHeight(p.x + cb * B / 2, p.z - sb * B / 2), hL = rwHeight(p.x - cb * B / 2, p.z + sb * B / 2);
            double ty = (hC * 2 + hF + hA + hR + hL) / 6, tp = -JsMath.atan((hF - hA) / L) * kT, tr = JsMath.atan((hR - hL) / B) * kT, k = JsMath.min(1, dt * rate);
            if (ud["fy"] == null || dt > .5) { ud["fy"] = ty; ud["fp"] = tp; ud["fr"] = tr; }
            double fy = ud.num("fy"), fp = ud.num("fp"), fr = ud.num("fr");
            fy += (ty - fy) * JsMath.min(1, k * 1.6); fp += (tp - fp) * k; fr += (tr - fr) * k;
            ud["fy"] = fy; ud["fp"] = fp; ud["fr"] = fr;
            p.y = fy + ud.num("fy0", 0); o.rotation.x = fp + (lean != null ? lean[0] : 0); o.rotation.z = fr + (lean != null ? lean[1] : 0);
        }

        public static void rwFloatTick(double dt)
        {
            var S = VRR; if (!Js.truthy(RW.waves)) return; double t = W.t; bool night = NGT != null && NGT.on;
            Action<THREE.Object3D> buoy = (g) =>
            {
                if (g == null || g.visible == false) return; var Bu = g.userData["buoy"] as VrBuoy; double sc = or_(g.scale.x, 1.0);
                double[] lean = null;
                if (Bu != null)
                {
                    var dw = Bu.dw ?? new double[] { 0, 1 }; double b = or_(g.rotation.y, 0.0), lx = dw[0] * JsMath.cos(b) - dw[1] * JsMath.sin(b), lz = dw[0] * JsMath.sin(b) + dw[1] * JsMath.cos(b), a = .07 + .025 * JsMath.sin(t * 1.3 + Bu.ph), w2 = .025 * JsMath.sin(t * .9 + Bu.ph * 1.7);
                    lean = new[] { lz * a + w2 * .5, -lx * a + w2 };
                }
                rwFloatOne(g, 1.7 * sc, 1.7 * sc, .9, 9, dt, lean);
                if (Bu != null)
                {
                    var d = JsMath.hypot(g.position.x - S.x, g.position.z - S.z);
                    if (d < 260) { var A = Bu.fg.attributes.position; var @base = Bu.@base; for (var i = 0; i < A.count; i++) { double x = @base[i * 3], wv = JsMath.sin(t * 7.5 - x * 7 + Bu.ph) * .07 * x + JsMath.sin(t * 4.1 - x * 4) * .03 * x; A.setZ(i, wv); } A.needsUpdate = true; }
                    Bu.wash.material.opacity = night ? .14 : .62;
                }
            };
            if (S.marks != null) foreach (var m in S.marks) { buoy(m.g); if (m.g2 != null) buoy(m.g2); }
            buoy(S.pin); buoy(S.pin2); if (S.fb != null) foreach (var f in S.fb) buoy(f);
            /* 2026-11-16 03:06 (tulajdonos): a DŐLÉS az eredeti (rwFloatOne) – a nehéz-test modellből (rwHullMotion) csak a bólintás és az emelkedés jön */
            Action<THREE.Object3D, double, double, double, double> hullKeepRoll = (o, L, B, kT, rate) => { if (o == null || o.visible == false) return; rwFloatOne(o, L, B, kT, rate, dt, null); var rz = o.rotation.z; rwFloatHull(o, L, B, dt, HM_HEAVY); o.rotation.z = rz; };
            if (S.cb != null) hullKeepRoll(S.cb, 13, 4.6, .85, 3.2);
            if (S.spect != null) foreach (var q in S.spect) hullKeepRoll(q.g, 11 * or_(q.sc, 1.0), 4 * or_(q.sc, 1.0), .85, 3.4);
            /* a rajt- és célvonal csíkja a hullámokra simul */
            rwDrape(S.lineM, .07); rwDrape(S.finM, .08); if (S.CM != null && S.CM.Get<THREE.Object3D>("gate") != null && S.CM.Get<THREE.Object3D>("gate").visible) rwDrape(S.CM.Get<THREE.Object3D>("strip"), .11);
        }

        /* egy vízszintes (−π/2-vel elforgatott) sík csúcsait a hullámfelszínre simítja; a sík a környezet (env) közvetlen gyermeke, vagy egy azonosság-transzformú csoporté */
        public static void rwDrape(THREE.Object3D m, double off)
        {
            if (m == null || !m.visible) return; var g = m.geometry; var P = g.attributes.position;
            if (g.userData == null) g.userData = new JsObj();
            if (g.userData["dr"] == null) { g.userData["dr"] = (float[])P.array.Clone(); m.frustumCulled = false; }
            m.updateMatrix(); var e = m.matrix.elements; var B = (float[])g.userData["dr"]; double sz = or_(JsMath.hypot(e[8], e[9], e[10]), 1.0);
            for (var i = 0; i < P.count; i++) { double x = B[i * 3], y = B[i * 3 + 1], wx = e[0] * x + e[4] * y + e[12], wz = e[2] * x + e[6] * y + e[14]; P.array[i * 3 + 2] = (float)((rwHeight(wx, wz) + off - e[13]) / sz); }
            P.needsUpdate = true;
        }

        /// A fájl legfelső szintű utasításai (itt csak deklarációk vannak – a mezők inicializálása fent).
        static void Load_05z() { }

        // ------------------------------------------------------------------ típusok
        /// vrHairBuild eredménye (JS: { ch, hg, tick }).
        public sealed class VrHair : JsObj
        {
            public List<VrHairStrand> ch;
            public THREE.Object3D hg;
            /// tick(t, wv, U).
            public Action<double, THREE.Vector3, double> tick;
        }

        /// Egy tincs (H.ch eleme).
        public sealed class VrHairStrand : JsObj
        {
            public THREE.Mesh m;
            public THREE.BufferGeometry g;
            public float[] pos;
            public THREE.Vector3 root, @out;
            public double ok, len, rw, flat, ph;
            public int n, R;
            public List<THREE.Vector3> pts;
        }

        /// g.userData.buoy.
        public sealed class VrBuoy : JsObj
        {
            public THREE.Mesh flag, wash, lamp;
            public THREE.BufferGeometry fg;
            public float[] @base;
            public double H, ph;
            public double[] dw;
        }

        /// HM_* paraméterek.
        public sealed class HullP : JsObj
        {
            public double th, zh, tp, zp, tr, zr, kp, kr;
        }

        /// ud.hm (rwHullMotion állapota).
        public sealed class HullState
        {
            public double[] y, v;
        
            public static implicit operator HullState(JsObj o) => JsObjConv.To<HullState>(o);
        }
    }
}
