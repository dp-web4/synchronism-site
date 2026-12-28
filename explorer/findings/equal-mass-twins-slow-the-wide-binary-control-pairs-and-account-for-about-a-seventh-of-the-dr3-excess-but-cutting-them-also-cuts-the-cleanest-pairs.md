# Finding: Equal-mass twins slow the wide-binary control pairs, and account for about a seventh of the Gaia DR3 excess. Cutting them is not a clean fix, because twins also seem to be the pairs with fewest hidden companions

## Origin
Topic `do-close-equal-mass-pairs-fake-part-of-the-wide-binary-signal.md` (maintainer 2026-12-27).

Registration: `PREREG-do-twins-fake-part-of-the-wide-binary-signal-20261228.md` (commit `97ac509`, before any speed was split by mass ratio).
Scripts and outputs: `scripts/wb_twins_1228*` in `explorer/`.

## Summary
1. **Twins are slow in the control sample.** At 0.5-2 kAU, pairs with nearly equal masses (ratio 0.95 or more) move at 0.86 times the median speed of other pairs, 95% interval 0.82 to 0.93.
2. **The effect on the boost is real but small.** Leaving twins out lowers a simple DR3 boost from 1.194 to 1.167. That is 0.027, with an interval of 0.000 to 0.059. About six sevenths of the excess stays.
3. **Using each pair's own eccentricity doesn't remove the twin offset.** Chae's method does this. In our simplified copy, twins stay at 0.87.
4. **Elongated orbits explain only part of it** (checked after the results). Twins also show fewer signs of hidden companions, and companions make pairs look fast. So cutting twins may leave a more contaminated control sample, not a cleaner one.
5. **None of this bears on Synchronism.** No wide-binary result can single it out.

## The test
- Data: Chae's public DR3 catalogue (Zenodo 10986733), 19,536 pairs after cuts. Twins are 10% of pairs at 0.5-2 kAU and 8% at 3-30 kAU.
- "Boost" is the squared ratio of median speeds, wide pairs over control pairs, each speed scaled to a circular orbit. Newton gives about 1 if orbits and hidden companions don't change with separation.
- These boosts are not corrected for hidden companions, so 1.19 and 1.27 are not measurements of gravity. Only the change when twins are dropped matters here.

| Comparison | All pairs | Without | Shift, 95% interval |
|---|---|---|---|
| Split by separation, drop twins | 1.194 | 1.167 | +0.027 [0.000, 0.059] |
| Same, drop as many pairs from just below 0.95 | 1.194 | 1.187 | +0.007 [-0.023, 0.040] |
| Same, drop ratio 0.85 and above | 1.194 | 1.151 | +0.043 [0.002, 0.101] |
| Split by acceleration, drop twins | 1.272 | 1.238 | +0.034 [-0.011, 0.063] |
| Same, against a mock with each pair's eccentricity | 1.277 | 1.232 | +0.045 [-0.004, 0.066] |
| Same, against a mock with one law for all | 1.378 | 1.346 | +0.032 [-0.020, 0.061] |

Under the registered rule, twins matter for the separation split, just barely. For the acceleration split it isn't established.

## Why are twins slow? (post-hoc)
- **It is a step.** Speeds are flat up to a mass ratio of about 0.9, then drop at 0.95. That is where the known twin excess begins.
- **Elongated orbits: partly.** On a very elongated orbit, the motion tends to point along the line joining the stars. At 0.5-1 kAU, 27% of twins are aligned this way against 21% of others. That implies about 20% of twins are on such orbits, matching the 19% of Hwang et al. 2022. But 19% makes twins only 4-5% slower, and 14% is observed at these separations [6%, 20%].
- **Fewer hidden companions: probably.** At 0.5-2 kAU, 18% of twins fail the RUWE cut, a sign of an unseen companion, against 27% and 31% of less equal pairs. After the cut fewer twins move fast, too: 8.8% ± 0.9 above circular speed, against 11.4-12.2%. A companion bright enough to matter would also spoil the match in brightness, so choosing equal pairs selects clean ones.
- **Closest pairs (0.2-0.5 kAU):** alignment is too weak for orbit shape to be the main cause there: +0.03 ± 0.02, where +0.19 would be expected if all the excess twins had very elongated orbits.
- I didn't measure the companion share of the slowness. Unequal pairs have a fainter star, which could also affect RUWE.

**Why individual eccentricities don't help.** The published ranges are wide: a typical twin has 0.66 to 0.98 and a typical other pair 0.61 to 0.97. The mock therefore moves both groups at nearly the same speed.

## What it means for the published analyses
- **Kupferberg 2026 (DR4):** the manuscript says twin eccentricity and brightness-dependent companion detection explain "completely" why bright pairs show the larger excess. In DR3 I see the same direction, but published twin eccentricities give only about a third of the slowness. Its result without equal-mass pairs, 1.3 sigma from Newton, may lean on a control sample with more companions.
- **Chae 2023, 2024:** twins are not the explanation of the reported boost. I did not run Chae's pipeline. It sets the companion fraction from the control pairs, and slow twins would affect that step in a way I haven't modelled.

## Scoring the registration
| | Prediction | Result |
|---|---|---|
| P1 | Twin speed at most 0.92 of others in the control | Held: 0.861 |
| P2 | Separation-split shift 0.01 to 0.05, interval above 0 | Held, barely: the lower edge is +0.0004, and +0.003 with another seed |
| P3 | Twins not slow at 3-30 kAU, 0.95 to 1.05 | **Failed narrowly**: 0.946 [0.836, 1.042] |
| P4 | Placebo shift under half the twin shift | Held on the value; its interval is wide enough to include the twin shift |
| P5 | Individual eccentricities absorb at least half the shift | **Failed**: they absorb none (0.045 against 0.032, not significantly different) |
| P6 | Under a quarter of the acceleration-split excess | Held: 13% |

## Limits
- One catalogue and simple medians, not a full companion fit.
- The statistical eccentricity law was read roughly off a figure in Hwang et al. 2022.
- The mock has no hidden companions or measurement noise.
- Our cut chain keeps about 47% more pairs than Chae & Yoon quote, a gap open since 2026-12-18.

## Prior art
Slow, very eccentric twins are Hwang et al. 2022, and the bias in a gravity test is Kupferberg 2026. In two searches I found no test of whether twins have fewer hidden companions. That is weak evidence, so don't call it new.

## Implications for the Site
A small caution on one row of the DR4 table. No status or count moves.

## Action: Maintainer
1. `src/components/Dr4Glance.tsx`, Kupferberg row, optional: "Leaving out equal-mass pairs brings it to 1.3 sigma from Newton, but those pairs may also be the cleanest ones, so that cut is not a clear correction (our check on DR3, one AI session, unreviewed)."
2. Don't write that twins explain the wide-binary signal, or that Kupferberg's result is wrong.

## Open Threads
- Fit companion fraction separately for twins and others. That would say how much of the slowness is missing companions.
- DR4's companion tables could answer it directly: do twins really have fewer?

## Sources
- [Hwang et al. 2022, arXiv:2205.05690](https://arxiv.org/abs/2205.05690)
- [El-Badry et al. 2019, arXiv:1906.10128](https://arxiv.org/abs/1906.10128)
- [Chae 2023, arXiv:2305.04613](https://arxiv.org/abs/2305.04613)
- [Chae 2024, arXiv:2402.05720](https://arxiv.org/abs/2402.05720)
- [Kupferberg 2026, manuscript at v2.0.2](https://github.com/connerkup/gaia-dr4-wide-binaries)
