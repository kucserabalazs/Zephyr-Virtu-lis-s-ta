// FILE: Assets/BR2/Game/G_05m_fiok.cs
using System;
using System.Collections.Generic;
using static Zephyr.BR2.Three.Js;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        /* =================================================================== 2/M. BALATON SAILING VR – JÁTÉKOSFIÓK (e-mailes regisztráció), 2026. nov. 14. 22:48
           A tulajdonos kérése: „Legyen e-mailes regisztráció a játékhoz, hogy a játék mindig tudja elmenteni az adott felhasználó adatait és eredményeit.”
           • Regisztráció: e-mail + név + jelszó; a szerver 6 jegyű megerősítő kódot küld e-mailben (a játékban beírva a fiók „ellenőrzött” lesz).
           • Belépés bármelyik eszközön (Quest, telefon, gép): a fiókba mentett név, beállítások, sorozat-állás, serlegek és futameredmények visszatöltődnek.
           • Mentés: minden futam után és minden beállítás-változáskor (3 mp-es késleltetéssel, összevonva) – a vegyes flottás futamok nem kerülnek bele.
           • A szerver a saját tárhely PHP-ja (api/index.php, jatekos_* végpontok). Ahol nincs szerver (pl. a GitHub-os tesztoldal), a fiók csak ezen az eszközön
             él (helyi mentés), és ezt a fiók-oldal ki is írja. */
        public static readonly AcctState ACCT = new AcctState { tok = null, fiok = null, srv = null, msg = "", err = "", busy = false, syncT = 0 };
        public static readonly List<string> ACCT_KEYS = new List<string> { "zephyr-jatekos", "zephyr-sorozat", "zephyr-trofeak", "zephyr-hajo", "zephyr-kormany", "zephyr-napszak", "zephyr-vr-nehezseg", "zephyr-vr-ules", "zephyr-bsvr", "zephyr-futamok" };

        public static void acctInit()
        {
            if (ACCT.init) return; ACCT.init = true;
            try { ACCT.tok = localStorage.getItem("zephyr-bsvr-token"); ACCT.fiok = JSON.parse(or_(localStorage.getItem("zephyr-bsvr-fiok"), "null")) as JsObj; } catch (Exception) { }
        }

        // JS async függvény → JsPromise (a réteg ütemezőjében oldódik fel).
        public static JsPromise<JsObj> acctApi(string r, object body)
        {
            return JsPromise.create<JsObj>((resolve, reject) =>
            {
                fetch("api/index.php?r=" + r, new JsObj { ["method"] = "POST", ["headers"] = new JsObj { ["Content-Type"] = "application/json" }, ["body"] = JSON.stringify(body ?? new JsObj()), ["cache"] = "no-store" })
                    .then((FetchResponse res) =>
                    {
                        res.json().then((object jv) =>
                        {
                            var j = jv as JsObj; ACCT.srv = true;
                            if (!res.ok) { reject(new Exception(j != null && j.truthy("message") ? Js.str(j["message"]) : "Hiba (" + res.status + ")")); return; }
                            resolve(j);
                        }).@catch(e => { ACCT.srv = false; reject(new Exception("nincs szerver")); });
                    })
                    .@catch(e => reject(e));
            });
        }

        public static void acctSet(string tok, JsObj fiok)
        {
            ACCT.tok = tok; ACCT.fiok = fiok;
            try { if (Js.truthy(tok)) localStorage.setItem("zephyr-bsvr-token", tok); else localStorage.removeItem("zephyr-bsvr-token"); localStorage.setItem("zephyr-bsvr-fiok", JSON.stringify(fiok)); } catch (Exception) { }
            if (fiok != null && fiok.truthy("nev"))
            {
                // BR2-TODO: a vrProfile() eredményének típusa a 05d-ből (name mezővel)
                try { var p = vrProfile(); if (!Js.truthy(p.name)) { p.name = fiok.str("nev"); localStorage.setItem("zephyr-jatekos", JSON.stringify(p)); } } catch (Exception) { }
            }
            acctRedraw();
        }

        public static void acctRedraw() { try { if (HB.B != null) HB.B.dirty = 1; } catch (Exception) { } }

        public static void acctLocalOnly(string email, string nev)
        {
            acctSet(null, new JsObj { ["email"] = email, ["nev"] = nev, ["helyi"] = true, ["ellenorzott"] = false, ["regisztralt"] = JsMath.round(Date.now() / 1000) });
            ACCT.msg = "Nincs elérhető szerver – a fiók ezen az eszközön jött létre, az eredményeidet itt menti. A saját tárhelyen futó oldalon a szerverre is ment.";
        }

        public static JsPromise<JsObj> acctRegister(string email, string nev, string pw)
        {
            acctInit(); ACCT.err = ""; ACCT.msg = ""; ACCT.busy = true; acctRedraw();
            return acctApi("jatekos_regisztracio", new JsObj { ["email"] = email, ["nev"] = nev, ["jelszo"] = pw })
                .then<object>((JsObj j) => { acctSet(j.str("token"), j["fiok"] as JsObj); ACCT.msg = $"Kész! A megerősítő kódot elküldtük ide: {email}. Írd be lent."; return acctSyncNow(); })
                .@catch(e => { if (ACCT.srv == false) acctLocalOnly(email, nev); else ACCT.err = e.Message; })
                .@finally(() => { ACCT.busy = false; acctRedraw(); })
                .then<JsObj>((object _) => (JsObj)null);
        }

        public static JsPromise<object> acctLogin(string email, string pw)
        {
            acctInit(); ACCT.err = ""; ACCT.msg = ""; ACCT.busy = true; acctRedraw();
            return acctApi("jatekos_belepes", new JsObj { ["email"] = email, ["jelszo"] = pw })
                .then((JsObj j) => { acctSet(j.str("token"), j["fiok"] as JsObj); acctPull((j["fiok"] as JsObj)?["adat"]); ACCT.msg = "Beléptél – a mentett adataid betöltve."; })
                .@catch(e =>
                {
                    if (ACCT.srv == false) { var f = ACCT.fiok; if (f != null && f.str("email") == email) ACCT.msg = "Nincs szerver – a helyi fiókkal játszol."; else ACCT.err = "Nincs elérhető szerver; ezen az eszközön nincs ilyen fiók."; }
                    else ACCT.err = e.Message;
                })
                .@finally(() => { ACCT.busy = false; acctRedraw(); });
        }

        public static JsPromise<object> acctVerify(string code)
        {
            ACCT.err = "";
            return acctApi("jatekos_ellenorzes", new JsObj { ["token"] = ACCT.tok, ["kod"] = code })
                .then((JsObj j) => { acctSet(ACCT.tok, j["fiok"] as JsObj); ACCT.msg = "✓ Az e-mail címed megerősítve."; })
                .@catch(e => { ACCT.err = e.Message; })
                .@finally(() => acctRedraw());
        }

        public static JsPromise<object> acctLogout()
        {
            JsPromise<object> p;
            try { p = Js.truthy(ACCT.tok) ? acctApi("jatekos_kilepes", new JsObj { ["token"] = ACCT.tok }).then<object>((JsObj j) => (object)null) : JsPromise.resolve<object>(null); }
            catch (Exception) { p = JsPromise.resolve<object>(null); }
            return p.@catch(e => { }).@finally(() =>
            {
                acctSet(null, null); try { localStorage.removeItem("zephyr-bsvr-fiok"); } catch (Exception) { }
                ACCT.msg = "Kiléptél. Az eredményeid a fiókodban megmaradtak."; acctRedraw();
            });
        }

        /* a szerverről letöltött adatok a helyi tárba (a szerveren lévő az irányadó) */
        public static void acctPull(object adat)
        {
            if (!Js.truthy(adat) || typeof_(adat) != "object") return;
            var o = adat as JsObj; if (o == null) return;
            var L = (o["local"] as JsObj) ?? new JsObj();
            JsObject.keys(L).forEach((string k) => { if (ACCT_KEYS.indexOf(k) >= 0 && L[k] != null) { try { localStorage.setItem(k, L[k]); } catch (Exception) { } } });
            try { VRR.series = vrSeriesLoad(); } catch (Exception) { }
            try { VRR.prof = vrProfile(); } catch (Exception) { }
        }

        public static JsObj acctPack()
        {
            var L = new JsObj();
            ACCT_KEYS.forEach((string k) => { try { var v = localStorage.getItem(k); if (v != null) L[k] = v; } catch (Exception) { } });
            return new JsObj { ["v"] = 1.0, ["t"] = Date.now(), ["local"] = L };
        }

        /* mentés: összevonva, 3 mp-cel az utolsó változás után */
        public static void acctSync()
        {
            acctInit(); if (!Js.truthy(ACCT.tok)) return;
            clearTimeout(ACCT.syncT); ACCT.syncT = setTimeout(() => acctSyncNow(), 3000);
        }

        public static JsPromise<object> acctSyncNow()
        {
            if (!Js.truthy(ACCT.tok)) return JsPromise.resolve<object>(null);
            JsPromise<object> p;
            try
            {
                p = acctApi("jatekos_mentes", new JsObj { ["token"] = ACCT.tok, ["adat"] = acctPack(), ["nev"] = or_(vrProfile().name, or_(ACCT.fiok != null ? ACCT.fiok.str("nev") : null, "")) })
                    .then((JsObj j) => { ACCT.last = Date.now(); });
            }
            catch (Exception ex) { p = JsPromise.reject<object>(ex); }
            return p.@catch(e => { if (new RegExp("belépés", "i").test(e.Message)) { acctSet(null, ACCT.fiok); ACCT.err = e.Message; } });
        }

        /* futameredmény naplózása (a fiókba is bekerül): az utolsó 60 futam */
        public static void acctLogRace(object row)
        {
            try { var a = (List<object>)JSON.parse(or_(localStorage.getItem("zephyr-futamok"), "[]")); a.push(row); localStorage.setItem("zephyr-futamok", JSON.stringify(a.slice(-60))); } catch (Exception) { }
            acctSync();
        }

        public static AcctStat acctStatus()
        {
            acctInit(); var f = ACCT.fiok;
            if (f == null) return new AcctStat { on = false, t = "Nincs fiók – regisztrálj e-maillel, hogy minden eredményed megmaradjon" };
            return new AcctStat { on = true, t = $"{or_(f.str("nev"), "")} · {Js.str(f["email"])}{(f.truthy("helyi") ? " · csak ezen az eszközön" : f.truthy("ellenorzott") ? " · ✓ megerősítve" : " · megerősítésre vár")}" };
        }

        static void Load_05m() { }

        public sealed class AcctState : JsObj
        {
            public string tok;
            public JsObj fiok;
            /// null = még nem tudjuk, true/false = van/nincs szerver.
            public bool? srv;
            public string msg, err;
            public bool busy;
            public int syncT;
            public bool init;
            public double last;
        }

        public sealed class AcctStat : JsObj { public bool on; public string t; }
    }
}
