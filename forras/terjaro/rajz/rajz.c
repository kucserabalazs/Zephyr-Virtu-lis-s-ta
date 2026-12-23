// a térjáró rajzolójának pontos mása processzoron (gyors ellenőrzéshez): gömbrács + mélység -> kép, megbízhatóság, távolság
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
typedef struct{float x,y,z,u,v,X,Y,Z,t;}V; // kamera tér (x,y,z), uv, saját tér (X,Y,Z), távolság a kamerától
static float ss(float a,float b,float x){float k=(x-a)/(b-a);k=k<0?0:k>1?1:k;return k*k*(3-2*k);}
static inline void minta(const uint8_t*const*mip,const int*mw,const int*mh,float u,float v,float lod,float*o){ // kétvonalas, két szint között
  if(lod<0)lod=0; if(lod>6)lod=6; int l=(int)lod; float fl=lod-l; o[0]=o[1]=o[2]=0;
  for(int q=0;q<2;q++){ int L=l+q>6?6:l+q; float wq=q?fl:1-fl; if(wq<=0)continue; int W=mw[L],H=mh[L]; float x=u*W-.5f,y=v*H-.5f; int x0=(int)floorf(x),y0=(int)floorf(y); float fx=x-x0,fy=y-y0;
    for(int j=0;j<2;j++)for(int i=0;i<2;i++){ int xi=((x0+i)%W+W)%W,yi=y0+j; yi=yi<0?0:yi>=H?H-1:yi; float w=wq*(i?fx:1-fx)*(j?fy:1-fy); const uint8_t*p=mip[L]+3*((size_t)yi*W+xi); o[0]+=w*p[0];o[1]+=w*p[1];o[2]+=w*p[2]; } } }
