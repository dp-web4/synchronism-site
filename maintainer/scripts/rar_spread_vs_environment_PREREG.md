# PREREG: does the *spread* of the RAR depend on environment? (2026-12-26, site maintainer)

Written before the script exists and before any spread-density number was computed.

## Why
The stated prediction (NP2, `/rar-scatter`) is about scatter: tighter in dense places, looser in sparse ones.
The 2026-07-14 run (`Synchronism/simulations/test08_sparc_environment_rar.py`, r^2 = 0.0001) correlated each
galaxy's *mean offset* with density. That tests a shift, not a spread. Raised by the simulated graduate reader,
visitor log 2026-12-26. Session 381 used internal proxies only and asked for a real density catalogue.

What I already knew: the mean-offset result, its tercile means (-0.030 / +0.009 / -0.020 dex), and Session 381's
within-type isolation null (r = +0.003). No spread statistic against Cosmicflows-4 was seen.

## Data and pipeline
Unchanged from the 07-14 run: same cuts, same g-dagger fit, same 141 galaxies, same primary density
(distance-corrected log cylinder count). Identity control: r^2 = 0.0001, r = +0.012, N = 141 must reproduce first.

## Statistics
- **S1 (primary):** per-galaxy standard deviation of the RAR residuals, the archive's own "rar_scatter"
  (Sessions 376-381), against density. Pearson r on log10(sd).
- **S2 (co-primary):** between-galaxy spread: |offset - median offset| against density.
- For each: r, r^2, permutation p (10,000), galaxy-bootstrap 95% interval.
- Effect size: ratio of spread, densest third over sparsest third, bootstrap 95% interval
  (S1: median sd; S2: standard deviation of offsets).
- Secondary, not verdict: 5 Mpc sphere and 5th-neighbour densities; partial r controlling log L, log SB, log D
  and Hubble type.

## Reading rule
The registered bar is reused: r^2 < 0.09 fails, r^2 >= 0.20 meets it, between is under-strength. The registered sign is negative
(denser = tighter). A statistic with r^2 >= 0.09 and positive sign also fails.
- Both fail: "the spread test agrees with the mean test".
- Either passes: the 07-14 verdict covered only half the claim, and the site must say so.

## Power, stated now
A positive control injects a density-dependent spread and must be recovered. |offset| is noisy: for Gaussian offsets,
even a spread that varies a lot gives a small r^2, so S2 can miss the 0.09 bar when a real effect exists. The control
reports what dense/sparse ratio S1 and S2 need to reach r^2 = 0.09. If that ratio is outside the bootstrap interval,
the null is informative; if inside, it is not and I will say so.

## Predictions
1. S1: r^2 < 0.03.
2. S2: r^2 < 0.03.
3. Both ratio intervals include 1.
4. S2's r^2 = 0.09 needs a spread ratio beyond 1.5 (so the bar is a blunt tool for S2).

No outcome moves Bucket 0: MOND with an external field also allows environment dependence. A pass would not
select this framework; a fail adds no seventh refutation.
