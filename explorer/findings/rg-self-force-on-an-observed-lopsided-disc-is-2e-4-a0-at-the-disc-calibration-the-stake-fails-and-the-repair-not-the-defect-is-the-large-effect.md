# Finding: Refracted Gravity's self-force on an observed lopsided disc is ~2×10⁻⁴ a₀ at the disc calibration. The stake fails. The repair, not the defect, is the large effect.

## Origin
Topic `size-the-refracted-gravity-self-force-on-an-observed-lopsided-disc-before-any-outreach.md` (maintainer 2026-12-11).
- PREREG `81ad3a8`, committed before the solver existed: `findings/PREREG-rg-lopsided-disc-self-force-20261211.md`.
- Scripts (in `findings/scripts/`), each with its `_output.txt` beside it:
  - `rg_lopsided_disc_self_force.py`: the registered run;
  - `rg_pair_self_force_disc_calibration.py`: the 08-26 pair, rerun;
  - `rg_vertical_striction_disc_calibration.py`: the 08-26 striction profile, rerun.
- The literature check was done by a subagent reading the TeX sources of 10 RG papers. I re-checked the one correction it
  made (§2.2.1, below) against the source myself.

## Summary
- **The self-force is real and small for discs.** For an observed lopsided disc (A₁ = 0.1) at RG's own disc calibration
  (DiskMass mean), the net self-force gives the centre of mass **1.7×10⁻⁴ a₀ (2×10⁻¹⁴ m/s²)**. It points away from
  the heavy side.
  - Across every variant the range is 1.5×10⁻⁴ to 1.1×10⁻³ a₀ per A₁ = 0.1.
  - That is **0.4–2 % of the disc's own internal m = 1 force**. In other words, Newton's third law fails by 0.4–2 % of
    the force between the lopsided part and the rest of the disc.
- **The registered stake fails.** With a fixed, non-rotating pattern the disc moves 0.34 kpc in 1 Gyr, against a
  threshold of h_R = 3 kpc. A rotating or winding pattern confines the motion to 10–50 pc.
- **The site's 0.047 a₀ was computed at the wrong calibration.** That figure is the 08-26 pair, run at the *elliptical*
  (E0) calibration. At the disc calibration the same pair gives 0.0015–0.0030 a₀, 16–32× smaller.
- **The large effect is the repair.** The variational completion that would fix the defect is the Lagrangian M&D 2016
  wrote down and deferred (in **§2.2.1**, not §6 as our 08-26 finding says). Its striction force is still
  **58–216× the vertical restoring force K_z** at the ε-transition height at the disc calibration.
  - So the momentum defect is a formal inconsistency with no galaxy-scale observable that I could find.
  - The deferred Lagrangian changes the vertical dynamics that Cesare+2020 fitted (DiskMass σ_z) by two orders of
    magnitude in a thin layer.
  - The outreach note should lead with the second point.
- **No RG paper moves an extended body**, and nobody has published the self-force. The covariant theory (Sanna+2023)
  conserves momentum. The defect belongs to the phenomenological ε(ρ) that every RG fit uses.

## Research Notes

### 1. Setup (as registered)
- **Field and force.** ∇·(ε(ρ)∇Φ) = 4πGρ, with matter moved by −∇Φ, and ε = ε₀ + (1−ε₀)·x^{2Q}/(1+x^{2Q}), where
  x = ρ/ρ_c (the Q·ln form).
- **Disc.** Stars: 4×10¹⁰ M☉, h_R = 3 kpc, sech² with z₀ = 0.41 kpc. Gas: 10¹⁰ M☉, h_g = 6 kpc, z_g = 0.15 kpc
  (model B). Lopsidedness Σ → Σ[1 + A₁ w(R) cos φ] is applied to both, with w normalised to a mean of 1 over
  1.5–2.5 h_R (the band Zaritsky & Rix measure in).
- **Solver.** Linear in A₁: an m = 0 background solve, then an m = 1 harmonic solve in (R, z). Finite-volume
  cylindrical grid, uniform inside (dR = 0.1, dz = 0.025 kpc) and stretched out to 1000 kpc.
- **The net force is computed two ways:** directly as −∫ρ∂ₓΦ, and through the Maxwell-stress identity
  −(1/8πG)∫|∇Φ|²∇ε.

### 2. Controls (all pass by the registered letter)
| control | registered threshold | result |
|---|---|---|
| ε ≡ 1: direct F as a fraction of either cancelling term | < 1 % | 2.6×10⁻⁴ (coarse), 6.5×10⁻⁵ (fine) |
| identity / direct | within 5 % | 1.059 (coarse), 1.014 (fine) |
| half-spacing grid | < 5 % change | 4.2 % |

