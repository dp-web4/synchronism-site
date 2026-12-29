"""Near-rock erasure (-1D..3D) with all samples, coarse and fine, and the no-nudge set."""
import os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'analyse_timing.py')).read().split('for A,B,n in')[0]; exec(src)
for n in ('0.01','0.0'):
    P=[]
    for k in sorted([0,.25,.5,.75,1,2,3,3.25,3.5,3.75,4,5,6,7]):
        f=f'/tmp/wp_shed_-1.0_3.0_{n}_{k:g}.npy'
        if not os.path.exists(f): continue
        v=np.load(f); tt=np.arange(len(v))+int(k*T/8)+1; s=slice(-4*T,None); m=t>=len(r)-4*T
        P.append((k/8,(k/8+wrap(fit(v[s],tt[s],w)[0]-fit(r[m],t[m],w)[0]))%1))
    if not P: continue
    o,q=np.array(P).T; print('nudge',n); print(' old',o.round(3)); print(' new',q.round(3))
    if n=='0.0': o=np.r_[o,o+.5]; q=np.r_[q,(q+.5)%1]; print(' second half filled in by mirror symmetry')
    if o[0]==0 and len(o)>=8: d=wrap(np.diff(np.append(q,q[0]))); print(' steps',d.round(2),'winding %.2f'%d.sum(),'largest step %.2f'%abs(d).max())
