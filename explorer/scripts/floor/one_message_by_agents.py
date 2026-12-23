"""Post hoc: does a single message raise C on average at K = 10 and 20 too?  usage: one_message_by_agents.py <Synchronism/simulations>"""
import sys, numpy as np
from multiprocessing import Pool
sys.argv = [sys.argv[0], sys.argv[1], '/tmp/x']
import sim
def f(a):
    K, rep = a; r = np.random.default_rng((K, rep)); i = int(r.integers(K)); j = int((i+r.integers(1, K)) % K); t = int(r.integers(80))
    g = lambda **k: sim.run(K=K, T=80, looks=8, p=0, seed=(K, rep), **k)
    return g(single=(t, i, j))-g()
if __name__ == '__main__':
    with Pool(6) as P:
        for K in (5, 10, 20):
            d = np.array(P.map(f, [(K, r) for r in range(3000)], chunksize=50))
            print('K=%2d one message: mean dC = %.5f +- %.5f; slope at p=0 = %.1f' % (K, d.mean(), d.std(ddof=1)/len(d)**.5, 80*K*(K-1)*d.mean()))
