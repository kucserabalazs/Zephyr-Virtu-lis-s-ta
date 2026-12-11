// FILE: Assets/BR2/Three/ThreeMaterial.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: anyagok és textúrák.
// MeshStandard/Physical → URP Lit (smoothness = 1 − roughness), MeshBasic/Sprite/Points/Line → URP Unlit (saját változat vertexColors-szal),
// MeshLambert → URP Simple Lit, MeshMatcap → saját BR2/Matcap shader, ShaderMaterial → kézzel átírt BR2/... .shader (unityShader név).
// A JS dinamikus hozzáférése miatt minden anyagtulajdonság a Material ősben él (ahol az anyagtípus nem használja, hatástalan).
// Ez a fájl: anyag-paraméterek, uniformok, a Material közös ős (JS-oldali viselkedés) és az anyagtípusok.
// A Unity-oldali anyag felépítése: ThreeMaterial.Unity.cs; a textúrák: ThreeTexture.cs.
using System;
using System.Collections;
using System.Collections.Generic;
using System.Globalization;
using System.Reflection;
using U = UnityEngine;

namespace Zephyr.BR2.Three
{
    /// Belső segédek (azonosítók, Unity-objektumok felszabadítása, egyszeri figyelmeztetések, shader-keresés).
    internal static class ThreeUtil
    {
        static int _mat, _tex;
        internal static int NextMat() { return _mat++; }
        internal static int NextTex() { return _tex++; }
        /// three.js-szerű (nagybetűs) UUID.
        internal static string Uuid() { return Guid.NewGuid().ToString().ToUpperInvariant(); }

        internal static void Destroy(U.Object o)
        {
            if (o == null) return;
            if (U.Application.isPlaying) U.Object.Destroy(o); else U.Object.DestroyImmediate(o);
        }

        static readonly HashSet<string> _warned = new HashSet<string>();
        internal static void WarnOnce(string key, string msg)
        {
            if (_warned.Add(key)) U.Debug.LogWarning("[BR2] " + msg);
        }

        static readonly Dictionary<string, U.Shader> _shaders = new Dictionary<string, U.Shader>();
        /// Shader.Find gyorsítótárral (a hiányzó nevet is megjegyzi).
        /// BR2-TODO: Android-buildben a futásidőben keresett shadereknek az „Always Included Shaders” listán kell lenniük,
        /// a futásidőben bekapcsolt kulcsszavak változatait pedig egy ShaderVariantCollection-nel kell megőrizni (különben a URP kidobja őket).
        internal static U.Shader FindShader(string name)
        {
            if (string.IsNullOrEmpty(name)) return null;
            U.Shader s;
            if (_shaders.TryGetValue(name, out s)) return s;
            s = U.Shader.Find(name);
            _shaders[name] = s;
            return s;
        }

        static FieldInfo[] _matFields;
        internal static FieldInfo[] MaterialFields
        {
            get
            {
                if (_matFields == null) _matFields = typeof(THREE.Material).GetFields(BindingFlags.Public | BindingFlags.Instance);
                return _matFields;
            }
        }

        static FieldInfo[] _setPairsSrc, _setPairsDst;
        /// MatParams-mező → Material-mező párok (név szerint).
        internal static void SetValuePairs(out FieldInfo[] src, out FieldInfo[] dst)
        {
            if (_setPairsSrc == null)
            {
                var s = new List<FieldInfo>();
                var d = new List<FieldInfo>();
                foreach (var f in THREE.MatParams.Fields)
                {
                    var g = typeof(THREE.Material).GetField(f.Name, BindingFlags.Public | BindingFlags.Instance);
                    if (g == null) continue;
                    s.Add(f); d.Add(g);
                }
                _setPairsSrc = s.ToArray();
                _setPairsDst = d.ToArray();
            }
            src = _setPairsSrc; dst = _setPairsDst;
        }

