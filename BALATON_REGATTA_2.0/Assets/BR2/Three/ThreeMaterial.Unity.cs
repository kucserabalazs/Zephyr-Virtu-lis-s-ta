// FILE: Assets/BR2/Three/ThreeMaterial.Unity.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: a THREE.Material Unity-oldali (URP) megfelelőjének felépítése és frissítése.
// A SceneSync minden használt anyagra képkockánként meghívja a SyncUnity()-t (képkockánként legfeljebb egyszer fut).
// A three.js az anyagtulajdonságokat minden rajzoláskor uniformként küldi, ezért itt is képkockánként frissítünk –
// de csak akkor hívjuk a (drága) Unity-Set függvényeket, ha az állapot-ujjlenyomat megváltozott.
// Színek: a three.js lineáris munkatérben tárol, ezért SetVector-ral (nyers, lineáris értékkel) adjuk át –
// a Material.SetColor Linear projektben még egyszer linearizálna.
using System;
using System.Collections;
using System.Collections.Generic;
using U = UnityEngine;

namespace Zephyr.BR2.Three
{
    public static partial class THREE
    {
        public partial class Material
        {
            /// A SceneSync állítja: van-e scene.environment (különben a three.js-hez hasonlóan nincs környezeti tükröződés).
            internal static bool sceneEnvironment;

            internal enum UKind { Lit, ComplexLit, SimpleLit, Unlit, PartLit, PartSimpleLit, PartUnlit, Custom }

            const string URP_LIT = "Universal Render Pipeline/Lit";
            const string URP_CLIT = "Universal Render Pipeline/Complex Lit";
            const string URP_SLIT = "Universal Render Pipeline/Simple Lit";
            const string URP_UNLIT = "Universal Render Pipeline/Unlit";
            const string URP_PLIT = "Universal Render Pipeline/Particles/Lit";
            const string URP_PSLIT = "Universal Render Pipeline/Particles/Simple Lit";
            const string URP_PUNLIT = "Universal Render Pipeline/Particles/Unlit";
            const int MAX_CLIP = 8;

            int _syncFrame = -1, _builtVersion = -1, _shaderSig;
            bool _haveHash;
            ulong _stateHash;
            UKind _kind;
            bool _obcDone;
            ShaderProgram _obcShader;
            U.Texture2D _mg;
            ulong _mgKey;
            bool _mgHave;
            /// Az alap renderQueue (átlátszó 3000, alphaTest 2450, egyébként 2000) – a SceneSync ehhez adja a renderOrder-eltolást.
            internal int unityBaseQueue = 2000;
            /// Mint a three.js: a még fel nem töltött textúra helyén üres (átlátszó fekete) textúra.
            internal UKind unityKind => _kind;

            /// A Unity-oldali anyag felépítése/frissítése (képkockánként egyszer).
            int _stable;
            internal U.Material SyncUnity()
            {
                int frame = U.Time.frameCount;
                if (unityMaterial != null && _syncFrame == frame) return unityMaterial;
                _syncFrame = frame;

                if (!_obcDone) { _obcDone = true; RunOnBeforeCompile(); }

                int sig = ShaderSig();
                bool force = false;
                if (unityMaterial == null || sig != _shaderSig || version != _builtVersion)
                {
                    UKind k;
                    var sh = PickShader(out k);
                    if (unityMaterial == null || unityMaterial.shader != sh)
                    {
                        if (unityMaterial != null) ThreeUtil.Destroy(unityMaterial);
                        var um = new U.Material(sh);
                        um.name = "BR2 " + type + " #" + id + (string.IsNullOrEmpty(name) ? "" : " " + name);
                        um.enableInstancing = true;
                        unityMaterial = um;
                    }
                    _kind = k;
                    _shaderSig = sig;
                    _builtVersion = version;
                    force = true;
                }

                // a régóta változatlan anyag állapotát csak minden 4. képkockában ellenőrizzük (2026-12-16, szemüveges sebesség)
                if (force || _stable <= 30 || ((frame + id) & 3) == 0)
                {
                    ulong h = StateHash();
                    if (force || !_haveHash || h != _stateHash)
                    {
                        PushStandard(unityMaterial);
                        _stateHash = h;
                        _haveHash = true;
                        _stable = 0;
                    }
                    else if (_stable < 1000) _stable++;
                }

                if (uniforms != null && uniforms.Count > 0) PushUniforms(unityMaterial, uniforms);
                if (_obcShader != null && _obcShader.uniforms != null && !ReferenceEquals(_obcShader.uniforms, uniforms))
                    PushUniforms(unityMaterial, _obcShader.uniforms);
                return unityMaterial;
            }

