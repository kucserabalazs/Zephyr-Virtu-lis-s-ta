// FILE: Assets/BR2/Game/Shaders/BR2_02_Water.shader
// BALATON REGATTA 2.0 – 02-kornyezet.js makeWater GLSL → HLSL (URP). Minden képlet three.js-koordinátában (z tükrözve vissza).
Shader "BR2/02/Water"
{
    SubShader
    {
        Tags { "RenderPipeline"="UniversalPipeline" "Queue"="Geometry" "RenderType"="Opaque" }
        Pass
        {
            Tags { "LightMode"="SRPDefaultUnlit" }
            Cull Off ZWrite On ZTest LEqual
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uT, uWind, uSkyOn, uFlk, uLight, uSpec, uFoam;
            float4 uOff, uSkyRot, uGust, uSun, uCam, uSkyH, uSkyZ, uDeep, uShallow, uSunC, uHaze;
            float4 uW[5]; float4 uLav[8]; float4 uHull[6]; float4 uHullS[6];
            TEXTURE2D(uSkyT); SAMPLER(sampler_uSkyT);
            struct A { float4 positionOS : POSITION; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 pos : SV_POSITION; float3 vP : TEXCOORD0; float3 vN : TEXCOORD1; float vDist : TEXCOORD2; float2 vW : TEXCOORD3; float2 vWP : TEXCOORD4; UNITY_VERTEX_OUTPUT_STEREO };

            V vert(A v)
            {
                V o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 p = float3(v.positionOS.x, v.positionOS.y, -v.positionOS.z); float2 w = p.xz + uOff.xy; float fadeD = 1. - smoothstep(60., 420., length(p.xz));
                { float cv = 0.; for (int i = 0; i < 8; i++) { float4 L = uLav[i]; if (L.z > 0.) cv = max(cv, L.w * (1. - smoothstep(L.z * .5, L.z * 1.1, length(w - L.xy)))); } fadeD *= 1. - .45 * clamp(cv, 0., 1.); }
                float3 disp = float3(0.,0.,0.); float3 n = float3(0.,1.,0.);
                for (int i = 0; i < 5; i++) {
                    float dir = uWind + uW[i].x, k = uW[i].y, Aa = uW[i].z * fadeD, Q = uW[i].w, c = sqrt(9.81 / k);
                    float2 D = float2(cos(dir), sin(dir)); float f = k * dot(D, w) - k * c * uT;
                    disp.x += Q * Aa * D.x * cos(f); disp.z += Q * Aa * D.y * cos(f); disp.y += Aa * sin(f);
                    n.x -= D.x * k * Aa * cos(f); n.z -= D.y * k * Aa * cos(f); n.y -= Q * k * Aa * sin(f);
                }
                p += disp;
                float3 wpU = TransformObjectToWorld(float3(p.x, p.y, -p.z));
                o.vP = float3(w.x + disp.x, p.y, w.y + disp.z); o.vN = normalize(n);
                o.vDist = length(p.xz); o.vW = w;
                o.vWP = float2(wpU.x, -wpU.z); o.pos = TransformWorldToHClip(wpU);
                return o;
            }

            float h21(float2 p) { float3 p3 = frac(float3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return frac((p3.x + p3.y) * p3.z); }   /* 2026-12-16: szinusz nélküli hash (Quest) */
            float vn(float2 p) { float2 i = floor(p), f = frac(p); f = f*f*f*(f*(f*6.-15.)+10.); return lerp(lerp(h21(i), h21(i+float2(1,0)), f.x), lerp(h21(i+float2(0,1)), h21(i+float2(1,1)), f.x), f.y); }

            half4 frag(V IN) : SV_Target
            {
                float3 vP = IN.vP; float vDist = IN.vDist; float2 vW = IN.vW; float2 vWP = IN.vWP;
                /* 2026-11-14 18:15 (tulajdonos: „a hajó alján átlátok, és látom benne a vizet – a burkolat körbeöleli, ott nincs víz”): a kishajók zárt héján BELÜL
                   a víz nem rajzolódik (a hajótest körvonalán belül eldobjuk) – a merülés és a látószög változatlan */
                for (int i = 0; i < 6; i++) { float3 S = uHullS[i].xyz; if (S.x > 0.) { float2 d = vWP - uHull[i].xy, f = uHull[i].zw; float a = dot(d, f) / S.x, b = (d.x * f.y - d.y * f.x) / S.y; a = a > 0. ? a / (1. + S.z) : a; if (pow(abs(a), 2.4) + pow(abs(b), 2.4) < 1.) discard; } }
                float2 wd = float2(cos(uWind), sin(uWind));
                float fadeD = 1. - smoothstep(60., 420., vDist), fa = 1. - smoothstep(25., 240., vDist), fb = 1. - smoothstep(8., 70., vDist);
                /* LAVÓR: a folt széle szabálytalan (zajjal), belül a fodrok eltűnnek, a víz tükörsima */
                float calm = 0.; for (int i = 0; i < 8; i++) { float4 L = uLav[i]; if (L.z > 0.) { float e = (vn(vW * .045 + L.xy * .013) - .5) * .55 * L.z; calm = max(calm, L.w * (1. - smoothstep(L.z * .42 + e * .4, L.z + e, length(vW - L.xy)))); } }
                calm = clamp(calm, 0., 1.); fa *= 1. - .93 * calm; fb *= 1. - .95 * calm; fadeD *= 1. - .55 * calm;
                /* élsimítás: egy pixel hány métert fed – a pixelnél rövidebb hullámok simán elhalványulnak (nincs moiré, nincs „kockásodás”) */
                float px = length(fwidth(vW)) + 1e-4;
                /* a nagy (Gerstner) hullámok normálisa PIXELENKÉNT számolva – így sima, nem lapos-sokszöges (nem „kockás”) */
                float3 n = float3(0., 1., 0.); float crest = 0.;
                for (int i = 0; i < 5; i++) {
                    float dir = uWind + uW[i].x, k = uW[i].y, Aa = uW[i].z * fadeD * clamp(1.6 - k * px, 0., 1.), Q = uW[i].w, c = sqrt(9.81 / k);
                    float2 D = float2(cos(dir), sin(dir)); float f = k * dot(D, vW) - k * c * uT;
                    n.x -= D.x * k * Aa * cos(f); n.z -= D.y * k * Aa * cos(f); n.y -= Q * k * Aa * sin(f); crest += Aa * k * max(0., sin(f));
                }
                /* fodrok: 10 apró, különböző irányú és hosszúságú hullám (analitikus – nincs rácsminta) + egy finomabb réteg közelre */
                float2 g = float2(0.,0.);
                for (int i = 0; i < 7; i++) { float fi = float(i); float ang = uWind + (fi - 3.) * .45 + sin(fi * 12.9898) * .25; float2 D = float2(cos(ang), sin(ang));
                    float k = 2.4 + fi * 1.55 + sin(fi * 7.3) * .4, w = sqrt(9.81 * k), a = .02 / (1. + fi * .32);
                    float ph = k * dot(D, vW) - w * uT + fi * 1.913; g += D * (k * a * cos(ph)) * clamp(1.6 - k * px, 0., 1.); }
                float2 g3 = float2(0.,0.);
                for (int i = 0; i < 4; i++) { float fi = float(i); float ang = uWind + 1.9 * sin(fi * 2.3 + 1.); float2 D = float2(cos(ang), sin(ang)); float k = 14. + fi * 6.5, w = sqrt(9.81 * k), a = .006 / (1. + fi * .4);
                    float ph = k * dot(D, vW) - w * uT + fi * 2.7; g3 += D * (k * a * cos(ph)) * clamp(1.6 - k * px, 0., 1.); }
                float gust = smoothstep(.45, .8, vn(vW * .012 - wd * uT * .05 + uGust.xy * 3.)) * (1. - calm);
                n = normalize(n + float3(-(g.x * fa + g3.x * fb) * (1. + gust * .8), 0., -(g.y * fa + g3.y * fb) * (1. + gust * .8)));
                float3 P = float3(vP.x, vP.y, vP.z);
                float3 view = normalize(uCam.xyz - P);
                float ndv = max(dot(n, view), 0.);
                float fres = .02 + .98 * pow(1. - ndv, 5.);
                float3 refl = reflect(-view, n); float el = clamp(refl.y, 0., 1.);
                float3 sky = lerp(uSkyH.rgb, uSkyZ.rgb, pow(el, .45));
                if (uSkyOn > .5) { float lx = refl.x * uSkyRot.x - refl.z * uSkyRot.y, lz = refl.x * uSkyRot.y + refl.z * uSkyRot.x; sky = SAMPLE_TEXTURE2D(uSkyT, sampler_uSkyT, float2(frac(atan2(lz, -lx) / 6.2831853), clamp(asin(el) / 1.5708, .02, .98))).rgb * uLight; }
                /* mélységérzet: a hullám hátán világosabb, a völgyben sötétebb; a napfény átsüt a taraj vékony részén (zöldes) */
                float3 base = lerp(uDeep.rgb, uShallow.rgb, clamp(.35 + crest * 1.6 + n.x * .8, 0., 1.)) * (1. - gust * .16) * uLight;
                float sss = pow(max(dot(view, -uSun.xyz), 0.), 4.) * clamp(crest * 3., 0., 1.);
                base += float3(.05, .16, .12) * sss * uLight;
                float3 col = lerp(base, sky, clamp(fres * .75 + calm * (.22 + .5 * fres), 0., 1.));   /* a lavórban a víz az eget tükrözi */
                float rs = max(dot(refl, uSun.xyz), 0.);
                float sp = pow(rs, 520.) * 9. + pow(rs, 90.) * .55 + pow(rs, 18.) * .06;
                col += uSunC.rgb * sp * uSpec * (1. - gust * .3) * (1. + calm * 1.6);
                /* hab: a meredek tarajokon és a szél irányában húzódó csíkokban (a közelben részletesebb) */
                float steep = smoothstep(.10, .26, crest);
                float streak = smoothstep(.62, .9, vn(float2(dot(vW, wd) * .35, dot(vW, float2(-wd.y, wd.x)) * 2.2) - float2(uT * .25, 0.)));
                float foam = clamp(steep * (.35 + .65 * streak) * fa + gust * steep * .2, 0., 1.);
                col = lerp(col, float3(.93, .96, .97) * uLight, foam * .55 * (1. - calm) * uFoam);
                if (uFlk > 0.) {   /* a VÍZHEZ rögzített habpelyhek, buborékfoltok és szélcsíkok: nem vonulnak a hullámokkal – ezek mutatják a hajó valódi haladását */
                    float nearF = 1. - smoothstep(14., 110., vDist), aa = clamp(1.4 - 5.3 * px, 0., 1.);
                    float f1 = smoothstep(.58, .84, vn(vW * .85)) * smoothstep(.42, .78, vn(vW * 5.3 + 7.)) * aa;
                    float f2 = smoothstep(.8, .95, vn(vW * 2.9 + 31.)) * aa;
                    float rows = smoothstep(.66, .9, vn(float2(dot(vW, wd) * .07, dot(vW, float2(-wd.y, wd.x)) * 1.1) + 3.)) * (.55 + .45 * vn(vW * 3.1));
                    col = lerp(col, float3(.95, .97, .98) * uLight, clamp(f1 * .5 + f2 * .3 + rows * .22, 0., 1.) * nearF * uFlk * (1. - .85 * calm));
                }
                float hz = smoothstep(250., 1550., vDist);
                col = lerp(col, uHaze.rgb, hz * .85);
                return half4(col, 1.);
            }
            ENDHLSL
        }
    }
}
