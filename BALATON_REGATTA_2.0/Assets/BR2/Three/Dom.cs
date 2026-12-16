// FILE: Assets/BR2/Three/Dom.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: böngésző/DOM csonkok.
// A <canvas> valódi (HtmlCanvas + Canvas2D), az Image valódi betöltő; minden más 2D-s DOM-felület csonk – BR2-TODO (2D felület).
// A csonkok soha nem dobnak kivételt; az első használatukat egyszer naplózzák („BR2-TODO (2D felület): …”).
// A document.hidden / "visibilitychange" valódi: a BR2Main.OnApplicationPause hívja a Dom.document.setHidden(paused)-et.
// A window "pagehide" / "beforeunload" / "unload" kilépéskor fut (Application.quitting, vagy BR2Main: Dom.window.fire(…)).
using System;
using System.Collections.Generic;
using System.Text;
using System.Text.RegularExpressions;

namespace Zephyr.BR2.Three
{
    /// A böngésző-objektumok gyökere.
    public static class Dom
    {
        public static Window window { get; } = new Window();
        public static Document document { get; } = new Document();
        public static Navigator navigator { get; } = new Navigator();
    }

    // ====================================================================== belső segédek
    /// Egyszeri BR2-TODO naplózás (kulcsonként egyszer). Külön osztály, hogy a Dom statikus inicializálási sorrendje ne számítson.
    internal static class DomTodo
    {
        private static readonly HashSet<string> seen = new HashSet<string>();

        internal static void Log(string what)
        {
            lock (seen)
            {
                if (!seen.Add(what ?? "")) return;
            }
            UnityEngine.Debug.Log("BR2-TODO (2D felület): " + what + " – csonk, a böngészős 2D felületnek itt nincs hatása.");
        }
    }

    /// A blob:-URL-ek tára (URL.createObjectURL).
    internal static class DomBlobs
    {
        private static readonly Dictionary<string, object> map = new Dictionary<string, object>();
        private static int n;

        internal static string Add(object blob)
        {
            lock (map)
            {
                n++;
                string key = "blob:br2/" + n + "-" + Guid.NewGuid().ToString("N");
                map[key] = blob;
                return key;
            }
        }

        internal static bool TryGet(string url, out object blob)
        {
            lock (map) { return map.TryGetValue(url ?? "", out blob); }
        }

        internal static void Remove(string url)
        {
            lock (map) { map.Remove(url ?? ""); }
        }
    }

    /// Fájl/URL betöltés (StreamingAssets/BR2/, http(s), data:, blob:).
    internal static class DomNet
    {
        private static readonly Regex absScheme = new Regex("^[a-zA-Z][a-zA-Z0-9+.\\-]*:");

        /// A relatív URL a StreamingAssets/BR2/ mappára képződik; az abszolút (http, https, file, jar) változatlan.
        internal static string ResolveUrl(string url)
        {
            url = url ?? "";
            if (absScheme.IsMatch(url) && !url.StartsWith("data:") && !url.StartsWith("blob:")) return url;
            string rel = url;
            int q = rel.IndexOfAny(new[] { '?', '#' });
            if (q >= 0) rel = rel.Substring(0, q);
            while (rel.StartsWith("./")) rel = rel.Substring(2);
            rel = rel.TrimStart('/');
            var segs = rel.Split('/');
            var sb = new StringBuilder();
            for (int i = 0; i < segs.Length; i++)
            {
                if (i > 0) sb.Append('/');
                string s = segs[i];
                try { s = Uri.UnescapeDataString(s); } catch (Exception) { }
                sb.Append(Uri.EscapeDataString(s));
            }
            string basePath = UnityEngine.Application.streamingAssetsPath.Replace('\\', '/');
            if (basePath.Contains("://"))
                return basePath + "/BR2/" + sb.ToString();
            string full;
            try { full = new Uri(basePath + "/BR2/").AbsoluteUri + sb.ToString(); }
            catch (Exception) { full = "file://" + basePath + "/BR2/" + sb.ToString(); }
            return full;
        }

