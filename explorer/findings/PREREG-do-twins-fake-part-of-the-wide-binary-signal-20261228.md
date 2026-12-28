# PREREG: do equal-mass twins fake part of the wide-binary signal? (2026-12-28)

Written before any speed was split by mass ratio in this catalogue. Earlier sessions used the same catalogue for other questions (12-17, 12-18), never by mass ratio.

## Gate from the topic
- **Chae 2023, 2024:** each pair's eccentricity is drawn from Hwang et al. 2022's range for that pair, so twins are partly covered. The reference is the high-acceleration bin, used to set the hidden-companion fraction.
- **Kupferberg 2026 and separation-split ratios:** one eccentricity law for all pairs. Twins are not covered.
- **Size from published numbers only** (15% twins at 0.5-1 kAU, medians 0.467 and 0.544, 6% twins when wide): about 0.02-0.04 in a boost built from medians. Above the 0.01 stop line, so run.

## Data
Zenodo 10986733 (md5 1b6c5063163a4e6c07043d13aeb70f55), cut chain of `scripts/wb_tail_repro_1218_sample.py`, RUWE < 1.2 for both stars, speeds clipped at 1.5. Twin: q >= 0.95 from catalogue masses. Boosts are in g.

## Estimators
- **E1 separation split:** (median wide / median control)^2. Control 0.5-2 kAU; wide 2-30 kAU with g_N < 2e-10 m/s^2.
- **E2 acceleration split:** same, control g_N >= 1e-9, weak g_N < 1e-10.
- **E3 Chae-like:** E2 cells, each median log speed compared with a Newtonian mock of the same pairs. Two versions: *individual* eccentricities (catalogue ranges) and *statistical* (one law by separation, Hwang's gamma_e(s)).

Shift = boost with all pairs minus boost without twins. Intervals: 95%, bootstrap over pairs, same resample for both terms.

## Predictions
| | Prediction |
|---|---|
| P1 | In the 0.5-2 kAU control, twin median / non-twin median <= 0.92 |
| P2 | E1 shift is 0.01 to 0.05 and its interval excludes 0 |
| P3 | At 3-30 kAU twins are not slow: ratio 0.95 to 1.05 |
| P4 | Placebo: dropping an equal number of pairs from the q band just below (q < 0.95 downward) shifts E1 by less than half the twin shift |
| P5 | Individual eccentricities absorb at least half of the E3 shift seen with statistical ones |
| P6 | In E2 the shift is less than a quarter of (boost - 1), so twins do not explain the DR3 signal |

## Reading rule
"Twins matter" for an estimator if its shift is >= 0.02 with an interval above 0. Dropping q >= 0.85 (Kupferberg's cut) is reported too, unscored.

No outcome bears on Synchronism.
