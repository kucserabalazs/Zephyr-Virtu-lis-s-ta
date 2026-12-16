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

## Unity-projekt (2026-12-11 02:38–03:07, Balázs: „kezd el”)
- Helye: BALATONI_UDULES.hu/BALATON_REGATTA_2.0/unity (Unity 6.6 – 6000.6.9f1), a Unity Hubban hozzáadva és megnyitva.
- Alap a régi projektből MÁSOLVA (a régihez nem nyúltunk): ProjectSettings, Assets/XR, Assets/Settings (URP), Assets/Plugins (Android), Packages/manifest.json (+ com.unity.xr.hands 1.9.0; collab-proxy és glTFast nélkül).
- Csomagazonosító: com.kucserabalazs.balatonregatta2, név: „Balaton Regatta 2.0”, 2.0.0 – nem írja felül a régi játékot a szemüvegen.
- SkiaSharp (rajzvászon): github.com/ammariqais/SkiaForUnity (MIT) – Assets/SkiaSharp (macOS + Android arm64 natív könyvtárak).
- Híd: Assets/Editor/BR2/ZephyrBridge.cs (a régi másolata), Bridge/zb.sh, Bridge/hibak.sh (a Unity naplójából a fordítási hibák). Menük: BR2/1 Jelenet letrehozasa, BR2/2 Projekt beallitasa.
- Kézzel pótolt rétegrészek: WebAudioTimeline.cs (Bus, Ev, ParamTimeline), WebAudioGraph.cs (AudioGraph, Fft); javítás: GetInstanceID (Unity 6.6-ban elavult), a dynamic típus helyett ArmRec.
- EREDMÉNY: a Unity-ben 0 fordítási hiba (29 figyelmeztetés). Jelenet: Assets/Scenes/BR2.unity (XR Origin + fejkamera + BR2Main). Indítás: G.Boot() (Game/G_Boot.cs) – mind a 39 betöltés lefut, utána W.open("race").
- ELSŐ INDÍTÁS (szerkesztőben, szemüveg nélkül): a kikötő építésekor hiba – a Balaton partvonala (HV_SHORE) a böngészőben külön adatfájlból jön, ez még nincs átmásolva; a képeket (TextureLoader) sem találja.
- KÖVETKEZŐ: a webes játék külső adatainak és képeinek összeírása és átmásolása (StreamingAssets/BR2), utána újabb indítás, hibák sorban.
- Mentés: GitHub balaton-regatta-2.0 ág 72c91e0; Mac: BR2_unity_projekt_2026-12-11_0306.tgz.

## Első futó kép (2026-12-11 03:40–03:51, Balázs: „folytasd a munkát”)
- Átmásolva: a webes játék képei, leckehangjai, adatfájljai (weboldal/vr-zephyr-games/img, kepek, hang – 282 fájl, 32 MB) → unity/Assets/StreamingAssets/BR2/.
- Partvonal: HV_SHORE (06g-balaton-part.js, 683 pont) gépi úton → Game/G_HV_SHORE.cs, a G.Boot tölti be.
- Rendszerszintű javítás: a játék osztályai (283 db) a JsObj-ból származnak, és a JsObj o["x"] hozzáférése a valódi C#-mezőt éri el (Three/JsObj.cs) – így a JS-ben dinamikusan kezelt objektumok (userData, Object.assign) ugyanazok az objektumok maradnak. A beállítás-osztályok (CanvasTexOpt, LabelOpt, BtnStyle, BoardOpts, HullState, BalMapOpt) kivételek.
- További javítások: Dom querySelector nem talált elemre üres csonkot ad (2D-felület); (geometria, mátrix) párok a 05qa-ban (GeomPar, push-lapítás).
- EREDMÉNY: a próbafutásban 0 futási hiba; a kikötő felépül (móló, lámpafüzér, világítótorony, mentőöv, hajók). Kép: BR2_elso_kep_kikoto_2026-12-11_0350.jpg.
- LÁTHATÓ HIÁNYOK: a rajzvászonból készülő textúrák (deszka, víz, ég, feliratok) fehérek – a Canvas2D/SkiaSharp → textúra út ellenőrzendő; a víz egyszínű kék; fények.
- Próbaeszköz: Bridge/proba.sh (fordítás + próbafutás + egyedi futási hibák).
- Mentés: GitHub balaton-regatta-2.0 ág.

