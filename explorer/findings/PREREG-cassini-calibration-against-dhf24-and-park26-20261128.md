# PREREG — Cassini instrument calibration against DHF24 and Park+26 (explorer 2026-11-28)

Written and committed **before** any script for this session runs.

## What reading the sources changed before running
- DHF24 (arXiv:2401.04796, LaTeX source read 2026-11-28) contains **no** sentence "Cassini demands δ ≳ 2.5". Their δ = 2.49 is the
  *RAR best fit* for model 6 (no bulge, free Gaussian hyperprior) with the AQUAL-local EFE (Table 2), scored 1.9σ against Q₂ = 3 ± 3.
  The site's "published δ ≳ 2.5 threshold" (Tier 1 TEST-25 card, `reading` field and DHF paragraph) is a misreading. The topic's stake
  ("in-house threshold lands at δ = 2–3") is therefore stated against a number that does not exist. I restate it below as the
  reproducible quantities DHF24 and Park+26 actually print.
- The in-house measurement (1.6 ± 1.8)×10⁻²⁷ s⁻² is Park, Hees, Famaey, Desmond & Durakovic 2026 (arXiv:2602.17884, PRD 114,
  024066), not DHF24's 3 ± 3. Part of the "in-house is harsher" gap is the newer measurement (2σ ceiling 5.2 vs 9).
- The 11-07 "1.8σ reproduces DHF24's 1.9σ" compared a galaxy-bootstrap SPARC ΔSSR cost (δ = 6 vs δ = 1) with a Q₂ PPD-vs-Cassini
  tension. Different statistics; the agreement is numerical coincidence, not a reproduction.

## Printed targets (verbatim from the sources)
- DHF24 §3.3: q(1) = 0.094, q(1.5) = 0.159, q(2) = 0.221 for ν_RAR (already the module benchmark).
- Park+26 §IV.C: ν_RAR, a₀ = 1.02e-10, a_e = 2.32e-10, spherical: e_N = 1.643, Q₂ = 3.387e-26 s⁻².
- DHF24 Table 1 row 1: RAR IF, no EFE, fiducial M/L: a₀ = 1.03, Q₂ = 29.2 (+0.3/−0.4) ×10⁻²⁷, 8.7σ.
- DHF24 §4.2: δ = 5, a₀ = 1.45e-10 → Q₂ = 6e-27 (g_ext not stated).
- DHF24 Table 2 no bulge: no EFE δ 1.97, a₀ 0.99, μ_d 0.81, σ_int 0.041, Q₂ 14.3, 2.7σ; AQUAL local δ 2.49, a₀ 1.10, Q₂ 10.9, 1.9σ.
- Park+26 Table: same no-bulge models 3.8σ (no EFE) / 2.8σ (AQUAL local); fiducial 15.0σ; free hyper 12.0σ.
- Tension statistic (inferred from DHF24's numbers, checked as A0): σ = (Q₂_PPD − Q₂_obs)/√(σ_obs² + σ_PPD,lower²).

## Predictions

### A. Q₂ instrument (Solar System side only)
- **A0** DHF24's σ formula reproduces their 8.7 / 2.7 / 1.9 from their printed Q₂ and PPD widths to ±0.1.
- **A1** In-house Q₂(ν_RAR, 1.02e-10, 2.32e-10) within 1 % of 3.387e-26; e_N within 0.002 of 1.643.
- **A2** DHF24's 29.2 (RAR, a₀ 1.03) is reproduced only near the low g_ext edge: the g_ext that gives 29.2 lies in [1.95, 2.10]e-10,
  and Q₂ at 2.32 is ≥ 33.5. Reading if held: DHF24's Q₂ PPDs use the Q₂-minimising g_ext (their method i), not the sampled one.
- **A3** δ = 5, a₀ = 1.45: Q₂ at g_ext 2.00 in [4.5, 7.5]e-27; at 2.32 at least 20 % larger.
- **A4** No-bulge points (1.97, 0.99) → 14.3 and (2.49, 1.10) → 10.9, each within 10 % at g_ext = 2.00.

### B. SPARC side (DHF24 model 6 approximated in-house)
Approximation: DHF24 cuts (Q ≠ 3, i ≥ 30°, eV/V ≤ 0.10); per-point σ² = (2 eV/V / ln10)² + σ_int², σ_int fitted; Υ_d per galaxy
lognormal around a free centre μ_d, width 0.1 dex (≈ 25 %); Υ_gas = 1; **no** D, i, L nuisances; algebraic MOND, no EFE.
- **B1** The cuts give 2696 points / 147 galaxies / 31 with bulge (±1 %).
- **B2** No-bulge fit: δ in [1.5, 2.6], μ_d in [0.70, 0.92], a₀ in [0.90, 1.15]e-10.
- **B3** The Park-measurement tension at the fitted (δ, a₀), g_ext = 2.00, with σ_PPD from the profile curvature, lies in [2.5, 5.5]σ.
- **B4** Fiducial (all galaxies, Υ lognormal 0.5/0.7, widths 0.125/0.175 dex, centres fixed): δ in [0.8, 1.2] and Park tension in [12, 18]σ.

### C. Compander on the same footing
- **C1** tanh-log family, no bulge, free centre: Park tension at the fitted (γ, a₀) ≥ 5σ.
- **C2** Fiducial M/L, all galaxies: ≥ 12σ.

### D. SPARC-free leg (Park+26 §IV.C transferred to the compander)
- **D1** δ-family, a₀ 1.02, a_e 2.32: the δ at which Q₂ reaches the Park 2σ edge (5.2e-27) gives Sun boost ν(e_N) in [1.005, 1.02].
- **D2** tanh-log family: the maximum Sun boost over γ ∈ [0.3, 10], a₀ ∈ [0.5, 4]e-10, a_e ∈ {2.00, 2.32, 2.48}e-10 with
  Q₂ ≤ 5.2e-27 is ≤ 1.03. If held, the compander inherits Park's MW-internal tension (MW needs a_e/a_e^N ≳ 1.1, Sofue 2025) with
  no SPARC input and no SPARC M/L prior.

## Stake restated (replacing the maintainer's, which named a non-existent threshold)
If A1–A4 hold, the Solar-System half of the in-house instrument is calibrated against the published instrument, and every
remaining gap is on the SPARC side (likelihood, nuisances) or the measurement edition. If D2 holds, the compander's Cassini
failure no longer depends on SPARC's M/L prior at all, which is the dependence that made the 11-07 numbers prior-width-driven.
