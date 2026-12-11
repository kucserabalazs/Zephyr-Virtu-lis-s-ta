// FILE: Assets/BR2/Game/Shaders/BR2_03_Wake.shader
// BALATON REGATTA 2.0 – 03-hajo.js makeWake ShaderMaterial, GLSL-ből hűen átírva (URP, áttetsző, mélységírás nélkül).
// BR2-TODO: az "alpha" csúcsattribútum a rétegben TEXCOORD1.x-be kerül; vP = position.xz a three.js-térben (Unity z tükrözve → -z).
Shader "BR2/03/Wake"
{
    Properties { uT ("uT", Float) = 0 }
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Blend SrcAlpha OneMinusSrcAlpha
        ZWrite Off
        Cull Back
        Pass
        {
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            CBUFFER_START(UnityPerMaterial)
            float uT;
            CBUFFER_END
            struct A { float4 pos : POSITION; float2 al : TEXCOORD1; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float vA : TEXCOORD0; float2 vP : TEXCOORD1; UNITY_VERTEX_OUTPUT_STEREO };
            float h(float2 p) { return frac(sin(dot(p, float2(12.9, 78.2))) * 43758.5); }
            V vert(A i)
            {
                V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vA = i.al.x; o.vP = float2(i.pos.x, -i.pos.z);
                o.cs = TransformObjectToHClip(i.pos.xyz);
                return o;
            }
            half4 frag(V i) : SV_Target
            {
                float n = h(floor(i.vP * 6.)) * .5 + .5;
                return half4(float3(.96, .98, .98), i.vA * n);
            }
            ENDHLSL
        }
    }
}
