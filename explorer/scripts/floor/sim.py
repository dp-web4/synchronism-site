"""What makes a floor?  Registered in findings/PREREG-what-makes-a-floor-20261223.md
usage: sim.py <Synchronism/simulations> <out.npz> <variants,comma,separated[,single]> <workers>"""
import sys, numpy as np, time
from multiprocessing import Pool
sys.path.insert(0, sys.argv[1])
from coupling_coherence_experiment import World
N, NT, ETA = 12, 3, .15
LLR = np.log((1-ETA)/ETA)
sig = lambda x: 1/(1+np.exp(-x))
P = np.concatenate([[0], np.logspace(-5, 0, 26)])   # five per decade

def meter(L, gt, tau=0.):
    pred = (L > tau).reshape(len(L), -1).astype(float); g = gt.ravel()
    # beliefs > 0.5  <=>  log-odds > 0
    inter = pred@pred.T; s = pred.sum(1); un = s[:,None]+s[None]-inter
    J = np.where(un > 0, inter/np.maximum(un, 1), 1.); iu = np.triu_indices(len(L), 1)
    tp = pred@g; d = s+g.sum(); f1 = np.where(tp > 0, 2*tp/d, 0.)
    return np.sqrt(max(0, J[iu].mean()*f1.mean()))

def run(K, T, looks, p, seed, forget=0., bar=1, wait=False, stop=None, after=0, single=None, adopt=False, tau=0.):
    ss = np.random.SeedSequence(seed).spawn(4)
    ro, rs, rf, rw = [np.random.default_rng(s) for s in ss]
    gt = World(N, 30, NT, seed=int(rw.integers(2**31))).ground_truth
    L = np.zeros((K, N, N, NT)); cnt = np.zeros((2, K, N, N, NT)); tot = np.zeros_like(cnt)
    for t in range(T):
        n = looks if (stop is None or t < stop) else after
        i = ro.integers(0, N, (K, looks)); j = (i+ro.integers(1, N, (K, looks))) % N
        k = ro.integers(0, NT, (K, looks)); flip = ro.random((K, looks)) < ETA
        v = gt[i, j, k] > .5; who = np.repeat(np.arange(K)[:,None], looks, 1)
        np.add.at(L, (who[:,:n], i[:,:n], j[:,:n], k[:,:n]), np.where(v != flip, LLR, -LLR)[:,:n])
        if stop is not None and t >= stop and after == 0 and not L.any(): return 0.   # everything forgotten, nothing can come back
        U = rs.random((K, K))                          # same draws at every p
        M = (U < p) if single is None else np.zeros((K, K), bool)
        if single is not None and t == single[0]: M[single[1], single[2]] = True
        np.fill_diagonal(M, False)
        if M.any():
            B = sig(L)
            if adopt:
                nb = B.reshape(K, -1).copy(); has = (L != 0).reshape(K, -1); nh = has.copy(); B2 = nb.copy()
                deg = M.sum(1); order = np.argsort(~M, axis=1, kind='stable')     # each receiver's senders, in index order
                for step in range(deg.max()):                                     # message number `step`, all receivers at once
                    r_ = np.flatnonzero(deg > step); q = order[r_, step]; o = B2[q]; oh = has[q]; h = nh[r_]; x = nb[r_]
                    nb[r_] = np.where(oh, np.where(h, .7*x+.3*o, o), x); nh[r_] = h | oh
                m = np.clip(nb, 1e-10, 1-1e-10); ch = nh & (deg > 0)[:,None]
                new = np.where(ch, np.log(m/(1-m)), L.reshape(K, -1)).reshape(L.shape)
            elif bar == 1:                             # sequential 0.7/0.3 averaging, written as one matrix product
                W = np.zeros((K, K))
                for a in range(K):
                    snd = np.flatnonzero(M[a]); W[a, snd] = .3*.7**np.arange(len(snd))[::-1]; W[a, a] = .7**len(snd)
                b = np.clip((W@B.reshape(K, -1)).reshape(B.shape), 1e-10, 1-1e-10); got = M.any(1)
                new = np.where(got[:,None,None,None], np.log(b/(1-b)), L)
            else: new = L.copy()
            for a in (range(K) if bar > 1 and not adopt else ()):
                snd = np.flatnonzero(M[a])
                if len(snd):
                    for side in (0, 1):
                        on = (L[snd] > 0) if side else (L[snd] < 0)
                        cnt[side, a] += on.sum(0); tot[side, a] += (B[snd]*on).sum(0)
                        go = cnt[side, a] >= bar
                        if go.any():
                            c = cnt[side, a][go]; m = tot[side, a][go]/c
                            b = sig(new[a][go]); w = .7**c
                            b = np.clip(w*b+(1-w)*m, 1e-10, 1-1e-10)
                            new[a][go] = np.log(b/(1-b)); cnt[side, a][go] = 0; tot[side, a][go] = 0
            L = new
        if not wait: cnt[:] = 0; tot[:] = 0
        if forget: L[rf.random(L.shape) < forget] = 0
    return meter(L, gt, tau)

