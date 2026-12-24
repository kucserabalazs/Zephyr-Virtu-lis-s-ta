import numpy as np, cv2, json, os
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
D=json.load(open('/home/claude/build/elemzes/adat.json'))
SC=D['SCENES']; ED=D['ED']
def dir_uv(u,v):
    """panoráma-pont (0..1) -> irány; megegyezik a program dirFrom függvényével"""
    p=2*np.pi*np.asarray(u,float); t=np.pi*np.asarray(v,float)
    return np.stack([np.cos(p)*np.sin(t),np.cos(t),np.sin(p)*np.sin(t)],-1)
def uv_dir(d):
    d=np.asarray(d,float); n=np.linalg.norm(d,axis=-1)
    u=(np.arctan2(d[...,2],d[...,0])/(2*np.pi))%1.0; v=np.arccos(np.clip(d[...,1]/n,-1,1))/np.pi
    return u,v
def Ry(a): c,s=np.cos(a),np.sin(a); return np.array([[c,0,s],[0,1,0],[-s,0,c]])
def view_rays(size,fov,yaw,pitch):
    """nézet: yaw = panoráma-u (0..1) szerinti irány, pitch fok felfelé"""
    f=.5*size/np.tan(np.radians(fov)/2); x,y=np.meshgrid(np.arange(size)+.5-size/2,np.arange(size)+.5-size/2)
    d=np.stack([x/f,-y/f,np.ones_like(x)],-1)  # jobbra, fel, előre
    p=np.radians(pitch); phi=2*np.pi*yaw
    fwd=np.array([np.cos(phi)*np.cos(p),np.sin(p),np.sin(phi)*np.cos(p)])
    # a panorámán jobbra = növekvő u: d/dphi
    right=np.array([-np.sin(phi),0,np.cos(phi)]); up=np.cross(right,fwd)
    if up[1]<0: up=-up
    return d[...,0:1]*right+d[...,1:2]*up+d[...,2:3]*fwd
def render(img,rays):
    H,W=img.shape[:2]; u,v=uv_dir(rays)
    return cv2.remap(img,(u*W-.5).astype(np.float32),(v*H-.5).astype(np.float32),cv2.INTER_LINEAR if img.ndim==3 else cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
