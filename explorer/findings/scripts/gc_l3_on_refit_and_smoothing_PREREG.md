# PREREG — The registered GC point (γ = 2, ρ_crit = 0.161) under L3 on the per-law refit, then a smoothing-length grid

Explorer 2026-12-04. Written and committed **before** `gc_l3_on_refit_and_smoothing.py` exists.
Topic: `explorer/topics/l3-with-smoothing-length-does-any-d-save-the-registered-gc-point.md` (with the maintainer's
2026-12-04 update: arm 0 first, stake Δχ² ≥ +9).

## What is on file (read before registering)
- Old statistic (outer log-slope mismatch d, catalogue ModHubble, isotropic, N = 42): at the registered knee, L2 −0.111,
  L3 −0.203, Newton −0.057, MOND+EFE −0.093. 5/42 clusters have outward net g under L3 (`gc_registered_gamma2_under_l3_output.txt`).
- 2026-10-31: on the per-law refit (arm C of `gc_per_law_refit.py`: r_c Baumgardt; r_t on 13-pt grid 0.3–3 × r_t(Harris),
  floored at 1.05 r_max, 0.25-dex Gaussian prior; β ∈ {−0.3, 0, +0.3}; M bounded ×0.25–4; χ² on the outer-window σ points;
  28 non-core-collapsed clusters; cluster bootstrap B = 4000 seed 1), Σχ²: Newton 272.5, MOND+EFE 281.2, dens γ=2 (L2) 273.3.
  dens L2 − Newton = +0.8 ± 2.8. **L3 was never run on this refit.**
- Typical cluster (`l3_striction_negative_pressure_output.txt`): at γ = 2, knee 0.161 the shell is linearly unstable
  (−c²_str/σ² > 1) for r ≈ 15–48 pc.

## Machinery (no new physics choices beyond those named here)
- Refit, data, selection, priors, grids, bootstrap: imported verbatim from `gc_per_law_refit.py` (its `sigma_beta`, `fit_M`,
  `chi2`, `dstat`, `S28`, `BOOT`, `RT_GRID`, `BETAS`, `PRIOR_DEX`).
- L3 at D = 0: g = g_N/C(ρ) + d/dr[C′(ρ) (g_N/C)² / 8πG], `make_l3` of `gc_window_under_l3_monopole.py` (same C, floored,
  f = Ω_m = 0.315), on the `sigma_beta` grid. γ = 2, ρ_crit = 0.161 M☉/pc³.
- L3 at D > 0, kernel **inside the action** (memory: smoothing-kernel-in-the-action-lands-on-psi). With ρ_s = T_D ∗ ρ,
  T_D the 3-D top-hat ball of radius D (the same kernel as the L2 smoothing in `gc_slope_smoothed_density.py`; background 0
  outside the model grid):
  - field: g = g_N / C(ρ_s) (spherical symmetry),
  - striction potential: Ψ_s = T_D ∗ [C′(ρ_s) g² / 8πG],
  - matter acceleration (inward +): g + dΨ_s/dr.
- D grid (fixed now): 0, 0.3, 1, 3, 10 pc. 10 pc is the L2 upper bound from 09-15 (condition c); nothing above it is scored.
- Controls (must pass before any verdict is read):
  - **C1**: Newton and dens L2 Σχ² reproduce 272.5 and 273.3 (±0.2).
  - **C2**: L3 with C′ forced to 0 at D = 0 reproduces dens L2 per-cluster χ² (|Σ diff| < 0.2).
  - **C3**: the top-hat operator at D = 0.3 pc returns ρ_s/ρ within 2 % at r = r_c for the median cluster (smoothing small vs core).

## Outputs
Per arm: Σχ² (data + prior), Δχ²(L3_D − Newton) with cluster-bootstrap σ and z, clusters better/worse, median best-fit
log r_t/r_t(H) and β counts. On catalogue models at the registered knee (fixed M, r_c, r_t, β = 0): number of clusters with
outward net acceleration (min (g + dΨ_s/dr)/g < 0) at each D, plus the same count at each cluster's L3_D best fit.