        /// Bájtok betöltése; a visszahívás mindig aszinkron (a következő ütemezőkörben vagy a kérés végén), fő szálon.
        internal static void LoadBytes(string url, Action<byte[], string> cb)
        {
            url = url ?? "";
            if (url.StartsWith("data:"))
            {
                byte[] data = null; string err = null;
                try { data = ParseDataUrl(url); } catch (Exception e) { err = e.Message; }
                if (data == null && err == null) err = "Érvénytelen data: URL";
                Js.setTimeout(() => cb(data, err), 0);
                return;
            }
            if (url.StartsWith("blob:"))
            {
                byte[] data = null; string err = null;
                if (DomBlobs.TryGet(url, out var blob))
                {
                    if (blob is byte[] b) data = b;
                    else if (blob is string s) data = Encoding.UTF8.GetBytes(s);
                    else err = "Ismeretlen blob-típus";
                }
                else err = "Ismeretlen blob URL: " + url;
                Js.setTimeout(() => cb(data, err), 0);
                return;
            }
            UnityEngine.Networking.UnityWebRequest req;
            try
            {
                req = UnityEngine.Networking.UnityWebRequest.Get(ResolveUrl(url));
            }
            catch (Exception e)
            {
                string msg = e.Message;
                Js.setTimeout(() => cb(null, msg), 0);
                return;
            }
            var op = req.SendWebRequest();
            op.completed += _ =>
            {
                byte[] data = null; string err = null;
                try
                {
                    if (req.result == UnityEngine.Networking.UnityWebRequest.Result.Success) data = req.downloadHandler.data;
                    else err = req.error ?? "Betöltési hiba";
                }
                catch (Exception e) { err = e.Message; }
                finally { req.Dispose(); }
                cb(data, err);
            };
        }

        private static byte[] ParseDataUrl(string url)
        {
            int comma = url.IndexOf(',');
            if (comma < 0) return null;
            string header = url.Substring(5, comma - 5);
            string payload = url.Substring(comma + 1);
            if (header.EndsWith(";base64", StringComparison.OrdinalIgnoreCase))
                return Convert.FromBase64String(Uri.UnescapeDataString(payload));
            return Encoding.UTF8.GetBytes(Uri.UnescapeDataString(payload));
        }
    }

    /// Egyszerű CSS-szelektor illesztés (tag, #id, .osztály, [attr], [attr=érték], leszármazott, vessző).
    internal static class DomQuery
    {
        internal static void Collect(HtmlElement e, List<HtmlElement> output)
        {
            foreach (var c in e.children.ToArray())
            {
                output.Add(c);
                Collect(c, output);
            }
        }

        internal static List<HtmlElement> All(HtmlElement root, string selector, bool includeRoot, bool firstOnly)
        {
            var res = new List<HtmlElement>();
            if (root == null || string.IsNullOrWhiteSpace(selector)) return res;
            var list = new List<HtmlElement>();
            if (includeRoot) list.Add(root);
            Collect(root, list);
            foreach (var e in list)
            {
                if (Matches(e, selector))
                {
                    res.Add(e);
                    if (firstOnly) break;
                }
            }
            return res;
        }

        internal static bool Matches(HtmlElement e, string selector)
        {
            foreach (var raw in selector.Split(','))
            {
                string g = raw.Trim();
                if (g.Length == 0) continue;
                if (MatchGroup(e, g)) return true;
            }
            return false;
        }

        private static bool MatchGroup(HtmlElement e, string g)
        {
            var parts = g.Replace(">", " ").Replace("+", " ").Replace("~", " ").Split((char[])null, StringSplitOptions.RemoveEmptyEntries);
            if (parts.Length == 0) return false;
            if (!MatchCompound(e, parts[parts.Length - 1])) return false;
            int i = parts.Length - 2;
            var a = e.parentNode;
            while (i >= 0 && a != null)
            {
                if (MatchCompound(a, parts[i])) i--;
                a = a.parentNode;
            }
            return i < 0;
        }

        private static bool IsStop(char ch) => ch == '#' || ch == '.' || ch == '[' || ch == ':';

        private static bool MatchCompound(HtmlElement e, string c)
        {
            int n = c.Length;
            int j = 0;
            while (j < n && !IsStop(c[j])) j++;
            string tag = c.Substring(0, j);
            if (tag != "" && tag != "*" && !string.Equals(tag, e.tagName, StringComparison.OrdinalIgnoreCase)) return false;
            int i = j;
            while (i < n)
            {
                char k = c[i];
                if (k == '[')
                {
                    int end = c.IndexOf(']', i);
                    if (end < 0) end = n;
                    string body = c.Substring(i + 1, Math.Max(0, end - i - 1));
                    i = end + 1;
                    if (!MatchAttr(e, body)) return false;
                    continue;
                }
                if (k == ':')
                {
                    // BR2-TODO (2D felület): pszeudo-osztályok nincsenek – nem egyezik.
                    DomTodo.Log("querySelector pszeudo-osztály (" + c + ")");
                    return false;
                }
                j = i + 1;
                while (j < n && !IsStop(c[j])) j++;
                string name = c.Substring(i + 1, j - i - 1);
                i = j;
                if (k == '#') { if (e.id != name) return false; }
                else if (k == '.') { if (!HasClass(e, name)) return false; }
            }
            return true;
        }

        private static bool HasClass(HtmlElement e, string name)
        {
            try { if (e.classList.contains(name)) return true; } catch (Exception) { }
            foreach (var t in (e.className ?? "").Split((char[])null, StringSplitOptions.RemoveEmptyEntries))
                if (t == name) return true;
            return false;
        }

