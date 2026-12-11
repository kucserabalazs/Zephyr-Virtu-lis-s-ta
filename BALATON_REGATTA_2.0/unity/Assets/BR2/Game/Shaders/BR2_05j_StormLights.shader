// FILE: Assets/BR2/Game/Shaders/BR2_05j_StormLights.shader
// BALATON REGATTA 2.0 – 05j: a viharjelző lámpák villogó pontjai (a ShaderMaterial GLSL-éből hűen átírva).
// BR2-TODO: a réteg a THREE.Points csúcsait négyszögekre bontja: TEXCOORD0 = sarok (−0.5..0.5), TEXCOORD1.x = bas, TEXCOORD2.x = sz.
Shader "BR2/05j/StormLights"
{
    Properties
    {
        uT ("uT", Float) = 0
        uPer ("uPer", Vector) = (0,0,0,0)
        uDay ("uDay", Float) = 1
        uPx ("uPx", Float) = 1
    }
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Blend One One
        ZWrite Off
        Cull Off
        Pass
        {
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            float uT, uDay, uPx;
            float4 uPer;

            struct Attributes { float3 positionOS : POSITION; float2 corner : TEXCOORD0; float2 bas : TEXCOORD1; float2 sz : TEXCOORD2; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Varyings { float4 positionCS : SV_POSITION; float2 pc : TEXCOORD0; float vA : TEXCOORD1; UNITY_VERTEX_OUTPUT_STEREO };

            Varyings vert(Attributes v)
            {
                Varyings o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float bas = v.bas.x;
                float per = bas < .5 ? uPer.x : (bas < 1.5 ? uPer.y : uPer.z);
                float on = 0.;
                if (per > 0.) { float ph = frac(uT / per); on = step(ph, .34) * (.7 + .3 * smoothstep(0., .06, ph)); }
                o.vA = on;
                float4 p = TransformObjectToHClip(v.positionOS);
                float size = v.sz.x * uPx * lerp(3.2, 2.2, uDay) * (on > 0. ? 1. : 0.);
                p.xy += v.corner * size * 2.0 / _ScreenParams.xy * p.w;
                o.positionCS = p;
                o.pc = v.corner + .5;
                return o;
            }

            half4 frag(Varyings i) : SV_Target
            {
                float r = length(i.pc - .5);
                float a = smoothstep(.5, 0., r); a *= a;
                float3 c = float3(1., .78, .12) * (a * 1.4 + smoothstep(.14, 0., r) * 2.) * i.vA * lerp(1., 1.6, uDay);
                return half4(c, 1.);
            }
            ENDHLSL
        }
    }
}