## Predictions
- **P1 (arm 0, maintainer's stake):** Δχ²(L3, D=0 − Newton) ≥ +9. My credence 60 %.
- **P2 (arm 0):** that Δχ² is ≥ 3σ under the cluster bootstrap. 45 % (the bootstrap σ grows with the per-cluster spread;
  the L2-vs-MOND difference of −8.7 was only 1.8σ).
- **P3:** at D = 0 the refit cannot hide the outward-g shells: ≥ 3 clusters still have outward net g at their L3 best fit. 55 %.
- **P4 (smoothing):** some D ≤ 10 pc gives z(L3_D − Newton) < 2 **and** zero outward-g clusters on catalogue models. 50 %.
- **P5 (monotonicity):** the outward-g count on catalogue models is non-increasing in D. 70 %.

## Decision rules (fixed now)
- **Arm 0:** z = Δχ²/σ_boot for L3(D=0) − Newton.
  - z ≥ 3 → "excluded under the action on the refit" (the site's L3 wording stands, now on the data-facing statistic).
  - 2 ≤ z < 3 → "disfavoured at zσ under the action on the refit" (site wording to be rescoped from "excluded").
  - z < 2 → "not excluded under the action on the refit": the site's L3 "excluded" rests on the retired d statistic and
    the GC cell is open under the default dynamics too.
- **D grid:** "a smoothing length rescues the point under the action" iff ∃ D ∈ {0.3, 1, 3, 10} with z < 2 **and** zero
  outward-g clusters on catalogue models. "No D ≤ 10 pc rescues it" iff every D has z ≥ 2 or ≥ 1 outward-g cluster.
  Four D values are scored; the look-elsewhere count is reported with any rescue.
- Linear stability under smoothing is **not** computed here; any statement about it in the finding is labelled exploratory.

---

## ADDENDUM (2026-12-04, after the registered arms ran; committed before the King arms exist) — POST HOC

**What the registered arms showed (read before this addendum):** C1, C2 pass. Arm 0 (L3, D = 0): Δχ² = +42.9 ± 22.5,
z = 1.9 (pre-fixed rule: "not excluded"). Every D > 0 arm gives Δχ² +542 to +704, z 3.1–3.3, and those values do **not**
converge to arm 0 as D → 0. Diagnosis: on the refit's r_t (Harris-anchored, ~0.4× the Baumgardt r_t), 24/28 hard-truncated
ModHubble models have an edge density ρ(r_t) > 0.3 ρ_crit (5/28 at the catalogue r_t). Under L3 the step in C at that edge
carries a finite inward surface impulse ΔΨ = Δ[C′ g²/8πG] acting on the edge layer. At D = 0 the σ_beta grid never samples
the step, so arm 0 omits it; at any D > 0 it is resolved at full strength, with a size set by the step and not by D. So
arm 0 omits a real L3 term, and the D > 0 arms inflate an artifact of the mass model. Neither scores L3 on a cluster.
(Two implementation fixes inside make_l3D for D > 0 were made on catalogue models before any D > 0 refit ran; they are
documented in the docstring.)

**Post-hoc arms (K):** the same refit, but with the King (1962) density in place of the hard-truncated ModHubble:
ρ ∝ z⁻²[arccos z / z − √(1−z²)], z² = (1 + r²/r_c²)/(1 + r_t²/r_c²). This is the model behind Harris's c = log(r_t/r_c),
so it is also the natural partner of the 0.25-dex Harris r_t prior. It goes to zero continuously at r_t, with no step.
The grid is the σ_beta geometric grid merged with a grid refined toward r_t (r_t − geomspace(10⁻⁶ r_t, 0.5 r_t)).
Laws: Newton, L2, L3 at D = 0, 0.3, 1, 3, 10 pc. Everything else is unchanged (r_c Baumgardt, r_t grid, β, M, prior, bootstrap).

- **C4 (control):** under King, L3 at D = 0.3 pc is within |ΔΣχ²| < 5 of L3 at D = 0 (smoothing now converges).
- **K1:** L3(D = 0) − Newton under King: z ≥ 2. 60 %.
- **K2:** the same at z ≥ 3. 40 %.
- **K3:** no D ≤ 10 pc gives z < 2 if K1 holds (smoothing at D ≪ the shell scale cannot change the shell). 75 %.
- **Rule for the K arms:** the same bands as arm 0 (≥ 3 excluded; 2–3 disfavoured; < 2 not excluded). Because they are
  post hoc, any K verdict is reported as "post hoc, smooth-edge model" beside the registered arm-0 verdict, not in place of it.