        private static bool MatchAttr(HtmlElement e, string body)
        {
            int eq = body.IndexOf('=');
            if (eq < 0) return e.getAttribute(body.Trim()) != null;
            string name = body.Substring(0, eq).Trim().TrimEnd('~', '|', '^', '$', '*');
            string val = body.Substring(eq + 1).Trim();
            if (val.Length >= 2 && (val[0] == '"' || val[0] == '\'') && val[val.Length - 1] == val[0]) val = val.Substring(1, val.Length - 2);
            return e.getAttribute(name) == val;
        }
    }

    internal static class DomEvents
    {
        internal static void Add(Dictionary<string, List<Action<JsObj>>> map, string type, Action<JsObj> listener)
        {
            if (type == null || listener == null) return;
            if (!map.TryGetValue(type, out var l)) { l = new List<Action<JsObj>>(); map[type] = l; }
            if (!l.Contains(listener)) l.Add(listener);
        }

        internal static void Remove(Dictionary<string, List<Action<JsObj>>> map, string type, Action<JsObj> listener)
        {
            if (type == null || listener == null) return;
            if (map.TryGetValue(type, out var l)) l.Remove(listener);
        }

        /// A böngészőhöz hasonlóan a kezelő hibája nem szakítja meg a többit (naplózza).
        internal static void Fire(Dictionary<string, List<Action<JsObj>>> map, string type, JsObj ev)
        {
            if (type == null || !map.TryGetValue(type, out var l) || l.Count == 0) return;
            foreach (var f in l.ToArray())
            {
                try { f(ev); } catch (Exception e) { UnityEngine.Debug.LogException(e); }
            }
        }
    }

    // ====================================================================== element.style
    /// element.style – CSS-tulajdonságok szótára (csonk).
    public sealed class CssStyle
    {
        private readonly Dictionary<string, string> props = new Dictionary<string, string>(StringComparer.Ordinal);
        private readonly List<string> order = new List<string>();

        /// camelCase → kötőjeles (backgroundColor → background-color); a „--saját” változók maradnak.
        private static string Norm(string name)
        {
            if (string.IsNullOrEmpty(name)) return "";
            if (name.StartsWith("--")) return name;
            var sb = new StringBuilder();
            foreach (char ch in name)
            {
                if (char.IsUpper(ch)) { sb.Append('-'); sb.Append(char.ToLowerInvariant(ch)); }
                else sb.Append(ch);
            }
            return sb.ToString().Trim();
        }

        private void Set(string name, string value)
        {
            string k = Norm(name);
            if (k.Length == 0) return;
            if (string.IsNullOrEmpty(value))
            {
                if (props.Remove(k)) order.Remove(k);
                return;
            }
            if (!props.ContainsKey(k)) order.Add(k);
            props[k] = value.Trim();
        }

        public string this[string name]
        {
            get { string v; return name != null && props.TryGetValue(Norm(name), out v) ? v : ""; }
            set { Set(name, value); }
        }

        public string display { get => this["display"]; set => this["display"] = value; }

        public string cssText
        {
            get
            {
                var sb = new StringBuilder();
                foreach (var k in order)
                {
                    if (sb.Length > 0) sb.Append(' ');
                    sb.Append(k).Append(": ").Append(props[k]).Append(';');
                }
                return sb.ToString();
            }
            set
            {
                props.Clear();
                order.Clear();
                if (string.IsNullOrEmpty(value)) return;
                foreach (var decl in value.Split(';'))
                {
                    int c = decl.IndexOf(':');
                    if (c <= 0) continue;
                    Set(decl.Substring(0, c).Trim(), decl.Substring(c + 1).Trim());
                }
            }
        }

        public void setProperty(string name, string value) { Set(name, value); }
    }

    // ====================================================================== HTML-elem
    /// HTML-elem. A canvas és az img felülírja a méret- és rajzfüggvényeket; a többi csonk.
    public class HtmlElement
    {
        private int _width, _height;
        internal readonly Dictionary<string, string> attrs = new Dictionary<string, string>(StringComparer.Ordinal);
        internal readonly Dictionary<string, List<Action<JsObj>>> listeners = new Dictionary<string, List<Action<JsObj>>>();

        public HtmlElement(string tagName)
        {
            this.tagName = (tagName ?? "").ToUpperInvariant();
        }

        public string tagName { get; }
        public string id = "";
        public string className = "";
        public string textContent = "";
        public string innerHTML = "";
        public string value = "";
        public bool hidden;
        public readonly CssStyle style = new CssStyle();
        public readonly DOMTokenList classList = new DOMTokenList();
        /// data-* attribútumok (document.documentElement.dataset.device).
        public readonly JsObj dataset = new JsObj();
        public HtmlElement parentNode { get; internal set; }
        public readonly List<HtmlElement> children = new List<HtmlElement>();
        public Action<JsObj> onclick;