## ÁTADÁS – 2026-12-11 08:58 (Balázs: „állítsuk meg a munkát, csináljál meg minden mentést”)
### Miért állt meg
- A heti keret 84%-on (kedden nullázódik); a maradék kell két új weboldalra (meglévő oldalak részeiből összerakva – később beszéljük meg). A Regatta kedd után folytatódik.

### Hol tart a munka
- Unity-projekt: BALATONI_UDULES.hu/BALATON_REGATTA_2.0/unity (Unity 6.6, 6000.6.9f1), a Unity Hubban „unity …/BALATON_REGATTA_2.0/unity” néven. Jelenet: Assets/Scenes/BR2.unity. Fordítás: 0 hiba.
- Próbafutás (szerkesztőben): 0 futási hiba, a kikötő felépül (kép: BR2_elso_kep_kikoto_2026-12-11_0350.jpg).
- NYITOTT HIBA – fehér felületek: a 08:52-es mérés (Assets/BR2/BR2Diag.cs, hívás: Bridge/zb.sh method "BR2Diag.Vaszon") szerint a rajzvászon → textúra út JÓ (piros vászon → piros textúra), de a jelenetben 0 renderelő anyagán van _BaseMap-textúra. Gyanú: a textúra nem kerül rá az anyagra (ThreeMaterial.Unity.cs SetTex / needsUpdate / EnsureUnity hívási pont), vagy a mérés a játék leállítása után futott – ELSŐ LÉPÉS: játék közben (proba.sh, utána azonnal method) újramérni.
- Utána: víz (ShaderMaterial → URP shader), fények, égbolt; majd szemüveges próba (Android/Quest csomag – még nem készült).

### Hogyan folytasd (pontosan)
1. Unity megnyitása: Unity Hub → Projects → a felső „unity” sor (…/BALATON_REGATTA_2.0/unity). Ha „Enter Safe Mode?” jön: „Ignore”.
2. Fordítás + próbafutás + hibalista: a Mac-munkakörnyezetből `bash Bridge/proba.sh <név> 50` (a BALATON_REGATTA_2.0 mappában). Csak fordítás: `bash Bridge/zb.sh refresh`. Leállítás: `bash Bridge/zb.sh stop`.
3. A kódot a felhőben javítom (br2tools másolat), tgz-ben küldöm: Bridge/br2_frissites.tgz → kicsomagolás a unity/Assets/BR2 alá.
4. Helyi fordítási próba Unity nélkül: br2check/fordit.sh (Roslyn + szerződés) – a felhőben, újra fel kell építeni (dotnet-sdk-8.0, szerz/ mappa a tools/szerzodes.md-ből).

### Pénz / keret
- API-kredit: 100 USD (Max), jóváírva 2026-12-07, LEJÁR 2026-12-31 11:47. Elköltve összesen 43,84 USD (átírás + összehangolás), maradék a Console szerint kb. 26,50 USD. Kulcs: BALATONI_UDULES.hu/claude-kulcs.txt. A kredit csak kódírásra (API) használható, a próbákra/javításokra nem.
- Előfizetés: „Your subscription will be canceled on Dec 31, 2026” – Balázs meghosszabbítja.
- Panaszlevél a hiányzó (okt. 31-i ciklus) 100 USD-ért: elküldve 2026-12-11 03:37, Conversation ID 215477252892276, a gépi ügyintéző emberhez továbbította. Válasz: claude.ai → Help → Get help → Messages. Levél: PANASZLEVEL_API_KREDIT_2026-12-11.md.

