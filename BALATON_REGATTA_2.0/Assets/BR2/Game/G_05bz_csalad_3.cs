// FILE: Assets/BR2/Game/G_05bz_csalad_3.cs
// BALATON REGATTA 2.0 – 05bz-csalad.js, 3/3. darab (eredeti sorok: 2595–2852).
// A Character osztály vége (kellékek, összevonás, nyilvános API, képkocka), a FAMM modul zárása és a FAM export.
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /// A FAMM modul (JS: const FAMM = (() => { … })();) – a segédek (mesh, ball, tube, V, GOLD, clothMat, damp, ease, bell) az előző darabokban.
        public static partial class FAMM
        {
            public partial class Character : JsObj
            {
                /// Kellék olvasása a props JsObj-ból (JS: this.props.x).
                THREE.Object3D Pp(string k) => this.props.Get<THREE.Object3D>(k);
                public void _jabot(THREE.Object3D parent, THREE.Vector3 pos, double s)
                {
                    var wm = clothMat("#FBF8F1");
                    foreach (var k in new double[] { -1, 1 }) mesh(new THREE.BoxGeometry(.028 * s, .07 * s, .006 * s), wm, parent, pos.clone().add(V(k * .016 * s, -.03 * s, 0)), new double[] { 0, 0, k * .08 });
                    ball(.016 * s, wm, parent, pos, new double[] { 1.4, .8, .6 });
                }
                public void _pincenez()
                {
                    var f = this.face; var er = f.er; var gm = GOLD();
                    var lens = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#fff", transmission = 1, transparent = true, opacity = .25, roughness = 0, depthWrite = false });
                    foreach (var s in new double[] { -1, 1 }) { var z = f.Z(s * f.ex, f.ey) + er * .95; mesh(new THREE.TorusGeometry(er * 1.2, er * .07, 8, 40), gm, f.g, V(s * f.ex, f.ey - er * .3, z)); mesh(new THREE.CircleGeometry(er * 1.15, 28), lens, f.g, V(s * f.ex, f.ey - er * .3, z - .001), null, null, false); }
                    tube(new List<THREE.Vector3> { V(-f.ex + er * 1.15, f.ey - er * .1, f.Z(0, 0) + er * .95), V(0, f.ey + er * .2, f.Z(0, 0) + er * 1.05), V(f.ex - er * 1.15, f.ey - er * .1, f.Z(0, 0) + er * .95) }, er * .06, gm, f.g);
                    tube(new List<THREE.Vector3> { V(f.ex + er * 1.2, f.ey - er * .3, f.Z(0, 0) + er * .9), V(f.ex + er * 2.2, f.ey - er * 2.8, f.Z(0, 0) + er * .2), V(f.ex + er * 1.6, f.ey - er * 5, 0) }, .0012, gm, f.g, false, 30, 4);
                }

                /* ---------------- kellékek ---------------- */
                public THREE.Group _palm(ArmRec arm)
                {
                    var g = new THREE.Group(); g.position.set(-arm.s * this.P.hand * .1, -this.P.hand * .78, 0); ((THREE.Object3D)arm.hand.group).add(g); return g;
                }
                public void _teddy()
                {
                    var A = this.arms[0]; var g = this._palm(A); this.props["teddy"] = g; A.hand.set("fog"); this._holdL = "fog";
                    var fur = clothMat("#A8713F", new ClothOpts { sheen = 1.0, rough = .95 }); var lt = clothMat("#E4C39A"); var dk = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#1b1412", roughness = .3 });
                    var t = new THREE.Group(); t.position.set(A.s * .02, -.06, .08); t.rotation.y = -A.s * .4; g.add(t);
                    ball(.075, fur, t, V(0, 0, 0), new double[] { 1, 1.12, .9 }); ball(.04, lt, t, V(0, -.005, .055), new double[] { 1, 1.2, .6 });
                    ball(.062, fur, t, V(0, .115, 0));
                    foreach (var s in new double[] { -1, 1 }) { ball(.024, fur, t, V(s * .045, .165, 0)); ball(.013, lt, t, V(s * .045, .165, .012)); ball(.026, fur, t, V(s * .07, -.062, .02), new double[] { 1, 1.2, 1 }); ball(.028, fur, t, V(s * .045, .015, .055)); ball(.0075, dk, t, V(s * .022, .128, .055)); }
                    ball(.026, lt, t, V(0, .1, .052), new double[] { 1.1, .8, .8 }); ball(.01, dk, t, V(0, .108, .074));
                    tube(new List<THREE.Vector3> { V(-.035, .06, .035), V(0, .045, .06), V(.035, .06, .035) }, .008, clothMat("#2E7565"), t);
                }
                public void _cane()
                {
                    var A = this.arms[0]; var g = this._palm(A); A.hand.set("fog"); this._holdL = "fog";
                    var c = new THREE.Group(); g.add(c); this.props["cane"] = c;
                    var cm = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#5E3D24", roughness = .35, clearcoat = .8 });
                    mesh(new THREE.CylinderGeometry(.012, .012, .86, 14), cm, c, V(0, -.43, 0));
                    tube(new List<THREE.Vector3> { V(0, 0, 0), V(0, .05, 0), V(.04, .085, 0), V(.09, .07, 0), V(.1, .04, 0) }, .016, cm, c);
                    mesh(new THREE.CylinderGeometry(.015, .013, .03, 14), new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#1a1a1a" }), c, V(0, -.86, 0));
                    mesh(new THREE.TorusGeometry(.0135, .004, 6, 16), GOLD(), c, V(0, -.02, 0), new double[] { JsMath.PI / 2, 0, 0 });
                }
                public void _scales()
                {
                    var A = this.arms[1]; var g = this._palm(A); A.hand.set("fog"); this._holdR = "fog";
                    var gm = GOLD(); var s = new THREE.Group(); g.add(s); this.props["scales"] = s;
                    mesh(new THREE.CylinderGeometry(.008, .008, .12, 12), gm, s, V(0, .03, 0));
                    ball(.014, gm, s, V(0, .095, 0));
                    var beam = new THREE.Group(); beam.position.y = .09; s.add(beam); this.props["beam"] = beam;
                    mesh(new THREE.CylinderGeometry(.006, .006, .44, 12), gm, beam, null, new double[] { 0, 0, JsMath.PI / 2 });
                    foreach (var k in new double[] { -1, 1 }) ball(.01, gm, beam, V(k * .22, 0, 0));
                    this.props["pans"] = new List<double> { -1, 1 }.map(k =>
                    {
                        var p = new THREE.Group(); p.position.x = k * .22; beam.add(p);
                        foreach (var a in new double[] { 0, 2.09, 4.19 }) { var ch = mesh(new THREE.CylinderGeometry(.0018, .0018, .2, 5), gm, p, V(JsMath.cos(a) * .03, -.1, JsMath.sin(a) * .03), new double[] { JsMath.sin(a) * .15, 0, -JsMath.cos(a) * .15 }); ch.castShadow = false; }
                        var pan = mesh(new THREE.SphereGeometry(.075, 32, 10, 0, JsMath.PI * 2, JsMath.PI * .62, JsMath.PI * .38), gm, p, V(0, -.16, 0)); pan.material.side = THREE.DoubleSide;
                        return (THREE.Object3D)p;
                    });
                }
                public void _sword()
                {
                    var A = this.arms[0]; var g = this._palm(A); A.hand.set("fog"); this._holdL = "fog";
                    var s = new THREE.Group(); g.add(s); this.props["sword"] = s; s.rotation.x = JsMath.PI;
                    var steel = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#e8ebee", metalness = 1, roughness = .12, clearcoat = 1 });
                    var bl = new THREE.Shape(); bl.moveTo(-.022, 0); bl.lineTo(-.018, .62); bl.lineTo(0, .7); bl.lineTo(.018, .62); bl.lineTo(.022, 0); bl.lineTo(-.022, 0);
                    var bg = new THREE.ExtrudeGeometry(bl, new THREE.ExtrudeOptions { depth = .004, bevelEnabled = true, bevelSize = .004, bevelThickness = .004, bevelSegments = 2 }); bg.translate(0, 0, -.002);
                    mesh(bg, steel, s, V(0, .07, 0));
                    mesh(new THREE.BoxGeometry(.14, .016, .022), GOLD(), s, V(0, .065, 0));
                    foreach (var k in new double[] { -1, 1 }) ball(.013, GOLD(), s, V(k * .072, .065, 0));
                    mesh(new THREE.CylinderGeometry(.012, .012, .1, 12), new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#4a2a18", roughness = .5 }), s, V(0, .01, 0));
                    ball(.02, GOLD(), s, V(0, -.045, 0));
                }
                public void _gavel()
                {
                    var A = this.arms[1]; var g = this._palm(A); A.hand.set("fog"); this._holdR = "fog";
                    var wood = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#4A2A16", roughness = .3, clearcoat = 1 });
                    var gv = new THREE.Group(); g.add(gv); this.props["gavel"] = gv;
                    mesh(new THREE.CylinderGeometry(.008, .01, .2, 14), wood, gv, V(0, -.02, 0));
                    var head = new THREE.Group(); head.position.y = -.12; gv.add(head);
                    mesh(new THREE.CylinderGeometry(.03, .03, .1, 24), wood, head, null, new double[] { 0, 0, JsMath.PI / 2 });
                    foreach (var k in new double[] { -1, 1 }) mesh(new THREE.TorusGeometry(.03, .004, 8, 24), GOLD(), head, V(k * .035, 0, 0), new double[] { 0, JsMath.PI / 2, 0 });
                }
                public void _quill()
                {
                    var A = this.arms[1]; var g = this._palm(A); this.props["quill"] = g;
                    var q = new THREE.Group(); q.visible = false; g.add(q); this.props["quillG"] = q; q.rotation.set(.3, 0, A.s * .5);
                    var vane = new THREE.Shape(); vane.moveTo(0, 0); vane.quadraticCurveTo(.03, .1, .008, .22); vane.quadraticCurveTo(-.01, .12, 0, 0);
                    mesh(new THREE.ShapeGeometry(vane, 12), new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#F6F2E8", side = THREE.DoubleSide, roughness = .6, sheen = 1 }), q, V(0, .02, 0));
                    mesh(new THREE.CylinderGeometry(.002, .003, .26, 6), new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#d8cfb8" }), q, V(.004, .1, 0));
                    mesh(new THREE.ConeGeometry(.003, .02, 6), new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#2a2018" }), q, V(.0, -.035, 0), new double[] { JsMath.PI, 0, 0 });
                }
                public void _book()
                {
                    var A = this.arms[0]; var g = this._palm(A); A.hand.set("tal"); this._holdL = "tal";
                    var b = new THREE.Group(); b.position.set(A.s * .01, -.02, .05); b.rotation.set(-1.0, 0, 0); g.add(b); this.props["book"] = b;
                    var cover = new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#6B1230", roughness = .5, sheen = .8, sheenColor = new THREE.Color("#c9577a") });
                    var page = new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#F3EAD3", roughness = .9 });
                    double W = .11, Hh = .15;
                    foreach (var k in new double[] { -1, 1 })
                    {
                        var half = new THREE.Group(); half.rotation.y = k * .35; b.add(half);
                        mesh(new THREE.BoxGeometry(W, Hh, .006), cover, half, V(k * W / 2, 0, -.004));
                        mesh(new THREE.BoxGeometry(W * .94, Hh * .94, .012), page, half, V(k * W * .48, 0, .006));
                        mesh(new THREE.BoxGeometry(W * .3, .004, .002), GOLD(), half, V(k * W * .5, Hh * .38, -.008));
                    }
                    var leaf = new THREE.Group(); b.add(leaf); this.props["leaf"] = leaf;
                    mesh(new THREE.BoxGeometry(W * .92, Hh * .92, .0015), page, leaf, V(W * .46, 0, .014));
                }
                public void _heart()
                {
                    var A = this.arms[1]; var g = this._palm(A); A.hand.set("fog"); this._holdR = "fog";
                    var s = new THREE.Shape(); s.moveTo(0, -.05); s.bezierCurveTo(-.1, .01, -.05, .075, 0, .032); s.bezierCurveTo(.05, .075, .1, .01, 0, -.05);
                    var geo = new THREE.ExtrudeGeometry(s, new THREE.ExtrudeOptions { depth = .02, bevelEnabled = true, bevelSize = .01, bevelThickness = .01, bevelSegments = 4, curveSegments = 20 }); geo.center();
                    var h = mesh(geo, new THREE.MeshPhysicalMaterial(new THREE.MatParams { color = "#C8333E", roughness = .2, clearcoat = 1 }), g, V(0, -.03, .06)); this.props["heart"] = h;
                }

                /* azonos anyagú, mozdulatlan gyerekhálók összevonása csoportonként → kevesebb rajzolási hívás */
                // BR2-TODO: a three.js customDepthMaterial-t a szerződés nem ismeri – a userData["customDepthMaterial"] kulcson tároljuk.
                public void _bake(THREE.Object3D group)
                {
                    var kids = group.children.slice();
                    kids.forEach(c => { if (c.isGroup || c.isObject3D && !c.isMesh) this._bake(c); });
                    var buckets = new Dictionary<string, List<THREE.Object3D>>();
                    kids.forEach(m =>
                    {
                        if (!m.isMesh || m.isInstancedMesh || (m.userData != null && m.userData.truthy("keep")) || m.children.Count > 0 || m.geometry.attributes.normal == null) return;
                        if (m.material.transparent) return;
                        var cdm = m.userData?.Get<THREE.Material>("customDepthMaterial");
                        var key = m.material.uuid + "|" + JsObject.keys(m.geometry.attributes).sort().join(",") + "|" + Js.str(m.geometry.index != null) + "|" + Js.str(m.castShadow) + "|" + (cdm != null ? cdm.uuid : "");
                        if (!buckets.has(key)) buckets.set(key, new List<THREE.Object3D>()); buckets.get(key).push(m);
                    });
                    buckets.forEach((list, _key) =>
                    {
                        if (list.Count < 2) return;
                        var geos = list.map(m => { m.updateMatrix(); var g = m.geometry.clone().applyMatrix4(m.matrix); foreach (var k in JsObject.keys(g.attributes)) if (!new List<string> { "position", "normal", "aSway", "aT", "aPhase", "aLen" }.includes(k)) g.deleteAttribute(k); return g; });
                        THREE.BufferGeometry merged; try { merged = THREE.BufferGeometryUtils.mergeGeometries(geos); } catch (Exception) { merged = null; }
                        if (merged == null) return;
                        var nm = new THREE.Mesh(merged, list[0].material); nm.castShadow = list[0].castShadow; nm.receiveShadow = true;
                        if (nm.userData == null) nm.userData = new JsObj();
                        nm.userData["customDepthMaterial"] = list[0].userData?["customDepthMaterial"];
                        list.forEach(m => group.remove(m)); group.add(nm);
                    });
                }
                public void _finish()
                {
                    this.root.traverse(o => { if (o.isMesh && (o.material.map != null || o.material == this.face?.M.lip)) { if (o.userData == null) o.userData = new JsObj(); o.userData["keep"] = 1.0; } });
                    this._bake(this.root);
                    var shTex = Character.shadowTexture();
                    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial(new THREE.MatParams { map = shTex, transparent = true, depthWrite = false, opacity = .5 }));
                    this.blob.rotation.x = -JsMath.PI / 2; this.blob.position.y = .003; this.blob.scale.setScalar(this.P.height * .55); this.root.add(this.blob);
                    this.root.traverse(o => { if (o.isMesh && o.material != null && o.material.transparent && o != this.blob) o.castShadow = false; });
                    // BR2-TODO: a JS a hips mezőbe a lábtömböt írja – típus miatt a props["hips"] kulcson tároljuk.
                    this.props["hips"] = this.legs;
                }
                public static THREE.Texture _sh;
                public static THREE.Texture shadowTexture()
                {
                    if (Character._sh != null) return Character._sh;
                    var c = document.createElement("canvas"); c.width = c.height = 128; var x = c.getContext("2d");
                    var g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, "rgba(30,24,12,.5)"); g.addColorStop(1, "rgba(30,24,12,0)");
                    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return (Character._sh = new THREE.CanvasTexture(c));
                }

                /* ---------------- nyilvános API ---------------- */
                public Character setExpr(string name, bool instant = false) { this.exprName = name; this.face.set(name, instant); return this; }
                public Character say(double sec) { this.face.talk(sec); return this; }
                static readonly Dictionary<string, double> ACT_DUR = new Dictionary<string, double> { ["integet"] = 2.8, ["bolint"] = 1.6, ["ugral"] = 2.2, ["tapsol"] = 2.4, ["mutat"] = 2.8, ["rax"] = 2.8, ["olel"] = 1e9, ["nevet"] = 2.4, ["sir"] = 3.2, ["setal"] = 3, ["fordul"] = 2.2, ["kezetfog"] = 2.8, ["ir"] = 3.6, ["meghajol"] = 2.4, ["merlegel"] = 4, ["kalapacs"] = 2.6 };
                public Character act(string name)
                {
                    var dignified = this.P.kind == "para" || Js.truthy(this.P.goddess);
                    if (dignified && (name == "integet" || name == "ugral" || name == "tapsol" || name == "nevet" || name == "sir")) name = name == "integet" ? "meghajol" : "bolint";
                    if (!string.IsNullOrEmpty(name) && name == this.action && name == "olel") name = null;
                    this.action = name; this.actT = 0;
                    this.actDur = (name != null && ACT_DUR.TryGetValue(name, out var dd)) ? dd : 0;
                    if (name == "nevet") { this._prevExpr = this.exprName; this.face.set("nevet"); }
                    if (name == "sir") { this._prevExpr = this.exprName; this.face.set("szomoru"); }
                    if (name == "setal" && this.walkTo == null) this._walkDemo = true;
                    if (Pp("quillG") != null) Pp("quillG").visible = name == "ir";
                    return this;
                }
                public Character lookAt(THREE.Vector3 v) { this.lookTgt.copy(v); return this; }
                public Character moveTo(double x, double? z = null, double speed = .75) { this.walkTo = V(x, 0, z ?? this.root.position.z); this.walkSpeed = speed; this._walkDemo = false; return this; }

                /// Kartartás (JS: { z, x, ey, e, wy, wz, wx, pose }).
                public sealed class ArmPose : JsObj { public double z, x, ey, e, wy, wz, wx; public string pose; }

                /* ---------------- képkocka ---------------- */
                public void update(double dt, double time)
                {
                    this.t += dt; var t = this.t; var P = this.P; var para = P.kind == "para";
                    var a = this.action; double at = 0;
                    if (!string.IsNullOrEmpty(a)) { this.actT += dt; at = this.actT / this.actDur; if (at >= 1) { if (a == "nevet" || a == "sir") this.face.set(or_(this._prevExpr, "vidam")); if (Pp("quillG") != null) Pp("quillG").visible = false; this.action = a = null; at = 0; } }
                    var k = !string.IsNullOrEmpty(a) ? JsMath.min(1, JsMath.min(at, 1 - at) * 7) : 0;   // be/ki úsztatás
                    // ---- séta ----
                    double walkAmt = 0;
                    if (this._walkDemo) { walkAmt = a == "setal" ? 1 : 0; this.facingTgt = JsMath.sin(this.actT * 1.1) * .6; if (string.IsNullOrEmpty(a)) { this._walkDemo = false; this.facingTgt = 0; } }
                    else if (this.walkTo != null) { var d = this.walkTo.clone().sub(this.root.position); d.y = 0; var dist = d.length(); if (dist > .02) { this.root.position.addScaledVector(d.normalize(), JsMath.min(dist, this.walkSpeed * dt)); this.facingTgt = JsMath.atan2(d.x, d.z); walkAmt = 1; } else { this.walkTo = null; this.facingTgt = 0; } }
                    this.walking = damp(this.walking, walkAmt, 6, dt);
                    this.facing = damp(this.facing, this.facingTgt + (a == "fordul" ? ease(at) * JsMath.PI * 2 : 0), a == "fordul" ? 30 : 5, dt);
                    this.mover.rotation.y = this.facing;
                    var W = this.walking; var wph = t * 7;
                    // ---- törzs ----
                    var breathe = JsMath.sin(t * 1.65) * .5 + .5;
                    double jumpY = 0, sq = 1;
                    if (a == "ugral") { var ph = (this.actT % .72) / .72; var air = bell(ph, .2, .9); jumpY = air * .2 * P.height * .55; sq = ph < .2 ? 1 - bell(ph, 0, .2) * .12 : ph > .9 ? 1 - bell(ph, .9, 1) * .1 : 1 + air * .05; }
                    if (a == "nevet") jumpY = JsMath.abs(JsMath.sin(this.actT * 13)) * .01;
                    this.mover.position.y = jumpY + JsMath.abs(JsMath.sin(wph)) * .018 * W;
                    this.squash.scale.set(1 / JsMath.sqrt(sq), sq, 1 / JsMath.sqrt(sq));
                    this.spine.scale.set(1 + breathe * .01, 1 + breathe * .018, 1 + breathe * .016);
                    double bow = 0; if (a == "meghajol") bow = bell(at, .1, .9) * .55;
                    this.spine.rotation.x = (Js.truthy(P.age) ? .05 : 0) + W * .06 + bow + (a == "sir" ? .1 : 0) + (a == "kalapacs" ? bell(at, .45, .75) * .12 : 0);
                    this.spine.rotation.z = JsMath.sin(t * .75) * .02 + JsMath.sin(wph) * .035 * W + (a == "merlegel" ? JsMath.sin(this.actT * 1.6) * .05 : 0);
                    this.spine.rotation.y = JsMath.sin(wph) * .08 * W;
                    if (para) this.glyph.rotation.z = JsMath.sin(t * 1.2) * .03 + (a == "ugral" ? JsMath.sin(this.actT * 9) * .06 : 0);
                    // ---- lábak ----
                    foreach (var Lg in this.legs)
                    {
                        var ph = wph + (Lg.s > 0 ? JsMath.PI : 0);
                        var jb = a == "ugral" ? bell((this.actT % .72) / .72, 0, .25) * .6 + bell((this.actT % .72) / .72, .85, 1) * .5 : 0;
                        Lg.hip.rotation.x = -JsMath.sin(ph) * .5 * W - jb * .55 - bow * .2;
                        Lg.knee.rotation.x = JsMath.max(0, JsMath.sin(ph + 1.25)) * .85 * W + jb + bow * .25;
                        Lg.foot.rotation.x = -Lg.knee.rotation.x * .35 + JsMath.max(0, -JsMath.sin(ph)) * .2 * W;
                    }
                    // ---- fej és tekintet ----
                    this.headG.updateWorldMatrix(true, false);
                    var hp = new THREE.Vector3(); this.headG.getWorldPosition(hp);
                    var dir = this.lookTgt.clone().sub(hp);
                    var yaw = clamp(JsMath.atan2(dir.x, dir.z) - this.facing, -.75, .75); var pitch = clamp(-JsMath.atan2(dir.y, JsMath.hypot(dir.x, dir.z)), -.45, .45);
                    this.look.x = damp(this.look.x, yaw, 4.5, dt); this.look.y = damp(this.look.y, pitch, 4.5, dt);
                    var C = this.face.cur;
                    double nod = 0; if (a == "bolint") nod = JsMath.sin(this.actT * 11) * .18 * k;
                    var sob = a == "sir" ? JsMath.sin(this.actT * 15) * .025 + .22 : 0;
                    var headK = para ? .35 : .6;
                    var tilt0 = C.TryGetValue("tilt", out var tiltV) ? tiltV : 0;
                    if (!para) this.headG.rotation.set(this.look.y * headK + nod + sob + JsMath.sin(t * 1.65) * .015 + bow * .3, this.look.x * headK, tilt0 + JsMath.sin(t * .55) * .025);
                    else this.headG.rotation.set(this.look.y * .2 + nod * .5, this.look.x * .35, tilt0 * .6);
                    this.face.update(dt, t, new THREE.Vector2(this.look.x * (para ? .9 : .55), this.look.y * .5));
                    // copfok rugózása
                    var pigs = this.hair?.userData?.Get<List<JsObj>>("pigtails");
                    if (pigs != null) pigs.forEach(p => { var pg = p.Get<THREE.Object3D>("g"); var ps = p.num("s"); pg.rotation.z = ps * (.12 + jumpY * 3 + JsMath.sin(t * 4.2 + ps) * .04) + JsMath.sin(wph) * .1 * W; pg.rotation.x = JsMath.sin(t * 2.7 + ps) * .05 - jumpY * 2; });
                    // ---- karok és kezek ----
                    var L = this.arms[0]; var R = this.arms[1];             // L: s = −1 (a szereplő jobb keze), R: s = +1
                    var idle = JsMath.sin(t * 1.65) * .035;
                    var lr = new ArmPose { z = -.1 - idle, x = 0, ey = 0, e = -.18, wy = 0, wz = 0, wx = 0, pose = or_(this._holdL, "laza") };
                    var rr = new ArmPose { z = .1 + idle, x = 0, ey = 0, e = -.18, wy = 0, wz = 0, wx = 0, pose = or_(this._holdR, "laza") };
                    lr.x = JsMath.sin(wph) * .45 * W; rr.x = -JsMath.sin(wph) * .45 * W;
                    if (para) { lr.z = -.5 - idle; rr.z = .5 + idle; }
                    if (Pp("teddy") != null) { lr.x = -.75; lr.e = -1.25; lr.z = -.05; lr.wx = .2; }
                    if (Pp("cane") != null) { lr.x = -.32; lr.e = -.32; lr.z = -.16; }
                    if (Pp("scales") != null) { rr.z = 1.05; rr.x = -.5; rr.e = -1.25; rr.wx = .1; rr.wz = -.2; }
                    if (Pp("sword") != null) { lr.z = -.28; lr.x = -.25; lr.e = -.25; }
                    if (Pp("gavel") != null) { rr.x = -.5; rr.e = -.9; rr.z = .25; }
                    if (Pp("heart") != null) { rr.x = -.7; rr.e = -.9; rr.z = .2; }
                    if (this._handOnHeart && string.IsNullOrEmpty(a)) { rr.x = -.55; rr.z = -.35; rr.e = -1.35; rr.wy = -.4; rr.pose = "tal"; lr.x = -.55; lr.z = .35; lr.e = -1.35; lr.wy = .4; lr.pose = "tal"; }   // összekulcsolt, oltalmazó kéztartás
                    if (Pp("leaf") != null) { var ph = (t % 9) / 9; Pp("leaf").rotation.y = -JsMath.PI * ease(clamp((ph - .55) / .35, 0, 1)) * .9; }
                    var right = R; // a gesztusokat a +x oldali kar végzi (a nézőnek bal oldalon)
                    var G = rr;
                    // BR2-TODO: az eredeti „lerp(0, -1.4 * G === rr ? 1 : 1, k)” a JS-precedencia miatt mindig lerp(0, 1, k) – így írva.
                    if (a == "integet") { G.z = lerp(G.z, 2.55, k); G.x = lerp(G.x, -.25, k); G.e = lerp(G.e, -.55, k); G.ey = JsMath.sin(this.actT * 10) * .5 * k; G.wy = lerp(0, 1, k) * -1.5; G.pose = "nyitott"; }
                    if (a == "mutat") { G.z = lerp(G.z, 1.25, k); G.x = lerp(G.x, -1.0, k); G.e = lerp(G.e, -.05, k); G.wy = -1.2 * k; G.pose = k > .3 ? "mutat" : G.pose; }
                    if (a == "rax" || a == "olel") { var kk = a == "olel" ? JsMath.min(1, this.actT * 2.5) : k; lr.z = lerp(lr.z, -1.2, kk); rr.z = lerp(rr.z, 1.2, kk); lr.x = rr.x = lerp(0, -.8, kk); lr.e = rr.e = lerp(-.18, -.55, kk); lr.wy = 1.2 * kk; rr.wy = -1.2 * kk; if (kk > .3) { if (string.IsNullOrEmpty(this._holdL)) lr.pose = "nyitott"; if (string.IsNullOrEmpty(this._holdR)) rr.pose = "nyitott"; } }
                    if (a == "tapsol") { var c = JsMath.abs(JsMath.sin(this.actT * 8.5)); lr.x = rr.x = lerp(0, -1.15, k); lr.z = lerp(lr.z, -.12 - c * .32, k); rr.z = lerp(rr.z, .12 + c * .32, k); lr.e = rr.e = lerp(-.18, -1.05, k); lr.wy = .9 * k; rr.wy = -.9 * k; if (string.IsNullOrEmpty(this._holdL)) lr.pose = "lapos"; if (string.IsNullOrEmpty(this._holdR)) rr.pose = "lapos"; }
                    if (a == "ugral") { var air = bell((this.actT % .72) / .72, .1, .95); lr.z = lerp(lr.z, -2.5, air * k); rr.z = lerp(rr.z, 2.5, air * k); if (string.IsNullOrEmpty(this._holdL)) lr.pose = "nyitott"; if (string.IsNullOrEmpty(this._holdR)) rr.pose = "nyitott"; }
                    if (a == "nevet") { lr.x = rr.x = -.35 * k; lr.e = rr.e = -1.5 * k; lr.z = -.35 * k - .1; rr.z = .35 * k + .1; }
                    if (a == "sir") { lr.x = rr.x = lerp(0, -1.45, k); lr.e = rr.e = lerp(-.18, -2.15, k); lr.z = lerp(lr.z, .3, k); rr.z = lerp(rr.z, -.3, k); if (string.IsNullOrEmpty(this._holdL)) lr.pose = "lapos"; if (string.IsNullOrEmpty(this._holdR)) rr.pose = "lapos"; }
                    if (a == "kezetfog") { G.x = lerp(G.x, -1.05, k); G.z = lerp(G.z, .2, k); G.e = lerp(G.e, -.35, k) + JsMath.sin(this.actT * 9) * .12 * bell(at, .2, .85); G.wy = -1.5 * k; G.pose = "fog"; }
                    if (a == "ir") { G.x = lerp(G.x, -.95, k); G.z = lerp(G.z, .25, k); G.e = lerp(G.e, -1.25, k); G.wx = .5 * k; G.wz = JsMath.sin(this.actT * 12) * .12 * k; G.ey = JsMath.sin(this.actT * 3) * .08 * k; G.pose = "csippent"; lr.x = lerp(lr.x, -.8, k); lr.e = lerp(lr.e, -1.3, k); if (string.IsNullOrEmpty(this._holdL)) lr.pose = "tal"; }
                    if (a == "meghajol") { G.x = lerp(G.x, -.75, k); G.z = lerp(G.z, -.15, k); G.e = lerp(G.e, -1.7, k); G.pose = "lapos"; lr.z = lerp(lr.z, -.25, k); }
                    if (a == "merlegel" && Pp("beam") != null) { rr.z = 1.15 + JsMath.sin(this.actT * 1.4) * .05; }
                    if (a == "kalapacs") { var up = bell(at, .05, .55) * .55; rr.x = lerp(-.5, -1.1, up); rr.e = lerp(-.9, -1.2, up); }   // egyetlen, nyugodt koppintás
                    foreach (var pair in new[] { (L, lr), (R, rr) })
                    {
                        var A = pair.Item1; var r = pair.Item2;
                        A.sh.rotation.z = damp(A.sh.rotation.z, r.z, 10, dt); A.sh.rotation.x = damp(A.sh.rotation.x, r.x, 10, dt);
                        A.elbow.rotation.x = damp(A.elbow.rotation.x, r.e, 10, dt); A.elbow.rotation.z = r.ey;
                        A.wrist.rotation.y = damp(A.wrist.rotation.y, r.wy, 8, dt); A.wrist.rotation.z = damp(A.wrist.rotation.z, r.wz, 10, dt); A.wrist.rotation.x = damp(A.wrist.rotation.x, r.wx, 10, dt);
                        A.hand.set(r.pose); A.hand.update(dt, t + A.s);
                    }
                    // ---- kellékek ----
                    this.root.updateMatrixWorld(true);
                    void keepUpright(THREE.Object3D obj, THREE.Quaternion extra = null) { var q = new THREE.Quaternion(); obj.parent.getWorldQuaternion(q); var qr = new THREE.Quaternion(); this.mover.getWorldQuaternion(qr); obj.quaternion.copy(q.invert().multiply(qr)); if (extra != null) obj.quaternion.multiply(extra); }
                    if (Pp("cane") != null) keepUpright(Pp("cane"));
                    if (Pp("scales") != null)
                    {
                        keepUpright(Pp("scales"));
                        var tilt = a == "merlegel" ? JsMath.sin(this.actT * 1.7) * .3 * JsMath.exp(-this.actT * .35) : JsMath.sin(t * .9) * .04;
                        Pp("beam").rotation.z = damp(Pp("beam").rotation.z, tilt, 6, dt);
                        this.props.Get<List<THREE.Object3D>>("pans").forEach(p => { p.rotation.z = -Pp("beam").rotation.z + JsMath.sin(t * 1.3 + p.position.x * 20) * .03; p.rotation.x = JsMath.sin(t * 1.1 + p.position.x * 9) * .03; });
                    }
                    if (Pp("sword") != null) keepUpright(Pp("sword"), new THREE.Quaternion().setFromEuler(new THREE.Euler(JsMath.PI, 0, .08)));
                    if (Pp("gavel") != null) { var q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, JsMath.PI / 2)); Pp("gavel").quaternion.copy(q); }
                    // ---- árnyék ----
                    this.blob.scale.setScalar(P.height * .55 * (1 - jumpY * 1.5)); this.blob.material.opacity = .5 * (1 - jumpY * 2);
                }
            }

            /// Kellékek (JS: this.props = {}).
            public sealed class CharProps : JsObj
            {
                public THREE.Object3D teddy, cane, scales, beam, sword, gavel, quill, quillG, book, leaf, heart;
                public List<THREE.Object3D> pans;
            }

            // return { ACTIONS, ALL, CAST, Character, EXPR_NAMES, ORDER, WIND, clothMat, skinMat }; – a FAMM statikus tagjai (C#-ban nincs külön visszatérés).
        }

        /// JS: const FAM = { Character, CAST, WIND, lockGeometry, windify, windDepth, mergeGeometries, rng }.
        public sealed class FamApi : JsObj
        {
            public Type Character;
            public object CAST; public WINDM.WindState WIND;
            public Delegate lockGeometry, windify, windDepth, mergeGeometries, rng;
        }
        public static FamApi FAM;

        /// Statikus metódus → Delegate (a pontos szignatúra reflexióval).
        static Delegate FamMd(Type t, string n)
        {
            foreach (var m in t.GetMethods(System.Reflection.BindingFlags.Public | System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Static))
            {
                if (m.Name != n || m.IsGenericMethodDefinition) continue;
                var ts = new List<Type>(); foreach (var p in m.GetParameters()) ts.Add(p.ParameterType); ts.Add(m.ReturnType);
                return m.CreateDelegate(System.Linq.Expressions.Expression.GetDelegateType(ts.ToArray()));
            }
            return null;
        }
        static void Load_05bz_3()
        {
            FAM = new FamApi { Character = typeof(FAMM.Character), CAST = FAMM.CAST, WIND = WINDM.WIND, lockGeometry = FamMd(typeof(HAIRM), "lockGeometry"), windify = FamMd(typeof(WINDM), "windify"), windDepth = FamMd(typeof(WINDM), "windDepth"), mergeGeometries = new Func<IList<THREE.BufferGeometry>, bool, THREE.BufferGeometry>(THREE.BufferGeometryUtils.mergeGeometries), rng = FamMd(typeof(HAIRM), "rng") };
        }
    }
}