        public virtual int width { get { return _width; } set { _width = value; } }
        public virtual int height { get { return _height; } set { _height = value; } }

        /// Csak <canvas>-on ad vásznat; máshol null.
        public virtual Canvas2D getContext(string type, JsObj options = null) { return null; }

        public virtual string toDataURL(string type = "image/png", double quality = 0.92)
        {
            DomTodo.Log("toDataURL (<" + tagName.ToLowerInvariant() + ">)");
            return "data:,";
        }

        private bool IsAncestorOf(HtmlElement e)
        {
            for (var p = e; p != null; p = p.parentNode) if (p == this) return true;
            return false;
        }

        public HtmlElement appendChild(HtmlElement child)
        {
            if (child == null) return null;
            // A böngésző itt HierarchyRequestError-t dobna – a csonk csendben kihagyja.
            if (child.IsAncestorOf(this)) return child;
            if (child.parentNode != null) child.parentNode.children.Remove(child);
            children.Add(child);
            child.parentNode = this;
            return child;
        }

        public HtmlElement removeChild(HtmlElement child)
        {
            if (child == null) return null;
            if (children.Remove(child)) child.parentNode = null;
            return child;
        }

        public void remove()
        {
            if (parentNode != null) parentNode.removeChild(this);
        }

        private static string DataKey(string attr)
        {
            // data-foo-bar → fooBar
            string rest = attr.Substring(5);
            var sb = new StringBuilder();
            bool up = false;
            foreach (char ch in rest)
            {
                if (ch == '-') { up = true; continue; }
                sb.Append(up ? char.ToUpperInvariant(ch) : ch);
                up = false;
            }
            return sb.ToString();
        }

        public void setAttribute(string name, object value)
        {
            if (string.IsNullOrEmpty(name)) return;
            string k = name.ToLowerInvariant();
            string s = value == null ? "null" : (value is string vs ? vs : Js.str(value));
            attrs[k] = s;
            switch (k)
            {
                case "id": id = s; break;
                case "class":
                    className = s;
                    try { classList.add(s.Split((char[])null, StringSplitOptions.RemoveEmptyEntries)); } catch (Exception) { }
                    break;
                case "style": style.cssText = s; break;
                case "hidden": hidden = true; break;
                case "value": this.value = s; break;
                case "width": { if (int.TryParse(s.Trim(), out int w)) width = w; break; }
                case "height": { if (int.TryParse(s.Trim(), out int h)) height = h; break; }
                case "src": { if (this is Image img) img.src = s; break; }
                default:
                    if (k.StartsWith("data-")) dataset[DataKey(k)] = s;
                    break;
            }
        }

        public string getAttribute(string name)
        {
            if (string.IsNullOrEmpty(name)) return null;
            string k = name.ToLowerInvariant();
            switch (k)
            {
                case "id": return string.IsNullOrEmpty(id) ? (attrs.ContainsKey("id") ? "" : null) : id;
                case "class": return string.IsNullOrEmpty(className) ? (attrs.ContainsKey("class") ? "" : null) : className;
                case "style": { string t = style.cssText; return t.Length > 0 ? t : (attrs.ContainsKey("style") ? "" : null); }
                case "hidden": return hidden ? (attrs.TryGetValue("hidden", out var hv) ? hv : "") : null;
            }
            if (k.StartsWith("data-"))
            {
                string dk = DataKey(k);
                return dataset.has(dk) ? Js.str(dataset[dk]) : null;
            }
            return attrs.TryGetValue(k, out var v) ? v : null;
        }

        public void removeAttribute(string name)
        {
            if (string.IsNullOrEmpty(name)) return;
            string k = name.ToLowerInvariant();
            attrs.Remove(k);
            switch (k)
            {
                case "id": id = ""; break;
                case "class": className = ""; break;
                case "style": style.cssText = ""; break;
                case "hidden": hidden = false; break;
                default:
                    if (k.StartsWith("data-")) dataset.delete(DataKey(k));
                    break;
            }
        }

        public HtmlElement querySelector(string selector)
        {
            var l = DomQuery.All(this, selector, false, true);
            // a böngészős 2D-felület (innerHTML) itt nem épül fel: nem talált elem helyett üres csonkelem (a 2D-gombok hatástalanok, de nem dobnak hibát)
            return l.Count > 0 ? l[0] : new HtmlElement("div");
        }

        public List<HtmlElement> querySelectorAll(string selector)
        {
            return DomQuery.All(this, selector, false, false);
        }

        public void addEventListener(string type, Action<JsObj> listener, object options = null)
        {
            // BR2-TODO (2D felület): a 2D-elemek eseményei (egér, billentyű) nem érkeznek; csak a click()/load/error fut.
            if (!(this is Image)) DomTodo.Log("addEventListener (2D elemek eseményei)");
            DomEvents.Add(listeners, type, listener);
        }