        /// JSON.parse(JSON.stringify(o)) – mint a three.js userData-másolása.
        internal static JsObj DeepJson(JsObj o)
        {
            if (o == null) return null;
            try
            {
                var r = Js.JSON.parse(Js.JSON.stringify(o)) as JsObj;
                return r ?? new JsObj();
            }
            catch (Exception) { return o.clone(); }
        }

        /// UniformsUtils.cloneUniforms – szín, vektor, mátrix, kvaternió, textúra klónozva; tömb sekélyen másolva.
        internal static THREE.Uniforms CloneUniforms(THREE.Uniforms us)
        {
            if (us == null) return null;
            var r = new THREE.Uniforms();
            foreach (var kv in us)
            {
                if (kv.Value == null) { r[kv.Key] = null; continue; }
                r[kv.Key] = new THREE.Uniform(CloneUniformValue(kv.Value.value));
            }
            return r;
        }

        internal static object CloneUniformValue(object v)
        {
            if (v == null) return null;
            if (v is THREE.Color c) return c.clone();
            if (v is THREE.Vector2 a2) return a2.clone();
            if (v is THREE.Vector3 a3) return a3.clone();
            if (v is THREE.Vector4 a4) return a4.clone();
            if (v is THREE.Matrix3 m3) return m3.clone();
            if (v is THREE.Matrix4 m4) return m4.clone();
            if (v is THREE.Quaternion q) return q.clone();
            if (v is THREE.Texture t) return t.clone();
            if (v is Array arr) return arr.Clone();
            if (v is IList il && v.GetType().IsGenericType)
            {
                try
                {
                    var nl = (IList)Activator.CreateInstance(v.GetType());
                    foreach (var e in il) nl.Add(e);
                    return nl;
                }
                catch (Exception) { return v; }
            }
            return v;
        }

        static U.Texture2D _empty;
        /// A three.js „üres textúrája” (még fel nem töltött textúra helyett): 1×1 átlátszó fekete.
        internal static U.Texture EmptyTex()
        {
            if (_empty == null)
            {
                _empty = new U.Texture2D(1, 1, U.TextureFormat.RGBA32, false, true);
                _empty.name = "BR2 üres textúra";
                _empty.SetPixel(0, 0, new U.Color(0, 0, 0, 0));
                _empty.Apply(false, false);
            }
            return _empty;
        }
    }

    public static partial class THREE
    {
        /// Anyag-paraméterek (JS objektum-literál: { color: "#fff", roughness: .8 }). null = nincs megadva.
        /// C#: new THREE.MeshStandardMaterial(new THREE.MatParams { color = "#fff", roughness = .8 }).
        public sealed class MatParams
        {
            public Color color, emissive, sheenColor, specularColor, attenuationColor, specular;
            public double? emissiveIntensity, roughness, metalness, opacity, alphaTest, clearcoat, clearcoatRoughness, sheen, sheenRoughness,
                           transmission, thickness, ior, specularIntensity, envMapIntensity, aoMapIntensity, lightMapIntensity, bumpScale,
                           displacementScale, displacementBias, size, rotation, linewidth, polygonOffsetFactor, polygonOffsetUnits,
                           reflectivity, shininess, attenuationDistance, iridescence, dashSize, gapSize, scale;
            public Texture map, alphaMap, normalMap, roughnessMap, metalnessMap, emissiveMap, aoMap, bumpMap, lightMap, envMap, matcap,
                           specularMap, displacementMap, clearcoatMap, clearcoatNormalMap, sheenColorMap, transmissionMap, thicknessMap;
            public Vector2 normalScale, clearcoatNormalScale;
            public int? side, blending, depthPacking, shadowSide, normalMapType;
            public bool? transparent, depthWrite, depthTest, vertexColors, flatShading, wireframe, fog, toneMapped, sizeAttenuation,
                         polygonOffset, dithering, colorWrite, premultipliedAlpha, alphaToCoverage, lights, clipping, clipShadows, visible, forceSinglePass;
            public string name, vertexShader, fragmentShader;
            /// A Unity-oldali shader neve (ShaderMaterial / onBeforeCompile-os anyag kézzel átírt párja, pl. "BR2/05t/Water").
            public string unityShader;
            public Uniforms uniforms;
            public JsObj defines, extensions, userData;
            public List<Plane> clippingPlanes;

