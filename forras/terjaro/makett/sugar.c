// háromszögek távolsága egy panorámakép minden sugara mentén (a legközelebbi találat)
// gcc -O3 -march=native -ffast-math -shared -fPIC -o libsugar.so sugar.c -lm
#include <math.h>
#include <stdlib.h>
#include <string.h>
void sugar(const double*T,int n,int W,int H,float*D,int*ix){
  const double P2=6.283185307179586; double*cu=malloc(W*sizeof(double)),*su=malloc(W*sizeof(double)); for(int i=0;i<W;i++){double a=P2*(i+.5)/W;cu[i]=cos(a);su[i]=sin(a);}
  for(int t=0;t<n;t++){ const double*q=T+9*t; double e1[3],e2[3],nn[3]; for(int k=0;k<3;k++){e1[k]=q[3+k]-q[k];e2[k]=q[6+k]-q[k];} nn[0]=e1[1]*e2[2]-e1[2]*e2[1];nn[1]=e1[2]*e2[0]-e1[0]*e2[2];nn[2]=e1[0]*e2[1]-e1[1]*e2[0]; double c0=nn[0]*q[0]+nn[1]*q[1]+nn[2]*q[2]; if(fabs(c0)<1e-9)continue;
    // u-tartomány: a csúcsok iránya kicsomagolva; ha a függőleges tengely benne van, a teljes kör
    double a0=atan2(q[2],q[0]),a1=atan2(q[5],q[3]),a2=atan2(q[8],q[6]); double w1=a1-a0,w2=a2-a1,w3=a0-a2; w1-=P2*round(w1/P2);w2-=P2*round(w2/P2);w3-=P2*round(w3/P2); int teli=fabs(w1+w2+w3)>1.; double lo=fmin(0,fmin(w1,w1+w2)),hi=fmax(0,fmax(w1,w1+w2)); int i0,i1; if(teli){i0=0;i1=W-1;}else{i0=(int)floor((a0+lo)/P2*W-1.5);i1=(int)ceil((a0+hi)/P2*W+.5);} if(i1-i0>=W){i0=0;i1=W-1;}
    double inv2=1./(nn[0]*nn[0]+nn[1]*nn[1]+nn[2]*nn[2]);
    // v-tartomány durván: a csúcsok és az élek mentén
    double vl=10,vh=-10; for(int e=0;e<3;e++){const double*A=q+3*e,*B=q+3*((e+1)%3);for(int s=0;s<=16;s++){double f=s/16.,x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f,z=A[2]+(B[2]-A[2])*f,v=atan2(y,sqrt(x*x+z*z));if(v<vl)vl=v;if(v>vh)vh=v;}} if(teli){ if(q[1]+q[4]+q[7]>0)vh=1.5708;else vl=-1.5708; } vl-=.04;vh+=.04;
    int j0=(int)floor((.5-vh/3.141592653589793)*H-1),j1=(int)ceil((.5-vl/3.141592653589793)*H+1); if(j0<0)j0=0; if(j1>H-1)j1=H-1;
    for(int j=j0;j<=j1;j++){ double v=(.5-(j+.5)/H)*3.141592653589793,cv=cos(v),sv=sin(v); for(int i=i0;i<=i1;i++){ int k=((i%W)+W)%W; double d0=cu[k]*cv,d1=sv,d2=su[k]*cv,den=nn[0]*d0+nn[1]*d1+nn[2]*d2; if(fabs(den)<1e-12)continue; double r=c0/den; if(r<.02||r>=D[j*W+k])continue; double x=d0*r-q[0],y=d1*r-q[1],z=d2*r-q[2];
        double b1=((y*e2[2]-z*e2[1])*nn[0]+(z*e2[0]-x*e2[2])*nn[1]+(x*e2[1]-y*e2[0])*nn[2])*inv2,b2=((e1[1]*z-e1[2]*y)*nn[0]+(e1[2]*x-e1[0]*z)*nn[1]+(e1[0]*y-e1[1]*x)*nn[2])*inv2; if(b1<-1e-6||b2<-1e-6||b1+b2>1+1e-6)continue; D[j*W+k]=(float)r; if(ix)ix[j*W+k]=t; } } }
  free(cu);free(su);
}