        public void removeEventListener(string type, Action<JsObj> listener)
        {
            DomEvents.Remove(listeners, type, listener);
        }

        internal void dispatch(string type, JsObj ev)
        {
            DomEvents.Fire(listeners, type, ev);
        }

        public void focus()
        {
            DomTodo.Log("focus()");
            dispatch("focus", new JsObj { ["type"] = "focus", ["target"] = this });
        }

        public void blur()
        {
            DomTodo.Log("blur()");
            dispatch("blur", new JsObj { ["type"] = "blur", ["target"] = this });
        }

        public void click()
        {
            var ev = new JsObj { ["type"] = "click", ["target"] = this };
            if (onclick != null)
            {
                try { onclick(ev); } catch (Exception e) { UnityEngine.Debug.LogException(e); }
            }
            dispatch("click", ev);
        }
    }

    // ====================================================================== new Image()
    /// new Image() – src beállítása indítja a betöltést (StreamingAssets/BR2/ alól), utána onload/onerror.
    public sealed class Image : HtmlElement
    {
        private string _src = "";
        private bool _complete = true;
        private bool _failed;
        private int _natW, _natH;
        private int? _w, _h;
        private int _gen;
        private readonly List<JsPromise<object>> _decodeWait = new List<JsPromise<object>>();

        /// A dekódolt kép (RGBA8888) – a Canvas2D.drawImage és a TextureLoader innen olvas.
        internal SkiaSharp.SKBitmap bitmap;

        public Image() : base("img") { }

        public string src
        {
            get { return _src; }
            set
            {
                _src = value ?? "";
                attrs["src"] = _src;
                StartLoad();
            }
        }

        public string crossOrigin;
        public bool complete => _complete;
        public int naturalWidth => _natW;
        public int naturalHeight => _natH;
        public Action onload;
        public Action<object> onerror;

        public override int width { get { return _w ?? _natW; } set { _w = value; } }
        public override int height { get { return _h ?? _natH; } set { _h = value; } }

        private void StartLoad()
        {
            int gen = ++_gen;
            _failed = false;
            if (_src.Length == 0)
            {
                // A böngésző üres src-re hibát jelez.
                _complete = true;
                Js.setTimeout(() => { if (gen == _gen) Finish(null, "Üres src"); }, 0);
                return;
            }
            _complete = false;
            DomNet.LoadBytes(_src, (bytes, err) =>
            {
                if (gen != _gen) return;
                Finish(bytes, err);
            });
        }

        private void Finish(byte[] bytes, string err)
        {
            SkiaSharp.SKBitmap bmp = null;
            if (err == null && bytes != null)
            {
                try
                {
                    bmp = SkiaSharp.SKBitmap.Decode(bytes);
                    if (bmp != null && bmp.ColorType != SkiaSharp.SKColorType.Rgba8888)
                    {
                        var conv = bmp.Copy(SkiaSharp.SKColorType.Rgba8888);
                        if (conv != null) { bmp.Dispose(); bmp = conv; }
                    }
                    if (bmp == null) err = "A kép nem dekódolható: " + _src;
                }
                catch (Exception e) { err = "A kép nem dekódolható: " + _src + " (" + e.Message + ")"; bmp = null; }
            }
            else if (err == null) err = "Betöltési hiba: " + _src;

            _complete = true;
            var waiting = _decodeWait.ToArray();
            _decodeWait.Clear();

            if (bmp != null)
            {
                bitmap = bmp;
                _natW = bmp.Width;
                _natH = bmp.Height;
                _failed = false;
                foreach (var p in waiting) p.resolve(null);
                if (onload != null)
                {
                    try { onload(); } catch (Exception e) { UnityEngine.Debug.LogException(e); }
                }
                dispatch("load", new JsObj { ["type"] = "load", ["target"] = this });
            }
            else
            {
                _failed = true;
                _natW = 0;
                _natH = 0;
                bitmap = null;
                foreach (var p in waiting) p.reject(new Exception("EncodingError: " + err));
                var ev = new JsObj { ["type"] = "error", ["target"] = this, ["message"] = err };
                if (onerror != null)
                {
                    try { onerror(ev); } catch (Exception e) { UnityEngine.Debug.LogException(e); }
                }
                else
                {
                    console_warn("Image: " + err);
                }
                dispatch("error", ev);
            }
        }

        private static void console_warn(string s) { UnityEngine.Debug.LogWarning(s); }

        public JsPromise<object> decode()
        {
            var p = new JsPromise<object>();
            if (_complete)
            {
                if (bitmap != null && !_failed) p.resolve(null);
                else p.reject(new Exception("EncodingError: a kép nem dekódolható"));
            }
            else _decodeWait.Add(p);
            return p;
        }
    }

    // ====================================================================== document
    /// document.
    public sealed class Document
    {
        private bool _hidden;
        private readonly Dictionary<string, List<Action<JsObj>>> listeners = new Dictionary<string, List<Action<JsObj>>>();

