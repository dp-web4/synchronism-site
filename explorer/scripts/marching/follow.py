import numpy as np, sys, json, os
O="/tmp/march1222/"; out={}
def slope(s,d,rng=np.random.default_rng(0)):   # s,d: (runs,comp); bootstrap over runs
    f=lambda i:(s[i]*d[i]).sum()/(s[i]**2).sum(); n=len(s)
    return float(f(np.arange(n))),[float(z) for z in np.percentile([f(rng.integers(0,n,n)) for _ in range(2000)],[2.5,97.5])]
for k in ("flock","crowd"):
    r=np.concatenate([np.fromfile(f"{O}h{k}_{s}.bin").reshape(-1,3) for s in (21,22,23)]); w=lambda a:(a+np.pi)%(2*np.pi)-np.pi
    m,ci=slope(r[:,:1],w(r[:,2]-r[:,1])[:,None]); out[k]=dict(follow=m,ci95=ci,runs=len(r))
jobs=np.random.default_rng(1222); N=720
for ph in ("ice","water"):
    S=[];D=[]
    for s in range(100,124):
        a=jobs.uniform(-.6,.6,3); fn=f"{O}f{ph}_{s}.bin"
        if not os.path.exists(fn): continue
        a=np.round(a,4); raw=np.fromfile(fn).reshape(-1,3+3*N); L=raw[0,:3]; X=raw[:,3:].reshape(-1,N,3)
        n=np.array([5,3,6]); c=L/n
        G=2*np.pi*np.array([[1,1,0],[1,-1,0],[0,2,0],[0,0,2],[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[0,2,1],[0,2,-1]])/c   # strong ice reflections
        b=np.array([[0,0,0],[.5,.5,0],[0,1/3,.5],[.5,5/6,.5]]); b=np.vstack([b,b+[0,0,3/8]])*c; F0=np.exp(1j*b@G.T).sum(0)
        d=[]
        for x in X:
            z=x[:,2]%L[2]; m=(z>L[2]/2)&(z<L[2]/2+11); d.append(np.exp(1j*x[m]@G.T).sum(0)*np.conj(F0))
        d=np.array(d); 
        def disp(v): return np.linalg.lstsq(G,np.angle(v),rcond=None)[0]
        S.append(a); D.append([disp(d[i:i+5].sum(0)) for i in range(0,20,5)])
    if S:
        S=np.array(S);D=np.array(D); out[ph]=dict(runs=len(S),by_time=[slope(S,D[:,i]) for i in range(4)],late=slope(S,D[:,2:].mean(1)))
json.dump(out,open("scripts/marching/follow_output.json","w"),indent=1); print(json.dumps(out,indent=1))
