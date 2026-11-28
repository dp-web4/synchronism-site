"""Cassini calibration vs DHF24 / Park+26: Part A (Q2 instrument) and Part D (SPARC-free Sun-boost cap).
Explorer 2026-11-28. PREREG: findings/PREREG-cassini-calibration-against-dhf24-and-park26-20261128.md (commit 3cc8d11).
"""
import sys
import numpy as np
from scipy.optimize import brentq

sys.path.insert(0, '/home/dp/ai-workspace/Synchronism/simulations')
from sparc_cassini_q2 import TanhLogNu, qumond_q, q2_si, nu_rar  # noqa: E402

PARK_MEAN, PARK_SIG = 1.6e-27, 1.8e-27
DHF_MEAN, DHF_SIG = 3e-27, 3e-27


def nu_delta(d):
    def f(y):
        y = np.asarray(y, dtype=float)
        with np.errstate(over='ignore', under='ignore'):
            return (-np.expm1(-y ** (d / 2.0))) ** (-1.0 / d)
    return f


def Q2(nu, a0, ge, ang=128, rad=512):
    r = qumond_q(nu, ge / a0, angular_order=ang, radial_order=rad, log_v_bound=14.0)
    return q2_si(r.q, a0), r.e_n


def boost(nu, a0, ge):
    _, en = Q2(nu, a0, ge)
    return float(nu(np.array([en]))[0])


print("=== A0: DHF24 sigma formula from their printed numbers ===")
for lab, q, s, pub in (("Tab1 row1", 29.2, 0.4, 8.7), ("noB noEFE", 14.3, 2.9, 2.7), ("noB AQUAL", 10.9, 2.9, 1.9)):
    sg = (q - 3) / np.hypot(3, s)
    sp = (q - 1.6) / np.hypot(1.8, s)
    print(f"  {lab:10s} DHF formula {sg:5.2f} (pub {pub}) | same PPD vs Park {sp:5.2f}")

print("\n=== A1: Park+26 Sec IV.C identity ===")
q, en = Q2(nu_rar, 1.02e-10, 2.32e-10)
q2h, _ = Q2(nu_rar, 1.02e-10, 2.32e-10, 192, 768)
print(f"  Q2 {q:.4e} (pub 3.387e-26, rel {q/3.387e-26-1:+.4f}); e_N {en:.4f} (pub 1.643); conv {q2h/q-1:+.1e}")

print("\n=== A2: DHF24 Tab1 row1 (RAR, a0 1.03) -> which g_ext gives 29.2? ===")
for ge in (2.00e-10, 2.142e-10, 2.274e-10, 2.32e-10, 2.48e-10):
    print(f"  g_ext {ge:.3e}: Q2 {Q2(nu_rar, 1.03e-10, ge)[0]*1e27:6.2f}e-27")
gsol = brentq(lambda g: Q2(nu_rar, 1.03e-10, g)[0] - 29.2e-27, 1.0e-10, 2.6e-10, xtol=1e-14)
print(f"  g_ext solving Q2 = 29.2e-27: {gsol:.4e}")

print("\n=== A3: DHF24 delta 5, a0 1.45 -> 6e-27 ===")
for ge in (2.00e-10, 2.32e-10, 2.48e-10):
    print(f"  g_ext {ge:.2e}: Q2 {Q2(nu_delta(5.0), 1.45e-10, ge)[0]*1e27:6.2f}e-27")

print("\n=== A4: DHF24 Tab2 no-bulge rows ===")
for d, a0, pub in ((1.97, 0.99e-10, 14.3), (2.49, 1.10e-10, 10.9), (0.97, 1.02e-10, 29.4), (1.28, 1.04e-10, 25.5)):
    vals = [Q2(nu_delta(d), a0, ge)[0] * 1e27 for ge in (2.00e-10, 2.32e-10)]
    print(f"  delta {d:4.2f} a0 {a0:.2e}: Q2@2.00 {vals[0]:6.2f} (rel {vals[0]/pub-1:+.3f}), @2.32 {vals[1]:6.2f}  pub {pub}")

print("\n=== Cassini-only 2-sigma pass curve, delta family: smallest delta with Q2 <= mean + 2 sig ===")
print("  a0      | DHF(9.0) g2.00 g2.32 | Park(5.2) g2.00 g2.32")
for a0 in (0.90e-10, 0.99e-10, 1.10e-10, 1.20e-10, 1.25e-10, 1.45e-10):
    row = []
    for ceil in (DHF_MEAN + 2 * DHF_SIG, PARK_MEAN + 2 * PARK_SIG):
        for ge in (2.00e-10, 2.32e-10):
            f = lambda d: Q2(nu_delta(d), a0, ge)[0] - ceil
            row.append(brentq(f, 0.6, 30.0, xtol=1e-3) if f(0.6) > 0 and f(30.0) < 0 else float('nan'))
    print(f"  {a0:.2e} | {row[0]:6.2f} {row[1]:6.2f} | {row[2]:6.2f} {row[3]:6.2f}")

print("\n=== D1: delta family, a0 1.02, a_e 2.32: boost at the Park 2-sigma edge ===")
ceil = PARK_MEAN + 2 * PARK_SIG
dE = brentq(lambda d: Q2(nu_delta(d), 1.02e-10, 2.32e-10)[0] - ceil, 0.6, 30.0, xtol=1e-4)
print(f"  delta_edge {dE:.3f}, boost nu(e_N) {boost(nu_delta(dE), 1.02e-10, 2.32e-10):.5f}")
for d in (1.0, 2.0, 3.0, 5.0, 8.0):
    q, _ = Q2(nu_delta(d), 1.02e-10, 2.32e-10)
    print(f"    delta {d}: Q2 {q*1e27:7.2f}e-27, boost {boost(nu_delta(d), 1.02e-10, 2.32e-10):.5f}")

print("\n=== D2: tanh-log family, max Sun boost among Park-2-sigma passers ===")
best = (0, None)
rows = []
for g in (0.3, 0.489, 0.7, 1.0, 1.5, 2.0, 3.0, 4.0, 6.0, 10.0):
    nu = TanhLogNu(g)
    for a0 in (0.5e-10, 0.75e-10, 1.0e-10, 1.5e-10, 2.0e-10, 3.0e-10, 4.0e-10):
        for ge in (2.00e-10, 2.32e-10, 2.48e-10):
            try:
                q, en = Q2(nu, a0, ge)
            except Exception as e:  # noqa: BLE001
                print('  fail', g, a0, ge, e)
                continue
            b = float(nu(np.array([en]))[0])
            rows.append((g, a0, ge, q, b))
            if q <= ceil and b > best[0]:
                best = (b, (g, a0, ge, q))
print(f"  max boost among passers: {best[0]:.5f} at gamma, a0, g_ext, Q2 = {best[1]}")
print("  per gamma at g_ext 2.32: a0 -> (Q2e-27, boost)")
for g in (0.3, 0.489, 1.0, 2.0, 3.0, 6.0, 10.0):
    s = '  '.join(f"{a0*1e10:.2f}:({q*1e27:6.1f},{b:.3f})" for gg, a0, ge, q, b in rows if gg == g and ge == 2.32e-10)
    print(f"  g {g:5.3f} {s}")
# convergence spot-check at the best passer and at gamma 0.3
if best[1]:
    g, a0, ge, q = best[1]
    qh, _ = Q2(TanhLogNu(g), a0, ge, 192, 768)
    print(f"  conv best passer: Q2 {q:.4e} vs high-order {qh:.4e}")
