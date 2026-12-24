// Egyszerű, gyors sugárkövető (BVH) az árnyékolás és a domborzattérkép kisütéséhez
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
#include <float.h>
typedef struct{float mn[3];int l;float mx[3];int n;}Node;   // n>0: levél, l=első háromszög; n==0: l=bal gyerek
typedef struct{Node*nd;int nn;int*id;float*v;int nt;}Bvh;     // v: 9 float / háromszög (sorrendezve)
static void bb(Bvh*b,const float*c,const float*tb,int n,int s,int e){Node*q=&b->nd[n];for(int k=0;k<3;k++){q->mn[k]=FLT_MAX;q->mx[k]=-FLT_MAX;}for(int i=s;i<e;i++){const float*t=tb+6*b->id[i];for(int k=0;k<3;k++){if(t[k]<q->mn[k])q->mn[k]=t[k];if(t[k+3]>q->mx[k])q->mx[k]=t[k+3];}}}
static float ar(const float*a,const float*b){float x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];return x<0?0:x*y+y*z+z*x;}
static void split(Bvh*b,const float*c,const float*tb,int n,int s,int e){
  bb(b,c,tb,n,s,e);int cnt=e-s;if(cnt<=4){b->nd[n].n=cnt;b->nd[n].l=s;return;}
  float cm[3]={FLT_MAX,FLT_MAX,FLT_MAX},cx[3]={-FLT_MAX,-FLT_MAX,-FLT_MAX};for(int i=s;i<e;i++)for(int k=0;k<3;k++){float q=c[3*b->id[i]+k];if(q<cm[k])cm[k]=q;if(q>cx[k])cx[k]=q;}
  float best=FLT_MAX;int ba=-1,bp=0;enum{B=16};
  for(int a=0;a<3;a++){float w=cx[a]-cm[a];if(w<1e-12f)continue;float mn[B][3],mx[B][3];int ct[B];for(int i=0;i<B;i++){ct[i]=0;for(int k=0;k<3;k++){mn[i][k]=FLT_MAX;mx[i][k]=-FLT_MAX;}}
    for(int i=s;i<e;i++){int q=(int)((c[3*b->id[i]+a]-cm[a])/w*B);if(q>=B)q=B-1;ct[q]++;const float*t=tb+6*b->id[i];for(int k=0;k<3;k++){if(t[k]<mn[q][k])mn[q][k]=t[k];if(t[k+3]>mx[q][k])mx[q][k]=t[k+3];}}
    float ra[B];int rc[B];float m1[3]={FLT_MAX,FLT_MAX,FLT_MAX},m2[3]={-FLT_MAX,-FLT_MAX,-FLT_MAX};int cc=0;for(int i=B-1;i>0;i--){cc+=ct[i];for(int k=0;k<3;k++){if(mn[i][k]<m1[k])m1[k]=mn[i][k];if(mx[i][k]>m2[k])m2[k]=mx[i][k];}ra[i]=ar(m1,m2);rc[i]=cc;}
    for(int k=0;k<3;k++){m1[k]=FLT_MAX;m2[k]=-FLT_MAX;}cc=0;for(int i=0;i<B-1;i++){cc+=ct[i];for(int k=0;k<3;k++){if(mn[i][k]<m1[k])m1[k]=mn[i][k];if(mx[i][k]>m2[k])m2[k]=mx[i][k];}if(!cc||!rc[i+1])continue;float cost=ar(m1,m2)*cc+ra[i+1]*rc[i+1];if(cost<best){best=cost;ba=a;bp=i;}}}
  int m;if(ba<0){m=(s+e)/2;}else{float w=cx[ba]-cm[ba];int i=s,j=e-1;while(i<=j){int q=(int)((c[3*b->id[i]+ba]-cm[ba])/w*B);if(q>=B)q=B-1;if(q<=bp)i++;else{int t=b->id[i];b->id[i]=b->id[j];b->id[j]=t;j--;}}m=i;if(m==s||m==e)m=(s+e)/2;}
  int l=b->nn;b->nn+=2;b->nd[n].n=0;b->nd[n].l=l;split(b,c,tb,l,s,m);split(b,c,tb,l+1,m,e);}