            /// onBeforeCompile – egyszer, az első használatkor (mint a three.js programfordításkor).
            /// BR2-TODO: a GLSL-patch nem fut; a látványt a kézzel átírt unityShader adja, a regisztrált uniformokat név szerint átadjuk.
            void RunOnBeforeCompile()
            {
                if (onBeforeCompile == null) return;
                var sp = new ShaderProgram
                {
                    name = type,
                    uniforms = isShaderMaterial && uniforms != null ? uniforms : new Uniforms(),
                    vertexShader = vertexShader ?? "",
                    fragmentShader = fragmentShader ?? "",
                    defines = defines != null ? defines.clone() : new JsObj()
                };
                try { onBeforeCompile(sp); }
                catch (Exception e) { U.Debug.LogException(e); }
                _obcShader = sp;
                if (string.IsNullOrEmpty(unityShader))
                    ThreeUtil.WarnOnce("obc:" + id, "BR2-TODO: onBeforeCompile-os anyag („" + name + "”, " + type + ") unityShader nélkül – a GLSL-patch nem látszik.");
            }

            int ShaderSig()
            {
                unchecked
                {
                    int h = 17;
                    h = h * 31 + type.GetHashCode();
                    h = h * 31 + (vertexColors ? 1 : 0);
                    h = h * 31 + (unityShader != null ? unityShader.GetHashCode() : 0);
                    if (isShaderMaterial) h = h * 31 + (name != null ? name.GetHashCode() : 0);
                    if (isMeshPhysicalMaterial)
                    {
                        h = h * 31 + (clearcoat > 0 ? 1 : 0);
                        h = h * 31 + (sheen > 0 ? 1 : 0);
                        h = h * 31 + (transmission > 0 ? 1 : 0);
                        h = h * 31 + (iridescence > 0 ? 1 : 0);
                    }
                    return h;
                }
            }

            static void AddBR2(List<string> names, string n)
            {
                if (string.IsNullOrEmpty(n)) return;
                names.Add(n);
                if (!n.StartsWith("BR2/", StringComparison.Ordinal)) names.Add("BR2/" + n);
            }

            static UKind KindOf(string n)
            {
                switch (n)
                {
                    case URP_LIT: return UKind.Lit;
                    case URP_CLIT: return UKind.ComplexLit;
                    case URP_SLIT: return UKind.SimpleLit;
                    case URP_UNLIT: return UKind.Unlit;
                    case URP_PLIT: return UKind.PartLit;
                    case URP_PSLIT: return UKind.PartSimpleLit;
                    case URP_PUNLIT: return UKind.PartUnlit;
                    default: return UKind.Custom;
                }
            }

            U.Shader PickShader(out UKind kind)
            {
                var names = new List<string>(6);
                if (!string.IsNullOrEmpty(unityShader)) AddBR2(names, unityShader);
                if (isShaderMaterial)
                {
                    if (string.IsNullOrEmpty(unityShader) && !string.IsNullOrEmpty(name)) AddBR2(names, name);
                }
                else if (isPointsMaterial) names.Add("BR2/Points");
                else if (isSpriteMaterial) names.Add("BR2/Sprite");
                else if (isLineDashedMaterial) { names.Add("BR2/LineDashed"); names.Add("BR2/Line"); }
                else if (isLineBasicMaterial) names.Add("BR2/Line");
                else if (isMeshMatcapMaterial) names.Add("BR2/Matcap");
                else if (isMeshDepthMaterial) names.Add("BR2/Depth");
                else if (isMeshPhysicalMaterial && (clearcoat > 0 || sheen > 0 || transmission > 0 || iridescence > 0))
                {
                    names.Add("BR2/Physical");
                    if (clearcoat > 0 && !vertexColors) names.Add(URP_CLIT);
                }

                // URP-tartalék (vertexColors → a Particles-változatok szorozzák a csúcsszínnel)
                // 2026-12-16: BR2Kapcsolok.egyszeru – a Questen az egyszerűbb (Blinn-Phong) fényszámítás a teljes PBR helyett
                if (isMeshStandardMaterial && BR2Kapcsolok.egyszeru && !(metalness >= .5)) names.Add(vertexColors ? URP_PSLIT : URP_SLIT);
                if (isMeshStandardMaterial) names.Add(vertexColors ? URP_PLIT : URP_LIT);
                else if (isMeshLambertMaterial || isMeshPhongMaterial) names.Add(vertexColors ? URP_PSLIT : URP_SLIT);
                else names.Add(vertexColors ? URP_PUNLIT : URP_UNLIT);

                foreach (var n in names)
                {
                    var sh = ThreeUtil.FindShader(n);
                    if (sh != null)
                    {
                        kind = KindOf(n);
                        if (isShaderMaterial && kind != UKind.Custom)
                            ThreeUtil.WarnOnce("shmat:" + id, "BR2-TODO: ShaderMaterial („" + name + "”) Unity-shader nélkül – helyette jelölő (lila) Unlit.");
                        return sh;
                    }
                    ThreeUtil.WarnOnce("shader:" + n, "BR2-TODO: hiányzó shader: " + n);
                }
                kind = UKind.Unlit;
                return U.Shader.Find("Hidden/InternalErrorShader");
            }

