#!/usr/bin/env python3
"""Solar-System quadrupole at the MIGHTEE-HI/LADUMA 2026 shape fit (arXiv:2608.03576v2 sec 4.3: delta 4.1 +1.4/-0.68, a0 1.86 +/- 0.06).
Exploratory, one session, not registered. Same instrument as TEST-25 (Synchronism/simulations/sparc_cassini_q2.py), which reproduces
the Q2 values printed by DHF24 and Park+26 to 0.3 % (explorer 2026-11-28). Scored with Park+26's Q2 = (1.6 +/- 1.8)e-27 s^-2.
Convention as DHF24: the least harsh g_ext in [2.00, 2.48]e-10. Control row: DHF24's printed delta 5, a0 1.45 -> 6e-27.
The joint (a0, delta) posterior is not public here, so corners of the 1-sigma box are used; no PPD width is added.
"""
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
from cassini_q2_mond_interpolating_functions import nu_delta, inst, z_of

def least(nu, a0):
    rows = [(abs(z_of(nu, a0 * 1e-10, g)[0]), g, z_of(nu, a0 * 1e-10, g)) for g in (2.00e-10, 2.32e-10, 2.48e-10)]
    _, g, (q2, z, _) = min(rows, key=lambda r: r[0])
    return q2, z, g

print('delta-family        a0     Q2(1e-27)   z    g_ext')
for d, a0, tag in [(5.0, 1.45, 'DHF24 control: 6.0'), (1.0, 1.50, 'MIGHTEE d=1 fit'), (4.1, 1.86, 'MIGHTEE best'), (3.42, 1.86, 'low d'),
                   (5.5, 1.86, 'high d'), (5.5, 1.80, 'high d, low a0'), (8.0, 1.86, 'd = 8'), (12.0, 1.86, 'd = 12')]:
    q2, z, g = least(nu_delta(d), a0)
    print(f'd={d:5.2f}  a0={a0:.2f}  {q2*1e27:8.2f}  {z:+6.2f}  {g:.2e}   {tag}')
print('compander at the a0-prime that best matches the MIGHTEE curve')
for gam, a0p in [(0.5, 0.644), (2.0, 3.275), (3.0, 5.050)]:
    q2, z, g = least(inst.TanhLogNu(gam), a0p)
    print(f'gamma={gam:3.1f} a0p={a0p:.3f}  {q2*1e27:8.2f}  {z:+6.2f}  {g:.2e}')
