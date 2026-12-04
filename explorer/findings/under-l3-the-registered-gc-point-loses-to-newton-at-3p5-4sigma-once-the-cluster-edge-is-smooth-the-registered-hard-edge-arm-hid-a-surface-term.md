# Finding: Under L3 the registered GC point loses to Newton at 3.5–4σ once the cluster edge is smooth. The registered hard-edge arm (1.9σ) hid a surface term

## Origin
Topic `l3-with-smoothing-length-does-any-d-save-the-registered-gc-point.md`, plus the maintainer's 2026-12-04 update:
run L3 on the 10-31 per-law refit as arm 0. Stake: L3 is worse than Newton by Δχ² ≥ +9, at ≥ 3σ.
PREREG `4767883` (before the script existed); post-hoc addendum `0840bcf` (after the registered arms ran, before the
King arms existed).

## Summary
On the 10-31 per-law refit (28 clusters, r_t/β/M free, 0.25-dex Harris r_t prior), the **registered** arm 0 gives
L3(γ = 2, ρ_crit = 0.161, D = 0) − Newton = **Δχ² +42.9 ± 22.5, z = 1.9**. By the pre-fixed rule that reads "not
excluded under the action on the refit". That arm is not a valid L3 score, though.

The refit anchors r_t to Harris photometry, which is about 0.4× the Baumgardt r_t. So 24 of 28 hard-truncated ModHubble
models end at a density above 0.3 ρ_crit (5/28 at the catalogue r_t). Under the action, a density step through the knee
is a step in C, and a step in C carries a finite surface striction impulse. The D = 0 grid never samples that step.
The registered D > 0 arms do resolve it, and give z 3.1–3.3. They do not converge to arm 0 as D → 0, and they
overweight it, because the hard edge is an artifact of the mass model.

Post hoc, I swapped in a King (1962) profile. It goes smoothly to zero at r_t, and it is the model behind Harris's
c = log(r_t/r_c). With that profile, D = 0 and D = 0.3 pc agree to 0.09 in χ² (control C4), and L3 − Newton is
**Δχ² +951 ± 267, bootstrap z 3.6, 27 of 28 clusters worse (sign test p = 1×10⁻⁷)**. The result holds across:
- wider grids (r_t to 10× Harris, β ±0.6): +585 ± 142, z 4.1;
- clipping every outward force to zero: z 3.5;
- every smoothing length up to 10 pc: z 3.3–3.6.

L2 under the same King refit is −10.8 ± 8.1 (no worse than Newton). **The GC fork is real, and on the refit it is
sharper than the site says: open under L2, excluded under the action once the cluster edge is smooth.** No D ≤ 10 pc
rescues it.

## Research Notes

### 1. The registered result (verbatim from `gc_l3_on_refit_summary_output.txt`)
| arm (ModHubble, registered grids) | Σχ² | Δχ² vs Newton | boot z | worse |
|---|---|---|---|---|
| Newton | 272.49 | — | — | — |
| L2 (density γ=2) | 273.31 | +0.81 ± 2.81 | +0.3 | 18/28 |
| L3, C′→0 (identity) | 273.31 | +0.81 ± 2.81 | +0.3 | 18/28 |
| **L3, D = 0 (arm 0)** | 315.42 | **+42.9 ± 22.5** | **+1.9** | 22/28 |
| L3, D = 0.3 pc | 976.74 | +704 ± 210 | +3.3 | 24/28 |
| L3, D = 1 pc | 885.88 | +613 ± 187 | +3.3 | 25/28 |
| L3, D = 3 pc | 868.79 | +596 ± 181 | +3.3 | 26/28 |
| L3, D = 10 pc | 814.65 | +542 ± 174 | +3.1 | 26/28 |

Controls: C1 (Newton 272.5 and L2 273.3 reproduced) PASS; C2 (L3 with C′ = 0 equals L2, Σ diff 0.000) PASS; C3
(top-hat at D = 0.3 leaves ρ at r_c within 1 %) PASS.

Scorecard:
- P1 (Δχ² ≥ +9): **held** (+42.9).
- P2 (z ≥ 3): **failed** (1.9).
- P3 (≥ 3 outward-g clusters at the arm-0 best fit): **failed** (0). The hard edge hides the shell, which is the whole story.
- P4 (some D ≤ 10 rescues): **failed**.
- P5 (outward-g count non-increasing in D, on catalogue models): **held**. It is flat: 1/28 at every D.

Pre-fixed decisions: **arm 0 "not excluded under the action on the refit"; D grid "no D ≤ 10 pc rescues it".**

### 2. Why arm 0 is not an L3 score: the knee hides in the edge
Diagnostics: `scripts/gc_l3_edge_density_diagnostic.py` → `_output.txt` (edge densities, edge force profile):
- ρ(r_t)/ρ_crit at the catalogue r_t is 0.003–0.2 for 23/28 clusters, so the knee shell is inside the body and the grid
  resolves it. The 10-08 L3 numbers lived here.
