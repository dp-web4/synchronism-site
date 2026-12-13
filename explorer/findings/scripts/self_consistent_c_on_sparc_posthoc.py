#!/usr/bin/env python3
"""POST-HOC (not registered) companions to self_consistent_c_on_sparc.py, explorer 2026-12-13.
(a) SC0f hit the rho_c lower bound (1e-45 kg/m3). Its rho_c -> 0 limit is K = a + gamma ln(rho/rho_med); fit that directly.
(b) Does the cap 1/tanh(h) bind on the data: share of rows whose observed boost exceeds the cap.
(c) dSph boost at a Draco-like density 2.3e-3 Msun/pc3 (needs ~70: M_1/2 ~1.7e7 vs half stellar mass ~2.5e5).
Fitted parameters copied from self_consistent_c_on_sparc_output.txt.
"""
import os
import sys
import numpy as np
from scipy.optimize import minimize

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import self_consistent_c_on_sparc as S  # noqa: E402

H, M = S.H, S.MSUN_PC3
RMED = np.median(S.RHO)


def main():
    rG = H.fit_pillarB(S.GB, S.GL, S.EL)
    w = 1.0 / (S.EL ** 2 + np.exp(rG.x[2]) ** 2)
    base = 2 * rG.fun + 3 * S.LN_N

    # (a) limit form
    def f(th):
        a, lgam, ls = th
        if not (1e-6 < np.exp(lgam) < 50 and 1e-4 < np.exp(ls) < 3):
            return 1e12
        K = a + np.exp(lgam) * np.log(S.RHO / RMED)
        return H.neglnL(np.log10(S.GB / np.clip(S.c_star(K, 0.0), S.CLIP, None)), S.GL, S.EL, ls)
    best = None
    for a in (1.05, 1.1, 1.2, 1.5, 2.0):
        for g in (1e-3, 0.005, 0.02, 0.05, 0.2):
            r = minimize(f, [a, np.log(g), np.log(0.2)], method="Nelder-Mead", options=S.NM)
            if best is None or r.fun < best.fun:
                best = r
    a, gam = best.x[0], np.exp(best.x[1])
    K = a + gam * np.log(S.RHO / RMED)
    m = np.log10(S.GB / np.clip(S.c_star(K, 0.0), S.CLIP, None))
    print(f"(a) SC0f limit K = a + gamma ln(rho/rho_med): a {a:.5f} gamma {gam:.5f} K range [{K.min():.5f}, {K.max():.5f}] "
          f"-2lnL {2*best.fun:.1f}  dBIC vs G {2*best.fun + 3*S.LN_N - base:+.1f}  (bounded fit -2714.2)  "
          f"beta_model {S.beta_of(m - S.LG, w):+.4f}")

    # (b) cap binding
    lBobs = S.GL - S.LG
    for nm, h in (("SChf", 0.1929), ("SCha", 0.2575), ("SCh0.3", 0.3), ("SCh0.1", 0.1), ("SCh0.03", 0.03)):
        cap = 1 / np.tanh(h)
        frac = np.mean(lBobs > np.log10(cap))
        gal = len(np.unique(S.GID[lBobs > np.log10(cap) + 0.1]))
        print(f"(b) {nm:8s} cap {cap:6.2f}: rows with observed boost > cap {100*frac:5.1f}%;  galaxies with a row > cap+0.1 dex {gal}/122")
    print(f"    observed boost percentiles 50/90/99/max: {np.percentile(10**lBobs,[50,90,99]).round(2)} {10**lBobs.max():.1f}")

    # (c) dSph
    rd = np.array([2.3e-3 * M])
    arms = {"F": None, "SC0f": (0.02149, 1.477e-26, 0.0), "SChf": (0.2533, 5.752e-03, 0.1929),
            "SCh0.01": (0.02461, 2.237e-20, 0.01), "SCh0.1": (0.1171, 4.203e-05, 0.1), "SCh0.3": (0.5228, 7.350e-02, 0.3),
            "SCha(V=10)": (2.0, 0.028 * 10 ** 0.5, 0.2575)}
    for nm, p in arms.items():
        if p is None:
            C = H.C_tanh(rd / (4.400e-06 * M), 0.0462)[0]
        else:
            g, rc, h = p
            C = S.c_star(S.K_of(rd, g, rc * M), h)[0]
        print(f"(c) dSph rho 2.3e-3: {nm:11s} boost {1/max(C, S.CLIP):.3g}  (needs ~70)")


if __name__ == "__main__":
    main()
