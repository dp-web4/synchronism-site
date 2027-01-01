# PREREG: What does the DR4 exclusion of the gamma = 1/2 curve rest on?

Written 2027-01-01, before any template was built or any fit run.

## What I had already seen
Kupferberg's README, result tables, model code and Figure 1 (v2.0.2). By eye, the wide panel of Figure 1 follows Newton in its core and lacks the fast shoulder of the MOND curve. So the direction isn't blind. How much survives looser assumptions is unknown to me.
Fung's paper could not be downloaded (Zenodo returned 429), so this covers Kupferberg only unless that changes.

## Question
Kupferberg excludes simple-function QUMOND at 12.9 sigma (200 pc). The fit shares one companion fraction, one companion template and one eccentricity slope across all separations. How much is left when these are freed?

## Data
- Real: DR4 histograms read back from the vector version of Figure 1. Control 0.5-2 kAU (N = 6,157) and wide 10-30 kAU (N = 661). The middle range is not in the figure.
- Ideal: seven-bin expected counts made from the published best fit (alpha 0.1375, f 0.121, slope 1.71), N = 10,476.

Templates come from the author's own orbit code, run separately in bins of eccentricity.

## Fits, each comparing alpha = 1 with the best alpha under the same freedom
- F0: as published (shared fraction, shared slope).
- F1: companions free: own fraction in every bin and a free mixture of three companion templates.
- F2: eccentricity slope free in every bin, 0 to 2.4. Companions as published.
- F3: F1 and F2 together, plus one common speed scale of 0.9 to 1.1.
- F4: F1 plus ANY eccentricity distribution in each bin (free weights on eccentricity bins), plus the speed scale.

## Controls
- C1: F0 on ideal data gives 12.9 within 1.5. If not, the ideal-data part is not scored.
- C2: figure counts come back as whole numbers within 0.1 and add up to N, less pairs beyond the axis.
- C3: a world where MOND is true (alpha = 1, same nuisances) is put through F3 and F4. If Newton isn't then disfavoured by at least 3 sigma, that fit can't tell the two apart and its result is reported as no information.

## Predictions
- P1: F1 lowers the ideal-data significance by less than 15% from F0.
- P2: F2 lowers it by more than F1 does.
- P3: F3 on ideal data stays at 5 sigma or more.
- P4: F3 on the real two panels stays at 3 sigma or more.
- P5: with alpha = 1 in F3 on real data, the wide slope goes to its limit of 2.4.
- P6: F4 on the real panels falls below 5 sigma.
- P7: the author's boost against separation agrees with our gamma = 1/2 map within 1% in speed at the wide limit.

## What changes on the site
- F3 at 5 or more on ideal data and 3 or more on real data: the sentence on the exclusion stays. Add what it rests on.
- F3 between 3 and 5 on ideal data: reword to "depends on the assumed orbit shapes".
- F3 below 3 on ideal data: drop the sigma values.
- F4 changes only the wording about orbits, since it allows orbit distributions nobody has proposed.
No count or status moves in any case. Cassini already fails this curve.

## Not claimed
Nothing here says the author made an error. Any such claim goes through dp first.
