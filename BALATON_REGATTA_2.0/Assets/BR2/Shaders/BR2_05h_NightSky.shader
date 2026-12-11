// FILE: Assets/BR2/Shaders/BR2_05h_NightSky.shader
// 05h – éjszakai ég (a GLSL-ből átírva). A háló z-je a Unity-oldalon tükrözött: itt visszafordítjuk three.js-koordinátára.
Shader "BR2/05h/NightSky"
{
    Properties { uMoon ("uMoon", Vector) = (0,0.24,-0.97,0) uAx ("uAx", Float) = 0 uTw ("uTw", Float) = 0 uTwA ("uTwA", Float) = 4.45 }
    SubShader
    {
        Tags { "RenderType"="Opaque" "Queue"="Geometry+1" "RenderPipeline"="UniversalPipeline" }
        Pass
        {
            Cull Front ZWrite Off ZTest LEqual
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma multi_compile_instancing
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"
            float3 uMoon; float uAx, uTw, uTwA;
            struct A { float4 pos : POSITION; UNITY_VERTEX_INPUT_INSTANCE_ID };
            struct V { float4 cs : SV_POSITION; float3 vD : TEXCOORD0; UNITY_VERTEX_OUTPUT_STEREO };
            V vert(A i){ V o; UNITY_SETUP_INSTANCE_ID(i); UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(o);
                o.vD = normalize(float3(i.pos.x, i.pos.y, -i.pos.z)); o.cs = TransformObjectToHClip(i.pos.xyz);
                #if UNITY_REVERSED_Z
                o.cs.z = 0;
                #else
                o.cs.z = o.cs.w;
                #endif
                return o; }
            float h3(float3 p){ return frac(sin(dot(p, float3(127.1, 311.7, 74.7))) * 43758.5453); }
            float n3(float3 p){ float3 i = floor(p), f = frac(p); f = f * f * (3. - 2. * f); return lerp(lerp(lerp(h3(i), h3(i + float3(1,0,0)), f.x), lerp(h3(i + float3(0,1,0)), h3(i + float3(1,1,0)), f.x), f.y), lerp(lerp(h3(i + float3(0,0,1)), h3(i + float3(1,0,1)), f.x), lerp(h3(i + float3(0,1,1)), h3(i + float3(1,1,1)), f.x), f.y), f.z); }
            half4 frag(V i) : SV_Target {
                float3 d = normalize(i.vD); float el = d.y;
                float3 zen = float3(.008, .016, .045), hor = float3(.035, .055, .11), col = lerp(hor, zen, pow(clamp(el, 0., 1.), .45));
                float az = atan2(d.x, -d.z), toShore = .5 + .5 * cos(az - uAx); col += float3(.16, .09, .035) * exp(-max(el, 0.) * 22.) * (.35 + .65 * toShore);   /* a parti települések fénye a horizonton */
                float m = max(dot(d, uMoon), 0.); col += float3(.55, .62, .78) * (pow(m, 60.) * .35 + pow(m, 8.) * .07);   /* a hold udvara */
                float3 gal = normalize(float3(.42, .55, -.72)); float band = exp(-pow(dot(d, gal) * 5.2, 2.)); float cl = n3(d * 7.) * .6 + n3(d * 19.) * .4;
                col += float3(.20, .21, .27) * band * smoothstep(.25, .9, cl) * smoothstep(0., .25, el) * .32;   /* Tejút (halványabb, holdfényes éjszakán) */
                /* 2026-11-15: alkonyat (Kékszalag, 05zc): a nap épp lement – nyugaton narancs-rózsaszín derengés, fölötte mélykék */
                if (uTw > 0.) { float sw = .5 + .5 * cos(az - uTwA); float3 tw = lerp(float3(.62, .30, .18) * (.35 + .65 * sw * sw), float3(.10, .16, .36), smoothstep(0., .5, el)); tw = lerp(tw, float3(.03, .06, .17), smoothstep(.35, 1., el)); col = lerp(col, tw, uTw * (1. - .35 * smoothstep(.6, 1., el))); }
                if (el < 0.) col = lerp(hor * .8, float3(.01, .02, .035), clamp(-el * 5., 0., 1.));
                return half4(col, 1.); // lineáris kimenet (URP végzi az sRGB-t, mint a colorspace_fragment)
            }
            ENDHLSL
        }
    }
}
