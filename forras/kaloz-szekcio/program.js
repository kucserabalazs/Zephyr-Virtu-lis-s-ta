/* ===== KÉRDEZZE A KAPITÁNYT – előre megírt válaszok (nincs fizetős MI) és a bemutatkozó jelenet – 2026-12-17 ===== */
(() => {
  const $ = (i) => document.getElementById(i), sec = $("kapitany"); if (!sec) return;
  const CATS = [["fogl", "Foglalás"], ["fiz", "Fizetés"], ["erk", "Érkezés"], ["apt", "Apartmanok"], ["baba", "Gyerekekkel"], ["part", "Strand, kert"], ["korny", "Környék"], ["jatek", "Séta, játékok"]];
  /* gombok a válasz alatt */
  const B = ["Foglalás megnyitása", "book"], TEL = ["+36 20 536 3120", "tel:+36205363120"], INV = ["Mi van az apartmanban?", "../virtualis-seta/?honnan=kezdolap#leltar"], SETA = ["Virtuális séta", "../virtualis-seta/?honnan=kezdolap"], JAT = ["Játékok", "../stegjatekok/"], PROG = ["Programajánló", "#rendezvenyek"], LAT = ["Látnivalók", "#latnivalok"], BIZT = ["Biztonság", "#biztonsag"], APT = ["Apartmanok", "#apartmanok"];
  const TERK = (nev, mit) => [nev, "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mit)], U1830 = ["1830 – orvosi ügyelet", "tel:1830"];
  /* [téma, kérdés, válasz, azonosító (a szótár erre mutat, lásd agy.js), gombok] */
  const QA = [
    ["fogl", "Hogyan foglalhatok?", "Válassza ki az érkezés és a távozás napját, a vendégek számát és az apartmant, majd adja meg az adatait. A szabad apartmant azonnal lefoglalhatja, és rögtön fizethet is. Egyszerűbb, mint horgonyt vetni!", "foglalas", [B]],
    ["fogl", "Mikor végleges a foglalásom?", "A foglalás azonnal rögzül, és a befizetés beérkezésével válik véglegessé. Erről e-mailben küldünk visszaigazolást. Utána már a vitorlát is bonthatja!", "vegleges", [B]],
    ["fogl", "Foglalhatok több apartmant?", "Igen, egyszerre több apartmant is foglalhat, akár az összes kiadót is. Minden apartmanhoz legalább egy felnőtt vendég szükséges. Egész flottát is szívesen vízre bocsátunk!", "tobb", [B]],
    ["fogl", "Milyen adatokat kell megadnom?", "A nevét, a telefonszámát, az e-mail-címét és a számlázási címét kérjük. Céges foglalás esetén a cégnevet és az adószámot is meg kell adnia. A többi adat a vendégbejelentő lapra kerül, amelyet érkezés előtt is kitölthet. Kevés papír, több Balaton!", "adatok", [B]],
    ["fogl", "Foglalható egyetlen éjszaka is?", "Igen, akár egy éjszakára is szívesen látjuk. A foglalóban azonnal látja, melyik nap szabad. Egy éjszaka alatt is lehet jókat álmodni a hullámokról!", "egyej", [B]],
    ["fogl", "Mikor vannak nyitva?", "Május 15. és október 15. között várjuk vendégeinket. Télen a ház és a kapitány is szélcsendben pihen.", "szezon", [B]],
    ["fogl", "Mi van, ha foglalt az időpontom?", "Ilyenkor a foglaló megmutatja, mikor szabad a kiszemelt apartman, illetve melyik másik apartman foglalható a választott napokon. A szél is fordul néha, a terv is fordulhat!", "foglalt", [B]],

    ["fiz", "Hogyan fizethetek?", "Foglaláskor kifizetheti a teljes összeget vagy csak az előleget, a maradékot pedig később, akár a helyszínen. Fizethet átutalással és SZÉP-kártyával, a helyszínen bankkártyával és készpénzzel is. Aranydublont sajnos már nem váltunk!", "fizetes", [B]],
    ["fiz", "Mennyi az előleg?", "Az előleg a teljes szállásdíj 30 százaléka. Ha kényelmesebb, a foglaláskor az egész összeget is kifizetheti. A kincsesláda mindkettőnek örül!", "eloleg", [B]],
    ["fiz", "Mikor kell fizetnem a maradékot?", "Amikor Önnek kényelmes: érkezés előtt bármikor, de legkésőbb érkezéskor, a helyszínen. Átutalással, SZÉP-kártyával, bankkártyával vagy készpénzzel is rendezheti.", "maradek", []],
    ["fiz", "Elfogadják a SZÉP-kártyát?", "Igen, mindhárom kibocsátó SZÉP-kártyáját elfogadjuk: OTP, MBH és K&H. Ez a kártya a kapitánynak kedvesebb, mint egy kincses térkép!", "szep", [B]],
    ["fiz", "Mennyibe kerül a szállás?", "Az ár az időponttól, az apartmantól és a létszámtól függ. Adja meg ezeket a foglalóban, és azonnal látja a teljes összeget. A kapitány fejben nem számol, de a foglaló annál ügyesebb!", "ar", [B]],
    ["fiz", "Van külön költség az áron felül?", "Csak az idegenforgalmi adó: 18 év felett 600 forint fejenként és éjszakánként. Ezt a foglaló külön sorban mutatja, és a végösszegben már benne van. A kerékpárok, a SUP-ok, a grillező és a napozóstég használata ingyenes, igazi kalózkincs!", "koltseg", [B]],
    ["fiz", "Kapok számlát?", "Igen, minden befizetésről számlát adunk. Ha cégnek kéri, a foglaláskor jelölje be, és adja meg a cégnevet és az adószámot.", "szamla", []],

    ["erk", "Mikor érkezhetek, és meddig maradhatok?", "Érkezni 15:00-tól lehet, távozni 10:00-ig kell. Addig a kapitány fényesre suvickolja Önnek a fedélzetet!", "ido", []],
    ["erk", "Mi van, ha későn érkezem?", "A késői érkezés sem gond. A pontos tudnivalókat a foglalás után e-mailben elküldjük Önnek. A kapitány amúgy is éjszakai bagoly!", "keso", [TEL]],
    ["erk", "Érkezhetek korábban?", "Ha 15:00 előtt érkezne, vagy 10:00 után távozna, kérjük, egyeztessen velünk telefonon. Ha a menetrend engedi, kikötünk hamarabb!", "korai", [TEL]],
    ["erk", "Van parkoló?", "Igen, hat parkolóhelyünk van: kettő az épület előtt, négy a hátsó udvarban. Az Ön járgánya is biztonságban kiköthet nálunk!", "parkolo", []],
    ["erk", "Hol található a ház?", "Zamárdiban várjuk, a Gáspár András utca 58. alatt, néhány lépésre a Balatontól. A falábammal is gyorsan odaérek!", "cim", [["Útvonal a térképen", "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("Zamárdi, Gáspár András utca 58.")]]],
    ["erk", "Milyen iratot vigyek magammal?", "Minden vendégnek, a gyermekeknek és a kisbabáknak is fényképes igazolványra van szüksége. A kapitány is mindig magánál tartja a sajátját, a kalapja alatt!", "irat", []],
    ["erk", "Hozhatok háziállatot?", "Háziállatot sajnos nem tudunk fogadni. Még a papagájom is az otthoni kikötőben maradt!", "allat", []],

    ["apt", "Milyen apartmanok közül választhatok?", "Öt kiadó apartman várja: a Korvett, a Fregatt és a Schooner négyfős, a Dingi és a Kalóz kétfős. A Kalóz nevűre különösen büszke vagyok!", "apartmanok", [APT, B]],
    ["apt", "Melyikben van külön hálószoba?", "A négyfős apartmanokban: a Korvettben, a Fregattban és a Schoonerben. A Dingi és a Kalóz egyterű, kényelmes kajüt két fő részére.", "halo", [APT]],
    ["apt", "Melyik van a földszinten?", "A földszinten a Korvett, a Dingi és a Schooner található, az emeleten pedig a Fregatt és a Kalóz. Az emeletre lépcső vezet, amelyet a falábammal is vidáman megmászom!", "szint", [APT]],
    ["apt", "Van klíma?", "Igen, mindegyik apartmanban van klíma, hűt és fűt is. Trópusi melegben is hűvös fejjel kormányozhat!", "klima", [INV]],
    ["apt", "Van wifi és tévé?", "Igen, ingyenes wifi és tévé is van minden apartmanban. A palackposta mellett ez is megbízható!", "wifi", [INV]],
    ["apt", "Van ágynemű és törölköző?", "Igen, minden vendégünknek bekészítünk ágyneműt és törölközőt. Vászonvitorlával nem kell takaróznia!", "agynemu", [INV]],
    ["apt", "Milyen a konyha felszerelése?", "Van főzőlap, mikrohullámú sütő, hűtőszekrény, kávéfőző, vízforraló, kenyérpirító, edények és étkészlet. A hajószakács is megirigyelné!", "konyha", [INV]],
    ["apt", "Melyikben van mosógép?", "A Korvettben, a Fregattban és a Schoonerben van mosógép. A csíkos ingem is ott lett ilyen szép tiszta!", "mosogep", [INV]],
    ["apt", "Van hajszárító és vasaló?", "Hajszárító minden apartmanban van, vasalót és vasalódeszkát pedig kérésre adunk. Egy rendes kalóz haja és inge is rendben van!", "hajszarito", [INV]],
    ["apt", "Mi van az apartmanban?", "Teljes konyha, klíma, tévé, wifi, hajszárító, ágynemű, törölköző és még sok más. A felszerelési jegyzékben apartmanonként mindent megtalál, még azt is, hol keresse. Olyan ez, mint egy kincses térkép!", "felszereles", [INV]],
    ["apt", "Szabad dohányozni?", "Az apartmanokban nem, a teraszokon és az udvaron igen. Ez az elektromos cigarettára is vonatkozik. A pipámat én is kint gyújtom meg!", "dohany", []],

    ["baba", "Kaphatunk babaágyat?", "Igen, kérésre babaágyat és gyermekágyneműt is adunk, külön díj nélkül. A legkisebb matrózok is kényelmesen horgonyozhatnak le!", "babaagy", [INV]],
    ["baba", "Van etetőszék?", "Igen, két etetőszékünk van: egy a földszinten, egy az emeleten. Kapitányi szavamra, a pépes ebéd nálunk is ünnep!", "etetoszek", [INV]],
    ["baba", "Van babafürdető és pelenkázó?", "Igen, felfújható babafürdető és pelenkázó is van a házban. A fürdetés nálunk vihar nélkül, vidám pancsolással zajlik!", "babafurdeto", [INV]],
    ["baba", "Hol játszhatnak a gyerekek?", "Balra indulva, néhány lépésre játszóteres, éttermes strandot talál. Esős napokra pedig itt vannak a weboldal játékai. Kis matrózok, sorakozó!", "jatszoter", [JAT]],

    ["part", "Milyen messze van a strand?", "Jobbra indulva egy csendes kis strandot, balra pedig egy játszóteres, éttermes strandot talál. Mindkettő néhány lépésre van. A Zamárdi Nagystrand kerékpárral körülbelül öt perc alatt elérhető.", "strand", []],
    ["part", "Mi az a privát napozóstég?", "Egy nagy napozóstég a vízben, amelyet kizárólag a Zephyr vendégei használhatnak, ingyenesen. Sekély vízben, besétálva érhető el, és napernyő is van rajta. Kérem, lépjen óvatosan, mert csúszós lehet!", "steg", [SETA]],
    ["part", "Használhatunk kerékpárt és SUP-ot?", "Igen, a kerékpárok és a SUP-ok az udvar hátsó részében várják, és ingyen használhatja őket. Használat után kérjük, tegye vissza őket a helyükre. Amíg a hajóm horgonyon pihen, én is tekerek vagy evezek egyet!", "bicikli", []],
    ["part", "Lehet grillezni, bográcsozni?", "Igen, a hátsó udvarban kerti grillező és konyha várja, grilleszközökkel együtt, ingyenesen. Bográcsot és faszenet kérésre adunk, a faszenet pedig kérjük, használat után pótolja. A kíváncsi sirályokért nem vállalok felelősséget!", "grill", []],
    ["part", "Van mentőmellény?", "Igen, a mentőmellények ki vannak készítve, bármelyik vendégünk ingyen elviheti. Kapitányi szabály: előbb a mellény, aztán a csobbanás!", "melleny", [BIZT]],
    ["part", "Mit tegyek viharjelzéskor?", "Ha villogni kezd a viharjelző, kérem, induljon azonnal a part felé. Másodfokú jelzésnél fürdeni és vízre szállni is tilos. Ilyenkor a legbátrabb kalóz is a parton fütyörészik!", "vihar", [BIZT]],
    ["korny", "Mit nézzünk meg a környéken?", "Kerékpárral feltekerhet a Kőhegyi kilátóhoz, Zamárdi nyugati végén pedig megnézheti a Szamárkövet. A friss programokat a Rendezvények között találja. Csak egy jó adag kíváncsiság kell hozzá!", "kornyek", [PROG, LAT]],

    ["korny", "Hogyan jutunk át Tihanyba?", "Szántódrévről komp viszi át Tihanyrévre, autóval és kerékpárral is. A kikötő innen nagyjából öt kilométer, az átkelés körülbelül nyolc perc. Az aktuális menetrendet és a jegyárakat a BAHART oldalán találja. Ezt a hullámot a kapitány is szereti!", "komp", [["Komp: menetrend", "https://bahart.hu"], TERK("Út a komphoz", "Szántódrév komp")]],
    ["korny", "Hol szállhatunk sétahajóra?", "A balatoni hajójáratokat a BAHART indítja, a menetrendjük szezononként változik. Kérem, indulás előtt nézze meg a menetrendet a honlapjukon. Ott Ön az utas, én pedig csak irigykedem a partról!", "hajo", [["Hajómenetrend", "https://bahart.hu"]]],
    ["korny", "Hogyan jöhetünk vonattal, busszal?", "Zamárdinak saját vasútállomása van a Szabadság téren. A pontos indulási időket a MÁV menetrendjében találja, ahol a buszjáratokat is megnézheti.", "vonat", [["Menetrend", "https://jegy.mav.hu"], TERK("Vasútállomás", "Zamárdi vasútállomás")]],
    ["korny", "Hol vásárolhatunk be?", "A térképen egyetlen érintéssel megmutatom a közeli élelmiszerboltokat és az aktuális nyitvatartásukat. Tele kamrával könnyebb a hajózás!", "bolt", [TERK("Boltok a térképen", "élelmiszerbolt Zamárdi")]],
    ["korny", "Hol lehet étkezni a közelben?", "Ezeket ajánlom:\n• Paprika Csárda, Honvéd utca 1.: egész évben nyitva, naponta 11:00–22:00, házhoz is szállít\n• Patkó Büfé, Táncsics Mihály utca 7.: balatoni büfé helyi alapanyagokból\n• Chef Beach, Táncsics Mihály utca 27.: étterem és bár a parton, a Táncsics strandon (becenevén T-Beach), a Gáspár András utca sarkánál, szezonban 11:00–22:00\n• Büfésor a zamárdi kikötőnél\nIndulás előtt kérjük, ellenőrizze a nyitvatartást. Éhes matrózzal nem jó vitázni!", "etterem", [["+36 20 961 9706 – Paprika Csárda", "tel:+36209619706"], TERK("Paprika Csárda", "Paprika Csárda Zamárdi Honvéd utca 1"), TERK("Patkó Büfé", "Patkó Büfé Zamárdi Táncsics Mihály utca 7"), TERK("Chef Beach", "Chef Beach Zamárdi Táncsics Mihály utca 27"), TERK("Éttermek a térképen", "étterem Zamárdi")]],
    ["korny", "Van a közelben piac?", "Termelői piac a Patkó Büfé udvarán van, a Táncsics Mihály utca 7. alatt: tavasztól szeptember végéig, vasárnaponként 8:00 és 12:00 között. Helyi termelők árulnak. Indulás előtt kérjük, ellenőrizze, hogy aznap nyitva van-e.", "piac", [TERK("Patkó Büfé", "Patkó Büfé Zamárdi Táncsics Mihály utca 7"), TERK("Piac a térképen", "termelői piac Zamárdi")]],
    ["korny", "Hol van orvos, ügyelet?", "Az orvosi ügyelet országos száma az 1830. Ott megmondják, hová forduljon. Életveszély esetén azonnal hívja a 112-t! Elsősegélycsomagot az apartman konyhaszekrényének tetején talál.", "orvos", [U1830, ["112", "tel:112"], BIZT]],
    ["korny", "Hol van gyógyszertár?", "Zamárdiban a Kossuth utca 9. szám alatt van gyógyszertár. Június elejétől augusztus végéig hétköznap 8:00–12:30 és 13:00–18:00, szombaton 8:00–12:00, az év többi részében hétköznap 8:00–12:30 és 13:00–16:30 között tart nyitva. Indulás előtt érdemes telefonálni. Elsősegélycsomagot az apartman konyhaszekrényének tetején talál.", "patika", [["+36 84 348-733", "tel:+3684348733"], TERK("Térkép", "Gyógyszertár Zamárdi Kossuth utca 9")]],
    ["korny", "Hol van fogorvos?", "Zamárdiban, a Honvéd utca 2. szám alatt található a fogászat. Kérjük, előzetesen telefonáljon. Ha nem éri el őket, az 1830-as orvosi ügyeleti számon megmondják, hová fordulhat.", "fogorvos", [["+36 84 348-936", "tel:+3684348936"], U1830]],
    ["korny", "Hol van állatorvos?", "A legközelebbi állatorvos Szántódon van. Kérem, telefonáljon, mielőtt elindul.", "allatorvos", [["+36 30 927-1500", "tel:+36309271500"], ["+36 84 348-998", "tel:+3684348998"]]],
    ["korny", "Hol van bankautomata, posta, benzinkút?", "Ezeket a térképen találja meg a legpontosabban, az aktuális nyitvatartással együtt. Koppintson arra, amelyiket keresi!", "terkep", [TERK("Bankautomata", "bankautomata Zamárdi"), TERK("Posta", "posta Zamárdi"), TERK("Benzinkút", "benzinkút Zamárdi"), TERK("Taxi", "taxi Zamárdi"), TERK("Autótöltő", "elektromos autótöltő Zamárdi")]],

    /* csak beírt kérdésre (nincs gombja): összetett, hétköznapi kérdések egyenes válasza */
    ["", "Elmehetek biciklivel Tihanyba?", "Igen! Szántódrévig nagyjából öt kilométert kell tekerni, onnan pedig a komp a kerékpárját is átviszi Tihanyrévre, körülbelül nyolc perc alatt. A komp egész évben jár, a kerékpárra külön jegyet kell váltani. Ilyen túrára a falábammal is nyeregbe pattannék!", "bictihany", [["Komp: menetrend", "https://bahart.hu"], TERK("Út a komphoz", "Szántódrév komp")]],
    ["", "Merre lehet kerékpározni?", "A Balatoni Bringakör Zamárdin is áthalad. Az egyik irányban Siófok felé vezet, oda nagyjából nyolc-kilenc kilométer az út, a másik irányban pedig Szántód és Balatonföldvár felé. Aki bírja szusszal, az egész tavat körbetekerheti!", "bringakor", [TERK("Siófok iránya", "kerékpárút Zamárdi Siófok"), TERK("Szántód iránya", "Szántódrév komp")]],
    ["", "Hogyan vehetek jegyet a kompra?", "Kompjegyet a szántódrévi és a tihanyrévi kikötő pénztárában vehet, készpénzzel (forint vagy euró), bankkártyával vagy SZÉP-kártyával. Gyalogos és kerékpáros jegyet az interneten, a BAHART oldalán is válthat. A 2026-os árak: felnőtt 1000 forint, 14–25 éveseknek 500, 14 év alatt ingyenes, kerékpár 400, személyautó 3000–3100 forint. Indulás előtt kérjük, nézze meg az aktuális árat.", "kompjegy", [["BAHART honlapja", "https://bahart.hu"], ["BAHART: +36 84 310 050", "tel:+3684310050"]]],
    ["", "Van gyerekbicikli?", "Kerékpárokat ingyenesen biztosítunk, de hogy gyermekméretű kerékpár vagy gyerekülés is rendelkezésre áll-e, azt kérjük, érkezés előtt telefonon érdeklődje meg.", "gyerekbic", [TEL]],
    ["", "Mehet a gyerek SUP-ra?", "Gyermek csak felnőtt felügyeletével és mentőmellényben menjen vízre. Mentőmellényt ingyenesen biztosítunk. Viharjelzés esetén kérjük, azonnal jöjjenek ki a partra!", "supgyerek", [BIZT]],
    ["", "Mély a víz?", "A privát napozóstégünknél sekély a víz, a stég besétálva érhető el. Vigyázat: a parttól nagyjából 300–400 méterre egy 4–6 méter mély árok húzódik, ahol hirtelen mélyül a víz. Kisgyermeket a vízben soha ne hagyjon felügyelet nélkül!", "viz", [BIZT]],
    ["", "Van reggeli?", "Az apartmanokban felszerelt konyha várja, ahol kényelmesen elkészítheti a reggelit. A közelben étkezési lehetőségeket is talál. Ha a szállásadótól szeretne reggelit kérni, kérjük, hívja telefonon.", "reggeli", [TERK("Éttermek a térképen", "reggeli Zamárdi"), TEL]],
    ["", "Van terasz vagy erkély?", "A Korvettnek, a Dinginek, a Kalóznak és a Schoonernek terasza van, a Fregattnak pedig a hálószobából nyíló erkélye. Innen a kapitány is szívesen szemléli a világot!", "terasz", [APT, SETA]],
    ["", "Látszik a Balaton az apartmanból?", "A Balaton néhány lépésre van a háztól. Hogy melyik apartman teraszáról mi látszik, azt a virtuális sétában valódi fotókon is megnézheti, vagy telefonon is megkérdezheti.", "panorama", [SETA, TEL]],
    ["", "Van saját fürdőszoba?", "Igen, minden apartmannak saját, zuhanyzós fürdőszobája van. Egy rendes kalóz is megfürdik néha!", "furdo", [INV]],
    ["", "Foglalhatok telefonon?", "A foglalásra itt, a weboldalon van a leggyorsabb lehetőség: azonnal látja a szabad napokat. Ha elakad, vagy inkább beszélne valakivel, hívja a szállásadót!", "telfogl", [B, TEL]],
    ["", "Mit nézzünk meg Tihanyban?", "A tihanyi apátságot, a Belső-tavat és a régi falu utcáit érdemes megnézni. A kilátás az apátságtól a legszebb. Szántódrévről komp viszi át Tihanyba. Onnan még az én hajóm is látszana!", "tihany", [TERK("Út a komphoz", "Szántódrév komp"), TERK("Tihany a térképen", "Tihanyi Bencés Apátság")]],

    ["jatek", "Megnézhetem előre az apartmanokat?", "Igen, a virtuális sétában valódi fotókon járhatja be a házat, az apartmanokat és a kertet, egészen a napozóstégig. Telefonon és számítógépen egyaránt működik. Ehhez még faláb sem kell!", "seta", [SETA]],
    ["jatek", "Működik VR-szemüveggel?", "Igen, a virtuális séta Meta Quest szemüvegben is bejárható. Ott a legszebb az élmény, és még a falábam sem nyikorog közben!", "vr", [SETA]],
    ["jatek", "Milyen játékok vannak?", "Vitorlásverseny, vitorlás sakk, Balatoni Vitorlás Mahjong és pizza a kacsáknak. Kis és nagy matrózoknak egyaránt jut kihívás!", "jatekok", [JAT]]
  ];
  const AGY = window.ZephyrKapitany, IDX = {}; QA.forEach((q, i) => { IDX[q[3]] = i; });   /* a kérdést a bagoly programja érti meg (agy.js) */
  /* több nyelv: az oldal nyelvén szólnak a gombok; a beírt kérdésre azon a nyelven válaszol, amelyiken írták (nyelvek/*.js) */
  const HUN = { sz: { cim: "Kérdezze a kapitányt", mezo: "Írja ide a kérdését…", gomb: "Kérdezek", apro: document.querySelector(".zk-apro").textContent, zar: "Bezárás", el: "A kapitány elrejtése", cats: Object.fromEntries(CATS),
    tip: { be: "Ahoj! Ha kérdése van, koppintson rám!", apartmanok: "Öt apartman várja. Segítsek választani?", szolgaltatasok: "Kerékpár, SUP, grillező: mind ingyen használható!", rendezvenyek: "Itt a friss programok! Merre induljunk?", latnivalok: "Tihanyba biciklivel is átjuthat. Elmondjam, hogyan?", biztonsag: "Előbb a mellény, aztán a csobbanás!" } } };
  let lap = "hu"; const NY = (k) => k !== "hu" && AGY.NYELV[k] || HUN, KER = (i, k) => (NY(k).QA && NY(k).QA[QA[i][3]]) || [QA[i][1], QA[i][2]], FEL = (l, k) => (NY(k).gomb && NY(k).gomb[l]) || l;
  const TELV = "A szállásadót telefonon éri el a legbiztosabban. Szívesen segít Önnek!";
  const HELLO = ["Ahoj, kedves Vendég! Kérdezzen bátran, a tollas kalapom alatt sok válasz lapul.", "Hajó, hó! Isten hozta a Zephyr fedélzetén. Miben lehetek a szolgálatára?", "Ahoj! Öt apartmanunk várja Önt. Válasszon egy kérdést, vagy írja be a sajátját!"];
  const NOPE = ["Erre most nincs válasz a hajónaplómban. Kérem, hívja a szállásadót, ő biztosan tudja! Egy jó kapitány tudja, mikor kell révkalauzt hívni.", "Ebben a szállásadó tud Önnek a legbiztosabban segíteni. Kérem, hívja fel telefonon! Én addig fényesítem a távcsövemet.", "A kapitány térképén ez a sziget még fehér folt! Kérem, kérdezze meg telefonon a szállásadót."];
  HUN.ui = { telv: TELV, hello: HELLO, nope: NOPE, melyik: "Melyikre gondolt pontosan?", biztos: "Nem vagyok benne biztos, hogy jól értettem. Erre gondolt?", tema: "Erről többet is tudok. Pontosan mi érdekli?", lemond: "A foglalás lemondásával és módosításával kapcsolatban kérem, hívja közvetlenül a szállásadót. Ő tudja Önnek pontosan elmondani a tudnivalókat.", hala: "Szívesen! Jó szelet kívánok, és várjuk Önt Zamárdiban!", hiba: "Ebben a szállásadó tud azonnal segíteni. Kérem, hívja fel most telefonon!", olto: "Porral oltó és elsősegélycsomag minden apartmanban van, a konyhaszekrény tetején. Tűz esetén azonnal hívja a 105-öt vagy a 112-t!" };
  /* vészhelyzeti mondatok: segélyhívó bizonytalan kérdésnél; jelzés ment a szállásadónak; a szállásadó telefongombja */
  Object.assign(HUN, { vedo: "Ha baj van, vagy valaki veszélyben van, azonnal hívja a 112-t!", jelzes: "A szállásadónak jelzést küldtem. Kérem, hívja fel őt is, és mondja meg, melyik apartmanban van.", host: "szállásadó" });
  if (AGY.NYELV.en) Object.assign(AGY.NYELV.en, { vedo: "If there is trouble or someone is in danger, call 112 at once!", jelzes: "I have sent an alert to the host. Please call him too and say which apartment you are in.", host: "host" });
  if (AGY.NYELV.de) Object.assign(AGY.NYELV.de, { vedo: "Bei Gefahr oder einem Notfall rufen Sie sofort die 112!", jelzes: "Ich habe den Gastgeber benachrichtigt. Bitte rufen Sie ihn auch an und sagen Sie, in welchem Apartment Sie sind.", host: "Gastgeber" });
  /* a többi 21 nyelv külön fájl (nyelv/kaloz-xx.json): csak akkor töltődik le, ha a vendég azt a nyelvet választja, vagy azon ír */
  const CSOMAG = "ar bn cs es fr hi hr id it ja ko nl pl pt ro ru sk tr ur vi zh".split(" "), UT = /(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/i.test(location.hostname) ? ["nyelv/", "../nyelv/"] : ["../nyelv/", "nyelv/"], TOLT = {};
  const kell = (k) => CSOMAG.includes(k) && !AGY.NYELV[k];
  const csomagot = (k) => !kell(k) ? Promise.resolve(true) : TOLT[k] || (TOLT[k] = (async () => { for (const b of UT) { try { const x = await fetch(b + "kaloz-" + k + ".json?v=@KALOZ_V@"); if (x.ok) { AGY.csomag(k, await x.json()); return true; } } catch (e) { /* a másik helyen próbálja */ } } delete TOLT[k]; return false; })());
  const bub = $("zkBub"), txt = $("zkTxt"), you = $("zkYou"), act = $("zkAct"), pir = $("zkPirate"), qs = $("zkQs"), cats = $("zkCats");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; let talkT = 0, nopeI = 0, cat = "fogl", cur = -1;
  function say(t, o) {
    o = o || {}; txt.dir = you.dir = ["ar", "ur"].includes(o.ny || lap) ? "rtl" : "ltr"; txt.textContent = t; you.hidden = !o.you; you.textContent = o.you || ""; act.textContent = "";
    (o.act || []).forEach(([l, u], i) => { let e; if (u === "book") { e = document.createElement("button"); e.type = "button"; e.setAttribute("data-book", ""); } else if (typeof u === "number") { e = document.createElement("button"); e.type = "button"; e.onclick = () => answer(u, "", null, o.ny); } else { e = document.createElement("a"); e.href = u; if (/^https/.test(u)) { e.target = "_blank"; e.rel = "noopener"; } } if (i || typeof u === "number") e.className = "alt"; e.textContent = FEL(l, o.ny || lap); act.appendChild(e); });
    bub.classList.toggle("zk-sos", !!o.sos); bub.classList.remove("pop"); void bub.offsetWidth; bub.classList.add("pop");
    clearTimeout(talkT); if (!o.mute) { pir.classList.add("zk-talk"); talkT = setTimeout(() => pir.classList.remove("zk-talk"), Math.min(6500, 900 + t.length * 34)); }
  }
  function bubView() { $("zkGorg").scrollTop = 0; nyit(); if (cur >= 0 || !calm) mutat(); }
  function answer(i, typed, meg, ny) { ny = ny || lap; const K = KER(i, ny); cur = i; const q = QA[i]; if (q[0] && q[0] !== cat) { cat = q[0]; paint(); } else mark(); say(K[1], { ny, you: typed || K[0], act: q[4].concat((meg || []).filter((k) => k in IDX && IDX[k] !== i).map((k) => [KER(IDX[k], ny)[0], IDX[k]])) }); bubView(); }
  function mark() { qs.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.i === cur)); }
  function paint() {
    cats.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.c === cat ? "true" : "false")); { const b = cats.querySelector('[aria-selected="true"]'); if (b && cats.scrollWidth > cats.clientWidth + 4) cats.scrollLeft = b.offsetLeft - cats.clientWidth / 2 + b.offsetWidth / 2; } qs.textContent = "";
    QA.forEach((q, i) => { if (q[0] !== cat) return; const b = document.createElement("button"); b.type = "button"; b.dataset.i = i; b.textContent = KER(i, lap)[0]; b.onclick = () => answer(i); qs.appendChild(b); }); mark();
  }
  CATS.forEach(([c, n]) => { const b = document.createElement("button"); b.type = "button"; b.dataset.c = c; b.setAttribute("role", "tab"); b.textContent = n; b.onclick = () => { cat = c; paint(); if (cats.scrollWidth > cats.clientWidth) cats.scrollTo({ left: b.offsetLeft - cats.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); }; cats.appendChild(b); });
  /* amire nincs biztos válasz, az név nélkül a tulajdonoshoz kerül (admin: Vendégkérdések), így bővül a szótár */
  function gyujt(q, ny) { try { if (window.ZEPHYR_API) fetch(window.ZEPHYR_API + "?r=kerdes_uj", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ q, lang: ny }), keepalive: true }).catch(() => {}); } catch (e) { /* a válaszadást nem zavarhatja */ } }
  /* vészhelyzet vagy komoly hiba: a tulajdonos azonnal e-mailt kap (kerdes_riaszt); a vendég csak akkor lát róla sort, ha a levél tényleg elment */
  const RIASZT_HAZ = ["csotores", "nemkapcsol", "forrotolto", "piritofust"], RIASZTVA = {};
  function riaszt(id, q, ny) {
    if (!id || !window.ZEPHYR_API || Date.now() - (RIASZTVA[id] || 0) < 300000) return; const t0 = txt.textContent;
    fetch(window.ZEPHYR_API + "?r=kerdes_riaszt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, q, lang: ny }), keepalive: true })
      .then((x) => x.json()).then((j) => { if (j && j.kuldve) { RIASZTVA[id] = Date.now(); if (txt.textContent === t0) { bub.classList.add("zk-sos"); txt.textContent = t0 + "\n" + NY(ny).jelzes; } } }).catch(() => {});
  }
  let eloN = 0, valasztott = "hu";
  $("zkAsk").addEventListener("submit", (e) => {
    e.preventDefault(); const inp = $("zkIn"), v = inp.value.trim(); if (!v) { inp.focus(); return; } inp.value = ""; if (innerWidth <= 700) inp.blur();
    /* ha a kérdés nyelvéhez még nincs itt a szótár, előbb letölti; addig is ott a segélyhívó gombja */
    const kn = AGY.sejt(v, lap), hi = [kn, valasztott].filter((k, i, l) => k && kell(k) && l.indexOf(k) === i);
    if (!hi.length) return felelj(v);
    const sor = ++eloN; cur = -1; mark(); say("…", { you: v, ny: lap, mute: true, act: [["112", "tel:112"], TEL] }); bubView();
    Promise.race([Promise.all(hi.map(csomagot)), new Promise((ok) => setTimeout(ok, 9000))]).then(() => { if (sor === eloN) felelj(v); });
  });
  function felelj(v) {
    const inp = $("zkIn");
    /* a gombok kérdése szó szerint beírva: biztosan a saját válasza jár hozzá */
    const n0 = AGY.norm0 ? AGY.norm0(v).replace(/[?!.\s]+$/, "") : ""; for (const k of new Set([lap, "hu", "en", "de"])) { const i = n0 ? QA.findIndex((q, j) => AGY.norm0(KER(j, k)[0]).replace(/[?!.\s]+$/, "") === n0) : -1; if (i >= 0) { eloN++; answer(i, v, null, k); return; } }
    const r = AGY.elemez(v, lap), ny = r.nyelv || "hu", ui = NY(ny).ui; if ((r.tipus === "nincs" || r.bizonytalan) && !(window.ZephyrElo && ZephyrElo.mi(v, ny))) gyujt(v, ny);
    const mond = (t, act, o) => { cur = -1; mark(); say(t, Object.assign({ you: v, ny, act: act || [] }, o)); bubView(); }, gomb = (k) => [KER(IDX[k], ny)[0], IDX[k]];
    if (r.tipus === "ures") { inp.focus(); return; }
    /* ha nem biztos a dolgában, a segélyhívót is mindig odateszi: baj esetén ne visszakérdezés legyen a válasz */
    const VEDO = " " + NY(ny).vedo, H112 = ["112", "tel:112"];
    /* élő adat az oldalról (vízállás, vízhő, szél, előrejelzés, viharjelzés, programok): elo.js – a vészhelyzet mindig előbbre való */
    const elo = !r.vetel && r.tipus !== "segitseg" && r.tipus !== "lemondas" && r.tipus !== "hiba" && window.ZephyrElo && ZephyrElo.mi(v, ny);
    if (elo) { const sor = ++eloN; mond("…", []); ZephyrElo.felel(elo, v, ny).then((x) => { if (sor === eloN) mond(x.t, x.act); }, () => { if (sor === eloN) mond(ui.telv, [TEL]); }); return; } eloN++;
    if (r.id === "olto") return mond(ui.olto, [[(NY(ny).tel || {})["105"] || "105 – tűzoltóság", "tel:105"], [(NY(ny).tel || {})["112"] || "112 – segélyhívó", "tel:112"]], { sos: true });
    if (r.tipus === "valasz") { if (r.id in IDX) answer(IDX[r.id], v, r.meg, ny); else mond(ui.telv, [TEL]); return; }
    if (r.tipus === "tudas") { const GB = { INV, SETA, BIZT, LAT, TEL, APT, B, JAT, PROG }, rid = (r.ids || [r.id]).find((k) => RIASZT_HAZ.includes(k)); mond(r.szoveg, r.gomb.map((g) => typeof g === "string" ? GB[g] : g[1][0] === "@" ? TERK(g[0], g[1].slice(1)) : g), { sos: !!rid }); riaszt(rid, v, ny); return; }
    if (r.tipus === "segitseg") { const van = r.id && !r.tel.some((x) => x[1] === TEL[1]); mond(r.szoveg, van ? r.tel.concat([[TEL[0] + " – " + NY(ny).host, TEL[1]]]) : r.tel, { sos: true }); riaszt(r.id, v, ny); return; }
    if (r.tipus === "kerdes") {
      if (r.lehet) return mond(r.bizonytalan ? ui.biztos + VEDO : ui.melyik, r.lehet.filter((k) => k in IDX).map(gomb).concat(r.bizonytalan ? [TEL, H112] : r.lehet.includes("telefon") ? [TEL] : []));
      cat = r.tema; paint(); return mond(ui.tema, QA.map((q, i) => [q, i]).filter((x) => x[0][0] === r.tema).slice(0, 5).map((x) => [KER(x[1], ny)[0], x[1]]));
    }
    if (r.tipus === "hiba") return mond(ui.hiba, [TEL]);
    if (r.tipus === "lemondas") return mond(ui.lemond, [TEL]);
    if (r.tipus === "koszon") return mond(ui.hello[1]);
    if (r.tipus === "hala") return mond(ui.hala);
    mond(ui.nope[nopeI++ % ui.nope.length] + VEDO, [TEL, H112]);
  }

  /* ================= FIGURA – ezt a részt váltja majd az új, 3D-s kalóz. Amit tudnia kell: seta(x), leul(), felall(), mutat(), beszéd (zk-talk osztály) ================= */
  const K = $("kapitany"), hordo = $("zkHordo"), test = $("zkTest"), R = {}; test.querySelectorAll("[data-r]").forEach((e) => { R[e.dataset.r] = e; });
  const F = { x: 0, ul: false, jar: 0, dolog: 0 }; let ph = 0, haza = 0, talaj = 0;
  const PIH = { x: 0, y: 0, dol: 0, fal: 0, falr: 0, csi: 0, csir: 0, al: 0, ka: 0 }, P = Object.assign({}, PIH);   /* póz: a hossz egysége a figura magassága, a szög fok */
  /* 2026-12-22 (Balázs): a kapitány nem járhat a tartalom előtt – a szakaszok közti hajókötélen sétál, kisebb méretben; a talpa görgetéskor is a kötélen marad */
  let kotel = null; const KM = .5, kotelY = () => { const r = kotel.getBoundingClientRect(); return r.top + r.height * .34 - (innerHeight - (parseFloat(getComputedStyle(pir).bottom) || 6)); };
  function rajz() {
    pir.style.transformOrigin = kotel ? "49% 99%" : "";   /* a talpánál kicsinyítünk */
    pir.style.transform = kotel ? `translate3d(${P.x - ph * .2914}px,${kotelY() + P.y * ph * KM}px,0) scale(${KM})` : `translate3d(${P.x - ph * .2914}px,${P.y * ph}px,0)`; test.style.transform = `rotate(${P.dol}deg)`;
    R.falab.style.transform = `translateY(${-P.fal * ph}px) rotate(${P.falr}deg)`; R.csizma.style.transform = `translateY(${-P.csi * ph}px) rotate(${P.csir}deg)`; R.alkar.style.transform = `rotate(${P.al}deg)`; R.kampo.style.transform = `rotate(${P.ka}deg)`;
  }
  const sima = (t) => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  let nemzedek = 0;   /* új parancs a régit leállítja */
  const keret = (ms, f, n) => new Promise((ok, no) => { const t0 = performance.now(); (function l(t) { if (n !== nemzedek) return no(0); const q = Math.min(1, Math.max(0, (t - t0) / ms)); f(q); rajz(); if (q < 1) requestAnimationFrame(l); else ok(); })(t0); });
  const valt = (cel, ms, n) => { const tol = Object.assign({}, P); return keret(ms, (q) => { const e = sima(q); for (const k in cel) P[k] = tol[k] + (cel[k] - tol[k]) * e; }, n); };
  const var_ = (ms, n) => keret(ms, () => {}, n);
  /* séta: faláb – csizma – faláb; a lépő láb emelkedik és a haladás irányába lendül, a test a másik láb fölé dől */
  async function seta(cel, n, toltat) {
    const x0 = P.x, d = cel - x0, ir = Math.sign(d) || 1, seb = ph * (kotel ? .42 : .52), ms = Math.abs(d) / seb * 1000, lep = Math.max(2, Math.round(ms / 560)); if (Math.abs(d) < 4) return;
    await keret(lep * 560, (q) => {
      const c = q * lep, i = Math.min(lep - 1, Math.floor(c)), f = c - i, e = Math.sin(Math.PI * f), fal = i % 2 === 0, v = Math.sin(Math.PI * (f - .5));
      P.x = x0 + d * (i + sima(f) * .82 + f * .18) / lep; P.fal = fal ? e * .03 : 0; P.csi = fal ? 0 : e * .036; P.falr = fal ? -ir * v * 7 * 1 : ir * v * 5; P.csir = fal ? ir * v * 5 : -ir * v * 8;
      P.dol = (fal ? 1 : -1) * e * 2.6 + ir * 1.4; P.y = -e * (fal ? .006 : .014); P.al = Math.sin(Math.PI * c) * 9 - 6; P.ka = toltat ? 0 : Math.sin(Math.PI * c) * -8 + 6; if (toltat) { hordoX = toltat === -1 ? Math.min(hordoX, P.x - ph * .36) : Math.max(hordoX, P.x + ph * .36); hordoRajz(Math.sin(Math.PI * c * 2) * 1.6); }
    }, n); await valt({ y: 0, dol: 0, fal: 0, csi: 0, falr: 0, csir: 0, al: 0, ka: 0 }, 160, n);
  }
  let hordoX = 0; const hordoRajz = (fok) => { hordo.style.transform = `translate3d(${hordoX - hordo.offsetWidth / 2}px,0,0) rotate(${fok || 0}deg)`; };
  async function leul(n, y0) {
    y0 = y0 === undefined ? .0858 : y0;   /* y0: hol ül a keret – az oldal alján .0858, a saját sarkában a nagy hordón -.0188 */
    if (F.ul) return; await valt({ y: Math.min(-.035, y0 - .06), al: -14, ka: 14 }, 190, n); pir.classList.add("zk-ul"); F.ul = true; P.y = y0 - .0308; await valt({ y: y0, al: -26, ka: 30, dol: 0 }, 230, n); await valt({ y: y0 - .0048 }, 90, n); await valt({ y: y0 }, 110, n); if (!jelenet) K.classList.add("zk-kesz");
  }
  async function felall(n) { if (!F.ul) return; K.classList.remove("zk-kesz"); await valt({ y: .05, dol: 2 }, 170, n); pir.classList.remove("zk-ul"); F.ul = false; P.y = -.03; await valt({ y: 0, dol: 0, al: 0, ka: 0 }, 200, n); }
  const parancs = (fn) => { const n = ++nemzedek; F.dolog = 1; return fn(n).then(() => { F.dolog = 0; }, () => {}); };
  /* magyaráz: felemeli a kezét, közben integet vele, a kampó is mozdul */
  function mutat() { if (calm || !F.ul || F.dolog) return; parancs(async (n) => { await valt({ al: 112, dol: -1.5 }, 320, n); for (let i = 0; i < 3; i++) { await valt({ al: 92, ka: 18 }, 170, n); await valt({ al: 120, ka: 34 }, 170, n); } await valt({ al: -26, ka: 30, dol: 0 }, 380, n); }); }
  /* ---- lélegzés ülve: folyamatos, alig látható ---- */
  if (!calm) (function l(t) { if (F.ul && !F.dolog && !document.hidden) { P.dol = Math.sin(t / 1900) * .7; P.al = -26 + Math.sin(t / 1500) * 2; P.ka = 30 + Math.sin(t / 1700) * 2.4; rajz(); } requestAnimationFrame(l); })(0);
  const SZEL = document.querySelector("#apartmanok .wrap"); let kicsi = false;
  function hely0() { const w = document.documentElement.clientWidth, r = SZEL ? SZEL.getBoundingClientRect().right - 16 : w, m = w - r - 12, nagy = Math.min(310, Math.max(230, innerHeight * .34)), f = Math.min(nagy, m / .62); kicsi = innerWidth <= 1100 || f < 136; K.classList.toggle("zk-kicsi", kicsi); if (kicsi) { K.style.removeProperty("--ph"); K.style.removeProperty("--jobb"); } else { K.style.setProperty("--ph", Math.round(f) + "px"); K.style.setProperty("--tipw", Math.round(m - 6) + "px"); K.classList.toggle("zk-szuk", m < 180); K.style.setProperty("--jobb", Math.round(Math.min(34, Math.max(12, (m - f * .62) / 2 + 12))) + "px"); } }
  function meret() { hely0(); if (jelenet) { ph = pir.offsetHeight; if (F.ul) { P.x = ulX(); rajz(); } return; } ph = pir.offsetHeight; haza = document.documentElement.clientWidth - parseFloat(getComputedStyle(K).getPropertyValue("--jobb")) - ph * .31; if (F.ul || calm) { hordoX = haza; P.x = haza; hordoRajz(); rajz(); } }

  /* ================= VISELKEDÉS ================= */
  const tar = { get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* privát mód */ } } };
  const panel = $("zkPanel"), tip = $("zkTip"), hivo = $("zkHivo"); let tipT = 0, utolso = 0, szakasz = "", lattam = new Set(), setak = 0, itt = false;
  /* ===== INFORMÁCIÓS PULT (2026-12-18, Balázs): a kérdező buborék otthon a szekcióban áll; ha a kalózra máshol kattintanak, mellé ugrik, bezáráskor visszatér ===== */
  const S = document.getElementById("infopult"), hely = $("zksHely"), doboz = S && S.querySelector(".zks-doboz"); let otthon = false, jelenet = false;
  /* a sarok képe (1672×941): a hordó közepe x = 485 (29,0%), a teteje y ≈ 412, a talpa y ≈ 775. A kalóz a hordó ELŐTT jár a deszkán (talpa y = 835),
     a hordóhoz érve egyet hátralép (y = 790), majd felugrik, és úgy ül le, hogy a csípője a hordó tetejére kerüljön (a keret teteje y = -86 → P.y = -0,081) */
  const ULY = -.081, HATRA = -.053, ulX = () => doboz.clientWidth * .2901;
  function jelenetbe() { if (jelenet) return; doboz.appendChild(pir); pir.classList.add("zks-benn"); jelenet = true; ph = pir.offsetHeight; }
  function jelenetbol() { if (!jelenet) return; K.insertBefore(pir, hordo.nextSibling); pir.classList.remove("zks-benn"); jelenet = false; ph = pir.offsetHeight; }
  const sarokLatszik = () => { if (!S) return false; const r = S.getBoundingClientRect(); return r.top < innerHeight * .75 && r.bottom > innerHeight * .25; };
  /* a pergamentekercs: kinyitás / feltekerés (a magasságát a rúd mozgásához figyeljük) */
  function tekercs(nyit) { panel.classList.toggle("zk-tekert", !nyit); $("zkRud").setAttribute("aria-expanded", nyit ? "true" : "false"); }
  if ("ResizeObserver" in window) new ResizeObserver(() => panel.style.setProperty("--zh", panel.offsetHeight + "px")).observe(panel);
  $("zkRud").onclick = () => { const ny = panel.classList.contains("zk-tekert"); tekercs(ny); if (ny && innerWidth > 700) setTimeout(() => $("zkIn").focus({ preventScroll: true }), 700); };
  /* saját, piros görgetősáv a pergamenen: mutatja, hogy a lap görgethető; húzni és kattintani is lehet */
  (function () {
    const g = $("zkGorg"), sav = $("zkSav"), fog = sav.querySelector("i"); let th = 0;
    function friss() {
      const ch = g.clientHeight, sh = g.scrollHeight; if (!ch || sh <= ch + 2) { sav.hidden = true; return; } sav.hidden = false;
      sav.style.top = g.offsetTop + 4 + "px"; sav.style.height = ch - 8 + "px"; sav.style.left = g.offsetLeft + g.offsetWidth - 14 + "px";
      const tr = ch - 8; th = Math.max(38, tr * ch / sh); fog.style.height = th + "px"; fog.style.top = (tr - th) * g.scrollTop / (sh - ch) + "px";
    }
    g.addEventListener("scroll", friss, { passive: true }); addEventListener("resize", friss);
    if ("ResizeObserver" in window) { const ro = new ResizeObserver(friss); ro.observe(g); ro.observe(panel); }
    new MutationObserver(friss).observe(g, { childList: true, subtree: true, characterData: true });
    const ide = (y) => { const r = sav.getBoundingClientRect(), tr = r.height - th; g.scrollTop = Math.max(0, Math.min(1, (y - r.top - th / 2) / tr)) * (g.scrollHeight - g.clientHeight); };
    sav.addEventListener("pointerdown", (e) => { e.preventDefault(); sav.setPointerCapture(e.pointerId); ide(e.clientY); const mv = (ev) => ide(ev.clientY), up = () => { sav.removeEventListener("pointermove", mv); sav.removeEventListener("pointerup", up); }; sav.addEventListener("pointermove", mv); sav.addEventListener("pointerup", up); });
    setTimeout(friss, 300);
  })();
  function panelHaza() { if (!hely) return; hely.appendChild(panel); tekercs(otthon && (F.ul || !jelenet || pir.hidden)); panel.hidden = false; panel.style.bottom = panel.style.maxHeight = ""; K.classList.remove("zk-nyitva", "zk-bill"); }
  const nyitva = () => !panel.hidden && panel.parentNode === K;
  function nyit(fokusz) { tipZar(); if (nyitva()) return; if (hely && sarokLatszik()) { if (fokusz && innerWidth > 700) $("zkIn").focus({ preventScroll: true }); return; } if (hely) K.insertBefore(panel, K.firstChild); tekercs(true); panel.hidden = false; K.classList.add("zk-nyitva"); if (itt && !F.ul && !calm) hazaMegy(); if (fokusz && innerWidth > 700) $("zkIn").focus({ preventScroll: true }); }
  function csuk() { if (hely) { const ny = nyitva(); panelHaza(); if (ny && kicsi && !otthon) kicsiBe(); return; } panel.hidden = true; K.classList.remove("zk-nyitva", "zk-bill"); }
  function tipZar() { clearTimeout(tipT); tip.hidden = true; }
  function szol(t, ms) { if (K.classList.contains("zk-szuk") || kicsi || nyitva() || !itt || otthon || !odaert()) return;   /* a nyitóképen nincs buborék (2026-12-18, 4. pont) */ tip.hidden = true; void tip.offsetWidth; tip.textContent = t; tip.hidden = false; utolso = Date.now(); pir.classList.add("zk-talk"); setTimeout(() => pir.classList.remove("zk-talk"), Math.min(3200, 600 + t.length * 45)); clearTimeout(tipT); tipT = setTimeout(tipZar, ms || 7000); }
  const hazaMegy = () => parancs(async (n) => { await valt({ y: 0, dol: 0, fal: 0, csi: 0, falr: 0, csir: 0 }, 120, n); await seta(haza, n); await leul(n); });
  /* időnként feláll, sétál egyet az oldal alján, körülnéz, majd visszaül */
  const kozepKotel = () => [...document.querySelectorAll(".rope")].find((r) => { const y = r.getBoundingClientRect().top; return y > innerHeight * .3 && y < innerHeight * .85; });
  const korut = (mondat) => parancs(async (n) => {
    const k = kozepKotel(); if (!k) { if (mondat) szol(mondat); return; }
    try {
      tipZar(); await felall(n); await seta(innerWidth + ph * .6, n); pir.style.zIndex = 1; kotel = k; P.x = innerWidth + ph * .3; rajz();
      await seta(innerWidth * .6, n); await valt({ al: 112 }, 300, n); for (let i = 0; i < 3; i++) { await valt({ al: 94 }, 170, n); await valt({ al: 118 }, 170, n); } await valt({ al: 0 }, 260, n); await var_(500, n); await seta(innerWidth + ph * .3, n);
    } finally { kotel = null; pir.style.zIndex = ""; }
    P.x = innerWidth + ph * .6; rajz(); await seta(haza, n); await leul(n); if (mondat) szol(mondat); });
  async function bejon() {
    K.hidden = false; itt = true; if (otthon) { hordo.style.visibility = "hidden"; K.classList.add("zk-otthon"); return; } meret();   /* már a saját sarkában ül */ if (calm) { F.ul = true; pir.classList.add("zk-ul"); Object.assign(P, { y: .0858, al: -26, ka: 30 }); meret(); K.classList.add("zk-kesz"); return; }
    if (kicsi) { kicsiBe(); return; }
    P.x = innerWidth + ph * .9; hordoX = P.x - ph * .36; hordoRajz(); rajz();   /* jobbról, a margón gurítja be a hordóját – nem a kártyák előtt */
    await parancs(async (n) => { await var_(300, n); await seta(haza + ph * .36, n, -1); hordoX = haza; hordoRajz(); await var_(250, n); await seta(haza, n); await leul(n); szol(NY(lap).sz.tip.be, 6500); });
  }
  /* kis arckép a sarokban: koppintásra jön elő a figura és a kérdező tábla, bezáráskor visszabújik */
  function kicsiBe() { nemzedek++; F.dolog = 0; F.ul = false; pir.classList.remove("zk-ul"); K.classList.remove("zk-kesz"); tipZar(); pir.hidden = hordo.hidden = $("zkEl").hidden = true; hivo.hidden = false; }
  function elbujik() { nemzedek++; F.dolog = 0; csuk(); tipZar(); itt = false; pir.hidden = hordo.hidden = $("zkEl").hidden = true; hivo.hidden = false; tar.set("zkEl", "1"); }
  function elojon(nyisd) { if (otthon) { hivo.hidden = true; tar.set("zkEl", ""); itt = true; K.hidden = false; pir.hidden = hordo.hidden = $("zkEl").hidden = false; if (!F.ul) parancs(beSarok); if (nyisd) nyit(true); return; } hivo.hidden = true; pir.hidden = hordo.hidden = $("zkEl").hidden = false; tar.set("zkEl", ""); itt = true; K.hidden = false; F.ul = false; pir.classList.remove("zk-ul"); Object.assign(P, PIH); ph = 0; meret(); P.x = innerWidth + ph * .4; hordoX = haza; hordoRajz(); rajz(); if (calm) bejon(); else hazaMegy(); if (nyisd) nyit(true); }
  $("zkKat").onclick = () => nyitva() ? csuk() : nyit(true); tip.onclick = () => nyit(true); $("zkZar").onclick = csuk; $("zkEl").onclick = elbujik; hivo.onclick = () => elojon(true);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nyitva()) csuk(); });
  addEventListener("resize", () => { if (!itt) return; const e = kicsi; meret(); if (e !== kicsi && !otthon && !nyitva() && !tar.get("zkEl")) { if (kicsi) kicsiBe(); else elojon(); } });
  /* telefonon a billentyűzet fölé ugrik a buborék, hogy a beírt szöveg látsszon */
  if (window.visualViewport) { const vv = visualViewport, ig = () => { const b = nyitva() && innerWidth <= 700 && document.activeElement === $("zkIn") && innerHeight - vv.height > 120; K.classList.toggle("zk-bill", b); panel.style.bottom = b ? innerHeight - vv.height - vv.offsetTop + 8 + "px" : ""; panel.style.maxHeight = b ? vv.height - 20 + "px" : ""; }; vv.addEventListener("resize", ig); vv.addEventListener("scroll", ig); $("zkIn").addEventListener("blur", () => setTimeout(ig, 60)); }
  /* kíséri a nézelődést: új résznél megszólal (részenként egyszer, legalább 9 mp szünettel), minden másodiknál előbb sétál egyet */
  function figyel() {
    if (!("IntersectionObserver" in window)) return; const o = new IntersectionObserver((l) => { l.forEach((x) => { if (x.isIntersecting) { szakasz = x.target.id; clearTimeout(figyel.t); figyel.t = setTimeout(szoljHa, 1300, x.target.id); } }); }, { rootMargin: "-45% 0px -45% 0px" });
    Object.keys(HUN.sz.tip).forEach((k) => { const e = k !== "be" && document.getElementById(k); if (e) o.observe(e); });
  }
  function szoljHa(id) { if (id !== szakasz || lattam.has(id) || !itt || otthon || nyitva()) return; if (!F.ul || F.dolog || Date.now() - utolso < 9000) { figyel.t = setTimeout(szoljHa, 2500, id); return; } lattam.add(id); const m = NY(lap).sz.tip[id]; if (!calm && !kicsi && kozepKotel() && ++setak % 2) korut(m); else { szol(m); mutat(); } }

  /* az oldal nyelvváltása: a buborék feliratai, gombjai és a köszöntés is vált; amíg egy nyelv szótára letöltődik, angolul szól */
  function nyelvre(k) {
    valasztott = k; if (kell(k)) csomagot(k).then((ok) => { if (ok && valasztott === k) nyelvre(k); });
    lap = k === "hu" || AGY.NYELV[k] ? k : AGY.NYELV.en ? "en" : "hu"; const z = NY(lap).sz, ir = (id, t) => { $(id).textContent = t; }; tipZar();
    ir("zkCim", z.cim); $("zkIn").placeholder = z.mezo; $("zkIn").setAttribute("aria-label", z.mezo); $("zkAsk").querySelector("button").textContent = z.gomb; document.querySelector(".zk-apro").textContent = z.apro;   /* a tábla az Információs pultba költözhet: nem a K alatt keressük */ K.setAttribute("aria-label", z.cim);
    for (const [id, t] of [["zkKat", z.cim], ["zkHivo", z.cim], ["zkZar", z.zar], ["zkEl", z.el]]) { $(id).setAttribute("aria-label", t); if (id !== "zkKat") $(id).title = t; }
    cats.querySelectorAll("button").forEach((b) => { b.textContent = z.cats[b.dataset.c]; }); cur = -1; paint(); say(NY(lap).ui.hello[0], { mute: true });
  }
  addEventListener("zephyr-lang", (e) => nyelvre(e.detail.lang));
  /* a saját sarkába: kisétál az oldal aljáról (a hordóját maga előtt tolva), majd a kép bal széléről besétál a sarkába, és felül a nagy hordóra */
  const beSarok = async (n) => {
    jelenetbe(); pir.style.visibility = ""; F.ul = false; pir.classList.remove("zk-ul"); Object.assign(P, PIH); P.x = -ph * .45; rajz(); await var_(200, n);
    await seta(ulX(), n); await valt({ y: 0, dol: 0 }, 140, n);
    /* egy lépés hátra (a hordó felé): a faláb, majd a csizma emelkedik, a test kicsit hátradől */
    await valt({ fal: .03, falr: 6, dol: -2.5, y: HATRA * .5 }, 230, n); await valt({ fal: 0, falr: 0, csi: .03, csir: -6, y: HATRA }, 230, n); await valt({ csi: 0, csir: 0, dol: 0 }, 150, n);
    /* nekiguggol, felugrik, és ráül a hordóra */
    await valt({ y: HATRA + .022, al: -18, ka: 18, dol: 1.5 }, 200, n);
    await valt({ y: ULY - .085, al: 40, ka: -30, dol: -1 }, 260, n); pir.classList.add("zk-ul"); F.ul = true;
    await valt({ y: ULY, al: -26, ka: 30, dol: 0 }, 240, n); await valt({ y: ULY + .006 }, 90, n); await valt({ y: ULY }, 120, n);
    if (panel.parentNode === hely) tekercs(true);
  };
  function sarokba() {
    if (otthon || !doboz) return; otthon = true; tipZar(); if (nyitva()) panelHaza(); K.classList.add("zk-otthon");
    if (kicsi && !tar.get("zkEl")) { nemzedek++; F.dolog = 0; pir.hidden = hordo.hidden = false; hivo.hidden = true; F.ul = false; }
    if (pir.hidden) { jelenetbe(); tekercs(true); return; }   /* elrejtette a látogató: nem erőltetjük */
    if (calm) { hordo.style.visibility = "hidden"; jelenetbe(); F.ul = true; pir.classList.add("zk-ul"); Object.assign(P, PIH, { x: ulX(), y: ULY, al: -26, ka: 30 }); rajz(); tekercs(true); return; }
    if (!itt || K.hidden || jelenet || kicsi) { hordo.style.visibility = "hidden"; parancs(beSarok); return; }
    parancs(async (n) => { await felall(n); await seta(innerWidth + ph * 1.1, n, true); hordo.style.visibility = "hidden"; await beSarok(n); });
  }
  function sarokbol() {
    if (!otthon) return; otthon = false; K.classList.remove("zk-otthon"); if (panel.parentNode === hely) tekercs(false); nemzedek++; F.dolog = 0; jelenetbol(); hordo.style.visibility = pir.style.visibility = "";
    F.ul = false; pir.classList.remove("zk-ul"); K.classList.remove("zk-kesz"); Object.assign(P, PIH);
    if (!itt || K.hidden || pir.hidden) { P.x = -9999; rajz(); return; }
    if (kicsi) { meret(); kicsiBe(); return; }
    meret(); hordoX = haza; hordoRajz();
    if (calm) { F.ul = true; pir.classList.add("zk-ul"); Object.assign(P, { x: haza, y: .0858, al: -26, ka: 30 }); rajz(); K.classList.add("zk-kesz"); return; }
    P.x = innerWidth + ph * .4; rajz(); hazaMegy();
  }
  if (S && doboz && "IntersectionObserver" in window) {
    panelHaza(); tekercs(false);   /* amíg a kapitány nem ül a hordóján, a tekercs fel van tekerve */
    new IntersectionObserver((l) => { l.forEach((x) => { if (x.intersectionRatio >= .3) sarokba(); else if (!x.isIntersecting) sarokbol(); }); }, { threshold: [0, .3] }).observe(S);
  }
  /* a sarokban ülő kapitány a nyelvvel együtt a szekció feliratait is váltja */
  const PULT = { hu: ["Kérdések és válaszok", "Információs <em>pult</em>", "Foglalás, érkezés, felszereltség, strand, környék: kérdezd a kapitányt! Ha leül a hordójára, mindenre válaszol."],
    en: ["Questions and answers", "Information <em>desk</em>", "Booking, arrival, equipment, beach, surroundings: ask the captain! Once he sits down on his barrel, he answers everything."],
    de: ["Fragen und Antworten", "Info<em>schalter</em>", "Buchung, Anreise, Ausstattung, Strand, Umgebung: Fragen Sie den Kapitän! Sobald er auf seinem Fass sitzt, beantwortet er alles."] };
  const HIVAS = { hu: "Kérdezzen bátran – a kapitány mindenre válaszol!", en: "Ask away – the captain answers everything!", de: "Fragen Sie ruhig – der Kapitän beantwortet alles!" };
  function pultNyelv(k) { const t = PULT[k] || PULT.en, e = (id) => document.getElementById(id); $("zkHivas").textContent = HIVAS[k] || HIVAS.en; if (!e("zksCim")) return; e("zksEy").textContent = t[0]; e("zksCim").innerHTML = t[1]; e("zksLead").textContent = t[2]; }
  addEventListener("zephyr-lang", (e) => pultNyelv(e.detail.lang)); if (document.documentElement.lang !== "hu") pultNyelv(document.documentElement.lang);
  paint(); if (document.documentElement.lang !== "hu") nyelvre(document.documentElement.lang); else say(HELLO[0], { mute: true });
  /* 2026-12-17 (Balázs): a nyitóképnél nem zavar – csak akkor indul befelé, amikor a látogató az apartmankínálatig görgetett (a rész teteje a képernyő közepéig ért).
     Sima visszagörgetéskor a helyén marad; ha a fenti Zephyr feliratra kattintva újraindul a nyitóműsor, eltűnik, és a következő legörgetéskor jön be újra. */
  const apR = document.getElementById("apartmanok"), odaert = () => !apR || apR.getBoundingClientRect().top <= innerHeight / 2; let hivas = 0;
  const amig = (f) => new Promise((ok) => { if (f()) return ok(); const nez = () => { if (!f()) return; removeEventListener("scroll", nez); removeEventListener("resize", nez); ok(); }; addEventListener("scroll", nez, { passive: true }); addEventListener("resize", nez); });
  async function jojjon() { const n = ++hivas; await amig(odaert); if (n !== hivas) return; if (!figyel.be) { figyel.be = 1; figyel(); } if (tar.get("zkEl")) { K.hidden = false; elbujik(); } else bejon(); }
  async function eltunik() { if (!figyel.kesz) return; otthon = false; jelenetbol(); K.classList.remove("zk-otthon"); pir.style.visibility = hordo.style.visibility = ""; const n = ++hivas; nemzedek++; F.dolog = 0; F.ul = false; itt = false; csuk(); tipZar(); K.hidden = true; pir.classList.remove("zk-ul"); K.classList.remove("zk-kesz"); Object.assign(P, PIH); await amig(() => !odaert()); if (n === hivas) jojjon(); }
  addEventListener("scroll", () => { if (!tip.hidden && !odaert()) tipZar(); }, { passive: true });
  { const zf = document.querySelector(".nav-logo"); if (zf) zf.addEventListener("click", (e) => { if (!(e.ctrlKey || e.metaKey || e.shiftKey || e.button > 0)) eltunik(); }); }
  /* indulás: a nyitóképernyő (intro) eltűnése és az apartmankínálathoz görgetés után; a képeket előbb megvárja, hogy ne darabokban jelenjen meg */
  (async () => {
    await Promise.all([...K.querySelectorAll(".zk-pb img, .zk-hordo")].map((i) => i.decode ? i.decode().catch(() => {}) : 0)); const intro = () => { const e = document.getElementById("intro"); return e && !e.hidden && e.isConnected; };
    while (intro() || document.hidden) await new Promise((ok) => setTimeout(ok, 400)); await new Promise((ok) => setTimeout(ok, 1500));
    figyel.kesz = true; jojjon();
  })();
})();
