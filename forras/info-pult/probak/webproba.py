import asyncio,threading,http.server,functools,sys
from playwright.async_api import async_playwright
W='/home/claude/web/s/weboldal'
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=W,**k)
    def log_message(s,*a): pass
Q.extensions_map['.js']='text/javascript'
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q); port=srv.server_address[1]; threading.Thread(target=srv.serve_forever,daemon=True).start(); U=f'http://127.0.0.1:{port}/uj/index.html'
async def lap(p,w,h,**k):
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); c=await b.new_context(viewport={'width':w,'height':h},**k); g=await c.new_page(); g.on('pageerror',lambda e:print('HIBA',str(e)[:300])); g.on('console',lambda m:print('K',m.text[:200]) if m.type=='error' and 'ERR_' not in m.text and '404' not in m.text else None); return b,c,g
