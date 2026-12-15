// FILE: Assets/BR2/Game/G_Dyn.cs
// Dinamikus (reflexiós) hívás paraméter-igazítással: a JS-ből átírt kód sok helyen névtelen objektumot (JsObj) ad át
// olyan függvénynek, amely típusos opció-osztályt (pl. HAIRM.LockOpts) vár. A DynamicInvoke ezt nem alakítja át – itt igen:
// a JsObj kulcsai a típusos példány azonos nevű mezőibe kerülnek (a JsObj indexelője a típusos mezőkre képez).
using System;
using Zephyr.BR2.Three;

namespace Zephyr.BR2.Game
{
    public static partial class G
    {
        public static object Dyn(Delegate d, params object[] args)
        {
            if (d == null) return null;
            var ps = d.Method.GetParameters();
            if (args == null) args = new object[0];
            // a delegate lezárt (closed) első paramétere nem szerepel a ps-ben, ha Target != null és statikus metódusból készült – itt nincs ilyen
            // JS-szerűen: a hiányzó paraméter az alapérték (vagy null/0), a fölösleg elmarad
            var a = new object[ps.Length];
            for (int i = 0; i < ps.Length; i++)
            {
                var pt = ps[i].ParameterType;
                if (i < args.Length) a[i] = Igazit(args[i], pt);
                else if (ps[i].HasDefaultValue) a[i] = ps[i].DefaultValue;
                else a[i] = pt.IsValueType ? Activator.CreateInstance(pt) : null;
            }
            return d.DynamicInvoke(a);
        }

        static object Igazit(object v, Type t)
        {
            if (v == null || t.IsInstanceOfType(v)) return v;
            if (v is JsObj jo && typeof(JsObj).IsAssignableFrom(t) && !t.IsAbstract)
            {
                var inst = (JsObj)Activator.CreateInstance(t);
                foreach (var k in jo.keys()) { try { inst[k] = jo[k]; } catch (Exception) { } }
                return inst;
            }
            try
            {
                var u = Nullable.GetUnderlyingType(t) ?? t;
                if (u.IsPrimitive && v is IConvertible) return Convert.ChangeType(v, u);
            }
            catch (Exception) { }
            return v;
        }
    }
}
