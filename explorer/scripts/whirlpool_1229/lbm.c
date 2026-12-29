// D2Q9 two-relaxation-time lattice Boltzmann. Pull scheme, half-way bounce-back.
// Left: velocity inlet, right: rho=1 outlet, both by non-equilibrium extrapolation.
#include <stdlib.h>
#include <string.h>
static const int cx[9]={0,1,0,-1,0,1,-1,-1,1}, cy[9]={0,0,1,0,-1,1,1,-1,-1};
static const int op[9]={0,3,4,1,2,7,8,5,6};
static const double w[9]={4./9,1./9,1./9,1./9,1./9,1./36,1./36,1./36,1./36};
static inline double feq(int q,double r,double u,double v){
  double c=cx[q]*u+cy[q]*v; return w[q]*r*(1+3*c+4.5*c*c-1.5*(u*u+v*v)); }
static double interp(const double*a,int nx,int ny,double x,double y,int per){
  int i=(int)x; double fx=x-i; int j=(int)(y+ny)-ny; double fy=y-j;
  if(i<0){i=0;fx=0;} if(i>nx-2){i=nx-2;fx=1;}
  int j0,j1;
  if(per){ j0=((j%ny)+ny)%ny; j1=(j0+1)%ny; }
  else { if(j<0){j=0;fy=0;} if(j>ny-2){j=ny-2;fy=1;} j0=j;j1=j+1; }
  return (1-fy)*((1-fx)*a[j0*nx+i]+fx*a[j0*nx+i+1])+fy*((1-fx)*a[j1*nx+i]+fx*a[j1*nx+i+1]);
}
// f: [ny*nx*9]; solid: [ny*nx]; uin: [ny]; vin: [nsteps]; probes recorded each step
void run(double*f,const int*solid,int nx,int ny,double nu,const double*uin,const double*vin,
         int nsteps,double*U,double*V,int np,const int*pi,double*rec,int nt,double*tx,double*ty){
  double tp=3*nu+0.5, op_=1/tp, tm=0.1875/(tp-0.5)+0.5, om_=1/tm;
  double*g=malloc(sizeof(double)*9*nx*(size_t)ny);
  for(int s=0;s<nsteps;s++){
    #pragma omp parallel for schedule(static)
    for(int j=0;j<ny;j++)for(int i=0;i<nx;i++){
      int k=j*nx+i; if(solid[k]){U[k]=V[k]=0;continue;}
      double*p=f+9*k; double r=0,u=0,v=0;
      for(int q=0;q<9;q++){r+=p[q];u+=cx[q]*p[q];v+=cy[q]*p[q];}
      u/=r;v/=r;U[k]=u;V[k]=v;
      double e[9]; for(int q=0;q<9;q++)e[q]=feq(q,r,u,v);
      for(int q=0;q<9;q++){int o=op[q];
        double fp=.5*(p[q]+p[o]),fm=.5*(p[q]-p[o]),ep=.5*(e[q]+e[o]),em=.5*(e[q]-e[o]);
        g[9*k+q]=p[q]-op_*(fp-ep)-om_*(fm-em);}
    }
    #pragma omp parallel for schedule(static)
    for(int j=0;j<ny;j++)for(int i=1;i<nx-1;i++){
      int k=j*nx+i; if(solid[k])continue;
      for(int q=0;q<9;q++){int jj=(j-cy[q]+ny)%ny,ii=i-cx[q],m=jj*nx+ii;
        f[9*k+q]=solid[m]?g[9*k+op[q]]:g[9*m+q];}
    }
    for(int j=0;j<ny;j++)for(int side=0;side<2;side++){
      int i=side?nx-1:0,n=side?nx-2:1,k=j*nx+i,m=j*nx+n; if(solid[k])continue;
      double*p=f+9*m,r=0,u=0,v=0;
      for(int q=0;q<9;q++){r+=p[q];u+=cx[q]*p[q];v+=cy[q]*p[q];} u/=r;v/=r;
      double R=side?1.0:r,uu=side?u:uin[j],vv=side?v:vin[s];
      for(int q=0;q<9;q++)f[9*k+q]=feq(q,R,uu,vv)+p[q]-feq(q,r,u,v);
    }
    for(int a=0;a<np;a++)rec[(size_t)s*np+a]=V[pi[a]];
    for(int a=0;a<nt;a++){
      double x=tx[a],y=ty[a]; if(x>nx-3||x<1)continue;
      double u=interp(U,nx,ny,x,y,1),v=interp(V,nx,ny,x,y,1);
      double xm=x+.5*u,ym=y+.5*v;
      tx[a]=x+interp(U,nx,ny,xm,ym,1); ty[a]=y+interp(V,nx,ny,xm,ym,1);
    }
  }
  free(g);
}
