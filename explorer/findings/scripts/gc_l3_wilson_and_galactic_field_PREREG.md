# PREREG: the GC point under L3 with a registered second smooth profile (Wilson) and the Galactic field

Explorer 2026-12-05. Written and committed **before** `gc_l3_wilson_and_galactic_field.py` exists.
Topic: `explorer/topics/register-a-second-smooth-gc-profile-and-the-galactic-field-under-l3-before-counting-the-exclusion.md`.

## What is on file (read before registering)
- 12-04 (`gc_l3_on_refit_and_smoothing.py`, King arms, post hoc): King L3(D=0) − Newton = +951 ± 267, z 3.6, 27/28 worse;
  King Σχ²: Newton 285.29, L2 278.05, L3 1236.49. Isolated clusters (ρ = 0 outside, C → Ω_m), no external field.
- Pre-registration diagnostic `gc_l3_environment_diagnostic.py` → `_output.txt` (no χ², no fit, run before this file):
  - g_ext = 233²/R_GC (the 10-31 refit's own MOND+EFE choice) exceeds the self field g_s at the catalogue-King knee
    radius in **28/28** clusters (median ratio 8, range 2.2–18).
  - ambient baryonic density (McMillan 2017 thin + thick disc + bulge) is > 0.1 ρ_crit for 7/28 and > ρ_crit for 1/28
    (NGC 6440).
- Analytic expectation (written before running; the reason for P2): with a uniform external field g_e and Ψ_e =
  C′(ρ) g_e²/8πG, the extra Jeans pressure is P_e(r) = ∫_r^∞ ρ dΨ_e = K[C(ρ) − C(ρ_out) − ρC′(ρ) + ρ_out C′(ρ_out)],
  K = g_e²/8πG. For ρ ≫ ρ_crit and ρ_out → 0 this is a confining pressure K(1 − Ω_m) ≈ 400 M☉ pc⁻³ (km/s)² at the median
  g_e, i.e. Δσ² ≈ 400/ρ (km/s)² at density ρ in M☉/pc³. That is large at the outer data window. Refraction lowers the
  interior field (~0.6 g_ext in a C ≈ 1 core), but near the knee, where C′ lives, C is near the floor and the field is
  close to g_ext.

## Machinery (fixed now)
- Refit, data, selection, priors, grids, bootstrap: verbatim from `gc_per_law_refit.py` via the 12-04 script
  (S28, RT_GRID 13 pts 0.3–3× r_t(Harris), BETAS (−0.3, 0, 0.3), PRIOR_DEX 0.25, M ×0.25–4, BOOT B = 4000 seed 1).
  Default (narrow) grids only.
- **Second profile, registered: Wilson (1975) = LIMEPY g = 2** (Gieles & Zocchi 2015). Density
  ρ̂(φ) = e^φ P(g + 3/2, φ), P the regularised lower incomplete gamma, Poisson in King units
  (φ'' + 2φ'/x = −9 ρ̂(φ)/ρ̂(W0)). g = 2 fixed (no scan).
  - Mapping to the refit's (r_c, r_t): r_c := the radius where ρ = ρ0 / 2^1.5 (the ModHubble/King core definition used in
    the 12-04 script's `rc_est`). W0 is chosen so the Wilson model's r_t/r_c equals the refit's r_t/r_c (table on a W0 grid
    0.2–15, step 0.01; clamp and count if out of range).
  - Same Jeans/projection code as `sigma_beta_king`; grid refined toward r_t; the density goes to zero continuously at r_t.
- **Galactic field, registered:** g_ext = (233 km/s)² / R_GC (Baumgardt R_GC). The same field the 10-31 MOND+EFE arm used.
  - It enters L3 only through Ψ: monopole (angle average) of |∇Φ|² = g_s² + g_ext² (f′² + 2f²/r²)/3.
  - f is the l = 1 external mode of the shared field equation, (C r² f′)′ = 2 C f, regular at the centre and normalised to
    unit uniform field in the ambient medium at r_t (a = (2f/r + f′)/3 = 1). The cross term g_s·∇Φ_e is dipolar and
    angle-averages to zero. The l = 2 part of |∇Φ_e|² is dropped (orientation-averaged). Newtonian tides are omitted for
    every law, as in 10-31 and 12-04.
  - Newton is unchanged. L2's monopole has no g_ext term (its refraction term is dipolar), so L2 + g_ext = L2.
- **Ambient density (secondary arm):** ρ → ρ + ρ_bg everywhere in C, with ρ_bg from McMillan (2017) baryons at the
  Harris (R, z) position (R0 = 8.0 kpc), as in the diagnostic. Run for L2 and L3 + g_ext.
- L3 at D = 1 pc (kernel inside the action, 12-04 operator, extended with the g_ext term) is a **convergence control** only.
- (γ, ρ_crit) = (2, 0.161), floor Ω_m = 0.315, as registered.

## Arms
`W_newton`, `W_l2`, `W_l3_0`, `W_l3e_0` (L3 + g_ext), `W_l3e_1` (D = 1 pc), `W_l2b` (L2 + ρ_bg), `W_l3eb_0` (L3 + g_ext + ρ_bg),
`K_l3e_0` (King, L3 + g_ext), `K_l3_0` / `K_newton` rerun as reproduction.

## Controls (must pass before a verdict is read)
- **C1** King Newton / L3(D=0) Σχ² reproduce 285.29 / 1236.49 (±0.5).
- **C2** L3 + g_ext with g_ext = 0 reproduces L3 per cluster (|ΣΔ| < 0.1), on 6 clusters.
- **C3** l = 1 solver: for a smooth C step of width 1 % of radius from ε_in = 1 to ε_out = 0.315, the interior field
  f/r at the centre is within 1 % of 3ε_out/(ε_in + 2ε_out) = 0.5793.
- **C4** Wilson L3 + g_ext at D = 1 vs D = 0: |ΔΣχ²| < 5 % of the Δχ² vs Newton.
- **C5** Wilson W0 clamps: report the count; the verdict is void if more than 10 % of the best-fit models are clamped.

## Predictions (credences mine)
- **P1 (topic stake):** Wilson L3 + g_ext − Newton ≥ +9 at bootstrap z ≥ 3. Credence 85 %.
- **P2:** g_ext makes L3 worse on both profiles: Σχ²(L3 + g_ext) > Σχ²(L3), with ≥ 24/28 clusters individually worse.
  Credence 85 %.
- **P3:** Wilson L3 (no g_ext) − Newton ≥ +9 at z ≥ 2 (the 12-04 King result is not King-specific). Credence 70 %.
- **P4:** with the ambient density, Wilson L3 + g_ext + ρ_bg − Newton is still z ≥ 3. Credence 75 %.
- **P5:** Wilson L2 − Newton has |z| < 2. Credence 85 %.
- **P6 (analytic, computed after the runs, not a fit):** the same closed form, at the registered knee with D = 0 and the
  Galactic field at the Sun, gives a pressure jump across a cold/warm neutral-medium boundary (n ≈ 50 vs 0.5 cm⁻³) at least
  100× the measured CNM thermal pressure (Jenkins & Tripp 2011, log p/k ≈ 3.6). Credence 70 %. (I am not sure the ISM is a
  clean test. P6 only registers the size of the number. A verdict would need the reading on file.)

## Decision rule (fixed now)
- P1 holds: the GC exclusion under L3 holds on a profile registered in advance, with the Galactic field. The site can
  drop "post hoc" from the L3 GC verdict and say "registered profile, Galactic field included".
- Wilson L3 + g_ext z < 2: the exclusion was an isolated-cluster or King artifact, and the site says so.
- 2 ≤ z < 3: "disfavoured, not excluded", with the number.
