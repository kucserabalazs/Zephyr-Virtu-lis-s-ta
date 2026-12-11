# BALATON REGATTA 2.0 – FOLYTATÁS (munkajegyzet)

## Döntés (2026-12-11 00:43–00:50, Balázs)
- A működő webes VR vitorlásversenyt (Zephyr-Virtu-lis-s-ta, forras/vilag) EGY AZ EGYBEN Unity-be írjuk át.
- A munka a Max-előfizetéshez járó havi API-kreditből megy (Console: „API credit (Max)”, lejár 2026-12-31 11:47; fizetési mód nincs → túlköltés nem lehet).
- Kulcs: BALATONI_UDULES.hu/claude-kulcs.txt (az új, december 10-i kulcs).

## Mérés (00:50)
- Kredit az indulás előtt: 70,34 USD.
- Forrás: 39 fájl (01–04 alap, 34 versenyfájl 05*, 07-vezerlo) – a 34 versenyfájl 1 796 721 bájt = 1 047 295 token.
- Ár (Opus 5.5): 4 / 20 USD millió tokenenként (be/ki), kötegben fele.

## Felépítés
- Assets/BR2/Three/ – kompatibilitási réteg (three.js, Canvas 2D SkiaSharp-pal, WebAudio, séta-motor T/XRP, DOM-csonk), a játékkód a three.js koordinátáiban marad, az átváltás csak a rétegben.
- Assets/BR2/Game/ – a játék: minden JS-fájl a `public static partial class G` része, `Load_<kód>()` a fájlszintű utasításokkal.

## Menet (időpontok budapesti idő szerint)
1. 00:51–01:22 – a réteg szerződése (nyilvános felület): 2 + 1 hívás, 4,68 USD (az első félbeszakadt: a gondolkodás elvitte a keretet).
2. 01:27 – fő köteg elküldve: msgbatch_01HPMNdkvDjRPsVRdn8DDpHn – 61 kérés (8 réteg-modul + 53 játékdarab).
3. Következik: eredmény kibontása → BALATONI_UDULES.hu/BALATON_REGATTA_2.0/Assets, költség-összesítés, ellenőrzés.

## Eredmény (2026-12-11 01:56)
- Fő köteg (61 kérés): 0 hiba, 28,44 USD. Pótköteg (6 kérés, a félbeszakadt Core/Geometry/WebAudio részek): 2,48 USD. Szerződés: 4,68 USD.
- ÖSSZES KÖLTSÉG: 35,60 USD (réteg 11,15 + játék 19,76 + szerződés 4,68). Kredit utána kb. 34,74 USD.
- Kimenet: Assets/BR2/Three – 31 C# fájl (20 508 sor), Assets/BR2/Game – 53 C# fájl (22 824 sor) + 19 shader; 267 BR2-TODO jelölés (ahol nem 1:1).
- Javítva gépi úton: BAL_HB és BAL_CB adatsor (05i) változatlanul az eredetiből; a 05g kétszer jött, a második (érvényes) maradt.
- Fordítási próba (Unity nélkül, Roslyn): a Unity- és SkiaSharp-típusokon kívül 26 játéktípus hiányzik (UiBoard, VrBoat, VrBoatSt, VrMark, VrRival, HbHouse, XZ, Bus, FAM …) – a darabok párhuzamosan készültek, ezeket egyeztetni kell; + 4 egyéb hiba (WebAudioNodes: WA; 05bz: irisTexture; 05r: _p kétszer).
- KÖVETKEZŐ LÉPÉS (Balázs döntése): 1) típus-egyeztetés (egy menet a krediből), 2) Unity-projekt a Mac-en (Unity 6.6, URP, OpenXR, XR Hands, SkiaSharp), fordítás és hibajavítás, 3) első próba a Quest 2-n.

## Eszközök
- tools/: a futtató szkriptek (api.py, koteg.py, koteg2.py, osszerak.py, darabol.py), SZABALYOK.md, szerzodes.md, terkep.md, koltseg.jsonl. A kulcs NINCS bennük (a claude-kulcs.txt-ből olvasnak).

## Összehangolás (2026-12-11 02:07–02:37, Balázs: „mehet”)
- Kiindulás: a játék a réteg szerződése ellen fordítva 3429 hiba (a darabok ugyanazt az objektumot más-más osztálynévvel írták le).
- Lépések: közös típusfájl (G_Tipusok.cs, 0,89 USD) → hiányzó tagok (G_VrrState.cs: a VRR versenyállapot saját osztálya, a VrBoat leszármazottja; 0,50 USD) → gépi egyesítés (egyesit.py: VrPt=VrXZ/XZ/HbPos/VrMark, VrBoat=VrBoatSt/VrBoatState/VrRival, Board=UiBoard, VrCourse=VrCourseC/VrCourseDef, PanelApi, HudApi, ModeHooks, Venue) → JsObj→beállítás-osztály híd (Three/JsObjConv.cs) → 1. javító köteg (45 fájl, 373 folt, 5,47 USD) → 2. kör (12 fájl, 24 folt, 1,40 USD) → 2 kézi javítás.
- EREDMÉNY: a játékkód (53 + 2 fájl) a réteg szerződése ellen 0 HIBÁVAL FORDUL (Roslyn, Unity nélkül). Pótolva kézzel: Three/WebAudioWA.cs.
- Mentések a felhőben: Game_mentes_tagegyeztetes_utan, Game_mentes_javitas1_elott.
- ÖSSZES KREDIT-KÖLTSÉG eddig: 43,84 USD (kredit maradék kb. 26,50 USD).
- MÉG NINCS ELLENŐRIZVE: a réteg megvalósítása (Three/*.cs) Unity és SkiaSharp nélkül nem fordítható itt – ez a Mac-en, a Unity-ben derül ki.
- KÖVETKEZŐ (Balázs döntése): Unity 6.6 projekt a Mac-en (URP, OpenXR + Meta, XR Hands, SkiaSharp), fordítás, hibajavítás, első indítás.
