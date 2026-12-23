// mélységtérképek összeolvasztása térfogati rácsba (TSDF)
#include <math.h>
#include <stdlib.h>
#include <string.h>
#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif
// D: n×H×W mélység; C: n×H×W megbízhatóság (0..1); R: n×9 (saját -> világ), p: n×3; rács: nx,ny,nz, kezdőpont o, lépés s; tau: levágás
void fuzio(const float*D,const float*C,int n,int H,int W,const double*R,const double*p,int nx,int ny,int nz,const double*o,double s,double tau,float*T,float*Wt){
  #pragma omp parallel for schedule(dynamic,2)
  for(int iz=0;iz<nz;iz++)for(int iy=0;iy<ny;iy++)for(int ix=0;ix<nx;ix++){ double X=o[0]+(ix+.5)*s,Y=o[1]+(iy+.5)*s,Z=o[2]+(iz+.5)*s; double a=0,b=0;
    for(int k=0;k<n;k++){ const double*r=R+9*k; double dx=X-p[3*k],dy=Y-p[3*k+1],dz=Z-p[3*k+2]; double x=r[0]*dx+r[3]*dy+r[6]*dz,y=r[1]*dx+r[4]*dy+r[7]*dz,z=r[2]*dx+r[5]*dy+r[8]*dz; double d=sqrt(x*x+y*y+z*z); if(d<.05)continue;
      double u=atan2(z,x)/(2*M_PI); if(u<0)u+=1; double v=acos(y/d)/M_PI; double fx=u*W-.5,fy=v*H-.5; int x0=(int)floor(fx),y0=(int)floor(fy); double ax=fx-x0,ay=fy-y0; 
      float d00,d01,d10,d11; int xa=(x0+W)%W,xb=(x0+1)%W,ya=y0<0?0:y0,yb=y0+1>=H?H-1:y0+1; const float*Dk=D+(size_t)k*H*W; d00=Dk[ya*W+xa];d01=Dk[ya*W+xb];d10=Dk[yb*W+xa];d11=Dk[yb*W+xb]; float mn=fminf(fminf(d00,d01),fminf(d10,d11)),mx=fmaxf(fmaxf(d00,d01),fmaxf(d10,d11)); float dd;
      if(mx-mn>.06f*mn) dd=(ax<.5?(ay<.5?d00:d10):(ay<.5?d01:d11)); else dd=(d00*(1-ax)+d01*ax)*(1-ay)+(d10*(1-ax)+d11*ax)*ay;
      double sd=dd-d; if(sd<-tau)continue; int xn=ax<.5?xa:xb,yn=ay<.5?ya:yb; double w=C[(size_t)k*H*W+(size_t)yn*W+xn]; if(w<=0)continue; w/=(.35+d*d); double t=sd/tau; if(t>1)t=1; if(sd>tau){w*=.6;} a+=w*t;b+=w; }
    size_t q=((size_t)iz*ny+iy)*nx+ix; T[q]=b>0?a/b:1.f; Wt[q]=b; } }