### Mentések
- Mac: ez a mappa; BR2_2026-12-11_0237.tgz (kód az összehangolás után), BR2_unity_projekt_2026-12-11_0306.tgz, BR2_teljes_mentes_2026-12-11_0858.tgz (unity/Assets/BR2 + Editor + Scenes + Packages + ProjectSettings + Bridge + tools + FOLYTATAS).
- GitHub: kucserabalazs/Zephyr-Virtu-lis-s-ta, ág: balaton-regatta-2.0 (a fő ághoz nem nyúltunk).
- A régi Unity-s Balaton Regatta (ZEPHYR_BALATON_REGATTA) érintetlen.

### Folytatás vezényszava (Balázs döntése, 2026-12-11 08:56)
„Folytatjuk: Balaton Regatta 2.0” – ezzel kezdődik az új beszélgetés; Claude ekkor ezt a FOLYTATAS.md-t olvassa el (a végéről, az „ÁTADÁS – 2026-12-11 08:58” résztől).

## FEHÉR FELÜLETEK JAVÍTVA – 2026-12-15 19:35 (Balázs: „Csináld meg mind a 3 lépést”)
- OK 1: a jelenet (SceneSync.UMat, Three/ThreeCore.Objects.2.cs) soha nem hívta az anyagréteg SyncUnity()-jét, csak egy egyszínű tartalék URP-anyagot épített → nem volt kép, víz-, ég-shader, átlátszóság. JAVÍTVA: UMat → mat.SyncUnity() (hiba esetén a régi tartalék).
- OK 2: a csoportokra bontott geometriákból (BoxGeometry 6 lapja stb.) egy anyaggal csak az 1. részháló rajzolódott (a móló, a stégek, a faház teteje hiányzott). JAVÍTVA: egy anyagnál minden részhálóra ugyanaz az anyag kerül.
- Hang: Balázs kérésére a Unity hangja némítva (Assets/Editor/BR2/BR2Nemitas.cs – szerkesztőben és próbafutáskor is).
- Új segédek (BR2Diag): Kep (2D kép a kamerából a mappába), KepFelul (8 m-rel feljebb, 35°-kal lefelé), Molo (doboz-keresés); a Vaszon anyag-statisztikát is ír.
- EREDMÉNY: 0 fordítási, 0 futási hiba; képek: BR2_kep_2026-12-15_1933.jpg (szemmagasság), BR2_kep_2026-12-15_1933_felul.jpg (felülről).
- Hátralévő hiányzó shaderek (BR2-TODO): BR2/Sprite, BR2/Points, BR2/Line, BR2/Matcap, BR2/Physical; URP-ben nem állítható: anyagonkénti fog=false, polygonOffset, colorWrite=false, flatShading.
- Mentés: BR2_feluletek_javitva_2026-12-15_1935.tgz; GitHub balaton-regatta-2.0 ág.
- KÖVETKEZŐ (Balázs döntése szerint): a többi jelenet (verseny a vízen, éjszaka) képes ellenőrzése, a hiányzó BR2-shaderek, majd Android/Quest csomag.