Bvh*epit(const float*V,const int*F,int nt){Bvh*b=malloc(sizeof(Bvh));b->nt=nt;b->nd=malloc(sizeof(Node)*(2*nt+2));b->id=malloc(sizeof(int)*nt);b->nn=1;float*c=malloc(12L*nt),*tb=malloc(24L*nt);
  for(int i=0;i<nt;i++){b->id[i]=i;for(int k=0;k<3;k++){float x=V[3*F[3*i]+k],y=V[3*F[3*i+1]+k],z=V[3*F[3*i+2]+k];tb[6*i+k]=fminf(x,fminf(y,z));tb[6*i+3+k]=fmaxf(x,fmaxf(y,z));c[3*i+k]=(x+y+z)/3;}}
  split(b,c,tb,0,0,nt);b->v=malloc(36L*nt);for(int i=0;i<nt;i++)for(int j=0;j<3;j++)for(int k=0;k<3;k++)b->v[9*i+3*j+k]=V[3*F[3*b->id[i]+j]+k];free(c);free(tb);return b;}
void torol(Bvh*b){free(b->nd);free(b->id);free(b->v);free(b);}
static inline int tri(const float*t,const float*o,const float*d,float*tm,float*u,float*v){float e1[3]={t[3]-t[0],t[4]-t[1],t[5]-t[2]},e2[3]={t[6]-t[0],t[7]-t[1],t[8]-t[2]};float p[3]={d[1]*e2[2]-d[2]*e2[1],d[2]*e2[0]-d[0]*e2[2],d[0]*e2[1]-d[1]*e2[0]};float det=e1[0]*p[0]+e1[1]*p[1]+e1[2]*p[2];if(fabsf(det)<1e-14f)return 0;float iv=1/det;float s[3]={o[0]-t[0],o[1]-t[1],o[2]-t[2]};float uu=(s[0]*p[0]+s[1]*p[1]+s[2]*p[2])*iv;if(uu<-1e-5f||uu>1.00001f)return 0;float q[3]={s[1]*e1[2]-s[2]*e1[1],s[2]*e1[0]-s[0]*e1[2],s[0]*e1[1]-s[1]*e1[0]};float vv=(d[0]*q[0]+d[1]*q[1]+d[2]*q[2])*iv;if(vv<-1e-5f||uu+vv>1.00001f)return 0;float tt=(e2[0]*q[0]+e2[1]*q[1]+e2[2]*q[2])*iv;if(tt<=0||tt>=*tm)return 0;*tm=tt;*u=uu;*v=vv;return 1;}
static inline float bx(const Node*n,const float*o,const float*id,float tm){float t0=0,t1=tm;for(int k=0;k<3;k++){float a=(n->mn[k]-o[k])*id[k],b=(n->mx[k]-o[k])*id[k];if(a>b){float c=a;a=b;b=c;}if(a>t0)t0=a;if(b<t1)t1=b;}return t0<=t1*1.00001f?t0:FLT_MAX;}
static int sugar1(const Bvh*b,const float*o,const float*d,float*tm,float*u,float*v,int any){float id[3];for(int k=0;k<3;k++)id[k]=1/(fabsf(d[k])<1e-12f?(d[k]<0?-1e-12f:1e-12f):d[k]);int st[96],sp=0,hit=-1;st[sp++]=0;while(sp){const Node*n=&b->nd[st[--sp]];if(bx(n,o,id,*tm)==FLT_MAX)continue;if(n->n){for(int i=n->l;i<n->l+n->n;i++)if(tri(b->v+9*i,o,d,tm,u,v)){hit=i;if(any)return hit;}}else{float a=bx(&b->nd[n->l],o,id,*tm),c=bx(&b->nd[n->l+1],o,id,*tm);if(a<c){if(c<FLT_MAX)st[sp++]=n->l+1;if(a<FLT_MAX)st[sp++]=n->l;}else{if(a<FLT_MAX)st[sp++]=n->l;if(c<FLT_MAX)st[sp++]=n->l+1;}}}return hit;}
void sok(const Bvh*b,int n,const float*O,const float*D,const float*T,int*tri_,float*t_,float*uv){
#pragma omp parallel for schedule(dynamic,512)
  for(int i=0;i<n;i++){float t=T[i],u=0,v=0;int h=sugar1(b,O+3*i,D+3*i,&t,&u,&v,0);tri_[i]=h<0?-1:b->id[h];t_[i]=t;uv[2*i]=u;uv[2*i+1]=v;}}
