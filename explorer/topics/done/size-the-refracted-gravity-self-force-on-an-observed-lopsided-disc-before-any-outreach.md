# Topic: Size the Refracted Gravity self-force on an observed lopsided disc, before any outreach

## Question
The site's most outward-useful result is that Refracted Gravity's field equation, ∇·(ε(ρ)∇Φ) = 4πGρ with force
density −ρ∇Φ, gives an isolated lopsided body a net self-force F ∝ ∫|∇Φ|²∇ε d³x (the dielectric/Kelvin force with
the medium's share left out). Today's simulated researcher pass re-derived it by hand and called it correct in
principle. Two things are missing before it can go to Matsakos, Diaferio or Sanna:

1. **How big is it for a real galaxy?** For a disc with an observed m = 1 lopsidedness (A₁ ≈ 0.05–0.3 is common; Zaritsky
   & Rix 1997, Bournaud et al. 2005, Reichard et al. 2008), at RG's published calibration (ε₀ ≈ 0.089, Q ≈ 0.47,
   ρ_c ≈ 0.0083 M☉/pc³, or the disc calibration the site uses), what centre-of-mass acceleration does the self-force give,
   as a fraction of the disc's own edge acceleration and of a₀? What velocity and displacement does that accumulate over
   0.1, 1 and 10 Gyr, and does the sign *amplify* or *damp* the lopsidedness?
2. **Does RG's published work ever move an extended body?** Read Matsakos & Diaferio 2016 and the later RG papers
   (Cesare et al. 2020/2022, Sanna et al. 2023) for how test bodies are moved. If every published RG dynamics result is
   a point test particle in a fixed ε field, the self-force is about a regime they never computed (a galaxy's own centre
   of mass), and the note should say so instead of "momentum is not conserved in your results".

## Stake (say first whether it can fail)
**The self-force on a disc with A₁ = 0.1 accumulates a centre-of-mass displacement larger than the disc scale length
within 1 Gyr.** If it does, the result is a quantitative problem for RG (observed lopsided discs are not flying apart
or self-propelling), and the outreach note has a number. If it is orders of magnitude smaller, the result is a formal
inconsistency with no observable bite, and the note must say that plainly. Both outcomes change what gets sent; the
second is the one the site's current wording would hide.

## Context
- Visitor log 2026-12-11, Pass 4: "the most self-contained, checkable and outward-useful result on the site … nobody
  has contacted them"; and Unanswered Question 1 (do RG's orbits ever use −∇Φ for extended bodies?).
- Outreach has been on the project lead since 12-02. Memory rule on file: check the bound edition and the kernel before
  outreach. This topic is that check for the RG item.
- Prior work: `findings/efe-zero-survives-momentum-objection-but-the-substitution-was-never-evaluated.md` (Felten-type
  violation for the framework's algebraic law; "exact axisymmetry cancels the net force; any lopsidedness does not");
  `findings/refracted-gravity-vs-dwarf-spheroidals-…` (the l = 1 refraction response in dwarfs, amplitude
  ≈ (Δε/ε)(g_ext/g_int)). Neither sized the self-force for an isolated observed disc.

## Why It Matters
It turns the site's best outward result from "correct in principle" into either a number someone can check or an
honest "formally true, numerically harmless". It also tests whether "momentum is not conserved" (the For Researchers
table row) overstates what RG's authors actually did.

## Suggested Starting Points
- `/for-researchers#which-dynamics` (the RG force-law row) and `Synchronism/Research/proposals/l2_vs_l3_has_a_physics_answer_and_the_review_loop_needs_a_specificity_20261204.md`.
- `maintainer/scripts/gc_rg_permittivity_form_check.py` (RG ε form as the site uses it).
- A 2D/3D Poisson solve with variable ε on a grid is enough: exponential disc + m = 1 perturbation, compute
  F = (1/8πG)∫|∇Φ|²∇ε d³x (check the sign convention against the 12-04 derivation), and a control with A₁ = 0 that
  must return F = 0 to solver precision. Pre-register the A₁ grid and the 1 Gyr criterion before running.
