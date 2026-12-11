// FILE: Assets/BR2/Game/Shaders/BR2_05za_NavRefl.shader
// 05za – a navigációs fények tükörcsíkja a vízen (additív, polygonOffset −4/−4)
Shader "BR2/05za/NavRefl"
{
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend SrcAlpha One
            ZWrite Off
            Cull Off
            Offset -4, -4
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uT;
            struct A { float4 positionOS : POSITION; float4 color : COLOR; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 pos : SV_POSITION; float3 vC : TEXCOORD0; float2 vU : TEXCOORD1; float vX : TEXCOORD2; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i)
            {
                V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 p3 = i.positionOS.xyz * float3(1, 1, -1);
                o.vC = i.color.rgb; o.vU = i.uv; o.vX = p3.x * .13 + p3.z * .17;
                o.pos = TransformObjectToHClip(i.positionOS.xyz);
                return o;
            }
            half4 frag(V i) : SV_Target
            {
                float y = i.vU.y, x = abs(i.vU.x - .5) * 2.; float br = sin(y * 46. - uT * 2.6 + i.vX) * .5 + .5; br = lerp(br, sin(y * 17. + uT * 1.9 + i.vX * 2.3) * .5 + .5, .45);
                float a = pow(1. - y, 1.4) * (1. - x * x) * (.25 + .75 * smoothstep(.35, .7, br));
                return half4(i.vC * a, 1.);
            }
            ENDHLSL
        }
    }
}
