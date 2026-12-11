# PRE-REGISTRATION — Refracted Gravity self-force on an observed-lopsided disc (2026-12-11)

Written and committed before the solver exists. Topic:
`topics/size-the-refracted-gravity-self-force-on-an-observed-lopsided-disc-before-any-outreach.md`.

## Theory under test
RG field equation ∇·(ε(ρ)∇Φ) = 4πGρ, matter moved by g = −∇Φ (L2).
ε(ρ) = ε₀ + (1−ε₀)·½[1 + tanh(Q ln(ρ/ρ_c))] (the Q·ln form, verified against the authors' LaTeX on 11-27).
Net force F = −∫ρ∇Φ d³x = −(1/8πG)∫|∇Φ|²∇ε d³x (Maxwell-stress identity).

## Calibrations
- **Registered:** DiskMass (DMS) mean, ε₀ = 0.56, Q = 0.92, ρ_c = 7.4×10⁻⁴ M☉/pc³ (the disc calibration).
- Sensitivity only: DMS joint (0.661, 1.79, 4.3×10⁻³); E0 mean (0.089, 0.47, 8.3×10⁻³).

## Galaxy model
- Stellar disc: M* = 4×10¹⁰ M☉, h_R = 3 kpc, sech²(z/z₀) with z₀ = h_R/7.3 = 0.41 kpc (DiskMass h_R/z₀ relation).
- **Registered model B:** plus gas disc, M_g = 1×10¹⁰ M☉, h_g = 6 kpc, sech²(z/0.15 kpc), constant thickness.
- Variants: A = stars only; C = gas flaring, z_g = 0.15·exp(R/12 kpc) kpc.
- Lopsidedness: Σ → Σ[1 + A₁ w(R) cos φ] on stars and gas alike. w normalized so its mean over
  1.5–2.5 h_R is 1 (the band where Zaritsky & Rix measure A₁). Two radial profiles:
  w_a ∝ 1 − exp(−R/h_R) (registered); w_b ∝ R (linear ramp, capped at 2 after normalization).
- Linear in A₁ (m = 1 harmonic solve in (R, z)); results quoted per A₁ = 0.1, scaled ∝ A₁.

## Numerics
- Background m = 0 solve and m = 1 solve, finite-volume, cylindrical, nonuniform grid (uniform inner
  region, geometric to ~1000 kpc), z ≥ 0 with even symmetry. Outer BC: m = 0 monopole −GM/(ε₀ r); m = 1 zero.
- F_x evaluated two ways: direct −∫ρ ∂_xΦ and the identity. **Controls:** (i) ε ≡ 1: the direct F_x must vanish to
  < 1 % of either of its two cancelling terms; (ii) direct and identity agree within 5 %; (iii) a grid with half the
  spacing changes F_x by < 5 %.
- If a control fails, the result is not reported as a number.

## Criterion (the topic's stake)
- a_cm = F_x / M_tot. **Stake holds** if, for A₁ = 0.1, Ω_p = 0 (fixed lopsided pattern), DMS mean, model B, w_a:
  ½ a_cm t² > h_R = 3 kpc at t = 1 Gyr.
- Also reported (not part of the stake): CM velocity and displacement at 0.1, 1, 10 Gyr; for a rotating pattern
  (Ω_p = 5 Gyr⁻¹, and the kinematic Ω − κ at 2 h_R) the bounded excursion 2a/Ω_p² and the drift a/Ω_p for a mode
  switched on abruptly; a_cm in units of a₀ and of the disc's own g at 2 h_R and at the ε-transition radius.

## Predictions written before running
- P1: |a_cm| per A₁ = 0.1 lies in 10⁻³–3×10⁻² a₀ (order-of-magnitude estimate ½·g(shell)·(1−ε₀)·A₁).
- P2: the stake holds for Ω_p = 0 (displacement ≳ 5 kpc at 1 Gyr).
- P3: for any rotating pattern with Ω_p ≥ 5 Gyr⁻¹ the bounded excursion is < h_R.
- Sign (toward or away from the heavy side): no prediction.
