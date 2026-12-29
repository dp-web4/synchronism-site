"""usage: arms.py shed A B NUDGE | ref | steady | water RE | free | noise SEED | scan RE | side"""
import sys; from flow import *
T=1142; TU=200; PB=[(120,XC+2*D)]; a=sys.argv[1]; out='/tmp/wp_'
def fit(v,t,w):
    M=np.c_[np.cos(w*t),np.sin(w*t),np.ones_like(t)]; c=np.linalg.lstsq(M,v,rcond=None)[0]
    return np.arctan2(-c[1],c[0])/(2*np.pi), np.hypot(c[0],c[1])
def base(Re):
    fl=rock(Re); fl.f=np.load(out+f'base{Re}.npy'); return fl
N=100*TU
if a=='ref':
    fl=base(100); r=fl.run(N+T,PB)[:,0]/UU; np.save(out+'ref.npy',r)
if a=='shed':
    A,B,nu=map(float,sys.argv[2:5]); res=[]
    for k in map(float,sys.argv[5].split(',')):
        fl=base(100); fl.run(int(k*T/8)+1); erase_rock(fl,A,B,nu); r=fl.run(N,PB)[:,0]/UU
        np.save(out+f'shed_{A}_{B}_{nu}_{k:g}.npy',r)
        print(a,A,B,nu,k,'late amp',r[-3*T:].max(),flush=True)
if a=='steady':
    fl=base(35); U0,V0=[q.copy() for q in macro(fl.f)[1:]]; s=np.s_[:, XC+D//2+1:XC+D//2+5*D]
    y=np.arange(NY); s=np.s_[(NY-1)//2-D:(NY-1)//2+D+1, XC+D//2+1:XC+D//2+5*D]
    for nu in (.01,-.01):
        fl=base(35); erase_rock(fl,-99,99,nu)
        for t in range(0,101,10):
            if t: fl.run(10*TU)
            _,u,v=macro(fl.f); print('steady nudge',nu,'t',t,'rms diff/U %.4f'%(np.sqrt(((u-U0)**2+(v-V0)**2)[s].mean())/UU),flush=True)
if a=='water':
    Re=int(sys.argv[2]); yc=120; gx,gy=np.meshgrid(np.arange(XC+D/2+1,XC+2.5*D,1.),np.arange(yc-D/2,yc+D/2+.1,1.))
    offs=[0] if Re==35 else [0,T//4,T//2,3*T//4]
    for o in offs:
        fl=base(Re)
        if o: fl.run(o)
        tx,ty=gx.ravel().copy(),gy.ravel().copy(); x0,y0=tx.copy(),ty.copy(); S=[]
        for t in range(0,51):
            if t: fl.run(TU,tr=(tx,ty))
            S.append(((tx>=XC+D/2)&(tx<=XC+2.5*D)&(abs(ty-yc)<=D/2)))
        S=np.array(S); sh=S.mean(1); print('water',Re,'offset',o,'share at 0,2,5,10,20,50:',sh[[0,2,5,10,20,50]].round(3),'mean stay(D/U, first 50)',sh.sum().round(1),flush=True)
        if Re==35:  # closed bubble: stream function from the axis >0 side
            U=fl.U; psi=np.cumsum(U[yc:,:],0)-.5*U[yc]-.5*U[yc:,:]; i=x0.round().astype(int); j=abs(y0-yc).round().astype(int)
            b=psi[j,i]<0; print('  points in closed bubble',b.sum(),'of',len(b),'still in box at 50:',S[50][b].mean(),'outside bubble:',S[50][~b].mean())
if a=='free':
    for Re in (100,):
        y,x=np.mgrid[:NY,:NX]; fl=Flow(np.zeros((NY,NX),int),np.full(NY,UU),UU*D/Re)
        for erased in (0,1):
            X=(x-XC)/D;Y=(y-120)/D;r2=X**2+Y**2; g=np.exp(.5*(1-r2))*UU*(1-erased)
            v=X*g+.01*UU*np.exp(-r2/2)*erased; fl.f=feq(np.ones_like(X),UU-Y*g,v)
            tx,ty=[q.ravel().copy() for q in np.meshgrid(np.arange(XC-20,XC+21,2.),np.arange(100,141,2.))]
            k=(tx-XC)**2+(ty-120)**2<=D*D; tx,ty=tx[k],ty[k]
            for t in range(0,19,3):
                if t: fl.run(3*TU,tr=(tx,ty))
                _,u,v=macro(fl.f); om=np.gradient(v,axis=1)-np.gradient(u,axis=0); q=om[60:181,20:-20]
                j,i=np.unravel_index(abs(q).argmax(),q.shape); cx,cy=i+20,j+60
                print('free erased',erased,'t',t,'peak spin %.4f'%(q.flat[abs(q).argmax()]*D/UU),'centre x/D %.2f'%((cx-XC)/D),'core water within 1D of centre %.3f'%(((tx-cx)**2+(ty-cy)**2<=D*D*1.05).mean()),flush=True)
if a=='noise':
    sd=int(sys.argv[2]); rg=np.random.default_rng(sd); n=200*TU; v=np.zeros(n); e=rg.standard_normal(n)*np.sqrt(2/TU)
    for i in range(1,n): v[i]=v[i-1]*(1-1/TU)+e[i]
    fl=base(100); r=fl.run(n,PB,vin=v*.05*UU)[:,0]/UU; np.save(out+f'noise_{sd}.npy',r); print('noise',sd,'done, gust rms/U',v.std()*.05)
h=16; HU=160; NYc=3*h+2; XS=4*h; NXc=XS+42*h
def chan(Re):
    y,x=np.mgrid[:NYc,:NXc]; s=(y==0)|(y==NYc-1)|((x<XS)&((y<=h)|(y>2*h)))
    e=(np.arange(NYc)-h-.5)/h; u=np.where((e>0)&(e<1),.4*e*(1-e),0); fl=Flow(s.astype(int),u,.1*h/Re)
    e=(np.arange(NYc)-.5)/(3*h); fl.f[:,XS:]=feq(np.ones((NYc,NXc-XS)),(np.clip(.4*e*(1-e)/3,0,1)[:,None]*np.ones(NXc-XS)),np.zeros((NYc,NXc-XS))); return fl
def side(fl,n=0):
    _,u,v=macro(fl.f); c=.5*(v[NYc//2-1]+v[NYc//2])/UU; k=np.s_[XS:XS+20*h]; return c[k][abs(c[k]).argmax()]
def erase_side(fl,x0,x1,nudge):
    y,x=np.mgrid[:NYc,:NXc]; X=(x-XS)/h;Y=(y-(NYc-1)/2)/h; m=smooth(X,x0,x1,.15)[...,None]
    fl.f=(1-m)*fl.f+m*.5*(fl.f+mirror(fl.f)); r,u,v=macro(fl.f)
    fl.f+=feq(r,u,v+nudge*UU*np.exp(-((X-1.5)**2+Y**2)/2)*(fl.solid==0))-feq(r,u,v)
if a=='scan':
    for Re in map(int,sys.argv[2].split(',')):
        fl=chan(Re); fl.run(60*HU); erase_side(fl,-99,99,.05); S=[]
        for t in range(8): fl.run(50*HU); S.append(side(fl))
        print('scan Re',Re,'side',np.round(S,5),flush=True); np.save(out+f'chan{Re}.npy',fl.f)