            static FieldInfo[] _fields;
            internal static FieldInfo[] Fields
            {
                get
                {
                    if (_fields == null) _fields = typeof(MatParams).GetFields(BindingFlags.Public | BindingFlags.Instance);
                    return _fields;
                }
            }

            /// Object.assign(cél, ...források) – a nem-null mezőket másolja, a célt adja vissza.
            public static MatParams assign(MatParams target, params MatParams[] sources)
            {
                // JS: Object.assign(null, …) → TypeError
                if (target == null) throw new ArgumentNullException(nameof(target), "Cannot convert undefined or null to object");
                if (sources != null)
                {
                    foreach (var s in sources)
                    {
                        if (s == null) continue;
                        foreach (var f in Fields)
                        {
                            var v = f.GetValue(s);
                            if (v != null) f.SetValue(target, v);
                        }
                    }
                }
                return target;
            }

            public MatParams clone() { return (MatParams)MemberwiseClone(); }
        }

        /// Shader-uniform ({ value: … }). Érték: double, Vector2/3/4, Color, Matrix3/4, Texture, List<Vector4>, List<Vector2>, List<double>, bool.
        public sealed class Uniform
        {
            public object value;
            public Uniform(object value = null) { this.value = value; }
            /// Számértéknél: double-ként tárol (new Uniform(0) is double).
            public Uniform(double value) { this.value = value; }
            /// Típusos elérők (JS: U.uT.value += dt → U["uT"].f += dt).
            public double f
            {
                get { return ToNum(this.value); }
                set { this.value = value; }
            }
            public Vector2 v2 => value as Vector2;
            public Vector3 v3 => value as Vector3;
            public Vector4 v4 => value as Vector4;
            public Color c => value as Color;
            public Texture t => value as Texture;
            public Matrix4 m4 => value as Matrix4;
            public T Get<T>()
            {
                if (value is T tv) return tv;
                if (value == null) return default(T);
                try
                {
                    var tt = typeof(T);
                    var nt = Nullable.GetUnderlyingType(tt) ?? tt;
                    if (value is IConvertible && (nt.IsPrimitive || nt == typeof(decimal)))
                        return (T)Convert.ChangeType(value, nt, CultureInfo.InvariantCulture);
                }
                catch (Exception) { }
                return default(T);
            }

            /// JS Number(value) – undefined → NaN.
            internal static double ToNum(object v)
            {
                if (v == null) return double.NaN;
                if (v is double d) return d;
                if (v is float fl) return fl;
                if (v is int i) return i;
                if (v is bool b) return b ? 1 : 0;
                if (v is string s) return Js.num(s);
                if (v is IConvertible)
                {
                    try { return Convert.ToDouble(v, CultureInfo.InvariantCulture); } catch (Exception) { }
                }
                return double.NaN;
            }
        }

        /// Uniform-szótár (JS: uniforms: { uT: { value: 0 } } → new THREE.Uniforms { ["uT"] = new THREE.Uniform(0) }).
        /// Hiányzó kulcs olvasása null (JS undefined). Képkockánként a réteg tölti át a Unity-anyagba (név szerint).
        public sealed class Uniforms : Dictionary<string, Uniform>
        {
            public new Uniform this[string key]
            {
                get
                {
                    Uniform u;
                    return key != null && TryGetValue(key, out u) ? u : null;
                }
                set { base[key] = value; }
            }
        }