            // ------------------------------------------------------------------ állapot-ujjlenyomat
            struct Hx
            {
                public ulong v;
                public void A(ulong x) { unchecked { v ^= x + 0x9E3779B97F4A7C15UL + (v << 6) + (v >> 2); } }
                public void A(double d) { A((ulong)BitConverter.DoubleToInt64Bits(d)); }
                public void A(int i) { A((ulong)(uint)i); }
                public void A(bool b) { A(b ? 1UL : 2UL); }
                public void C(Color c)
                {
                    if (c == null) { A(0x5555UL); return; }
                    A(c.r); A(c.g); A(c.b);
                }
                public void V(Vector2 x)
                {
                    if (x == null) { A(0x6666UL); return; }
                    A(x.x); A(x.y);
                }
                public void T(Texture t)
                {
                    if (t == null) { A(0x7777UL); return; }
                    A(t.id); A(t.version);
                    var u = t.EnsureUnity();
                    A(u != null ? System.Runtime.CompilerServices.RuntimeHelpers.GetHashCode(u) : 0);
                    A(t.offset.x); A(t.offset.y); A(t.repeat.x); A(t.repeat.y);
                    A(t.center.x); A(t.center.y); A(t.rotation); A(t.matrixAutoUpdate);
                    if (!t.matrixAutoUpdate) { var e = t.matrix.elements; for (int i = 0; i < 9; i++) A(e[i]); }
                }
            }

            ulong StateHash()
            {
                var x = new Hx { v = 1469598103934665603UL };
                x.A(version); x.A(side); x.A(transparent); x.A(opacity); x.A(depthWrite); x.A(depthTest);
                x.A(blending); x.A(premultipliedAlpha); x.A(vertexColors); x.A(alphaTest); x.A(colorWrite);
                x.A(fog); x.A(toneMapped); x.A(polygonOffset); x.A(polygonOffsetFactor); x.A(polygonOffsetUnits);
                x.A(flatShading); x.A(wireframe);
                x.C(color); x.C(emissive); x.A(emissiveIntensity); x.A(roughness); x.A(metalness);
                x.T(map); x.T(alphaMap); x.T(normalMap); x.T(roughnessMap); x.T(metalnessMap); x.T(emissiveMap);
                x.T(aoMap); x.T(matcap); x.T(envMap); x.T(bumpMap); x.T(lightMap); x.T(specularMap);
                x.V(normalScale); x.A(aoMapIntensity); x.A(envMapIntensity);
                x.A(clearcoat); x.A(clearcoatRoughness); x.A(sheen); x.A(transmission);
                x.A(shininess); x.C(specular);
                x.A(size); x.A(sizeAttenuation); x.A(rotation); x.A(linewidth); x.A(dashSize); x.A(gapSize); x.A(scale);
                x.A(sceneEnvironment);
                if (clippingPlanes != null)
                {
                    x.A(clippingPlanes.Count);
                    foreach (var p in clippingPlanes)
                    {
                        if (p == null || p.normal == null) { x.A(0x8888UL); continue; }
                        x.A(p.normal.x); x.A(p.normal.y); x.A(p.normal.z); x.A(p.constant);
                    }
                }
                else x.A(-1);
                return x.v;
            }

            // ------------------------------------------------------------------ segédek
            static void SetKw(U.Material um, string kw, bool on)
            {
                if (on) um.EnableKeyword(kw); else um.DisableKeyword(kw);
            }

            static U.Vector4 V4(double a, double b, double c, double d)
            {
                return new U.Vector4((float)a, (float)b, (float)c, (float)d);
            }

            /// Textúra + _ST (skála/eltolás) + a teljes UV-mátrix két sora a BR2 shadereknek (_UvR0/_UvR1).
            public static int dbgBaseNull, dbgBaseVan, dbgBaseUresTex;
            void SetTex(U.Material um, string prop, Texture t)
            {
                if (prop == "_BaseMap") { if (t == null) dbgBaseNull++; else dbgBaseVan++; }
                if (t == null) { um.SetTexture(prop, (U.Texture)null); return; }
                var ut0 = t.EnsureUnity();
                if (prop == "_BaseMap" && ut0 == null) dbgBaseUresTex++;
                um.SetTexture(prop, ut0 ?? ThreeUtil.EmptyTex());
                U.Vector4 st, r0, r1;
                bool rotated = t.UnityUv(out st, out r0, out r1);
                um.SetVector(prop + "_ST", st);
                um.SetVector(prop + "_UvR0", r0);
                um.SetVector(prop + "_UvR1", r1);
                if (rotated && _kind != UKind.Custom)
                    ThreeUtil.WarnOnce("uvrot:" + t.id, "BR2-TODO: elforgatott/nyírt textúra-UV (rotation) a URP-shaderben nem támogatott – csak skála/eltolás.");
            }

