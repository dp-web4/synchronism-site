"""Force a Cassini pass for the QUMOND compander on the calibrated (DHF24/Park+26) footing by holding the disc M/L
prior centre mu_d fixed. Explorer 2026-11-30. PREREG: findings/PREREG-force-a-cassini-pass-compander-fixed-mu-d-20261130.md
(commit 827801b, before this script existed).

Footing = cassini_calibration_dhf24_park26_partBC.py, no-bulge arm, D/i nuisances on, per-galaxy Upsilon_d under 25 % lognormal
around a FIXED centre mu_d. Fitted per cell: a0, sigma_int. Reference: delta-family best on this arm, -2lnL = -6823.2.
Identity control: the free-mu_d fixed-gamma rows of the 11-28 profile (gamma 2: mu 0.747, -6818.5, Q2 15.55, 7.05 sigma;
gamma 3: mu 0.765, -6821.8, Q2 12.31, 5.47 sigma) must be reproduced when mu_d is set to those values.
"""
import sys
import numpy as np
from scipy.optimize import minimize
import cassini_calibration_dhf24_park26_partBC as B
from sparc_cassini_q2 import TanhLogNu, qumond_q

B.GRID = np.arange(-1.5, 1.1001, 0.0125)  # extend upper edge: mu_d 3 + 2 prior widths = 10^0.69
gals = [g for g in B.GALS if not B.HASB[g]]
REF = -6823.2
USE_EPS = 'noeps' not in sys.argv  # diagnostic: switch off D/i nuisances (11-07-like)
print(f"USE_EPS {USE_EPS}; arm nob: {len(gals)} galaxies; GRID {B.GRID[0]}..{B.GRID[-1]:.3f}")


def cell(gamma, mu_d, x0):
    lmu = np.log10(mu_d)
    f = lambda y: B.objective(np.r_[y[0], gamma, y[1], lmu], TanhLogNu, gals, 'freehyper', USE_EPS)
    r = minimize(f, x0, method='Nelder-Mead', options={'xatol': 1e-4, 'fatol': 0.05, 'maxiter': 800, 'adaptive': True})
    y = r.x
    h = 0.004
    curv = (f(y + [h, 0]) - 2 * r.fun + f(y - [h, 0])) / h**2
    a0 = 10**y[0]
    nu = TanhLogNu(gamma)
    q, ge = B.q2min(nu, a0)
    dq = (B.q2min(nu, 10**(y[0] + 0.002))[0] - B.q2min(nu, 10**(y[0] - 0.002))[0]) / 0.004
    sq = abs(dq) * np.sqrt(2 / curv) if curv > 0 else np.nan
    tp = (q - 1.6e-27) / np.hypot(1.8e-27, sq)
    en = qumond_q(nu, 2.32e-10 / a0).e_n
    boost = float(nu(np.array([en]))[0])
    print(f"gamma {gamma:4.2f} mu_d {mu_d:5.3f} | a0 {a0:.3e} sint {10**y[1]:.4f} m2lnL {r.fun:9.1f} d {r.fun-REF:+8.1f} "
          f"| Q2 {q*1e27:6.2f}±{sq*1e27:.2f} @g{ge:.2f} Park {tp:6.2f}σ {'PASS' if tp <= 2 else '    '} "
          f"| boost@2.32 {boost:.4f}", flush=True)
    return y, r.fun, q, tp


which = sys.argv[1] if len(sys.argv) > 1 else 'grid'
if which == 'identity':
    for gamma, mu in ((2.0, 0.747), (3.0, 0.765)):
        cell(gamma, mu, [np.log10(0.9e-10 * gamma), np.log10(0.04)])
else:
    mus = (0.8, 1.0, 1.2, 1.4, 1.7, 2.0, 2.5, 3.0)
    if which == 'fine':
        mus = tuple(float(v) for v in sys.argv[3].split(','))
    gammas = (1.0, 2.0, 3.0) if which == 'grid' else (float(sys.argv[2]),)
    for gamma in gammas:
        y = [np.log10(0.9e-10 * gamma), np.log10(0.04)]
        for mu in mus:
            y, *_ = cell(gamma, mu, list(y))
