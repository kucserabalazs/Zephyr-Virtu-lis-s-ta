/* ===== KÉRDEZZE A KAPITÁNYT – előre megírt válaszok (nincs fizetős MI) és a bemutatkozó jelenet – 2026-12-17 ===== */
(() => {
  const $ = (i) => document.getElementById(i), sec = $("kapitany"); if (!sec) return;
  const CATS = [["fogl", "Foglalás"], ["fiz", "Fizetés"], ["erk", "Érkezés"], ["apt", "Apartmanok"], ["baba", "Gyerekekkel"], ["part", "Strand, kert"], ["korny", "Környék"], ["jatek", "Séta, játékok"]];
  /* gombok a válasz alatt */
  const B = ["Foglalás megnyitása", "book"], TEL = ["+36 20 536 3120", "tel:+36205363120"], INV = ["Mi van az apartmanban?", "../virtualis-seta/?honnan=kezdolap#leltar"], SETA = ["Virtuális séta", "../virtualis-seta/?honnan=kezdolap"], JAT = ["Játékok", "../virtualis-seta/?honnan=kezdolap#jatekok"], PROG = ["Programajánló", "#rendezvenyek"], LAT = ["Látnivalók", "#latnivalok"], BIZT = ["Biztonság", "#biztonsag"], APT = ["Apartmanok", "#apartmanok"];
  const TERK = (nev, mit) => [nev, "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mit)], U1830 = ["1830 – orvosi ügyelet", "tel:1830"];
  /* [téma, kérdés, válasz, azonosító (a szótár erre mutat, lásd agy.js), gombok] */
  const QA = [
    ["fogl", "Hogyan foglalhatok?", "Válassza ki az érkezés és a távozás napját, a vendégek számát és az apartmant, majd adja meg az adatait. A szabad apartmant azonnal lefoglalhatja, és rögtön fizethet is. Egyszerűbb, mint horgonyt vetni!", "foglalas", [B]],
    ["fogl", "Mikor végleges a foglalásom?", "A foglalás azonnal rögzül, és a befizetés beérkezésével válik véglegessé. Erről e-mailben küldünk visszaigazolást. Utána már a vitorlát is bonthatja!", "vegleges", [B]],
    ["fogl", "Foglalhatok több apartmant?", "Igen, egyszerre több apartmant is foglalhat, akár az összes kiadót. Minden apartmanhoz legalább egy felnőtt vendég szükséges. Egész flottát is szívesen vízre bocsátunk!", "tobb", [B]],
    ["fogl", "Milyen adatokat kell megadnom?", "A nevét, a telefonszámát, az e-mail-címét és a számlázási címét kérjük, cégnél a cégnevet és az adószámot is. A többi adat a vendégbejelentő lapra kerül, azt érkezés előtt töltheti ki. Kevés papír, több Balaton!", "adatok", [B]],
    ["fogl", "Foglalható egyetlen éjszaka is?", "Igen, akár egy éjszakára is szívesen látjuk. A foglalóban azonnal látja, melyik nap szabad. Egy éjszaka alatt is lehet jókat álmodni a hullámokról!", "egyej", [B]],
    ["fogl", "Mikor vannak nyitva?", "Május 15. és október 15. között várjuk vendégeinket. Télen a ház és a kapitány is szélcsendben pihen.", "szezon", [B]],
    ["fogl", "Mi van, ha foglalt az időpontom?", "Ilyenkor a foglaló megmutatja, mikor szabad a kiszemelt apartman, és melyik másik szabad a választott napokon. A szél is fordul néha, a terv is fordulhat!", "foglalt", [B]],

    ["fiz", "Hogyan fizethetek?", "Foglaláskor kifizetheti a teljes összeget vagy csak az előleget, a maradékot pedig később, akár a helyszínen. Fizethet átutalással és SZÉP-kártyával, a helyszínen bankkártyával és készpénzzel is. Aranydublont sajnos már nem váltunk!", "fizetes", [B]],
    ["fiz", "Mennyi az előleg?", "Az előleg a teljes szállásdíj 30 százaléka. Ha kényelmesebb, a foglaláskor az egész összeget is kifizetheti. A kincsesláda mindkettőnek örül!", "eloleg", [B]],
    ["fiz", "Mikor kell fizetnem a maradékot?", "Amikor Önnek kényelmes: érkezés előtt bármikor, vagy legkésőbb érkezéskor a helyszínen. Átutalással, SZÉP-kártyával, bankkártyával vagy készpénzzel is rendezheti.", "maradek", []],
    ["fiz", "Elfogadják a SZÉP-kártyát?", "Igen, mindhárom kibocsátó SZÉP-kártyáját elfogadjuk: OTP, MBH és K&H. Ez a kártya a kapitánynak kedvesebb, mint egy kincses térkép!", "szep", [B]],
    ["fiz", "Mennyibe kerül a szállás?", "Az ár az időponttól, az apartmantól és a létszámtól függ. Adja meg ezeket a foglalóban, és azonnal látja a teljes összeget. A kapitány fejben nem számol, de a foglaló annál ügyesebb!", "ar", [B]],
    ["fiz", "Van külön költség az áron felül?", "Nincs, az ár mindent tartalmaz. A kerékpárok, a SUP-ok, a grillező és a napozóstég használata is ingyenes. Igazi kalózkincs, és még ásni sem kell érte!", "koltseg", [B]],
    ["fiz", "Kapok számlát?", "Igen, minden befizetésről számlát adunk. Ha cégnek kéri, a foglaláskor jelölje be, és adja meg a cégnevet és az adószámot.", "szamla", []],

    ["erk", "Mikor érkezhetek, és meddig maradhatok?", "Érkezni 15:00-tól lehet, távozni 10:00-ig kell. Addig a kapitány fényesre suvickolja Önnek a fedélzetet!", "ido", []],
    ["erk", "Mi van, ha későn érkezem?", "A késői érkezés sem gond. A pontos tudnivalókat a foglalás után e-mailben elküldjük Önnek. A kapitány amúgy is éjszakai bagoly!", "keso", [TEL]],
    ["erk", "Érkezhetek korábban?", "Ha 15:00 előtt érkezne, vagy 10:00 után távozna, kérem, egyeztesse velünk telefonon. Ha a menetrend engedi, kikötünk hamarabb!", "korai", [TEL]],
    ["erk", "Van parkoló?", "Igen, hat parkolóhelyünk van: kettő az épület előtt, négy a hátsó udvarban. Az Ön járgánya is biztonságban kiköthet nálunk!", "parkolo", []],
    ["erk", "Hol található a ház?", "Zamárdiban várjuk, a Gáspár András utca 58. alatt, néhány lépésre a Balatontól. A falábammal is gyorsan odaérek!", "cim", [["Útvonal a térképen", "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("Zamárdi, Gáspár András utca 58.")]]],
    ["erk", "Milyen iratot vigyek magammal?", "Minden vendégnek, a gyermekeknek és a kisbabáknak is, fényképes igazolvány szükséges. A kapitány is mindig magánál tartja a sajátját, a kalapja alatt!", "irat", []],
    ["erk", "Hozhatok háziállatot?", "Háziállatot sajnos nem tudunk fogadni. Még a papagájom is az otthoni kikötőben maradt!", "allat", []],

    ["apt", "Milyen apartmanok közül választhatok?", "Öt kiadó apartman várja: a Korvett, a Fregatt és a Schooner négyfős, a Dingi és a Kalóz kétfős. A Kalóz nevűre különösen büszke vagyok!", "apartmanok", [APT, B]],
    ["apt", "Melyikben van külön hálószoba?", "A négyfős apartmanokban: a Korvettben, a Fregattban és a Schoonerben. A Dingi és a Kalóz egyterű, barátságos kajüt két főre.", "halo", [APT]],
    ["apt", "Melyik van a földszinten?", "A földszinten a Korvett, a Dingi és a Schooner található, az emeleten a Fregatt és a Kalóz. Oda lépcső vezet, amit a falábammal is vidáman megmászom!", "szint", [APT]],
    ["apt", "Van klíma?", "Igen, mindegyik apartmanban van klíma, hűt és fűt is. Trópusi melegben is hűvös fejjel kormányozhat!", "klima", [INV]],
    ["apt", "Van wifi és tévé?", "Igen, ingyenes wifi és tévé is van minden apartmanban. A palackposta mellett ez is megbízható!", "wifi", [INV]],
    ["apt", "Van ágynemű és törölköző?", "Igen, minden vendégünknek bekészítünk ágyneműt és törölközőt. Vászonvitorlával nem kell takaróznia!", "agynemu", [INV]],
    ["apt", "Milyen a konyha felszerelése?", "Van főzőlap, mikrohullámú sütő, hűtőszekrény, kávéfőző, vízforraló, kenyérpirító, edények és étkészlet. A hajószakács is megirigyelné!", "konyha", [INV]],
    ["apt", "Melyikben van mosógép?", "A Korvettben, a Fregattban és a Schoonerben van mosógép. A csíkos ingem is ott lett ilyen szép tiszta!", "mosogep", [INV]],
    ["apt", "Van hajszárító és vasaló?", "Hajszárító minden apartmanban van, vasalót vasalódeszkával kérésre adunk. Egy rendes kalóz haja és inge is rendben van!", "hajszarito", [INV]],
    ["apt", "Mi van az apartmanban?", "Teljes konyha, klíma, tévé, wifi, hajszárító, ágynemű, törölköző és még sok más. A felszerelési jegyzékben apartmanonként mindent megtalál, még azt is, hol keresse. Olyan ez, mint egy kincses térkép!", "felszereles", [INV]],
    ["apt", "Szabad dohányozni?", "Az apartmanokban nem, a teraszokon és az udvaron igen. Ez az elektromos cigarettára is vonatkozik. A pipámat én is kint gyújtom meg!", "dohany", []],

    ["baba", "Kaphatunk babaágyat?", "Igen, kérésre babaágyat és gyermekágyneműt is adunk, külön díj nélkül. A legkisebb matrózok is kényelmesen horgonyozhatnak le!", "babaagy", [INV]],
    ["baba", "Van etetőszék?", "Igen, két etetőszékünk van: egy a földszinten, egy az emeleten. Kapitányi szavamra, a pépes ebéd nálunk is ünnep!", "etetoszek", [INV]],
    ["baba", "Van babafürdető és pelenkázó?", "Igen, felfújható babafürdető és pelenkázó is van a házban. A fürdetés nálunk vihar nélkül, vidám pancsolással zajlik!", "babafurdeto", [INV]],
    ["baba", "Hol játszhatnak a gyerekek?", "Balra indulva néhány lépésre játszóteres, éttermes strandot talál. Esős napokra itt vannak a weboldal játékai. Kis matrózok, sorakozó!", "jatszoter", [JAT]],

    ["part", "Milyen messze van a strand?", "Jobbra indulva egy csendes kis strand, balra egy játszóteres, éttermes strand vár, mindkettő néhány lépésre. A Zamárdi nagystrand balra kerékpárral úgy öt perc.", "strand", []],
    ["part", "Mi az a privát napozóstég?", "Egy nagy napozóstég a vízben, amelyet csak a Zephyr vendégei használhatnak, ingyen. Sekély vízben, besétálva érhető el, és napernyő is van rajta. Kérem, lépjen óvatosan, mert csúszós lehet!", "steg", [SETA]],
    ["part", "Használhatunk kerékpárt és SUP-ot?", "Igen, a kerékpárok és a SUP-ok az udvar hátsó részében várják, és ingyen használhatja őket. Használat után, kérem, tegye vissza a helyükre. Amíg a hajóm horgonyon pihen, én is tekerek vagy evezek egyet!", "bicikli", []],
    ["part", "Lehet grillezni, bográcsozni?", "Igen, a hátsó udvarban kerti grillező és konyha várja, grilleszközökkel együtt, ingyen. Bográcsot és faszenet kérésre adunk, a faszenet kérjük, utólag pótolja. A kíváncsi sirályokért nem vállalok felelősséget!", "grill", []],
    ["part", "Van mentőmellény?", "Igen, a mentőmellények ki vannak készítve, bármelyik vendégünk ingyen elviheti. Kapitányi szabály: előbb a mellény, aztán a csobbanás!", "melleny", [BIZT]],
    ["part", "Mit tegyek viharjelzéskor?", "Ha villogni kezd a viharjelző, kérem, induljon azonnal a part felé. Másodfokú jelzésnél fürdeni és vízre szállni is tilos. Ilyenkor a legbátrabb kalóz is a parton fütyörészik!", "vihar", [BIZT]],
    ["korny", "Mit nézzünk meg a környéken?", "Kerékpárral felkerekezhet a Kőhegyi kilátóhoz, és Zamárdi nyugati végén megnézheti a Szamárkövet. A friss programokat a rendezvények között találja. Csak egy jó adag kíváncsiság kell hozzá!", "kornyek", [PROG, LAT]],

    ["korny", "Hogyan jutunk át Tihanyba?", "Szántódrévről komp viszi át Tihanyrévre, autóval és kerékpárral is. A kikötő innen nagyjából öt kilométer, az átkelés körülbelül nyolc perc. Az aktuális menetrendet és a jegyárakat a BAHART oldalán találja. Ezt a hullámot a kapitány is szereti!", "komp", [["Komp: menetrend", "https://bahart.hu"], TERK("Út a komphoz", "Szántódrév komp")]],
    ["korny", "Hol szállhatunk sétahajóra?", "A balatoni hajójáratokat a BAHART indítja, a menetrendjük szezononként változik. Kérem, indulás előtt nézze meg a honlapjukon. Ott Ön az utas, én meg csak irigykedem a partról!", "hajo", [["Hajómenetrend", "https://bahart.hu"]]],
    ["korny", "Hogyan jöhetünk vonattal, busszal?", "Zamárdinak saját vasútállomása van, a Szabadság téren. A pontos indulásokat a MÁV menetrendjében találja, ott a buszokat is megnézheti.", "vonat", [["Menetrend", "https://jegy.mav.hu"], TERK("Vasútállomás", "Zamárdi vasútállomás")]],
    ["korny", "Hol vásárolhatunk be?", "A térképen egy érintéssel megmutatom a közeli élelmiszerboltokat, az aktuális nyitvatartásukkal együtt. Tele kamrával könnyebb a hajózás!", "bolt", [TERK("Boltok a térképen", "élelmiszerbolt Zamárdi")]],
    ["korny", "Hol lehet étkezni a közelben?", "Balra indulva, néhány lépésre éttermes strandot talál. A többi éttermet és büfét a térképen mutatom, az aktuális nyitvatartással. Éhes matrózzal nem jó vitázni!", "etterem", [TERK("Éttermek a térképen", "étterem Zamárdi")]],
    ["korny", "Van a közelben piac?", "Zamárdiban a szezonban vasárnap délelőttönként termelői piacot szoktak tartani. Indulás előtt, kérem, nézze meg, hogy aznap nyitva van-e.", "piac", [TERK("Piac a térképen", "termelői piac Zamárdi")]],
    ["korny", "Hol van orvos, ügyelet?", "Az orvosi ügyelet országos száma az 1830, ott megmondják, hová forduljon. Életveszélyben azonnal a 112-t hívja! Elsősegélycsomagot az apartman konyhaszekrényének tetején talál.", "orvos", [U1830, ["112", "tel:112"], BIZT]],
    ["korny", "Hol van gyógyszertár?", "Zamárdiban a Kossuth utca 9. szám alatt van gyógyszertár. Nyitvatartásáról kérem, telefonon érdeklődjön. Elsősegélycsomagot az apartman konyhaszekrényének tetején talál.", "patika", [["+36 84 348-733", "tel:+3684348733"], TERK("Térkép", "Gyógyszertár Zamárdi Kossuth utca 9")]],
    ["korny", "Hol van fogorvos?", "Zamárdiban a Honvéd utca 2. szám alatt van fogászat, kérem, előbb telefonáljon. Ha nem éri el őket, az 1830-as orvosi ügyelet megmondja, hová fordulhat.", "fogorvos", [["+36 84 348-936", "tel:+3684348936"], U1830]],
    ["korny", "Hol van állatorvos?", "A legközelebbi állatorvos Szántódon van. Kérem, telefonáljon, mielőtt elindul.", "allatorvos", [["+36 30 927-1500", "tel:+36309271500"], ["+36 84 348-998", "tel:+3684348998"]]],
    ["korny", "Hol van bankautomata, posta, benzinkút?", "Ezeket a térkép mutatja meg a legpontosabban, az aktuális nyitvatartással. Koppintson arra, amelyiket keresi!", "terkep", [TERK("Bankautomata", "bankautomata Zamárdi"), TERK("Posta", "posta Zamárdi"), TERK("Benzinkút", "benzinkút Zamárdi"), TERK("Taxi", "taxi Zamárdi"), TERK("Autótöltő", "elektromos autótöltő Zamárdi")]],

    /* csak beírt kérdésre (nincs gombja): összetett, hétköznapi kérdések egyenes válasza */
    ["", "Elmehetek biciklivel Tihanyba?", "Igen! Szántódrévig nagyjából öt kilométert kell tekerni, onnan a komp a kerékpárját is átviszi Tihanyrévre, körülbelül nyolc perc alatt. A komp egész évben jár, a kerékpárra külön jegyet kell váltani. Ilyen túrára a falábammal is nyeregbe pattannék!", "bictihany", [["Komp: menetrend", "https://bahart.hu"], TERK("Út a komphoz", "Szántódrév komp")]],
    ["", "Merre lehet kerékpározni?", "A Balatoni Bringakör Zamárdin is áthalad. Az egyik irányban Siófok felé vezet, oda nagyjából nyolc–kilenc kilométer az út, a másikban Szántód és Balatonföldvár felé. Aki bírja szusszal, az egész tavat körbetekerheti!", "bringakor", [TERK("Siófok iránya", "kerékpárút Zamárdi Siófok"), TERK("Szántód iránya", "Szántódrév komp")]],
    ["", "Hogyan vehetek jegyet a kompra?", "Kompjegyet a kikötőben, a BAHART pénztárában válthat, és SZÉP-kártyával is fizethet. Az aktuális árakat a BAHART honlapján találja.", "kompjegy", [["BAHART honlapja", "https://bahart.hu"], ["BAHART: +36 84 310 050", "tel:+3684310050"]]],
    ["", "Van gyerekbicikli?", "Kerékpárokat ingyen adunk, de hogy gyermekméretű vagy gyerekülés is van-e, azt kérem, érkezés előtt kérdezze meg telefonon.", "gyerekbic", [TEL]],
    ["", "Mehet a gyerek SUP-ra?", "Gyermek csak felnőtt felügyeletével és mentőmellényben menjen vízre. Mentőmellényt ingyen adunk. Viharjelzésnél kérem, azonnal jöjjenek ki a partra!", "supgyerek", [BIZT]],
    ["", "Mély a víz?", "A privát napozóstégünknél sekély a víz, besétálva érhető el. A Balaton déli partja általában lassan mélyül, de kisgyermeket a vízben soha ne hagyjon felügyelet nélkül!", "viz", [BIZT]],
    ["", "Van reggeli?", "Az apartmanokban felszerelt konyha várja, ott kényelmesen elkészítheti a reggelit, a közelben pedig étkezőhelyeket is talál. Ha a szállásadótól szeretne reggelit kérni, kérem, hívja telefonon.", "reggeli", [TERK("Éttermek a térképen", "reggeli Zamárdi"), TEL]],
    ["", "Van terasz vagy erkély?", "A Korvettnek, a Dinginek, a Kalóznak és a Schoonernek terasza van, a Fregattnak a hálószobából nyíló erkélye. Innen a kapitány is szívesen szemléli a világot!", "terasz", [APT, SETA]],
    ["", "Látszik a Balaton az apartmanból?", "A Balaton néhány lépésre van a háztól. Hogy melyik teraszról mi látszik, azt a virtuális sétában valódi fotókon megnézheti, vagy kérdezze meg telefonon.", "panorama", [SETA, TEL]],
    ["", "Van saját fürdőszoba?", "Igen, minden apartmannak saját, zuhanyzós fürdőszobája van. Egy rendes kalóz is megfürdik néha!", "furdo", [INV]],
    ["", "Foglalhatok telefonon?", "A foglalás itt, a weboldalon a leggyorsabb: azonnal látja a szabad napokat. Ha elakad, vagy inkább beszélne valakivel, hívja a szállásadót!", "telfogl", [B, TEL]],
    ["", "Mit nézzünk meg Tihanyban?", "A tihanyi apátságot, a Belső-tavat és a régi falu utcáit érdemes megnézni, a kilátás az apátságtól a legszebb. Szántódrévről komp viszi át. Onnan még az én hajóm is látszana!", "tihany", [TERK("Út a komphoz", "Szántódrév komp"), TERK("Tihany a térképen", "Tihanyi Bencés Apátság")]],

    ["jatek", "Megnézhetem előre az apartmanokat?", "Igen, a virtuális sétában valódi fotókon járhatja be a házat, az apartmanokat és a kertet, egészen a napozóstégig. Telefonon és számítógépen is működik. Ehhez még faláb sem kell!", "seta", [SETA]],
    ["jatek", "Működik VR-szemüveggel?", "Igen, a virtuális séta Meta Quest szemüvegben is bejárható. Ott a legszebb az élmény, és még a falábam sem nyikorog közben!", "vr", [SETA]],
    ["jatek", "Milyen játékok vannak?", "Vitorlásverseny, vitorlás sakk, Balatoni Vitorlás Mahjong, pizza a kacsáknak és mentőövdobás. Kis és nagy matrózoknak is jut kihívás!", "jatekok", [JAT]]
  ];
  const AGY = window.ZephyrKapitany, IDX = {}; QA.forEach((q, i) => { IDX[q[3]] = i; });   /* a kérdést a bagoly programja érti meg (agy.js) */
  /* több nyelv: az oldal nyelvén szólnak a gombok; a beírt kérdésre azon a nyelven válaszol, amelyiken írták (nyelvek/*.js) */
  const HUN = { sz: { kis: "Kérdések és válaszok", cim: "Kérdezze <em>a kapitányt</em>", lead: document.querySelector("#kapitany .lead").textContent, mezo: "Írja be a kérdését…", gomb: "Kérdezek", ujra: "Jelenet újra", apro: (document.querySelector("#kapitany .zk-apro") || {}).textContent, cats: Object.fromEntries(CATS), jelenet: ["Úristen! Elfelejtettem a felszerelésemet!", "Biztos sokat ittam tegnap…", "Egy pillanat türelmet kérek, mindjárt jövök!", "Kopp…", "Kopp… kopp…", "Na, így már más! "] } };
  let lap = "hu"; const NY = (k) => k !== "hu" && AGY.NYELV[k] || HUN, KER = (i, k) => (NY(k).QA && NY(k).QA[QA[i][3]]) || [QA[i][1], QA[i][2]], FEL = (l, k) => (NY(k).gomb && NY(k).gomb[l]) || l;
  const TELV = "A szállásadót telefonon éri el a legbiztosabban. Szívesen segít Önnek!";
  const HELLO = ["Ahoj, kedves Vendég! Kérdezzen bátran, a tollas kalapom alatt sok válasz lapul.", "Hajó, hó! Isten hozta a Zephyr fedélzetén. Miben lehetek a szolgálatára?", "Ahoj! Öt apartmanunk várja Önt. Válasszon egy kérdést, vagy írja be a sajátját!"];
  const NOPE = ["Erre most nincs válasz a hajónaplómban. Kérem, hívja a szállásadót, ő biztosan tudja! Egy jó kapitány tudja, mikor kell a révkalauzt hívni.", "Ebben a szállásadó segít Önnek a legbiztosabban, kérem, hívja telefonon. Én addig fényesítem a távcsövemet.", "A kapitány térképén ez a sziget még fehér folt! Kérem, kérdezze meg telefonon a szállásadót."];
  HUN.ui = { telv: TELV, hello: HELLO, nope: NOPE, melyik: "Melyikre gondolt pontosan?", biztos: "Nem vagyok benne biztos, hogy jól értettem. Erre gondolt?", tema: "Erről többet is tudok. Pontosan mi érdekli?", lemond: "A foglalás lemondásáról és módosításáról kérem, hívja közvetlenül a szállásadót. Ezt ő tudja Önnek pontosan elmondani.", hala: "Szívesen! Jó szelet kívánok, és várjuk Önt Zamárdiban!", hiba: "Ebben a szállásadó tud azonnal segíteni. Kérem, hívja most telefonon!", olto: "Porral oltó és elsősegélycsomag minden apartmanban van, a konyhaszekrény tetején. Tűz esetén azonnal hívja a 105-öt vagy a 112-t!" };
  const bub = $("zkBub"), txt = $("zkTxt"), you = $("zkYou"), act = $("zkAct"), stage = $("zkStage"), pir = $("zkPirate"), hum = $("zkHuman"), knock = $("zkKnock"), qs = $("zkQs"), cats = $("zkCats");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; let talkT = 0, nopeI = 0, cat = "fogl", cur = -1;
  function say(t, o) {
    o = o || {}; txt.textContent = t; you.hidden = !o.you; you.textContent = o.you || ""; act.textContent = "";
    (o.act || []).forEach(([l, u], i) => { let e; if (u === "book") { e = document.createElement("button"); e.type = "button"; e.setAttribute("data-book", ""); } else if (typeof u === "number") { e = document.createElement("button"); e.type = "button"; e.onclick = () => answer(u, "", null, o.ny); } else { e = document.createElement("a"); e.href = u; if (/^https/.test(u)) { e.target = "_blank"; e.rel = "noopener"; } } if (i || typeof u === "number") e.className = "alt"; e.textContent = FEL(l, o.ny || lap); act.appendChild(e); });
    bub.classList.toggle("zk-sos", !!o.sos); bub.classList.remove("pop"); void bub.offsetWidth; bub.classList.add("pop");
    clearTimeout(talkT); if (!o.mute) { pir.classList.add("zk-talk"); talkT = setTimeout(() => pir.classList.remove("zk-talk"), Math.min(6500, 900 + t.length * 34)); }
  }
  function bubView() { const r = bub.getBoundingClientRect(); if (innerWidth <= 700 && (r.top < 70 || r.bottom > innerHeight)) bub.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" }); }
  function answer(i, typed, meg, ny) { ny = ny || lap; const K = KER(i, ny); endScene(); cur = i; const q = QA[i]; if (q[0] && q[0] !== cat) { cat = q[0]; paint(); } else mark(); say(K[1], { ny, you: typed || K[0], act: q[4].concat((meg || []).filter((k) => k in IDX && IDX[k] !== i).map((k) => [KER(IDX[k], ny)[0], IDX[k]])) }); bubView(); }
  function mark() { qs.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.i === cur)); }
  function paint() {
    cats.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.c === cat ? "true" : "false")); { const b = cats.querySelector('[aria-selected="true"]'); if (b && cats.scrollWidth > cats.clientWidth + 4) cats.scrollLeft = b.offsetLeft - cats.clientWidth / 2 + b.offsetWidth / 2; } qs.textContent = "";
    QA.forEach((q, i) => { if (q[0] !== cat) return; const b = document.createElement("button"); b.type = "button"; b.dataset.i = i; b.textContent = KER(i, lap)[0]; b.onclick = () => answer(i); qs.appendChild(b); }); mark();
  }
  CATS.forEach(([c, n]) => { const b = document.createElement("button"); b.type = "button"; b.dataset.c = c; b.setAttribute("role", "tab"); b.textContent = n; b.onclick = () => { cat = c; paint(); if (cats.scrollWidth > cats.clientWidth) cats.scrollTo({ left: b.offsetLeft - cats.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); }; cats.appendChild(b); });
  /* amire nincs biztos válasz, az név nélkül a tulajdonoshoz kerül (admin: Vendégkérdések), így bővül a szótár */
  function gyujt(q, ny) { try { if (window.ZEPHYR_API) fetch(window.ZEPHYR_API + "?r=kerdes_uj", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q, lang: ny }), keepalive: true }).catch(() => {}); } catch (e) { /* a válaszadást nem zavarhatja */ } }
  $("zkAsk").addEventListener("submit", (e) => {
    e.preventDefault(); const inp = $("zkIn"), v = inp.value.trim(); if (!v) { inp.focus(); return; } inp.value = ""; if (innerWidth <= 700) inp.blur(); 
    const r = AGY.elemez(v, lap), ny = r.nyelv || "hu", ui = NY(ny).ui; if (r.tipus === "nincs" || r.bizonytalan) gyujt(v, ny);
    const mond = (t, act, o) => { endScene(); cur = -1; mark(); say(t, Object.assign({ you: v, ny, act: act || [] }, o)); bubView(); }, gomb = (k) => [KER(IDX[k], ny)[0], IDX[k]];
    if (r.tipus === "ures") { inp.focus(); return; }
    if (r.id === "olto") return mond(ui.olto, [[(NY(ny).tel || {})["105"] || "105 – tűzoltóság", "tel:105"], [(NY(ny).tel || {})["112"] || "112 – segélyhívó", "tel:112"]], { sos: true });
    if (r.tipus === "valasz") { if (r.id in IDX) answer(IDX[r.id], v, r.meg, ny); else mond(ui.telv, [TEL]); return; }
    if (r.tipus === "segitseg") return mond(r.szoveg, r.tel, { sos: true });
    if (r.tipus === "kerdes") {
      if (r.lehet) return mond(r.bizonytalan ? ui.biztos : ui.melyik, r.lehet.filter((k) => k in IDX).map(gomb).concat(r.bizonytalan || r.lehet.includes("telefon") ? [TEL] : []));
      cat = r.tema; paint(); return mond(ui.tema, QA.map((q, i) => [q, i]).filter((x) => x[0][0] === r.tema).slice(0, 5).map((x) => [KER(x[1], ny)[0], x[1]]));
    }
    if (r.tipus === "hiba") return mond(ui.hiba, [TEL]);
    if (r.tipus === "lemondas") return mond(ui.lemond, [TEL]);
    if (r.tipus === "koszon") return mond(ui.hello[1]);
    if (r.tipus === "hala") return mond(ui.hala);
    mond(ui.nope[nopeI++ % ui.nope.length], [TEL]);
  });

  /* ---- a bemutatkozó jelenet: ép emberként besétál, rájön, hogy otthon maradt a felszerelése, kimegy, és kalózként tér vissza ---- */
  let run = 0, raf = 0;
  const frame = (f) => { hum.style.backgroundPosition = (f % 10) / 9 * 100 + "% " + Math.floor(f / 10) / 4 * 100 + "%"; };
  function endScene() { if (!run) return; run = 0; cancelAnimationFrame(raf); stage.classList.remove("zk-playing"); hum.hidden = true; pir.hidden = false; knock.classList.remove("on"); ["--x", "--y", "--r"].forEach((p) => pir.style.removeProperty(p)); }
  function scene() {
    endScene(); const id = run = Date.now() + Math.random(); stage.classList.add("zk-playing");
    const W = stage.clientWidth, hh = hum.offsetHeight || (innerWidth <= 700 ? 291 : 448), off = W / 2 + hh * .34, v = hh * .56, walkIn = off / v * 1000, walkOut = (off) / v * 1000, pIn = off / (hh * .42) * 1000;
    pir.hidden = true; pir.classList.remove("zk-talk"); hum.hidden = false; hum.style.setProperty("--x", -off + "px"); frame(0); say("…", { mute: true });
    const T = {}; let t = 250; T.in = t; t += walkIn; T.front = t; t += 420; T.up = t + 700; t = T.up + 420; T.a = t; t += 3000; T.b = t; t += 2900; T.c = t; t += 1900; T.turn = t; t += 360; T.out = t; t += walkOut; T.k = t + 500; T.p = T.k + 1500; T.end = T.p + pIn; let said = 0; const t0 = performance.now();
    const line = (n, s) => { if (said < n) { said = n; say(s, { mute: true }); } };
    (function step(now) {
      if (run !== id) return; const e = now - t0, wf = (ms) => Math.floor(ms / 1350 * 20) % 20;
      if (e < T.in) { /* vár */ }
      else if (e < T.front) { hum.style.setProperty("--x", -off + (e - T.in) / 1000 * v + "px"); frame(wf(e - T.in)); }
      else if (e < T.turn) {
        hum.style.setProperty("--x", "0px"); const d = e - T.front;
        if (d < 130) frame(40); else if (d < 260) frame(41); else if (e < T.up) frame(42); else if (e < T.up + 110) frame(43); else if (e < T.up + 220) frame(44); else if (e < T.b) frame(45);
        else if (e < T.b + 120) frame(44); else if (e < T.b + 900) frame(46); else if (e < T.b + 1700) frame(47); else frame(42);
        if (e > T.a) line(1, NY(lap).sz.jelenet[0]); if (e > T.b) line(2, NY(lap).sz.jelenet[1]); if (e > T.c) line(3, NY(lap).sz.jelenet[2]);
      }
      else if (e < T.out) { frame(e < T.turn + 180 ? 48 : 49); }
      else if (e < T.k - 500) { hum.style.setProperty("--x", -(e - T.out) / 1000 * v + "px"); frame(20 + wf(e - T.out)); }
      else if (e < T.p) { hum.hidden = true; if (e > T.k) { knock.textContent = NY(lap).sz.jelenet[3]; knock.classList.add("on"); } if (e > T.k + 620) knock.textContent = NY(lap).sz.jelenet[4]; }
      else if (e < T.end) {
        if (pir.hidden) { pir.hidden = false; } if (e > T.p + 900) knock.classList.remove("on"); const q = (e - T.p) / 620, ph = q % 1, peg = Math.floor(q) % 2;   /* faláb – csizma – faláb… */
        pir.style.setProperty("--x", -off * (1 - (Math.floor(q) + (1 - Math.cos(Math.PI * ph)) / 2) * 620 / pIn) + "px"); pir.style.setProperty("--y", -Math.sin(Math.PI * ph) * hh * (peg ? .012 : .03) + "px"); pir.style.setProperty("--r", (peg ? -1 : 1) * Math.sin(Math.PI * ph) * 4.2 + "deg");
      }
      else { endScene(); say(NY(lap).sz.jelenet[5] + NY(lap).ui.hello[0]); return; }
      raf = requestAnimationFrame(step);
    })(performance.now());
  }
  /* az oldal nyelvváltása: a szekció felirata, gombjai és a köszöntés is vált */
  function nyelvre(k) {
    lap = k === "hu" || AGY.NYELV[k] ? k : "hu"; const z = NY(lap).sz, K = document.getElementById("kapitany"), eb = K.querySelector(".eyebrow");
    eb.lastChild.nodeValue = z.kis; K.querySelector("h2").innerHTML = z.cim; K.querySelector(".lead").textContent = z.lead; $("zkIn").placeholder = z.mezo; $("zkIn").setAttribute("aria-label", z.mezo); $("zkAsk").querySelector("button").textContent = z.gomb; $("zkAgain").lastChild.nodeValue = z.ujra; const a = K.querySelector(".zk-apro"); if (a) a.textContent = z.apro;
    cats.querySelectorAll("button").forEach((b) => { b.textContent = z.cats[b.dataset.c]; }); endScene(); cur = -1; paint(); say(NY(lap).ui.hello[0], { mute: true });
  }
  addEventListener("zephyr-lang", (e) => nyelvre(e.detail.lang));
  paint(); if (document.documentElement.lang !== "hu") nyelvre(document.documentElement.lang); else say(HELLO[0], { mute: true }); $("zkAgain").onclick = scene;
  if (calm || !("IntersectionObserver" in window)) return;
  const img = new Image(); let ready = false, vis = false, done = false; const go = () => { if (ready && vis && !done && cur < 0) { done = true; scene(); } };
  new IntersectionObserver((l, o) => { if (l.some((x) => x.isIntersecting)) { o.disconnect(); img.onload = () => { ready = true; go(); }; img.src = getComputedStyle(hum).backgroundImage.replace(/^url\(["']?|["']?\)$/g, ""); } }, { rootMargin: "900px" }).observe(stage);
  new IntersectionObserver((l) => { vis = l[l.length - 1].intersectionRatio > .55; go(); if (!vis && run) endScene(), say(HELLO[0], { mute: true }); }, { threshold: [0, .56, .9] }).observe(stage);
})();
