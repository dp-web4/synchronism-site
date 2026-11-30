"""POST-HOC (explorer 2026-11-30): the 11-29 Angus et al. 2015 DiskMass scaling, evaluated for the compander's gamma -> inf
limit (mu = tanh(x')) at the disc M/L centres where the tanh-limit Cassini run sits near 2 sigma.
sigma ratio vs MOND's own fit = sqrt(k nu(k y)/nu(y)); sigma_pred/sigma_DMS = 1.3 * ratio (Milgrom 2016 eta for MOND).
k brackets: mu_d / 0.55 (Angus Upsilon_K, as in the 11-29 registered stake) and mu_d / 0.77 (MOND's calibrated free centre on
the same SPARC footing, the lenient bracket). y = g_N/a0 at the disc, 0.5-5. Caveat: K vs 3.6 um, a scaling not a solver.
"""
import sys
import numpy as np
from scipy.optimize import brentq


def nu_tanh(y):
    x = brentq(lambda xx: xx * np.tanh(xx) - y, 1e-12, y + 10)
    return x / y


def nu_simple(y):
    return 0.5 + np.sqrt(0.25 + 1 / y)


mus = [float(v) for v in sys.argv[1].split(',')] if len(sys.argv) > 1 else [0.9, 1.0, 1.1]
for mu in mus:
    for ref in (0.55, 0.77):
        k = mu / ref
        row = []
        for y in (0.5, 1, 2, 5):
            r = np.sqrt(k * nu_tanh(k * y) / nu_tanh(y))
            row.append(f"y={y}: x{r:.3f} -> {1.3*r:.2f}")
        print(f"mu_d {mu:.2f} k=mu/{ref} = {k:.2f} | " + " | ".join(row))
print("Aniyan young-population correction ~ x1.41 in sigma; MOND alone needs 1.3.")