        public Document()
        {
            documentElement = new HtmlElement("html");
            head = new HtmlElement("head");
            body = new HtmlElement("body");
            documentElement.appendChild(head);
            documentElement.appendChild(body);
        }

        public HtmlElement body { get; }
        public HtmlElement head { get; }
        public HtmlElement documentElement { get; }
        /// document.hidden – az alkalmazás szüneteltetve (OnApplicationPause).
        public bool hidden => _hidden;
        public string visibilityState => _hidden ? "hidden" : "visible";

        /// BR2Main.OnApplicationPause hívja: állítja a document.hidden-t és kiküldi a "visibilitychange" eseményt.
        internal void setHidden(bool h)
        {
            if (_hidden == h) return;
            _hidden = h;
            DomEvents.Fire(listeners, "visibilitychange", new JsObj { ["type"] = "visibilitychange" });
        }

        /// createElement("canvas") → HtmlCanvas; "img" → Image; más → csonk-elem.
        public HtmlElement createElement(string tagName)
        {
            string t = (tagName ?? "").ToLowerInvariant();
            if (t == "canvas") return new HtmlCanvas();
            if (t == "img") return new Image();
            DomTodo.Log("document.createElement(\"" + t + "\")");
            return new HtmlElement(t);
        }

        public HtmlElement getElementById(string id)
        {
            if (string.IsNullOrEmpty(id)) return null;
            var all = new List<HtmlElement> { documentElement };
            DomQuery.Collect(documentElement, all);
            foreach (var e in all) if (e.id == id) return e;
            DomTodo.Log("document.getElementById (a böngészős HTML-felület elemei nincsenek)");
            return null;
        }

        public HtmlElement querySelector(string selector)
        {
            var l = DomQuery.All(documentElement, selector, true, true);
            if (l.Count == 0) DomTodo.Log("document.querySelector (a böngészős HTML-felület elemei nincsenek)");
            return l.Count > 0 ? l[0] : null;
        }

        public List<HtmlElement> querySelectorAll(string selector)
        {
            return DomQuery.All(documentElement, selector, true, false);
        }

        /// "visibilitychange", "keydown" … – a visibilitychange valódi, a többi csonk.
        public void addEventListener(string type, Action<JsObj> listener, object options = null)
        {
            if (type != "visibilitychange") DomTodo.Log("document.addEventListener(\"" + type + "\")");
            DomEvents.Add(listeners, type, listener);
        }

        public void removeEventListener(string type, Action<JsObj> listener)
        {
            DomEvents.Remove(listeners, type, listener);
        }
    }

    // ====================================================================== location
    /// location (csonk).
    public sealed class Location
    {
        public string href = "", search = "", hash = "", pathname = "/", origin = "";

        public void reload()
        {
            // BR2-TODO (2D felület): az oldal újratöltése nincs (Unity-ben jelenet-újratöltés lenne).
            DomTodo.Log("location.reload()");
        }
    }

    // ====================================================================== navigator
    /// navigator.xr.
    public sealed class XRSystem
    {
        /// isSessionSupported("immersive-vr") – Quest-en true.
        public JsPromise<bool> isSessionSupported(string mode)
        {
            bool ok = false;
            if (mode == "immersive-vr")
            {
                try
                {
                    ok = UnityEngine.Application.platform == UnityEngine.RuntimePlatform.Android
                         || UnityEngine.XR.XRSettings.isDeviceActive;
                }
                catch (Exception) { ok = false; }
            }
            return JsPromise.resolve(ok);
        }
    }

    /// navigator.
    public sealed class Navigator
    {
        private string _ua;

        /// userAgent – a Quest böngészőjéhez hasonló szöveg ("OculusBrowser" részlettel), hogy az eszközfelismerés ugyanúgy döntsön.
        public string userAgent
        {
            get
            {
                if (_ua != null) return _ua;
                string model = "";
                try { model = UnityEngine.SystemInfo.deviceModel ?? ""; } catch (Exception) { }
                bool q3 = model.IndexOf("Quest 3", StringComparison.OrdinalIgnoreCase) >= 0
                          || model.IndexOf("Eureka", StringComparison.OrdinalIgnoreCase) >= 0
                          || model.IndexOf("Panther", StringComparison.OrdinalIgnoreCase) >= 0;
                string dev = q3 ? "Quest 3" : "Quest 2";
                _ua = "Mozilla/5.0 (X11; Linux x86_64; " + dev + ") AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/36.4.0.6.71 SamsungBrowser/4.0 Chrome/130.0.6723.73 VR Safari/537.36";
                return _ua;
            }
        }

