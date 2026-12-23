// a mélység ugrásainak igazítása a kép valódi széleihez: a határ melletti képpontok színük alapján kerülnek a közeli vagy a távoli felülethez
#include <math.h>
#include <stdlib.h>
#include <string.h>
#include <stdint.h>
#define MIN(a,b) ((a)<(b)?(a):(b))
#define MAX(a,b) ((a)>(b)?(a):(b))
// L: log mélység h×w; I: Lab kép float 3×; band: a határtól ennyi képpontig dönt; R: mintavételi ablak
int igazit(const float*L,const float*I,int h,int w,int band,int R,float kusz,float lam,float*out){
  int8_t*lab=calloc((size_t)w*h,1); float*mnv=malloc(4*(size_t)w*h),*mxv=malloc(4*(size_t)w*h); int db=0; memcpy(out,L,4*(size_t)w*h);
  #pragma omp parallel for schedule(dynamic,16) reduction(+:db)
  for(int y=2;y<h-2;y++)for(int x=0;x<w;x++){ float mn=1e9f,mx=-1e9f; // gyors szűrés
      for(int dy=-band;dy<=band;dy++){int yy=y+dy; if(yy<0||yy>=h)continue; for(int dx=-band;dx<=band;dx++){ if(dx*dx+dy*dy>band*band+1)continue; float v=L[(size_t)yy*w+((x+dx+w)%w)]; if(v<mn)mn=v;if(v>mx)mx=v;}}
      if(mx-mn<kusz)continue; float t=.5f*(mn+mx),l0=L[(size_t)y*w+x];
      double sn=0,sf=0,mnc[3]={0},mfc[3]={0},vn=0,vf=0,dn=0,df=0; float hl=(mx-mn)*.35f;
      for(int pass=0;pass<2;pass++){ for(int dy=-R;dy<=R;dy++){int yy=y+dy; if(yy<0||yy>=h)continue; for(int dx=-R;dx<=R;dx++){ int d2=dx*dx+dy*dy; if(d2>R*R)continue; size_t k=(size_t)yy*w+((x+dx+w)%w); float v=L[k]; int ne=fabsf(v-mn)<hl,fa=fabsf(v-mx)<hl; if(!ne&&!fa)continue;
            // „mag”: a saját oldalán belül van (a szomszédai is azok) – a bizonytalan határsáv kisebb súllyal számít
            float vl=L[(size_t)yy*w+((x+dx-2+w)%w)],vr=L[(size_t)yy*w+((x+dx+2)%w)],vu=L[(size_t)MAX(yy-2,0)*w+((x+dx+w)%w)],vd=L[(size_t)MIN(yy+2,h-1)*w+((x+dx+w)%w)]; int s=v<t; int mag=((vl<t)==s)&&((vr<t)==s)&&((vu<t)==s)&&((vd<t)==s); double ww=exp(-d2/(double)(R*R)*1.6)*(mag?1:.12);
            const float*c=I+3*k; if(!pass){ if(ne){sn+=ww;for(int q=0;q<3;q++)mnc[q]+=ww*c[q];dn+=ww*v;}else{sf+=ww;for(int q=0;q<3;q++)mfc[q]+=ww*c[q];df+=ww*v;} }
            else { double e=0; const double*m=ne?mnc:mfc; for(int q=0;q<3;q++)e+=(c[q]-m[q])*(c[q]-m[q]); if(ne)vn+=ww*e; else vf+=ww*e; } } }
        if(!pass){ if(sn<.5||sf<.5)break; for(int q=0;q<3;q++){mnc[q]/=sn;mfc[q]/=sf;} dn/=sn;df/=sf; } }
      size_t k=(size_t)y*w+x; mnv[k]=dn;mxv[k]=df; if(sn<.5||sf<.5)continue; vn=vn/sn/3+16; vf=vf/sf/3+16; double sep=0,en=0,ef=0; const float*c=I+3*k; for(int q=0;q<3;q++){sep+=(mnc[q]-mfc[q])*(mnc[q]-mfc[q]);en+=(c[q]-mnc[q])*(c[q]-mnc[q]);ef+=(c[q]-mfc[q])*(c[q]-mfc[q]);}
      if(sep/(vn+vf)<1.6)continue; // a két oldal színe nem különbözik eléggé: marad az eredeti
      double E=(ef/vf-en/vn)/3+log(vf/vn); E+=(l0<t?lam:-lam); lab[k]=E>0?1:2; db++; }
  // zajszűrés: többségi szavazás 5×5
  int8_t*l2=malloc((size_t)w*h);
  for(int it=0;it<2;it++){ memcpy(l2,lab,(size_t)w*h);
    #pragma omp parallel for
    for(int y=2;y<h-2;y++)for(int x=0;x<w;x++){ size_t k=(size_t)y*w+x; if(!lab[k])continue; int a=0,b=0; float t=.5f*(mnv[k]+mxv[k]); for(int dy=-2;dy<=2;dy++)for(int dx=-2;dx<=2;dx++){ size_t q=(size_t)(y+dy)*w+((x+dx+w)%w); int v=lab[q]?lab[q]:(L[q]<t?1:2); if(v==1)a++;else b++; } l2[k]=a>=b?1:2; }
    memcpy(lab,l2,(size_t)w*h); }
  for(size_t k=0;k<(size_t)w*h;k++) if(lab[k]){ float t=.5f*(mnv[k]+mxv[k]); int s=L[k]<t?1:2; if(s!=lab[k]) out[k]=lab[k]==1?mnv[k]:mxv[k]; }
  free(lab);free(l2);free(mnv);free(mxv); return db; }
