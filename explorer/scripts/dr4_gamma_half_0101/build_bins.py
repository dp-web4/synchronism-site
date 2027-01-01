"""Orbit templates per eccentricity bin, using Kupferberg's own integrator (repo v2.0.2, read before running).
usage: build_bins.py REPO_SRC OUT.npz N_PER_BIN N_WORKERS
His integrator draws eccentricity with rng.uniform(0, 0.98); the wrapper narrows that draw to one bin."""
import sys, types, time, os
os.environ['OMP_NUM_THREADS'] = '1'
sys.modules['pandas'] = types.ModuleType('pandas')      # only used in his type hints
sys.path.insert(0, sys.argv[1])
import numpy as np
from multiprocessing import Pool
import wb_gravity.gravity_models as gm

REDGE = np.array([0.5, 1.0, 2.0, 3.5, 6.0, 10.0, 18.0, 30.0])
VEDGE = np.linspace(0, 5, 101)
EEDGE = np.array([0, .1, .2, .3, .4, .5, .6, .7, .8, .9, .94, .98])
A0 = 1.2e-10; GE = 1.785 * A0

class Narrow:
    def __init__(s, seed, lo, hi): s.r = np.random.default_rng(seed); s.lo, s.hi = lo, hi
    def uniform(s, a, b, size=None):
        if a == 0.0 and b == gm.E_MAX: return s.r.uniform(s.lo, s.hi, size=size)
        return s.r.uniform(a, b, size=size)
    def __getattr__(s, n): return getattr(s.r, n)

def job(a):
    model, ie, n = a
    nu = gm.NU_REGISTRY[model]
    gne = gm.solve_newtonian_external_field(nu, A0, GE)
    f = gm.QumondAxisymmetricField(nu, A0, gne)
    pdf, d = gm.integrate_qumond_orbits(f, A0, n, np.array([0.0]), REDGE, VEDGE, Narrow(20261303 + ie, EEDGE[ie], EEDGE[ie + 1]), chunk_size=10000)
    return model, ie, pdf[0], d['p95_rel_energy_drift']

if __name__ == '__main__':
    t = time.time(); n = int(sys.argv[3])
    jobs = [(m, i, n) for i in range(len(EEDGE) - 1)[::-1] for m in ('mond_simple', 'newton')]
    res = {m: np.zeros((len(EEDGE) - 1, 7, 100)) for m in ('newton', 'mond_simple')}
    dr = 0
    with Pool(int(sys.argv[4])) as p:
        for m, i, pdf, d in p.imap_unordered(job, jobs): res[m][i] = pdf; dr = max(dr, d)
    np.savez_compressed(sys.argv[2], eedge=EEDGE, redge=REDGE, vedge=VEDGE, **res)
    print('n per bin', n, 'worst p95 energy drift %.2e' % dr, 'seconds', round(time.time() - t, 1))
    asy = gm.analytic_asymptotes(gm.nu_simple, A0, gm.solve_newtonian_external_field(gm.nu_simple, A0, GE)); print(asy)
