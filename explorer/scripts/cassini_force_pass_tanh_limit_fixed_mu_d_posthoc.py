"""POST-HOC (explorer 2026-11-30; not in PREREG 827801b): force a Cassini pass at the compander's gamma -> infinity limit
(mu = tanh(g/a0')) by holding the disc M/L prior centre mu_d fixed. Same footing as cassini_force_pass_fixed_mu_d.py
(no bulge, D/i nuisances on, 25 % lognormal per galaxy). Motivation: the registered grid (gamma 1-3) found no pass up to mu_d 3;
the 11-28 profile put the family's floor at 2.19 sigma here at mu_d 0.80, so a modest M/L shift might cross 2 sigma.
Identity control: free-mu_d limit row of 11-28 (a0 ~9.3e-11, mu_d 0.801, Q2 5.73, 2.19 sigma full-Hessian) -> at mu_d 0.801
the conditional-width tension should be ~2.2.
Tension uses sigma_Q2 from the a0 curvature at fixed mu_d (conditional; 11-28 found full vs conditional agree within 0.01).
"""
import sys
import numpy as np
from scipy.optimize import minimize
from scipy.interpolate import PchipInterpolator
import cassini_calibration_dhf24_park26_partBC as B
from sparc_cassini_q2 import qumond_q

B.GRID = np.arange(-1.5, 1.1001, 0.0125)
gals = [g for g in B.GALS if not B.HASB[g]]
REF = -6823.2


class TanhLimitNu:
    """nu for mu(x) = tanh(x) (copied from cassini_compander_gamma_infinity_limit_posthoc.py)."""
    def __init__(self, _=None):
        lx = np.linspace(-30, 6, 20001); x = np.exp(lx); mu = np.tanh(x); y = x * mu
        self.f = PchipInterpolator(np.log(y), np.log(1 / mu), extrapolate=False)
        self.lo, self.hi = np.log(y[0]), np.log(y[-1])

    def __call__(self, y):
        y = np.asarray(y, dtype=float); ly = np.log(y); out = np.empty_like(y)
        lo = ly < self.lo; hi = ly > self.hi; mid = ~(lo | hi)
        out[lo] = 1 / np.sqrt(y[lo]); out[hi] = 1.0; out[mid] = np.exp(self.f(ly[mid]))
        return out


NU = TanhLimitNu()
mk = lambda _s: NU


def cell(mu_d, x0):
    lmu = np.log10(mu_d)
    f = lambda y: B.objective(np.r_[y[0], 1.0, y[1], lmu], mk, gals, 'freehyper', True)
    r = minimize(f, x0, method='Nelder-Mead', options={'xatol': 1e-4, 'fatol': 0.05, 'maxiter': 800, 'adaptive': True})
    y = r.x; h = 0.004
    curv = (f(y + [h, 0]) - 2 * r.fun + f(y - [h, 0])) / h**2
    a0 = 10**y[0]
    q, ge = B.q2min(NU, a0)
    dq = (B.q2min(NU, 10**(y[0] + 0.002))[0] - B.q2min(NU, 10**(y[0] - 0.002))[0]) / 0.004
    sq = abs(dq) * np.sqrt(2 / curv)
    tp = (q - 1.6e-27) / np.hypot(1.8e-27, sq)
    b = float(NU(np.array([qumond_q(NU, 2.32e-10 / a0).e_n]))[0])
    print(f"tanh-limit mu_d {mu_d:5.3f} | a0' {a0:.3e} sint {10**y[1]:.4f} m2lnL {r.fun:9.1f} d {r.fun-REF:+7.1f} "
          f"| Q2 {q*1e27:5.2f}±{sq*1e27:.2f} @g{ge:.2f} Park {tp:5.2f}σ {'PASS' if tp <= 2 else '    '} | boost@2.32 {b:.4f}",
          flush=True)
    return y


if __name__ == '__main__':
    mus = [float(v) for v in sys.argv[1].split(',')] if len(sys.argv) > 1 else [0.801, 0.85, 0.9, 1.0, 1.1, 1.2, 1.4]
    y = [np.log10(9.3e-11), np.log10(0.04)]
    for m in mus:
        y = list(cell(m, y))