        /// onBeforeCompile paramétere (shader): uniforms, vertexShader, fragmentShader (GLSL-szöveg, csak a hűség kedvéért),
        /// defines. A tényleges látványt a Material.unityShader adja (a patch kézzel átírva HLSL-be). BR2-TODO: GLSL nem fut.
        public sealed class ShaderProgram
        {
            public string name;
            public Uniforms uniforms;
            public string vertexShader, fragmentShader;
            public JsObj defines;
        }

        /// THREE.Material – közös ős a három.js összes anyagtulajdonságával.
        public partial class Material
        {
            public int id { get; }
            public string uuid { get; }
            public string name = "";
            public virtual string type => "Material";
            public int side = FrontSide;
            public bool transparent;
            public double opacity = 1;
            public bool depthWrite = true, depthTest = true;
            public int blending = NormalBlending;
            public bool vertexColors;
            public double alphaTest;
            public bool visible = true;
            public bool fog = true;
            public bool toneMapped = true;
            public bool colorWrite = true;
            public bool flatShading;
            public bool wireframe;
            public bool polygonOffset;
            public double polygonOffsetFactor, polygonOffsetUnits;
            public bool dithering, premultipliedAlpha, alphaToCoverage, forceSinglePass;
            public int? shadowSide;
            /// Vágósíkok (pl. víz alatti tükör): Unity-ben a BR2 shaderek _ClipPlane tömbje. BR2-TODO: URP Lit-hez saját változat.
            public List<Plane> clippingPlanes;
            public bool clipShadows, clipIntersection;
            public JsObj userData;
            public int version;
            /// needsUpdate = true → a Unity-anyag újraépül (kulcsszavak, shader).
            public bool needsUpdate { set { if (value) version++; } }
            /// onBeforeCompile(shader) – a réteg egyszer meghívja az első használatkor, hogy a játék a saját uniformjait regisztrálja.
            public Action<ShaderProgram> onBeforeCompile;
            public Func<string> customProgramCacheKey;
            /// A Unity-oldali shader neve, ha nem a beépített leképezés kell (ShaderMaterial / onBeforeCompile).
            public string unityShader;

            // ---- a különféle anyagtípusok tulajdonságai (JS dinamikus elérés)
            public Color color;
            public Color emissive;
            public double emissiveIntensity = 1;
            public double roughness = 1, metalness;
            public Texture map, alphaMap, normalMap, roughnessMap, metalnessMap, emissiveMap, aoMap, bumpMap, lightMap, envMap, matcap,
                           specularMap, displacementMap, clearcoatMap, clearcoatNormalMap, sheenColorMap, transmissionMap, thicknessMap;
            public Vector2 normalScale, clearcoatNormalScale;
            public int normalMapType;
            public double aoMapIntensity = 1, lightMapIntensity = 1, bumpScale = 1, displacementScale = 1, displacementBias, envMapIntensity = 1;
            public double clearcoat, clearcoatRoughness, sheen, sheenRoughness = 1, transmission, thickness, ior = 1.5,
                          specularIntensity = 1, attenuationDistance = double.PositiveInfinity, iridescence, reflectivity, shininess = 30;
            public Color sheenColor, specularColor, attenuationColor, specular;
            /// PointsMaterial: size, sizeAttenuation; SpriteMaterial: rotation, sizeAttenuation.
            public double size = 1;
            public bool sizeAttenuation = true;
            public double rotation;
            /// Line: linewidth (WebGL-ben is mindig 1), dashSize, gapSize, scale.
            public double linewidth = 1, dashSize = 3, gapSize = 1, scale = 1;
            public int depthPacking = BasicDepthPacking;
            /// ShaderMaterial.
            public Uniforms uniforms;
            public string vertexShader, fragmentShader;
            public JsObj defines, extensions;
            public bool lights;
            public bool clipping;

