// FILE: Assets/BR2/Three/ThreeCore.Objects.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: jelenetgráf (Face, Intersection, Raycaster, Object3D, Group, köd, Scene, Mesh, SkinnedMesh).
// A three.js r16x algoritmusai szerint (a matrixWorld, lookAt, raycast azonos szabályokkal), three.js-koordinátákban.
// A Unity-átváltás kizárólag a Coord osztályban (ThreeCore.Objects.2.cs).
using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        /// Háromszög-lap egy találatban.
        public sealed class Face { public int a, b, c; public Vector3 normal; public int materialIndex; }

        /// Raycaster-találat. JS h.object → C# h.@object.
        public sealed class Intersection
        {
            public double distance;
            public Vector3 point;
            public Face face;
            public int? faceIndex;
            public Object3D @object;
            public Vector2 uv;
            public Vector2 uv1;
            public Vector3 normal;
            public int? instanceId;
            public int? index;
            public double distanceToRay;
        }

        /// THREE.Raycaster.
        public sealed class Raycaster
        {
            public Ray ray;
            public double near, far;
            public Camera camera;
            public Layers layers;
            public JsObj @params;

            public Raycaster(Vector3 origin = null, Vector3 direction = null, double near = 0, double far = double.PositiveInfinity)
            {
                ray = new Ray(origin, direction);
                this.near = near; this.far = far;
                camera = null;
                layers = new Layers();
                @params = JsObj.of("Mesh", new JsObj(), "Line", JsObj.of("threshold", 1.0), "LOD", new JsObj(),
                                   "Points", JsObj.of("threshold", 1.0), "Sprite", new JsObj());
            }
            public void set(Vector3 origin, Vector3 direction) { ray.set(origin, direction); }
            public void setFromCamera(Vector2 coords, Camera camera)
            {
                if (camera is PerspectiveCamera)
                {
                    ray.origin.setFromMatrixPosition(camera.matrixWorld);
                    ray.direction.set(coords.x, coords.y, 0.5).unproject(camera).sub(ray.origin).normalize();
                    this.camera = camera;
                }
                else if (camera is OrthographicCamera oc)
                {
                    ray.origin.set(coords.x, coords.y, (oc.near + oc.far) / (oc.near - oc.far)).unproject(camera);
                    ray.direction.set(0, 0, -1).transformDirection(camera.matrixWorld);
                    this.camera = camera;
                }
                else UnityEngine.Debug.LogError("THREE.Raycaster: Unsupported camera type: " + (camera != null ? camera.type : "null"));
            }
            static void Intersect(Object3D o, Raycaster rc, List<Intersection> hits, bool recursive)
            {
                if (o.layers.test(rc.layers)) o.raycast(rc, hits);
                if (recursive)
                {
                    var ch = o.children.ToArray();
                    for (int i = 0; i < ch.Length; i++) Intersect(ch[i], rc, hits, true);
                }
            }
            static void SortHits(List<Intersection> t)
            {
                var s = t.OrderBy(h => h.distance).ToList(); // stabil
                t.Clear(); t.AddRange(s);
            }
            public List<Intersection> intersectObject(Object3D o, bool recursive = true, List<Intersection> target = null)
            {
                if (target == null) target = new List<Intersection>();
                Intersect(o, this, target, recursive);
                SortHits(target);
                return target;
            }
            public List<Intersection> intersectObjects(IEnumerable<Object3D> objects, bool recursive = true, List<Intersection> target = null)
            {
                if (target == null) target = new List<Intersection>();
                foreach (var o in objects.ToList()) Intersect(o, this, target, recursive);
                SortHits(target);
                return target;
            }
        }

        // ================================================================== Object3D
        public class Object3D
        {
            public static readonly Vector3 DEFAULT_UP = new Vector3(0, 1, 0);
            static int _idc;
            public int id { get; }
            public string uuid { get; }
            public string name = "";
            public virtual string type => "Object3D";
            public Object3D parent { get; internal set; }
            public readonly List<Object3D> children;
            public readonly Vector3 up;
            public readonly Vector3 position;
            public readonly Euler rotation;
            public readonly Quaternion quaternion;
            public readonly Vector3 scale;
            public readonly Matrix4 matrix;
            public readonly Matrix4 matrixWorld;
            public bool matrixAutoUpdate = true;
            public bool matrixWorldAutoUpdate = true;
            public bool matrixWorldNeedsUpdate;
            public readonly Layers layers;
            public bool visible = true;
            public bool castShadow;
            public bool receiveShadow;
            public bool frustumCulled = true;
            public int renderOrder;
            public JsObj userData;
            public BufferGeometry geometry;
            public Material material;
            public Action<Renderer, Scene, Camera, BufferGeometry, Material, object> onBeforeRender;

            public virtual bool isObject3D => true;
            public virtual bool isMesh => false;
            public virtual bool isInstancedMesh => false;
            public virtual bool isSkinnedMesh => false;
            public virtual bool isGroup => false;
            public virtual bool isScene => false;
            public virtual bool isPoints => false;
            public virtual bool isLine => false;
            public virtual bool isLineSegments => false;
            public virtual bool isSprite => false;
            public virtual bool isLight => false;
            public virtual bool isCamera => false;

            public UnityEngine.GameObject unityGO { get; internal set; }
            /// a Unity-szinkron rekordja (szótárkeresés helyett, 2026-12-16)
            internal object syncRec;
            /// rejtett ágban kimaradt világmátrix-frissítés (láthatóvá váláskor pótoljuk)
            internal bool worldStale;

            static readonly Matrix4 _m1 = new Matrix4();
            static readonly Quaternion _q1 = new Quaternion();
            static readonly Vector3 _v1 = new Vector3(), _target = new Vector3(), _position = new Vector3(), _scaleT = new Vector3();
            static readonly Quaternion _quatT = new Quaternion();
            static readonly Vector3 _xAxis = new Vector3(1, 0, 0), _yAxis = new Vector3(0, 1, 0), _zAxis = new Vector3(0, 0, 1);
            static readonly FieldInfo _eCb = typeof(Euler).GetField("_onChangeCallback", BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic);
            static readonly FieldInfo _qCb = typeof(Quaternion).GetField("_onChangeCallback", BindingFlags.Instance | BindingFlags.Public | BindingFlags.NonPublic);

            Dictionary<string, List<Action<JsObj>>> _listeners;
            // forgatás-szinkron (Euler ↔ Quaternion) pillanatképe
            double _ex, _ey, _ez, _qx, _qy, _qz, _qw; string _eo;

            public Object3D()
            {
                id = _idc++;
                uuid = MathUtils.generateUUID();
                children = new List<Object3D>();
                up = DEFAULT_UP.clone();
                position = new Vector3();
                rotation = new Euler();
                quaternion = new Quaternion();
                scale = new Vector3(1, 1, 1);
                matrix = new Matrix4();
                matrixWorld = new Matrix4();
                layers = new Layers();
                userData = new JsObj();
                // Ha a Rotation.cs three.js-szerű visszahívást ad, rákötjük; különben a SyncRot pillanatkép-összevetése dolgozik.
                // BR2-TODO: visszahívás nélkül a quaternion közvetlen írása után a rotation csak a következő Object3D-hívásnál/szinkronnál frissül.
                try
                {
                    if (_eCb != null && _eCb.FieldType == typeof(Action)) _eCb.SetValue(rotation, (Action)(() => { quaternion.setFromEuler(rotation, false); Snap(); }));
                    if (_qCb != null && _qCb.FieldType == typeof(Action)) _qCb.SetValue(quaternion, (Action)(() => { rotation.setFromQuaternion(quaternion, null, false); Snap(); }));
                }
                catch (Exception) { }
                Snap();
            }

            void Snap()
            {
                _ex = rotation.x; _ey = rotation.y; _ez = rotation.z; _eo = rotation.order;
                _qx = quaternion.x; _qy = quaternion.y; _qz = quaternion.z; _qw = quaternion.w;
            }
            /// A rotation és a quaternion összehangolása (amelyik változott, az nyer).
            internal void SyncRot()
            {
                if (rotation.x != _ex || rotation.y != _ey || rotation.z != _ez || rotation.order != _eo) quaternion.setFromEuler(rotation, false);
                else if (quaternion.x != _qx || quaternion.y != _qy || quaternion.z != _qz || quaternion.w != _qw) rotation.setFromQuaternion(quaternion, null, false);
                else return;
                Snap();
            }
            void QuatChanged() { rotation.setFromQuaternion(quaternion, null, false); Snap(); }

            public Object3D add(params Object3D[] objects)
            {
                if (objects.Length > 1) { foreach (var o in objects) add(o); return this; }
                if (objects.Length == 0) return this;
                var obj = objects[0];
                if (obj == this) { UnityEngine.Debug.LogError("THREE.Object3D.add: object can't be added as a child of itself."); return this; }
                if (obj == null) return this;
                obj.removeFromParent();
                obj.parent = this;
                children.Add(obj);
                obj.dispatchEvent(JsObj.of("type", "added"));
                return this;
            }
            public Object3D remove(params Object3D[] objects)
            {
                if (objects.Length > 1) { foreach (var o in objects) remove(o); return this; }
                if (objects.Length == 0) return this;
                var obj = objects[0];
                int i = children.IndexOf(obj);
                if (i != -1)
                {
                    obj.parent = null;
                    children.RemoveAt(i);
                    obj.dispatchEvent(JsObj.of("type", "removed"));
                }
                return this;
            }
            public Object3D removeFromParent() { if (parent != null) parent.remove(this); return this; }
            public Object3D clear() { return remove(children.ToArray()); }
            public Object3D attach(Object3D o)
            {
                updateWorldMatrix(true, false);
                var m = new Matrix4().copy(matrixWorld).invert();
                if (o.parent != null)
                {
                    o.parent.updateWorldMatrix(true, false);
                    m.multiply(o.parent.matrixWorld);
                }
                o.applyMatrix4(m);
                o.removeFromParent();
                o.parent = this;
                children.Add(o);
                o.updateWorldMatrix(false, true);
                o.dispatchEvent(JsObj.of("type", "added"));
                return this;
            }
            public Object3D getObjectById(int id) { return getObjectByProperty("id", id); }
            public Object3D getObjectByName(string name) { return getObjectByProperty("name", name); }
            public Object3D getObjectByProperty(string name, object value)
            {
                if (PropEquals(name, value)) return this;
                foreach (var c in children)
                {
                    var r = c.getObjectByProperty(name, value);
                    if (r != null) return r;
                }
                return null;
            }
            bool PropEquals(string name, object value)
            {
                object v;
                switch (name)
                {
                    case "name": v = this.name; break;
                    case "id": v = id; break;
                    case "uuid": v = uuid; break;
                    case "type": v = type; break;
                    default:
                        var t = GetType();
                        var f = t.GetField(name, BindingFlags.Instance | BindingFlags.Public);
                        if (f != null) v = f.GetValue(this);
                        else
                        {
                            var p = t.GetProperty(name, BindingFlags.Instance | BindingFlags.Public);
                            if (p == null || p.GetIndexParameters().Length > 0) return false;
                            v = p.GetValue(this);
                        }
                        break;
                }
                if (v == null || value == null) return v == null && value == null;
                if ((v is IConvertible) && (value is IConvertible) && !(v is string) && !(value is string))
                {
                    try { return Convert.ToDouble(v) == Convert.ToDouble(value); } catch (Exception) { }
                }
                return v.Equals(value);
            }
            public void traverse(Action<Object3D> f)
            {
                f(this);
                var ch = children.ToArray();
                for (int i = 0; i < ch.Length; i++) ch[i].traverse(f);
            }
            public void traverseVisible(Action<Object3D> f)
            {
                if (!visible) return;
                f(this);
                var ch = children.ToArray();
                for (int i = 0; i < ch.Length; i++) ch[i].traverseVisible(f);
            }
            public void traverseAncestors(Action<Object3D> f)
            {
                if (parent != null) { f(parent); parent.traverseAncestors(f); }
            }
            // 2026-12-16 (szemüveges sebesség): ha a helyzet/forgatás/méret nem változott az előző összeállítás óta, a mátrixot
            // nem számoljuk újra, és a világmátrixot sem jelöljük frissítendőnek (a three.js minden képkockán újraszámolja – a Questen ez sok).
            double _mpx = double.NaN, _mpy, _mpz, _mqx, _mqy, _mqz, _mqw, _msx, _msy, _msz;
            public void updateMatrix()
            {
                SyncRot();
                if (position.x == _mpx && position.y == _mpy && position.z == _mpz && quaternion.x == _mqx && quaternion.y == _mqy && quaternion.z == _mqz && quaternion.w == _mqw
                    && scale.x == _msx && scale.y == _msy && scale.z == _msz) return;
                matrix.compose(position, quaternion, scale);
                matrixVer++;
                _mpx = position.x; _mpy = position.y; _mpz = position.z; _mqx = quaternion.x; _mqy = quaternion.y; _mqz = quaternion.z; _mqw = quaternion.w; _msx = scale.x; _msy = scale.y; _msz = scale.z;
                matrixWorldNeedsUpdate = true;
            }
            /// A mátrix-gyorsítótár ürítése (ha valaki közvetlenül a matrix-ot írta át).
            public void matrixDirty() { _mpx = double.NaN; }
            /// Minden mátrix-összeállításnál nő (a Unity-szinkron ebből tudja, hogy nem kell átírnia a helyzetet).
            public int matrixVer;
            public virtual void updateMatrixWorld(bool force = false)
            {
                if (matrixAutoUpdate) updateMatrix();
                if (matrixWorldNeedsUpdate || force)
                {
                    if (matrixWorldAutoUpdate)
                    {
                        if (parent == null) matrixWorld.copy(matrix);
                        else matrixWorld.multiplyMatrices(parent.matrixWorld, matrix);
                    }
                    matrixWorldNeedsUpdate = false;
                    force = true;
                }
                var ch = children;
                for (int i = 0; i < ch.Count; i++)
                {
                    var c = ch[i];
                    // 2026-12-16 (szemüveges sebesség): a rejtett ágat nem számoljuk képkockánként; láthatóvá váláskor teljes frissítés
                    if (!c.visible) { c.worldStale = true; continue; }
                    bool f2 = force || c.worldStale; c.worldStale = false;
                    if (c.matrixWorldAutoUpdate || f2) c.updateMatrixWorld(f2);
                }
            }
            public virtual void updateWorldMatrix(bool updateParents, bool updateChildren)
            {
                if (updateParents && parent != null) parent.updateWorldMatrix(true, false);
                if (matrixAutoUpdate) updateMatrix();
                if (matrixWorldAutoUpdate)
                {
                    if (parent == null) matrixWorld.copy(matrix);
                    else matrixWorld.multiplyMatrices(parent.matrixWorld, matrix);
                }
                if (updateChildren)
                {
                    var ch = children;
                    for (int i = 0; i < ch.Count; i++)
                        if (ch[i].matrixWorldAutoUpdate) ch[i].updateWorldMatrix(false, true);
                }
            }
            public Vector3 getWorldPosition(Vector3 target = null)
            {
                if (target == null) target = new Vector3();
                updateWorldMatrix(true, false);
                return target.setFromMatrixPosition(matrixWorld);
            }
            public Quaternion getWorldQuaternion(Quaternion target = null)
            {
                if (target == null) target = new Quaternion();
                updateWorldMatrix(true, false);
                matrixWorld.decompose(_position, target, _scaleT);
                return target;
            }
            public Vector3 getWorldScale(Vector3 target = null)
            {
                if (target == null) target = new Vector3();
                updateWorldMatrix(true, false);
                matrixWorld.decompose(_position, _quatT, target);
                return target;
            }
            public virtual Vector3 getWorldDirection(Vector3 target = null)
            {
                if (target == null) target = new Vector3();
                updateWorldMatrix(true, false);
                var e = matrixWorld.elements;
                return target.set(e[8], e[9], e[10]).normalize();
            }
            public Vector3 localToWorld(Vector3 v) { updateWorldMatrix(true, false); return v.applyMatrix4(matrixWorld); }
            public Vector3 worldToLocal(Vector3 v) { updateWorldMatrix(true, false); return v.applyMatrix4(new Matrix4().copy(matrixWorld).invert()); }
            public void lookAt(Vector3 target) { lookAt(target.x, target.y, target.z); }
            public void lookAt(double x, double y, double z)
            {
                var t = new Vector3(x, y, z);
                var p = parent;
                updateWorldMatrix(true, false);
                var pos = new Vector3().setFromMatrixPosition(matrixWorld);
                var m = new Matrix4();
                if (isCamera || isLight) m.lookAt(pos, t, up);
                else m.lookAt(t, pos, up);
                quaternion.setFromRotationMatrix(m);
                if (p != null)
                {
                    m.extractRotation(p.matrixWorld);
                    var q = new Quaternion().setFromRotationMatrix(m);
                    quaternion.premultiply(q.invert());
                }
                QuatChanged();
            }
            public Object3D applyMatrix4(Matrix4 m)
            {
                if (matrixAutoUpdate) updateMatrix();
                matrix.premultiply(m);
                matrix.decompose(position, quaternion, scale);
                QuatChanged();
                return this;
            }
            public Object3D applyQuaternion(Quaternion q) { SyncRot(); quaternion.premultiply(q); QuatChanged(); return this; }
            public void setRotationFromAxisAngle(Vector3 axis, double angle) { quaternion.setFromAxisAngle(axis, angle); QuatChanged(); }
            public void setRotationFromEuler(Euler e) { quaternion.setFromEuler(e, false); QuatChanged(); }
            public void setRotationFromMatrix(Matrix4 m) { quaternion.setFromRotationMatrix(m); QuatChanged(); }
            public void setRotationFromQuaternion(Quaternion q) { quaternion.copy(q); QuatChanged(); }
            public Object3D rotateOnAxis(Vector3 axis, double angle)
            {
                SyncRot();
                var q = new Quaternion().setFromAxisAngle(axis, angle);
                quaternion.multiply(q);
                QuatChanged();
                return this;
            }
            public Object3D rotateOnWorldAxis(Vector3 axis, double angle)
            {
                SyncRot();
                var q = new Quaternion().setFromAxisAngle(axis, angle);
                quaternion.premultiply(q);
                QuatChanged();
                return this;
            }
            public Object3D rotateX(double angle) { return rotateOnAxis(_xAxis, angle); }
            public Object3D rotateY(double angle) { return rotateOnAxis(_yAxis, angle); }
            public Object3D rotateZ(double angle) { return rotateOnAxis(_zAxis, angle); }
            public Object3D translateOnAxis(Vector3 axis, double distance)
            {
                SyncRot();
                var v = new Vector3().copy(axis).applyQuaternion(quaternion);
                position.add(v.multiplyScalar(distance));
                return this;
            }
            public Object3D translateX(double d) { return translateOnAxis(_xAxis, d); }
            public Object3D translateY(double d) { return translateOnAxis(_yAxis, d); }
            public Object3D translateZ(double d) { return translateOnAxis(_zAxis, d); }
            public virtual void raycast(Raycaster raycaster, List<Intersection> intersects) { }

            /// Üres példány a forrás típusából (a konstruktor alapértékeivel; geometria/anyag a forrásé).
            Object3D CreateLike(Object3D src)
            {
                foreach (var c in GetType().GetConstructors().OrderBy(k => k.GetParameters().Length))
                {
                    try
                    {
                        var ps = c.GetParameters();
                        var args = new object[ps.Length];
                        for (int i = 0; i < ps.Length; i++)
                        {
                            var pt = ps[i].ParameterType;
                            if (pt == typeof(BufferGeometry)) args[i] = src.geometry;
                            else if (pt == typeof(Material)) args[i] = src.material;
                            else if (ps[i].HasDefaultValue) args[i] = ps[i].DefaultValue;
                            else args[i] = pt.IsValueType ? Activator.CreateInstance(pt) : null;
                        }
                        return (Object3D)c.Invoke(args);
                    }
                    catch (Exception) { }
                }
                // BR2-TODO: ha a típus nem példányosítható alapértékekkel, sima Object3D-t kapunk.
                return new Object3D();
            }
            static object DeepClone(object v)
            {
                if (v is JsObj o) { var n = new JsObj(); foreach (var kv in o) n[kv.Key] = DeepClone(kv.Value); return n; }
                if (v is List<object> l) return l.Select(DeepClone).ToList();
                // BR2-TODO: a JS JSON-másolat a függvényeket eldobná; itt a nem-JSON értékek referenciaként maradnak.
                return v;
            }
            public virtual Object3D clone(bool recursive = true) { return CreateLike(this).copy(this, recursive); }
            public virtual Object3D copy(Object3D source, bool recursive = true)
            {
                source.SyncRot();
                name = source.name;
                up.copy(source.up);
                position.copy(source.position);
                rotation.order = source.rotation.order;
                quaternion.copy(source.quaternion);
                rotation.copy(source.rotation);
                scale.copy(source.scale);
                Snap();
                matrix.copy(source.matrix);
                matrixWorld.copy(source.matrixWorld);
                matrixAutoUpdate = source.matrixAutoUpdate;
                matrixWorldAutoUpdate = source.matrixWorldAutoUpdate;
                matrixWorldNeedsUpdate = source.matrixWorldNeedsUpdate;
                layers.mask = source.layers.mask;
                visible = source.visible;
                castShadow = source.castShadow;
                receiveShadow = source.receiveShadow;
                frustumCulled = source.frustumCulled;
                renderOrder = source.renderOrder;
                userData = (JsObj)DeepClone(source.userData ?? new JsObj());
                if (source.geometry != null) geometry = source.geometry;
                if (source.material != null) material = source.material;
                if (recursive)
                    foreach (var c in source.children.ToArray()) add(c.clone(true));
                return this;
            }
            public void dispatchEvent(JsObj ev)
            {
                if (_listeners == null || ev == null) return;
                var t = ev.str("type");
                if (t == null || !_listeners.TryGetValue(t, out var l)) return;
                ev["target"] = this;
                foreach (var f in l.ToArray()) f(ev);
                ev["target"] = null;
            }
            public void addEventListener(string type, Action<JsObj> listener)
            {
                if (_listeners == null) _listeners = new Dictionary<string, List<Action<JsObj>>>();
                if (!_listeners.TryGetValue(type, out var l)) _listeners[type] = l = new List<Action<JsObj>>();
                if (!l.Contains(listener)) l.Add(listener);
            }
            public void removeEventListener(string type, Action<JsObj> listener)
            {
                if (_listeners != null && _listeners.TryGetValue(type, out var l)) l.Remove(listener);
            }
        }

        /// THREE.Group.
        public class Group : Object3D
        {
            public Group() { }
            public override string type => "Group";
            public override bool isGroup => true;
            public new Group clone(bool recursive = true) => (Group)base.clone(recursive);
        }

        public abstract class FogBase { public Color color; public string name = ""; public abstract FogBase clone(); }
        public sealed class Fog : FogBase
        {
            public double near, far;
            public Fog(object color, double near = 1, double far = 1000)
            {
                this.color = new Color().set(color);
                this.near = near; this.far = far;
            }
            public override FogBase clone() { return new Fog(color, near, far) { name = name }; }
        }
        public sealed class FogExp2 : FogBase
        {
            public double density;
            public FogExp2(object color, double density = 0.00025)
            {
                this.color = new Color().set(color);
                this.density = density;
            }
            public override FogBase clone() { return new FogExp2(color, density) { name = name }; }
        }

        /// THREE.Scene.
        public class Scene : Object3D
        {
            public Scene() { }
            public override string type => "Scene";
            public override bool isScene => true;
            public object background;
            public double backgroundIntensity = 1;
            public double backgroundBlurriness;
            public Texture environment;
            public FogBase fog;
            public Material overrideMaterial;
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                if (source is Scene s)
                {
                    background = s.background is Color c ? c.clone() : s.background;
                    environment = s.environment;
                    fog = s.fog?.clone();
                    backgroundIntensity = s.backgroundIntensity;
                    backgroundBlurriness = s.backgroundBlurriness;
                    overrideMaterial = s.overrideMaterial;
                    matrixAutoUpdate = s.matrixAutoUpdate;
                }
                return this;
            }
        }

        /// THREE.Mesh.
        public class Mesh : Object3D
        {
            public Mesh(BufferGeometry geometry = null, Material material = null)
            {
                this.geometry = geometry ?? new BufferGeometry();
                this.material = material ?? new MeshBasicMaterial();
                updateMorphTargets();
            }
            public override string type => "Mesh";
            public override bool isMesh => true;
            public List<double> morphTargetInfluences;
            public Dictionary<string, int> morphTargetDictionary;

            static readonly Sphere _sph = new Sphere();
            static readonly Ray _ray = new Ray();
            static readonly Matrix4 _inv = new Matrix4();
            static readonly Vector3 _sphHit = new Vector3(), _vA = new Vector3(), _vB = new Vector3(), _vC = new Vector3(),
                                    _pt = new Vector3(), _ptW = new Vector3(), _bc = new Vector3(), _morphA = new Vector3(), _tmpA = new Vector3();

            public void updateMorphTargets()
            {
                var ma = geometry?.morphAttributes;
                if (ma == null || ma.Count == 0) return;
                var first = ma[ma.Keys.First()];
                if (first == null) return;
                morphTargetInfluences = new List<double>();
                morphTargetDictionary = new Dictionary<string, int>();
                for (int m = 0; m < first.Count; m++)
                {
                    var nm = string.IsNullOrEmpty(first[m].name) ? m.ToString() : first[m].name;
                    morphTargetInfluences.Add(0);
                    morphTargetDictionary[nm] = m;
                }
            }
            public Vector3 getVertexPosition(int index, Vector3 target)
            {
                var pos = geometry.attributes.position;
                List<BufferAttribute> morphPos = null;
                if (geometry.morphAttributes != null) geometry.morphAttributes.TryGetValue("position", out morphPos);
                target.fromBufferAttribute(pos, index);
                var inf = morphTargetInfluences;
                if (morphPos != null && inf != null)
                {
                    _morphA.set(0, 0, 0);
                    for (int i = 0; i < morphPos.Count && i < inf.Count; i++)
                    {
                        double f = inf[i];
                        if (f == 0) continue;
                        _tmpA.fromBufferAttribute(morphPos[i], index);
                        if (geometry.morphTargetsRelative) _morphA.addScaledVector(_tmpA, f);
                        else _morphA.addScaledVector(_tmpA.sub(target), f);
                    }
                    target.add(_morphA);
                }
                return target;
            }
            public override void raycast(Raycaster raycaster, List<Intersection> intersects)
            {
                var geo = geometry; var mat = material; var mw = matrixWorld;
                if (mat == null || geo == null) return;
                if (geo.boundingSphere == null) geo.computeBoundingSphere();
                _sph.copy(geo.boundingSphere).applyMatrix4(mw);
                _ray.copy(raycaster.ray).recast(raycaster.near);
                if (!_sph.containsPoint(_ray.origin))
                {
                    if (_ray.intersectSphere(_sph, _sphHit) == null) return;
                    double r = raycaster.far - raycaster.near;
                    if (_ray.origin.distanceToSquared(_sphHit) > r * r) return;
                }
                _inv.copy(mw).invert();
                _ray.copy(raycaster.ray).applyMatrix4(_inv);
                if (geo.boundingBox != null && !_ray.intersectsBox(geo.boundingBox)) return;
                ComputeIntersections(raycaster, intersects, _ray);
            }
            void ComputeIntersections(Raycaster rc, List<Intersection> hits, Ray ray)
            {
                var geo = geometry;
                var idx = geo.index; var pos = geo.attributes.position;
                if (pos == null) return;
                int ds = geo.drawRange.start; long dc = geo.drawRange.count;
                int start = Math.Max(0, ds);
                if (idx != null)
                {
                    int end = (int)Math.Min((long)idx.count, (long)ds + dc);
                    for (int i = start; i + 2 < end; i += 3)
                    {
                        var h = Check(rc, ray, (int)idx.getX(i), (int)idx.getX(i + 1), (int)idx.getX(i + 2));
                        if (h != null) { h.faceIndex = i / 3; hits.Add(h); }
                    }
                }
                else
                {
                    int end = (int)Math.Min((long)pos.count, (long)ds + dc);
                    for (int i = start; i + 2 < end; i += 3)
                    {
                        var h = Check(rc, ray, i, i + 1, i + 2);
                        if (h != null) { h.faceIndex = i / 3; hits.Add(h); }
                    }
                }
            }
            static bool Bary(Vector3 p, Vector3 a, Vector3 b, Vector3 c, Vector3 t)
            {
                double v0x = c.x - a.x, v0y = c.y - a.y, v0z = c.z - a.z;
                double v1x = b.x - a.x, v1y = b.y - a.y, v1z = b.z - a.z;
                double v2x = p.x - a.x, v2y = p.y - a.y, v2z = p.z - a.z;
                double d00 = v0x * v0x + v0y * v0y + v0z * v0z, d01 = v0x * v1x + v0y * v1y + v0z * v1z, d02 = v0x * v2x + v0y * v2y + v0z * v2z;
                double d11 = v1x * v1x + v1y * v1y + v1z * v1z, d12 = v1x * v2x + v1y * v2y + v1z * v2z;
                double den = d00 * d11 - d01 * d01;
                if (den == 0) { t.set(0, 0, 0); return false; }
                double inv = 1 / den;
                double u = (d11 * d02 - d01 * d12) * inv, v = (d00 * d12 - d01 * d02) * inv;
                t.set(1 - u - v, v, u);
                return true;
            }
            static Vector2 Interp2(BufferAttribute at, int a, int b, int c, Vector3 bc)
            {
                return new Vector2(at.getX(a) * bc.x + at.getX(b) * bc.y + at.getX(c) * bc.z,
                                   at.getY(a) * bc.x + at.getY(b) * bc.y + at.getY(c) * bc.z);
            }
            Intersection Check(Raycaster rc, Ray ray, int a, int b, int c)
            {
                getVertexPosition(a, _vA); getVertexPosition(b, _vB); getVertexPosition(c, _vC);
                var side = material.side;
                Vector3 hit = side == BackSide ? ray.intersectTriangle(_vC, _vB, _vA, true, _pt)
                                               : ray.intersectTriangle(_vA, _vB, _vC, side == FrontSide, _pt);
                if (hit == null) return null;
                _ptW.copy(_pt).applyMatrix4(matrixWorld);
                double dist = rc.ray.origin.distanceTo(_ptW);
                if (dist < rc.near || dist > rc.far) return null;
                var r = new Intersection { distance = dist, point = _ptW.clone(), @object = this };
                bool ok = Bary(_pt, _vA, _vB, _vC, _bc);
                var at = geometry.attributes;
                if (ok && at.uv != null) r.uv = Interp2(at.uv, a, b, c, _bc);
                if (ok && at.uv1 != null) r.uv1 = Interp2(at.uv1, a, b, c, _bc);
                if (ok && at.normal != null)
                {
                    var n = at.normal;
                    r.normal = new Vector3(n.getX(a) * _bc.x + n.getX(b) * _bc.y + n.getX(c) * _bc.z,
                                           n.getY(a) * _bc.x + n.getY(b) * _bc.y + n.getY(c) * _bc.z,
                                           n.getZ(a) * _bc.x + n.getZ(b) * _bc.y + n.getZ(c) * _bc.z);
                    if (r.normal.dot(ray.direction) > 0) r.normal.multiplyScalar(-1);
                }
                var fn = new Vector3().subVectors(_vC, _vB).cross(new Vector3().subVectors(_vA, _vB));
                double l = fn.lengthSq();
                if (l > 0) fn.multiplyScalar(1 / Math.Sqrt(l)); else fn.set(0, 0, 0);
                r.face = new Face { a = a, b = b, c = c, normal = fn, materialIndex = 0 };
                return r;
            }
            public override Object3D copy(Object3D source, bool recursive = true)
            {
                base.copy(source, recursive);
                if (source is Mesh s)
                {
                    if (s.morphTargetInfluences != null) morphTargetInfluences = new List<double>(s.morphTargetInfluences);
                    if (s.morphTargetDictionary != null) morphTargetDictionary = new Dictionary<string, int>(s.morphTargetDictionary);
                    geometry = s.geometry;
                    material = s.material;
                }
                return this;
            }
            public new Mesh clone(bool recursive = true) => (Mesh)base.clone(recursive);
        }

        /// THREE.SkinnedMesh – csontváz nélkül. BR2-TODO.
        public class SkinnedMesh : Mesh
        {
            public SkinnedMesh(BufferGeometry geometry = null, Material material = null) : base(geometry, material) { }
            public override bool isSkinnedMesh => true;
            /// BR2-TODO: nincs csontváz, a pont változatlan marad.
            public Vector3 applyBoneTransform(int index, Vector3 target) { return target; }
        }
    }
}
