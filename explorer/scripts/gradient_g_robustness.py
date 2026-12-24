"""Unregistered follow-up to gradient_g_sun_and_pulsar.py: how the 74-law count and the limit move under weaker inputs.
Usage: python3 -I gradient_g_robustness.py CENSUS.csv
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gradient_g_sun_and_pulsar as M     # noqa: E402

rows, _, _ = M.B.load(sys.argv[1], 0.2)
G = M.Y.laws()
rng = np.random.default_rng(1224)
for ell in (1.0, 3.0, 10.0):
    g, _, rho = M.grad_ln(rows, "gauss", ell, 0.0)
    cases = {"as registered": M.fit(g)[2], "errors x10": M.fit(g, infl=10)[2],
             "INPOP15a Mercury+Saturn": M.fit(g, M.P.INPOP15A_C1)[2], "algebraic law": M.fit(g, kappa=-1 / 3)[2],
             "algebraic, errors x10": M.fit(g, infl=10, kappa=-1 / 3)[2], "lunar ranging 2021": M.LLR[ell]}
    print(f"l={ell:g} pc: " + "; ".join(f"{k} {v:.1e} -> {sum(L.s(rho) > v for L in G)}/74" for k, v in cases.items()))
    # planar edge of the local cloud, 0.009 Msun/pc^3 dropping to 0 at the Sun, random direction (an over-estimate for l > ~2 pc)
    edge = M.B.RHO_GAS_LOCAL / (np.sqrt(2 * np.pi) * ell) / rho
    u = rng.normal(size=(4000, 3))
    u /= np.linalg.norm(u, axis=1)[:, None]
    q = np.percentile([M.fit(g + edge * x)[2] for x in u], [2.5, 50, 97.5])
    print(f"     gas edge gradient {edge:.3g}/pc against stars {np.linalg.norm(g):.3g}/pc: limit {q[0]:.1e} to {q[2]:.1e} (median {q[1]:.1e})")
g, _, _ = M.grad_ln(rows, "gauss", 1.0, 0.0)
print("sky check: gradient direction at 1 pc, angle to Alpha Cen = %.1f deg" % np.degrees(np.arccos(
    g @ M.to_ecl(M.B.unitvec(219.9, -60.83)) / np.linalg.norm(g))))
# Iorio 2011 Table 1 e-dot uncertainties with the measured coefficient |de/dt| = psi mu/(2 a^2 n), best projection
for nm, sig in (("Venus", 1.8e-13), ("Earth", 5e-14), ("Mars", 5e-14)):
    a, e = M.P.PLANETS[nm]
    a *= M.P.AU
    psi = 2 * (sig / M.P.YR) * a * a * np.sqrt(M.P.GM / a ** 3) / M.P.GM
    print(f"Iorio 2011 {nm}: dG/G over a = {psi * a:.1e} with the integrated coefficient; {psi * a * e * e / 2 / (1 - e * e):.1e} with his printed one")
