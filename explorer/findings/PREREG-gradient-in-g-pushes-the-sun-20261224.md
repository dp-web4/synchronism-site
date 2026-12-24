# PRE-REGISTRATION: a gradient in density-keyed G pushes the Sun relative to its planets (2026-12-24)

Topic: `does-a-gradient-in-density-keyed-g-show-up-in-pulsars-more-strongly-than-in-lunar-ranging.md`.
Written before any script for this question exists, before the gradient is computed, and before any literature search today.
The in-repo EPM2011 perihelion table and the 74-law grid were read first. Published pulsar limits below are from memory.

## Derivation (done by hand before this file; not a prediction)
G_eff = G/C(rho_s), with rho_s smoothed on l much larger than the body. U_N is the body's Newtonian self-energy, beta = d ln G_eff/d ln rho_s.
- **L2** (field equation div[C grad Phi] = 4 pi G rho, matter falls along -grad Phi, no action): the stress identity gives a net force on an isolated body
  F = -(1/8 pi G) int |grad Phi|^2 grad C = |U_N| grad(1/C). Not zero. So the topic's premise, that no action means no effect, looks wrong.
- **L3** (action): same force. The extra striction potential is an even function about the body's centre, so it adds nothing to the body's self-force.
- **Algebraic** g = g_N/C(rho_s(x)): the virial tensor of a sphere gives F = -(1/3)|U_N| grad(1/C). Opposite sign, one third the size.
- So a = kappa (|U|/M) beta grad ln rho_s, kappa = 1, 1, -1/3. For the Sun |U|/M = 3.52e-6 c^2 (standard value, from memory; to be sourced).

Planets have 1e3 or more times less self-energy per unit mass, so each planet sees a constant relative acceleration A = -a_sun.
Its secular effect on the perihelion is (3/2) sqrt(1-e^2)/(n a e) times the component of A along the perihelion direction, up to sign.

## Method
1. Check kappa numerically: solve the l = 1 perturbation of the L2 equation for a polytrope in a uniform gradient of C and integrate the force directly.
2. grad ln rho_s at the Sun as a vector: Gaia DR3 census to 30 pc plus the bright-star list (same query and masses as 11-18), Gaussian kernel, Sun's weight in, rho_bg = 0.052.
3. Project on each planet's J2000 perihelion direction; fit beta to the six EPM2011 supplementary perihelia. Limit = |best fit| + 2 sigma.
   Robustness: drop each planet in turn; errors x10; INPOP15a where it has values.
4. Per-law count: |s(rho_s)| above the limit, 74 laws, l = 0.1 to 10 pc. Yukawa kernel at 1 pc.
5. PSR J1713+0747: same acceleration with s = 0.1 to 0.2 against the published limit on eccentricity change. Neighbour gradient drawn from a Poisson star field at its height; smooth disc for l >= 30 pc.
6. Literature: published limits, and whether this bound exists already. Nordtvedt 1990 (time-varying G and compact bodies) is the likeliest ancestor.

## Predictions
| # | Prediction | Fails if |
|---|---|---|
| P1 | l = 1 pc: gradient of ln rho_s is 0.4 to 0.8 per pc, mostly Alpha Centauri | outside that range |
| P2 | l = 1 pc: limit on abs(beta) between 1e-11 and 1e-10, so 10 to 100 times tighter than lunar ranging's 1e-9 | outside that range |
| P3 | l = 10 pc: at least 30 times tighter than lunar ranging's 3 to 7e-7 | less than 30 |
| P4 | l = 1 pc: 73 or 74 of 74 laws excluded (lunar ranging with the 2021 limit: 71 to 72) | 72 or fewer |
| P5 | l = 0.1 pc, stars only: 0 excluded, because the Sun's own weight hides the neighbours as before | any excluded |
| P6 | Yukawa kernel, 1 pc: 0 excluded | any excluded |
| P7 | J1713+0747: less than 10x tighter than the Sun at l = 1 pc (median neighbourhood), more than 10x tighter at l = 100 pc (smooth disc) | either half fails |
| P8 | No source found states this bound for density-keyed G; the ingredients are all published | one does |

## What would sink it
- One planet carries the whole limit and dropping it loosens it by more than 10.
- The perihelion values come from fits in which a constant push on the Sun would have been absorbed. This can only be argued here, not tested, and will be stated.
