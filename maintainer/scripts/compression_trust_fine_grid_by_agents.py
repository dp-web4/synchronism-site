"""Is there a floor before the rise when there are more agents?  (2026-12-23)

Why: compression_trust_has_no_threshold.py predicted k < 1.5 at K = 3, 5, 10 and FAILED at K = 10 (k = 1.72 [1.56, 1.95]).
That run has no coupling level between 0 and 0.05, and its half-point is 0.026, so the onset was never sampled.
This samples it, with the archive's own World/Agent classes, 40 worlds per level; C measured at the last round only.

PREDICTIONS, committed before this script was run:
 F1  K = 10 and K = 20: no floor. The first step (0 -> 0.001) already raises C by more than 2 standard errors at K = 20.
 F2  Local exponent of the onset, C - C(0) ~ p^a over p <= 0.006, is below 1.3 for K = 5, 10, 20. (A floor needs a > 1 clearly.)
 F3  The rise moves to smaller p as K grows, roughly as 1/(K-1): p_half x (K-1) constant to within a factor 1.5 from K = 5 to 20.
A threshold that sharpens with system size would show a > 1 growing with K.
"""
import sys, numpy as np
from multiprocessing import Pool
sys.path.insert(0, sys.argv[1])
from coupling_coherence_experiment import Experiment
L = [0,.001,.002,.004,.006,.01,.015,.02,.03,.04,.05,.1,.2]; KS = [5,10,20]; REPS = 40
def one(a):
    K,p,rep = a
    e = Experiment(n_nodes=12,n_edges=30,n_types=3,n_agents=K,noise_rate=.15,obs_per_round=8,n_rounds=80,coupling=p,seed=700000+1000*K+rep)
    for _ in range(80):
        for g in e.agents: g.observe(e.world, 8)
        if p > 0:
            cur = [g.beliefs.copy() for g in e.agents]
            for i in range(K):
                for j in range(K):
                    if i != j and e.rng.random() < p: e.agents[i].receive_beliefs(cur[j])
    v,c = e.measure_convergence(), e.measure_correctness()
    return np.sqrt(max(0,v*c)), v, c
if __name__ == '__main__':
    jobs = [(K,p,r) for K in KS for p in L for r in range(REPS)]
    with Pool(6) as P: out = np.array(P.map(one, jobs, chunksize=4)).reshape(len(KS),len(L),REPS,3)
    np.save(sys.argv[2], out); rng = np.random.default_rng(1); pp = np.array(L)
    for ik,K in enumerate(KS):
        C = out[ik,:,:,0]; m = C.mean(1); d = C-C[0]   # same seed at every level: paired by world
        print('K=%d'%K); print('  p   ',' '.join('%6.3f'%x for x in L)); print('  C   ',' '.join('%6.3f'%x for x in m))
        print('  dC/se (paired)',' '.join('%5.1f'%x for x in d[1:].mean(1)/(d[1:].std(1,ddof=1)/np.sqrt(REPS))))
        sel = slice(1,5); lx = np.log(pp[sel])
        def expo(ix):
            y = d[sel][:,ix].mean(1); return np.polyfit(lx,np.log(y),1)[0] if (y>0).all() else np.nan
        b = np.array([expo(rng.integers(0,REPS,REPS)) for _ in range(2000)])
        half = np.interp(m[0]+.5*(m[-1]-m[0]), m, pp)
        print('  onset exponent a=%.2f [%.2f, %.2f] (undefined in %.1f%%)  p_half(to p=0.2)=%.4f  p_half*(K-1)=%.3f'%(expo(np.arange(REPS)),*np.nanpercentile(b,[2.5,97.5]),100*np.isnan(b).mean(),half,half*(K-1)))
