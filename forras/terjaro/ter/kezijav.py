# Kézzel megadott felületek ott, ahol a gépi síkillesztés tévedett (átnézve a címketérképeken): sokszög a fotón (u, v) → a hely egyik már mért síkja.
from kozos import *; import sys,shutil
J=[ # hely, sokszög, sík neve, távolsága (a legközelebbi ilyen nevű sík), tűrés |ln(D/sík)|, kizárt téglalapok (u0,u1,v0,v1)
 ('korvett-terasz',[(.105,.402),(.16,.375),(.20,.361),(.25,.355),(.30,.361),(.345,.375),(.398,.402),(.398,.60),(.355,.60),(.30,.625),(.287,.685),(.2795,.685),(.2795,.45),(.2255,.45),(.2255,.685),(.208,.685),(.205,.62),(.20,.575),(.105,.575)],'fal270',2.15,.45,[]),
 ('kaloz-szoba',[(.205,.632),(.135,.725),(.09,.808),(.11,.838),(.15,.866),(.20,.884),(.26,.890),(.33,.880),(.385,.850),(.405,.80),(.345,.70),(.312,.632)],'bútorlap',1.13,1.2,[]),
 ('kaloz-konyha',[(.605,.712),(.632,.665),(.665,.632),(.80,.655),(.835,.70),(.888,.750),(.85,.776),(.80,.803),(.75,.812),(.70,.810),(.66,.795),(.62,.765)],'bútorlap',1.04,1.2,[]),
]
if __name__=='__main__':
    os.makedirs('mentes-kezi',exist_ok=True)
    for k,poly,nev,s0,tu,ki in J:
        for m,e in (('melys','npy'),('siklab','npz')):
            if not os.path.exists(f'mentes-kezi/{m}-{k}.{e}'): shutil.copy(f'{m}/{k}.{e}',f'mentes-kezi/{m}-{k}.{e}')
        z=dict(np.load(f'mentes-kezi/siklab-{k}.npz')); D=np.load(f'mentes-kezi/melys-{k}.npy'); lab=z['lab'].copy(); H,W=lab.shape; i=min((i for i in range(len(z['s'])) if str(z['nev'][i])==nev),key=lambda i:abs(np.log(z['s'][i]/s0))); w,s=z['w'][i],float(z['s'][i]); M=np.zeros(lab.shape,np.uint8); cv2.fillPoly(M,[np.round(np.array(poly)*[W,H]*8).astype(np.int32)],1,cv2.LINE_8,3)
        for a,b,c,d_ in ki: M[int(c*H):int(d_*H),int(a*W):int(b*W)]=0
        u,v=np.meshgrid((np.arange(W)+.5)/W,(np.arange(H)+.5)/H); q=dir_uv(u,v)@w; P=np.where(q>.03,s/np.maximum(q,.03),0); jo=(M>0)&(P>0)&(np.abs(np.log(np.maximum(P,.05)/D))<tu); D=D.copy(); D[jo]=P[jo]; lab[jo]=i+1; z['lab']=lab; np.savez_compressed(f'siklab/{k}.npz',**z); np.save(f'melys/{k}.npy',D.astype(np.float32)); print(k,nev,'%.2f'%s,'képpont',int(jo.sum()),'a sokszögből',round(float(jo.sum()/M.sum()),2))
