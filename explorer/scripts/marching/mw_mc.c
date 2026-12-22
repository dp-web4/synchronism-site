// Monte Carlo of the mW monatomic water model (Stillinger-Weber form; Molinero & Moore 2009).
// usage: mw_mc phase(ice|water) T nx ny nz eq nsnap gap seed out npt(0|1) rho0 hold(0|1) sx sy sz
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <stdint.h>
#define NM 2000
#define MX 80
static const double EPS=6.189,SIG=2.3925,AA=7.049556277,BB=0.6022245584,LAM=23.15,GAM=1.2,CA=1.8,KB=0.0019872041;
static double x[NM][3],xr[NM][3],L[3],RC,SKIN=1.0; static int N,nn[NM],nl[NM][MX],fz[NM];
static uint64_t s[2];
static double rnd(){uint64_t a=s[0],b=s[1];s[0]=b;a^=a<<23;s[1]=a^b^(a>>17)^(b>>26);return ((s[1]+b)>>11)*(1.0/9007199254740992.0);}
static inline void dv(const double*a,const double*b,double*d){for(int k=0;k<3;k++){d[k]=a[k]-b[k];d[k]-=L[k]*rint(d[k]/L[k]);}}
static void build(){double r2=(RC+SKIN)*(RC+SKIN),d[3];for(int i=0;i<N;i++){nn[i]=0;memcpy(xr[i],x[i],24);}
 for(int i=0;i<N;i++)for(int j=i+1;j<N;j++){dv(x[i],x[j],d);if(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]<r2){if(nn[i]>=MX||nn[j]>=MX){fprintf(stderr,"nl\n");exit(1);}nl[i][nn[i]++]=j;nl[j][nn[j]++]=i;}}}
typedef struct{double u[3],r,g;}V;
static int nb(int c,const double*xc,int skip,V*v,double*e2){int m=0;double d[3];for(int a=0;a<nn[c];a++){int j=nl[c][a];if(j==skip)continue;dv(x[j],xc,d);
 double r2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];if(r2>=RC*RC)continue;double r=sqrt(r2);v[m].r=r;for(int k=0;k<3;k++)v[m].u[k]=d[k]/r;v[m].g=exp(GAM*SIG/(r-RC));
 if(e2){double q=SIG/r,q4=q*q*q*q;*e2+=AA*EPS*(BB*q4-1)*exp(SIG/(r-RC));}m++;}return m;}
static inline double tri(const V*a,const V*b){double c=a->u[0]*b->u[0]+a->u[1]*b->u[1]+a->u[2]*b->u[2]+1.0/3;return LAM*EPS*c*c*a->g*b->g;}
static double ei(int i,const double*xi){V v[MX],w[MX];double e=0;int m=nb(i,xi,-1,v,&e);for(int a=0;a<m;a++)for(int b=a+1;b<m;b++)e+=tri(v+a,v+b);
 double d[3];for(int a=0;a<nn[i];a++){int j=nl[i][a];dv(xi,x[j],d);double r2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2];if(r2>=RC*RC)continue;V t;t.r=sqrt(r2);
  for(int k=0;k<3;k++)t.u[k]=d[k]/t.r;t.g=exp(GAM*SIG/(t.r-RC));int q=nb(j,x[j],i,w,0);for(int b=0;b<q;b++)e+=tri(&t,w+b);}return e;}
static double etot(){double e=0;V v[MX];for(int i=0;i<N;i++){double e2=0;int m=nb(i,x[i],-1,v,&e2);e+=0.5*e2;for(int a=0;a<m;a++)for(int b=a+1;b<m;b++)e+=tri(v+a,v+b);}return e;}
static double DX=0.25;static long acc,try_;
static void sweep(double beta){for(int t=0;t<N;t++){int i=(int)(rnd()*N);if(fz[i])continue;double y[3];for(int k=0;k<3;k++)y[k]=x[i][k]+DX*(2*rnd()-1);
 double d[3];dv(y,xr[i],d);if(d[0]*d[0]+d[1]*d[1]+d[2]*d[2]>0.25*SKIN*SKIN){build();dv(y,xr[i],d);}
 double de=ei(i,y)-ei(i,x[i]);try_++;if(de<=0||rnd()<exp(-beta*de)){memcpy(x[i],y,24);acc++;}}}
