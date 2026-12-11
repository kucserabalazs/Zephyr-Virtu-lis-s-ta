// FILE: Assets/BR2/Shaders/BR2_05h_NightShore.shader
// 05h – parti fények pontfelhője (villogással, viharjelzővel), geometria-shaderes pont-sprite.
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
            #pragma require geometry
            #pragma vertex vert
            #pragma geometry geom
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uT, uPx, uStorm;
            // BR2-TODO: "sz" → TEXCOORD0.x, "fl" → TEXCOORD1.xyz (a réteg név szerinti leképezése).
            struct A { float4 pos : POSITION; float4 color : COLOR; float2 sz : TEXCOORD0; float3 fl : TEXCOORD1; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float3 vC : TEXCOORD0; float vA : TEXCOORD1; float ps : TEXCOORD2; float2 pc : TEXCOORD3; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 fl = i.fl; o.vC = i.color.rgb; float per = fl.x; if (per > 1.2 && per < 1.4) per = uStorm; float on = 1.;
                if (per > 0.) { float ph = frac((uT + fl.y) / per); on = step(ph, fl.z) * (.75 + .25 * smoothstep(0., .05, ph)); if (per < 0.) on = 0.; }
                if (fl.x > 1.2 && fl.x < 1.4 && uStorm <= 0.) on = 0.;
                o.vA = on * (.85 + .15 * sin(uT * 9. + i.pos.x));
                o.cs = TransformObjectToHClip(i.pos.xyz); o.ps = i.sz.x * uPx * 2.4 * (per > 0. ? 1.5 : 1.); o.pc = 0; return o; }
            [maxvertexcount(4)]
            void geom(point V p[1], inout TriangleStream<V> s){
                float2 h = p[0].ps / _ScreenParams.xy * p[0].cs.w;
                float2 c[4] = { float2(-1,-1), float2(1,-1), float2(-1,1), float2(1,1) };
                [unroll] for (int k = 0; k < 4; k++){ V o = p[0]; UNITY_TRANSFER_VERTEX_OUTPUT_STEREO(p[0], o); o.cs.xy += c[k] * h; o.pc = c[k] * .5 + .5; s.Append(o); }
            }
            half4 frag(V i) : SV_Target { float r = length(i.pc - .5); float a = smoothstep(.5, .0, r); a = a * a; return half4(i.vC * (a * .5 + smoothstep(.14, .0, r) * 1.0) * i.vA * .8, 1.); }
            ENDHLSL
        }
    }
}
