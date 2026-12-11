// FILE: Assets/BR2/Game/Shaders/BR2_02_Sky.shader
// BALATON REGATTA 2.0 – 02-kornyezet.js makeSky GLSL → HLSL (URP). Számolás three.js-koordinátában (z tükrözve vissza).
Shader "BR2/02/Sky"
{
    SubShader
    {
        Tags { "RenderPipeline"="UniversalPipeline" "Queue"="Background" "RenderType"="Opaque" }
        Pass
        {
            Tags { "LightMode"="SRPDefaultUnlit" }
            Cull Front ZWrite Off ZTest LEqual
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float4 uSun; float uTime;
            TEXTURE2D(uClouds); SAMPLER(sampler_uClouds);
            struct A { float4 positionOS : POSITION; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 pos : SV_POSITION; float3 vDir : TEXCOORD0; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A v)
            {
                V o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 p3 = float3(v.positionOS.x, v.positionOS.y, -v.positionOS.z);
                o.vDir = normalize(p3);
                o.pos = TransformObjectToHClip(v.positionOS.xyz);
                #if UNITY_REVERSED_Z
                o.pos.z = 0.0;
                #else
                o.pos.z = o.pos.w;
                #endif
                return o;
            }
            half4 frag(V i) : SV_Target
            {
                float3 d = normalize(i.vDir); float el = clamp(d.y, -1., 1.);
                float3 zen = float3(.20,.42,.78), hor = float3(.78,.87,.93), haze = float3(.86,.90,.92);
                float3 col = lerp(hor, zen, pow(clamp(el,0.,1.), .55));
                col = lerp(col, haze, smoothstep(.08, 0., el));
                float s = max(dot(d, uSun.xyz), 0.);
                col += float3(1.,.93,.78) * (pow(s, 900.) * 6. + pow(s, 40.) * .22 + pow(s, 6.) * .08);
                if (el > 0.) {
                    float u = atan2(d.x, -d.z) / 6.2831853 + .5 + uTime * .0006, v = 1. - clamp(el / .62, 0., 1.);
                    float4 c = SAMPLE_TEXTURE2D(uClouds, sampler_uClouds, float2(u, clamp(v, 0.02, .98)));
                    float3 cc = lerp(float3(.72,.76,.82), float3(1.,1.,1.), c.r) + float3(1.,.9,.75) * pow(s, 8.) * .35;
                    col = lerp(col, cc, c.a * smoothstep(0., .05, el) * .92);
                } else col = lerp(haze, float3(.42,.55,.58), clamp(-el * 4., 0., 1.));
                return half4(col, 1.);
            }
            ENDHLSL
        }
    }
}
