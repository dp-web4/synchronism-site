#!/usr/bin/env python3
"""Sensitivity of the Banik->our-axis conversion (wb_banik_fcb_on_our_axis.py; PREREG eceeed9) to our kernel's a median,
q shape and RUWE threshold, at r_sky 5-12 kAU (the bin carrying Banik's evidence), band dv~ 0.75-5 and 1.5-5.
Plus the Banik kernel with perturbations suppressed below their own 3.2 AU linear-motion limit (crude: v * (a/3.2)^1.5)."""
import numpy as np
import wb_banik_fcb_on_our_axis as B

N = 300000
lo, hi = 5.0, 12.0
rs = B.rsky_draw(lo, hi, N)
dvb, ain = B.banik_kernel(rs, 2.52e-3)
dvb_s = dvb * np.minimum(1.0, (ain / 3.2) ** 1.5)
for band in ((0.75, 5.0), (1.5, 5.0)):
    print("band dv~ %.2f-%.0f" % band)
    for klab, kern in (("Banik kernel as published", dvb), ("Banik kernel, suppressed < 3.2 AU", dvb_s)):
        tgt = B.insample_rate_banik(0.6281, kern, *band)
        tfl = B.insample_rate_banik(0.50, kern, *band)
        print("  %s: P(band) %.3f P(>5) %.3f; R_B nominal %.3f, floor-0.5 %.3f" % (klab, ((kern >= band[0]) & (kern < band[1])).mean(), (kern > 5).mean(), tgt, tfl))
        for lab, kw, rm in (("ours default (a_med 40, q flat)", {}, 1.2), ("a_med 20", dict(a_med=20.0), 1.2), ("a_med 80", dict(a_med=80.0), 1.2),
                            ("q MDS17 shape", dict(q_mode="md17"), 1.2), ("q flat 0.02-1", dict(q_mode="flat02"), 1.2), ("RUWE < 1.4", {}, 1.4)):
            rs2 = B.rsky_draw(lo, hi, N)
            dv, k, p0, a = B.our_kernel(rs2, ruwe_max=rm, **kw)
            F1, m1 = B.solve_F(tgt, dv, k, p0, *band)
            F2, m2 = B.solve_F(tfl, dv, k, p0, *band)
            f45 = B.insample_rate_ours(0.45, dv, k, p0, *band)
            print("     %-32s F(nominal) %s  F(floor 0.5) %s  | F=0.45 gives in-sample tail rate %.3f" % (lab, "%.2f" % F1 if np.isfinite(F1) else ">1 (max %.3f)" % m1, "%.2f" % F2 if np.isfinite(F2) else ">1 (max %.3f)" % m2, f45))
