// FILE: Assets/BR2/Three/JsObjConv.cs
// JS-objektum-literál ({ a: 1, b: "x" }) → típusos beállítás-osztály (mezőnév szerinti másolás).
// A JS-ben a beállítás-objektumok névtelen literálok; a C#-ban a hívott függvény típusos osztályt vár. Ez a híd köztük.
using System;
using System.Collections;
using System.Collections.Generic;
using System.Reflection;

namespace Zephyr.BR2.Three
{
    public static class JsObjConv
    {
        public static T To<T>(JsObj o) where T : class, new()
        {
            if (o == null) return null;
            var t = new T(); var ty = typeof(T);
            foreach (var kv in o)
            {
                try
                {
                    var f = ty.GetField(kv.Key, BindingFlags.Public | BindingFlags.Instance);
                    if (f != null) { f.SetValue(t, Conv(kv.Value, f.FieldType)); continue; }
                    var p = ty.GetProperty(kv.Key, BindingFlags.Public | BindingFlags.Instance);
                    if (p != null && p.CanWrite) p.SetValue(t, Conv(kv.Value, p.PropertyType));
                }
                catch (Exception) { }
            }
            return t;
        }

        static object Conv(object v, Type to)
        {
            if (v == null) return to.IsValueType && Nullable.GetUnderlyingType(to) == null ? Activator.CreateInstance(to) : null;
            if (to.IsInstanceOfType(v)) return v;
            var u = Nullable.GetUnderlyingType(to) ?? to;
            if (u == typeof(double)) return Convert.ToDouble(v);
            if (u == typeof(float)) return Convert.ToSingle(v);
            if (u == typeof(int)) return Convert.ToInt32(v);
            if (u == typeof(bool)) return Js.truthy(v);
            if (u == typeof(string)) return Js.str(v);
            if (v is JsObj jo && u.IsClass && u.GetConstructor(Type.EmptyTypes) != null)
                return typeof(JsObjConv).GetMethod("To").MakeGenericMethod(u).Invoke(null, new object[] { jo });
            if (v is IList src && typeof(IList).IsAssignableFrom(u) && u.IsGenericType)
            {
                var et = u.GetGenericArguments()[0]; var dst = (IList)Activator.CreateInstance(u);
                foreach (var x in src) dst.Add(Conv(x, et));
                return dst;
            }
            return v;
        }
    }
}
