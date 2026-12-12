#!/usr/bin/env python3
"""Does gamma = 2 escape the Solar System under the algebraic total-acceleration reading (reading T)?

Maintainer check, 2026-12-12. Not registered; prediction written here before the first run:
  At gamma = 2, a0p = 2.2e-10 (a0p = gamma * a_M, a_M = 1.1e-10, the convention of efe_free_corner_which_acceleration.py),
  the Sun's Galactic acceleration (Newtonian 1.9e-10) is boosted by nu ~ 1.13; Saturn's is not (its total g ~ 6.5e-5).
  Relative push ~ 2.6e-11 m/s^2 -> Saturn perihelion |rate| ~ 1e4 mas/cy, vs EPM2011 -0.32 +- 0.47.
  Stake: |rate - EPM| > 3 sigma for every a0p in [0.5, 5] x 1e-10 and for >= 95% of in-plane directions.

Why: the 2026-12-12 site wording says gamma = 2 is excluded once the Solar System is added. TEST-25 shows that under the
QUMOND completion with the Galactic EFE. The direct tail (explorer finding, floor gamma >~ 0.87) does not reach gamma = 2.
This asks whether the one *local* algebraic reading on file (each body's total acceleration) also excludes it.
Reuses the integrator and controls of efe_free_corner_which_acceleration.py (site commit 3d53a42).
"""
import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq

GM = 1.32712440018e20
AU = 1.495978707e11
A_SAT, E_SAT = 9.5826 * AU, 0.0565
CY = 100 * 365.25 * 86400.0
MAS = np.degrees(1) * 3600e3
EPM_VAL, EPM_ERR = -0.32, 0.47
LON_GC, LON_PERI = 266.8, 92.4


def C(g, gam, a0p):
    return np.tanh(gam * np.log1p(g / a0p))


def true_from_newton(gN, gam, a0p):
    # g * C(g) = gN; work in units of a0p (brentq xtol is absolute)
    f = lambda u: u * C(u * a0p, gam, a0p) - gN / a0p
    return brentq(f, gN / a0p, 1e6 * (1 + gN / a0p), xtol=1e-14, rtol=1e-13) * a0p


def peri_rate(Ax, Ay, norb=12):
    n = np.sqrt(GM / A_SAT**3)
    T = 2 * np.pi / n
    r0 = A_SAT * (1 - E_SAT)
    v0 = np.sqrt(GM / A_SAT * (1 + E_SAT) / (1 - E_SAT))

    def rhs(t, y):
        r3 = (y[0]**2 + y[1]**2) ** 1.5
        return [y[2], y[3], -GM * y[0] / r3 + Ax, -GM * y[1] / r3 + Ay]

    ts = np.arange(0, norb + 1) * T
    sol = solve_ivp(rhs, (0, ts[-1]), [r0, 0, 0, v0], t_eval=ts, method="DOP853", rtol=1e-12, atol=1e-3)
    x, y, vx, vy = sol.y
    h = x * vy - y * vx
    r = np.hypot(x, y)
    ex = vy * h / GM - x / r
    ey = -vx * h / GM - y / r
    w = np.unwrap(np.arctan2(ey, ex))
    return np.polyfit(ts, w, 1)[0] * CY * MAS


print("=== Controls ===")
print(f"C1 zero perturbation: {peri_rate(0, 0):+.2e} mas/cy")
n = np.sqrt(GM / A_SAT**3)
A_test = 5e-11
formula = 1.5 * A_test * np.sqrt(1 - E_SAT**2) / (n * A_SAT * E_SAT) * CY * MAS
print(f"C2 A = 5e-11 along apsides: numerical {peri_rate(A_test, 0):+.4e}, formula |{formula:.4e}| mas/cy")
g_sat_total = GM / A_SAT**2
print(f"Saturn total Newtonian g = {g_sat_total:.2e} m/s^2")

gN_gal = 1.9e-10
ang = np.radians(LON_GC - LON_PERI)
print("\n=== gamma = 2, reading T ===")
print(" a0p(1e-10)  nu_Sun   nu_Sat-1     push(m/s^2)   rate(mas/cy, GC dir)  z vs EPM   frac dirs >3sigma")
for a0p in (0.5e-10, 1.1e-10, 2.2e-10, 3.5e-10, 5e-10):
    gS = true_from_newton(gN_gal, 2.0, a0p)
    nuS = gS / gN_gal
    nuSat_m1 = 1 / C(g_sat_total, 2.0, a0p) - 1
    push = gS - gN_gal * (1 + nuSat_m1)   # Saturn's Galactic part boosted by its own (negligible) nu
    rate = peri_rate(push * np.cos(ang), push * np.sin(ang))
    z = abs(rate - EPM_VAL) / EPM_ERR
    phis = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    rates = [peri_rate(push * np.cos(p), push * np.sin(p), norb=6) for p in phis]
    frac = np.mean([abs(r - EPM_VAL) / EPM_ERR > 3 for r in rates])
    print(f"   {a0p/1e-10:5.2f}    {nuS:7.4f}  {nuSat_m1:9.2e}   {push:10.3e}    {rate:+12.1f}       {z:9.1e}   {frac:.3f}")
