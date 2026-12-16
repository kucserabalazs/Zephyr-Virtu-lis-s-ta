// FILE: Assets/BR2/Shaders/BR2_05h_NightShore.shader
// 05h – parti fények pontfelhője (villogással, viharjelzővel). Négyszögek: TEXCOORD0 = sarok, TEXCOORD1.x = sz, TEXCOORD2.xyz = fl.
// (2026-12-15: geometria-shader helyett csúcs-szakaszban széttolt négyszög.)
Shader "BR2/05h/NightShore"
{
    Properties { uT ("uT", Float) = 0 uPx ("uPx", Float) = 1 uStorm ("uStorm", Float) = 1.333 }
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend One One ZWrite Off ZTest LEqual Cull Off
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uT, uPx, uStorm;
            struct A { float4 pos : POSITION; float4 color : COLOR; float2 corner : TEXCOORD0; float4 sz : TEXCOORD1; float4 fl : TEXCOORD2; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float3 vC : TEXCOORD0; float vA : TEXCOORD1; float2 pc : TEXCOORD2; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 fl = i.fl.xyz; o.vC = i.color.rgb; float per = fl.x; if (per > 1.2 && per < 1.4) per = uStorm; float on = 1.;
                if (per > 0.) { float ph = frac((uT + fl.y) / per); on = step(ph, fl.z) * (.75 + .25 * smoothstep(0., .05, ph)); }
                if (fl.x > 1.2 && fl.x < 1.4 && uStorm <= 0.) on = 0.;
                o.vA = on * (.85 + .15 * sin(uT * 9. + i.pos.x));
                float4 cs = TransformObjectToHClip(i.pos.xyz); float ps = i.sz.x * uPx * 2.4 * (per > 0. ? 1.5 : 1.);
                cs.xy += i.corner * ps * 2. / _ScreenParams.xy * cs.w;
                o.cs = cs; o.pc = i.corner + .5; return o; }
            half4 frag(V i) : SV_Target { float r = length(i.pc - .5); float a = smoothstep(.5, .0, r); a = a * a; return half4(i.vC * (a * .5 + smoothstep(.14, .0, r) * 1.0) * i.vA * .8, 1.); }
            ENDHLSL
        }
    }
}