// D: mélység GH×GW (oszlop u=i/W, sor v=j/(H-1)); M: 3×4 saját tér -> kamera tér (x jobbra, y fel, z hátra)
void rajz(const float*D,const float*DX,const float*DY,int W,int H,int lep,const double*M,const uint8_t*const*mip,const int*mw,const int*mh,int w,int h,float fovy,float kozel,float*out,float*zb,int y0s,int y1s){
  int GW=W/lep,GH=H/lep; float f=1.f/tanf(fovy*.5f)*h*.5f; V*vt=malloc(sizeof(V)*(size_t)(GW+1)*GH);
  for(int j=0;j<GH;j++){ float v=(float)j/(GH-1),th=v*(float)M_PI,s=sinf(th),c=cosf(th); int sor=(int)lroundf((float)j/(GH-1)*(H-1));
    for(int i=0;i<=GW;i++){ size_t o=(size_t)sor*W+(i==GW?0:i*lep); float du=lep==1?DX[o]:0,dv=lep==1?DY[o]:0; float a=2*(float)M_PI*(i+du)/GW; float r=D[o]; float S=s,Cc=c,vv=v; if(dv!=0){vv=v+dv/(GH-1);S=sinf(vv*(float)M_PI);Cc=cosf(vv*(float)M_PI);} V*p=&vt[(size_t)j*(GW+1)+i]; p->X=cosf(a)*S*r;p->Y=Cc*r;p->Z=sinf(a)*S*r;p->u=(i+du)/GW;p->v=vv;
      p->x=M[0]*p->X+M[1]*p->Y+M[2]*p->Z+M[3];p->y=M[4]*p->X+M[5]*p->Y+M[6]*p->Z+M[7];p->z=M[8]*p->X+M[9]*p->Y+M[10]*p->Z+M[11]; p->t=sqrtf(p->x*p->x+p->y*p->y+p->z*p->z); } }
  const float nr=.05f;
  for(int j=0;j<GH-1;j++)for(int i=0;i<GW;i++){ int a=j*(GW+1)+i,b=a+1,c=a+GW+1,d=c+1; int T[2][3]={{a,c,b},{b,c,d}};
    for(int q=0;q<2;q++){ const V*A=&vt[T[q][0]],*B=&vt[T[q][1]],*C=&vt[T[q][2]]; if(-A->z<nr||-B->z<nr||-C->z<nr)continue; // elöl lévő (a közeli vágást kihagyjuk)
      float ax=A->x/-A->z*f+w*.5f,ay=h*.5f-A->y/-A->z*f,bx=B->x/-B->z*f+w*.5f,by=h*.5f-B->y/-B->z*f,cx=C->x/-C->z*f+w*.5f,cy=h*.5f-C->y/-C->z*f;
      float mnx=fminf(ax,fminf(bx,cx)),mxx=fmaxf(ax,fmaxf(bx,cx)),mny=fminf(ay,fminf(by,cy)),mxy=fmaxf(ay,fmaxf(by,cy)); if(mxx<0||mnx>w||mxy<y0s||mny>y1s)continue;
      float ar=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay); if(fabsf(ar)<1e-6f)continue;
      int X0=(int)fmaxf(0,ceilf(mnx-.5f)),X1=(int)fminf(w-1,floorf(mxx-.5f)),Y0=(int)fmaxf(y0s,ceilf(mny-.5f)),Y1=(int)fminf(y1s-1,floorf(mxy-.5f)); if(X0>X1||Y0>Y1)continue;
      float ia=1/-A->z,ib=1/-B->z,ic=1/-C->z;
      // háromszög normálisa a saját térben, uv-gradiens a sugárirányhoz
      float e1x=B->X-A->X,e1y=B->Y-A->Y,e1z=B->Z-A->Z,e2x=C->X-A->X,e2y=C->Y-A->Y,e2z=C->Z-A->Z; float nx=e1y*e2z-e1z*e2y,ny=e1z*e2x-e1x*e2z,nz=e1x*e2y-e1y*e2x,nl=sqrtf(nx*nx+ny*ny+nz*nz)+1e-12f;
      float ua=A->u,ub=B->u,uc=C->u;
      for(int y=Y0;y<=Y1;y++)for(int x=X0;x<=X1;x++){ float px=x+.5f,py=y+.5f; float wa=((bx-px)*(cy-py)-(cx-px)*(by-py))/ar,wb=((cx-px)*(ay-py)-(ax-px)*(cy-py))/ar,wc=1-wa-wb; if(wa<0||wb<0||wc<0)continue;
        float iz=wa*ia+wb*ib+wc*ic,z=1/iz; size_t k=(size_t)y*w+x; if(z>=zb[k])continue; zb[k]=z; float la=wa*ia*z,lb=wb*ib*z,lc=wc*ic*z;
        float u=la*ua+lb*ub+lc*uc,v=la*A->v+lb*B->v+lc*C->v,X=la*A->X+lb*B->X+lc*C->X,Y=la*A->Y+lb*B->Y+lc*C->Y,Z=la*A->Z+lb*B->Z+lc*C->Z,t=la*A->t+lb*B->t+lc*C->t; float r=sqrtf(X*X+Y*Y+Z*Z);
        float cc=fabsf(nx*X+ny*Y+nz*Z)/(nl*r),jj=1+(ss(.05f,.15f,cc)-1)*kozel,lod=0;
        // képernyő-sűrűség: hány képpont esik egy képernyőpontra
        float dens=mw[0]/(2*(float)M_PI)*(t/f)/(r+1e-6f)*1.0f; lod=log2f(fmaxf(dens*1.f,1.f)); 
        if(jj<.999f){ // a háttér felé eltolt, elmosott minta: a legtávolabbi csúcs uv-je felé
          const V*F=A; float ra=A->X*A->X+A->Y*A->Y+A->Z*A->Z,rb=B->X*B->X+B->Y*B->Y+B->Z*B->Z,rc=C->X*C->X+C->Y*C->Y+C->Z*C->Z; if(rb>ra&&rb>=rc)F=B; else if(rc>ra)F=C; float du=F->u-u,dv=F->v-v; const V*Q=(F==A)?((rb<rc)?B:C):(F==B)?((ra<rc)?A:C):((ra<rb)?A:B); du=F->u-Q->u;dv=F->v-Q->v; float hl=sqrtf(4*du*du+dv*dv); if(hl>0){u+=du/hl*.006f*(1-jj);v+=dv/hl*.006f*(1-jj);} lod+=4.5f*(1-jj); }
        float o[3]; minta(mip,mw,mh,u,v,lod,o); float*O=out+5*k; O[0]=o[0];O[1]=o[1];O[2]=o[2];O[3]=jj>.012f?jj:.012f; O[4]=log2f(fmaxf(t,.15f)/.15f); } } }
  free(vt); }
// összeúsztatás – a KEV_F mása
void kever(const float*A,const float*B,int n,float m,float pontos,uint8_t*o){
  float M1=m<1-m?m:1-m; M1=M1*5; M1=M1>1?1:M1<0?0:M1; float sm=ss(.36f,.64f,m);
  for(int i=0;i<n;i++){ const float*a=A+5*i,*b=B+5*i; float dr=(a[0]-b[0])/255,dg=(a[1]-b[1])/255,db=(a[2]-b[2])/255; float e=sqrtf(dr*dr+dg*dg+db*db)*2.6f; e=e>1?1:e; e*=pontos; float k=m+(sm-m)*e; float d=b[4]-a[4],s=pontos*ss(.12f,.34f,fabsf(d))*M1*(a[3]<b[3]?a[3]:b[3]); float c=d>0?.04f:.96f; k=k+(c-k)*s*.9f;
    float wa=a[3]>=.008f?(1+(a[3]-1)*pontos)*(1-k):0,wb=b[3]>=.008f?(1+(b[3]-1)*pontos)*k:0,w=wa+wb; if(w<1e-5f){wa=1-m;wb=m;w=1;} for(int q=0;q<3;q++){ float v=(a[q]*wa+b[q]*wb)/w; o[3*i+q]=v<0?0:v>255?255:(uint8_t)(v+.5f);} } }
