// FILE: Assets/BR2/Shaders/BR2_05x_Spray.shader
// BALATON REGATTA 2.0 – 05x permet (GPU-részecskék, GLSL-ből átírva). BR2-TODO: a példány-attribútumokat (aP, aV, aS) a réteg
// StructuredBuffer-ként adja azonos néven (feltételezés); a példányindex unity_InstanceID (sztereó példányosításnál is).
Shader "BR2/05x/Spray"
{
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend SrcAlpha OneMinusSrcAlpha ZWrite Off Cull Off
            HLSLPROGRAM
            #pragma target 4.5
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float uT, uLight, uNight; float3 uWv, uSun;
            TEXTURE2D(uTex); SAMPLER(sampler_uTex);
            StructuredBuffer<float4> aP; StructuredBuffer<float4> aV; StructuredBuffer<float4> aS;
            struct Attributes { float4 positionOS : POSITION; float2 uv : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Varyings { float4 positionCS : SV_POSITION; float2 vUv : TEXCOORD0; float vA : TEXCOORD1; float vL : TEXCOORD2; float vK : TEXCOORD3; UNITY_VERTEX_OUTPUT_STEREO };
            Varyings vert(Attributes v)
            {
                Varyings o; UNITY_SETUP_INSTANCE_ID(v); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vUv = 0; o.vL = 1;
                #if defined(UNITY_INSTANCING_ENABLED) || defined(UNITY_STEREO_INSTANCING_ENABLED)
                uint id = unity_InstanceID;
                #else
                uint id = 0;
                #endif
                float4 P = aP[id], Vv = aV[id], Sz = aS[id];
                float age = uT - P.w, life = Vv.w, kind = Sz.z; o.vK = kind;
                if (life <= 0. || age < 0. || age > life) { o.positionCS = float4(2., 2., 2., 1.); o.vA = 0.; return o; }
                float tau = kind > .5 ? .22 : .7, tauY = kind > .5 ? .5 : 1.6, e = exp(-age / tau), ey = exp(-age / tauY);
                float3 v0 = Vv.xyz; float2 rel = v0.xz - uWv.xz;
                float3 p = P.xyz; p.xz += uWv.xz * age + rel * tau * (1. - e);
                p.y += (v0.y + 9.81 * tauY) * tauY * (1. - ey) - 9.81 * tauY * age;
                float3 vel = float3(uWv.x + rel.x * e, (v0.y + 9.81 * tauY) * ey - 9.81 * tauY, uWv.z + rel.y * e);
                if (p.y < -.25) { o.positionCS = float4(2., 2., 2., 1.); o.vA = 0.; return o; }
                float4 mv = mul(UNITY_MATRIX_V, mul(UNITY_MATRIX_M, float4(p.x, p.y, -p.z, 1.)));
                float3 vv = mul(UNITY_MATRIX_V, mul(UNITY_MATRIX_M, float4(vel.x, vel.y, -vel.z, 0.))).xyz;
                float sz = Sz.x * (1. + Sz.y * age), sp = length(vv.xy); float2 ax = sp > .01 ? vv.xy / sp : float2(0., 1.); float2 ay = float2(ax.y, -ax.x);
                float st = kind > .5 ? 1. : 1. + min(sp * .09, 1.6);
                mv.xy += ax * v.positionOS.y * sz * st + ay * v.positionOS.x * sz;
                o.positionCS = mul(UNITY_MATRIX_P, mv);
                float u = age / life; o.vA = smoothstep(0., .08, u) * (1. - smoothstep(.55, 1., u)) * smoothstep(-.25, .15, p.y) * Sz.w;
                o.vUv = float2(v.uv.x * .5 + (kind > .5 ? .5 : 0.), v.uv.y); o.vL = .78 + .32 * clamp(dot(normalize(-mv.xyz), uSun) * .5 + .5, 0., 1.);
                return o;
            }
            float4 frag(Varyings i) : SV_Target
            {
                float4 t = SAMPLE_TEXTURE2D(uTex, sampler_uTex, i.vUv); float a = t.a * i.vA; if (a < .01) discard;
                float3 c = lerp(float3(.86, .93, .97), float3(1., 1., 1.), t.r) * i.vL * uLight; return float4(c, a);
            }
            ENDHLSL
        }
    }
}