static inline uint32_t rn(uint32_t*s){uint32_t x=*s;x^=x<<13;x^=x>>17;x^=x<<5;return*s=x;}
void ao(const Bvh*b,int n,const float*P,const float*N,int rays,float maxd,float eps,float gamma_,float*out){
#pragma omp parallel for schedule(dynamic,256)
  for(int i=0;i<n;i++){const float*nn=N+3*i;float a[3],c[3];if(fabsf(nn[0])>.7f){a[0]=0;a[1]=1;a[2]=0;}else{a[0]=1;a[1]=0;a[2]=0;}c[0]=nn[1]*a[2]-nn[2]*a[1];c[1]=nn[2]*a[0]-nn[0]*a[2];c[2]=nn[0]*a[1]-nn[1]*a[0];float l=1/sqrtf(c[0]*c[0]+c[1]*c[1]+c[2]*c[2]+1e-20f);for(int k=0;k<3;k++)c[k]*=l;a[0]=nn[1]*c[2]-nn[2]*c[1];a[1]=nn[2]*c[0]-nn[0]*c[2];a[2]=nn[0]*c[1]-nn[1]*c[0];
    uint32_t s=(uint32_t)i*2654435761u+12345u;if(!s)s=1;for(int q=0;q<4;q++)rn(&s);float j1=rn(&s)/4294967296.f,j2=rn(&s)/4294967296.f;float oc=0;float o[3]={P[3*i]+nn[0]*eps,P[3*i+1]+nn[1]*eps,P[3*i+2]+nn[2]*eps};
    for(int r=0;r<rays;r++){float u1=fmodf((r+.5f)/rays+j1,1.f),u2=fmodf(r*.61803398875f+j2,1.f);float sr=sqrtf(u1),ph=6.2831853f*u2,x=sr*cosf(ph),y=sr*sinf(ph),z=sqrtf(fmaxf(0,1-u1));float d[3];for(int k=0;k<3;k++)d[k]=a[k]*x+c[k]*y+nn[k]*z;float t=maxd,u,v;if(sugar1(b,o,d,&t,&u,&v,0)>=0)oc+=powf(1-t/maxd,gamma_);}
    out[i]=1-oc/rays;}}
// uv-térbeli kitöltés: minden képponthoz háromszög + baricentrikus
void raszter(int S,int nt,const float*UV,const int*F,int*tri_,float*bar){for(int i=0;i<S*S;i++)tri_[i]=-1;for(int t=0;t<nt;t++){float x[3],y[3];for(int k=0;k<3;k++){x[k]=UV[2*F[3*t+k]]*S-.5f;y[k]=UV[2*F[3*t+k]+1]*S-.5f;}float de=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0]);if(fabsf(de)<1e-9f)continue;int x0=(int)floorf(fminf(x[0],fminf(x[1],x[2]))-1),x1=(int)ceilf(fmaxf(x[0],fmaxf(x[1],x[2]))+1),y0=(int)floorf(fminf(y[0],fminf(y[1],y[2]))-1),y1=(int)ceilf(fmaxf(y[0],fmaxf(y[1],y[2]))+1);if(x0<0)x0=0;if(y0<0)y0=0;if(x1>S-1)x1=S-1;if(y1>S-1)y1=S-1;
  float mg[3];for(int k=0;k<3;k++){int a=(k+1)%3,c=(k+2)%3;float L=hypotf(x[a]-x[c],y[a]-y[c]);mg[k]=.75f*L/fabsf(de);}
  for(int j=y0;j<=y1;j++)for(int i=x0;i<=x1;i++){float w1=((i-x[0])*(y[2]-y[0])-(x[2]-x[0])*(j-y[0]))/de,w2=((x[1]-x[0])*(j-y[0])-(i-x[0])*(y[1]-y[0]))/de,w0=1-w1-w2;int in=w0>=0&&w1>=0&&w2>=0;if(!in&&(w0<-mg[0]||w1<-mg[1]||w2<-mg[2]))continue;int p=j*S+i;if(!in&&tri_[p]>=0)continue;tri_[p]=t;bar[3*p]=w0;bar[3*p+1]=w1;bar[3*p+2]=w2;}}}