        public string language
        {
            get
            {
                switch (UnityEngine.Application.systemLanguage)
                {
                    case UnityEngine.SystemLanguage.Hungarian: return "hu-HU";
                    case UnityEngine.SystemLanguage.German: return "de-DE";
                    case UnityEngine.SystemLanguage.French: return "fr-FR";
                    case UnityEngine.SystemLanguage.Italian: return "it-IT";
                    case UnityEngine.SystemLanguage.Spanish: return "es-ES";
                    case UnityEngine.SystemLanguage.Polish: return "pl-PL";
                    case UnityEngine.SystemLanguage.Czech: return "cs-CZ";
                    case UnityEngine.SystemLanguage.Slovak: return "sk-SK";
                    default: return "en-US";
                }
            }
        }

        public XRSystem xr { get; } = new XRSystem();

        public double hardwareConcurrency => UnityEngine.SystemInfo.processorCount;

        public bool vibrate(double ms)
        {
            // BR2-TODO (2D felület): a Questen nincs telefonrezgés; a haptika az XR-kontrolleren megy (T.xr.pulse).
            DomTodo.Log("navigator.vibrate()");
            return false;
        }
    }

    // ====================================================================== beszéd (csonk)
    /// SpeechSynthesisUtterance – csonk.
    public sealed class SpeechSynthesisUtterance
    {
        public string text, lang = "hu-HU";
        public double rate = 1, pitch = 1, volume = 1;
        public SpeechSynthesisVoice voice;
        public Action onend, onstart;
        public Action<object> onerror;
        public SpeechSynthesisUtterance(string text = "") { this.text = text; }
    }

    public sealed class SpeechSynthesisVoice
    {
        public string name = "", lang = "";
        public bool @default, localService;
    }

    /// speechSynthesis – csonk (BR2-TODO: később saját hang).
    /// Hang nincs, de az időzítés a böngészőhöz hasonló: sor, onstart, majd a becsült beszédidő után onend,
    /// hogy az onend-re váró játéklogika ugyanúgy haladjon.
    public sealed class SpeechSynthesis
    {
        private readonly Queue<SpeechSynthesisUtterance> _queue = new Queue<SpeechSynthesisUtterance>();
        private SpeechSynthesisUtterance _current;
        private bool _paused;
        private int _timer;
        private double _startedAt, _remaining;

        public bool speaking => _current != null;
        public bool paused => _paused;
        public bool pending => _queue.Count > 0;
        public Action onvoiceschanged;

        private static double Estimate(SpeechSynthesisUtterance u)
        {
            // kb. 13 karakter / s magyar beszédnél, rate szerint.
            int len = (u.text ?? "").Length;
            double r = u.rate > 0.01 ? u.rate : 1;
            return Math.Max(300.0, len * 75.0) / r;
        }

        private void Schedule(double ms)
        {
            _startedAt = Js.performance.now();
            _remaining = ms;
            _timer = Js.setTimeout(Finish, ms);
        }

        private void Next()
        {
            if (_current != null || _paused) return;
            if (_queue.Count == 0) return;
            _current = _queue.Dequeue();
            var u = _current;
            if (u.onstart != null)
            {
                try { u.onstart(); } catch (Exception e) { UnityEngine.Debug.LogException(e); }
            }
            if (_current == u && _timer == 0) Schedule(Estimate(u));
        }

        private void Finish()
        {
            var u = _current;
            _current = null;
            _timer = 0;
            if (u != null && u.onend != null)
            {
                try { u.onend(); } catch (Exception e) { UnityEngine.Debug.LogException(e); }
            }
            Next();
        }

        public void speak(SpeechSynthesisUtterance u)
        {
            DomTodo.Log("speechSynthesis.speak() – nincs hang, csak időzítés");
            if (u == null) return;
            _queue.Enqueue(u);
            Next();
        }

        public void cancel()
        {
            _queue.Clear();
            if (_timer != 0) { Js.clearTimeout(_timer); _timer = 0; }
            _current = null;
        }

        public void pause()
        {
            if (_paused) return;
            _paused = true;
            if (_timer != 0)
            {
                Js.clearTimeout(_timer);
                _timer = 0;
                _remaining -= Js.performance.now() - _startedAt;
            }
        }

        public void resume()
        {
            if (!_paused) return;
            _paused = false;
            if (_current != null && _timer == 0) Schedule(Math.Max(0, _remaining));
            else Next();
        }

        /// BR2-TODO: nincs beépített hang – üres lista (a játék ilyenkor az alapértelmezett hangot kérné).
        public List<SpeechSynthesisVoice> getVoices() { return new List<SpeechSynthesisVoice>(); }
    }

    // ====================================================================== window
    /// window.
    public sealed class Window
    {
        private readonly Dictionary<string, List<Action<JsObj>>> listeners = new Dictionary<string, List<Action<JsObj>>>();
        private bool _quitHooked;
        private bool _quitFired;

