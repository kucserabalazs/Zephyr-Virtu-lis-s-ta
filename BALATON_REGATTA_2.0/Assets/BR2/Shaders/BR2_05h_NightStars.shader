// FILE: Assets/BR2/Shaders/BR2_05h_NightStars.shader
// 05h – csillagok: a gl_PointSize/gl_PointCoord helyett geometria-shader négyzet-sprite (képpontméret azonos).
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
            #pragma require geometry
            #pragma vertex vert
            #pragma geometry geom
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uT, uPx;
            struct A { float4 pos : POSITION; float4 color : COLOR; float2 szph : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float3 vC : TEXCOORD0; float vA : TEXCOORD1; float ps : TEXCOORD2; float2 pc : TEXCOORD3; UNITY_VERTEX_OUTPUT_STEREO };
            // BR2-TODO: a réteg az "sz"/"ph" attribútumot TEXCOORD0.x/.y-ba teszi (név szerinti egyedi attribútum-leképezés).
            float gmod(float x, float y){ return x - y * floor(x / y); }
            V vert(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float sz = i.szph.x, ph = i.szph.y; o.vC = i.color.rgb;
                float tw = .86 + .14 * sin(uT * (2. + gmod(ph, 3.)) + ph) * sin(uT * 1.3 + ph * 1.7); float3 dn = normalize(i.pos.xyz); o.vA = tw * smoothstep(.0, .12, dn.y);
                o.cs = TransformObjectToHClip(i.pos.xyz);
                #if UNITY_REVERSED_Z
                o.cs.z = o.cs.w * .0001;
                #else
                o.cs.z = o.cs.w * .9999;
                #endif
                o.ps = max(1., sz * uPx); o.pc = 0; return o; }
            [maxvertexcount(4)]
            void geom(point V p[1], inout TriangleStream<V> s){
                float2 h = p[0].ps / _ScreenParams.xy * p[0].cs.w;
                float2 c[4] = { float2(-1,-1), float2(1,-1), float2(-1,1), float2(1,1) };
                [unroll] for (int k = 0; k < 4; k++){ V o = p[0]; UNITY_TRANSFER_VERTEX_OUTPUT_STEREO(p[0], o); o.cs.xy += c[k] * h; o.pc = c[k] * .5 + .5; s.Append(o); }
            }
            half4 frag(V i) : SV_Target { float2 q = i.pc - .5; float r = length(q); float a = smoothstep(.5, .15, r); return half4(i.vC * a * i.vA * 1.6, 1.); }
            ENDHLSL
        }
    }
}
