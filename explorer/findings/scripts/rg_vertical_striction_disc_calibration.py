#!/usr/bin/env python3
"""Explorer 2026-12-11 -- the 08-26 vertical striction/K_z profile (exp5_vertical_profile) at RG's DiskMass calibrations
instead of the E0 triple. Sensitivity rerun, no criterion attached."""
import sys
sys.argv = [sys.argv[0], 'none']
import l2_vs_l3_and_the_missing_striction_force as L
for lab, e0, q, rc in [('E0 mean (as 08-26)', 0.089, 0.47, 8.3e-3), ('DMS mean', 0.56, 0.92, 7.4e-4), ('DMS joint', 0.661, 1.79, 4.3e-3)]:
    for R in (8.0, 15.0):
        L.exp5_vertical_profile(L.refracted(eps0=e0, q=q, rho_c_pc3=rc), R=R, tag=f"[{lab}, R={R}]")
