"""Does the action-derived wiring (L3: mu_eff = C + x C'/2, acceleration-keyed, AQUAL type) pass the Solar System?

Maintainer 2026-12-16. Prompt: simulated graduate-student pass of the 2026-12-16 visitor log. It noted that
mu_eff -> 1 - 2(1-gamma) x^(-2 gamma): the leading tail vanishes at gamma = 1 and is repulsive above, so the
perihelion bound quoted on the site (gamma < 0.87, algebraic mu = C) need not carry over; and L3 was never run on Cassini.

PREDICTIONS (written before the first run):
 P1. With a' refitted to SPARC at each gamma, the L3 perihelion floor at 3 sigma (EPM2011, six planets) is LOWER than
     L2's 0.87, in [0.78, 0.86], and every gamma from the floor to 3 passes.
 P2. The Cassini quadrupole does not open: z > 10 for L3 at every gamma in [0.3, 3] at g_ext = 2.32e-10, because the
     quadrupole is set in the transition, where L3 is an L2 curve to ~0.005 dex.
 P3. "The tanh-log family maps onto itself" is approximate: max mu_eff > 1 for gamma > 1 (the visitor's 1.009 at x ~ 1.6).
Controls: the same code with mu = C must return the published 0.87 floor and z = 17.96 at gamma = 0.489.

Limits: a' is the point-level SPARC least-squares value at Upsilon = 0.5; z is on the registered TEST-25 footing (point-level,
not the 2026-11-28 calibrated one), so read L3 against L2 here, not as a new sigma. Cassini uses the QUMOND quadrupole built
from nu[mu_eff] as a stand-in for the AQUAL equation, exactly as TEST-25 does for mu = C. One AI session, not externally reviewed.
"""
import sys
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.optimize import minimize_scalar

# AFTER THE FIRST RUN: the gamma = 0.3 Cassini column is NOT converged (either wiring); see *_checks.py. Every other row is stable to 0.01.

R = '/home/dp/ai-workspace/synchronism-site/explorer/scripts'
sys.path.insert(0, R)
sys.path.insert(0, '/home/dp/ai-workspace/Synchronism/simulations')
from wiring_keying_matrix_sparc import load, bisect          # noqa: E402
from sparc_cassini_q2 import qumond_q, q2_si                  # noqa: E402
import direct_tail_planetary_precession as P                  # noqa: E402

_, GO, GB = load()
MEAN, SIG = 1.6e-27, 1.8e-27


def one_minus_mu(x, g, w):
    """1 - mu without cancellation. u = (1+x)^(2g); C = (u-1)/(u+1); x C'/2 = 2 g x u / ((1+x)(u+1)^2)."""
    lu = 2 * g * np.log1p(x)
    s = np.exp(-lu)                       # 1/u
    omc = 2 * s / (1 + s)
    if w == 'L2':
        return omc
    return omc - 2 * g * (x / (1 + x)) * s / (1 + s) ** 2


def mu(x, g, w):
    if w == 'L2':
        return np.tanh(g * np.log1p(x))
    c = np.tanh(g * np.log1p(x))
    return c + 0.5 * g * x / (1 + x) / np.cosh(np.minimum(g * np.log1p(x), 300)) ** 2


def a_sparc(g, w):
    def f(la):
        a = 10 ** la
        pred = bisect(lambda go: go * mu(go / a, g, w) - GB, GB * 0.2, GB * 1.01 + 1e6 * a + 1e3 * GB)
        return np.sum((np.log10(GO) - np.log10(pred)) ** 2)
    r = minimize_scalar(f, bounds=(-11.5, -8.7), method='bounded', options={'xatol': 1e-6})
    return 10 ** r.x, np.sqrt(r.fun / len(GO))


def dg(r, g, a, w):
    gN = P.GM / r ** 2
    gg = gN
    for _ in range(80):
        o = float(one_minus_mu(gg / a, g, w))
        new = gN / (1 - o)
        if abs(new - gg) <= 1e-15 * gg:
            break
        gg = new
    return gN * o / (1 - o)


def perihelia(g, a, w):
    out = {}
    for n, (obs, sig) in P.EPM2011.items():
        ax, e = P.PLANETS[n]
        pr = P.precession(ax, e, lambda r: -dg(r, g, a, w)) / P.MAS_CY
        out[n] = (pr, (pr - obs) / sig)
    return out


class Nu:
    def __init__(self, g, w):
        lx = np.linspace(-32, 32, 20001)
        x = np.exp(lx)
        m = mu(x, g, w)
        m = np.where(x < 1e-6, (1.0 if w == 'L2' else 1.5) * g * x, m)
        y = x * m
        assert np.all(np.diff(y) > 0)
        self.f = PchipInterpolator(np.log(y), -np.log(m), extrapolate=True)

    def __call__(self, y):
        return np.exp(self.f(np.log(np.asarray(y, float))))


if __name__ == '__main__':
    xs = np.logspace(-3, 5, 400001)
    print('NOTE: zCassini at gamma = 0.3 is not converged in either wiring (checks script); do not read that row.')
    print('P3  max mu_eff and its x:')
    for g in (0.5, 0.9, 1.0, 1.1, 1.5, 2.0, 3.0):
        m = mu(xs, g, 'L3'); i = m.argmax()
        print(f'  gamma {g:4.2f}: max {m[i]:.4f} at x = {xs[i]:.3g}')
    for w in ('L2', 'L3'):
        print(f'\n== {w}: a\' refitted to SPARC at each gamma')
        print(f"{'gamma':>6} {'a_prime':>10} {'RMS':>7} {'Saturn mas/cy':>13} {'zSat':>9} {'zMars':>9} {'worst|z|':>9} {'pass3s':>6} {'zCassini':>8}")
        for g in (0.3, 0.4435, 0.489, 0.6, 0.75, 1.0, 1.25, 1.5, 2.0, 3.0):
            a, rms = a_sparc(g, w)
            t = perihelia(g, a, w)
            q = qumond_q(Nu(g, w), 2.32e-10 / a, angular_order=128, radial_order=512, log_v_bound=14.0)
            z = (q2_si(q.q, a) - MEAN) / SIG
            worst = max(abs(v[1]) for v in t.values())
            print(f"{g:6.3f} {a:10.3e} {rms:7.4f} {t['Saturn'][0]:13.4g} {t['Saturn'][1]:9.3g} {t['Mars'][1]:9.3g} {worst:9.3g} {str(worst <= 3):>6} {z:8.2f}")
        res = []
        for g in np.round(np.arange(0.70, 1.0001, 0.01), 2):
            a, _ = a_sparc(g, w)
            res.append((g, max(abs(v[1]) for v in perihelia(g, a, w).values())))
        ok = [g for g, z in res if z <= 3]
        print(f'  perihelion floor at 3 sigma: gamma = {ok[0]}; contiguous to 1.00: {len(ok) == round((1.0 - ok[0]) / 0.01) + 1}')
