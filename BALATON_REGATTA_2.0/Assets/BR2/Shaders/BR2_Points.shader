// FILE: Assets/BR2/Shaders/BR2_Points.shader
// THREE.PointsMaterial megfelelője. A réteg a pontokat négyszögekre bontja (TEXCOORD0 = sarok −0,5..0,5).
// size: képpontban (sizeAttenuation = false) vagy világméretben, a three.js képlete szerint: size * (képmagasság/2) / mélység.
Shader "BR2/Points"
{
    Properties
    {
        _BaseColor ("Color", Color) = (1,1,1,1)
        _BaseMap ("Map", 2D) = "white" {}
        _Size ("Size", Float) = 1
        _SizeAttenuation ("SizeAttenuation", Float) = 1
        _VertexColors ("VertexColors", Float) = 0
        _Cutoff ("Cutoff", Float) = 0
        _AlphaClip ("AlphaClip", Float) = 0
        [HideInInspector] _SrcBlend ("_SrcBlend", Float) = 1
        [HideInInspector] _DstBlend ("_DstBlend", Float) = 0
        [HideInInspector] _ZWrite ("_ZWrite", Float) = 1
        [HideInInspector] _ZTest ("_ZTest", Float) = 4
    }
    SubShader
    {
        Tags { "RenderType"="Transparent" "Queue"="Transparent" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Blend [_SrcBlend] [_DstBlend] ZWrite [_ZWrite] ZTest [_ZTest] Cull Off
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #pragma multi_compile_fog
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            TEXTURE2D(_BaseMap); SAMPLER(sampler_BaseMap);
            CBUFFER_START(UnityPerMaterial)
            float4 _BaseColor; float4 _BaseMap_ST; float _Size, _SizeAttenuation, _VertexColors, _Cutoff, _AlphaClip;
            CBUFFER_END
            struct A { float4 pos : POSITION; float4 color : COLOR; float2 corner : TEXCOORD0; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float4 col : COLOR; float2 pc : TEXCOORD0; float fog : TEXCOORD1; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 vp = TransformWorldToView(TransformObjectToWorld(i.pos.xyz));
                float4 cs = TransformWViewToHClip(vp);
                float px = _Size;
                if (_SizeAttenuation > .5) px = _Size * (_ScreenParams.y * .5) * UNITY_MATRIX_P[1][1] / max(1e-4, -vp.z);
                cs.xy += i.corner * px * 2. / _ScreenParams.xy * cs.w;
                o.cs = cs; o.pc = float2(i.corner.x + .5, .5 - i.corner.y);
                o.col = _VertexColors > .5 ? float4(i.color.rgb, 1) : float4(1,1,1,1);
                o.fog = ComputeFogFactor(cs.z); return o; }
            half4 frag(V i) : SV_Target {
                float4 t = SAMPLE_TEXTURE2D(_BaseMap, sampler_BaseMap, i.pc);
                float4 c = _BaseColor * i.col * t;
                if (_AlphaClip > .5) clip(c.a - _Cutoff);
                c.rgb = MixFog(c.rgb, i.fog);
                return c; }
            ENDHLSL
        }
    }
}
