import sys,cv2,numpy as np; k=sys.argv[1]
IMG='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
D=np.load(f'/home/claude/build/ter/melyw/{k}.npy'); z=np.load(f'/home/claude/build/ter/melyw/{k}-m.npz'); im=cv2.resize(cv2.imread(IMG+k+'.jpg'),(2048,1024),interpolation=cv2.INTER_AREA); L=np.log(D)
e=np.zeros(D.shape,bool); e[:,:-1]|=np.abs(L[:,1:]-L[:,:-1])>.035; e[:-1]|=np.abs(L[1:]-L[:-1])>.035
a=im.copy(); a[~z['s']]=(a[~z['s']]*.55+np.array([0,90,0])).astype(np.uint8); a[e]=(60,60,255); cv2.imwrite(f'/tmp/mw-{k}.jpg',a[220:940],[1,88])
