#!/usr/bin/env python3
"""Cassini-passing compander (Upsilon_d 1.2-1.4) vs DiskMass vertical dispersions, by scaling a published MOND fit.

Baseline (published, read verbatim from the arXiv abstracts 2026-11-29):
  Angus et al. 2015 (arXiv:1505.05522, MNRAS 451, 3551): QUMOND solver on 30 DiskMass discs, best-fit Upsilon_K ~ 0.55 +- 0.15,
  and the DiskMass sigma_z is matched only with h_z 200-400 pc, a factor ~2 below edge-on calibrations.
  Milgrom 2016 (arXiv:1511.08087): sigma_MOND/sigma_DiskMass = eta ~ 1.3 on average, r-independent; a 25 % underestimate of
  sigma reconciles. Aniyan et al.: single-population sigma plus old-population h_z underestimates Sigma by ~2 (sigma by ~sqrt 2).
Scaling: vertical gravity at the disc g_z = nu(y) * 2 pi G Sigma_bar (thin-disc QUMOND); Sigma_bar -> k Sigma_bar with
  k = Upsilon_pass / Upsilon_MOND (SPARC: compander pass 1.2-1.4 vs MOND delta=1 median 0.51 -> k = 2.4-2.7);
  sigma_z^2 proportional to g_z h_z at fixed h_z, so sigma ratio = sqrt(k nu(k y)/nu(y)). Gas neglected (HSB DiskMass discs).
"""
import numpy as np
from scipy.optimize import brentq


def nu_simple(y):
    return 0.5 + np.sqrt(0.25 + 1 / y)


def nu_comp(y, g):
    # compander with deep a0 = a0'/g normalised to 1: g_N = g_obs * tanh(g ln(1 + g_obs/g))
    x = brentq(lambda xx: xx * np.tanh(g * np.log1p(xx / g)) - y, y, y * 1e3 + 10)
    return x / y


ETA_MOND = 1.3  # Milgrom 2016 average sigma_M / sigma_DMS
for k in (2.4, 2.7):
    for y in (0.5, 1, 2, 5):
        for lab, fn in (("simple nu", nu_simple), ("compander g=3", lambda yy: nu_comp(yy, 3.0))):
            r = np.sqrt(k * fn(k * y) / fn(y))
            print(f"k={k} y={y:<3} {lab:13s} sigma x{r:.3f}  -> sigma_pred/sigma_DMS = {ETA_MOND*r:.2f}"
                  f"  (Sigma factor {(ETA_MOND*r)**2:.2f}; h_z needed /{(ETA_MOND*r)**2/1:.1f} vs edge-on at the DMS sigma)")
print("Aniyan correction: sigma x ~1.41 (Sigma x2). MOND needs 1.3; the Cassini-passing compander needs 1.74-2.13.")