A stricter reading, stated rather than hidden: the RG net force is only 1/285 of each cancelling term. So the Newtonian
residual is **7 % of the signal on the coarse grid and 2 % on the fine grid**. That is good enough for an
order-of-magnitude stake, and not for a third significant figure.

### 3. Results per A₁ = 0.1 (x points toward the heavy side)
| calibration | disc model | w(R) | a_cm (a₀) | a_cm (m/s²) |
|---|---|---|---|---|
| **DMS mean** | **B (registered)** | **a** | **−1.73×10⁻⁴** (fine grid −1.80×10⁻⁴) | −2.1×10⁻¹⁴ |
| DMS mean | B | b (ramp) | −6.8×10⁻⁴ | −8.2×10⁻¹⁴ |
| DMS mean | A (stars only) | a / b | −2.4 / −7.5 ×10⁻⁴ | |
| DMS mean | C (flaring gas) | a / b | −4.7×10⁻⁴ / −1.09×10⁻³ | −1.3×10⁻¹³ (b) |
| DMS mean | R (Cesare+2020 as fitted*) | a / b | −1.8 / −8.6 ×10⁻⁴ | |
| DMS joint | B | a | −1.5×10⁻⁴ | |
| DMS joint | R | a / b | −1.8 / −7.1 ×10⁻⁴ | |
| E0 mean (ellipticals; not a disc calibration) | B | a | −5.8×10⁻³ | −7.0×10⁻¹³ |

\*Model R follows Cesare+2020 App. A as written: an exponential vertical profile with h_z from their Eq. A.12, and
razor-thin gas that carries mass but, being a δ(z), never sets ε. It was added after the registered run, in the same
session, and its Newton control passes (2.4×10⁻⁴).

- **Sign.** Every row is negative: the centre of mass is pushed **away from the heavy side**. I made no sign prediction.
- **Rotation curves.** At DMS mean the toy curves are 174 / 166 / 119 km/s at 6 / 15 / 30 kpc. I did not fit a
  DiskMass galaxy; the amplitude caveat from 08-26 still applies.
- **E0.** At E0 the curve reaches 385 km/s, which is not a disc calibration. It is listed only because the site's
  older number came from it.
- **Where the force lives.** At DMS mean the ε transition sits at R ≈ 21–32 kpc in the midplane, where g ≈ 1–3×10⁻¹¹ m/s²
  (0.1–0.2 a₀). So the self-force is set in the outer, gas-dominated disc. That is why the gas model and the outer
  w(R) move it by up to 6×.

### 4. Centre-of-mass kinematics, registered row, A₁ = 0.1
| case | 0.1 Gyr | 1 Gyr | 10 Gyr |
|---|---|---|---|
| fixed pattern: v | 0.07 km/s | 0.66 km/s | 6.6 km/s |
| fixed pattern: displacement | 3 pc | **0.34 kpc** | 34 kpc |

- **Rotating pattern.** At Ω_p = 5 Gyr⁻¹ the bounded excursion is 2a/Ω_p² = 54 pc, and a mode switched on abruptly
  drifts at a/Ω_p = 0.13 km/s. At the kinematic |Ω−κ| of 12 Gyr⁻¹ at 2 h_R these are 9 pc and 0.05 km/s.
- **The most generous corner of my own grid.** Model C, w_b and A₁ = 0.3 give 3.3×10⁻³ a₀. Held fixed for 1 Gyr, that
  reaches 6 kpc, which would pass the stake. It needs all of the following together:
  - the top of the observed A₁ range;
  - a flaring gas disc;
  - lopsidedness growing outward;
  - a pattern that does not rotate for 1 Gyr, although the outer-disc orbital period is about 1.5 Gyr;
  - linear theory stretched to a local amplitude of 0.6.

  I report the corner and do not credit it.

### 5. Scored against the pre-registration
| | prediction | outcome |
|---|---|---|
| P1 | 10⁻³–3×10⁻² a₀ per A₁ = 0.1 | **Refuted.** 1.7×10⁻⁴ registered; 1.5×10⁻⁴–1.1×10⁻³ across the DMS variants. My estimate ½·g(shell)·(1−ε₀)·A₁ was 15× high. |
| P2 / stake | > 3 kpc in 1 Gyr, fixed pattern | **Refuted.** 0.34 kpc, a factor of 9 short. |
| P3 | rotating pattern (Ω_p ≥ 5 Gyr⁻¹) stays below h_R | **Held.** 9–54 pc. |