## TELJES JÁTÉK + SZEMÜVEGES CSOMAG – 2026-12-15 20:25 (Balázs: „Csináld meg minél részletgazdagabban… az egészet, hogy a szemüvegen meg tudjam nézni”)
- Részek próbája a szerkesztőben (BR2Diag: Kikoto, Verseny, Ejszaka, Vitorlazas, Regatta; képek: kepek_proba/): kikötő, verseny, éjszaka, vitorlázás 0 futási hibával fut.
- NEM átírt külső világok (nem részei a 34 versenyfájlnak): hullámvasút (buildCoaster), vitorlás sakk (buildChess), makett (buildMaquette) – „hiányzó világ”. A Regatta (steg-séta) a túra-panorámák nélkül üres.
- Javítva: pontfelhők (THREE.Points) → négyszögek a rétegben (Coord.ToUnityPointQuads, TEXCOORD0 = sarok, egyedi attribútumok TEXCOORD1…); egyedi attribútumok név szerint UV-csatornára (Coord.CustomAttrs: alpha/ae/bu/aT/aPhase/aLen/aSway → T1, aux/aS → T0). Csillagok és parti fények shadere geometria-shader nélkül (Metal + Quest); új BR2/Points shader.
- Shader-változatok a csomaghoz: Assets/BR2/Resources/BR2Variansok (51 anyag: 31 futás közben gyűjtött + 20 BR2 shader) – Editor/BR2/BR2Variansok.cs (Gyujt, MindenShader).
- Csomag: Editor/BR2/BR2Build.cs (Allapot, Csomag, Telepites, Naplo, SzemuvegProba, AdbSor). Builds/balaton_regatta_2.apk (82,8 MB), Ver: 2.0.1 – 2026-12-15 (főmenü fejlécében), csomagazonosító com.kucserabalazs.balatonregatta2. TELEPÍTVE a Quest 2-re (USB).
- Gépi indítás felvétel nélkül nem ment: „Launch is blocked: a Reprojected OS dialog is currently showing” – a szemüveget fel kell venni. A szemüvegen futás még NEM ellenőrzött.
- Újratelepítés: „Balaton Regatta 2.0 telepitese a Questre.command” (dupla kattintás, szemüveg USB-n).
- Hang: a Unity szerkesztő némítva (BR2Nemitas) – a szemüveges csomag hangja ettől független.
- KÖVETKEZŐ: Balázs felveszi a szemüveget → BR2Build.Naplo (logcat) → hibák javítása; utána a külső világok (hullámvasút, sakk, makett) átírása, ha kéri.

## Ver 2.0.2 – 2026-12-16 00:48 (Balázs: „nem tudok semerre menni”, „a víz nem hullámzik, a szél nem fújja a vitorlákat, élettelen”)
- OK: a világ órája (W.tick) sehol nem volt bekötve – a böngészőben a túra-motor hívta minden képkockán. JAVÍTVA: G_Boot → BR2Main.onTick = W.tick(dt, legfeljebb 0,1 s). Ettől mozog a víz, szél, hajók, legénység, séta (05s), táblák.
- Az óra elindulása után előjött hibák javítva: makeFamPerson – FAMM.CAST típusos szótár (CastP) a JsObj helyett; új G.Dyn (Game/G_Dyn.cs): reflexiós hívás JsObj→típusos opció (pl. HAIRM.LockOpts) átalakítással és hiányzó paraméterek pótlásával (minden ((Delegate)X).DynamicInvoke → Dyn); vrInstruments – a pulttextúra külön kulcson (VRR["mastTex"]), mert a VrrState.mastT mező Object3D.
- Próba a szerkesztőben: kikötő, verseny, éjszaka – 0 futási hiba; két kép 4 mp különbséggel: a képpontok 13%-a eltér (a hajó 9,7 → 10,2 csomó).
- Mérés a szemüvegen: BR2Main 3 mp-enként „BR2KEZ …” sort ír a naplóba (VR, kézkövetés, bemeneti források, csippentés, események) – BR2Build.AdbSor + logcat; Balázsnak fel kell vennie a szemüveget.
- Csomag: Builds/balaton_regatta_2.apk 82,8 MB, Ver: 2.0.2 – 2026-12-16, TELEPÍTVE.
- A szemüvegen a régi „Zephyr: Balaton Regatta” is fent van (com.kucserabalazs.zephyrbalatonregatta) – Balázs először azt indította.

## Ver 2.0.3 – 2026-12-16 01:03 (Balázs: „szétesett pixelek vannak előttem, és az irányítás most sem megoldott”)
- Kép a szemüvegből (adb screencap → kepek_proba/szemuveg1.png): a bal szem jó, a jobb szemben elcsúszott négyszögek (járdadarabok, kézforma).
  OK: SceneSync.DrawInstanced – a Graphics.RenderMeshInstanced példányai egymenetes sztereóban felváltva a két szemre kerültek. JAVÍTVA: szemüvegben (XrBackend.Presenting) példányonként Graphics.RenderMesh.
