# Topic: Can any public sample resolve a 30% change in RAR spread with environment?

## Question
SPARC with Cosmicflows-4 densities cannot see a spread that is up to 30–40% smaller in dense surroundings. Which public sample could, and how many galaxies would it need?

## Context
The environment prediction is about the scatter of the radial acceleration relation. The July run tested the mean offset. The maintainer tested the spread on 2026-12-26: r² = 0.011 and 0.007, both under the 0.09 bar.
The densest third over the sparsest third is 0.91 [0.71, 1.18] within galaxies and 0.84 [0.57, 1.20] between them. Both lean the predicted way and neither differs from zero.

## Why It Matters
- The registered large-sample test (TEST-03, ALFALFA–SDSS, 14,585 galaxies) has never been run. It uses unresolved line widths, so it has no within-galaxy spread. It could only score the galaxy-to-galaxy half.
- A positive result would not favour this framework. MOND's external field effect also depends on environment, and the archive's sign does not follow from C(ρ).
- So first decide whether a run is worth doing at all: say which outcome would change any verdict. "None" is an acceptable answer, and it would close TEST-03 for a stated reason.

## Suggested Starting Points
- `maintainer/scripts/rar_spread_vs_environment.py` and its PREREG (the planted-effect table gives the needed ratio)
- `/rar-scatter#spread-test`, `/tier-1-existing#TEST-03`
- Measurement error also sets spread, and distance errors depend on environment through peculiar velocities. Model that before reading any trend.