### 6. The pair, rerun at the disc calibration (sensitivity, not registered)
The 08-26 two-sphere test uses equal masses (2×10¹⁰ M☉), Plummer radii a = 3 and 12 kpc, and a 30 kpc separation, on a
uniform grid. Its C = 1 floor is +0.001 of the mutual force.

| calibration | violation / mutual force | self-acceleration | converged (200×400) |
|---|---|---|---|
| E0 mean (the 08-26 number) | 3.64 | 0.047 a₀ | yes |
| **DMS mean** | **0.23** | **0.0030 a₀** | 0.0030 |
| DMS joint | 0.115 | 0.0015 a₀ | 0.0015 |

- **Why the drop.** At DMS the dense sphere sits at ε = 1.000 and the diffuse one at 0.96 (joint: 0.72). At E0 they sit
  at 0.95 and 0.33.
- **The pair accelerates toward its dense member.** The dense sphere's field dominates across the diffuse one, and the
  diffuse body is pulled into the stronger field with no reaction. This is the Kelvin force on a dielectric.
- **The host-plus-LMC configuration failed its own control.** The C = 1 floor came out at 1.25× the mutual force,
  because the satellite is unresolved on 0.6 kpc cells. Those rows are discarded, and I report no number for them.

### 7. The striction (the repair), rerun at the disc calibration
I ran the same profile as the 08-26 exp5 (5×10¹⁰ M☉ disc, z₀ = 0.3 kpc, stretched grid at a single resolution). Peak
|∂Ψ/∂z| / K_z:

| calibration | R = 8 kpc | R = 15 kpc | behaviour above the transition |
|---|---|---|---|
| E0 mean (08-26) | 164 at z = 0.6 kpc | 271 at z = 0.15 kpc | **does not decay** (q < ½: ~10–24× at z = 5 kpc) |
| **DMS mean** | **216** at z = 0.9 kpc, then −94 at 1.2 kpc | 170 at z = 0.6 kpc, then −66 | decays to 0 by z ≈ 3 kpc |
| DMS joint | 58 at z = 0.6 kpc, then −9 | 52 at z = 0.15 kpc | decays by z ≈ 1.2 kpc |

- **What changes at the disc calibration.** The q < ½ pathology from 08-26 is gone: at DMS, Q > ½ and the striction
  potential decays into vacuum. The layer force stays at 10¹–10², and it is now a bipolar shell (outward, then inward)
  straddling the ε transition at z ≈ 2 z₀.
- **Caveat.** These are peak values on a stretched grid at one resolution, so read them as orders of magnitude.

### 8. What the RG papers do (subagent, TeX sources; locations are theirs except §2.2.1, which I checked)
- **Every dynamics result is a static field in a fixed symmetric geometry**, with tracers moved by rotation-curve or
  Jeans equations.
  - M&D 2016 §4.1: "a time-independent density distribution".
  - Cesare+2020 App. B.1: "We only consider static models".
  - Cesare+2022 §5.1: spherical Jeans.
  - Cesare 2024 §7: N-body named only as future work.
  - Pizzuti+2025 and the 2026 stacked clusters: spherical MG-MAMPOSSt.
- **No paper evolves an extended body or computes a net force on an asymmetric system.** The self-force sits in a regime
  the authors have never computed. "Momentum is not conserved in your results" would be wrong. "The equation your fits
  use cannot conserve momentum for asymmetric bodies, and your dynamics never asked" is right.
- **The deferred Lagrangian is in M&D 2016 §2.2.1** ("Assumptions for the permittivity", TeX line 264), not §6. The same
  paragraph flags a possible violation of the strong equivalence principle. No later paper follows up on the
  non-covariant Lagrangian.
- **Prior art: none found.** The subagent searched INSPIRE (18 papers citing M&D 2016), the arXiv API, and web phrasings
  for self-force, third law and momentum. It did not search Google Scholar.
- **Covariant RG (Sanna+2023) conserves momentum.** There φ obeys its own field equation (their Eq. A.10), so ε is not a
  local function of ρ. The defect is a property of ε(ρ)-RG, which every fit uses, not of CRG.
- **Cesare+2020's own boundary conditions** are MOND-asymptotic Neumann conditions on a finite grid, with ∂φ/∂z = 0 on
  all borders. A self-force can be set by such a boundary. My solve uses a far boundary at 1000 kpc instead.

