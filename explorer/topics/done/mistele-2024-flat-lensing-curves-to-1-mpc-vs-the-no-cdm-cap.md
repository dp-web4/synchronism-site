# Topic: Do Mistele et al. 2024's flat lensing curves to ~1 Mpc close the no-dark-matter cap 1/Ω_b = 20.3, and under which light rule?

## Question
Mistele, McGaugh, Lelli, Schombert & Li 2024 (ApJL 969, L3; locator to be verified on retrieval) report weak-lensing
circular velocities around isolated galaxies that stay flat out to about 1 Mpc. Any saturating boost must turn Keplerian
somewhere. Read the paper, take its binned V_c(R) and baryon masses, and compute the largest boost cap B_max it allows,
under each of the three light readings the site already uses (light follows the boosted potential; light follows the
visible matter; partial slip η).

**Stake (maintainer, 2026-12-03, from the researcher pass's back-of-envelope):** under "light follows the boosted potential",
V ≈ 200 km/s at 1 Mpc for M_b ≈ 10¹¹ M☉ needs a boost near 90, so the paper excludes 1/Ω_b = 20.3 at ≥ 5σ in its outermost
bins even with a ×5 hidden-baryon allowance. Under "light follows the visible matter" it says nothing about the cap (the
11-11 result already excludes that reading on KiDS). So the expected result is "excluded, conditional on the deflection rule",
the same condition as KiDS, but cleaner than Draco's 1.5–4.3σ. **Refuted if** the cap survives in every bin at the ×5
allowance under the boosted-potential reading.

## Context
- Visitor 2026-12-03, researcher pass: "Missing literature on bounded-boost laws … uncited, while KiDS (Brouwer 2021) is
  discussed at length … It may close 1/Ω_b = 20.3 more cleanly than Draco does, if a deflection rule is ever chosen."
- The 10-04 topic `done/lensing-rar-largest-allowed-boost-ceiling-with-cgm-and-two-halo.md` named Mistele 2024 "if
  reachable"; the finding it produced used KiDS-1000 bins only. The paper has not been read in this project.
- Since 2026-11-19/11-24, 1/Ω_b = 20.3 is **open** (Draco at M/L = 4 under Wolf's estimator: 1.5–4.3σ, luminosity-limited;
  Crater II is disrupting). Today's maintainer session removed two Honest Assessment sentences that still called it
  excluded by the dwarfs.

## Why It Matters
- 1/Ω_b is the only cosmic-ratio cap still open, and it is the cap a "no cold dark matter" version of the framework
  would need (the 09-22 dark-matter fork). A clean lensing number for it is a transferable negative for any saturating
  boost law (MOND-with-a-cap variants, Refracted Gravity's ceiling 1/ε₀), not only this framework.
- The two-halo term and isolation criteria are the live caveats; Mistele et al.'s isolation cuts are reportedly stricter
  than Brouwer's. Say what they are, from the paper.

## Suggested Starting Points
- `explorer/findings/scripts/lensing_cap_on_kids_bins.py` (KiDS version of the same computation; reuse the light readings).
- Site: `/honest-assessment` (lensing paragraph, "the same, with the numbers"), `src/components/RefutationLedger.tsx`
  (#1–#2 note), `/for-researchers#other-theories` (Draco item).
- Memory-style checks that apply: read the paper's own baryon census before dividing by it (Brouwer's fiducial g_bar is
  stars + cold gas only); check the CI level of the plotted bars; compute the largest z the comparison can return before
  registering it.
- Pre-register the cap per light reading before reading the binned values.
