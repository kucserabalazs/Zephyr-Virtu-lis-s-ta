// FILE: Assets/BR2/Game/Shaders/BR2_02_PhotoSky.shader
// BALATON REGATTA 2.0 – 02-kornyezet.js makePhotoSky GLSL → HLSL (URP).
Shader "BR2/02/PhotoSky"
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
            float4 uHaze;
            TEXTURE2D(map); SAMPLER(sampler_map);
            struct A { float4 positionOS : POSITION; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 pos : SV_POSITION; float2 vUv : TEXCOORD0; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A v)
            {
                V o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vUv = v.uv;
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
                float v = (i.vUv.y - .5) * 2.; float3 c = SAMPLE_TEXTURE2D(map, sampler_map, float2(i.vUv.x, clamp(v, .003, .999))).rgb;
                c = lerp(uHaze.rgb, c, smoothstep(-.002, .03, v)); if (v < 0.) c = lerp(uHaze.rgb, uHaze.rgb * float3(.62,.74,.78), clamp(-v * 5., 0., 1.));
                return half4(c, 1.);
            }
            ENDHLSL
        }
    }
}
