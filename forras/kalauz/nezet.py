import cv2,numpy as np,sys
P='/home/claude/zephyr-virtu-lis-s-ta/weboldal/felszereles/korkep/'
def nezet(s,yaw,pit,fov,w,h,im=None):
    im=cv2.imread(P+s+'.jpg') if im is None else im
    f=w/2/np.tan(np.radians(fov/2)); xs,ys=np.meshgrid(np.arange(w)-w/2+.5,np.arange(h)-h/2+.5); d=np.stack([xs/f,-ys/f,np.ones_like(xs)],-1); d/=np.linalg.norm(d,axis=-1,keepdims=True)
    y,p=np.radians(yaw),np.radians(pit); Rx=np.array([[1,0,0],[0,np.cos(p),np.sin(p)],[0,-np.sin(p),np.cos(p)]]); Ry=np.array([[np.cos(y),0,np.sin(y)],[0,1,0],[-np.sin(y),0,np.cos(y)]]); d=d@(Ry@Rx).T
    lon=np.arctan2(d[...,0],d[...,2]); lat=np.arcsin(np.clip(d[...,1],-1,1)); H,W=im.shape[:2]
    return cv2.remap(im,((lon/2/np.pi+.5)*W-.5).astype(np.float32),((.5-lat/np.pi)*H-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
if __name__=='__main__':
    s,yaw,pit,fov,w,h,ki=sys.argv[1:8]; cv2.imwrite(ki,nezet(s,float(yaw),float(pit),float(fov),int(w),int(h)),[1,90])
