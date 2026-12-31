# PRE-REGISTRATION: can the dark-matter-density switch sit below the Sun and still lower the Hubble constant? (2026-12-31)

Topic: `can-the-dark-matter-density-switch-sit-below-the-sun-and-still-lower-the-hubble-constant.md`.
Written after reading the paper's source (arXiv:1907.03778) and collecting its inputs, and before computing any density or fraction.

**What I already know, so it is not a blind prediction:**
- The paper's Figure of densities (histograms centred near 10^7.1, width about 0.5 dex) and its numbers: 45% unscreened, H0 = 71.8 at dG/G = 0.03.
- One hand estimate from the paper's halo row for N4258: density 8e6 at 12 kpc, so a good part of N4258 lies below the switch.

## Method, fixed now
- **Halos:** NFW with the paper's virial radius, mass and concentration for each host, with its scatters. Mass and radius move together; concentration independent (main case). Distance from the centre r = sqrt(3/2) R, as in the paper.
- **Cepheids:** positions and errors for the 19 hosts and N4258 from the SH0ES 2022 release (`R22_orig19_NIR.out`), because the 2016 table could not be downloaded today. These are the same hosts re-measured, not the same list. Centres from NED or Sesame.
- **H0:** the paper's equations for distance, galaxy weights and mean (its k, K and weighted sum), A = 1.3, B drawn from its table.
- **Switch:** G = G_N [1 + e/(1+(rho/rho0)^q)]. A step is q = infinity.
- **Moon:** |d ln G/d ln rho| at the Sun below 1.2e-5 (yesterday's range 0.9e-5 to 4e-5). The Sun sits at 1.0e7 Msun/kpc3. For each q this fixes the highest allowed rho0.
- **Size of e:** (a) fixed at 0.03; (b) raised to the paper's own Cepheid-against-TRGB 5 sigma limit at the new unscreened fraction, read off its figure (0.070 at 10%, 0.049 at 20%, 0.0385 at 30%, 0.032 at 45%). Below 10% the figure stops; I hold e at 0.070 there and say so.
- **Kept shift** = (74.03 - H0) divided by the rebuilt shift for the paper's own case (step at 1e7, e = 0.03).

## Gate
The rebuilt paper case must give an unscreened fraction of 0.38 to 0.52 and H0 between 71.5 and 72.1. If it doesn't, stop and report that.

## Predictions
| # | Prediction | Fails if |
|---|---|---|
| D1 | A step 2.8 times below the Sun leaves fewer than 20% unscreened | 20% or more |
| D2 | q = 10, e = 0.03: less than 40% of the shift is kept | 40% or more |
| D3 | q = 10, e raised to the TRGB limit: between 35% and 65% is kept | outside |
| D4 | q = 4, e raised: less than 35% is kept | 35% or more |
| D5 | By the paper's own halo row, at least 30% of N4258's Cepheids lie below 1e7, though the paper takes them all as screened | below 30% |
| D6 | Letting N4258 respond like the hosts removes under 15% of the shift at its weight in Riess et al. 2019 (about 12%), but more than half when N4258 is the only anchor | either part |

## Reading rule
- "The model keeps its purpose" at a given q means at least half the shift is kept in case (b).
- If q = 10 fails that and only near-steps pass, say: lunar ranging leaves only sharp switches useful for the Hubble constant. Do not say the model is excluded.
- Robustness, reported but not scored: concentration anti-correlated with mass, no halo scatter, the Moon limit's range, the Sun at 1.6e7.
- Nothing here bears on Synchronism. No count moves whatever the result.