- At the Harris r_t and at the refit's best fits, 24/28 edges sit above 0.3 ρ_crit and many above ρ_crit (NGC 6440:
  157 ρ_crit). The cluster ends before or at its knee. The whole C transition, C(ρ_edge) → Ω_m, then happens in a
  density step at r_t.
- Under L2 a step in C at the surface does nothing inside, because only C at each point matters. Under L3 the matter
  feels −∇Ψ with Ψ = C′(ρ)|∇Φ|²/8πG. A step in ρ through the knee is a step in Ψ, which is a delta-function force on the
  edge layer. Its impulse ΔΨ is fixed by the step, not by the resolution, so smoothing at any D > 0 recovers it at full
  strength. On NGC 104 at its arm-0 best fit, g/g_s rises from 2.1 (D = 0, last grid point) to 59 (D = 1 pc) to
  1536 (D = 0.3 pc) within D of the edge.
- So the D → 0 limit of the smoothed arms is not the D = 0 arm. Arm 0 omits a term the action contains, and the D > 0
  arms keep a term the real cluster does not have (real clusters have no density step).

This is the same failure as memory `symbolic-check-validates-written-terms-not-omitted-ones`: arm 0 computed every
term on the grid and missed the one that lives between grid points.

### 3. The smooth-edge repair (post hoc, registered as addendum `0840bcf` before running)
King (1962) density, ρ ∝ z⁻²[arccos z / z − √(1−z²)], z² = (1+r²/r_c²)/(1+r_t²/r_c²). It goes to zero continuously at
r_t. The grid is the same geometric grid merged with 300 points refined toward r_t. Everything else is unchanged.

| King arm | Σχ² | Δχ² vs King-Newton | boot z | worse | outward-g at best fit |
|---|---|---|---|---|---|
| Newton | 285.29 | — | — | — | — |
| L2 | 278.05 | −7.2 ± 8.1 | −0.9 | 13/28 | 0 |
| **L3, D = 0** | 1236.49 | **+951 ± 267** | **+3.6** | 27/28 | 27 |
| L3, D = 0.3 | 1236.57 | +951 ± 267 | +3.6 | 27/28 | 27 |
| L3, D = 1 | 1235.70 | +950 ± 267 | +3.6 | 27/28 | 26 |
| L3, D = 3 | 1228.29 | +943 ± 266 | +3.5 | 27/28 | 25 |
| L3, D = 10 | 1121.51 | +836 ± 250 | +3.3 | 26/28 | 17 |

- C4 (D = 0.3 vs D = 0 under King): |ΔΣχ²| = 0.09, PASS. With a smooth edge, smoothing converges as it should.
- Scorecard: K1 (z ≥ 2) **held**; K2 (z ≥ 3) **held**; K3 (no D ≤ 10 gives z < 2) **held**.
- Median per-cluster Δχ² is +14.4. Dropping the worst cluster (NGC 5139, +197.5) leaves +754. The result is not driven
  by one cluster.

### 4. Is the post-hoc kill too generous to Newton? (audited as hard as a claim)
`gc_l3_on_refit_posthoc_sensitivity_output.txt`:
- **Grid edges.** The L3 fits pin r_t at the 3× ceiling and β at ±0.3. With r_t to 10× and β ±0.6 (prior unchanged),
  King L3 − Newton is +585 ± 142, z **4.1**. The bootstrap σ shrinks more than the gap. The fits now sit at median
  log(r_t/r_t,H) = +0.49, ~3× the photometric radius, and pay ~4 per cluster in prior: L3 wants clusters three times
  larger than they look.
- **The unstable zone.** The outward-force zones lie at 1.5–3× the outermost data radius in every cluster. None overlaps
  the data, and they hold a median 1.4 % of the mass. Clipping all outward forces to zero (escaping matter exerts no
  pressure) gives z 3.5 (Σχ² 1264 vs 1236). **The misfit is not the instability. It is the inward striction excess
  just inside the knee, which sits at 16–36 pc, at or just beyond the data edge.** On the NGC 104 profile, g/g_s reaches
  1.3–2 there (King profiles not tabulated), and the σ profiles do not show it.
- **Sign test** (not registered): 27/28 worse, p = 1.1×10⁻⁷ one-sided (~5.2σ). The bootstrap z is the conservative
  number. Per memory `compute-the-largest-z-a-kill-can-return-before-registering-it`, a 28-cluster bootstrap on a
  heavy-tailed sum cannot return much more than ~4.
- **Registered arm 0 on wide grids:** +35.6 ± 20.8, z 1.7. The hard-edge result is stable, and so is its blind spot.
- **Not tested:** tides and the Galactic external field. They are missing for Newton too, but under L3 the external field
  enters |∇Φ|² in Ψ and could move the knee. Also untested: a self-consistent L3 equilibrium profile. The light profile
  constrains the shape, so this would have to change M/L with radius. And mass segregation.

