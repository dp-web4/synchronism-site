#!/usr/bin/env python3
"""Post-hoc arm (addendum 60d7170): does the parent's companion rate rise with host mass? Reuses wb_tail_vs_cuts_1217 state.
Also: how much of the no-cut tail could be chance pairs (R_chance limits) and the F spread over kernel variants."""
import numpy as np
import wb_tail_vs_cuts_1217 as A
import wb_rate_gap_1217 as Z

print("\n########## mass split, kernel", A.KERN)
Mt = A.M1 + A.M2
MQ = A.Q["M"]
# published companions per star against host mass (Offner+2023 Table 1), all separations
x, y = np.array([.11, .225, .45, 1.0, 1.18]), np.array([.21, .27, .38, .60, .62])
for i in (0, 2, 5):
    lab, m, (k1, k2) = A.LEV[i]
    for a, b in ((0.3, 0.9), (0.9, 1.2), (1.2, 1.56)):
        ms, w = (MQ >= a) & (MQ < b), (Mt >= a) & (Mt < b)
        nt, nc = (m & ms & A.tail).sum(), (m & ms & A.core_v).sum()
        Ct, Cc = A.X.coef(A.wt, k1, k2, w=w), A.X.coef(A.wc, k1, k2, w=w)
        T, e = nt / nc, np.sqrt(nt) / nc
        cf = np.interp(np.r_[A.D["M1[Msun]"][m & ms], A.D["M2[Msun]"][m & ms]], x, y).mean()
        print("%-24s M_tot %.1f-%.2f  tail %3d of %4d  F %.3f [%.3f, %.3f]   published field rate at these masses %.2f" % (lab, a, b, nt, nc, Z.solve(Ct, Cc, T), Z.solve(Ct, Cc, T - e), Z.solve(Ct, Cc, T + e), cf), flush=True)
print("\nchance pairs: tail ratio by R_chance limit (no cut; RUWE<1.2+IPD)")
for r in (0.01, 0.001, 0.0001):
    z = A.D["R_chance"] < r
    print("  R<%g: %.4f (%d)   %.4f (%d)" % (r, (A.base & z & A.tail).sum() / (A.base & z & A.core_v).sum(), (A.base & z & A.tail).sum(), (A.clean & z & A.tail).sum() / (A.clean & z & A.core_v).sum(), (A.clean & z & A.tail).sum()))
print("\nwhat removes the tail in data and in the model (ratio of T after to T before), model at F=0.3")
for i, j in ((0, 4), (4, 5), (5, 7), (0, 5)):
    la, ma, ka = A.LEV[i]
    lb, mb, kb = A.LEV[j]
    f = lambda m: (m & A.tail).sum() / (m & A.core_v).sum()
    g = lambda k: Z.count(A.X.coef(A.wt, *k), 0.3) / Z.count(A.X.coef(A.wc, *k), 0.3)
    n1, n0 = (mb & A.tail).sum(), (ma & A.tail).sum()
    print("  %-22s -> %-28s data x%.2f (+-%.2f)   model x%.2f" % (la, lb, f(mb) / f(ma), f(mb) / f(ma) * np.sqrt(1 / n1 - 1 / n0), g(kb) / g(ka)))
