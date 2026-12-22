"""One estimator for all classical systems. No order parameter is chosen anywhere."""
import numpy as np, itertools, sys, json
from concurrent.futures import ProcessPoolExecutor
O="/tmp/march1222/"
def qgrid(d,Lw,rho):
    m=min(Lw*rho**(1/d),6); k=int(m)
    g=[n for n in itertools.product(range(-k,k+1),repeat=d) if 0<sum(a*a for a in n)<=m*m and n>tuple([0]*d)]
    return 2*np.pi*np.array(g)/Lw
def feats(x,u,o,Lw,L,q,ref):
    d=(x-o)%L; m=(d<Lw).all(1); p=d[m]+(o-ref)
    ph=p@q.T; s=1/np.sqrt(max(m.sum(),1))
    f=[[m.sum()],np.cos(ph).sum(0)*s,np.sin(ph).sum(0)*s]
    if u is not None: f.append(u[m].mean(0) if m.any() else np.zeros(u.shape[1]))
    return np.concatenate(f)
def rcca(A,B,g,seed=0,ridge=0.05,k=6):
    """fit on groups in the first 2/3, score on the rest"""
    ug=np.unique(g); tr=np.isin(g,ug[:len(ug)*2//3]); te=~tr
    def prep(Z):
        m,s=Z[tr].mean(0),Z[tr].std(0)+1e-9; return (Z-m)/s
    A,B=prep(A),prep(B); n=tr.sum()
    def wh(Z):
        C=Z[tr].T@Z[tr]/n; w,V=np.linalg.eigh(C+ridge*np.eye(len(C))); return V/np.sqrt(w)@V.T
    Wa,Wb=wh(A),wh(B); U,s,Vt=np.linalg.svd(Wa@(A[tr].T@B[tr]/n)@Wb)
    a=A@Wa@U[:,:k]; b=B@Wb@Vt[:k].T
    r=np.array([np.corrcoef(a[te,i],b[te,i])[0,1] for i in range(k)])
    rng=np.random.default_rng(seed); gt=np.unique(g[te]); null=[]
    idx={h:np.where(te&(g==h))[0] for h in gt}
    for _ in range(200):                       # shuffle whole groups of B
        p=rng.permutation(gt); ia=np.concatenate([idx[h][:len(idx[j])] for h,j in zip(gt,p)]); ib=np.concatenate([idx[j][:len(idx[h])] for h,j in zip(gt,p)])
        null.append(np.corrcoef(a[ia,0],b[ib,0])[0,1])
    return r,np.percentile(null,[2.5,97.5]),(float(-.5*np.log(1-np.clip(r,0,.9999)**2).sum()))
def mw(job):
    ph,s,pinned=job; raw=np.fromfile(f"{O}{ph}_{s}.bin").reshape(-1,3+3*720); rng=np.random.default_rng(s)
    L0=raw[:,:3].mean(0); rho=720/L0.prod(); q=qgrid(3,10.,rho); org=np.random.default_rng(5).uniform(0,1,(40,3))*L0
    A,B,G=[],[],[]; X=raw[:,3:].reshape(-1,720,3)/raw[:,None,:3]*L0; X=X-X.mean(1,keepdims=True)+X[0].mean(0)
    for t,x in enumerate(X):
        for o in org:
            if not pinned: o=rng.uniform(0,1,3)*L0
            o2=o+[0,0,L0[2]/2]; r=np.zeros(3) if pinned else o
            A.append(feats(x,None,o,10.,L0,q,r)); B.append(feats(x,None,o2,10.,L0,q,r+[0,0,L0[2]/2] if not pinned else r)); G.append(t)
    A,B=np.array(A),np.array(B)
    if pinned:
        for Z in (A,B):
            Z.shape=(len(X),40,-1); Z-=Z.mean(0,keepdims=True); 
        A=A.reshape(len(X)*40,-1); B=B.reshape(len(X)*40,-1)
    return A,B,np.array(G)//5+1000*s,rho*18.015/0.602214
def swarm(job):
    kind,s=job; rng=np.random.default_rng(s); L=np.array([32.,32.]); A,B,G=[],[],[]
    if kind=="train":
        N=4096; runs=[]
        for r in range(200):
            x=rng.uniform(0,32,(N,2)); a=rng.uniform(0,2*np.pi); u=np.array([np.cos(a),np.sin(a)])+.3*rng.normal(size=(N,2)); runs.append((x,u))
    else:
        N=1024 if kind=="flock" else 4096; raw=np.fromfile(f"{O}{kind}_{s}.bin").reshape(-1,3,N)
        runs=[(np.stack([r[0],r[1]],1),np.stack([np.cos(r[2]),np.sin(r[2])],1)) for r in raw]
    q=qgrid(2,8.,N/1024)
    for t,(x,u) in enumerate(runs):
        for _ in range(8):
            o=rng.uniform(0,32,2); o2=o+[16,0]; A.append(feats(x,u,o,8.,L,q,o)); B.append(feats(x,u,o2,8.,L,q,o2)); G.append(1000*s+t)
    return np.array(A),np.array(B),np.array(G),N/1024
if __name__=="__main__":
    J={"ice":(mw,[("ice",s,0) for s in range(1,7)]),"water":(mw,[("water",s,0) for s in range(1,7)]),
       "ice pinned":(mw,[("ice",s,1) for s in range(1,7)]),"flock":(swarm,[("flock",s) for s in range(1,7)]),
       "crowd":(swarm,[("crowd",s) for s in range(1,7)]),"train":(swarm,[("train",s) for s in range(1,7)])}
    J={k:J[k] for k in sys.argv[2:]} if len(sys.argv)>2 else J
    out={}
    with ProcessPoolExecutor(int(sys.argv[1]) if len(sys.argv)>1 else 6) as ex:
        for k,(f,jobs) in J.items():
            R=list(ex.map(f,jobs)); A,B,G=(np.concatenate([r[i] for r in R]) for i in range(3)); r,nl,I=rcca(A,B,G)
            out[k]=dict(density=float(np.mean([z[3] for z in R])),rho1=float(r[0]),rhos=[float(z) for z in r],null95=[float(z) for z in nl],J_nats=I,nfeat=A.shape[1],nsamp=len(A))
            print(f"{k:11s} density {out[k]['density']:.4f}  rho1 {r[0]:+.3f}  null95 [{nl[0]:+.3f},{nl[1]:+.3f}]  rhos {np.round(r,2)}  J {I:.2f}  feat {A.shape[1]} n {len(A)}",flush=True)
    for k in out: json.dump(out[k],open(f"scripts/marching/ifar_{k.replace(chr(32),chr(95))}.json","w"),indent=1)
