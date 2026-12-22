"""Exact quantum cases: BCS vs Fermi sea (two distant sites), and stabiliser states."""
import numpy as np, json
from scipy.optimize import fsolve
out={}
# --- attractive Hubbard mean field, cubic lattice, t=1, U=4, density 0.5
n0,U,M=0.5,4.0,48; k=2*np.pi*(np.arange(M)+.5)/M; c=np.cos(k)
e=(-2*(c[:,None,None]+c[None,:,None]+c[None,None,:]))
def eq(p):
    mu,D=p; E=np.sqrt((e-mu)**2+D*D); return [np.mean(1-(e-mu)/E)-n0, U*np.mean(1/(2*E))-1]
mu,D=fsolve(eq,[-4.,1.]); E=np.sqrt((e-mu)**2+D*D); F=np.mean(D/(2*E)); nk=.5*(1-(e-mu)/E)
S=lambda w:-sum(z*np.log(z) for z in np.ravel(w) if z>1e-15)
def ent(rho): return S(np.linalg.eigvalsh(rho))
v=n0/2
def site(phi,F):  # basis 0,up,dn,updn : Gaussian state with <n>=v per spin, <c_dn c_up>=F e^{i phi}
    d=v*v+F*F; r=np.diag([1-2*v+d,v-d,v-d,d]).astype(complex); r[3,0]=F*np.exp(1j*phi); r[0,3]=np.conj(r[3,0]); return r
ph=2*np.pi*np.arange(16)/16; r1=sum(site(p,F) for p in ph)/16; r2=sum(np.kron(site(p,F),site(p,F)) for p in ph)/16
Ibcs=2*ent(r1)-ent(r2); one=site(0,F); Ifix=2*ent(one)-ent(np.kron(one,one))
def gauss2(g): # free fermions, two sites, one-body matrix [[v,g],[g,v]] per spin
    h=lambda z:-z*np.log(z)-(1-z)*np.log(1-z); return 2*(2*h(v)-h(v+g)-h(v-g))
mu0=np.sort(e.ravel())[int(v*e.size)]; occ=(e<mu0); r=np.arange(1,21); g=[np.mean(occ*np.cos(k*z)[:,None,None]) for z in r]; Ifs=[gauss2(z) for z in g]
gb=[np.mean(nk*np.cos(k*z)[:,None,None]) for z in r]; Fr=[np.mean(D/(2*E)*np.cos(k*z)[:,None,None]) for z in r]
out["bcs"]=dict(mu=mu,Delta=D,F=F,I_far=Ibcs,I_fixed_phase=Ifix,density=n0,finite_r_normal_corr_at_20=gb[-1],pair_amp_at_20=Fr[-1])
out["fermi_sea"]=dict(density=n0,I_r={int(a):float(b) for a,b in zip(r,Ifs)},max_I_15_20=max(Ifs[14:]),ratio=max(Ifs[14:])/Ibcs)
# --- stabilisers over GF(2): S(R) = |R| - (rank deficiency) = rank(G restricted to R) - |R| for pure states
def rank(m):
    m=m.copy()%2; r=0
    for c in range(m.shape[1]):
        p=np.nonzero(m[r:,c])[0]
        if len(p)==0: continue
        p=p[0]+r; m[[r,p]]=m[[p,r]]; o=np.nonzero(m[:,c])[0]; o=o[o!=r]; m[o]^=m[r]; r+=1
        if r==len(m): break
    return r
def ent2(G,R):
    n=G.shape[1]//2; R=sorted(R); return rank(G[:,R+[q+n for q in R]])-len(R)
Lx=10; nq=2*Lx*Lx; h=lambda i,j:2*((i%Lx)*Lx+j%Lx); w=lambda i,j:h(i,j)+1  # h: edge (i,j)-(i+1,j); w: (i,j)-(i,j+1)
G=[]
for i in range(Lx):
    for j in range(Lx):
        a=np.zeros(2*nq,np.uint8); a[[h(i,j),h(i-1,j),w(i,j),w(i,j-1)]]=1; b=np.zeros(2*nq,np.uint8); b[[nq+h(i,j),nq+w(i,j),nq+h(i,j+1),nq+w(i+1,j)]]=1; G+=[a,b]
for f in (lambda t:h(t,0),lambda t:w(0,t)):
    a=np.zeros(2*nq,np.uint8); a[[nq+f(t) for t in range(Lx)]]=1; G.append(a)
toric=np.array(G); assert rank(toric)==nq
g=np.zeros((nq,2*nq),np.uint8); g[0,:nq]=1
for q in range(1,nq): g[q,nq+q-1]=g[q,nq+q]=1
ghz=g; prod=np.hstack([np.zeros((nq,nq),np.uint8),np.eye(nq,dtype=np.uint8)])
cells=lambda I,J:{f(i,j) for i in I for j in J for f in (h,w)}
d1,d2=cells(range(0,3),range(0,3)),cells(range(5,8),range(5,8)); s1,s2=cells(range(0,2),range(Lx)),cells(range(5,7),range(Lx))
hole=cells(range(3,5),range(3,5)); full=cells(range(1,7),range(1,7)); ann=full-hole
top=cells(range(1,7),range(5,7))&ann; bot=cells(range(1,7),range(1,3))&ann; mid=ann-top-bot
for nm,G in (("toric",toric),("ghz",ghz),("product",prod)):
    s=lambda R:ent2(G,R); out[nm]=dict(I_far_discs=s(d1)+s(d2)-s(d1|d2),I_far_rings=s(s1)+s(s2)-s(s1|s2),CMI_annulus=s(top|mid)+s(mid|bot)-s(mid)-s(ann))
out={k:{a:(b if isinstance(b,dict) else float(b)) for a,b in v.items()} for k,v in out.items()}
json.dump(out,open("scripts/marching/quantum_output.json","w"),indent=1); print(json.dumps(out,indent=1))
