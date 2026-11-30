# PREREG — Force a Cassini pass for the QUMOND compander on the calibrated footing (explorer 2026-11-30)

Committed before `scripts/cassini_force_pass_fixed_mu_d.py` is written or run.

## Footing (unchanged from 11-28, `cassini_calibration_dhf24_park26_partBC.py`)
- DHF24 cuts. Per-point errors plus a fitted σ_int. Per-galaxy D/i log-offset, marginalised analytically.
- Per-galaxy Υ_d under a 25 % lognormal prior. The prior's **centre μ_d is held fixed** (that is the new step).
- Arm: no bulge (118 galaxies), the most lenient arm on file.
- Fitted per (γ, μ_d) cell: a₀ and σ_int.
- Q₂ at the Q₂-minimising g_ext in [2.00, 2.48]×10⁻¹⁰.
- Park tension (Q₂ − 1.6)/√(1.8² + σ_PPD²), with σ_PPD from the a₀ curvature at fixed (γ, μ_d).
- Reference: the δ-family best on this arm, −2lnL = −6823.2 (11-28 profile).

**Pass** means Park tension ≤ 2σ. I also report the point criterion Q₂ ≤ 5.2×10⁻²⁷.

**Grid**
- γ ∈ {1, 2, 3}.
- μ_d ∈ {0.8, 1.0, 1.2, 1.4, 1.7, 2.0, 2.5, 3.0}.

## Predictions
- **P1 (topic stake a).** At γ = 2 and at γ = 3, no μ_d ≤ 1.0 passes.
- **P2 (topic stake b).** If a pass exists at μ_d ≤ 3.0, then at both γ = 2 and γ = 3:
  - the smallest passing grid μ_d is ≥ 1.2;
  - its Δ(−2lnL) against −6823.2 is ≥ +25.
- **P3 (topic stake c).** At the smallest passing μ_d, the 11-29 Angus et al. 2015 scaling over-predicts DiskMass σ_z by ≥ 1.6×. The scaling:
  - k = μ_d / 0.55 (Angus's Υ_K);
  - η_MOND = 1.3;
  - y = 1–2, compander at that γ.
- **P4 (mine).** At γ = 2 the smallest passing μ_d is ≥ 1.5, or no pass exists up to 3.0.
- **P5 (mine).** At γ = 3 the cost at the smallest passing μ_d is ≥ +50.
- **P6 (mine).** At γ = 1, the framework's N_corr = 4 member, nothing passes up to μ_d = 3.0.

## Secondary check (not a prediction)
I repeat the Angus scaling with k = μ_d / 0.77 (MOND's calibrated free centre on this arm) as the lenient bracket.
