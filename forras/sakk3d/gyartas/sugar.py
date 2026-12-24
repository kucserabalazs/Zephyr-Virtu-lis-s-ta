import ctypes as C, numpy as np, os
L=C.CDLL(os.path.join(os.path.dirname(os.path.abspath(__file__)),'libsugar.so')); fp=np.ctypeslib.ndpointer(np.float32,flags='C'); ip=np.ctypeslib.ndpointer(np.int32,flags='C')
L.epit.restype=C.c_void_p; L.epit.argtypes=[fp,ip,C.c_int]; L.torol.argtypes=[C.c_void_p]; L.sok.argtypes=[C.c_void_p,C.c_int,fp,fp,fp,ip,fp,fp]; L.ao.argtypes=[C.c_void_p,C.c_int,fp,fp,C.c_int,C.c_float,C.c_float,C.c_float,fp]; L.raszter.argtypes=[C.c_int,C.c_int,fp,ip,ip,fp]
f32=lambda a: np.ascontiguousarray(a,np.float32); i32=lambda a: np.ascontiguousarray(a,np.int32)
class Fa:
    def __init__(s,v,f): s.b=L.epit(f32(v),i32(f),len(f))
    def sugar(s,o,d,t):
        n=len(o); a=np.zeros(n,np.int32); b=np.zeros(n,np.float32); c=np.zeros((n,2),np.float32); L.sok(s.b,n,f32(o),f32(d),f32(np.broadcast_to(t,(n,))),a,b,c); return a,b,c
    def ao(s,p,n,rays=64,maxd=1.,eps=1e-3,gamma=1.): o=np.zeros(len(p),np.float32); L.ao(s.b,len(p),f32(p),f32(n),rays,maxd,eps,gamma,o); return o
    def __del__(s): L.torol(s.b)
def raszter(S,uv,f): t=np.zeros(S*S,np.int32); b=np.zeros((S*S,3),np.float32); L.raszter(S,len(f),f32(uv),i32(f),t,b); return t.reshape(S,S),b.reshape(S,S,3)