- Napló (BR2KEZ): vr=True, kézkövetés=True, mindkét kéz forrásként látszik, 123 csippentés-esemény → a bemenet eljut. OK: T.busy a világ megnyitása után végig igaz maradt (W.open → T.setBusy(true)), és a Tour.Motor a sugár-találatot és a select-et is tiltotta foglalt állapotban.
  JAVÍTVA: a világ céljai (xr.extra) mindig célozhatók, a séta saját pontjai (spots) csak szabad állapotban; xrSelect: foglalt állapotban csak az üres helyre csippentés (forgatás) tiltott.
- BR2KEZ bővítve: busy, célok száma, hov (mit talál a sugár, tp-e), a kezek sugarának kezdőpontja/iránya, tenyér-fel/ököl, példányonként rajzolt tárgyak száma.
- Csomag: Ver 2.0.3 – 2026-12-16, 82,8 MB, TELEPÍTVE. A szemüvegen még nem ellenőrzött (01:04-kor a játék háttérben állt, nem volt felvéve).
- KÖVETKEZŐ: Balázs felveszi → AdbSor (logcat BR2KEZ + VrApi FPS + screencap) → ellenőrzés: tűnt-e el a jobb szem hibája, mit talál a sugár (hov … (tp)), ugrik-e; képkocka/s a példányonkénti rajzolás után.

## Ver 2.0.4 – 2026-12-16 05:10 (Balázs 01:12: „rengeteg hiba … Nézd át teljesen és csináld meg. még egy rosszat nem akarok látni”)
Talált és javított hibák (mind a szemüvegen, gépi próbával ellenőrizve – senki nem viselte):
1. Kép: a jobb szem csempés szétesését a foveáció okozta → kikapcsolva (BR2Kapcsolok.foveacioSzint=0). Mindkét szem tiszta (kepek_proba/vegleges_kikoto.png).
2. Fordulás: a hbTurn a hiányzó séta-motor vrPanel.turn-jét hívta (csak a panelt forgatta) → faceYaw. Csippentés+rántás most 30°-ot fordít.
3. A játék időzítői (setTimeout / requestAnimationFrame / Promise) SOHA nem futottak: a JsScheduler.Tick() nem volt bekötve → Tour.Main.Update. Emiatt a menü START gombja nem indított futamot.
4. Az oktató futam 0,6 mp alatt „kész” lett: VrBoat.fin double volt (JS null) → double?.
5. Az ellenfelek NaN-ok voltak (láthatatlan/hibás hajók): a _jset a JS null-t NaN-ra írta → 0.
6. A felosztott térkép-kijelző (vrChart 3 fázis) a háttérrel letörölte a korábbi fázist → háttér csak az 1. fázisban.
7. msMerge: NaN-csoportot kihagyja és naplózza (BR2MS).
Gépi kezelés-próba (G_SzimKez.cs, br2_kapcsolok.txt „szimkez=1”): talajra ugrás 1,78 m JÓ · fordulás 30° JÓ · versenyiroda → menü 4 oldal → START → futam JÓ · ököl-kormány 10 cm → −1,885 JÓ, elengedve ott marad JÓ.
Mérés (Quest 2): kikötő 70–72 kép/mp (GPU 91%), futam ellenfelekkel 63–68 kép/mp (GPU 80–86%), oktató futam 68–70.
Alapbeállítás beégetve: msaa 2, skála 0,9, egyszerű fény, foveáció 0; a próbafájl a szemüvegről törölve. Végleges (Master) csomag 96,2 MB, telepítve, Ver: 2.0.4 – 2026-12-16.
Mentés: BR2_kezeles_menu_futam_javitva_Ver2.0.4_2026-12-16_0510.tgz (Mac).
Nyitott: futamban 63–68 kép/mp (72 a cél) · hiányzó világok: hullámvasút, sakk, makett · regatta-világ üres · tenyérmenü nincs (a séta-motor része volt).
