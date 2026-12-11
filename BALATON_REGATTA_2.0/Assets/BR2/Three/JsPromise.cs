// FILE: Assets/BR2/Three/JsPromise.cs
// BALATON REGATTA 2.0 – kompatibilitási réteg: Promise és fetch (UnityWebRequest).
// A folytatások aszinkron, mikrofeladatként futnak (JsScheduler), mint a böngészőben.
using System;
using System.Collections.Generic;
using System.Text;
using UnityEngine.Networking;

namespace Zephyr.BR2.Three
{
    /// Promise-megfelelő (fő szálon, a réteg ütemezőjében oldódik fel; nincs await).
    public class JsPromise<T>
    {
        private readonly object _lk = new object();
        private int _state; // 0 függő, 1 teljesült, 2 elutasított
        private T _value;
        private Exception _error;
        private List<Action> _reactions;
        private bool _handled;

        public JsPromise() { }

        /// Belső feliratkozás (teljesülés / elutasítás) – mindig aszinkron hívja vissza.
        internal void Subscribe(Action<T> onOk, Action<Exception> onErr)
        {
            Action r = () =>
            {
                if (_state == 1) onOk(_value);
                else onErr(_error);
            };
            bool now;
            lock (_lk)
            {
                _handled = true;
                if (_state == 0)
                {
                    if (_reactions == null) _reactions = new List<Action>();
                    _reactions.Add(r);
                    now = false;
                }
                else now = true;
            }
            if (now) JsScheduler.Enqueue(r);
        }

        /// then(v => …) – visszatérés nélküli folytatás.
        public JsPromise<object> then(Action<T> f)
        {
            var p = new JsPromise<object>();
            Subscribe(v =>
            {
                try { if (f != null) f(v); }
                catch (Exception e) { p.reject(e); return; }
                p.resolve(null);
            }, e => p.reject(e));
            return p;
        }

        /// then(v => érték).
        public JsPromise<R> then<R>(Func<T, R> f)
        {
            var p = new JsPromise<R>();
            Subscribe(v =>
            {
                R r;
                try { r = f != null ? f(v) : default(R); }
                catch (Exception e) { p.reject(e); return; }
                p.resolve(r);
            }, e => p.reject(e));
            return p;
        }

        /// then(v => másikPromise) – kilapítva (pl. r => r.json()).
        public JsPromise<R> then<R>(Func<T, JsPromise<R>> f)
        {
            var p = new JsPromise<R>();
            Subscribe(v =>
            {
                JsPromise<R> q;
                try { q = f != null ? f(v) : null; }
                catch (Exception e) { p.reject(e); return; }
                if (q == null) p.resolve(default(R));
                else q.Subscribe(p.resolve, p.reject);
            }, e => p.reject(e));
            return p;
        }

        /// .catch(e => …) – C#-ban: .@catch(e => …).
        public JsPromise<T> @catch(Action<Exception> f)
        {
            var p = new JsPromise<T>();
            Subscribe(v => p.resolve(v), e =>
            {
                try { if (f != null) f(e); }
                catch (Exception e2) { p.reject(e2); return; }
                p.resolve(default(T));
            });
            return p;
        }

        /// .finally(() => …) – C#-ban: .@finally(() => …).
        public JsPromise<T> @finally(Action f)
        {
            var p = new JsPromise<T>();
            Subscribe(v =>
            {
                try { if (f != null) f(); }
                catch (Exception e2) { p.reject(e2); return; }
                p.resolve(v);
            }, e =>
            {
                try { if (f != null) f(); }
                catch (Exception e2) { p.reject(e2); return; }
                p.reject(e);
            });
            return p;
        }

        /// A réteg használja a feloldáshoz.
        public void resolve(T value)
        {
            List<Action> rs;
            lock (_lk)
            {
                if (_state != 0) return;
                _state = 1;
                _value = value;
                rs = _reactions;
                _reactions = null;
            }
            if (rs != null) foreach (var r in rs) JsScheduler.Enqueue(r);
        }

