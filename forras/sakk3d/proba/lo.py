"""fej nélküli böngésző a próbákhoz. használat: from lo import Lap; l=Lap(w,h); l.js('...'); l.kep('x.png')"""
import http.server, threading, functools, os, json, time
from playwright.sync_api import sync_playwright
KI='/home/claude/munka/web/ki'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
def szerver(ki=KI):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ki)); threading.Thread(target=s.serve_forever,daemon=True).start(); return s.server_address[1]
class Lap:
    def __init__(s,w=960,h=600,oldal='proba.html',ki=KI,mobil=False,dpr=1):
        s.port=szerver(ki); s.p=sync_playwright().start(); s.b=s.p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl','--no-sandbox','--disable-dev-shm-usage','--disable-sync','--disable-background-networking','--no-first-run','--disable-component-update','--disable-features=Translate,OptimizationHints,MediaRouter']); s.c=s.b.new_context(viewport={'width':w,'height':h},device_scale_factor=dpr,is_mobile=mobil,has_touch=mobil); s.o=s.c.new_page(); s.naplo=[]
        s.o.on('console',lambda m: s.naplo.append(m.type+': '+m.text[:1500])); s.o.on('pageerror',lambda e: s.naplo.append('HIBA: '+str(e)[:1500])); s.o.set_default_timeout(600000)
        if oldal: s.o.goto('http://127.0.0.1:%d/%s'%(s.port,oldal))
    def js(s,k,*a): return s.o.evaluate(k,*a)
    def kep(s,fn,**k): s.o.screenshot(path=fn,**k)
    def vege(s): s.b.close(); s.p.stop()
    def ir(s,n=6,h=900):
        import re; lat=set(); k=0
        for x in s.naplo:
            if 'GPU stall' in x or '404' in x: continue
            q=re.sub(r'[0-9]+','#',x)[:160]
            if q in lat: continue
            lat.add(q); k+=1
            if k<=n: print(x[:h])
