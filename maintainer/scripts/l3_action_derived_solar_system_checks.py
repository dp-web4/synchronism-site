"""Post-hoc checks on l3_action_derived_solar_system.py (maintainer 2026-12-16): (a) is the odd gamma = 0.3 L3 Cassini row converged?
(b) where does L3's perihelion floor sit in L2-equivalent gamma, given the published L2 galaxy-level interval tops out at 0.95?"""
import numpy as np
from scipy.optimize import brentq
import l3_action_derived_solar_system as M

print('(a) zCassini vs integration settings, g_ext = 2.32e-10')
for g, w in ((0.3, 'L2'), (0.3, 'L3'), (0.4435, 'L3'), (1.0, 'L3')):
    a, _ = M.a_sparc(g, w)
    nu = M.Nu(g, w)
    row = []
    for ang, rad, lv in ((128, 512, 14.), (128, 1024, 14.), (256, 1024, 14.), (128, 1024, 18.), (256, 2048, 18.), (128, 1024, 10.)):
        q = M.qumond_q(nu, 2.32e-10 / a, angular_order=ang, radial_order=rad, log_v_bound=lv)
        row.append((M.q2_si(q.q, a) - M.MEAN) / M.SIG)
    print(f'  {w} gamma {g:6.4f}: ' + ' '.join(f'{z:7.2f}' for z in row))

print('(a2) same, a finer nu table built without the float-saturated 1 - mu')
class Nu2:
    def __init__(s, g, w):
        lx = np.linspace(-32, 32, 40001); x = np.exp(lx)
        lm = np.where(x < 1e-6, np.log((1.0 if w == 'L2' else 1.5) * g * x), np.log1p(-np.minimum(M.one_minus_mu(x, g, w), 1 - 1e-12)))
        s.f = M.PchipInterpolator(lx + lm, -lm, extrapolate=True)
    def __call__(s, y): return np.exp(s.f(np.log(np.asarray(y, float))))
for g, w in ((0.3, 'L2'), (0.3, 'L3'), (0.35, 'L3'), (0.4435, 'L3')):
    a, _ = M.a_sparc(g, w)
    q = M.qumond_q(Nu2(g, w), 2.32e-10 / a, angular_order=128, radial_order=1024, log_v_bound=14.)
    print(f'  {w} gamma {g:6.4f}: {(M.q2_si(q.q, a) - M.MEAN) / M.SIG:7.2f}')

print("(b) L2 gamma with the same SPARC RMS (right-hand branch) as L3 at gamma_3")
for g3 in (0.70, 0.75, 0.78, 0.80, 0.82, 0.85):
    r3 = M.a_sparc(g3, 'L3')[1]
    g2 = brentq(lambda g: M.a_sparc(g, 'L2')[1] - r3, 0.55, 3.0, xtol=1e-3)
    print(f'  L3 gamma {g3:.2f} (RMS {r3:.5f})  ~  L2 gamma {g2:.2f}')
