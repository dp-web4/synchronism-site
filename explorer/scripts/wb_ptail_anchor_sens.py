#!/usr/bin/env python3
"""Sensitivity of the P_tail anchor (wb_ptail_anchor.py): F at which Newton + our kernel gives P_tail = 0.07 / 0.08 / 0.09,
r_sky 5-12 kAU, WB e-index 1.32, for kernel variants. Linear interpolation on an F grid."""
import numpy as np
import wb_hidden_companions as H
import wb_ptail_anchor as A
import wb_banik_fcb_on_our_axis as B

N = 250000
orig = H.forward
for lab, kw, rm in (("default", {}, 1.2), ("a_med 20", dict(a_med=20.0), 1.2), ("a_med 80", dict(a_med=80.0), 1.2),
                    ("q MDS17", dict(q_mode="md17"), 1.2), ("q flat 0.02-1", dict(q_mode="flat02"), 1.2), ("RUWE<1.4", {}, 1.4)):
    H.forward = (lambda kw: (lambda rng, *a, **k: orig(rng, *a, **{**k, **kw})))(kw)
    Fs = np.array([0.3, 0.4, 0.5, 0.6])
    pts = []
    for F in Fs:
        rs = B.rsky_draw(5.0, 12.0, N)
        pts.append(A.ptail(A.system_ours(F, rs, 1.32, ruwe_max=rm))[0])
    pts = np.array(pts)
    sol = [np.interp(t, pts, Fs) for t in (0.07, 0.08, 0.09)]
    print("%-14s P_tail at F=0.3/0.4/0.5/0.6: %s  -> F(0.07, 0.08, 0.09) = %.2f, %.2f, %.2f" % (lab, np.round(pts, 3), *sol))
H.forward = orig
