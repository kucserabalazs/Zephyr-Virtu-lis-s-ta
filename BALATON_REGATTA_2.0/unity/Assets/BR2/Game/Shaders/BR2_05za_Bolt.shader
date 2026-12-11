// FILE: Assets/BR2/Game/Shaders/BR2_05za_Bolt.shader
// 05za – villámszalag (additív). BR2-TODO: a "bu" attribútum a TEXCOORD1 csatornán érkezik.
Shader "BR2/05za/Bolt"
{
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend SrcAlpha One
            ZWrite Off
            Cull Off
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uI;
            struct A { float4 positionOS : POSITION; float2 bu : TEXCOORD1; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 pos : SV_POSITION; float2 vU : TEXCOORD0; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i)
            {
                V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vU = i.bu;
                o.pos = TransformObjectToHClip(i.positionOS.xyz);
                #if UNITY_REVERSED_Z
                o.pos.z = 0.0;
                #else
                o.pos.z = o.pos.w;
                #endif
                return o;
            }
            half4 frag(V i) : SV_Target
            {
                float x = abs(i.vU.x), w = i.vU.y; float core = exp(-x * x * 26. / (w * w)), halo = exp(-x * x * 3.5) * .5 * w;
                return half4(float3(.84, .89, 1.) * (core * 2.6 + halo) * uI * (.35 + .65 * w), 1.);
            }
            ENDHLSL
        }
    }
}
