/* Térfogati felhő kisütése (sugárkövetés, Perlin–Worley zaj, árnyékoló minták). Kimenet: 4 csatorna képpontonként (float):
   R: napfény, G: égi fény, B: ellenfényes perem (villám / nap hátulról), A: fedés */
#include <math.h>
#include <stdlib.h>
#include <stdint.h>
#include <string.h>
#define N 96
static float PW[N][N][N], DE[N][N][N];
static uint32_t h3(int x,int y,int z,int s){uint32_t n=x*374761393u+y*668265263u+z*2147483647u+s*1274126177u;n=(n^(n>>13))*1274126177u;n^=n>>16;return n*2654435761u;}
static float rf(uint32_t h){return (h>>8)/16777216.f;}
static float gr(int x,int y,int z,int p,int s,float fx,float fy,float fz){x=((x%p)+p)%p;y=((y%p)+p)%p;z=((z%p)+p)%p;uint32_t h=h3(x,y,z,s);float u=rf(h)*6.2831853f,v=rf(h*1664525u+1013904223u)*2-1,q=sqrtf(1-v*v);return (fx*cosf(u)+fy*sinf(u))*q+fz*v;}
static float fd(float t){return t*t*t*(t*(t*6-15)+10);}
static float perlin(float x,float y,float z,int p,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);float fx=x-X,fy=y-Y,fz=z-Z,u=fd(fx),v=fd(fy),w=fd(fz),r=0;for(int i=0;i<8;i++){int a=i&1,b=(i>>1)&1,c=i>>2;r+=gr(X+a,Y+b,Z+c,p,s,fx-a,fy-b,fz-c)*(a?u:1-u)*(b?v:1-v)*(c?w:1-w);}return r;}
static float worley(float x,float y,float z,int p,int s){int X=floorf(x),Y=floorf(y),Z=floorf(z);float m=9;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)for(int k=-1;k<2;k++){int a=((X+i)%p+p)%p,b=((Y+j)%p+p)%p,c=((Z+k)%p+p)%p;uint32_t h=h3(a,b,c,s);float dx=X+i+rf(h)-x,dy=Y+j+rf(h*22695477u+1)-y,dz=Z+k+rf(h*1103515245u+12345)-z,d=dx*dx+dy*dy+dz*dz;if(d<m)m=d;}return 1-fminf(1,sqrtf(m));}
static float rm(float v,float a,float b,float c,float d){return c+(v-a)/(b-a)*(d-c);}
static float cl(float v){return v<0?0:v>1?1:v;}
static void zajok(void){for(int z=0;z<N;z++)for(int y=0;y<N;y++)for(int x=0;x<N;x++){float u=(float)x/N,v=(float)y/N,w=(float)z/N,p=0,a=.5,f=4;for(int o=0;o<4;o++){p+=a*perlin(u*f,v*f,w*f,(int)f,o);f*=2;a*=.5;}p=cl(p*1.1f+.5f);float wo=worley(u*4,v*4,w*4,4,11)*.625f+worley(u*8,v*8,w*8,8,12)*.25f+worley(u*16,v*16,w*16,16,13)*.125f;PW[z][y][x]=cl(rm(p,0,1,wo*.9f,1));DE[z][y][x]=worley(u*6,v*6,w*6,6,21)*.6f+worley(u*12,v*12,w*12,12,22)*.28f+worley(u*24,v*24,w*24,24,23)*.12f;}}
static float mint(float (*T)[N][N],float x,float y,float z){x=(x-floorf(x))*N;y=(y-floorf(y))*N;z=(z-floorf(z))*N;int X=(int)x%N,Y=(int)y%N,Z=(int)z%N,A=(X+1)%N,B=(Y+1)%N,C=(Z+1)%N;float a=x-(int)x,b=y-(int)y,c=z-(int)z;return ((T[Z][Y][X]*(1-a)+T[Z][Y][A]*a)*(1-b)+(T[Z][B][X]*(1-a)+T[Z][B][A]*a)*b)*(1-c)+((T[C][Y][X]*(1-a)+T[C][Y][A]*a)*(1-b)+(T[C][B][X]*(1-a)+T[C][B][A]*a)*b)*c;}
typedef struct {float x,y,z,r,ry;} Gomb;
static Gomb G[16000];static int gn;static float ALAP,MAG,RONGY=0;
void rongy(float r){RONGY=r;}   /* mennyire cafatos a felhő alja */
/* a púpok uniója előre kiszámolt rácson */
static float *R3;static int RX,RY,RZ;static float RL,RH,RD,LEP=.065f;
static void racs(float szel,float mag,float zm){RL=szel*.5f+.5f;RH=mag*1.1f;RD=zm+.2f;RX=(int)(2*RL/LEP)+2;RY=(int)(RH/LEP)+2;RZ=(int)(2*RD/LEP)+2;R3=malloc(sizeof(float)*(size_t)RX*RY*RZ);for(size_t i=0;i<(size_t)RX*RY*RZ;i++)R3[i]=-1;for(int g=0;g<gn;g++){float R=1.75f;int x0=(G[g].x-G[g].r*R+RL)/LEP,x1=(G[g].x+G[g].r*R+RL)/LEP+1,y0=(G[g].y-G[g].ry*R)/LEP,y1=(G[g].y+G[g].ry*R)/LEP+1,z0=(G[g].z-G[g].r*R+RD)/LEP,z1=(G[g].z+G[g].r*R+RD)/LEP+1;if(x0<0)x0=0;if(y0<0)y0=0;if(z0<0)z0=0;if(x1>RX)x1=RX;if(y1>RY)y1=RY;if(z1>RZ)z1=RZ;for(int z=z0;z<z1;z++)for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++){float dx=(x*LEP-RL-G[g].x)/G[g].r,dy=(y*LEP-G[g].y)/G[g].ry,dz=(z*LEP-RD-G[g].z)/G[g].r,q=(1-sqrtf(dx*dx+dy*dy+dz*dz))*G[g].r;float *m=&R3[((size_t)z*RY+y)*RX+x];/* sima unió */float k=.16f,h=.5f+.5f*(q-*m)/k;h=h<0?0:h>1?1:h;*m=*m*(1-h)+q*h+k*h*(1-h);}}}
static float mez(float x,float y,float z){x=(x+RL)/LEP;y=y/LEP;z=(z+RD)/LEP;if(x<0||y<0||z<0||x>=RX-1||y>=RY-1||z>=RZ-1)return -1;int X=x,Y=y,Z=z;float a=x-X,b=y-Y,c=z-Z;float *m=&R3[((size_t)Z*RY+Y)*RX+X];int J=RX,K=RX*RY;return ((m[0]*(1-a)+m[1]*a)*(1-b)+(m[J]*(1-a)+m[J+1]*a)*b)*(1-c)+((m[K]*(1-a)+m[K+1]*a)*(1-b)+(m[K+J]*(1-a)+m[K+J+1]*a)*b)*c;}
/* alak: sok gömbölyű púp uniója, lapos alj; a felületét zaj marja */
static float suru(float x,float y,float z,int fin){float m=mez(x,y,z);if(m<-.42f)return 0;float p=mint(PW,x*.115f+.3f,y*.115f,z*.115f),ro=RONGY>0?RONGY*((mint(PW,x*.052f+.1f,.37f,z*.052f)-.55f)*2.4f+(mint(DE,x*.16f,y*.10f,z*.16f)-.5f)*1.1f):0,al=cl((y-ALAP+.22f*(p-.5f)*2+ro)/(.45f+RONGY*.55f));if(al<=0)return 0;float d=m+(p-.60f)*.95f;if(fin){float e=mint(DE,x*.30f,y*.30f,z*.30f),e2=mint(DE,x*.85f+.2f,y*.85f,z*.85f),h=cl((y-ALAP)/MAG*2.2f);float er=e*.66f+e2*.34f;er=h*(1-er)+(1-h)*er;d-=er*.42f;}else d-=.20f;return cl(d*4.2f+.12f)*al;}
static float hg(float c,float g){float q=1+g*g-2*g*c;return (1-g*g)/(4*3.14159f*q*sqrtf(q));}
void felho(float *ki,int W,int H,float szel,float mag,float alap,const float *gombok,int n,float ext,const float *nap,int lepes,uint32_t mag_){(void)mag_;static int kesz=0;if(!kesz){zajok();kesz=1;}gn=n;for(int i=0;i<n;i++){G[i].x=gombok[i*5];G[i].y=gombok[i*5+1];G[i].z=gombok[i*5+2];G[i].r=gombok[i*5+3];G[i].ry=gombok[i*5+4];}ALAP=alap;MAG=mag;float zm=0;for(int i=0;i<n;i++){float q=fabsf(G[i].z)+G[i].r*1.3f;if(q>zm)zm=q;}racs(szel,mag,zm);
  float hat[3]={-nap[0]*.4f,nap[1]*.7f,-.8f};float l=sqrtf(hat[0]*hat[0]+hat[1]*hat[1]+hat[2]*hat[2]);for(int k=0;k<3;k++)hat[k]/=l;
  #pragma omp parallel for schedule(dynamic,4)
  for(int j=0;j<H;j++)for(int i=0;i<W;i++){float x=((i+.5f)/W-.5f)*szel,y=(1-(j+.5f)/H)*mag*1.04f,T=1,R=0,E=0,B=0,dz=2*zm/lepes,ofs=rf(h3(i,j,7,3));float cx=nap[2]*1.0f;float ph=hg(cx,.55f)*.55f+hg(cx,-.25f)*.45f;
    for(int k=0;k<lepes&&T>.004f;k++){float z=zm-(k+ofs)*dz;float d=suru(x,y,z,1);if(d<=.001f)continue;float s=d*ext*dz;float o1=0,st=.22f,q=st*.5f;for(int m=0;m<9;m++){o1+=suru(x+nap[0]*q,y+nap[1]*q,z+nap[2]*q,m<3)*st;q+=st;st*=1.45f;q+=st*.2f;}o1*=ext;float o2=0;st=.3f;q=.2f;for(int m=0;m<6;m++){o2+=suru(x+hat[0]*q,y+hat[1]*q,z+hat[2]*q,0)*st;q+=st;st*=1.6f;}o2*=ext;float o3=0;st=.4f;q=.3f;for(int m=0;m<4;m++){o3+=suru(x,y+q,z,0)*st;q+=st;st*=1.7f;}o3*=ext;
      float a=1,b=1,c=1,L=0;for(int o=0;o<4;o++){L+=b*expf(-o1*a)*(o?.0796f*(1+.3f*c):ph);a*=.36f;b*=.46f;c*=.5f;}float por=1-expf(-o1*2-.25f);L*=.45f+.75f*por;float al=1-expf(-s);R+=T*al*L*9.5f;E+=T*al*(.30f+.70f*expf(-o3*.32f))*(.55f+.45f*cl((y-ALAP)/MAG*1.6f));B+=T*al*(expf(-o2*.9f)*.8f+expf(-o2*.25f)*.25f);T*=1-al;}
    float A=1-T;float *p=ki+(j*W+i)*4;p[0]=A>1e-4?R/A:0;p[1]=A>1e-4?E/A:0;p[2]=A>1e-4?B/A:0;p[3]=A;}free(R3);}