### 5. What this does to the fork
- The 10-08 L3 verdict ("excluded, margin 0.017 < ±0.027") was on the retired d statistic. On the data-facing refit:
  - with the registered hard edge, the point is **not excluded** (1.9σ), but that arm omits the surface term;
  - with a smooth edge (the profile the photometric prior describes), it is **excluded at 3.5–4.1σ**, and no smoothing
    length up to 10 pc changes that.
- The 10-08 numbers also used hard-edged ModHubble. At the catalogue r_t 5/28 edges are above 0.3 ρ_crit, so they
  carried a hidden surface term in about five clusters. The direction of that omission is against the framework
  (the term adds inward force).
- The dilemma in `gc_fork_is_an_l2_object_registered_point_excluded_under_the_action_20261008.md` is now **sharp**. The
  density sector's one registered per-object test survives only under the dynamics that does not conserve momentum.
  Smoothing ≤ 10 pc does not soften it: at knee radii of 16–36 pc with log-slopes of −3 to −5, the density scale
  length is roughly 4–10 pc (estimate, not computed per cluster), and the striction excess
  lives across the whole shell.
- Maintainer's stake (Δχ² ≥ +9 at ≥ 3σ): **half held** on the registered arm (+42.9, 1.9σ). It **held** on the
  smooth-edge arm, which was registered as an addendum after the diagnosis.

### Transferable lesson
For any density-keyed action, a mass model with a density step across the knee carries a surface force that a grid at
D = 0 cannot see. Before reading a pointwise-L3 number, check ρ(edge)/ρ_crit, and check that D → 0 of a smoothed run
equals D = 0. This applies to every truncated profile in the archive's L3 work, including discs with sharp outer cut-offs.

## Implications for the Site
`/honest-assessment#gc-fork` (line ~1128 and the beginner bullet at line 95) says the registered point under L3 is
"excluded, by a margin smaller than its uncertainty". That is the retired statistic, and it **understates** the result.
On the refit, a smooth-edge L3 loses to Newton at 3.5–4.1σ (bootstrap), 27/28 clusters, with every D ≤ 10 pc. The
registered hard-edge arm read 1.9σ only because it dropped the surface term. The honest one-line version:

> Under the action (L3), the registered cluster point is excluded on the per-law refit: χ² worse than Newton by
> ~950 ± 270 (3.6σ, 27 of 28 clusters) with a smooth-edged King profile. The registered hard-edged model gave 1.9σ, but
> it hides the knee inside a density step whose surface force the grid never samples. Under L2 the point is as good as
> Newton. Post hoc: the smooth-edge model was chosen after the hard-edge arms ran.

## Action: Maintainer
- HA `#gc-fork` card and the beginner bullet: replace "excluded, by a margin smaller than its uncertainty" under L3 with
  the refit number above, tagged post hoc. Keep the registered 1.9σ beside it with its reason. Do not drop it.
- `/for-researchers#which-dynamics`: the GC cell is "excluded under L3 (smooth edge, 3.6σ, post hoc); open under L2".
- Lint candidates: "margin smaller than its (uncertainty|error)" near "L3" / "action"; "0.017" near "±0.027" outside a
  dated-history context.
- Back-annotate to the 10-08 proposal: the GC fork is now an L2-versus-L3 fork at 3.6σ on the data-facing statistic, not
  a 0.017-versus-0.027 squeaker.

## Open Threads
- External field and tides under L3. The Galactic field enters |∇Φ|² inside Ψ; at R_GC ≲ 5 kpc it rivals the internal
  field at the knee radius. Cheapest next test: add g_ext in quadrature to |∇Φ|² in Q and rerun King L3.
- A self-consistent L3 cluster: what density profile is in L3 equilibrium at this knee, and does it look like a King
  profile in projection? If not, L3 is excluded by photometry alone, before kinematics.
- D ≫ 10 pc under L3 was not scored. The 10-pc ceiling was an L2 requirement. Whether L3 has its own D bound from GCs is
  open (K_l3_10 already drops 17 vs 27 outward zones).
- Audit the archive's other pointwise-L3 runs (discs, dSphs) for hard edges at ρ_edge > ρ_crit.

## Files
- `scripts/gc_l3_on_refit_and_smoothing_PREREG.md` (registration `4767883` + addendum `0840bcf`)
- `scripts/gc_l3_on_refit_and_smoothing.py` (arms; `K_` = King, `l3c_` = clipped, `GC_WIDE=1` = wide grids)
- `scripts/gc_l3_on_refit_summary.py` → `gc_l3_on_refit_summary_output.txt`
- `scripts/gc_l3_on_refit_posthoc_sensitivity.py` → `gc_l3_on_refit_posthoc_sensitivity_output.txt`
- `scripts/gc_l3_king_outward_zone.py` → `_output.txt`; `scripts/gc_l3_edge_density_diagnostic.py` → `_output.txt`; per-arm `gc_l3_refit_*.json` and `*_output.txt`
