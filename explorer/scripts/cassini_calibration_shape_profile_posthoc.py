"""POST-HOC (explorer 2026-11-28): Cassini tension at fixed shape, both families, DHF24 footing (from partBC).
Prompted by C1 failing: the compander's no-bulge free-hyper best fit sits at gamma ~ 5.5, outside the site's 0.3-3 scan.
For each fixed shape: fit (a0, sigma_int, mu_d[, mu_b]); report d(-2lnL) vs the family best, Q2 at the Q2-minimising g_ext,
Park tension with sigma_Q2 from the a0 curvature only (shape fixed), and the Sun boost nu(e_N) at g_ext 2.32.
"""
import sys
import numpy as np
from scipy.optimize import minimize

sys.argv = [sys.argv[0]] + sys.argv[1:]
import cassini_calibration_dhf24_park26_partBC as B  # noqa: E402
from sparc_cassini_q2 import TanhLogNu, qumond_q  # noqa: E402

arm = sys.argv[1] if len(sys.argv) > 1 else 'nob'
gals = [g for g in B.GALS if not B.HASB[g]] if arm == 'nob' else B.GALS
L7 = np.log10(0.7)


def run(fam, mk, shape, x0):
    f = lambda y: B.objective(np.r_[y[0], shape, y[1:]], mk, gals, 'freehyper', True)
    r = minimize(f, x0, method='Nelder-Mead', options={'xatol': 1e-4, 'fatol': 0.05, 'maxiter': 1500, 'adaptive': True})
    y = r.x
    h = 0.004
    e0 = np.zeros(len(y)); e0[0] = h
    curv = (f(y + e0) - 2 * r.fun + f(y - e0)) / h**2
    a0 = 10**y[0]
    nu = mk(shape)
    q, ge = B.q2min(nu, a0)
    dq = (B.q2min(nu, 10**(y[0] + 0.002))[0] - B.q2min(nu, 10**(y[0] - 0.002))[0]) / 0.004
    sq = abs(dq) * np.sqrt(2 / curv) if curv > 0 else np.nan
    tp = (q - 1.6e-27) / np.hypot(1.8e-27, sq)
    en = qumond_q(nu, 2.32e-10 / a0).e_n
    b = float(nu(np.array([en]))[0])
    extra = ' '.join(f"{10**v:.3f}" for v in y[2:])
    return r.fun, (f"{fam} {shape:5.2f} | a0 {a0:.3e} a0/shape {a0/shape:.3e} sint {10**y[1]:.4f} mu {extra} m2lnL {r.fun:9.1f} "
                   f"| Q2 {q*1e27:6.2f}±{sq*1e27:.2f} @g{ge:.2f} Park {tp:5.2f}σ | boost@2.32 {b:.4f}"), y


x0 = [np.log10(1.0e-10), np.log10(0.04), np.log10(0.8)] + ([L7] if arm != 'nob' else [])
print(f"arm {arm}: {len(gals)} galaxies")
for fam, mk, shapes in (('delta', B.nu_delta, (1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 6.0)),
                        ('tanh', TanhLogNu, (0.489, 1.0, 1.5, 2.0, 3.0, 4.0, 6.0, 10.0))):
    out = []
    y = list(x0)
    for s in shapes:
        if fam == 'tanh':
            y[0] = np.log10(0.95e-10 * s) if s >= 1 else np.log10(0.5e-10)
        m, line, y = run(fam, mk, s, y)
        out.append((m, line))
        y = list(y)
    best = min(m for m, _ in out)
    for m, line in out:
        print(f"  d(-2lnL) {m-best:+7.1f}  {line}", flush=True)
