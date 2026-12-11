// FILE: Assets/BR2/Shaders/BR2_05h_NightRefl.shader
// 05h – tükörcsíkok a vízen (a víz után, a hajók előtt; mélységteszt nélkül).
Shader "BR2/05h/NightRefl"
{
    Properties { uT ("uT", Float) = 0 }
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend One One ZWrite Off ZTest Always Cull Off
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uT;
            struct A { float4 pos : POSITION; float4 color : COLOR; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float3 vC : TEXCOORD0; float2 vU : TEXCOORD1; float vX : TEXCOORD2; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vC = i.color.rgb; o.vU = i.uv; o.vX = i.pos.x * .01 + (-i.pos.z) * .013; // three.js-z
                o.cs = TransformObjectToHClip(i.pos.xyz); return o; }
            half4 frag(V i) : SV_Target { float y = i.vU.y; float x = abs(i.vU.x - .5) * 2.; float br = sin(y * 60. - uT * 3. + i.vX) * .5 + .5; br = lerp(br, sin(y * 23. + uT * 1.7 + i.vX * 3.) * .5 + .5, .5); float a = (1. - y) * (1. - x * x) * (.35 + .65 * step(.45, br)); return half4(i.vC * a * .25, 1.); }
            ENDHLSL
        }
    }
}