        public void reject(Exception e)
        {
            if (e == null) e = new Exception("undefined");
            List<Action> rs;
            bool handled;
            lock (_lk)
            {
                if (_state != 0) return;
                _state = 2;
                _error = e;
                rs = _reactions;
                _reactions = null;
                handled = _handled;
            }
            if (rs != null) foreach (var r in rs) JsScheduler.Enqueue(r);
            if (!handled)
            {
                JsScheduler.Enqueue(() =>
                {
                    bool h;
                    lock (_lk) h = _handled;
                    if (!h) UnityEngine.Debug.LogError("Uncaught (in promise) " + e);
                });
            }
        }
    }

    /// Promise.* statikus függvények.
    public static class JsPromise
    {
        public static JsPromise<T> resolve<T>(T value)
        {
            var p = new JsPromise<T>();
            p.resolve(value);
            return p;
        }

        public static JsPromise<T> reject<T>(Exception e)
        {
            var p = new JsPromise<T>();
            p.reject(e);
            return p;
        }

        public static JsPromise<List<T>> all<T>(IEnumerable<JsPromise<T>> list)
        {
            var p = new JsPromise<List<T>>();
            var items = list == null ? new List<JsPromise<T>>() : new List<JsPromise<T>>(list);
            if (items.Count == 0) { p.resolve(new List<T>()); return p; }
            var res = new T[items.Count];
            int left = items.Count;
            for (int i = 0; i < items.Count; i++)
            {
                int idx = i;
                var q = items[i] ?? resolve(default(T));
                q.Subscribe(v =>
                {
                    res[idx] = v;
                    left--;
                    if (left == 0) p.resolve(new List<T>(res));
                }, e => p.reject(e));
            }
            return p;
        }

        /// new Promise((resolve, reject) => …).
        public static JsPromise<T> create<T>(Action<Action<T>, Action<Exception>> executor)
        {
            var p = new JsPromise<T>();
            try { if (executor != null) executor(p.resolve, p.reject); }
            catch (Exception e) { p.reject(e); }
            return p;
        }
    }

    /// fetch válasza.
    public sealed class FetchResponse
    {
        private readonly byte[] _data;

        public FetchResponse()
        {
            statusText = "";
            url = "";
            _data = new byte[0];
        }

        internal FetchResponse(bool ok, int status, string statusText, string url, byte[] data)
        {
            this.ok = ok;
            this.status = status;
            this.statusText = statusText ?? "";
            this.url = url ?? "";
            _data = data ?? new byte[0];
        }

        public bool ok { get; }
        public int status { get; }
        public string statusText { get; }
        public string url { get; }

        private string Text()
        {
            string s = Encoding.UTF8.GetString(_data);
            if (s.Length > 0 && s[0] == '\uFEFF') s = s.Substring(1);
            return s;
        }

        /// r.json() – JSON.parse eredménye.
        public JsPromise<object> json()
        {
            try { return JsPromise.resolve<object>(JsJson.Parse(Text())); }
            catch (Exception e) { return JsPromise.reject<object>(e); }
        }

        public JsPromise<string> text() { return JsPromise.resolve(Text()); }

        public JsPromise<byte[]> arrayBuffer()
        {
            var copy = new byte[_data.Length];
            Array.Copy(_data, copy, _data.Length);
            return JsPromise.resolve(copy);
        }
    }

    /// A fetch megvalósítása: UnityWebRequest, a JsScheduler.Tick-ben figyelve.
    internal static class JsFetch
    {
        private sealed class Pending
        {
            public UnityWebRequest req;
            public JsPromise<FetchResponse> p;
            public string url;
            public bool local;
        }

        private static readonly List<Pending> _pending = new List<Pending>();

        private static string ResolveUrl(string url, out bool local)
        {
            if (url == null) url = "";
            if (url.IndexOf("://", StringComparison.Ordinal) > 0 || url.StartsWith("jar:", StringComparison.Ordinal))
            {
                local = url.StartsWith("file:", StringComparison.Ordinal) || url.StartsWith("jar:", StringComparison.Ordinal);
                return url;
            }
            local = true;
            string u = url;
            int q = u.IndexOfAny(new[] { '?', '#' });
            if (q >= 0) u = u.Substring(0, q);
            while (u.StartsWith("./", StringComparison.Ordinal)) u = u.Substring(2);
            u = u.TrimStart('/');
            string full = UnityEngine.Application.streamingAssetsPath + "/BR2/" + u;
            if (full.Contains("://")) return full; // Android: jar:file://…
            return new Uri(full).AbsoluteUri;
        }