            public virtual bool isMaterial => true;
            public virtual bool isMeshBasicMaterial => false;
            public virtual bool isMeshStandardMaterial => false;
            public virtual bool isMeshPhysicalMaterial => false;
            public virtual bool isMeshLambertMaterial => false;
            public virtual bool isMeshPhongMaterial => false;
            public virtual bool isMeshMatcapMaterial => false;
            public virtual bool isMeshDepthMaterial => false;
            public virtual bool isSpriteMaterial => false;
            public virtual bool isPointsMaterial => false;
            public virtual bool isLineBasicMaterial => false;
            public virtual bool isLineDashedMaterial => false;
            public virtual bool isShaderMaterial => false;

            public Material()
            {
                id = ThreeUtil.NextMat();
                uuid = ThreeUtil.Uuid();
                userData = new JsObj();
            }

            /// setValues(paraméterek) – a nem-null mezők beírása.
            /// A színeket a three.js-hez hasonlóan BEMÁSOLJA a meglévő színbe (currentValue.set(newValue)), nem hivatkozást tárol.
            public void setValues(MatParams p)
            {
                if (p == null) return;
                FieldInfo[] src, dst;
                ThreeUtil.SetValuePairs(out src, out dst);
                for (int i = 0; i < src.Length; i++)
                {
                    object v = src[i].GetValue(p);
                    if (v == null) continue;
                    if (v is Color nc)
                    {
                        var cur = dst[i].GetValue(this) as Color;
                        if (cur != null) { cur.copy(nc); continue; }
                    }
                    dst[i].SetValue(this, v);
                }
            }

            /// clone() – new this.constructor().copy(this), mint a three.js.
            public virtual Material clone()
            {
                return NewSameType().copy(this);
            }

            Material NewSameType()
            {
                var t = GetType();
                if (t == typeof(MeshBasicMaterial)) return new MeshBasicMaterial();
                if (t == typeof(MeshStandardMaterial)) return new MeshStandardMaterial();
                if (t == typeof(MeshPhysicalMaterial)) return new MeshPhysicalMaterial();
                if (t == typeof(MeshLambertMaterial)) return new MeshLambertMaterial();
                if (t == typeof(MeshPhongMaterial)) return new MeshPhongMaterial();
                if (t == typeof(MeshMatcapMaterial)) return new MeshMatcapMaterial();
                if (t == typeof(MeshDepthMaterial)) return new MeshDepthMaterial();
                if (t == typeof(SpriteMaterial)) return new SpriteMaterial();
                if (t == typeof(PointsMaterial)) return new PointsMaterial();
                if (t == typeof(LineBasicMaterial)) return new LineBasicMaterial();
                if (t == typeof(LineDashedMaterial)) return new LineDashedMaterial();
                if (t == typeof(ShaderMaterial)) return new ShaderMaterial();
                if (t == typeof(RawShaderMaterial)) return new RawShaderMaterial();
                if (t == typeof(Material)) return new Material();
                try { return (Material)Activator.CreateInstance(t, new object[] { null }); }
                catch (Exception) { }
                try { return (Material)Activator.CreateInstance(t); }
                catch (Exception) { return new Material(); }
            }

            /// copy(forrás) – minden anyagtulajdonság; színek/vektorok/vágósíkok/uniformok klónozva, userData JSON-mély másolattal.
            /// Mint a three.js-ben: az onBeforeCompile (és vele a kézzel átírt patch-shader) NEM másolódik.
            public virtual Material copy(Material source)
            {
                if (source == null) return this;
                foreach (var f in ThreeUtil.MaterialFields)
                {
                    string n = f.Name;
                    if (n == "onBeforeCompile" || n == "customProgramCacheKey" || n == "version") continue;
                    // A ShaderMaterial shader-párja része az anyagnak; a beépített anyagok patch-párja az onBeforeCompile-hoz tartozik.
                    if (n == "unityShader" && !source.isShaderMaterial) continue;
                    object v = f.GetValue(source);
                    if (v is Color c) v = c.clone();
                    else if (v is Vector2 v2) v = v2.clone();
                    else if (v is List<Plane> pl)
                    {
                        var l = new List<Plane>(pl.Count);
                        foreach (var q in pl) l.Add(q != null ? q.clone() : null);
                        v = l;
                    }
                    else if (v is Uniforms us) v = ThreeUtil.CloneUniforms(us);
                    else if (n == "userData") v = ThreeUtil.DeepJson(v as JsObj);
                    else if (v is JsObj jo) v = jo.clone();
                    f.SetValue(this, v);
                }
                return this;
            }
        }

