# PRE-REGISTRATION: are a galaxy's outer Cepheids brighter than its inner ones, as a dark-matter-density switch requires? (2026-12-31)

Follows `PREREG-can-the-dark-matter-density-switch-sit-below-the-sun-20261231.md`, whose main result I have seen.
Written before computing any period-luminosity residual.

## Idea
In the model of Desmond, Jain & Sakstein (1907.03778) a Cepheid in thin dark matter has stronger gravity and is brighter at a given period, by 5 log10(k) = 0.144 mag for dG/G = 0.03. Dark matter thins outward, so inside one galaxy the outer Cepheids should be brighter than the inner ones. Comparing within a galaxy needs no distance, no supernova and no anchor. The paper lists three checks (Cepheid against TRGB, supernova brightness, scatter of the relation); I saw no inner-against-outer check there.

## Method, fixed now
- Data: `R22_orig19_NIR.out`, 19 hosts plus N4258 (which the paper takes as screened, but its own halo row doesn't).
- Magnitude: W = H - 0.386 (V-I). Model: W = mu_h + b (log P - 1) + Z [metal] - delta U, with U = 1 where the density is below the switch.
- mu_h free for each galaxy. b free. Z has the prior -0.217 +- 0.046 (Riess et al. 2022), because metallicity falls outward too and would otherwise soak up the signal.
- The radius of the switch in each galaxy is uncertain. It gets the prior implied by the halo scatters of the first registration, and is integrated over galaxy by galaxy.
- Errors: the listed ones, rescaled per galaxy so that chi2 per degree of freedom is 1 without the effect.
- delta is free in sign. dG/G follows from delta = 11.25 log10(1 + dG/G), using the mean slope A/2 + B = 4.5.
- Switch at 1e7, 1e7/1.6 and 1e7/2.8.

## Control, run first
Simulated data at the real positions, periods and errors, with halo draws from the prior: 200 sets with delta = 0.144 and 200 with delta = 0. If the mean recovered delta is off by more than 20%, or fewer than 80% of the injected sets give 3 sigma, the real result is reported but not read as a limit.

## Predictions
| # | Prediction | Fails if |
|---|---|---|
| E1 | The control passes at a switch of 1e7 | it doesn't |
| E2 | Real data: delta is within 2 sigma of zero at 1e7 | outside |
| E3 | The 95% upper limit on dG/G at 1e7 is below 0.03 | 0.03 or more |
| E4 | At 1e7/2.8 the limit on dG/G is at least 1.5 times weaker than at 1e7 | less |

## Known weak points
- Crowding is worse in the inner parts. If the published correction is too small, inner Cepheids look too bright, which hides the effect; if too large, it fakes it. The test can't tell crowding from gravity on its own.
- Checks, not scored: N4258 alone; the 19 hosts alone; without M101; metallicity free; long periods only (P > 15 d).
- A null limits this model with these halos. It says nothing about Synchronism.
