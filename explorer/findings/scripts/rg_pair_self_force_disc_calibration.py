#!/usr/bin/env python3
"""Explorer 2026-12-11 -- rerun the 08-26 isolated-pair third-law test (exp3_momentum in
l2_vs_l3_and_the_missing_striction_force.py) at RG's DISC calibrations (DiskMass mean and joint, Cesare+2020),
not the E0 elliptical triple it was run at.  Also a host+satellite configuration.  Not pre-registered: a
sensitivity rerun of an existing, already-published-on-site computation; no criterion is attached."""
import sys
sys.argv = [sys.argv[0], 'none']
import l2_vs_l3_and_the_missing_striction_force as L
cals = [('E0 mean (as 08-26)', 0.089, 0.47, 8.3e-3), ('DMS mean', 0.56, 0.92, 7.4e-4), ('DMS joint', 0.661, 1.79, 4.3e-3)]
for lab, e0, q, rc in cals:
    L.exp3_momentum(L.refracted(eps0=e0, q=q, rho_c_pc3=rc), label=f"[toy pair, {lab}]")
for lab, e0, q, rc in cals[1:]:
    L.exp3_momentum(L.refracted(eps0=e0, q=q, rho_c_pc3=rc), NR=200, NZ=400, label=f"[toy pair, {lab}, 200x400]")
# host (5e10, a=3 kpc) + LMC-like satellite (3e9, a=1.5 kpc) at 50 kpc
for lab, e0, q, rc in cals:
    L.exp3_momentum(L.refracted(eps0=e0, q=q, rho_c_pc3=rc), sep=50.0, M1=5e10, a1=3.0, M2=3e9, a2=1.5,
                    label=f"[host+satellite 50 kpc, {lab}]")
