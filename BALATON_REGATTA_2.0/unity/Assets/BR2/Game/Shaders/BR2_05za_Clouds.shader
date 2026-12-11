// FILE: Assets/BR2/Game/Shaders/BR2_05za_Clouds.shader
// 05za – holdfényes felhőréteg (a GLSL hű átirata; a pozíció a three.js-koordinátába tükrözve, z → −z)
Shader "BR2/05za/Clouds"
{
    Properties { uN ("uN", 2D) = "white" {} }
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend SrcAlpha OneMinusSrcAlpha
            ZWrite Off
            Cull Back
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            TEXTURE2D(uN); SAMPLER(sampler_uN);
            float3 uMoon, uFlD; float uCov, uAx, uFl, uDk; float2 uOff;
            struct A { float4 positionOS : POSITION; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 pos : SV_POSITION; float3 vD : TEXCOORD0; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i)
            {
                V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vD = normalize(i.positionOS.xyz * float3(1, 1, -1));
                o.pos = TransformObjectToHClip(i.positionOS.xyz);
                #if UNITY_REVERSED_Z
                o.pos.z = 0.0;
                #else
                o.pos.z = o.pos.w;
                #endif
                return o;
            }
            float cl(float2 p, float2 w) { return SAMPLE_TEXTURE2D(uN, sampler_uN, p * .23 + w).b * .62 + SAMPLE_TEXTURE2D(uN, sampler_uN, p * .61 - w * 1.7).r * .38; }
            half4 frag(V i) : SV_Target
            {
                float3 d = normalize(i.vD); if (d.y < -.005) discard;
                float h = d.y + .07; float2 p = d.xz / h * .3 + uOff;
                float2 w = (SAMPLE_TEXTURE2D(uN, sampler_uN, p * .09 + float2(.13, .71)).rg - .5) * .42;
                float n = cl(p, w), c = smoothstep(uCov, uCov + .26, n) * smoothstep(-.005, .07, d.y);
                if (c < .008) discard;
                float2 mo = normalize(uMoon.xz + 1e-4) * .05; float n2 = cl(p + mo, w);
                float lit = clamp((n - n2) * 7. + .3, 0., 1.), thin = 1. - c, md = max(dot(d, uMoon), 0.);
                float3 col = float3(.018, .023, .038) * uDk + float3(.24, .27, .34) * lit * .5 * uDk + float3(.5, .56, .68) * pow(md, 10.) * (.25 + thin * 1.3);
                float az = atan2(d.x, -d.z); col += float3(.09, .055, .022) * exp(-d.y * 10.) * (.35 + .65 * (.5 + .5 * cos(az - uAx)));
                float fd = max(dot(d, uFlD), 0.); col += float3(.72, .78, 1.) * uFl * (pow(fd, 14.) * 1.5 + .1) * (.35 + .65 * c);
                // colorspace_fragment: URP lineáris munkatérben az sRGB-átváltást a puffer végzi
                return half4(col, c * .95);
            }
            ENDHLSL
        }
    }
}
