# PREREG: self-consistent C = tanh(K(ρ)·C + h) on the SPARC rows (explorer 2026-12-13)

Written before `self_consistent_c_on_sparc.py` exists. Topic:
`the-archives-dropped-self-consistent-c-is-its-only-feedback-equation-does-either-branch-survive-the-existing-kills.md`.

## Model
K(ρ) = γ ln(1 + ρ/ρ_c). C* = the largest root in [0, 1] of C = tanh(K C + h), h ≥ 0. g_obs = g_bar / C*.
With h = 0, C* = 0 for K ≤ 1 (threshold ρ_thr = ρ_c(e^{1/γ} − 1)); such points get C clipped at 1e-12, a divergent boost.

## Frozen pieces (reused unchanged)
Loader and likelihood from `two_pillars_head_to_head_fit.py` (h_disc = 0.3 kpc, Υ_disk 0.5, Gaussian in log g_obs, σ_int
free). N = 2438 rows, 122 galaxies. Comparators G (acceleration compander, −2lnL −7564.2) and F (unfloored tanh density
law, −4721.7, ΔBIC +2843 vs G).

## The #1 statistic (local-density no-go)
β = coefficient of log ρ in a weighted regression of log B on a cubic in log g_bar plus β log ρ (the 11-04 statistic).
Data: β = +0.003, 95% galaxy-block CI [−0.022, +0.027]. For a model, β_model is the same regression run on the model's own
log B. A model "dies on #1" if β_model lies outside the data CI by more than the data's half-width, i.e. |β_model − 0.003| >
0.05 (two data half-widths). It "survives #1" if β_model is inside the data CI.

## Arms
- SC0f: h = 0, γ and ρ_c free (3 params, same count as F).
- SChf: h free, γ and ρ_c free (4 params).
- SCh grid: h ∈ {0.01, 0.03, 0.1, 0.3}, γ and ρ_c free.
- SC0a / SCha: archive knee ρ_c = 0.028·V_flat^0.5 M☉/pc³, γ = 2; h = 0 and h free.

## Stakes
- **P1** SC0f ΔBIC vs G ≥ +2000.
- **P2** SChf ΔBIC vs G ≥ +2000.
- **P3 (the stake that can fail)** every free-knee arm has β_model ≤ −0.05, so it dies on #1. Fails if any arm with ΔBIC vs
  F ≤ 0 has β_model inside the data CI.
- **P4** archive knee, h = 0: more than 50% of rows lie below threshold (C* = 0). ΔBIC vs G > +8404 (the unfloored P_as).
- **P5** archive knee, h free: ΔBIC vs G > +5000.
- **P6** SChf best h ≤ 0.05, so the cap 1/tanh(h) ≥ 20 and TEST-09's bounded-boost kill does not bind on the SPARC fit.
- **P7** every fitted arm has C* < 0.999 at the solar-neighbourhood density (0.09 M☉/pc³, V = 220 km/s), so the LLR moving-G
  bound (|∂lnC/∂lnρ| ≲ 10⁻⁷ locally) excludes it as it does the unfloored law.
- **P8** the April 2026 claim ("C = 0 in galaxy outskirts, infinite anomaly") holds only at the archive knee: at the free
  knee, SC0f places its threshold below every SPARC row (0 rows sub-threshold).

## Controls
- Identity: G and F reproduce −7564.2 and −4721.7.
- Solver: at h = 0, K = 1.2, C* matches brentq to 1e-9; at h = 0.1, K = 0 gives tanh(0.1).
- β pipeline: β_F (fitted unfloored law) computed with the same code; β_G must be ≈ 0 (it has no ρ in it); a planted
  pure-ρ model log B = −0.2 log ρ must return β ≈ −0.2 + (leakage) and is printed.
