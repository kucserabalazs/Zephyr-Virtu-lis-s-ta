// FILE: Assets/BR2/Game/Shaders/BR2_05za_StormBand.shader
// 05za – zivatarcellák sávja. BR2-TODO: az "ae" attribútum a réteg szerint a TEXCOORD1 csatornán érkezik.
Shader "BR2/05za/StormBand"
{
    Properties { uN ("uN", 2D) = "white" {} uSt ("uSt", 2D) = "black" {} }
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend SrcAlpha OneMinusSrcAlpha
            ZWrite Off
            Cull Off
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            TEXTURE2D(uN); SAMPLER(sampler_uN);
            TEXTURE2D(uSt); SAMPLER(sampler_uSt);
            float uT, uSheet, uMk, uRain; float4 uFP[4];
            struct A { float4 positionOS : POSITION; float2 ae : TEXCOORD1; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 pos : SV_POSITION; float2 vAE : TEXCOORD0; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i)
            {
                V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vAE = i.ae;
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
                float a = i.vAE.x, e = i.vAE.y; float2 uv = float2((a + .75) / 1.5, (e + .034907) / .802851);
                float2 wq = (SAMPLE_TEXTURE2D(uN, sampler_uN, float2(a * 2.2, e * 2.2 - uT * .0045)).rg - .5) * float2(.006, .012) + (SAMPLE_TEXTURE2D(uN, sampler_uN, float2(a * 7.5 + uT * .0011, e * 7.5 - uT * .011)).ba - .5) * float2(.0022, .0045);
                float4 c = SAMPLE_TEXTURE2D(uSt, sampler_uSt, uv + wq); float rn = SAMPLE_TEXTURE2D(uSt, sampler_uSt, uv + float2(wq.x * .3, -uT * .004)).b * uRain;
                float al = max(c.a, rn * .5); if (al < .01) discard;
                /* villámfény a felhő belsejében: legfeljebb négy fénypont (a csapás helye és a lepedővillámok), a vastagabb részeken erősebb */
                float glow = 0.; for (int k = 0; k < 4; k++) { float4 F = uFP[k]; float2 dv = float2(a - F.x, (e - F.y) * 1.25) / F.z; glow += F.w * exp(-dot(dv, dv)); }
                float3 col = float3(.005, .0065, .011) + float3(.2, .22, .29) * c.r * c.r * uMk;
                col = lerp(col, float3(.016, .019, .028), rn * .5 * (1. - c.a));
                col += float3(.74, .79, 1.) * (glow * (.2 + 1.1 * c.g) * (.6 + .8 * c.r) + uSheet * (.04 + .25 * c.g) * c.a + glow * rn * .3);
                return half4(col, al);
            }
            ENDHLSL
        }
    }
}
