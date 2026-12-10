# PREREG — LMC Cepheid G measurement as a fourth leg on density-keyed G (2026-12-10)

Written before `lmc_cepheid_g_leg.py` exists. Committed before it runs.

## Input (read today, verbatim via web-fetch agent)
Desmond, Sakstein & Jain 2021, PRD 103, 024028, arXiv:2012.05028, eq. 9:
G_LMC/G_SS = 0.927 (+0.051 / −0.037), five eclipsing-binary Cepheids (CEP-1812 excluded). The paper: "Our results
already rule out a 10% increase in G at the location of the LMC Cepheids at >3σ significance." G enters through
Kepler's law for the binary and through MESA pulsation models with G varied. So the measured G is G *at the binary*.

## Model of the prediction
G_eff = G/C(ρ_s), ρ_s the density smoothed with the Gaussian kernel of width ℓ used by the LLR scripts.
Predicted ratio R(ℓ) = C(ρ_SS(ℓ)) / C(ρ_LMC(ℓ)).
- ρ_SS(ℓ): `density_keyed_gdot_solar_motion.rates(ℓ)["rho"]` (09-23 densities, Sun in), unchanged.
- ρ_LMC(ℓ) = M_bin·W(0; ℓ) + ρ_amb.
  M_bin ∈ {6.4, 8.4} M☉. These are approximate total binary masses from recall of Pilecki et al., not read today,
  so they are bracketed. ρ_amb ∈ {0.01, 0.03, 0.1, 0.3} M☉/pc³. This is a deliberately wide bracket on the LMC disc
  plus gas at R ≈ 1–4 kpc, from a rough disc estimate (M* ≈ 2.7×10⁹, R_d ≈ 1.5 kpc, z₀ ≈ 0.3–0.5 kpc, HI Σ ≈ 10).
  No value was read today.
- "Out" variant: drop the Sun from ρ_SS and the binary from ρ_LMC, both together.
- Laws: the 74-law grid (`llr_self_term_in_and_out.law_grid()`), unchanged.
- ℓ ∈ {0.1, 0.3, 0.5, 1, 2, 3, 5, 10} pc.

## Exclusion rules (fixed now)
- LMC: excluded at 3σ if R > 0.927 + 3×0.051 = 1.080 or R < 0.927 − 3×0.037 = 0.816. Also report 2σ.
- BBN (Alvey 2020 as in `maintainer/scripts/bbn_g_ratio_density_keyed.py`): G_BBN/G_lab = C(ρ_SS) (C_BBN = 1).
  Excluded if (0.99 − C(ρ_SS))/0.025 > 3.
- LLR: 09-23 rule, bound 1e-12/yr, Sun in, as part A of `llr_self_term_in_and_out.py`.
  Only for ℓ in that script's list; at ℓ = 0.5 the census rule (part B) is used.

## Analytic expectation (written before running)
Lower-side LMC exclusion needs R < 0.816. Since C_LMC ≤ 1, R ≥ C_SS, so that needs C_SS < 0.816, which BBN already
excludes (threshold 0.915). **The lower side can never add a law.** Only the upper side (G_LMC > G_SS by > 8%) can,
and that needs C_LMC < C_SS/1.08: the LMC environment must be less dense than the Solar one *and* C must be steep
between the two densities.

## Stakes
- **S1 (main).** At every ℓ and every bracket corner, the LMC leg excludes no law that BBN and LLR both leave alive
  at the same ℓ. Fails if any (ℓ, corner) has a law excluded by LMC alone.
- **S2.** Under "in", at ℓ ≤ 1 pc the predicted R is ≤ 1 for every law and every corner. The binary's own weight is
  ≥ 6× the Sun's, so the LMC side is denser. The density-keyed direction therefore *agrees in sign* with the
  measured preference G_LMC < G_SS. Fails if any law gives R > 1 at ℓ ≤ 1 pc under "in".
- **S3.** Among the laws all three legs leave alive, no law at any ℓ ≤ 1 pc gives R below 0.97. So the
  measurement's ~1.5–2σ preference for R < 1 cannot be matched by an allowed law. Fails if an allowed law gives
  R ≤ 0.95.

## Can it fail?
S1 can fail at ℓ ≥ 2 pc with ρ_amb = 0.01–0.03, if a law is flat enough at 0.084 to pass LLR and BBN but steep
enough below it. Steepness there is what LLR measures, so I expect not. S2 can fail if the ambient term dominates
earlier than I estimate. S3 is the one I am least sure of.