static double DV=0.004;
static void vol(double beta){double e0=etot(),f=exp((2*rnd()-1)*DV);static double b[NM][3];double l0[3];memcpy(b,x,sizeof b);memcpy(l0,L,24);
 for(int k=0;k<3;k++)L[k]*=f;for(int i=0;i<N;i++)for(int k=0;k<3;k++)x[i][k]*=f;build();double e1=etot();
 double a=-beta*(e1-e0)+3*(N+1)*log(f);if(!(a>=0||rnd()<exp(a))){memcpy(x,b,sizeof b);memcpy(L,l0,24);build();}}
static double rho(){return N*18.015/6.02214e23/(L[0]*L[1]*L[2]*1e-24);}
int main(int c,char**v){if(c<17){fprintf(stderr,"args\n");return 1;}int ice=!strcmp(v[1],"ice");double T=atof(v[2]);int n[3]={atoi(v[3]),atoi(v[4]),atoi(v[5])};
 long eq=atol(v[6]);int ns=atoi(v[7]),gap=atoi(v[8]);uint64_t sd=atol(v[9]);int npt=atoi(v[11]);double r0=atof(v[12]);int hold=atoi(v[13]);double sh[3]={atof(v[14]),atof(v[15]),atof(v[16])};
 s[0]=sd*0x9E3779B97F4A7C15ULL+1;s[1]=sd^0xD1B54A32D192ED03ULL;for(int i=0;i<50;i++)rnd();RC=CA*SIG;
 double d=pow(18.015/6.02214e23/r0*1e24*3*sqrt(3)/8,1./3); // bond length: volume per molecule = 8 d^3/(3 sqrt3)
 double a=d*sqrt(8./3),cc=a*sqrt(8./3),cell[3]={a,a*sqrt(3),cc};double b[8][3]={{0,0,0},{.5,.5,0},{0,1./3,.5},{.5,5./6,.5}};
 for(int i=0;i<4;i++){memcpy(b[i+4],b[i],24);b[i+4][2]+=3./8;}
 for(int k=0;k<3;k++)L[k]=n[k]*cell[k];
 for(int i=0;i<n[0];i++)for(int j=0;j<n[1];j++)for(int k=0;k<n[2];k++)for(int q=0;q<8;q++){x[N][0]=(i+b[q][0])*cell[0];x[N][1]=(j+b[q][1])*cell[1];x[N][2]=(k+b[q][2])*cell[2];N++;}
 build();double e=etot();fprintf(stderr,"N %d L %.3f %.3f %.3f E/N lattice %.4f kcal/mol (SW ground state -2 eps = %.4f)\n",N,L[0],L[1],L[2],e/N,-2*EPS);
 {double t0=etot();double y[3]={x[7][0]+.2,x[7][1]-.1,x[7][2]+.15};double de=ei(7,y)-ei(7,x[7]);double o[3];memcpy(o,x[7],24);memcpy(x[7],y,24);double t1=etot();memcpy(x[7],o,24);fprintf(stderr,"dE check %.8f %.8f\n",de,t1-t0);}
 double beta=1/(KB*T);
 if(!ice){double bh=1/(KB*600);for(int i=0;i<1500;i++)sweep(bh);for(int i=0;i<1500;i++)sweep(1/(KB*350));}
 for(long i=0;i<eq;i++){sweep(beta);if(npt&&i%2==0)vol(beta);}
 if(hold){for(int i=0;i<N;i++){double z=x[i][2]-L[2]*floor(x[i][2]/L[2]);if(z<11.0){fz[i]=1;for(int k=0;k<3;k++)x[i][k]+=sh[k];}}build();}
 FILE*f=fopen(v[10],"wb");double rs=0;acc=try_=0;for(int q=0;q<ns;q++){for(int i=0;i<gap;i++){sweep(beta);if(npt&&i%2==0)vol(beta);}
  fwrite(L,8,3,f);fwrite(x,8,3*N,f);rs+=rho();}fclose(f);
 printf("%s seed %s N %d rho %.4f E/N %.4f acc %.3f\n",v[1],v[9],N,rs/ns,etot()/N,(double)acc/try_);}
