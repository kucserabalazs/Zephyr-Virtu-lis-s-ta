# wk.py <kimenet.jpg> <szél>x<mag> "útvonal|js:…|kopp:sel|ms" …  – képek a Safari motorjával (WebKitGTK), python3.12-vel, xvfb alatt
import sys,os,time
os.environ.setdefault('GDK_SCALE','2'); os.environ.setdefault('WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS','1'); os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE','1'); os.environ['NO_AT_BRIDGE']='1'
for k in list(os.environ):
    if k.lower().endswith('_proxy'): del os.environ[k]
import gi; gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1')
from gi.repository import Gtk,WebKit2,GLib
import cairo
ki,m=sys.argv[1:3]; w,h=map(int,m.split('x')); U=sys.argv[3:]
def var(ms):
    l=GLib.MainLoop(); GLib.timeout_add(ms,lambda:(l.quit(),False)[1]); l.run()
er=[]
def nezet():
    um=WebKit2.UserContentManager()
    um.register_script_message_handler('hiba'); um.connect('script-message-received::hiba',lambda a,b:er.append(b.get_js_value().to_string()[:300]))
    um.add_script(WebKit2.UserScript.new("{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){return g.call(this,t,/webgl/.test(t)?Object.assign({},o,{preserveDrawingBuffer:true}):o)}};window.KALAUZ_MINTA={halozat:'Zephyr-{apt}',jelszo:'minta-jelszo-2026'};window.addEventListener('error',e=>webkit.messageHandlers.hiba.postMessage(String(e.message)+' '+(e.filename||'')+':'+(e.lineno||'')));window.addEventListener('unhandledrejection',e=>webkit.messageHandlers.hiba.postMessage('igeret: '+String(e.reason)));",WebKit2.UserContentInjectedFrames.TOP_FRAME,WebKit2.UserScriptInjectionTime.START,None,None))
    v=WebKit2.WebView.new_with_user_content_manager(um); s=v.get_settings(); s.set_enable_webgl(True); s.set_enable_developer_extras(True); s.set_hardware_acceleration_policy(WebKit2.HardwareAccelerationPolicy.ALWAYS)
    s.set_user_agent('Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'); v.get_context().set_preferred_languages(['hu-HU']); v.get_context().set_cache_model(WebKit2.CacheModel.DOCUMENT_VIEWER); v.get_context().clear_cache()
    return v
def js(v,k):
    l=GLib.MainLoop(); r=[None]
    def kesz(a,b):
        try: q=v.evaluate_javascript_finish(b); r[0]=q.to_string()
        except Exception as e: r[0]='JSHIBA '+str(e)[:200]
        l.quit()
    v.evaluate_javascript(k,-1,None,None,None,kesz); GLib.timeout_add(8000,lambda:(l.quit(),False)[1]); l.run(); return r[0]
def kep(v,f):
    l=GLib.MainLoop()
    def kesz(a,b):
        try: v.get_snapshot_finish(b).write_to_png(f)
        except Exception as e: print('KÉPHIBA',e)
        l.quit()
    v.get_snapshot(WebKit2.SnapshotRegion.VISIBLE,WebKit2.SnapshotOptions.NONE,None,kesz); GLib.timeout_add(15000,lambda:(l.quit(),False)[1]); l.run()
win=Gtk.Window(); win.set_default_size(w,h); win.set_decorated(False); v=nezet(); win.add(v); win.show_all(); win.resize(w,h); var(300)
fs=[]
for n,u in enumerate(U):
    r=u.split('|'); ny=''
    if '?' in r[0]: r[0],ny=r[0].split('?')
    v.load_uri('about:blank'); var(150); v.load_uri('http://127.0.0.1:8101/felszereles/'+('?'+ny if ny else '')+'#'+r[0]); var(3200)
    for x in r[1:]:
        if x.startswith('js:'):
            q=js(v,x[3:]); 
            if q not in (None,'undefined'): print(u[:60],'→',q)
        elif x.startswith('kopp:'): q=js(v,"(()=>{const e=document.querySelector(%r);if(!e)return 'NINCS ILYEN';e.click()})()"%x[5:]); q and q!='undefined' and print(u[:60],q)
        elif x.isdigit(): var(int(x))
        var(500)
    f='/tmp/wk%d.png'%n; kep(v,f); fs.append(f)
if er: print('HIBÁK:',er)
import subprocess,json
open('/tmp/wk.json','w').write(json.dumps([ki,fs]))
