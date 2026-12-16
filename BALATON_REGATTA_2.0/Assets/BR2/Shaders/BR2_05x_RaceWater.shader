// FILE: Assets/BR2/Shaders/BR2_05x_RaceWater.shader
// BALATON REGATTA 2.0 – 05x versenyvíz (a GLSL-ből hűen átírva). A számolás three.js-koordinátában (z tükrözve a Unity-hez képest).
// BR2-TODO: a világ-xz (vWP) a Unity-világ z-tükrével készül – feltételezi, hogy a SceneSync.worldRoot egységtranszform.
// BR2-TODO: az "aS" egyedi attribútumot a réteg a TEXCOORD0-ba teszi (feltételezés).
Shader "BR2/05x/RaceWater"
{
    Properties { }
    SubShader
    {
        Tags { "RenderType"="Opaque" "Queue"="Geometry" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Cull Back ZWrite On
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            float uT, uWind; float2 uOff; float4 uW[6]; float4 uWp[6];
            float uSkyOn, uFlk, uLight, uSpec, uFoam; float2 uSkyRot;
            float3 uSun, uCam, uSkyH, uSkyZ, uDeep, uShallow, uSunC, uHaze, uFlD, uFlC; float4 uRipM, uWfM, uWc, uKg, uKg2;
            float4 uBt[4], uBs[4]; float4 uHull[6]; float4 uHullS[6];
            TEXTURE2D(uSkyT); SAMPLER(sampler_uSkyT); TEXTURE2D(uRip); SAMPLER(sampler_uRip); TEXTURE2D(uWf); SAMPLER(sampler_uWf);

            struct Attributes { float4 positionOS : POSITION; float aS : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Varyings { float4 positionCS : SV_POSITION; float3 vP : TEXCOORD0; float vDist : TEXCOORD1; float2 vW : TEXCOORD2; float2 vWP : TEXCOORD3; UNITY_VERTEX_OUTPUT_STEREO };

            float mod_(float x, float y) { return x - y * floor(x / y); }
            // 2026-12-16 (Quest): szinusz nélküli hash (Dave Hoskins hash12) – ugyanolyan egyenletes zaj, töredék költséggel
            float h21(float2 p) { float3 p3 = frac(float3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return frac((p3.x + p3.y) * p3.z); }
            float vn(float2 p) { float2 i = floor(p), f = frac(p); f = f * f * (3. - 2. * f); return lerp(lerp(h21(i), h21(i + float2(1., 0.)), f.x), lerp(h21(i + float2(0., 1.)), h21(i + float2(1., 1.)), f.x), f.y); }

            Varyings vert(Attributes v)
            {
                Varyings o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 position = float3(v.positionOS.x, v.positionOS.y, -v.positionOS.z);
                float3 p = position; float2 w = p.xz + uOff; float3 disp = 0;
                for (int i = 0; i < 4; i++) {
                    float dir = uWind + uW[i].x, k = uW[i].y, A = uW[i].z * smoothstep(2.4 * v.aS, 4.8 * v.aS, 6.2832 / k), Q = uW[i].w;
                    float2 D = float2(cos(dir), sin(dir)); float f = k * dot(D, w) - uWp[i].x * uT + uWp[i].y; float c = cos(f);
                    disp.x += Q * A * D.x * c; disp.z += Q * A * D.y * c; disp.y += A * sin(f);
                }
                p += disp;
                float3 wpU = TransformObjectToWorld(float3(p.x, p.y, -p.z));
                o.vP = float3(w.x + disp.x, p.y, w.y + disp.z); o.vW = w; o.vDist = length(position.xz); o.vWP = float2(wpU.x, -wpU.z);
                o.positionCS = TransformWorldToHClip(wpU);
                return o;
            }

            float4 frag(Varyings i_) : SV_Target
            {
                float3 vP = i_.vP; float vDist = i_.vDist; float2 vW = i_.vW; float2 vWP = i_.vWP;
                for (int i = 0; i < 6; i++) { float3 S = uHullS[i].xyz; if (S.x > 0.) { float2 d = vWP - uHull[i].xy, f = uHull[i].zw; float a = dot(d, f) / S.x, b = (d.x * f.y - d.y * f.x) / S.y; a = a > 0. ? a / (1. + S.z) : a; if (pow(abs(a), 2.4) + pow(abs(b), 2.4) < 1.) discard; } }
                float2 wd = float2(cos(uWind), sin(uWind)), wq = float2(-wd.y, wd.x);
                float px = length(fwidth(vW)) + 1e-4;
                float2 F = SAMPLE_TEXTURE2D(uWf, sampler_uWf, (vW - uWfM.xy) * uWfM.z).rg * uWfM.w;
                float n1 = vn(vW * .06), n2 = vn(vW * .23 + 7.3);
                float lu = smoothstep(.2, .55, F.g + (n1 - .5) * .3 + (n2 - .5) * .12);
                float gu = smoothstep(.2, .55, F.r + (n1 - .5) * .34 + (n2 - .5) * .14) * (1. - lu);
                if (uKg2.w > .5) { float ks = clamp(dot(vW - uKg.xy, uKg.zw) / uKg2.z, -1.3, 1.3), kf = (uKg2.x == 0. ? 1. - 2. * min(1., ks * ks) : clamp(ks * uKg2.x, -1., 1.)) * uKg2.y;
                    gu = clamp(gu + max(kf, 0.) * 2.4 * (1. - lu), 0., 1.); lu = clamp(lu + max(-kf, 0.) * 1.9, 0., 1.); }
                float3 n = float3(0., 1., 0.); float crest = 0.;
                for (int j = 0; j < 6; j++) {
                    float dir = uWind + uW[j].x, k = uW[j].y, A = uW[j].z * clamp(1.5 - k * px * .6, 0., 1.), Q = uW[j].w;
                    float2 D = float2(cos(dir), sin(dir)); float f = k * dot(D, vW) - uWp[j].x * uT + uWp[j].y; float c = cos(f), s = sin(f);
                    n.x -= D.x * k * A * c; n.z -= D.y * k * A * c; n.y -= Q * k * A * s; crest += A * k * max(0., s);
                }
                float2 q = float2(dot(vW, wd), dot(vW, wq));
                float2 r1 = SAMPLE_TEXTURE2D(uRip, sampler_uRip, q / uRipM.x - float2(uT * .045, 0.)).rg * 2. - 1.;
                float2 q2 = float2(q.x * .8 - q.y * .6, q.x * .6 + q.y * .8);
                float2 r2 = SAMPLE_TEXTURE2D(uRip, sampler_uRip, q2 / uRipM.y - float2(uT * .12, uT * .02)).rg * 2. - 1.;
                float2 s2 = float2(r2.x * .8 + r2.y * .6, -r2.x * .6 + r2.y * .8);
                float rip = uRipM.z * (.5 + 1.35 * gu) * (1. - .93 * lu);
                float2 sw = (r1 * .6 + s2 * .4) * rip, gr = sw.x * wd + sw.y * wq;
                n = float3(n.x - gr.x, n.y, n.z - gr.y);
                float bf = 0.;
                if (vDist < 160.) for (int b4 = 0; b4 < 4; b4++) { float4 B = uBs[b4]; if (B.w > 0.) {   /* hajónyom/hab: 160 m-en túl nem látszik */ float2 d = vW - uBt[b4].xy; if (dot(d, d) < 6400.) {
                    float2 Fw = uBt[b4].zw, Pp = float2(-Fw.y, Fw.x); float a = dot(d, Fw), l = dot(d, Pp), al = abs(l), Lh = B.x, Bh = B.y, v = B.z, kv = clamp(v / 4.5, 0., 1.4);
                    float u = clamp(a / Lh, -1., 1.), hw = Bh * sqrt(max(0., 1. - pow(abs(u), 2.4))), e = al - hw;
                    float bowR = smoothstep(.05, .8, a / Lh) * (1. - smoothstep(Lh * 1.02, Lh * 1.18, a));
                    float bw = (.16 + .6 * kv) * (.45 + .55 * smoothstep(0., 1., a / Lh));
                    bf += bowR * (1. - smoothstep(0., bw, e)) * step(-.25, e) * kv * 1.2;
                    bf += (1. - smoothstep(0., .1 + .22 * kv, e)) * step(-.2, e) * step(-Lh, a) * step(a, Lh) * kv * .5;
                    float sb = -a - Lh, sw2 = Bh * .75 + max(sb, 0.) * .07;
                    bf += step(0., sb) * (1. - smoothstep(sw2, sw2 + .7, al)) * exp(-max(sb, 0.) / (8. + 7. * kv)) * kv * .9;
                    float sk = Lh - a;
                    if (sk > 1. && kv > .04) {
                        float cusp = sk * .354, wdt = .7 + sk * .055, env = exp(-pow((al - cusp) / wdt, 2.)) * exp(-sk / (30. + 12. * kv)) * smoothstep(1., 6., sk) * kv;
                        float lam = max(1.1, 6.2832 * v * v / 9.81 * .67), kk = 6.2832 / lam, ph = kk * (sk * .82 + al * .58), amp = .045 * env;
                        float2 dirW = -Fw * .82 + sign(l) * Pp * .58; n.xz -= dirW * kk * amp * cos(ph);
                        bf += env * smoothstep(.72, 1., sin(ph)) * .35;
                        float inV = (1. - smoothstep(cusp * .8, cusp, al)) * exp(-sk / (22. + 10. * kv)) * kv, kt = 6.2832 / max(1.6, lam / .67);
                        n.xz -= -Fw * kt * .02 * inV * cos(kt * sk);
                    } } } }
                n = normalize(n);
                float3 V = normalize(uCam - vP); float ndv = max(dot(n, V), 0.), fres = .02 + .98 * pow(1. - ndv, 5.);
                float3 R = reflect(-V, n); float el = clamp(R.y, 0., 1.);
                float farK = smoothstep(25., 220., vDist);
                float rough = (.5 + 1.35 * gu) * (1. - .93 * lu);
                float el2 = clamp(el + farK * .1 * rough, 0., 1.);
                float3 sky = lerp(uSkyH, uSkyZ, pow(el2, .45));
                if (uSkyOn > .5) { float lx = R.x * uSkyRot.x - R.z * uSkyRot.y, lz = R.x * uSkyRot.y + R.z * uSkyRot.x; sky = SAMPLE_TEXTURE2D(uSkyT, sampler_uSkyT, float2(frac(atan2(lz, -lx) / 6.2831853), clamp(asin(el2) / 1.5708, .02, .98))).rgb * uLight; }
                float3 body = lerp(uDeep, uShallow, clamp(.3 + crest * 1.4 + n.x * .4, 0., 1.)) * uLight;
                float sss = pow(max(dot(V, -uSun), 0.), 4.) * clamp(crest * 2.5, 0., 1.);
                body += float3(.03, .12, .09) * sss * uLight;
                float fr = clamp(fres * (1. - farK * clamp(.34 * rough, 0., .66)) + .06 * lu * farK, 0., 1.);
                float3 col = lerp(body, sky, fr) * (1. - .1 * gu);
                float rs = max(dot(R, uSun), 0.), shp = lerp(1., 2.3, lu) * lerp(1., .55, gu);
                col += uSunC * (pow(rs, 600. * shp) * 7. + pow(rs, 80. * shp) * .45 + pow(rs, 12.) * .035) * uSpec;
                if (uFlC.r + uFlC.g + uFlC.b > .002) { float rf = max(dot(R, uFlD), 0.); col += uFlC * (pow(rf, 220. * shp) * 2.6 + pow(rf, 22.) * .32 + pow(rf, 3.) * .05 + fr * .04); }
                float k0 = uW[0].y, f0 = k0 * dot(float2(cos(uWind + uW[0].x), sin(uWind + uW[0].x)), vW) - uWp[0].x * uT + uWp[0].y;
                float pc = mod_(1.5708 - f0, 6.2832), cn = floor((1.5708 - f0) / 6.2832);
                float2 rq = float2(vW.x * .866 - vW.y * .5, vW.x * .5 + vW.y * .866);
                float brk = SAMPLE_TEXTURE2D(uRip, sampler_uRip, rq / 41. + float2(cn * .37, cn * .61)).b * .7 + SAMPLE_TEXTURE2D(uRip, sampler_uRip, vW / 13.7 + float2(cn * .13, -cn * .29)).b * .3;
                float th = uWc.x - .2 * gu + .14 * lu;
                float crestE = smoothstep(5.5, 6.28, pc) + (1. - smoothstep(0., 2.2, pc)) * .85;
                float wcI = smoothstep(th, th + .12, brk) * crestE * uWc.y * clamp(1.4 - px * .25, 0., 1.);
                float fdn = SAMPLE_TEXTURE2D(uRip, sampler_uRip, vW / 2.9).b * .62 + SAMPLE_TEXTURE2D(uRip, sampler_uRip, vW / 1.1 + .37).a * .38;
                float cover = (1. - smoothstep(0., 2.6, pc)) * .25 + .75;
                float foam = smoothstep(1. - wcI * cover, 1.18 - wcI * cover, fdn);
                float strk = smoothstep(.6, .9, vn(float2(q.x * .022, q.y * .5) + 11.)) * uWc.z;
                strk = smoothstep(1. - strk * .55, 1.15 - strk * .55, fdn);
                float nearF = 1. - smoothstep(16., 110., vDist), flI = smoothstep(.45, .85, SAMPLE_TEXTURE2D(uRip, sampler_uRip, vW / 23.).b) * nearF * uFlk * (1. - .8 * lu) * .32;
                float fl = smoothstep(1. - flI, 1.12 - flI, fdn);
                float bfo = smoothstep(1. - clamp(bf, 0., 1.), 1.16 - clamp(bf, 0., 1.), fdn);
                float fm = clamp(foam * .9 + strk * .35 + fl * .5 + bfo * .95, 0., 1.) * uFoam;
                col = lerp(col, float3(.93, .96, .97) * uLight, fm);
                col = lerp(col, uHaze, smoothstep(250., 1550., vDist) * .85);
                return float4(col, 1.);   // lineáris kimenet; az sRGB-átváltást (colorspace_fragment) az URP végzi
            }
            ENDHLSL
        }
    }
}
