#!/usr/bin/env python3
"""C_a (the TEST-09/10 function) vs planetary supplementary perihelion precessions.

PREREG: c_a_planetary_perihelia_PREREG.md (commit 8bd2c97, before this script).
C_a = Om + (1-Om) x/(1+x), x = (g_bar/a0)^(1/phi); g_obs = g_bar / C_a, evaluated at g_bar = GM/r^2.
Instrument: explorer/scripts/direct_tail_planetary_precession.py (Gauss equation, radial R, real a, e).
"""
import sys
import numpy as np
from scipy.optimize import brentq

sys.path.insert(0, "/home/dp/ai-workspace/synchronism-site/explorer/scripts")
import direct_tail_planetary_precession as inst  # noqa: E402

GM, MAS_CY, PLANETS, EPM, INPOP = inst.GM, inst.MAS_CY, inst.PLANETS, inst.EPM2011, inst.INPOP15A_C1
OM = 0.315
PHI = (1 + 5 ** 0.5) / 2
K = 1 / PHI


def delta_Ca(gbar, a0):
    """g_obs/g_bar - 1, computed without subtraction: (1-Om)/(Om(1+x) + (1-Om)x)... exact form below."""
    x = (gbar / a0) ** K
    C = OM + (1 - OM) * x / (1 + x)
    # 1/C - 1 = (1-C)/C, 1-C = (1-Om)/(1+x)
    return ((1 - OM) / (1 + x)) / C


def nu_simple(y):
    return 0.5 + np.sqrt(0.25 + 1 / y)


def table(a0, bounds):
    res = {}
    for name, (obs, sig) in bounds.items():
        a, e = PLANETS[name]
        pred = inst.precession(a, e, lambda r: -GM / r**2 * delta_Ca(GM / r**2, a0)) / MAS_CY
        res[name] = (pred, (pred - obs) / sig)
    return res


def main():
    print("== controls (instrument, unchanged) ==")
    for k, v in inst.controls():
        print(f"  {k}: {v:.6g}")

    for a0 in (1.05e-10, 1.010e-10, 1.2e-10):
        print(f"\n== C_a, a0 = {a0:.3e}: EPM2011 (mas/cy) ==")
        t = table(a0, EPM)
        for p, (pred, z) in t.items():
            a = PLANETS[p][0]
            print(f"  {p:8s} delta(a)={delta_Ca(GM/(a*inst.AU)**2, a0):.4e}  pred={pred:12.5g}  obs={EPM[p][0]:7.3g}"
                  f" ± {EPM[p][1]:<6.3g} z={z:11.4g}")
        ti = table(a0, INPOP)
        print("  INPOP15a C1: " + ", ".join(f"{p} z={ti[p][1]:.4g}" for p in ti))

    print("\n== escape a0: largest a0 with every EPM2011 planet |z| <= 3 ==")
    esc = None
    for la in np.arange(-10.0, -30.01, -0.05):
        t = table(10 ** la, EPM)
        if all(abs(z) <= 3 for _, z in t.values()):
            esc = 10 ** la
            worst = max(t, key=lambda p: abs(t[p][1]))
            print(f"  a0_escape ~ {esc:.3e} m/s^2 (log grid 0.05 dex), binding planet {worst} z={t[worst][1]:.2f}")
            break
    if esc is None:
        print("  none down to 1e-30")

    print("\n== boost crossings, 1/C_a vs simple-mu nu ==")
    ys = np.logspace(-4, 6, 20001)
    for label, a0a, a0m in (("common a0", 1.05e-10, 1.05e-10), ("own a0 (C_a 1.05e-10, MOND 1.2e-10)", 1.05e-10, 1.2e-10)):
        g = ys * a0a
        bCa = 1 + delta_Ca(g, a0a)
        bM = nu_simple(g / a0m)
        diff = bCa - bM
        idx = np.where(np.sign(diff[:-1]) != np.sign(diff[1:]))[0]
        roots = [brentq(lambda gg: (1 + delta_Ca(gg, a0a)) - nu_simple(gg / a0m), g[i], g[i + 1], xtol=1e-30, rtol=1e-14) for i in idx]
        print(f"  {label}: {len(roots)} crossing(s) at g = " + ", ".join(f"{r:.3e} ({r/a0a:.3f} a0_Ca)" for r in roots))
        for yy in (0.01, 0.1, 1, 2, 10, 100, 1e4):
            gg = yy * a0a
            print(f"     g = {yy:g} a0_Ca: C_a boost {1+delta_Ca(gg, a0a):.4f}  MOND nu {nu_simple(gg/a0m):.4f}")
        lo = g < (roots[0] if roots else 0)
        if roots:
            print(f"     below crossing: C_a <= MOND everywhere? {bool(np.all(diff[lo] <= 1e-12))};"
                  f" above: C_a >= MOND everywhere? {bool(np.all(diff[~lo] >= -1e-12))}")


if __name__ == "__main__":
    main()
