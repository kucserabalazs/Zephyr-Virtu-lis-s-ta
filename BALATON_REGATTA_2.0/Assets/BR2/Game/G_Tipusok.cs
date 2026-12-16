// FILE: Assets/BR2/Game/G_Tipusok.cs
// BALATON REGATTA 2.0 – típus-egyeztetés: a párhuzamosan átírt darabok által hivatkozott, de sehol nem definiált G-beli osztályok.
// Ahol a hiányzó típus egy már meglévő (sealed) osztállyal azonos JS-objektumot jelent, önálló osztály a használt tagok uniójával,
// és – ahol a mezőnevek ismertek – implicit átváltással a meglévő osztályból (így a hívások fordulnak).
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using static Zephyr.BR2.Game.G;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    /// FAM (05bz-csalad.js) típus-oldala. NEM a G-be ágyazva: a G-ben már van „public static FamApi FAM” mező, azonos nevű beágyazott
    /// osztály ütközne. A C# típus-környezetben (FAM.Character) a mezőt nem nézi, így ez a névtérszintű osztály oldódik fel;
    /// kifejezésben (FAM.CAST, FAM.rng …) továbbra is a G.FAM mező.   // EGYEZTETÉS: azonos a(z) FamApi / FAMM osztállyal
    public static class FAM
    {
        /// FAM.Character – a FAMM.Character leszármazottja (a JS-ben ugyanaz az osztály).   // EGYEZTETÉS: azonos a(z) FAMM.Character osztállyal
        public class Character : FAMM.Character
        {
            public Character(string key, JsObj o = null) : base(key, o) { }
        }
    }

    public static partial class G
    {
        // ================================================================== versenyhajó-állapotok
        /// A hajó-állapotok közös őse (játékos és ellenfél: x, z, b, v …). A VrBoat, VrBoat és VrBoat ebből ered.
        /// MEGJEGYZÉS: a „frequency, type, connect, start, stop” használat az azonos nevű „o” oszcillátor-változókból, a „str” a Js.str()-ből,
        /// a „Count” egy listából ered – nem a hajó tagjai, ezért nincsenek itt.
        public class VrBoat : JsObj
        {
            public double x, z, b, v;
            public string name;
            /// A 3D-modell (csoport) és a hajótest-objektum.
            public THREE.Object3D g, o;
            public THREE.Object3D lbl;
            public int i;
            public int next;
            public double? fin;   /* 2026-12-16: JS-ben null a befutásig – double-ként mindig „befutott” volt (az oktató futam 0,6 mp alatt véget ért) */
            public double pen, penLast, heel, yr, tack, lastTack, spinD, bumpT, gndT, errNext, spAv, ironT, spdK, ph, del, gkL, _dS, _ovT, _mkT, _rsN;
            public double? prevSide, _ls0;
            public bool started, spinOn, wide, errGW, aiTook, human, remote, _tkg;
            public bool? _sd0;
            public VrSpinSt spinA;
            public string _rel;
            public VrMk _mk;
            public VrBoat _ovBy;
            public RwWakeObj wk;
            public JsObj hmS;
            /// BR2-TODO: ismeretlen alakú belső jelzők (összevonás / szabály-állapot).
            public object _ms, _mi, _nk, _rsPre;
            public JsObj extra = new JsObj();

            // ---- Object3D-szerű elérés (néhány darab a hajó-állapotot a modellje helyett kezeli) – BR2-TODO: a g-re továbbít
            public THREE.Vector3 position => g?.position;
            public THREE.Euler rotation => g?.rotation;
            public THREE.Vector3 scale => g?.scale;
            public bool visible { get => g != null && g.visible; set { if (g != null) g.visible = value; } }
            public JsObj userData => g?.userData;
            public bool isMesh => g != null && g.isMesh;
            public THREE.Material material => g?.material;
            public void traverse(Action<THREE.Object3D> f) { if (g != null) g.traverse(f); }
        
            public double holdDir, lane;
            public string owner, key;
            public NetS netS;
            public bool go;
        }

        /* EGYESÍTVE: VrBoat – a definíció az egyesített osztályban */          // EGYEZTETÉS: azonos a(z) VrBoat osztállyal
        /* EGYESÍTVE: VrBoat – a definíció az egyesített osztályban */       // EGYEZTETÉS: azonos a(z) VrBoat osztállyal

        /* EGYESÍTVE: VrBoat – a definíció az egyesített osztályban */

        /// VRR elírt típusneve (vrRepCam).   // EGYEZTETÉS: azonos a VRR (VrRace) állapottal – BR2-TODO: a vrRepCam paraméterét VrRace-re javítani
        public sealed class dynamic_S : JsObj
        {
            public double x, z, b, v, lvl, msgT, t, sprayBurst;
            public VrRec rec;
            public VrReplay replay;
            public bool paused, menuPaused, calResume, seated, net, far;
            public Board raceMenu, repB, pauseB;
            public BoatCls cls;
            public VrCourse C;
            public THREE.Object3D pb, boat, env;
            public List<VrPt> marks;
            public List<VrBoat> riv;
            public string msg, st;
            public VrCal cal;
            public object calR;
            public Venue venue;
            public VrTil tiller;
            public RwWakeObj wake;
        }

        // ================================================================== pálya
        /* EGYESÍTVE: VrPt – a definíció az egyesített osztályban */

        /* EGYESÍTVE: VrPt – a definíció az egyesített osztályban */

        /* EGYESÍTVE: VrCourse – a definíció az egyesített osztályban */

        /* EGYESÍTVE: VrCourse – a definíció az egyesített osztályban */

        /* EGYESÍTVE: Venue – a definíció az egyesített osztályban */

        /* EGYESÍTVE: Venue – a definíció az egyesített osztályban */

        // ================================================================== kikötő, házak
        /// Téglalap (x0..x1, z0..z1).   // EGYEZTETÉS: azonos a(z) HouseBox / HbTp / StnBox / SchBoxT osztállyal
        public sealed class HbRect : JsObj
        {
            public double x0, x1, z0, z1;
            public static implicit operator HbRect(HouseBox b) => b == null ? null : new HbRect { x0 = b.x0, x1 = b.x1, z0 = b.z0, z1 = b.z1 };
            public static implicit operator HbRect(HbTp b) => b == null ? null : new HbRect { x0 = b.x0, x1 = b.x1, z0 = b.z0, z1 = b.z1 };
            public static implicit operator HbRect(StnBox b) => b == null ? null : new HbRect { x0 = b.x0, x1 = b.x1, z0 = b.z0, z1 = b.z1 };
            public static implicit operator HbRect(SchBoxT b) => b == null ? null : new HbRect { x0 = b.x0, x1 = b.x1, z0 = b.z0, z1 = b.z1 };
        }

        /// Ajtó (fal, középpont, szélesség).   // EGYEZTETÉS: azonos a(z) HouseDoor osztállyal
        public sealed class HbDoor : JsObj
        {
            public string wall;
            public double c, w;
            public static implicit operator HbDoor(HouseDoor d) => d == null ? null : new HbDoor { wall = d.wall, c = d.c, w = d.w };
        }

        /// Ház a mozgáshoz.   // EGYEZTETÉS: azonos a(z) House osztállyal
        public sealed class HbHouse : JsObj
        {
            public double x, z;
            public HbDoor dr;
            public string kind;
            public HbRect box;
        }

        /// Belső-építő környezet.   // EGYEZTETÉS: azonos a(z) HouseInner osztállyal
        public sealed class HouseCtx : JsObj
        {
            public double F;
            public static implicit operator HouseCtx(HouseInner h) => h == null ? null : new HouseCtx { F = h.F };
        }

        // ================================================================== felületek
        /* EGYESÍTVE: Board – a definíció az egyesített osztályban */

        /* EGYESÍTVE: PanelApi – a definíció az egyesített osztályban */

        /* EGYESÍTVE: PanelApi – a definíció az egyesített osztályban */         // EGYEZTETÉS: azonos a(z) PanelApi osztállyal

        /* EGYESÍTVE: HudApi – a definíció az egyesített osztályban */

        /* EGYESÍTVE: HudApi – a definíció az egyesített osztályban */             // EGYEZTETÉS: azonos a(z) HudApi osztállyal

        /// Üzemmód-horgok ({ tick, panel, hud }).
        public class ModeHooks : JsObj
        {
            public Action<double> tick;
            public Action<PanelApi> panel;
            public Action<HudApi> hud;
        
        }

        /* EGYESÍTVE: ModeHooks – a definíció az egyesített osztályban */       // EGYEZTETÉS: azonos a(z) ModeHooks osztállyal
    }
}
