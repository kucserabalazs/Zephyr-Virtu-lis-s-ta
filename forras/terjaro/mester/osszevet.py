import cv2,sys,numpy as np,glob
U='/mnt/user-data/uploads/Zephyr Apartman  Osmo 360 mastercop VR/'
S='/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/img/'
def par(m,s,pts,ki,w=700):
    M=cv2.imread(U+m); A=cv2.imread(S+s+'-8k.jpg'); B=cv2.imread(S+s+'.jpg')
    print(m,M.shape,A.shape)
    H,W=M.shape[:2]; sor=[]
    for (u,v) in pts:
        x=int(u*W-w/2);y=int(v*H-w/2); x=max(0,min(W-w,x)); y=max(0,min(H-w,y))
        cm=M[y:y+w,x:x+w]
        def vag(I):
            f=I.shape[1]/W; Mx=np.float32([[f,0,x*f+f/2-.5],[0,f,y*f+f/2-.5]])
            return cv2.warpAffine(I,Mx,(w,w),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP)
        sor.append(np.hstack([vag(B),vag(A),cm]))
    cv2.imwrite(ki,np.vstack(sor),[cv2.IMWRITE_JPEG_QUALITY,92])
if __name__=='__main__':
    par('Korvett egyes lakás/Korvett apartman nappali.jpeg','korvett-nappali',[(.12,.5),(.55,.52),(.8,.55)],'o1.jpg')
    par('Schooner ötös lakás/Schooner Apaprtman nappali közepe.jpeg','schooner-nappali2',[(.2,.5),(.5,.52),(.75,.5)],'o2.jpg')