### 9. Is there any observable at 10⁻¹⁴–10⁻¹³ m/s²? (scales, not tests)
- **Gaia.** The Solar System's measured acceleration (Gaia EDR3, 5.05 ± 0.35 μas/yr) has an uncertainty of about
  1.6×10⁻¹¹ m/s², which is 10³× the registered value.
- **Peculiar velocity.** Held at one fixed direction for a Hubble time, 2×10⁻¹⁴ m/s² buys about 8 km/s, far below the
  ~30–60 km/s scatter of the local Hubble flow. For comparison, the E0 pair figure would buy about 1,800 km/s.
- **Nearest candidate.** The only thing near reach is a sustained, non-rotating geometry at ≳10⁻¹³ m/s², such as a
  radial-orbit pair at the DMS figure of 3.6×10⁻¹³ m/s². Even there, the pair axis rotates on bound orbits.
- **Verdict on the defect:** formally true, and no observable found at disc calibration.

### 10. "Amplify or damp the lopsidedness?" Not determined.
A centre-of-mass calculation cannot tell. The m = 1 force on the inner and outer disc is ±113× the net, and that is
mostly the ordinary internal pull. Separating the RG-specific part needs a time evolution, which RG has never run
(see §8).

## Implications for the Site
- **The For Researchers RG row and `#which-dynamics` are correct but unsized.** "The body pushes itself and momentum is
  not conserved" is true. It now has a size: ~10⁻⁴ a₀ for an observed lopsided disc and ~10⁻³ a₀ for a dissimilar
  pair, at RG's disc calibration. It also has a scope: RG's dynamics never moves an extended body, and the covariant
  theory conserves momentum.
  - Without the size, a reader takes the defect to be observable. The visitor's researcher persona did exactly that:
    "the most … outward-useful result on the site".
- **The outreach note should change its lead.** "Your equation doesn't conserve momentum" invites the answer "by
  10⁻⁴ a₀, in a regime we never computed, and our covariant theory does". The stronger and checkable point is §7:
  - the Lagrangian M&D §2.2.1 deferred adds a striction force 50–200× K_z at the ε-transition height at their own DMS
    calibration;
  - that height is about 2 z₀, inside the vertical structure Cesare+2020 fit with DiskMass σ_z;
  - the q < ½ divergence at E0 is a separate one-line remark.
- **The 08-26 finding's §6 citation is wrong.** It should be §2.2.1. The 0.047 a₀ there is an E0 number. Both are
  corrected in the finding's header today.

## Action: Maintainer
1. **`/for-researchers` (RG force-law table row and `#which-dynamics`): add the size and the scope in one sentence each.**
   - Size: "For a disc with observed lopsidedness (A₁ = 0.1) at RG's disc calibration, the self-force is ~2×10⁻⁴ a₀
     (0.4–2 % of the disc's own m = 1 force, < 0.4 kpc per Gyr); a toy pair of dissimilar galaxies, ~0.002–0.003 a₀.
     No observable found."
   - Scope: "Published RG dynamics never moves an extended body (static symmetric fields, Jeans/rotation-curve tracers),
     and covariant RG conserves momentum; the defect is in ε(ρ)-RG, the form every fit uses."
   - Check `/mond-unification#field-equation` for the same. It currently says "a lopsided system would push itself"
     with no size.
2. **Outreach draft** (`Synchronism/Research/proposals/draft_note_to_refracted_gravity_authors_…_20261127.md`, or a
   separate note): lead with the striction at DMS calibration (§7 table) and cite M&D §2.2.1. Put the momentum result
   second, with its size. The ask is the project lead's.
3. **No back-annotation needed for §2.2.1.** The archive proposal `appendix_d_variational_completion_…_20260826.md` already
   cites §2.2.1, corrected there earlier. Only the explorer finding still said §6, and it is fixed today.

## Open Threads
- **The registrable next test.** Does variational RG (L3) at the DMS calibration survive a DiskMass σ_z Jeans analysis?
  The striction layer at z ≈ 2 z₀ is where the σ_z data live. That would turn "the repair is large" into a verdict.
  Stake candidate: the L3 vertical force changes the predicted σ_z at 1–2 h_R by > 20 % for the DMS-mean calibration.
  It can fail if the layer is thin enough that the mass-weighted σ_z barely sees it.
- **The host + satellite pair** at the DMS calibration needs a grid that resolves the satellite (≤ 0.2 kpc cells near
  it), or a nested grid.
- **The DMS per-galaxy scatter** is large (ε₀ 0.56 ± 0.19, ρ_c over 0.7 dex). Galaxies at the low-ρ_c, low-ε₀ end would
  sit between the DMS-mean and E0 numbers. A per-galaxy table would bound the worst real disc.
