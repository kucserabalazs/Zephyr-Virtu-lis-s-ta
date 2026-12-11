// FILE: Assets/BR2/Game/G_05na_fotok.cs
using System;
using System.Collections.Generic;
using Zephyr.BR2.Three;
using static Zephyr.BR2.Three.Js;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =====================================================================================================
           2026-11-16 (éjszakai munka; tulajdonos: „valós ételfotókat bemutató kép illusztrációkat”, „valós halakkal … valós madár … fotókkal”)
           VALÓDI FOTÓK a Magyar Ízek Házában és a Természetvédelmi Házban.
           A képek a Wikimedia Commonsból valók, kizárólag szabad licenccel (CC BY, CC BY-SA, CC0, közkincs). A fejlesztői környezet a Wikimediát
           nem éri el, ezért a letöltést a GitHub Actions végzi (.github/workflows/fotok.yml · forras/tools/fotok.py): kepek/<azonosító>.jpg
           (960 px széles) és kepek/forrasok.json (szerző, licenc, a Commons-oldal). A kijelölés: forras/kepek/fotok.json (azonosító → fájlnév).
           A játék a szerzőt és a licencet kiírja: minden képre kis felirat kerül, a házakban pedig „Képek forrása” tábla függ.
           Ha egy kép nem tölthető be (vagy az oldal olyan helyen fut, ahol nincs kepek mappa), a leckék a korábbi rajzolt ábrát mutatják.
           A képek lustán töltődnek (a ház közelében, illetve a lecke megjelenésekor), legfeljebb ~14 dekódolt kép van a memóriában.
           ===================================================================================================== */
        public static FotoApi FOTO;

        static void Load_05na()
        {
            // const FOTO = (function () { … })(); – a zárvány egy FotoApi-példány
            FOTO = new FotoApi();
        }

        /// Egy kép állapota (S[id]).
        public sealed class FotoEnt : JsObj
        {
            public string id;
            public int s;
            public Image img;
            public List<Action<Image, string>> cb = new List<Action<Image, string>>();
            public double used;
        }

        /// cover/covId beállításai ({ z, fx, fy }).
        public sealed class FotoCov : JsObj
        {
            public double? fx, fy, z;
        }

        /// lessons() specifikációja ({ ids: [...], cap: [...] }).
        public sealed class FotoSpec : JsObj
        {
            public List<string> ids = new List<string>();
            public List<string> cap;
        }

        /// A FOTO-modul (a JS-zárvány megfelelője).
        public sealed class FotoApi : JsObj
        {
            readonly Dictionary<string, FotoEnt> S = new Dictionary<string, FotoEnt>();
            JsObj M_m = null; JsPromise<JsObj> M_p = null;
            const int MAXK = 14;

            static string hash(string s)
            {
                int h = unchecked((int)2166136261u);
                for (int i = 0; i < s.Length; i++) { h ^= s.charCodeAt(i); h = JsMath.imul(h, 16777619); }
                return ((double)(uint)h).toString(36);
            }

            public JsPromise<JsObj> meta()
            {
                if (M_p == null)
                {
                    string bv = "0"; // BR2-TODO: window.ZEPHYR_BV nincs a rétegben – mindig "0"
                    M_p = JsPromise.create<JsObj>((res, rej) =>
                    {
                        Func<FetchResponse, JsPromise<object>> f = (r) => (r.ok ? r.json() : JsPromise.resolve<object>(new JsObj()));
                        fetch("kepek/forrasok.json?v=" + bv).then(f)
                            .then((object m) => { M_m = (m as JsObj) ?? new JsObj(); res(M_m); })
                            .@catch((Exception e) => { M_m = new JsObj(); res(M_m); });
                    });
                }
                return M_p;
            }

            FotoEnt ent(string id)
            {
                if (S.ContainsKey(id) && S[id] != null) return S[id];
                var e = new FotoEnt { id = id, s = 0, img = null, used = 0 };
                S[id] = e; return e;
            }

            void fire(FotoEnt e)
            {
                var l = e.cb; e.cb = new List<Action<Image, string>>();
                l.forEach((Action<Image, string> f) => { try { f(e.s == 2 ? e.img : null, e.id); } catch (Exception x) { console.warn("fotó", e.id, x); } });
            }

            void evict()
            {
                var ready = S.keys().map((string k) => S[k]).filter((FotoEnt e) => e.s == 2); if (ready.Count <= MAXK) return; var now = performance.now(); ready.sort((a, b) => a.used - b.used);
                for (int i = 0; i < ready.Count - MAXK; i++) { if (now - ready[i].used < 30000) break; ready[i].img = null; ready[i].s = 0; }
            }

            void load(FotoEnt e)
            {
                e.s = 1;
                meta().then((JsObj m) =>
                {
                    var q = m[e.id] as JsObj; if (q == null) { e.s = 3; fire(e); return; }
                    var im = new Image(); im.setAttribute("decoding", "async"); // BR2-TODO: im.decoding nincs, attribútumként
                    Action done = () => { e.img = im; e.s = 2; e.used = performance.now(); evict(); fire(e); };
                    im.onload = () => { im.decode().then((object _) => done()).@catch((Exception _) => done()); };
                    im.onerror = (object _) => { e.s = 3; fire(e); };
                    im.src = "kepek/" + e.id + ".jpg?h=" + hash(Js.str(q["cim"]) + "|" + Js.str(q["w"]));
                });
            }

            /* kérd a képeket (ismételt hívás olcsó) */
            public void need(IList<string> ids) { var now = performance.now(); ids.forEach((string id) => { var e = ent(id); e.used = now; if (e.s == 0) load(e); }); }
            /* kész kép (vagy null); a használat időpontját frissíti */
            public Image img(string id) { S.TryGetValue(id, out var e); if (e == null || e.s != 2) return null; e.used = performance.now(); return e.img; }
            /* állapot: 0 nem kért, 1 töltődik, 2 kész, 3 hiba / nincs ilyen kép */
            public int st(string id) { return S.TryGetValue(id, out var e) && e != null ? e.s : 0; }
            /* visszahívás, ha kész (azonnal, ha már kész; null-lal, ha nincs ilyen kép) */
            public void then(string id, Action<Image, string> f) { var e = ent(id); need(new List<string> { id }); if (e.s == 2) f(e.img, id); else if (e.s == 3) f(null, id); else e.cb.push(f); }
            /* visszahívás a kép megérkezésekor – a letöltést NEM indítja el (a falikép csak akkor tölt, ha a ház közelébe érsz) */
            public void onready(string id, Action<Image, string> f) { var e = ent(id); if (e.s == 2) f(e.img, id); else if (e.s == 3) f(null, id); else e.cb.push(f); }
            public JsObj info(string id) { return (M_m != null ? M_m[id] as JsObj : null); }
            /* a szerző neve tisztán (zárójel, hivatkozás nélkül) és a licenc magyarul */
            public string who(string id)
            {
                var q = info(id); if (q == null) return "";
                string a = Js.str(or_<object>(q["szerzo"], "")).replace(new RegExp("\\(.*$"), "").replace(new RegExp("https?:\\S+", "g"), "").replace(new RegExp("\\s+", "g"), " ").trim();
                if (a == "" || new RegExp("^no machine", "i").test(a)) a = "ismeretlen szerző"; if (a.Length > 26) a = a.slice(0, 25).trim() + "…"; return a;
            }
            public string lic(string id) { var q = info(id); if (q == null) return ""; var l = Js.str(or_<object>(q["licenc"], "")); return new RegExp("^public domain", "i").test(l) ? "közkincs" : l; }
            /* a kép alá írt forrássor; ha g (a megfelelő betűvel) és maxW adott, a hosszú szerzőnevet rövidíti, hogy elférjen */
            public string credit(string id, Canvas2D g = null, double maxW = 0)
            {
                var a = who(id); if (a == "") return ""; var l = lic(id); Func<string> tx = () => "Fotó: " + a + " · " + l;
                if (g != null && Js.truthy(maxW)) while (g.measureText(tx()).width > maxW && a.Length > 5) a = a.replace(new RegExp("…$"), "").slice(0, -2) + "…";
                return tx();
            }
            /* fókuszpont (a kép melyik részét tartsa meg a vágás): azonosító → [x, y] törtekben; alapból a közepe */
            public readonly Dictionary<string, double[]> FOC = new Dictionary<string, double[]>
            {
                ["gulyas"] = new[] { .5, .3 }, ["halaszle"] = new[] { .5, .45 }, ["toltott"] = new[] { .5, .55 }, ["dobos"] = new[] { .45, .5 }, ["tokaji"] = new[] { .5, .62 }, ["palinka"] = new[] { .5, .45 }, ["rantott"] = new[] { .4, .55 }, ["somloi"] = new[] { .35, .42 }, ["pogacsa"] = new[] { .45, .5 }, ["turoscsusza"] = new[] { .5, .45 }, ["szalami"] = new[] { .5, .5 },
                /* természet: a fej / a fő alak maradjon a képen */
                ["szitakoto"] = new[] { .26, .45 }, ["fogas"] = new[] { .4, .5 }, ["harcsa"] = new[] { .5, .4 }, ["angolna"] = new[] { .45, .6 }, ["tihany"] = new[] { .5, .56 }, ["bakcso"] = new[] { .42, .5 }
            };
            /* a képet kitöltve (vágva) rajzolja a téglalapba; o.z: nagyítás (1 = teljes kitöltés), o.fx/o.fy: fókuszpont */
            public void cover(Canvas2D g, Image im, double x, double y, double w, double h, FotoCov o = null)
            {
                o = o ?? new FotoCov(); double fx = o.fx ?? .5, fy = o.fy ?? .5, z = JsMath.max(1, or_(o.z ?? 0, 1)), iw = or_<double>(im.naturalWidth, im.width), ih = or_<double>(im.naturalHeight, im.height);
                double sw = iw, sh = ih; if (iw / ih > w / h) sw = ih * w / h; else sh = iw * h / w; sw /= z; sh /= z;
                double sx = JsMath.max(0, JsMath.min(iw - sw, fx * iw - sw / 2)), sy = JsMath.max(0, JsMath.min(ih - sh, fy * ih - sh / 2)); g.drawImage(im, sx, sy, sw, sh, x, y, w, h);
            }
            public bool covId(Canvas2D g, string id, double x, double y, double w, double h, FotoCov o = null)
            {
                var im = img(id); if (im == null) return false; var f = FOC.ContainsKey(id) ? FOC[id] : new[] { .5, .5 };
                var oo = new FotoCov { fx = f[0], fy = f[1] };
                if (o != null) { if (o.fx.HasValue) oo.fx = o.fx; if (o.fy.HasValue) oo.fy = o.fy; if (o.z.HasValue) oo.z = o.z; }
                cover(g, im, x, y, w, h, oo); return true;
            }
            /* ---- lecke-ábra fotókkal: a rajzolt ábra marad tartaléknak ---- */
            public readonly Dictionary<int, double[][]> LAY = new Dictionary<int, double[][]>
            {
                [1] = new[] { new double[] { 0, 0, 300, 190 } },
                [2] = new[] { new double[] { 0, 0, 148, 190 }, new double[] { 152, 0, 148, 190 } },
                [3] = new[] { new double[] { 0, 0, 176, 190 }, new double[] { 180, 0, 120, 93 }, new double[] { 180, 97, 120, 93 } },
                [4] = new[] { new double[] { 0, 0, 148, 93 }, new double[] { 152, 0, 148, 93 }, new double[] { 0, 97, 148, 93 }, new double[] { 152, 97, 148, 93 } }
            };
            void chip(Canvas2D g, string txt, double x, double y, double fs)
            {
                g.font = "800 " + Js.str(fs) + "px " + UIF; double w = g.measureText(txt).width + fs * 1.1, h = fs * 1.55; g.fillStyle = "rgba(20,12,4,.62)"; uiRR(g, x, y - h, w, h, h / 2); g.fill(); g.fillStyle = "#fff6dc"; g.textAlign = "left"; g.fillText(txt, x + fs * .55, y - h * .3);
            }
            public Action<Canvas2D, double> lesson(Action<Canvas2D, double> oldD, FotoSpec spec)
            {
                var ids = spec.ids; var cap = spec.cap ?? new List<string>();
                return (g, t) =>
                {
                    need(ids); var ready = ids.filter((string id) => st(id) == 2); var busy = ids.some((string id) => st(id) == 0 || st(id) == 1);
                    if (ready.Count == 0 || busy) { oldD(g, t); return; }
                    var lay = LAY[JsMath.min(4, ready.Count)]; double k = JsMath.min(1, t / 30), z = 1 + .07 * (k * (2 - k));
                    g.fillStyle = "#1b1209"; g.fillRect(0, 0, 300, 190);
                    ready.forEach((string id, int i) =>
                    {
                        var r = lay[i]; g.save(); g.beginPath(); g.rect(r[0], r[1], r[2], r[3]); g.clip(); covId(g, id, r[0], r[1], r[2], r[3], new FotoCov { z = z }); g.restore();
                        var gr = g.createLinearGradient(0, r[1] + r[3] - 46, 0, r[1] + r[3]); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.55)"); g.fillStyle = gr; g.fillRect(r[0], r[1] + r[3] - 46, r[2], 46);
                        int ci = ids.indexOf(id); var c = ci >= 0 && ci < cap.Count ? cap[ci] : null; if (!string.IsNullOrEmpty(c)) chip(g, c, r[0] + 6, r[1] + r[3] - 14, ready.Count == 1 ? 13 : 9.5);
                        g.font = "600 " + Js.str(ready.Count == 1 ? 6.2 : 5.4) + "px " + UIF; var cr = credit(id, g, r[2] - 12);
                        if (cr != "") { g.textAlign = "right"; g.fillStyle = "rgba(0,0,0,.65)"; g.fillText(cr, r[0] + r[2] - 4.6, r[1] + r[3] - 3.6); g.fillStyle = "rgba(255,255,255,.92)"; g.fillText(cr, r[0] + r[2] - 5, r[1] + r[3] - 4); g.textAlign = "left"; }
                    });
                };
            }
            /* a lista adott elemeinek ábráját (cím szerint) a fotós változatra cseréli: specs = { "lecke címe": { ids: [...], cap: [...] } } */
            // BR2-TODO: a lecke-objektum itt JsObj ("t", "d": Action<Canvas2D,double>, "ph"); ha a 05r saját osztályt kap, ehhez igazítandó.
            public void lessons(IList<JsObj> arr, Dictionary<string, FotoSpec> specs)
            {
                arr.forEach((JsObj L) => { var key = L.str("t"); var sp = key != null && specs.ContainsKey(key) ? specs[key] : null; if (sp != null) { L["d"] = lesson(L.Get<Action<Canvas2D, double>>("d"), sp); L["ph"] = sp.ids; } });
            }
            /* ---- falra akasztott, keretezett fotó (a kép a ház közelében töltődik; addig papírszínű, feliratos hely) ---- */
            void paintFrame(Canvas2D g, double w, double hh, string cap, string id, Image im)
            {
                g.fillStyle = "#f4ecd7"; g.fillRect(0, 0, w, hh); g.strokeStyle = "rgba(120,90,50,.35)"; g.lineWidth = 3; g.strokeRect(6, 6, w - 12, hh - 12);
                double pad = JsMath.round(w * .045), ph = hh - pad - JsMath.round(w * .13);
                if (im != null) { g.save(); g.beginPath(); g.rect(pad, pad, w - 2 * pad, ph); g.clip(); var f = FOC.ContainsKey(id) ? FOC[id] : new[] { .5, .5 }; cover(g, im, pad, pad, w - 2 * pad, ph, new FotoCov { fx = f[0], fy = f[1] }); g.restore(); g.strokeStyle = "rgba(60,40,20,.55)"; g.lineWidth = 2; g.strokeRect(pad, pad, w - 2 * pad, ph); }
                else { var gr = g.createLinearGradient(0, pad, 0, pad + ph); gr.addColorStop(0, "#d9c9a3"); gr.addColorStop(1, "#bfa77a"); g.fillStyle = gr; g.fillRect(pad, pad, w - 2 * pad, ph); }
                g.textAlign = "center"; g.fillStyle = "#3a2614"; double fs = JsMath.round(w * .066); g.font = "800 " + Js.str(fs) + "px " + UIF; while (g.measureText(cap).width > w - 2 * pad && fs > 12) { fs -= 2; g.font = "800 " + Js.str(fs) + "px " + UIF; } g.fillText(cap, w / 2, hh - JsMath.round(w * .066));
                g.font = "600 " + Js.str(JsMath.round(w * .033)) + "px " + UIF; var cr = im != null ? credit(id, g, w - 2 * pad) : ""; if (cr != "") { g.fillStyle = "#7a6648"; g.fillText(cr, w / 2, hh - JsMath.round(w * .02)); }
            }
            public THREE.Texture frameTex(string id, string cap, double w, double h)
            {
                const double PW = 512; double PHh = JsMath.round(PW * h / w); var t = canvasTex((int)PW, (int)PHh, (Canvas2D g, int _w, int _h) => paintFrame(g, PW, PHh, cap, id, null));
                // t._canvas → a CanvasTexture képe (a vászon)
                onready(id, (im, _) => { if (im == null) return; try { paintFrame(((HtmlElement)t.image).getContext("2d"), PW, PHh, cap, id, im); t.needsUpdate = true; } catch (Exception e) { console.warn("keret", id, e); } }); return t;
            }
            /* a keretek és a „Képek forrása” tábla anyagai közösek (összevonhatók) */
            THREE.Material FW_m = null;
            // BR2-TODO: a ház (h) itt JsObj; a "phIds" kulcs List<string>.
            public THREE.Group frame(THREE.Object3D G, JsObj h, string id, string cap, double x, double y, double z, double ry, double w, double hh)
            {
                if (FW_m == null) FW_m = std(new THREE.MatParams { color = "#4a2e18", roughness = .7 });
                var g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; G.add(g); double fw = .04, d = .05;
                /* a papír (a képpel) és a fakeret */
                var pl = mesh(new THREE.PlaneGeometry(w, hh).translate(0, 0, d / 2 + .002), basic(new THREE.MatParams { map = frameTex(id, cap, w, hh) }), g); pl.userData["noMerge"] = true;
                mesh(mergeGeoms(new List<(THREE.BufferGeometry, THREE.Matrix4)> { (new THREE.BoxGeometry(w + 2 * fw, fw, d), M4(0, hh / 2 + fw / 2, 0)), (new THREE.BoxGeometry(w + 2 * fw, fw, d), M4(0, -hh / 2 - fw / 2, 0)), (new THREE.BoxGeometry(fw, hh, d), M4(-w / 2 - fw / 2, 0, 0)), (new THREE.BoxGeometry(fw, hh, d), M4(w / 2 + fw / 2, 0, 0)) }), FW_m, g);
                var ph = h.Get<List<string>>("phIds"); if (ph == null) { ph = new List<string>(); h["phIds"] = ph; } ph.push(id); return g;
            }
            /* „Képek forrása” tábla: a ház fotóinak szerzője és licence */
            public THREE.Object3D creditBoard(THREE.Object3D G, JsObj h, string title, IList<string[]> ents, double x, double y, double z, double ry, double w, double cols = 0)
            {
                cols = or_(cols, 1); double rows = JsMath.ceil(ents.Count / cols), PW = cols == 1 ? 1024 : 684 * cols, lh = 27, top = cols == 1 ? 158 : 146, PHh = top - 8 + rows * lh + 48, hh = w * PHh / PW, cw = PW / cols;
                Action<Canvas2D> paint = (g) =>
                {
                    g.fillStyle = "#2a1c10"; g.fillRect(0, 0, PW, PHh); g.strokeStyle = "#c9a23a"; g.lineWidth = 6; g.strokeRect(10, 10, PW - 20, PHh - 20); g.textAlign = "center"; g.fillStyle = "#ffd98a"; g.font = "900 " + (cols == 1 ? 46 : 42) + "px " + UIF; g.fillText(title, PW / 2, cols == 1 ? 78 : 70);
                    g.fillStyle = "rgba(255,243,214,.8)"; g.font = "600 22px " + UIF; g.fillText("Szabad licencű fotók a Wikimedia Commonsból · a képeket átméreteztük és kivágtuk", PW / 2, cols == 1 ? 116 : 106); g.textAlign = "left";
                    ents.forEach((string[] en, int i) =>
                    {
                        string id = en[0], nev = en[1]; var q = info(id); double c = JsMath.floor(i / rows), r = i % rows, x0 = c * cw + (cols == 1 ? 40 : 38), y0 = top + r * lh;
                        g.font = "700 21px " + UIF; g.fillStyle = "#ffd98a"; g.fillText(nev, x0, y0); g.font = "500 " + (cols == 1 ? 20 : 19) + "px " + UIF; g.fillStyle = "#f4ead2"; g.fillText(q != null ? who(id) + " · " + lic(id) : "…", x0 + (cols == 1 ? 290 : 196), y0);
                    });
                };
                var t = canvasTex((int)PW, (int)PHh, (Canvas2D g, int _w, int _h) => paint(g)); var m = mesh(new THREE.PlaneGeometry(w, hh), basic(new THREE.MatParams { map = t }), G); m.position.set(x, y, z); m.rotation.y = ry; m.userData["noMerge"] = true;
                meta().then((JsObj _) => { try { paint(((HtmlElement)t.image).getContext("2d")); t.needsUpdate = true; } catch (Exception) { } });
                if (h.Get<List<string>>("phIds") == null) h["phIds"] = new List<string>(); return m;
            }
        }
    }
}
