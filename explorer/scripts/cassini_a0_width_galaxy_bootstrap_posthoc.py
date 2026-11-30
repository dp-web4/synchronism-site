"""POST-HOC (explorer 2026-11-30): is the a0 width behind the Cassini tension (sigma_PPD) point-level-overconfident?
The tension (Q2 - 1.6)/hypot(1.8, sigma_PPD) takes sigma_PPD from the a0 curvature of the point-level likelihood (as DHF24's
posterior does). Memory 'marginalizing-nuisances-does-not-fix-n-eff': with Upsilon/D/i per galaxy, bootstrap widths were ~3x formal.
Here: galaxy-block bootstrap of log a0 at a fixed cell (shape, mu_d fixed; refit a0, sigma_int), no-bulge D/i footing.
Usage: python3 this.py <cell: g3|lim|d3> <seed> <nboot>
"""
import sys
import numpy as np
from scipy.optimize import minimize
import cassini_calibration_dhf24_park26_partBC as B
from sparc_cassini_q2 import TanhLogNu
from cassini_force_pass_tanh_limit_fixed_mu_d_posthoc import TanhLimitNu  # noqa: E402 (module runs its grid on import unless argv set)

B.GRID = np.arange(-1.5, 1.1001, 0.0125)
gals = [g for g in B.GALS if not B.HASB[g]]
cell, seed, nb = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
CELLS = {'g3': (TanhLogNu, 3.0, 0.765, 2.732e-10), 'lim': (TanhLimitNu, 1.0, 0.801, 9.363e-11),
         'd3': (B.nu_delta, 3.0, 0.816, 9.563e-11)}
mkf, shape, mu, a0s = CELLS[cell]
nu_obj = mkf(shape)
mk = lambda _s: nu_obj
lmu = np.log10(mu)


def fitset(gs, x0):
    f = lambda y: B.objective(np.r_[y[0], shape, y[1], lmu], mk, gs, 'freehyper', True)
    r = minimize(f, x0, method='Nelder-Mead', options={'xatol': 1e-4, 'fatol': 0.02, 'maxiter': 600, 'adaptive': True})
    return r.x, r.fun, f


x0 = [np.log10(a0s), np.log10(0.04)]
if seed == 0:
    y, fun, f = fitset(gals, x0)
    h = 0.004
    curv = (f(y + [h, 0]) - 2 * fun + f(y - [h, 0])) / h**2
    print(f"FULL {cell} la0 {y[0]:.5f} formal sigma(log a0) {np.sqrt(2/curv):.5f}", flush=True)
else:
    rng = np.random.default_rng(seed)
    for _ in range(nb):
        gs = [gals[i] for i in rng.integers(0, len(gals), len(gals))]
        y, fun, _f = fitset(gs, x0)
        print(f"BOOT {cell} {y[0]:.5f} {10**y[1]:.4f}", flush=True)
