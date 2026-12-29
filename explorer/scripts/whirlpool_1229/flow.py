import numpy as np, ctypes, os
_d=os.path.dirname(os.path.abspath(__file__)); L=ctypes.CDLL(_d+'/liblbm.so')
P=ctypes.POINTER(ctypes.c_double); I=ctypes.POINTER(ctypes.c_int)
CX=np.array([0,1,0,-1,0,1,-1,-1,1]);CY=np.array([0,0,1,0,-1,1,1,-1,-1])
W=np.array([4/9]+[1/9]*4+[1/36]*4); FLIP=[0,1,4,3,2,8,7,6,5]
def feq(r,u,v):
    c=CX*u[...,None]+CY*v[...,None]
    return W*np.asarray(r)[...,None]*(1+3*c+4.5*c*c-1.5*(u*u+v*v)[...,None])
def macro(f):
    r=f.sum(-1); return r,(f*CX).sum(-1)/r,(f*CY).sum(-1)/r
def mirror(f): return f[::-1][...,FLIP]
class Flow:
    def __init__(s,solid,uin,nu):
        s.solid=np.ascontiguousarray(solid,np.int32); s.ny,s.nx=solid.shape
        s.uin=np.ascontiguousarray(uin,float); s.nu=nu
        u=np.where(solid,0,uin[:,None]*np.ones(s.nx)); s.f=feq(np.ones_like(u),u,0*u)
        s.U=np.zeros((s.ny,s.nx)); s.V=np.zeros((s.ny,s.nx))
    def run(s,n,probes=(),tr=None,vin=None):
        n=int(n); vin=np.zeros(n) if vin is None else np.ascontiguousarray(vin,float)
        pi=np.array([j*s.nx+i for j,i in probes] or [0],np.int32); rec=np.zeros((n,max(len(probes),1)))
        tx,ty=(np.zeros(1),np.zeros(1)) if tr is None else tr
        s.f=np.ascontiguousarray(s.f)
        L.run(s.f.ctypes.data_as(P),s.solid.ctypes.data_as(I),s.nx,s.ny,ctypes.c_double(s.nu),
          s.uin.ctypes.data_as(P),vin.ctypes.data_as(P),n,s.U.ctypes.data_as(P),s.V.ctypes.data_as(P),
          len(probes),pi.ctypes.data_as(I),rec.ctypes.data_as(P),0 if tr is None else len(tx),
          tx.ctypes.data_as(P),ty.ctypes.data_as(P))
        return rec
def smooth(x,a,b,w):
    "1 for a<x<b, tanh edges of width w"
    return .5*(np.tanh((x-a)/w)-np.tanh((x-b)/w))
D=20; UU=0.1; XC=120; NX=520; NY=241
def rock(Re):
    y,x=np.mgrid[:NY,:NX]; yc=(NY-1)/2
    solid=((x-XC)**2+(y-yc)**2<=(D/2)**2).astype(int)
    return Flow(solid,np.full(NY,UU),UU*D/Re)
def erase_rock(fl,a,b,nudge):
    """uniform stream for a<x/D<b (measured from cylinder centre), plus sideways puff"""
    y,x=np.mgrid[:NY,:NX]; X=(x-XC)/D; Y=(y-(NY-1)/2)/D
    m=smooth(X,a,b,.15); r,u,v=macro(fl.f)
    un=(1-m)*u+m*UU; vn=(1-m)*v+nudge*UU*np.exp(-((X-1.5)**2+Y**2)/2)
    rn=(1-m)*r+m
    g=fl.f+feq(rn,un,vn)-feq(r,u,v); full=feq(rn,un,vn)
    fl.f=np.where((m>.5)[...,None],full,g); fl.f[fl.solid==1]=W
