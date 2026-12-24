// textúra „sütése”: a kiterített lapok minden képpontjához a legjobban rálátó fotó színe
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#ifndef M_PI
#define M_PI 3.14159265358979323846
#endif
static float ss(float a,float b,float x){float k=(x-a)/(b-a);k=k<0?0:k>1?1:k;return k*k*(3-2*k);}
// V: csúcsok (világ), N: csúcsnormálisok (kifelé, a szoba felé), UV: textúra-koordináták képpontban, F: lapok; S×S textúra
// k kép: K×h×w×3 uint8 ; D: K×dh×dw mélység; R (saját->világ) K×9, p K×3 ; erő: K súly
void sut(const float*V,const float*N,const float*UV,const int*F,int nf,int S,const uint8_t*const*im,int w,int h,const float*D,int dw,int dh,const double*R,const double*p,int K,const float*gain,float*out,float*suly,float*jo){
  float*zz=calloc((size_t)S*S,4); (void)zz;
  #pragma omp parallel for schedule(dynamic,256)
  for(int i=0;i<nf;i++){ const int*f=F+3*i; float ax=UV[2*f[0]],ay=UV[2*f[0]+1],bx=UV[2*f[1]],by=UV[2*f[1]+1],cx=UV[2*f[2]],cy=UV[2*f[2]+1]; float ar=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay); if(fabsf(ar)<1e-9f)continue;
    int X0=(int)floorf(fminf(ax,fminf(bx,cx)))-1,X1=(int)ceilf(fmaxf(ax,fmaxf(bx,cx)))+1,Y0=(int)floorf(fminf(ay,fminf(by,cy)))-1,Y1=(int)ceilf(fmaxf(ay,fmaxf(by,cy)))+1; if(X0<0)X0=0;if(Y0<0)Y0=0;if(X1>=S)X1=S-1;if(Y1>=S)Y1=S-1;
    for(int y=Y0;y<=Y1;y++)for(int x=X0;x<=X1;x++){ float px=x+.5f,py=y+.5f,wa=((bx-px)*(cy-py)-(cx-px)*(by-py))/ar,wb=((cx-px)*(ay-py)-(ax-px)*(cy-py))/ar,wc=1-wa-wb; float e=-.02f; if(wa<e||wb<e||wc<e){ // egy képpontos perem a varratok ellen
          float t=-.0f; (void)t; float ma=fminf(wa,fminf(wb,wc)); float el=sqrtf(fabsf(ar)); if(ma*el<-1.3f)continue; if(suly[(size_t)y*S+x]>0)continue; }
        double P[3],n[3]; for(int q=0;q<3;q++){P[q]=wa*V[3*f[0]+q]+wb*V[3*f[1]+q]+wc*V[3*f[2]+q];n[q]=wa*N[3*f[0]+q]+wb*N[3*f[1]+q]+wc*N[3*f[2]+q];} double nl=sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2])+1e-9;
        double sc[16],best=-1; double col[16][3]; double vis[16];
        for(int k=0;k<K;k++){ const double*r=R+9*k; double d[3]={P[0]-p[3*k],P[1]-p[3*k+1],P[2]-p[3*k+2]},z=sqrt(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]); double c=-(d[0]*n[0]+d[1]*n[1]+d[2]*n[2])/(z*nl); double X=(r[0]*d[0]+r[3]*d[1]+r[6]*d[2])/z,Y=(r[1]*d[0]+r[4]*d[1]+r[7]*d[2])/z,Z=(r[2]*d[0]+r[5]*d[1]+r[8]*d[2])/z; double u=atan2(Z,X)/(2*M_PI);if(u<0)u+=1; double v=acos(Y>1?1:Y<-1?-1:Y)/M_PI;
          double fx=u*dw-.5,fy=v*dh-.5; float mn=1e9,mx=0; int x0=(int)floor(fx),y0=(int)floor(fy); for(int j=-1;j<=2;j++)for(int q=-1;q<=2;q++){int xi=((x0+q)%dw+dw)%dw,yi=y0+j;yi=yi<0?0:yi>=dh?dh-1:yi;float t=D[((size_t)k*dh+yi)*dw+xi];if(t<mn)mn=t;if(t>mx)mx=t;}
          float dc=D[((size_t)k*dh+(int)fmin(dh-1,fmax(0,fy+.5)))*dw+((int)(fx+.5)+dw)%dw]; double tol=.05+.025*z; double lat=(z<dc+tol?1:0)*(1-.85*ss(.06f,.2f,(mx-mn)/mn)); // él közelében kisebb bizalom
          double s=lat*fmax(0,c-.06)/(.25+z*z);  vis[k]=lat; sc[k]=s; if(s>best)best=s;
          double gx=u*w-.5,gy=v*h-.5; int a0=(int)floor(gx),b0=(int)floor(gy); double fa=gx-a0,fb=gy-b0; double o[3]={0,0,0}; for(int j=0;j<2;j++)for(int q=0;q<2;q++){int xi=((a0+q)%w+w)%w,yi=b0+j;yi=yi<0?0:yi>=h?h-1:yi;const uint8_t*t=im[k]+3*((size_t)yi*w+xi);double ww=(q?fa:1-fa)*(j?fb:1-fb);for(int m=0;m<3;m++)o[m]+=ww*t[m];} for(int m=0;m<3;m++)col[k][m]=o[m]*gain[3*k+m]; }
        size_t q=(size_t)y*S+x; if(best<=1e-6){ jo[q]=fmaxf(jo[q],0); if(suly[q]<=0)suly[q]=1e-6f; continue; } double W=0,o[3]={0,0,0}; for(int k=0;k<K;k++){ double t=sc[k]/best; double ww=t*t*t*t; W+=ww; for(int m=0;m<3;m++)o[m]+=ww*col[k][m]; } for(int m=0;m<3;m++)out[3*q+m]=o[m]/W; suly[q]=1; jo[q]=best; } }
  free(zz); }

