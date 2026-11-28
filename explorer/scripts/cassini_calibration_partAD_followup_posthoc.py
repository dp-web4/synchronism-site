"""Post-hoc follow-up to partAD (explorer 2026-11-28; NOT preregistered beyond the PREREG's D2 definition):
(i) A4 rows with Q2 minimised over g_ext in [2.00, 2.48] (DHF24 method i);
(ii) D2 redone as an edge scan: for each (gamma, g_ext) find a0 where Q2 = Park 2-sigma ceiling, check convergence, report boost.
"""
import sys
import numpy as np
from scipy.optimize import brentq, minimize_scalar

sys.path.insert(0, '/home/dp/ai-workspace/Synchronism/simulations')
from sparc_cassini_q2 import TanhLogNu, qumond_q, q2_si  # noqa: E402

CEIL = 1.6e-27 + 2 * 1.8e-27


def nu_delta(d):
    def f(y):
        y = np.asarray(y, dtype=float)
        with np.errstate(over='ignore', under='ignore'):
            return (-np.expm1(-y ** (d / 2.0))) ** (-1.0 / d)
    return f


def Q2(nu, a0, ge, ang=128, rad=512):
    r = qumond_q(nu, ge / a0, angular_order=ang, radial_order=rad, log_v_bound=14.0)
    return q2_si(r.q, a0), r.e_n


print("(i) DHF24 rows with Q2 minimised over g_ext in [2.00, 2.48]e-10")
for d, a0, pub in ((5.0, 1.45e-10, 6.0), (1.97, 0.99e-10, 14.3), (2.49, 1.10e-10, 10.9), (0.97, 1.02e-10, 29.4),
                   (1.28, 1.04e-10, 25.5)):
    r = minimize_scalar(lambda g: Q2(nu_delta(d), a0, g * 1e-10)[0], bounds=(2.0, 2.48), method='bounded',
                        options={'xatol': 1e-3})
    print(f"  delta {d:4.2f} a0 {a0:.2e}: min Q2 {r.fun*1e27:6.2f}e-27 at g_ext {r.x:.3f}e-10 (pub {pub}, rel {r.fun*1e27/pub-1:+.3f})")

print("\n(ii) tanh-log edge scan: a0 where Q2 = 5.2e-27 (Park 2 sigma), boost there; conv = high-order Q2 / Q2 - 1")
for fam, mk, pars in (('tanh', TanhLogNu, (0.3, 0.489, 0.7, 1.0, 1.5, 2.0, 3.0, 4.0, 6.0, 10.0)),
                      ('delta', nu_delta, (1.0, 2.0, 3.0, 6.0))):
    for p in pars:
        nu = mk(p)
        out = []
        for ge in (2.00e-10, 2.32e-10, 2.48e-10):
            f = lambda la: Q2(nu, 10**la, ge)[0] - CEIL
            grid = np.linspace(-11.5, -9.3, 23)
            vals = []
            for la in grid:
                try:
                    vals.append(f(la))
                except Exception:  # noqa: BLE001
                    vals.append(np.nan)
            vals = np.array(vals)
            # first upward crossing from below (passing at small a0) to above
            idx = [i for i in range(len(grid) - 1) if np.isfinite(vals[i]) and np.isfinite(vals[i + 1])
                   and vals[i] <= 0 < vals[i + 1]]
            if not idx:
                out.append(f"g{ge*1e10:.2f}: no edge (Q2 range {np.nanmin(vals)+CEIL:.1e}..{np.nanmax(vals)+CEIL:.1e})")
                continue
            i = idx[0]
            la = brentq(f, grid[i], grid[i + 1], xtol=1e-5)
            a0 = 10**la
            q, en = Q2(nu, a0, ge)
            qh, _ = Q2(nu, a0, ge, 256, 1024)
            b = float(nu(np.array([en]))[0])
            out.append(f"g{ge*1e10:.2f}: a0 {a0:.3e} boost {b:.4f} conv {qh/q-1:+.1e}")
        print(f"  {fam} {p:5.3f} | " + ' | '.join(out), flush=True)
