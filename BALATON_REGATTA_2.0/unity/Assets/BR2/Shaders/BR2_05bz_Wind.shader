// FILE: Assets/BR2/Shaders/BR2_05bz_Wind.shader
// BALATON REGATTA 2.0 – a 05bz-csalad.js windify() GLSL-patchének kézi HLSL-átirata (URP Lit + szél-elmozdulás).
// uKind: 0 = haj (aT, aPhase, aLen → TEXCOORD1.xyz), 1 = ruha (aSway → TEXCOORD1.x).
// A számítás three.js-koordinátában (z tükrözve) történik, mint az eredetiben, az elmozdulás visszatükrözve kerül a Unity-világba.
// BR2-TODO: MeshPhysical sheen/clearcoat nincs; a réteg attribútum-csatorna kiosztását ellenőrizni kell.
Shader "BR2/05bz/Wind"
{
    Properties
    {
        _BaseColor ("Color", Color) = (1,1,1,1)
        _Smoothness ("Smoothness", Range(0,1)) = 0.5
        _Metallic ("Metallic", Range(0,1)) = 0
        _Cull ("Cull", Float) = 2
        uKind ("uKind", Float) = 0
        uTime ("uTime", Float) = 0
        uWindDir ("uWindDir", Vector) = (1,0,0.35,0)
        uWindStr ("uWindStr", Float) = 0.45
        uGust ("uGust", Float) = 0
        uAmp ("uAmp", Float) = 1
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" "RenderPipeline"="UniversalPipeline" "Queue"="Geometry" }

        HLSLINCLUDE
        #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
        CBUFFER_START(UnityPerMaterial)
            float4 _BaseColor; float _Smoothness; float _Metallic; float _Cull;
            float uKind; float uTime; float4 uWindDir; float uWindStr; float uGust; float uAmp;
        CBUFFER_END

        float hsh(float n){ return frac(sin(n)*43758.5453123); }
        float vnoise(float3 x){
            float3 p=floor(x); float3 f=frac(x); f=f*f*(3.0-2.0*f);
            float n=p.x+p.y*57.0+113.0*p.z;
            return lerp(lerp(lerp(hsh(n+0.0),hsh(n+1.0),f.x),lerp(hsh(n+57.0),hsh(n+58.0),f.x),f.y),
                        lerp(lerp(hsh(n+113.0),hsh(n+114.0),f.x),lerp(hsh(n+170.0),hsh(n+171.0),f.x),f.y),f.z);
        }

        // Unity-világpozíció → elmozdulás Unity-világban
        float3 WindDisp(float3 wpU, float4 a)
        {
            float3 wp0 = float3(wpU.x, wpU.y, -wpU.z); // three.js-koordináta
            float3 wd = uWindDir.xyz;
            float3 worldDisp;
            if (uKind < 0.5)
            {
                float aT = a.x, aPhase = a.y, aLen = a.z;
                float w = aT*aT*(0.6+0.4*aT);
                float spd = 1.6 + 2.2*uWindStr;
                float n1 = vnoise(float3(wp0.x*3.0 - uTime*spd, wp0.y*2.0, aPhase*7.0 + uTime*0.7));
                float n2 = vnoise(float3(aPhase*13.0, uTime*(2.4+uWindStr*3.0), aT*3.0));
                float flutter = (n2-0.5)*2.0;
                float gust = 0.55 + 0.9*uGust;
                float3 side = normalize(cross(wd, float3(0.0,1.0,0.0)) + 1e-4);
                float3 d = wd * (uWindStr*gust*(0.55+0.6*n1)) + side*flutter*(0.18+0.5*uWindStr) + float3(0.0, flutter*0.12*uWindStr + 0.08*uWindStr*gust, 0.0);
                d += float3(sin(uTime*1.3+aPhase*6.28), 0.0, cos(uTime*1.1+aPhase*5.0))*0.05;
                worldDisp = d * w * min(aLen, 0.5) * 0.16 * uAmp;
            }
            else
            {
                float aSway = a.x;
                float w = aSway*aSway;
                float n1 = vnoise(float3(wp0.x*4.0 - uTime*(1.2+uWindStr*2.0), wp0.y*3.0, wp0.z*4.0 + uTime*0.6));
                float n2 = vnoise(float3(wp0.x*9.0, wp0.y*7.0 - uTime*3.0, wp0.z*9.0));
                float gust = 0.5 + 0.9*uGust;
                worldDisp = (wd*(uWindStr*gust*(0.35+0.65*n1)) + float3(0.0,(n2-0.5)*0.25*uWindStr,0.0) + normalize(cross(wd,float3(0,1,0))+1e-4)*(n2-0.5)*0.35*uWindStr) * w * 0.09 * uAmp;
            }
            return float3(worldDisp.x, worldDisp.y, -worldDisp.z);
        }
        ENDHLSL

        Pass
        {
            Name "ForwardLit"
            Tags { "LightMode"="UniversalForward" }
            Cull [_Cull]
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile _ _MAIN_LIGHT_SHADOWS _MAIN_LIGHT_SHADOWS_CASCADE _MAIN_LIGHT_SHADOWS_SCREEN
            #pragma multi_compile _ _ADDITIONAL_LIGHTS_VERTEX _ADDITIONAL_LIGHTS
            #pragma multi_compile_fragment _ _SHADOWS_SOFT
            #pragma multi_compile_fog
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Lighting.hlsl"

            struct Attr { float4 positionOS:POSITION; float3 normalOS:NORMAL; float4 uv1:TEXCOORD1; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct Vary { float4 positionCS:SV_POSITION; float3 positionWS:TEXCOORD0; float3 normalWS:TEXCOORD1; float fog:TEXCOORD2; UNITY_VERTEX_OUTPUT_STEREO };

            Vary vert(Attr i)
            {
                Vary o;
                UNITY_SETUP_INSTANCE_ID(i);
                UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                float3 ws = TransformObjectToWorld(i.positionOS.xyz);
                ws += WindDisp(ws, i.uv1);
                o.positionWS = ws;
                o.normalWS = TransformObjectToWorldNormal(i.normalOS);
                o.positionCS = TransformWorldToHClip(ws);
                o.fog = ComputeFogFactor(o.positionCS.z);
                return o;
            }

            half4 frag(Vary i, bool ff : SV_IsFrontFace) : SV_Target
            {
                float3 n = normalize(i.normalWS); n = ff ? n : -n;
                InputData d = (InputData)0;
                d.positionWS = i.positionWS;
                d.normalWS = n;
                d.viewDirectionWS = GetWorldSpaceNormalizeViewDir(i.positionWS);
                d.shadowCoord = TransformWorldToShadowCoord(i.positionWS);
                d.fogCoord = i.fog;
                d.bakedGI = SampleSH(n);
                d.normalizedScreenSpaceUV = GetNormalizedScreenSpaceUV(i.positionCS);
                d.shadowMask = half4(1,1,1,1);
                SurfaceData s = (SurfaceData)0;
                s.albedo = _BaseColor.rgb; s.alpha = 1; s.metallic = _Metallic; s.smoothness = _Smoothness; s.occlusion = 1;
                half4 c = UniversalFragmentPBR(d, s);
                c.rgb = MixFog(c.rgb, i.fog);
                return c;
            }
            ENDHLSL
        }

        Pass
        {
            Name "ShadowCaster"
            Tags { "LightMode"="ShadowCaster" }
            ZWrite On ColorMask 0 Cull [_Cull]
            HLSLPROGRAM
            #pragma vertex sv
            #pragma fragment sf
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Shadows.hlsl"
            float3 _LightDirection;
            struct SA { float4 positionOS:POSITION; float3 normalOS:NORMAL; float4 uv1:TEXCOORD1; };
            float4 sv(SA i) : SV_POSITION
            {
                float3 ws = TransformObjectToWorld(i.positionOS.xyz);
                ws += WindDisp(ws, i.uv1);
                float3 nw = TransformObjectToWorldNormal(i.normalOS);
                float4 cs = TransformWorldToHClip(ApplyShadowBias(ws, nw, _LightDirection));
            #if UNITY_REVERSED_Z
                cs.z = min(cs.z, UNITY_NEAR_CLIP_VALUE);
            #else
                cs.z = max(cs.z, UNITY_NEAR_CLIP_VALUE);
            #endif
                return cs;
            }
            half4 sf() : SV_Target { return 0; }
            ENDHLSL
        }

        Pass
        {
            Name "DepthOnly"
            Tags { "LightMode"="DepthOnly" }
            ZWrite On ColorMask R Cull [_Cull]
            HLSLPROGRAM
            #pragma vertex dv
            #pragma fragment df
            struct DA { float4 positionOS:POSITION; float4 uv1:TEXCOORD1; };
            float4 dv(DA i) : SV_POSITION
            {
                float3 ws = TransformObjectToWorld(i.positionOS.xyz);
                ws += WindDisp(ws, i.uv1);
                return TransformWorldToHClip(ws);
            }
            half4 df() : SV_Target { return 0; }
            ENDHLSL
        }
    }
}
