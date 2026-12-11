// FILE: Assets/BR2/Game/G_05i_balaton_adat_1.cs
// BALATON REGATTA 2.0 – játékkód: 05i-balaton-adat.js (1/3. darab, eredeti sorok: 1–7).
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/I. A BALATON TÉRKÉPÉSZETI ADATAI (2026. nov. 14.) – a versenypálya valódi tája
           • a tó partvonala: OpenStreetMap (© OSM-közreműködők, ODbL) – HV_SHORE (06g), 2245 pont;
           • domborzat: 372×222 rács (0.0028° × 0.0019°, kb. 210 × 210 m), bájtonként 2 m a tó szintje (104,8 m tszf.) fölött – a nevezetes csúcsok
             valódi magassággal (Badacsony 437 m, Szent György-hegy 415 m, Gulács 393 m, Csobánc 376 m, Tóti-hegy 347 m, Hegyestű 337 m, Szigligeti várhegy 239 m,
             Tihany Csúcs-hegy 232 m, Fonyódi Várhegy 231 m, Kőhegy 219 m, Boglári Várdomb 165 m), köztük a dombság közelítő (generált) felszín;
           • felszínborítás (4 bit): 0 víz · 1 szántó · 2 szőlő · 3 erdő · 4 település · 5 nádas · 6 rét · 7 bazaltszikla · 8 strand – közelítő, a települések a valódi helyükön. */
        public static readonly BalMGrid BAL_M = new BalMGrid { lon0 = 17.17, lat0 = 46.67, dl = 0.0028, dp = 0.0019, nx = 372, ny = 222 };

        /// A 05i-balaton-adat.js betöltése: a darabok fájlszintű utasításai sorban.
        static void Load_05i()
        {
            Load_05i_1();
            Load_05i_2();
            Load_05i_3();
        }

        /// 05i-balaton-adat.js, 1. darab – ebben a darabban nincs fájlszintű végrehajtható utasítás (csak deklaráció).
        static void Load_05i_1()
        {
        }

        /// BAL_M alakja: { lon0, lat0, dl, dp, nx, ny } – a domborzati rács kezdőpontja (fok), lépésköze (fok) és mérete.
        public sealed class BalMGrid : JsObj
        {
            public double lon0;
            public double lat0;
            public double dl;
            public double dp;
            public double nx;
            public double ny;
        }
    }
}
