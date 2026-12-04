#!/usr/bin/env python3
"""POST-HOC sensitivity for gc_l3_on_refit_and_smoothing (addendum 0840bcf): wide grids (r_t 0.3-10x Harris, beta +-0.6,
prior unchanged), outward-force clipping, and a sign test. Not registered; reported beside the registered result."""
import json
import numpy as np
from scipy.stats import binom, norm

L = lambda a: np.array([x['chi2'] for x in json.load(open(f'gc_l3_refit_{a}.json'))])
N = 28
BOOT = np.random.default_rng(1).integers(0, N, size=(4000, N))
def z(a, b):
    d = L(a) - L(b); s = np.std([d[i].sum() for i in BOOT])
    k = int((d > 0).sum()); p = binom.sf(k - 1, N, 0.5)
    return f"{d.sum():+8.1f} +/- {s:6.1f}  boot z {d.sum()/s:+4.1f}  worse {k}/{N}  sign-test p {p:.1e} (~{norm.isf(p):.1f} sigma 1-sided)  median {np.median(d):+.2f}"
print("ModHubble (registered grids):  l3_0 - newton      ", z('l3_0', 'newton'))
print("ModHubble (wide grids):        l3_0 - newton      ", z('l3_0_wide', 'newton_wide'))
print("King (registered grids):       K_l3_0 - K_newton  ", z('K_l3_0', 'K_newton'))
print("King (wide grids):             K_l3_0 - K_newton  ", z('K_l3_0_wide', 'K_newton_wide'))
print("King (wide grids):             K_l2 - K_newton    ", z('K_l2_wide', 'K_newton_wide'))
print("King, outward force clipped:   K_l3c_0 - K_newton ", z('K_l3c_0', 'K_newton'))
for a in ('newton_wide', 'l3_0_wide', 'K_newton_wide', 'K_l2_wide', 'K_l3_0_wide'):
    R = json.load(open(f'gc_l3_refit_{a}.json'))
    lrt = np.array([x['lrt'] for x in R]); b = [x['beta'] for x in R]
    print(f"  {a:14s} sum chi2 {L(a).sum():8.1f}  median lrt {np.median(lrt):+.2f}  at lrt max (+1.0): {(lrt > 0.95).sum()}  "
          f"beta at +-0.6: {sum(abs(x) > 0.5 for x in b)}")