            /// three.js setBlending (premultipliedAlpha szerint). Unity BlendMode: Zero 0, One 1, SrcColor 3, SrcAlpha 5, OneMinusSrcColor 6, OneMinusSrcAlpha 10.
            void BlendFactors(bool on, out int s, out int d, out int sa, out int da)
            {
                const int Zero = 0, One = 1, SrcColor = 3, SrcAlpha = 5, OneMinusSrcColor = 6, OneMinusSrcAlpha = 10;
                if (!on) { s = One; d = Zero; sa = One; da = Zero; return; }
                bool pm = premultipliedAlpha;
                switch (blending)
                {
                    case AdditiveBlending:
                        if (pm) { s = One; d = One; sa = One; da = One; }
                        else { s = SrcAlpha; d = One; sa = SrcAlpha; da = One; }
                        return;
                    case SubtractiveBlending:
                        if (pm) { s = Zero; d = OneMinusSrcColor; sa = Zero; da = OneMinusSrcAlpha; }
                        else { s = Zero; d = OneMinusSrcColor; sa = Zero; da = One; }
                        return;
                    case MultiplyBlending:
                        s = Zero; d = SrcColor; sa = Zero; da = SrcAlpha;
                        return;
                    case CustomBlending:
                        // BR2-TODO: CustomBlending (blendSrc/blendDst) – a játék nem adja meg, normál keverés.
                        ThreeUtil.WarnOnce("customblend:" + id, "BR2-TODO: CustomBlending normál keveréssel közelítve.");
                        goto default;
                    default:
                        if (pm) { s = One; d = OneMinusSrcAlpha; sa = One; da = OneMinusSrcAlpha; }
                        else { s = SrcAlpha; d = OneMinusSrcAlpha; sa = One; da = OneMinusSrcAlpha; }
                        return;
                }
            }