V = {'base': dict(K=10, T=80, looks=8), 'forget': dict(K=10, T=400, looks=8, forget=.05),
     'bar2': dict(K=10, T=80, looks=8, bar=2), 'bar3': dict(K=10, T=80, looks=8, bar=3)}
for T, l in ((80, 8), (160, 4), (320, 2)):
    V['wait_T%d' % T] = dict(K=10, T=T, looks=l, bar=2, wait=True)
for K in (10, 40): V['unseeded_K%d' % K] = dict(K=K, T=400, looks=8, forget=.05, stop=10)
for T in (200, 400, 800): V['unseeded_K20_T%d' % T] = dict(K=20, T=T, looks=8, forget=.05, stop=10)
V['reseeded'] = dict(K=10, T=400, looks=8, forget=.05, stop=10, after=1)
ST = float(np.log(.6/.4))                              # addendum: strict meter, belief > 0.6
V['A1_unseeded_strict'] = dict(V['unseeded_K10'], tau=ST)
for K, T in ((10, 400), (20, 200), (20, 400), (20, 800), (40, 400)):
    V['A2_adopt_K%d_T%d' % (K, T)] = dict(K=K, T=T, looks=8, forget=.05, stop=10, adopt=True, tau=ST)
V['A4_base_strict'] = dict(V['base'], tau=ST); V['A4_forget_strict'] = dict(V['forget'], tau=ST)
V['A4_reseeded_adopt'] = dict(V['reseeded'], adopt=True, tau=ST)
REPS = 40
def job(a):
    name, ip, rep = a; return run(p=P[ip], seed=(20261223, rep), **V[name])
def one(rep):
    r = np.random.default_rng((77, rep)); i = int(r.integers(5)); j = int((i+r.integers(1, 5)) % 5); t = int(r.integers(80))
    f = lambda **k: run(K=5, T=80, looks=8, p=0, seed=(77, rep), **k)
    b0 = f(); return f(single=(t, i, j))-b0, f(single=(t, i, j), bar=2)-b0

def stats(m, base0=None):
    y = m-m[0]; h = y[-1]/2; k = np.argmax(y >= h); x = np.log10(P[1:])
    if y[-1] <= 0 or k < 2: return np.nan, np.nan
    lp = np.interp(h, [y[k-1], y[k]], [x[k-2], x[k-1]]); q = np.interp(lp-np.log10(4), x, y[1:])
    return 10**lp, q/(h/4)

if __name__ == '__main__':
    t0 = time.time(); out = {}
    with Pool(int(sys.argv[4])) as pool:
        for name in [x for x in sys.argv[3].split(',') if x in V]:
            jobs = [(name, ip, r) for r in range(REPS) for ip in range(len(P))]
            A = np.array(pool.map(job, jobs, chunksize=9)).reshape(REPS, len(P)); out[name] = A
            rng = np.random.default_rng(3); ph, r = stats(A.mean(0))
            bs = np.array([stats(A[rng.integers(0, REPS, REPS)].mean(0)) for _ in range(1000)])
            lo, hi = np.nanpercentile(bs, [2.5, 97.5], axis=0)
            print('%-18s C0=%.3f C1=%.3f p_half=%.5f [%.5f,%.5f]  r=%.2f [%.2f,%.2f]  t=%ds' % (name, A[:,0].mean(), A[:,-1].mean(), ph, lo[0], hi[0], r, lo[1], hi[1], time.time()-t0), flush=True)
            print('    C(p):', ' '.join('%.3f' % v for v in A.mean(0)), flush=True)
        if 'single' in sys.argv[3]:
            S = np.array(pool.map(one, range(8000), chunksize=50)); out['single'] = S
            for n, s in zip(('base', 'bar2'), S.T): print('one message, %s: mean dC=%.5f +- %.5f, changed in %.1f%% of runs, max|dC|=%.3f' % (n, s.mean(), s.std(ddof=1)/len(s)**.5, 100*(s != 0).mean(), abs(s).max()))
            print('implied slope at p=0 for K=5: %.1f' % (1600*S[:,0].mean()))
    np.savez_compressed(sys.argv[2], P=P, **out)
