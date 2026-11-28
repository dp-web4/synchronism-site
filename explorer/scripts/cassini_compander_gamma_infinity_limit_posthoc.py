"""POST-HOC (explorer 2026-11-28): the compander's gamma -> infinity limit and full-Hessian Q2 widths.
With a0 = gamma * a0', tanh(gamma ln(1 + x)) -> tanh(x') as gamma -> infinity (x' = g/a0'), so the tanh-log family
has a sharpness ceiling: mu = tanh(x'). Test: fit that limit IF on the no-bulge DHF24 footing; Cassini tension with sigma_Q2
from the full 3-parameter Hessian (a0, sigma_int, mu_d profiled), for tanh gamma in {6, 10, 30, 100, limit} and delta {2.5, 3}.
"""
import sys
import numpy as np
from scipy.optimize import minimize
from scipy.interpolate import PchipInterpolator

import cassini_calibration_dhf24_park26_partBC as B  # noqa: E402
from sparc_cassini_q2 import TanhLogNu, qumond_q  # noqa: E402

gals = [g for g in B.GALS if not B.HASB[g]]


class TanhLimitNu:
    """nu for mu(x) = tanh(x)."""
    def __init__(self, _=None):
        lx = np.linspace(-30, 6, 20001); x = np.exp(lx); mu = np.tanh(x); y = x * mu
        self.f = PchipInterpolator(np.log(y), np.log(1 / mu), extrapolate=False)
        self.lo, self.hi = np.log(y[0]), np.log(y[-1])

    def __call__(self, y):
        y = np.asarray(y, dtype=float); ly = np.log(y); out = np.empty_like(y)
        lo = ly < self.lo; hi = ly > self.hi; mid = ~(lo | hi)
        out[lo] = 1 / np.sqrt(y[lo]); out[hi] = 1.0; out[mid] = np.exp(self.f(ly[mid]))
        return out


def run(label, mk, shape, x0):
    f = lambda y: B.objective(np.r_[y[0], shape, y[1:]], mk, gals, 'freehyper', True)
    r = minimize(f, x0, method='Nelder-Mead', options={'xatol': 1e-4, 'fatol': 0.02, 'maxiter': 2000, 'adaptive': True})
    y = r.x; n = len(y); h = np.array([0.004, 0.01, 0.01]); H = np.zeros((n, n))
    for i in range(n):
        for j in range(i, n):
            ei = np.zeros(n); ej = np.zeros(n); ei[i] = h[i]; ej[j] = h[j]
            H[i, j] = H[j, i] = (f(y + ei + ej) - f(y + ei - ej) - f(y - ei + ej) + f(y - ei - ej)) / (4 * h[i] * h[j])
    cov = 2 * np.linalg.inv(H)
    nu = mk(shape); a0 = 10**y[0]
    q, ge = B.q2min(nu, a0)
    dq = (B.q2min(nu, 10**(y[0] + 0.002))[0] - B.q2min(nu, 10**(y[0] - 0.002))[0]) / 0.004
    sq_full = abs(dq) * np.sqrt(cov[0, 0]); sq_cond = abs(dq) * np.sqrt(2 / H[0, 0])
    tp = (q - 1.6e-27) / np.hypot(1.8e-27, sq_full)
    b = float(nu(np.array([qumond_q(nu, 2.32e-10 / a0).e_n]))[0])
    print(f"{label:14s} a0 {a0:.4e} mu_d {10**y[2]:.3f} m2lnL {r.fun:9.2f} | Q2 {q*1e27:6.2f} sigQ2 full {sq_full*1e27:.2f} "
          f"(cond {sq_cond*1e27:.2f}) @g{ge:.2f} | Park {tp:5.2f}σ | boost@2.32 {b:.4f}", flush=True)
    return y


L4, L8 = np.log10(0.04), np.log10(0.78)
run('delta 2.5', B.nu_delta, 2.5, [np.log10(9.5e-11), L4, L8])
run('delta 3.0', B.nu_delta, 3.0, [np.log10(9.6e-11), L4, L8])
for g in (6.0, 10.0):  # gamma >= ~11 needs a0 > 1e-9, outside the partBC objective bound; the limit IF covers it
    run(f'tanh {g:g}', TanhLogNu, g, [np.log10(9.25e-11 * g), L4, L8])
run('tanh limit', TanhLimitNu, 1.0, [np.log10(9.3e-11), L4, L8])