            // ------------------------------------------------------------------ a fő tulajdonság-átadás
            void PushStandard(U.Material um)
            {
                var k = _kind;
                bool custom = k == UKind.Custom;
                bool litLike = k == UKind.Lit || k == UKind.ComplexLit || k == UKind.PartLit || custom;
                bool simple = k == UKind.SimpleLit || k == UKind.PartSimpleLit;

                // ---- keverés, átlátszóság (three.js: a keverés be van kapcsolva, kivéve NormalBlending + !transparent, vagy NoBlending)
                bool blendOn = blending != NoBlending && !(blending == NormalBlending && !transparent);
                bool clip = alphaTest > 0;
                int src, dst, srcA, dstA;
                BlendFactors(blendOn, out src, out dst, out srcA, out dstA);
                um.SetFloat("_Surface", blendOn ? 1f : 0f);
                um.SetFloat("_Blend", blending == AdditiveBlending ? 2f : blending == MultiplyBlending ? 3f : premultipliedAlpha ? 1f : 0f);
                um.SetFloat("_SrcBlend", src);
                um.SetFloat("_DstBlend", dst);
                um.SetFloat("_SrcBlendAlpha", srcA);
                um.SetFloat("_DstBlendAlpha", dstA);
                um.SetFloat("_BlendOp", 0f);
                SetKw(um, "_SURFACE_TYPE_TRANSPARENT", blendOn);
                SetKw(um, "_ALPHAPREMULTIPLY_ON", blendOn && premultipliedAlpha);
                SetKw(um, "_ALPHAMODULATE_ON", false);

                // ---- mélység, oldal (a Coord megfordítja a körüljárást, így a FrontSide marad Cull Back)
                um.SetFloat("_ZWrite", depthWrite ? 1f : 0f);
                um.SetFloat("_ZTest", depthTest ? 4f : 8f); // LessEqual / Always
                um.SetFloat("_Cull", side == DoubleSide ? 0f : side == BackSide ? 1f : 2f);
                // BR2-TODO: DoubleSide esetén a URP Lit nem fordítja meg a hátlap normálját (a three.js igen).

                // ---- alphaTest (three.js: discard, ha alfa < alphaTest)
                um.SetFloat("_AlphaClip", clip ? 1f : 0f);
                um.SetFloat("_Cutoff", (float)alphaTest);
                SetKw(um, "_ALPHATEST_ON", clip);
                if (alphaToCoverage) ThreeUtil.WarnOnce("a2c:" + id, "BR2-TODO: alphaToCoverage nem támogatott (alphaTest marad).");

                unityBaseQueue = transparent ? 3000 : clip ? 2450 : 2000;
                um.renderQueue = unityBaseQueue;
                um.SetOverrideTag("RenderType", transparent ? "Transparent" : clip ? "TransparentCutout" : "Opaque");
                bool depthPass = depthWrite && !transparent;
                um.SetShaderPassEnabled("DepthOnly", depthPass);
                um.SetShaderPassEnabled("DepthNormals", depthPass);

                // ---- a BR2 shaderek közös tulajdonságai (a URP-shaderek figyelmen kívül hagyják)
                um.SetFloat("_ColorMask", colorWrite ? 15f : 0f);
                um.SetFloat("_OffsetFactor", polygonOffset ? (float)polygonOffsetFactor : 0f);
                um.SetFloat("_OffsetUnits", polygonOffset ? (float)polygonOffsetUnits : 0f);
                um.SetFloat("_FogOn", fog ? 1f : 0f);
                um.SetFloat("_ToneMapped", toneMapped ? 1f : 0f);
                um.SetFloat("_VertexColors", vertexColors ? 1f : 0f);
                um.SetFloat("_Opacity", (float)opacity);
                if (!custom)
                {
                    if (!colorWrite) ThreeUtil.WarnOnce("cw:" + id, "BR2-TODO: colorWrite = false a URP-shaderben nem állítható (BR2 shader kell).");
                    if (polygonOffset) ThreeUtil.WarnOnce("po:" + id, "BR2-TODO: polygonOffset a URP-shaderben nem állítható (BR2 shader _OffsetFactor/_OffsetUnits).");
                    if (!fog) ThreeUtil.WarnOnce("fog:" + id, "BR2-TODO: anyagonkénti fog = false a URP-shaderben nem kapcsolható ki.");
                    if (flatShading) ThreeUtil.WarnOnce("flat:" + id, "BR2-TODO: flatShading nem támogatott (simított normálok).");
                    if (wireframe) ThreeUtil.WarnOnce("wire:" + id, "BR2-TODO: wireframe nem támogatott.");
                }

                // ---- alapszín és térkép
                double cr = 1, cg = 1, cb = 1;
                if (color != null) { cr = color.r; cg = color.g; cb = color.b; }
                if (isShaderMaterial && !custom) { cr = 1; cg = 0; cb = 1; }
                var baseCol = V4(cr, cg, cb, opacity);
                um.SetVector("_BaseColor", baseCol);
                um.SetVector("_Color", baseCol);
                SetTex(um, "_BaseMap", map);
                SetTex(um, "_AlphaMap", alphaMap);
                if (alphaMap != null && !custom) ThreeUtil.WarnOnce("am:" + id, "BR2-TODO: alphaMap csak BR2 shaderrel (a URP Lit/Unlit nem ismeri).");
                if (matcap != null) SetTex(um, "_Matcap", matcap);
                if (isMeshMatcapMaterial && !custom) ThreeUtil.WarnOnce("matcap", "BR2-TODO: BR2/Matcap shader hiányzik – egyszínű Unlit közelítés.");

                // ---- fémes munkafolyamat (URP Lit / Complex Lit / Particles Lit / BR2)
                if (litLike)
                {
                    um.SetFloat("_WorkflowMode", 1f);
                    SetKw(um, "_SPECULAR_SETUP", false);
                    var mg = BakeMetalGloss();
                    if (mg != null)
                    {
                        um.SetTexture("_MetallicGlossMap", mg);
                        SetKw(um, "_METALLICSPECGLOSSMAP", true);
                        um.SetFloat("_Smoothness", 1f);
                        um.SetFloat("_GlossMapScale", 1f);
                        um.SetFloat("_Metallic", 1f);
                        um.SetFloat("_SmoothnessTextureChannel", 0f);
                    }
                    else
                    {
                        um.SetTexture("_MetallicGlossMap", (U.Texture)null);
                        SetKw(um, "_METALLICSPECGLOSSMAP", false);
                        // three.js roughness = URP perceptuális érdesség → smoothness = 1 − roughness (ugyanaz a GGX-alfa).
                        um.SetFloat("_Smoothness", (float)(1 - roughness));
                        um.SetFloat("_Metallic", (float)metalness);
                    }
                    um.SetFloat("_Roughness", (float)roughness);
                    // Környezeti tükröződés: a three.js envMap / scene.environment nélkül nem tükröz.
                    // BR2-TODO: az envMap-et (equirect) a URP nem olvassa – reflexiós szonda adja a tükörképet; envMapIntensity közelítve.
                    bool env = envMap != null || sceneEnvironment;
                    um.SetFloat("_EnvironmentReflections", env ? 1f : 0f);
                    SetKw(um, "_ENVIRONMENTREFLECTIONS_OFF", !env);
                    um.SetFloat("_SpecularHighlights", 1f);
                    SetKw(um, "_SPECULARHIGHLIGHTS_OFF", false);
                    um.SetFloat("_EnvMapIntensity", (float)envMapIntensity);
                    // BR2-TODO: a three.js az aoMap R csatornáját, a URP a G csatornáját olvassa.
                    SetTex(um, "_OcclusionMap", aoMap);
                    um.SetFloat("_OcclusionStrength", (float)aoMapIntensity);
                    SetKw(um, "_OCCLUSIONMAP", aoMap != null);
                    if (k == UKind.ComplexLit || custom)
                    {
                        bool cc = clearcoat > 0;
                        um.SetFloat("_ClearCoat", cc ? 1f : 0f);
                        um.SetFloat("_ClearCoatMask", (float)clearcoat);
                        um.SetFloat("_ClearCoatSmoothness", (float)(1 - clearcoatRoughness));
                        SetKw(um, "_CLEARCOAT", cc);
                    }
                    if (isMeshPhysicalMaterial && !custom && (sheen > 0 || transmission > 0 || iridescence > 0))
                        ThreeUtil.WarnOnce("phys:" + id, "BR2-TODO: sheen/transmission/iridescence URP-ben nem támogatott (BR2/Physical kell).");
                }
                else if (simple)
                {
                    // Lambert: nincs fényfolt; Phong: Blinn–Phong fényfolt (BR2-TODO: a URP normálása eltér, közelítés).
                    bool phong = isMeshPhongMaterial;
                    var sc = specular;
                    um.SetVector("_SpecColor", phong && sc != null ? V4(sc.r, sc.g, sc.b, 1) : U.Vector4.zero);
                    SetKw(um, "_SPECULAR_COLOR", phong);
                    SetKw(um, "_SPECGLOSSMAP", false);
                    // URP Simple Lit: kitevő = exp2(10·smoothness + 1) → smoothness = (log2(shininess) − 1) / 10
                    double sm = phong ? (Math.Log(Math.Max(shininess, 1e-4), 2) - 1) / 10 : 0;
                    um.SetFloat("_Smoothness", (float)Math.Max(0, Math.Min(1, sm)));
                    um.SetFloat("_SpecularHighlights", phong ? 1f : 0f);
                }

                // ---- normáltérkép (az RGB-normáltérkép alfa = 1 mellett a URP mindkét kicsomagolása helyes értéket ad)
                if (litLike || simple)
                {
                    SetTex(um, "_BumpMap", normalMap);
                    // BR2-TODO: a normalScale.y külön nem állítható a URP-ben (csak egy _BumpScale).
                    um.SetFloat("_BumpScale", normalScale != null ? (float)normalScale.x : 1f);
                    SetKw(um, "_NORMALMAP", normalMap != null);
                    if (bumpMap != null && !custom) ThreeUtil.WarnOnce("bump:" + id, "BR2-TODO: bumpMap nem támogatott.");
                }

                // ---- kibocsátás (three.js: emissive · emissiveIntensity · emissiveMap)
                bool em = false;
                if (emissive != null && (litLike || simple || custom))
                {
                    double er = emissive.r * emissiveIntensity, eg = emissive.g * emissiveIntensity, eb = emissive.b * emissiveIntensity;
                    em = er > 0 || eg > 0 || eb > 0;
                    um.SetVector("_EmissionColor", V4(er, eg, eb, 1));
                }
                else um.SetVector("_EmissionColor", U.Vector4.zero);
                SetTex(um, "_EmissionMap", emissiveMap);
                SetKw(um, "_EMISSION", em);
                um.globalIlluminationFlags = em ? U.MaterialGlobalIlluminationFlags.RealtimeEmissive : U.MaterialGlobalIlluminationFlags.EmissiveIsBlack;
                if (lightMap != null && !custom) ThreeUtil.WarnOnce("lm:" + id, "BR2-TODO: lightMap nem támogatott.");

                // ---- pont / sprite / vonal (BR2/Points, BR2/Sprite, BR2/Line)
                um.SetFloat("_Size", (float)size);
                um.SetFloat("_SizeAttenuation", sizeAttenuation ? 1f : 0f);
                um.SetFloat("_Rotation", (float)rotation);
                um.SetFloat("_LineWidth", (float)linewidth);
                um.SetFloat("_DashSize", (float)dashSize);
                um.SetFloat("_GapSize", (float)gapSize);
                um.SetFloat("_DashScale", (float)scale);
                if (!custom && (isPointsMaterial || isSpriteMaterial || isLineDashedMaterial))
                    ThreeUtil.WarnOnce("pts:" + type, "BR2-TODO: " + type + " BR2 shader nélkül (méret/forgatás/szaggatás nélküli Unlit közelítés).");

                // ---- vágósíkok (Unity-térbe: a normál z-je tükröződik, a konstans marad)
                int n = clippingPlanes != null ? Math.Min(clippingPlanes.Count, MAX_CLIP) : 0;
                if (n > 0)
                {
                    var arr = new List<U.Vector4>(MAX_CLIP);
                    for (int i = 0; i < MAX_CLIP; i++)
                    {
                        var p = i < n ? clippingPlanes[i] : null;
                        if (p == null || p.normal == null) arr.Add(U.Vector4.zero);
                        else arr.Add(V4(p.normal.x, p.normal.y, -p.normal.z, p.constant));
                    }
                    um.SetVectorArray("_ClipPlanes", arr);
                    if (!custom) ThreeUtil.WarnOnce("clip:" + id, "BR2-TODO: clippingPlanes csak BR2 shaderrel (_ClipPlanes) működik.");
                }
                um.SetFloat("_ClipPlaneCount", n);
                um.SetFloat("_ClipIntersection", clipIntersection ? 1f : 0f);
            }