// sík felület (padló, külső fal) képe: X,n pontok; at=1: az átlátszó nyíláson (ablakon, ajtón) át látottat is elfogadja
void orto(const float*P,const float*N,int n,const uint8_t*const*im,int w,int h,const float*D,int dw,int dh,const double*R,const double*p,int K,const float*gain,int at,float*out,float*jo){
  #pragma omp parallel for schedule(dynamic,512)
  for(int i=0;i<n;i++){ double best=0,W=0,o[3]={0,0,0},sc[16],col[16][3]; for(int k=0;k<K;k++){ const double*r=R+9*k; double d[3]={P[3*i]-p[3*k],P[3*i+1]-p[3*k+1],P[3*i+2]-p[3*k+2]},z=sqrt(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]); double c=-(d[0]*N[3*i]+d[1]*N[3*i+1]+d[2]*N[3*i+2])/z; sc[k]=0; if(c<.05)continue; double X=(r[0]*d[0]+r[3]*d[1]+r[6]*d[2])/z,Y=(r[1]*d[0]+r[4]*d[1]+r[7]*d[2])/z,Z=(r[2]*d[0]+r[5]*d[1]+r[8]*d[2])/z; double u=atan2(Z,X)/(2*M_PI);if(u<0)u+=1; double v=acos(Y>1?1:Y<-1?-1:Y)/M_PI;
      double fx=u*dw-.5,fy=v*dh-.5; int x0=(int)floor(fx),y0=(int)floor(fy); float mn=1e9; for(int j=-1;j<=2;j++)for(int q=-1;q<=2;q++){int xi=((x0+q)%dw+dw)%dw,yi=y0+j;yi=yi<0?0:yi>=dh?dh-1:yi;float t=D[((size_t)k*dh+yi)*dw+xi];if(t<mn)mn=t;} double tol=at?.15+.04*z:.07+.03*z; if(mn<z-tol)continue; if(!at&&mn>z+tol*1.6)continue;
      double s=c/(.25+z*z); sc[k]=s; if(s>best)best=s; double gx=u*w-.5,gy=v*h-.5; int a0=(int)floor(gx),b0=(int)floor(gy); double fa=gx-a0,fb=gy-b0; double e[3]={0,0,0}; for(int j=0;j<2;j++)for(int q=0;q<2;q++){int xi=((a0+q)%w+w)%w,yi=b0+j;yi=yi<0?0:yi>=h?h-1:yi;const uint8_t*t=im[k]+3*((size_t)yi*w+xi);double ww=(q?fa:1-fa)*(j?fb:1-fb);for(int m=0;m<3;m++)e[m]+=ww*t[m];} for(int m=0;m<3;m++)col[k][m]=e[m]*gain[3*k+m]; }
    jo[i]=best>0; if(best<=0)continue; for(int k=0;k<K;k++)if(sc[k]>0){double t=sc[k]/best,ww=t*t*t*t;W+=ww;for(int m=0;m<3;m++)o[m]+=ww*col[k][m];} for(int m=0;m<3;m++)out[3*i+m]=o[m]/W; } }
