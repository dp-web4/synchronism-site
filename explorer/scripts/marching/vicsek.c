// Vicsek model, many independent runs. usage: vicsek N L eta steps nrun seed out hold(0|1)
// hold=1: after steps, turn the birds in window A (x<L/4) by a random angle, keep those headings fixed, run `steps` more; writes angle, B heading before/after
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdint.h>
#include <string.h>
#define M 4200
static uint64_t s[2];static double rnd(){uint64_t a=s[0],b=s[1];s[0]=b;a^=a<<23;s[1]=a^b^(a>>17)^(b>>26);return ((s[1]+b)>>11)*(1.0/9007199254740992.0);}
static double x[M],y[M],t[M],t2[M],L,eta;static int N,h[M],nx[M],head[4096],G;
static void step(){memset(head,-1,sizeof head);for(int i=0;i<N;i++){int c=(int)(x[i]/L*G)%G+G*((int)(y[i]/L*G)%G);nx[i]=head[c];head[c]=i;}
 for(int i=0;i<N;i++){if(h[i]){t2[i]=t[i];continue;}int a=(int)(x[i]/L*G)%G,b=(int)(y[i]/L*G)%G;double S=0,C=0;
  for(int p=-1;p<2;p++)for(int q=-1;q<2;q++)for(int j=head[(a+p+G)%G+G*((b+q+G)%G)];j>=0;j=nx[j]){double dx=x[i]-x[j],dy=y[i]-y[j];dx-=L*rint(dx/L);dy-=L*rint(dy/L);if(dx*dx+dy*dy<1){S+=sin(t[j]);C+=cos(t[j]);}}
  t2[i]=atan2(S,C)+eta*M_PI*(2*rnd()-1);}
 for(int i=0;i<N;i++){t[i]=t2[i];if(h[i])continue;x[i]=fmod(x[i]+.5*cos(t[i])+L,L);y[i]=fmod(y[i]+.5*sin(t[i])+L,L);}}
static double hb(){double S=0,C=0;for(int i=0;i<N;i++)if(x[i]>=L/2&&x[i]<.75*L){S+=sin(t[i]);C+=cos(t[i]);}return atan2(S,C);}
int main(int c,char**v){N=atoi(v[1]);L=atof(v[2]);eta=atof(v[3]);int st=atoi(v[4]),nr=atoi(v[5]);uint64_t sd=atol(v[6]);int hold=atoi(v[8]);G=(int)L;
 s[0]=sd*0x9E3779B97F4A7C15ULL+1;s[1]=sd^0xD1B54A32D192ED03ULL;for(int i=0;i<50;i++)rnd();FILE*f=fopen(v[7],"wb");double P=0;
 for(int r=0;r<nr;r++){for(int i=0;i<N;i++){x[i]=L*rnd();y[i]=L*rnd();t[i]=2*M_PI*rnd();h[i]=0;}
  for(int k=0;k<st;k++)step();double S=0,C=0;for(int i=0;i<N;i++){S+=sin(t[i]);C+=cos(t[i]);}P+=hypot(S,C)/N;
  if(!hold){fwrite(x,8,N,f);fwrite(y,8,N,f);fwrite(t,8,N,f);}
  else{double a=1.5*(2*rnd()-1),o[3]={a,hb(),0};for(int i=0;i<N;i++)if(x[i]<L/4){h[i]=1;t[i]+=a;}for(int k=0;k<st;k++)step();o[2]=hb();fwrite(o,8,3,f);}}
 fclose(f);printf("N %d L %.0f eta %.2f hold %d polar order %.3f\n",N,L,eta,hold,P/nr);}
