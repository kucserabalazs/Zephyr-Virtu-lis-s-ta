# BALATON REGATTA 2.0 – ÁTÍRÁSI SZABÁLYOK (minden munkadarabra érvényes)

## A feladat
A „VR Zephyr Games” böngészős VR vitorlásversenyét (JavaScript + three.js r16x + WebXR, Meta Quest 2/3) EGY AZ EGYBEN át kell írni Unity-be.
A tulajdonos kérése szó szerint: „pontosan ezt akarom ott látni, épp így, ahogy most megy”. Ugyanaz a látvány, ugyanazok a számok, ugyanaz a viselkedés.
Cél: Unity 6.6 (6000.6.x), URP, C# 9 (Unity-kompatibilis: nincs `record struct`, nincs file-scoped namespace, nincs `required`), OpenXR + Meta Quest feature, XR Hands csomag (com.unity.xr.hands) a kézkövetéshez, Android ARM64 (Quest 2 és Quest 3).
Fizetős csomag, fizetős szolgáltatás TILOS. Ingyenes, nyílt forráskódú függőség megengedett (pl. SkiaSharp – MIT).

## A felépítés (KÖTELEZŐ)
1. **Kompatibilitási réteg** (`Assets/BR2/Three/`, névtér `Zephyr.BR2.Three`): a játékkód által használt three.js-, Canvas 2D-, WebAudio-, DOM/böngésző- és a „séta-motor” (T = window.ZephyrTour) felületet utánozza C#-ban, Unity fölött. A játékkód így szinte sorról sorra átírható.
   - `public static class THREE` – benne beágyazott osztályok, hogy a kód szó szerint így nézzen ki: `new THREE.BoxGeometry(1, 2, 3)`, `THREE.DoubleSide`, `new THREE.Vector3(x, y, z)`.
   - **Koordináták:** a játékkód VÁLTOZATLANUL a three.js jobbsodrású rendszerében számol (x kelet, y fel, z dél; ugyanazok a számok). A réteg végzi az átváltást a Unity balsodrású rendszerébe (z tükrözése, a forgatások és a háromszög-körüljárás ennek megfelelő átalakítása) – kizárólag a rétegben, egyetlen helyen.
   - A geometriák a three.js saját algoritmusát követik (ugyanaz a csúcssorrend, UV, normál, paraméter-alapértékek), hogy a látvány azonos legyen.
   - Anyagok: MeshStandard/Physical → URP Lit (roughness → 1-smoothness, metalness, emissive, map, transparent/opacity, side, depthWrite, vertexColors); MeshBasic/Sprite → URP Unlit; ShaderMaterial → saját URP shader (.shader fájl, HLSL), a GLSL-ből hűen átírva.
   - Canvas 2D (`document.createElement("canvas").getContext("2d")`) → `Canvas2D` osztály SkiaSharp fölött, ugyanazokkal a tagnevekkel (camelCase marad: `g.fillStyle = "#8a6a4a"; g.fillRect(...); g.font = "900 120px Arial"`), CSS-színek és CSS-font szöveg értelmezésével; `CanvasTexture` → Texture2D.
   - WebAudio (`T.ac` AudioContext, oszcillátor, erősítő, szűrő, zajpuffer, paraméter-időzítés) → saját szintetizátor Unity `OnAudioFilterRead` fölött, ugyanazzal az API-val.
   - `localStorage` → PlayerPrefs; `setTimeout/setInterval` → a réteg ütemezője; `fetch` → UnityWebRequest; `speechSynthesis` → csonk (később saját hang); `performance.now()`, `Math.*` (C#-ban `JsMath` vagy `Mathf`/`Math` megfelelő), `console.warn/log` → Debug.
   - **T (séta-motor)** → `Tour` osztály: inVR, xr (XRP: src, ray, hov, press, drag, extra halmaz, pulse, pinch, stick), sceneEl, rig, cam, camObj, camYaw, headPos(), headY(), ac, outBus, busMute, noiseBuf, xrForget, setBusy, go, sky, sky2, spots, current, xrRaf, vrPanel, cx, cz, r0, r1, NR, NA. Az interakciós szerződést (userData.xr = { hover, click, down, up, drag, move }) pontosan úgy kell hívni, ahogy a séta-motor hívja (lásd a mellékelt kódrészletet).
2. **Játékkód** (`Assets/BR2/Game/`, névtér `Zephyr.BR2.Game`): a böngészős játékban MINDEN fájl egyetlen közös függvény-hatókörben fut (01-mag.js nyit egy IIFE-t, 07-vezerlo.js zárja). Ezért:
   - minden JS-fájl → `public static partial class G` egy része, külön .cs fájlban (pl. `05t-rajt.js` → `Assets/BR2/Game/G_05t_rajt.cs`). A fájl legfelső szintű `const/let/var` nevei statikus mezők, a függvényei statikus metódusok – így a fájlok közti hívások minősítés nélkül működnek, mint a JS-ben.
   - a fájl legfelső szintű végrehajtható utasításai (amik nem deklarációk) a fájl sorrendjében egy `static void Load_<fájlkód>()` metódusba kerülnek (pl. `Load_05t()`); ha a fájl több darabban érkezik, `Load_05t_1()`, `Load_05t_2()` …, és a `Load_05t()` hívja őket sorban.
   - `using static Zephyr.BR2.Three.Js;` és `using Zephyr.BR2.Three;` minden játékfájl elején (a réteg segédfüggvényei: clamp, lerp stb. a 01-mag.js-ben vannak – azok a játékkód részei).
3. **Típusok:** ahol a JS-objektum alakja egyértelmű, saját C# osztály (a fájl végén, beágyazott osztályként a G-ben, `public sealed class`), mezőnevek a JS-névvel azonosak. Ahol tényleg dinamikus (tetszőleges kulcsok, userData), `JsObj` (a réteg dinamikus szótára: `o["kulcs"]`, `o.Get<T>("kulcs")`) vagy `Dictionary`. `userData` → `JsObj`. Függvényértékek → `Action`/`Func`.
4. **Minden szám, szöveg, szín, magyar felirat és megjegyzés MARAD.** A magyar megjegyzéseket meg kell tartani (a fejléc-megjegyzést is). Semmit nem szabad kihagyni, egyszerűsíteni, „javítani” vagy kitalálni. Ha valami Unity-ben nem oldható meg 1:1, akkor is írd át a lehető legközelebb, és tegyél mellé `// BR2-TODO: …` megjegyzést magyarul, hogy mi tér el.
5. Böngészős 2D-felület (DOM-elemek, HTML-menü, e-mailes fiók): a réteg `Dom` csonkján keresztül, hívásonként `// BR2-TODO (2D felület)` jelöléssel – a VR-es (3D-ben rajzolt) felületek a fontosak.
6. Hibakezelés: a JS `try { … } catch (e) {}` mintát `try { … } catch (Exception) { }` formában meg kell tartani.

## Kimenet formája (szigorú)
- Csak C# (és ha kell, .shader) fájlok, mindegyik külön kódblokkban, a blokk ELSŐ sora: `// FILE: Assets/BR2/...` (teljes út).
- Semmi magyarázó szöveg a kódblokkokon kívül, legfeljebb egy rövid magyar sor a legvégén: `// MEGJEGYZÉS: …`.
- A kód legyen fordítható: minden metódus teljes, nincs „…”, nincs kihagyott rész, nincs „ugyanaz, mint fent”.
