/* Csúcsonkénti környezeti árnyék (AO) számítása saját BVH-val – a mini vitorlásverseny modelljeihez. gcc -O3 -march=native -shared -fPIC ao.c -o ao.so -lm */
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef struct { float lo[3], hi[3]; int a, b, n; } Node;   /* n>0: levél, a = első háromszög; különben a,b = gyerekek */
static const float *P; static const int *T; static int *O; static Node *N; static int nn; static float *C;
static void tb(int t, float *lo, float *hi){ for(int k=0;k<3;k++){ float a=P[3*T[3*t]+k],b=P[3*T[3*t+1]+k],c=P[3*T[3*t+2]+k]; float l=fminf(a,fminf(b,c)),h=fmaxf(a,fmaxf(b,c)); if(l<lo[k])lo[k]=l; if(h>hi[k])hi[k]=h; } }
static int cmpax; static int cmp(const void*x,const void*y){ float a=C[3*(*(int*)x)+cmpax],b=C[3*(*(int*)y)+cmpax]; return a<b?-1:a>b; }
static int build(int s,int e){ int id=nn++; Node*q=&N[id]; for(int k=0;k<3;k++){q->lo[k]=1e9;q->hi[k]=-1e9;} for(int i=s;i<e;i++) tb(O[i],q->lo,q->hi);
  if(e-s<=4){ q->a=s; q->b=0; q->n=e-s; return id; }
  int ax=0; float m=-1; for(int k=0;k<3;k++){ float d=q->hi[k]-q->lo[k]; if(d>m){m=d;ax=k;} } cmpax=ax; qsort(O+s,e-s,sizeof(int),cmp); int mid=(s+e)/2; q->n=0; int a=build(s,mid), b=build(mid,e); N[id].a=a; N[id].b=b; return id; }
static int hit(const float*o,const float*d,float tmax){ float inv[3]={1/(fabsf(d[0])<1e-9f?1e-9f:d[0]),1/(fabsf(d[1])<1e-9f?1e-9f:d[1]),1/(fabsf(d[2])<1e-9f?1e-9f:d[2])}; int st[64],sp=0; st[sp++]=0;
  while(sp){ Node*q=&N[st[--sp]]; float t0=0,t1=tmax; int ok=1; for(int k=0;k<3;k++){ float a=(q->lo[k]-o[k])*inv[k],b=(q->hi[k]-o[k])*inv[k]; if(a>b){float x=a;a=b;b=x;} if(a>t0)t0=a; if(b<t1)t1=b; if(t0>t1){ok=0;break;} } if(!ok)continue;
    if(q->n){ for(int i=q->a;i<q->a+q->n;i++){ int t=O[i]; const float*A=P+3*T[3*t],*B=P+3*T[3*t+1],*D=P+3*T[3*t+2]; float e1[3],e2[3],pv[3],tv[3],qv[3]; for(int k=0;k<3;k++){e1[k]=B[k]-A[k];e2[k]=D[k]-A[k];}
        pv[0]=d[1]*e2[2]-d[2]*e2[1];pv[1]=d[2]*e2[0]-d[0]*e2[2];pv[2]=d[0]*e2[1]-d[1]*e2[0]; float det=e1[0]*pv[0]+e1[1]*pv[1]+e1[2]*pv[2]; if(fabsf(det)<1e-12f)continue; float id=1/det; for(int k=0;k<3;k++)tv[k]=o[k]-A[k];
        float u=(tv[0]*pv[0]+tv[1]*pv[1]+tv[2]*pv[2])*id; if(u<0||u>1)continue; qv[0]=tv[1]*e1[2]-tv[2]*e1[1];qv[1]=tv[2]*e1[0]-tv[0]*e1[2];qv[2]=tv[0]*e1[1]-tv[1]*e1[0]; float v=(d[0]*qv[0]+d[1]*qv[1]+d[2]*qv[2])*id; if(v<0||u+v>1)continue;
        float tt=(e2[0]*qv[0]+e2[1]*qv[1]+e2[2]*qv[2])*id; if(tt>1e-4f&&tt<tmax) return 1; } }
    else { st[sp++]=q->a; st[sp++]=q->b; } } return 0; }
void ao(const float*pos,int nv,const int*tri,int nt,const float*vp,const float*vn,int m,int rays,float tmax,float eps,float*out){
  P=pos;T=tri; O=malloc(nt*sizeof(int)); C=malloc(nt*3*sizeof(float)); N=malloc((2*nt+8)*sizeof(Node)); nn=0; for(int i=0;i<nt;i++){O[i]=i; for(int k=0;k<3;k++)C[3*i+k]=(pos[3*tri[3*i]+k]+pos[3*tri[3*i+1]+k]+pos[3*tri[3*i+2]+k])/3;} build(0,nt);
  for(int i=0;i<m;i++){ const float*n=vn+3*i; float t[3],b[3]; float ax[3]={0,0,0}; if(fabsf(n[0])<.8f)ax[0]=1; else ax[1]=1; t[0]=n[1]*ax[2]-n[2]*ax[1];t[1]=n[2]*ax[0]-n[0]*ax[2];t[2]=n[0]*ax[1]-n[1]*ax[0]; float l=1/sqrtf(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]+1e-12f); for(int k=0;k<3;k++)t[k]*=l; b[0]=n[1]*t[2]-n[2]*t[1];b[1]=n[2]*t[0]-n[0]*t[2];b[2]=n[0]*t[1]-n[1]*t[0];
    float o[3]; for(int k=0;k<3;k++)o[k]=vp[3*i+k]+n[k]*eps; int h=0; for(int r=0;r<rays;r++){ float u=(r+.5f)/rays, ph=6.2831853f*fmodf(r*.61803399f+i*.7548776f,1.f); float sr=sqrtf(u), cz=sqrtf(1-u); float d[3]; for(int k=0;k<3;k++)d[k]=t[k]*sr*cosf(ph)+b[k]*sr*sinf(ph)+n[k]*cz; h+=hit(o,d,tmax); } out[i]=1.f-(float)h/rays; }
  free(O);free(C);free(N); }
