// FILE: Assets/BR2/Shaders/BR2_05h_NavJib.shader
// 05h – a fock anyaga orrfény-színezéssel (a MeshStandard + onBeforeCompile patch megfelelője).
// BR2-TODO: egyszerűsített Lit (fő fény + SH környezet, árnyék nélkül); a teljes URP Lit + patch később.
Shader "BR2/05h/NavJib"
{
    Properties
    {
        _BaseMap ("Base", 2D) = "white" {} _BaseColor ("Color", Color) = (1,1,1,1)
        uNav ("uNav", Float) = 0 uY0 ("uY0", Float) = 0 uY1 ("uY1", Float) = 5 uXc ("uXc", Float) = 0 uR ("uR", Float) = 1 uTk ("uTk", Vector) = (0,0,0,0)
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" "Queue"="Geometry" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Tags { "LightMode"="UniversalForward" }
            Cull Off
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"
            TEXTURE2D(_BaseMap); SAMPLER(sampler_BaseMap);
            float4 _BaseMap_ST; float4 _BaseColor; float uNav, uY0, uY1, uXc, uR; float3 uTk;
            struct A { float4 pos : POSITION; float3 n : NORMAL; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float2 uv : TEXCOORD0; float3 nW : TEXCOORD1; float3 vNavP : TEXCOORD2; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vNavP = float3(i.pos.x, i.pos.y, -i.pos.z); // three.js helyi tér
                o.cs = TransformObjectToHClip(i.pos.xyz); o.uv = TRANSFORM_TEX(i.uv, _BaseMap); o.nW = TransformObjectToWorldNormal(i.n); return o; }
            half4 frag(V i, bool ff : SV_IsFrontFace) : SV_Target {
                float4 diffuseColor = SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.uv) * _BaseColor;
                float3 n = normalize(i.nW) * (ff ? 1 : -1); Light L = GetMainLight();
                float3 c = diffuseColor.rgb * (L.color * saturate(dot(n, L.direction)) + SampleSH(n));
                { float f = uNav * (1. - smoothstep(uR * .35, uR, distance(i.vNavP, uTk))); float sR = smoothstep(-.25, .25, i.vNavP.x - uXc); float3 nc = lerp(float3(.15, 1., .3), float3(1., .14, .08), sR); c += nc * f * (.18 + .55 * diffuseColor.rgb); }
                return half4(c, diffuseColor.a);
            }
            ENDHLSL
        }
    }
}