            // ------------------------------------------------------------------ roughnessMap/metalnessMap → URP _MetallicGlossMap
            /// three.js: érdesség = roughness · roughnessMap.g, fémesség = metalness · metalnessMap.b.
            /// URP: metallic = map.r, smoothness = map.a · _Smoothness → a tényezőket is „beégetjük” (R = fémesség, A = 1 − érdesség).
            U.Texture BakeMetalGloss()
            {
                if (roughnessMap == null && metalnessMap == null)
                {
                    if (_mg != null) { ThreeUtil.Destroy(_mg); _mg = null; }
                    _mgHave = false;
                    return null;
                }
                var x = new Hx { v = 7 };
                x.T(roughnessMap); x.T(metalnessMap); x.A(roughness); x.A(metalness);
                if (_mgHave && x.v == _mgKey && _mg != null) return _mg;

                int rw, rh, mw, mh;
                bool rUnread, mUnread;
                var rp = Pixels(roughnessMap, out rw, out rh, out rUnread);
                var mp = Pixels(metalnessMap, out mw, out mh, out mUnread);
                int w = rp != null ? rw : mp != null ? mw : 1;
                int h = rp != null ? rh : mp != null ? mh : 1;
                bool rSrgb = roughnessMap != null && roughnessMap.colorSpace == SRGBColorSpace;
                bool mSrgb = metalnessMap != null && metalnessMap.colorSpace == SRGBColorSpace;
                var px = new U.Color32[w * h];
                for (int yy = 0; yy < h; yy++)
                {
                    for (int xx = 0; xx < w; xx++)
                    {
                        double g;
                        if (roughnessMap == null) g = 1;
                        else if (rp == null) g = rUnread ? 1 : 0; // még fel nem töltött → üres (fekete), mint a three.js
                        else
                        {
                            int sx = rw == w ? xx : xx * rw / w, sy = rh == h ? yy : yy * rh / h;
                            g = rp[sy * rw + sx].g / 255.0;
                            if (rSrgb) g = U.Mathf.GammaToLinearSpace((float)g);
                        }
                        double b;
                        if (metalnessMap == null) b = 1;
                        else if (mp == null) b = mUnread ? 1 : 0;
                        else
                        {
                            int sx = mw == w ? xx : xx * mw / w, sy = mh == h ? yy : yy * mh / h;
                            b = mp[sy * mw + sx].b / 255.0;
                            if (mSrgb) b = U.Mathf.GammaToLinearSpace((float)b);
                        }
                        double rough = roughness * g, metal = metalness * b;
                        px[yy * w + xx] = new U.Color32(B255(metal), 0, 0, B255(1 - rough));
                    }
                }
                if (_mg == null || _mg.width != w || _mg.height != h)
                {
                    if (_mg != null) ThreeUtil.Destroy(_mg);
                    _mg = new U.Texture2D(w, h, U.TextureFormat.RGBA32, true, true);
                    _mg.name = "BR2 fém/simaság #" + id;
                }
                _mg.SetPixels32(px);
                _mg.Apply(true, false);
                var srcT = roughnessMap ?? metalnessMap;
                srcT.ApplySampler(_mg);
                _mgKey = x.v;
                _mgHave = true;
                return _mg;
            }