        public class MeshBasicMaterial : Material
        {
            public MeshBasicMaterial(MatParams p = null)
            {
                color = new Color(0xffffff);
                reflectivity = 1;
                setValues(p);
            }
            public override string type => "MeshBasicMaterial";
            public override bool isMeshBasicMaterial => true;
        }

        public class MeshStandardMaterial : Material
        {
            public MeshStandardMaterial(MatParams p = null)
            {
                defines = new JsObj { ["STANDARD"] = "" };
                color = new Color(0xffffff);
                roughness = 1;
                metalness = 0;
                emissive = new Color(0x000000);
                emissiveIntensity = 1;
                bumpScale = 1;
                normalScale = new Vector2(1, 1);
                displacementScale = 1;
                displacementBias = 0;
                envMapIntensity = 1;
                // A leszármazott (Physical) a saját alapértékei UTÁN állítja be a paramétereket.
                if (GetType() == typeof(MeshStandardMaterial)) setValues(p);
            }
            public override string type => "MeshStandardMaterial";
            public override bool isMeshStandardMaterial => true;
        }

        /// MeshPhysicalMaterial – clearcoat/sheen/transmission: BR2-TODO – URP Lit-ben közelítve (clearcoat → saját BR2/Physical shader).
        public class MeshPhysicalMaterial : MeshStandardMaterial
        {
            public MeshPhysicalMaterial(MatParams p = null) : base(p)
            {
                defines = new JsObj { ["STANDARD"] = "", ["PHYSICAL"] = "" };
                clearcoat = 0;
                clearcoatRoughness = 0;
                clearcoatNormalScale = new Vector2(1, 1);
                ior = 1.5;
                // three.js: reflectivity = clamp(2.5 * (ior − 1) / (ior + 1), 0, 1) → 0.5
                reflectivity = 0.5;
                iridescence = 0;
                sheen = 0;
                sheenColor = new Color(0x000000);
                sheenRoughness = 1;
                transmission = 0;
                thickness = 0;
                attenuationDistance = double.PositiveInfinity;
                attenuationColor = new Color(1, 1, 1);
                specularIntensity = 1;
                specularColor = new Color(1, 1, 1);
                if (GetType() == typeof(MeshPhysicalMaterial)) setValues(p);
            }
            public override string type => "MeshPhysicalMaterial";
            public override bool isMeshPhysicalMaterial => true;
        }

        public class MeshLambertMaterial : Material
        {
            public MeshLambertMaterial(MatParams p = null)
            {
                color = new Color(0xffffff);
                emissive = new Color(0x000000);
                emissiveIntensity = 1;
                bumpScale = 1;
                normalScale = new Vector2(1, 1);
                displacementScale = 1;
                reflectivity = 1;
                setValues(p);
            }
            public override string type => "MeshLambertMaterial";
            public override bool isMeshLambertMaterial => true;
        }

        public class MeshPhongMaterial : Material
        {
            public MeshPhongMaterial(MatParams p = null)
            {
                color = new Color(0xffffff);
                specular = new Color(0x111111);
                shininess = 30;
                emissive = new Color(0x000000);
                emissiveIntensity = 1;
                bumpScale = 1;
                normalScale = new Vector2(1, 1);
                displacementScale = 1;
                reflectivity = 1;
                setValues(p);
            }
            public override string type => "MeshPhongMaterial";
            public override bool isMeshPhongMaterial => true;
        }

