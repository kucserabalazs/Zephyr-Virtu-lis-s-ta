// FILE: Assets/BR2/Shaders/BR2_05h_NightStars.shader
// 05h – csillagok. A réteg a pontfelhőt négyszögekre bontja: TEXCOORD0 = sarok (−0,5..0,5), TEXCOORD1.x = sz, TEXCOORD2.x = ph.
// (2026-12-15: geometria-shader helyett csúcs-szakaszban széttolt négyszög – Metalon és a Questen is fut.)
Shader "BR2/05h/NightStars"
{
    Properties { uT ("uT", Float) = 0 uPx ("uPx", Float) = 1 }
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
            float uT, uPx;
            struct A { float4 pos : POSITION; float4 color : COLOR; float2 corner : TEXCOORD0; float4 sz : TEXCOORD1; float4 ph : TEXCOORD2; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float3 vC : TEXCOORD0; float vA : TEXCOORD1; float2 pc : TEXCOORD2; UNITY_VERTEX_OUTPUT_STEREO };
            float gmod(float x, float y){ return x - y * floor(x / y); }
            V vert(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float sz = i.sz.x, ph = i.ph.x; o.vC = i.color.rgb;
                float tw = .86 + .14 * sin(uT * (2. + gmod(ph, 3.)) + ph) * sin(uT * 1.3 + ph * 1.7); float3 dn = normalize(i.pos.xyz); o.vA = tw * smoothstep(.0, .12, dn.y);
                float4 cs = TransformObjectToHClip(i.pos.xyz);
                #if UNITY_REVERSED_Z
                cs.z = cs.w * .0001;
                #else
                cs.z = cs.w * .9999;
                #endif
                float ps = max(1., sz * uPx);
                cs.xy += i.corner * ps * 2. / _ScreenParams.xy * cs.w;
                o.cs = cs; o.pc = i.corner + .5; return o; }
            half4 frag(V i) : SV_Target { float2 q = i.pc - .5; float r = length(q); float a = smoothstep(.5, .15, r); return half4(i.vC * a * i.vA * 1.6, 1.); }
            ENDHLSL
        }
    }
}
