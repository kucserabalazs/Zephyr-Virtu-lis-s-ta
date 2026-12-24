"""a játék próbája a Safari motorjában (WebKitGTK), virtuális órával. futtatás: xvfb-run python3.12 wk.py"""
import sys,os,time,json,base64,threading,http.server,functools
import gi; gi.require_version('Gtk','3.0'); gi.require_version('WebKit2','4.1'); from gi.repository import Gtk,WebKit2,GLib
sys.path.insert(0,'/home/claude/munka/proba')
GY='/home/claude/zephyr-virtu-lis-s-ta/weboldal'
class Cs(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Cs,directory=GY)); PORT=srv.server_address[1]; threading.Thread(target=srv.serve_forever,daemon=True).start()
ELO=open('/home/claude/munka/proba/jt.py').read().split("ELO='''")[1].split("'''")[0]
class WK:
    def __init__(s,W=640,H=400,lep=6,virt=True,ua=None,extra=''):
        s.log=[]; um=WebKit2.UserContentManager(); um.register_script_message_handler('naplo'); um.connect('script-message-received::naplo',lambda m,r: s.log.append(r.get_js_value().to_string()))
        pre="for(const k of ['log','warn','error']){ const f=console[k]; console[k]=(...a)=>{ try{ webkit.messageHandlers.naplo.postMessage(k+': '+a.map(x=>x&&x.stack||String(x)).join(' ').slice(0,600)); }catch(e){} f.apply(console,a); }; } addEventListener('error',e=>webkit.messageHandlers.naplo.postMessage('HIBA '+e.message+' '+e.filename+':'+e.lineno)); addEventListener('unhandledrejection',e=>webkit.messageHandlers.naplo.postMessage('ÍGÉRET '+(e.reason&&e.reason.stack||e.reason)));localStorage.setItem('zephyr-sakk-beall',JSON.stringify({harc:1,hang:1,lep:{l:%d,v:2},lepT:Date.now()}));"%lep
        um.add_script(WebKit2.UserScript.new(pre+(ELO if virt else '')+extra,WebKit2.UserContentInjectedFrames.ALL_FRAMES,WebKit2.UserScriptInjectionTime.START,None,None))
        s.w=WebKit2.WebView.new_with_user_content_manager(um); st=s.w.get_settings(); st.set_enable_webgl(True); st.set_enable_developer_extras(True); st.set_property('hardware-acceleration-policy',WebKit2.HardwareAccelerationPolicy.ALWAYS); st.set_enable_webaudio(True)
        if ua: st.set_user_agent(ua)
        s.ab=Gtk.Window(); s.ab.set_default_size(W,H); s.ab.add(s.w); s.ab.show_all(); s.w.load_uri('http://127.0.0.1:%d/stegjatekok/index.html?sakkteszt#jatek=chess'%PORT)
    def pump(s,mp):
        t=time.time()+mp
        while time.time()<t:
            while Gtk.events_pending(): Gtk.main_iteration_do(False)
            time.sleep(.004)
    def js(s,code,mp=120):
        R={}
        def kesz(w,r,*a):
            try: v=w.evaluate_javascript_finish(r); R['v']=v.to_string()
            except Exception as e: R['v']='HIBA '+str(e)
        s.w.evaluate_javascript('JSON.stringify((()=>{ return %s; })())'%code,-1,None,None,None,kesz); t=time.time()+mp
        while 'v' not in R and time.time()<t:
            while Gtk.events_pending(): Gtk.main_iteration_do(False)
            time.sleep(.003)
        v=R.get('v','IDŐTÚLLÉPÉS')
        try: return json.loads(v)
        except Exception: return v
    def kep(s,fn):
        d=s.js("(()=>{ const v=__sakk.v; (v.__r||v.rajz).call(v); const a=document.querySelector('.sakk-gl'),b=document.querySelector('.gm-cv'),c=document.createElement('canvas'); c.width=innerWidth; c.height=innerHeight; const g=c.getContext('2d'); g.drawImage(a,0,0,c.width,c.height); g.drawImage(b,0,0,c.width,c.height); return c.toDataURL('image/jpeg',.9); })()")
        if isinstance(d,str) and d.startswith('data:'): open(fn,'wb').write(base64.b64decode(d.split(',')[1])); return True
        print('kép hiba',str(d)[:200]); return False
