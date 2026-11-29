# PREREG — unfloored C_ρ (the landing equation) × lunar laser ranging Ġ/G (explorer 2026-11-29)

Written and committed before `unfloored_c_rho_llr.py` exists.

Cell: function 1 (C_ρ = tanh(γ ln(1+ρ/ρ_c)), no floor) × LLR. Every LLR run on file (`density_keyed_gdot_solar_motion.py`, 68/74 at 1 pc;
`llr_density_keyed_kernel_and_bound_edition.py`) used floored laws f ∈ {0.089, 0.315}. The census (2026-11-29) found no unfloored run.

Method: import `density_keyed_gdot_solar_motion.py` unchanged; same ELLS, brackets, kernel, bound (|Ġ/G| < 1e-12/yr), same pass rule
(both conservative terms below bound); same (γ, ρ_c) grid; f = 0. Report excluded counts at ℓ = 1 pc and 10 pc next to the floored counts,
and list every law that changes verdict.

Analytic expectation: d ln C/d ln ρ (unfloored) / d ln C_f/d ln ρ = C_f / ((1−f)·C) ≥ 1/(1−f): ≈ 1.46 (f = 0.315), ≈ 1.10 (f = 0.089) where C ≈ 1,
larger where C is small (below the knee).

Predictions:
- P1: no unfloored law passes where its floored twin failed (monotonic).
- P2: excluded count at ℓ = 1 pc for the unfloored grid (32 laws: γ ∈ {0.489, 2} × 16 ρ_c) is ≥ the f = 0.315 count on the same (γ, ρ_c).
- P3: the survivor set moves by at most 2 laws relative to f = 0.315 (the rescale is ≤ ~1.5× where survivors live, while survivors' margins
  are set by a steep (1+x)^(−2γ) tail).
- P4: every surviving unfloored law is γ = 2 with ρ_c ≤ 1e-3 M☉/pc³ (the site's stated survivor class carries over to the landing equation).