        /// window.ZephyrTour – a séta-motor (T).
        public Tour ZephyrTour => Tour.T;
        /// window.ZEPHYR – közös beállítások (dinamikus).
        public JsObj ZEPHYR = new JsObj();
        /// window.ZephyrWorld – a világ-modul (null, ha nincs betöltve).
        public ZephyrWorldState ZephyrWorld;
        /// window.ZephyrP – (dinamikus).
        public JsObj ZephyrP;
        /// window.AFRAME – csonk (THREE elérhetősége miatt).
        public JsObj AFRAME = new JsObj();
        public Location location { get; } = new Location();
        public SpeechSynthesis speechSynthesis { get; } = new SpeechSynthesis();
        public double innerWidth => UnityEngine.Screen.width;
        public double innerHeight => UnityEngine.Screen.height;
        public double devicePixelRatio => 1;

        /// "resize", "pagehide", "beforeunload" … – a pagehide/beforeunload kilépéskor fut, a többi csonk.
        public void addEventListener(string type, Action<JsObj> listener, object options = null)
        {
            if (type == "pagehide" || type == "beforeunload" || type == "unload")
            {
                if (!_quitHooked)
                {
                    _quitHooked = true;
                    UnityEngine.Application.quitting += OnQuit;
                }
            }
            else DomTodo.Log("window.addEventListener(\"" + type + "\")");
            DomEvents.Add(listeners, type, listener);
        }

        public void removeEventListener(string type, Action<JsObj> listener)
        {
            DomEvents.Remove(listeners, type, listener);
        }

        private void OnQuit()
        {
            if (_quitFired) return;
            _quitFired = true;
            fire("beforeunload", new JsObj { ["type"] = "beforeunload" });
            fire("pagehide", new JsObj { ["type"] = "pagehide", ["persisted"] = false });
            fire("unload", new JsObj { ["type"] = "unload" });
        }

        /// A réteg (BR2Main) küldhet ablak-eseményt (pl. kilépéskor).
        internal void fire(string type, JsObj ev)
        {
            DomEvents.Fire(listeners, type, ev ?? new JsObj { ["type"] = type });
        }

        public void open(string url, string target = null)
        {
            // BR2-TODO (2D felület): új böngészőlap nincs; http(s) címet a rendszer böngészője nyit meg.
            DomTodo.Log("window.open()");
            if (!string.IsNullOrEmpty(url) && (url.StartsWith("http://") || url.StartsWith("https://")))
            {
                try { UnityEngine.Application.OpenURL(url); } catch (Exception) { }
            }
        }
    }

    // ====================================================================== URL
    /// URL – csonk (URL.createObjectURL / new URL(…).searchParams).
    public sealed class URL
    {
        private const string DefaultBase = "https://br2.local/";
        private static readonly Regex absScheme = new Regex("^[a-zA-Z][a-zA-Z0-9+.\\-]*:");

        public URL(string url, string @base = null)
        {
            url = url ?? "";
            searchParams = new JsObj();
            if (url.StartsWith("blob:") || url.StartsWith("data:"))
            {
                href = url;
                return;
            }
            Uri u = null;
            if (absScheme.IsMatch(url)) Uri.TryCreate(url, UriKind.Absolute, out u);
            if (u == null)
            {
                // BR2-TODO (2D felület): a böngésző érvénytelen alapra TypeError-t dobna; itt a br2.local az alap.
                string bs = !string.IsNullOrEmpty(@base) ? @base
                          : (!string.IsNullOrEmpty(Dom.window.location.href) ? Dom.window.location.href : DefaultBase);
                Uri b;
                if (!absScheme.IsMatch(bs) || !Uri.TryCreate(bs, UriKind.Absolute, out b)) b = new Uri(DefaultBase);
                if (!Uri.TryCreate(b, url, out u)) u = b;
            }
            href = u.AbsoluteUri;
            ParseQuery(u.Query, searchParams);
        }

        private static void ParseQuery(string q, JsObj target)
        {
            if (string.IsNullOrEmpty(q)) return;
            if (q.StartsWith("?")) q = q.Substring(1);
            foreach (var pair in q.Split('&'))
            {
                if (pair.Length == 0) continue;
                int eq = pair.IndexOf('=');
                string k = eq < 0 ? pair : pair.Substring(0, eq);
                string v = eq < 0 ? "" : pair.Substring(eq + 1);
                try { k = Uri.UnescapeDataString(k.Replace('+', ' ')); } catch (Exception) { }
                try { v = Uri.UnescapeDataString(v.Replace('+', ' ')); } catch (Exception) { }
                if (!target.has(k)) target[k] = v;
            }
        }

        public string href { get; }
        public JsObj searchParams { get; }

        /// A blob (byte[] vagy string) a réteg tárába kerül; az Image/fetch blob:-URL-ként betölti.
        public static string createObjectURL(object blob)
        {
            return DomBlobs.Add(blob);
        }

        public static void revokeObjectURL(string url)
        {
            DomBlobs.Remove(url);
        }
    }
}
