#!/usr/bin/env python3
"""Arm D with the measured u0(G) (chi2 statistic over RUWE, from wb_tail_vs_cuts_1217 output), and Arm B with the single-star RUWE pass rate
of our kernel (sd 0.12 at 35 dof) instead of 1. Seeds differ from the first run on purpose."""
import numpy as np
import wb_rate_gap_1217 as Z
import wb_pss_rebuild_1217 as P

U = lambda G: np.interp(G, [10, 12, 14, 16], [1.49, 1.36, 0.98, 1.02])
Z.arm_D(np.random.default_rng(99), u0=U)

print("\n=== Arm B, our kernel, with p0 = chance a single star passes RUWE<1.2 in our noise model")
rng = np.random.default_rng(100)
p0 = (np.sqrt(rng.chisquare(35, 400000) / 35) < 1.2).mean()
M1, M2, d = Z.pss_hosts(rng, 40000)
tt, tn, ob = np.zeros(3), np.zeros(3), 0.0
for i in range(1, 7):
    s = 10 ** rng.uniform(np.log10(P.EDGE[i]), np.log10(P.EDGE[i + 1]), len(M1))
    X = Z.Pairs(rng, M1, M2, d, s, lambda r, M, d, s: Z.comp_ours(r, M, d, s))
    k1, k2 = Z.cut(X.c1, X.G1), Z.cut(X.c2, X.G2)
    w = P.NBT[i]
    tt += w * np.array(X.coef(lambda v: v >= 1.5, k1, k2, p0=p0))
    tn += w * np.array(X.coef(lambda v: v < 99, k1, k2, p0=p0))
    ob += w * 0.185 * P.TAB2[i, 2] / 100
print("p0 = %.3f, F = %.3f (0.220 with p0 = 1)" % (p0, Z.solve(tt, tn, ob / P.NBT[1:7].sum())))