        internal static JsPromise<FetchResponse> Start(string url, JsObj init)
        {
            var p = new JsPromise<FetchResponse>();
            try
            {
                bool local;
                string full = ResolveUrl(url, out local);
                string method = ((init != null ? init.str("method") : null) ?? "GET").ToUpperInvariant();
                object body = init != null ? init["body"] : null;
                UploadHandler up = null;
                bool bodyIsString = false;
                if (body != null && method != "GET" && method != "HEAD")
                {
                    byte[] bytes;
                    if (body is byte[] b) bytes = b;
                    else { bytes = Encoding.UTF8.GetBytes(Js.str(body)); bodyIsString = true; }
                    up = new UploadHandlerRaw(bytes);
                }
                var req = new UnityWebRequest(full, method, new DownloadHandlerBuffer(), up);
                bool hasCt = false;
                object headers = init != null ? init["headers"] : null;
                if (headers is JsObj h)
                {
                    foreach (var kv in h)
                    {
                        if (string.Equals(kv.Key, "content-type", StringComparison.OrdinalIgnoreCase)) hasCt = true;
                        req.SetRequestHeader(kv.Key, Js.str(kv.Value));
                    }
                }
                else if (headers is IDictionary<string, string> hd)
                {
                    foreach (var kv in hd)
                    {
                        if (string.Equals(kv.Key, "content-type", StringComparison.OrdinalIgnoreCase)) hasCt = true;
                        req.SetRequestHeader(kv.Key, kv.Value);
                    }
                }
                if (bodyIsString && !hasCt) req.SetRequestHeader("Content-Type", "text/plain;charset=UTF-8");
                req.SendWebRequest();
                _pending.Add(new Pending { req = req, p = p, url = url ?? "", local = local });
            }
            catch (Exception e) { p.reject(e); }
            return p;
        }

        private static string StatusText(int code)
        {
            switch (code)
            {
                case 200: return "OK";
                case 201: return "Created";
                case 204: return "No Content";
                case 301: return "Moved Permanently";
                case 302: return "Found";
                case 304: return "Not Modified";
                case 400: return "Bad Request";
                case 401: return "Unauthorized";
                case 403: return "Forbidden";
                case 404: return "Not Found";
                case 409: return "Conflict";
                case 429: return "Too Many Requests";
                case 500: return "Internal Server Error";
                case 502: return "Bad Gateway";
                case 503: return "Service Unavailable";
                default: return "";
            }
        }

        internal static void Pump()
        {
            for (int i = _pending.Count - 1; i >= 0; i--)
            {
                var x = _pending[i];
                if (!x.req.isDone) continue;
                _pending.RemoveAt(i);
                Finish(x);
            }
        }

        private static void Finish(Pending x)
        {
            var r = x.req;
            try
            {
                var res = r.result;
                if (res == UnityWebRequest.Result.ConnectionError && x.local)
                {
                    // helyi fájl hiányzik: a böngésző 404-es választ adna
                    x.p.resolve(new FetchResponse(false, 404, "Not Found", x.url, new byte[0]));
                    return;
                }
                if (res == UnityWebRequest.Result.ConnectionError || res == UnityWebRequest.Result.DataProcessingError)
                {
                    x.p.reject(new Exception("Failed to fetch: " + r.error));
                    return;
                }
                int code = (int)r.responseCode;
                if (code == 0) code = res == UnityWebRequest.Result.Success ? 200 : 404;
                byte[] data = r.downloadHandler != null ? r.downloadHandler.data : null;
                x.p.resolve(new FetchResponse(code >= 200 && code < 300, code, StatusText(code), x.url, data ?? new byte[0]));
            }
            catch (Exception e) { x.p.reject(e); }
            finally { r.Dispose(); }
        }
    }
}
