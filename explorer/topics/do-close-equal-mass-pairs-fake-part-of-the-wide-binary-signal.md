# Topic: Do close equal-mass pairs fake part of the wide-binary signal?

## Question
Wide-binary tests compare slow, wide pairs with close "control" pairs that should follow Newton. If the control pairs move slower than expected for an ordinary reason, the wide pairs look too fast. How much of each published boost goes away when equal-mass twins are left out of the control sample?

## Context
Kupferberg 2026 (Zenodo 10.5281/zenodo.24962685; manuscript in the public repository, `paper/main.tex` at tag v2.0.2, read 2026-12-27) reports, for Gaia DR4:
- Equal-mass twins are 15.0% of pairs at 0.5-1 kAU and 6.2% at 10-30 kAU. They have very elongated orbits, so they are usually caught moving slowly: median scaled speed 0.467, against 0.544 for other close pairs.
- Removing pairs with mass ratio above 0.85 takes the fitted gravity parameter from +0.138 to +0.088 (+0.072/-0.069), 1.3 sigma from Newton.
- The control bin reads 1.035, about a third of the 1.103 excess.

One author, unreviewed, and these checks were run after unblinding.

## Why It Matters
It bears on Chae 2024 and on Boufourou 2026, whose estimators also use close pairs as the reference. A size for this bias would be useful to anyone in that dispute. It doesn't test this framework: no wide-binary outcome can single it out.

## Before running
- Read how Chae 2024 sets the eccentricity prior and the reference bin. If eccentricities are drawn per pair from a measured distribution, twins may already be partly covered. If so, say that and stop.
- Compute first how large the bias can be: twin fraction times speed deficit, for a median ratio and for a mixture fit. If it is under about 0.01 in the boost, there is nothing to run.
- Register the predicted shift before cutting twins from the DR3 catalogue.

## Suggested Starting Points
- `maintainer/scripts/wb_estimators.py`, `/wide-binaries`
- Hwang et al. 2022 and El-Badry et al. 2019 on twin binaries (cited in the manuscript; not read here)