        public class MeshMatcapMaterial : Material
        {
            public MeshMatcapMaterial(MatParams p = null)
            {
                defines = new JsObj { ["MATCAP"] = "" };
                color = new Color(0xffffff);
                bumpScale = 1;
                normalScale = new Vector2(1, 1);
                displacementScale = 1;
                setValues(p);
            }
            public override string type => "MeshMatcapMaterial";
            public override bool isMeshMatcapMaterial => true;
        }

        /// MeshDepthMaterial(depthPacking) – BR2-TODO: csak árnyék-/mélység-átadáshoz; Unity-ben a ShadowCaster pass.
        public class MeshDepthMaterial : Material
        {
            public MeshDepthMaterial(MatParams p = null)
            {
                depthPacking = BasicDepthPacking;
                displacementScale = 1;
                setValues(p);
            }
            public override string type => "MeshDepthMaterial";
            public override bool isMeshDepthMaterial => true;
        }

        public class SpriteMaterial : Material
        {
            public SpriteMaterial(MatParams p = null)
            {
                color = new Color(0xffffff);
                rotation = 0;
                sizeAttenuation = true;
                transparent = true;
                fog = true;
                setValues(p);
            }
            public override string type => "SpriteMaterial";
            public override bool isSpriteMaterial => true;
        }

        public class PointsMaterial : Material
        {
            public PointsMaterial(MatParams p = null)
            {
                color = new Color(0xffffff);
                size = 1;
                sizeAttenuation = true;
                fog = true;
                setValues(p);
            }
            public override string type => "PointsMaterial";
            public override bool isPointsMaterial => true;
        }

        public class LineBasicMaterial : Material
        {
            public LineBasicMaterial(MatParams p = null)
            {
                color = new Color(0xffffff);
                linewidth = 1;
                fog = true;
                if (GetType() == typeof(LineBasicMaterial)) setValues(p);
            }
            public override string type => "LineBasicMaterial";
            public override bool isLineBasicMaterial => true;
        }

        public class LineDashedMaterial : LineBasicMaterial
        {
            public LineDashedMaterial(MatParams p = null) : base(p)
            {
                scale = 1;
                dashSize = 3;
                gapSize = 1;
                if (GetType() == typeof(LineDashedMaterial)) setValues(p);
            }
            public override string type => "LineDashedMaterial";
            public override bool isLineDashedMaterial => true;
        }

        /// ShaderMaterial – a GLSL-szöveg megmarad, de a rajzolást a unityShader nevű, kézzel átírt URP shader végzi;
        /// a uniformokat név szerint adja át (double → SetFloat, Vector2/3/4 → SetVector, Color → SetColor (lineáris),
        /// Texture → SetTexture, List<Vector4> → SetVectorArray, Matrix4 → SetMatrix (Coord-dal átváltva), bool → 0/1).
        public class ShaderMaterial : Material
        {
            /// A three.js alapértelmezett shaderei (piros kimenet).
            internal const string DEFAULT_VERTEX = "void main() {\n\tgl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}";
            internal const string DEFAULT_FRAGMENT = "void main() {\n\tgl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}";

            public ShaderMaterial(MatParams p = null)
            {
                defines = new JsObj();
                uniforms = new Uniforms();
                vertexShader = DEFAULT_VERTEX;
                fragmentShader = DEFAULT_FRAGMENT;
                linewidth = 1;
                wireframe = false;
                fog = false;
                lights = false;
                clipping = false;
                forceSinglePass = true;
                extensions = new JsObj { ["clipCullDistance"] = false, ["multiDraw"] = false };
                if (GetType() == typeof(ShaderMaterial)) setValues(p);
            }
            public override string type => "ShaderMaterial";
            public override bool isShaderMaterial => true;
        }

        public class RawShaderMaterial : ShaderMaterial
        {
            public RawShaderMaterial(MatParams p = null) : base(p)
            {
                if (GetType() == typeof(RawShaderMaterial)) setValues(p);
            }
            public override string type => "RawShaderMaterial";
        }
    }
}