            static byte B255(double v)
            {
                v = Math.Round(v * 255);
                return (byte)(v < 0 ? 0 : v > 255 ? 255 : v);
            }

            static U.Color32[] Pixels(Texture t, out int w, out int h, out bool unreadable)
            {
                w = h = 0; unreadable = false;
                if (t == null) return null;
                var u = t.EnsureUnity() as U.Texture2D;
                if (u == null) return null;
                if (!u.isReadable)
                {
                    unreadable = true;
                    ThreeUtil.WarnOnce("unread:" + t.id, "BR2-TODO: nem olvasható textúra (Resources-import) roughness/metalness térképként – figyelmen kívül hagyva.");
                    return null;
                }
                w = u.width; h = u.height;
                return u.GetPixels32();
            }

            // ------------------------------------------------------------------ uniformok (ShaderMaterial / onBeforeCompile)
            /// A uniformokat név szerint adja át; a BR2 shaderek tulajdonságai ugyanígy nevezendők (pl. uT, uColor).
            internal static void PushUniforms(U.Material um, Uniforms us)
            {
                foreach (var kv in us)
                {
                    if (kv.Value == null) continue;
                    SetUniform(um, kv.Key, kv.Value.value);
                }
            }

            internal static void SetUniform(U.Material um, string name, object v)
            {
                switch (v)
                {
                    case null: return;
                    case double d: um.SetFloat(name, (float)d); return;
                    case float f: um.SetFloat(name, f); return;
                    case int i: um.SetFloat(name, i); return;
                    case bool b: um.SetFloat(name, b ? 1f : 0f); return;
                    // A vektorok nyersen (three.js-koordinátában) mennek – a kézzel átírt HLSL ennek megfelelően számol.
                    case Vector2 a2: um.SetVector(name, V4(a2.x, a2.y, 0, 0)); return;
                    case Vector3 a3: um.SetVector(name, V4(a3.x, a3.y, a3.z, 0)); return;
                    case Vector4 a4: um.SetVector(name, V4(a4.x, a4.y, a4.z, a4.w)); return;
                    // Szín: lineáris munkatér → SetVector (nyers lineáris érték; a SetColor újra linearizálna).
                    case Color c: um.SetVector(name, V4(c.r, c.g, c.b, 1)); return;
                    case Quaternion q: um.SetVector(name, V4(q.x, q.y, q.z, q.w)); return;
                    case Matrix4 m4: um.SetMatrix(name, Coord.ToUnityMatrix(m4)); return;
                    case Matrix3 m3:
                        {
                            // BR2-TODO: Matrix3 nyersen (koordináta-átváltás nélkül), a 4×4-es bal felső sarkában.
                            var e = m3.elements;
                            var mm = U.Matrix4x4.identity;
                            mm.m00 = (float)e[0]; mm.m10 = (float)e[1]; mm.m20 = (float)e[2];
                            mm.m01 = (float)e[3]; mm.m11 = (float)e[4]; mm.m21 = (float)e[5];
                            mm.m02 = (float)e[6]; mm.m12 = (float)e[7]; mm.m22 = (float)e[8];
                            um.SetMatrix(name, mm);
                            return;
                        }
                    case Texture t:
                        {
                            um.SetTexture(name, t.EnsureUnity() ?? ThreeUtil.EmptyTex());
                            U.Vector4 st, r0, r1;
                            t.UnityUv(out st, out r0, out r1);
                            um.SetVector(name + "_ST", st);
                            return;
                        }
                    case IList<Vector4> l4:
                        {
                            var a = new List<U.Vector4>(l4.Count);
                            foreach (var e in l4) a.Add(e != null ? V4(e.x, e.y, e.z, e.w) : U.Vector4.zero);
                            if (a.Count > 0) um.SetVectorArray(name, a);
                            return;
                        }
                    case IList<Vector3> l3:
                        {
                            var a = new List<U.Vector4>(l3.Count);
                            foreach (var e in l3) a.Add(e != null ? V4(e.x, e.y, e.z, 0) : U.Vector4.zero);
                            if (a.Count > 0) um.SetVectorArray(name, a);
                            return;
                        }
                    case IList<Vector2> l2:
                        {
                            var a = new List<U.Vector4>(l2.Count);
                            foreach (var e in l2) a.Add(e != null ? V4(e.x, e.y, 0, 0) : U.Vector4.zero);
                            if (a.Count > 0) um.SetVectorArray(name, a);
                            return;
                        }
                    case IList<Color> lc:
                        {
                            var a = new List<U.Vector4>(lc.Count);
                            foreach (var e in lc) a.Add(e != null ? V4(e.r, e.g, e.b, 1) : U.Vector4.zero);
                            if (a.Count > 0) um.SetVectorArray(name, a);
                            return;
                        }
                    case IList<Matrix4> lm:
                        {
                            var a = new List<U.Matrix4x4>(lm.Count);
                            foreach (var e in lm) a.Add(e != null ? Coord.ToUnityMatrix(e) : U.Matrix4x4.identity);
                            if (a.Count > 0) um.SetMatrixArray(name, a);
                            return;
                        }
                    case float[] fa:
                        if (fa.Length > 0) um.SetFloatArray(name, fa);
                        return;
                    case IList<double> ld:
                        {
                            var a = new List<float>(ld.Count);
                            foreach (var e in ld) a.Add((float)e);
                            if (a.Count > 0) um.SetFloatArray(name, a);
                            return;
                        }
                    case IList<float> lf:
                        {
                            var a = new List<float>(lf);
                            if (a.Count > 0) um.SetFloatArray(name, a);
                            return;
                        }
                }
                ThreeUtil.WarnOnce("uni:" + name + ":" + v.GetType().Name, "BR2-TODO: nem támogatott uniform-típus: " + name + " (" + v.GetType().Name + ")");
            }

            /// dispose – a Unity-anyag felszabadítása (újrahasználatkor újraépül, mint a three.js programja).
            public void dispose()
            {
                if (unityMaterial != null) { ThreeUtil.Destroy(unityMaterial); unityMaterial = null; }
                if (_mg != null) { ThreeUtil.Destroy(_mg); _mg = null; }
                _mgHave = false;
                _builtVersion = -1;
                _haveHash = false;
                _obcDone = false;
                _obcShader = null;
            }

            /// A Unity-oldali anyag (első használatkor épül, needsUpdate/version szerint frissül).
            public U.Material unityMaterial { get; internal set; }
        }
    }
}
