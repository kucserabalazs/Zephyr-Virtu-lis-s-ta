// FILE: Assets/BR2/Shaders/BR2_05zc_KekSky.shader
// BALATON REGATTA 2.0 – a Kékszalag saját ege (05zc kekSkyBuild ShaderMaterial-jának hű HLSL-átirata).
Shader "BR2/05zc/KekSky"
{
    Properties
    {
        uSunD ("uSunD", Vector) = (0, 0.0995, -0.995, 0)
        uK ("uK", Float) = 1
        uN ("uN", 2D) = "white" {}
    }
    SubShader
    {
        Tags { "RenderType" = "Opaque" "RenderPipeline" = "UniversalPipeline" "Queue" = "Geometry" }
        Pass
        {
            Cull Front
            ZWrite Off
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            CBUFFER_START(UnityPerMaterial)
            float4 uSunD;
            float uK;
            CBUFFER_END
            TEXTURE2D(uN); SAMPLER(sampler_uN);

            struct Attributes { float4 positionOS : POSITION; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Varyings { float4 positionCS : SV_POSITION; float3 vD : TEXCOORD0; UNITY_VERTEX_OUTPUT_STEREO };

            Varyings vert(Attributes v)
            {
                Varyings o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vD = normalize(v.positionOS.xyz);
                o.positionCS = TransformObjectToHClip(v.positionOS.xyz);
                #if UNITY_REVERSED_Z
                    o.positionCS.z = o.positionCS.w * 1e-6;   // gl_Position.z = gl_Position.w (a távoli síkon)
                #else
                    o.positionCS.z = o.positionCS.w;
                #endif
                return o;
            }

            half4 frag(Varyings i) : SV_Target
            {
                float3 d = normalize(i.vD); d.z = -d.z;   // vissza a three.js-koordinátákba (a háló z-je tükrözött, a uSunD three.js-ben jön)
                float3 sun = uSunD.xyz;
                float el = d.y, he = clamp(el, 0., 1.), cs = dot(d, sun), cp = max(cs, 0.);
                float sAz = .5 + .5 * dot(normalize(d.xz + float2(1e-5, 1e-5)), normalize(sun.xz + float2(1e-5, 1e-5)));
                float3 zen = lerp(float3(.11, .27, .60), float3(.06, .12, .31), uK), mid = lerp(float3(.38, .55, .80), float3(.30, .31, .52), uK);
                float3 horA = lerp(float3(.78, .77, .76), float3(.58, .43, .52), uK), horS = lerp(float3(1., .83, .58), float3(1., .47, .17), uK), hor = lerp(horA, horS, pow(sAz, 2.6));
                float3 col = lerp(mid, zen, smoothstep(.12, .85, he)); col = lerp(col, hor, pow(1. - he, lerp(6.5, 4.2, uK)));
                col += lerp(float3(1., .78, .45), float3(1., .40, .10), uK) * (pow(cp, 5.) * .26 + pow(cp, 40.) * .42 + pow(cp, 500.) * .9);   /* a nap körüli szórt fény */
                if (el > .004)
                {
                    float2 q = d.xz / (el + .07);   /* felhőréteg: alacsony, foszló gomoly- és párnafelhők; a nap felőli oldalon az aljuk izzik */
                    float c = SAMPLE_TEXTURE2D(uN, sampler_uN, q * .035 + float2(.13, .41)).r * .6 + SAMPLE_TEXTURE2D(uN, sampler_uN, q * .11 + float2(.7, .2)).g * .4;
                    float cov = smoothstep(.55, .8, c) * smoothstep(.0, .05, el) * (1. - smoothstep(.3, .62, el)) * .92;
                    float3 lit = lerp(float3(1., .88, .70), float3(1., .50, .26), uK), dk = lerp(float3(.56, .58, .64), float3(.28, .22, .33), uK);
                    float3 cc = lerp(dk, lit, clamp(pow(sAz, 3.) * .85 + (c - .62) * 1.6, 0., 1.)) + lerp(float3(1., .72, .42), float3(1., .42, .14), uK) * pow(cp, 14.) * .9;
                    col = lerp(col, cc, cov);
                }
                float disc = smoothstep(.99972, .99986, cs); col = lerp(col, lerp(float3(1., .96, .84), float3(1., .64, .30), uK) * lerp(2.8, 2.1, uK), disc);
                if (el < 0.) col = lerp(hor * .92, hor * .6, clamp(-el * 6., 0., 1.));
                // #include <colorspace_fragment>: a lineáris → sRGB átváltást az URP sRGB-célpuffere végzi.
                return half4(col, 1.);
            }
            ENDHLSL
        }
    }
}
