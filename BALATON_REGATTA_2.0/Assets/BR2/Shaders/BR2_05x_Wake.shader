// FILE: Assets/BR2/Shaders/BR2_05x_Wake.shader
// BALATON REGATTA 2.0 – 05x nyomvonal (GLSL-ből átírva, three.js-koordinátában). BR2-TODO: az "aux" attribútum a TEXCOORD0-ban (feltételezés).
Shader "BR2/05x/Wake"
{
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend SrcAlpha OneMinusSrcAlpha ZWrite Off Cull Back Offset -2, -2
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uT, uWind, uLight; float4 uW[6]; float4 uWp[6];
            TEXTURE2D(uRip); SAMPLER(sampler_uRip);
            struct Attributes { float4 positionOS : POSITION; float3 aux : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Varyings { float4 positionCS : SV_POSITION; float3 vA : TEXCOORD0; float2 vXZ : TEXCOORD1; UNITY_VERTEX_OUTPUT_STEREO };
            Varyings vert(Attributes v)
            {
                Varyings o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 position = float3(v.positionOS.x, v.positionOS.y, -v.positionOS.z);
                float3 p = position; float y = 0.;
                for (int i = 0; i < 4; i++) { float dir = uWind + uW[i].x; float2 D = float2(cos(dir), sin(dir)); y += uW[i].z * sin(uW[i].y * dot(D, p.xz) - uWp[i].x * uT + uWp[i].y); }
                p.y = y * .92 + .03; o.vA = v.aux; o.vXZ = position.xz;
                o.positionCS = TransformObjectToHClip(float3(p.x, p.y, -p.z));
                return o;
            }
            float4 frag(Varyings i) : SV_Target
            {
                float u = abs(i.vA.x), age = i.vA.y, k = i.vA.z;
                float fdn = SAMPLE_TEXTURE2D(uRip, sampler_uRip, i.vXZ / 2.9).b * .62 + SAMPLE_TEXTURE2D(uRip, sampler_uRip, i.vXZ / 1.1 + .37).a * .38;
                float I = (1. - smoothstep(.1, 1., u)) * k * exp(-age / 12.) * smoothstep(0., .5, age);
                float a = smoothstep(1. - I, 1.2 - I, fdn) * .8 + I * .12;
                return float4(float3(.93, .96, .97) * uLight, clamp(a, 0., .8));
            }
            ENDHLSL
        }
    }
}
