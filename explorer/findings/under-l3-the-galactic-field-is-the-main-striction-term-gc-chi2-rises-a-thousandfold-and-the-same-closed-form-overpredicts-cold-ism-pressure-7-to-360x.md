# Finding: Under L3 the Galactic field is the main striction term. It raises the GC χ² about a thousandfold, and the same closed form overpredicts cold-ISM pressure by 7–360×

## Origin
Topic `register-a-second-smooth-gc-profile-and-the-galactic-field-under-l3-before-counting-the-exclusion.md` (maintainer
2026-12-05).
- PREREG `4c8395c` (`findings/scripts/gc_l3_wilson_and_galactic_field_PREREG.md`), committed before the run script existed.
- The only computation before it was a no-χ² environment diagnostic.
- Part C of the closed-form check (every archived knee, ISM) is post-registration and labelled as such.

## Summary
My 12-04 L3 globular-cluster (GC) runs treated each cluster as isolated: no external field in |∇Φ|², no ambient
density. That is the wrong limit.
- At the knee radius the Galactic field exceeds the cluster's own field in **28/28** clusters (median 8×, range 2.2–18×).
- L3's striction potential is Ψ = C′(ρ)|∇Φ|²/8πG, so the omitted term is ~60× the included one.

For a uniform external field it integrates to a closed-form **confining pressure**:

  P_e(r) = K [C(ρ) − C(ρ_out) − ρC′(ρ) + ρ_out C′(ρ_out)],  K = g_ext²/8πG

The code reproduces this to 0.1 %.
- For ρ ≫ ρ_crit it is ≈ K(1 − Ω_m).
- That adds Δσ² ≈ K(1 − Ω_m)/ρ to every cluster, which is hundreds of (km/s)² in the outer data window.

Registered runs (28 clusters, the 10-31 per-law refit):
- Wilson (registered profile), L3 + g_ext: Σχ² **435,974** against Newton's **358**.
- King, L3 + g_ext: Σχ² **269,437**.
- Every cluster is individually worse than Newton by ≥ 220 in χ² (Wilson; King ≥ 298).
- The median cluster's χ² is ~1,400× Newton's.
- Adding the ambient baryonic density rescues one bulge cluster (NGC 6440, where ρ_bg > ρ_crit) and no others.

**Scorecard:** P1, P2, P3, P5 held. P4 **failed by its letter** (bootstrap z 2.96 < 3) while every cluster is worse by ≥ 51.

The cluster bootstrap z is the wrong yardstick here. It *falls* as the effect grows (4.1 → 3.2), because one cluster
(NGC 104) carries a third of the sum.

**L2 is untouched:** Wilson L2 − Newton = +1.3 ± 19.4, and with ambient density −3.0 ± 18.6. The fork is no longer about
how many sigma. Under the action (L3), the registered density point is excluded by orders of magnitude once the cluster
sits in the Galaxy. Under L2 it is as good as Newton.

The same closed form applies wherever matter crosses the knee in an ambient field. Near the Sun:
- The cold/warm neutral-medium boundary must carry a pressure jump of **P/k ≈ 1.4×10⁶ K cm⁻³** at the registered
  knee (D = 0).
- That is 184–361× the measured CNM thermal pressure (Jenkins & Tripp 2011, ⟨log p/k⟩ = 3.58).
- It is ≥ 7× at every (γ, ρ_crit) pair the archive carries (post hoc, part C).

This is a candidate test of L3 at sub-parsec smoothing, the window lunar laser ranging (LLR) leaves open. It is not yet
a verdict.

## Research Notes

### 1. Pre-registration diagnostic (`gc_l3_environment_diagnostic_output.txt`)
- g_ext = 233²/R_GC, the field the 10-31 refit's MOND+EFE arm already used.
- On the catalogue King model, g_ext/g_s at the knee radius (ρ = 0.161) has median 7.97. It is > 1 in 28/28 clusters and
  largest in the bulge (NGC 6366 18, NGC 6652 17, NGC 6401 16).
- Ambient baryonic density (McMillan 2017 discs + bulge): ρ_bg/ρ_crit has median 0.021. It is > 0.1 in 7/28 and > 1
  in 1/28 (NGC 6440, 2.1).
- This is why the 12-04 finding's open thread ("g_ext could move the knee") was sized wrong. g_ext does not move the
  knee. Through |∇Φ|² it multiplies the striction at the knee by (g_ext/g_s)².

### 2. The closed form, and the code against it (`gc_l3e_closed_form_check_output.txt`, part A)
- Ψ_e = C′(ρ) g_e²/8πG with g_e uniform. Then ∫_r ρ dΨ_e = K∫ρ dC′, which integrates by parts to the bracket above.
- C′ grows monotonically as ρ falls, so the bracket is positive: matter is pushed **inward**, and the interior must be
  over-pressured by K·ΔC.
- On NGC 288's catalogue Wilson model with the uniform field, the code's ΔP equals the closed form to 0.999–1.007 at
  every radius.
- With refraction (the l = 1 mode of the shared field equation), ΔP falls to 0.6× in the core. It rises slightly
  outside, where the field around a high-C body is enhanced on angle average: ⟨|∇Φ_e|²⟩ = 1 + 2(b/r³)².
- The resulting Δσ²:
  - 0.5–2.7 (km/s)² inside 5 pc;
  - 21 at 10 pc;
  - **282 at 20 pc and 377 at 30 pc**, where NGC 288's observed σ² is ~6 (km/s)².

### 3. Registered runs (`gc_l3e_summary_output.txt`)
| arm | Σχ² | Δ vs same-profile Newton | boot z | clusters worse | median Δ |
|---|---|---|---|---|---|
| King Newton | 285.29 | — | — | — | — |
| King L3 | 1236.49 | +951.2 ± 267.4 | +3.6 | 27/28 | +14.4 |
| King L3 + g_ext | 269437.47 | +269152.2 ± 68108.4 | +4.0 | 28/28 | +6309.7 |
| Wilson Newton | 357.66 | — | — | — | — |
| Wilson L2 | 358.94 | +1.3 ± 19.4 | +0.1 | 10/28 | −0.1 |
| Wilson L2 + ρ_bg | 354.68 | −3.0 ± 18.6 | −0.2 | 9/28 | −0.1 |
| Wilson L3 | 3100.80 | +2743.1 ± 669.5 | +4.1 | 27/28 | +41.9 |
| **Wilson L3 + g_ext** | **435974.21** | **+435616.6 ± 134150.8** | **+3.2** | **28/28** | **+7826.0** |
| Wilson L3 + g_ext + ρ_bg | 391347.35 | +390989.7 ± 132260.4 | +3.0 | 28/28 | +6839.5 |

Controls:
- C1 (King Newton and L3 reproduce 12-04): PASS.
- C2 (L3 + g_ext at g_ext = 0 equals L3 on 6 clusters, max |diff| 0): PASS.
- C3 (l = 1 solver, smooth step ε 1 → 0.315: interior f/r 0.5825 vs analytic 0.5798): PASS.
- C4 (D = 1 pc vs D = 0, |ΔΣχ²| 42 of 435,617): PASS.
- C5: no Wilson best fit is W0-clamped in any L3 arm (1/28 in the two L2 arms).

Scorecard:
- **P1** (Wilson L3 + g_ext − Newton ≥ +9 at z ≥ 3): **HELD** (+435,617, z 3.2).
- **P2** (g_ext worsens L3 on both profiles, ≥ 24/28 each): **HELD**, 28/28 on both.
- **P3** (Wilson L3 alone ≥ +9 at z ≥ 2): **HELD** (+2,743, z 4.1). The 12-04 King result was not King-specific; Wilson
  is worse.
- **P4** (with ρ_bg still z ≥ 3): **FAILED** (z 2.96). The direction and size are not in question (§4); the registered
  statistic missed the threshold.
- **P5** (Wilson L2 |z| < 2): **HELD** (z 0.1).
- Decision rule (P1 held): the GC exclusion under L3 holds on a profile registered in advance, with the Galactic field.

### 4. Why the bootstrap z goes down as the effect goes up (post hoc, `gc_l3e_posthoc_robust_output.txt`)
- The cluster bootstrap divides the summed Δχ² by the spread of resampled sums. That spread is set by the largest
  clusters: NGC 104 alone carries 31 % of the Wilson L3 + g_ext sum, and 34 % with ρ_bg. So z sits near √N·mean/sd,
  about 3–4, whatever the size.
- This is memory `compute-the-largest-z-a-kill-can-return-before-registering-it`, again. I registered z ≥ 3 for P4
  without computing the ceiling, and the ceiling is about 3.
- Size-aware descriptions (not registered):
  - smallest per-cluster Δχ²: +220 (Wilson + g_ext), +51 (with ρ_bg; NGC 6440, the only cluster with ρ_bg > ρ_crit),
    +298 (King + g_ext);
  - sign test 28/28: p = 3.7×10⁻⁹;
  - median χ²(L3 + g_ext)/χ²(Newton): 1,379 (Wilson), 1,287 (with ρ_bg), 1,650 (King);
  - bootstrap of the **median** Δχ²: 2.5th percentile 4,923 (Wilson + g_ext) and 3,648 (with ρ_bg). The lowest of 4,000
    resamples is 1,546.
- What the fits do: L3 + g_ext pins M at the ×4 ceiling in 9/28 clusters (Wilson; King 9/28) and r_t at 3× in 19/28
  (King 8/28). Wilson Newton pins r_t in 4/28 and M in 0/28. Raising
  ρ is the only way to dilute Δσ² ∝ 1/ρ, but σ_N² ∝ M rises with it, so there is no interior optimum that fits. A wider
  M range would not rescue it, and photometric M/L forbids ×4 anyway.

### 5. Ambient density (secondary arm)
- ρ_bg enters C everywhere. Where ρ_bg ≳ ρ_crit, the knee is pre-crossed and C′ is small, so the striction switches off.
- Under ρ_bg:
  - NGC 6440 (ρ_bg/ρ_c 2.1): 5,206 → 168;
  - NGC 6304 (0.9): 3,217 → 798;
  - NGC 6401 (0.56): 24,106 → 12,329;
  - NGC 6656 (0.44): 13,724 → 6,398;
  - the halo clusters do not move.
- Only clusters inside the bulge's own knee are partly spared, and none reaches Newton. This is the environmental
  version of `compact-bodies-sit-in-their-own-permittivity-bubble-…md`. The bubble here is the Galaxy's, and it
  covers 1/28.

### 6. Convergence control C4 (D = 1 pc)
Wilson L3 + g_ext at D = 1 pc: Σχ² 435931.99 vs 435974.21 at D = 0 (|Δ| = 42.2, against a 5 % tolerance of 21,781).
**C4 PASS.** D = 1 − Newton is +435574.3 ± 134022.4, z 3.3, 28/28 worse.

### 7. The same closed form in the interstellar medium (P6 registered on size; part C post hoc)
`gc_l3e_closed_form_check_output.txt` parts B–C. Near the Sun:
- g_e = 233²/8.1 kpc = 2.17×10⁻¹⁰ m/s², so K = 416 M☉ pc⁻³ (km/s)², i.e. P/k = 2.0×10⁶ K cm⁻³.
- At the registered knee (γ = 2, ρ_crit = 0.161 ↔ n = 4.65 cm⁻³ at μ = 1.4), a WNM (n 0.5) → CNM (n 50) boundary has
  bracket 0.674. That gives **ΔP/k = 1.37×10⁶ K cm⁻³**, or 2.8×10⁵ to 7.0×10⁵ with refraction (normal-incidence slab to
  dielectric sphere).
- Measured CNM thermal pressure: ⟨log p/k⟩ = 3.58, rms ≥ 0.175 dex, mass-weighted; only ~0.05 % of the gas is above
  10^5.5 (Jenkins & Tripp 2011, ApJ 734, 65; abstract read today).
- So L3 needs every cold cloud at 74–361× the measured mean (sphere value 184×). **P6 held** on the registered
  (uniform) number. The crude normal-incidence refraction bound (74×) is below the 100× line.

| (γ, ρ_crit) on file | n_crit (cm⁻³) | bracket | ΔP/k uniform | ×CNM (sphere–uniform) | well √(2ΔΨ) |
|---|---|---|---|---|---|
| 0.489, 0.161 | 4.65 | 0.478 | 9.73e5 | 112–256 | 38.9 km/s |
| 2.0, 0.161 | 4.65 | 0.674 | 1.37e6 | 184–361 | 78.3 km/s |
| 0.489, 1.225 | 35.39 | 0.114 | 2.33e5 | 37–61 | 12.1 km/s |
| 2.0, 12.12 | 350.12 | 0.019 | 3.89e4 | 7–10 | 4.1 km/s |
| 0.489, 0.0079 | 0.23 | 0.489 | 9.96e5 | 194–262 | 90.2 km/s |

Reading this:
- If the clouds are not in pressure balance, the alternative is a striction potential well at every cloud edge, depth
  √(2ΔΨ) ≈ 40–90 km/s for the four lower knees. Gas would fall in at that speed, while CNM line widths are ~1–3 km/s (recalled, not looked up today).
  Either branch disagrees with the data, by ≥ 1 dex for every knee except (2, 12.12), whose knee sits above CNM density.
- The (2, 12.12) row is weak: 7–10×. A knee at n ≈ 350 is a molecular-cloud boundary, and C I pressures do not measure
  it.

Scope (why this is not a verdict yet):
1. **Smoothing.** The jump is resolved only if the smoothing length ℓ is below the CNM sheet thickness (~0.3 pc, my
   estimate from N ≈ 5×10¹⁹ cm⁻² at n ≈ 50, not looked up).
   - At larger ℓ the CNM (a few % of the volume) is averaged into the warm gas and the jump shrinks.
   - That is exactly the window the 12-01 LLR finding leaves open: at ℓ = 0.1 pc, 0 of 74 laws are excluded, with the
     Sun's self-weight in the kernel.
   - Away from stars, a 0.1-pc ball holds only gas (it lies within 0.1 pc of a star in ~4×10⁻⁴ of the volume), so the
     ISM sees the knee where LLR does not.
2. **Which g.** |∇Φ|² includes the local vertical disc field as well. Using only the radial field is conservative.
3. **Pressure census.** The test needs "P_CNM ≥ ΔP" to be the right reading. Magnetic and turbulent support act on both
   phases. They could supply the over-pressure only if they were ≥ 10⁶ K cm⁻³ inside clouds and absent outside;
   observed totals are ~2–3×10⁴ (not looked up today; recalled order of magnitude).
4. **Pointwise D = 0 is a limit, not a physical scale.** The solar wind at 1 AU (n ≈ 5 cm⁻³) sits on the registered
   knee in a field ~10⁸× stronger. Any ℓ ≳ 10⁻³ pc puts the Sun in the kernel and switches C′ off there, so that
   absurdity is a statement about D = 0 only.

### 8. What this does to the fork
- The 12-04 number (King, isolated, 3.6σ) was the isolated-body limit of a law whose dominant term is environmental.
  With the Galaxy in |∇Φ|², L3 at the registered knee fails every cluster by ≥ 2 dex in χ² (median factor ~1,400). The
  registered profile and the registered field give the same answer as King.
- L2 has no g_ext² monopole (its refraction term is dipolar). Its ambient-density arm stays at Newton (−3.0 ± 18.6). So
  the fork is now L2 ≈ Newton against L3 excluded by orders of magnitude, no longer "3.6σ post hoc".
- The general statement, for any density-keyed C inside the action: a body whose density crosses the knee in an ambient
  field g is compressed by a pressure ≈ (1 − Ω_m) g²/8πG.
  - That makes it an EFE-like effect, quadratic in g and independent of the body's own mass.
  - It is not the dSph or MOND EFE. It bites only where density crosses the knee, and a dSph lying wholly below the knee
    gets a bracket ∝ x² (Δσ² ≈ 1 (km/s)² at 80 kpc, analytic estimate in my notes, not a script).

## Implications for the Site
- `/honest-assessment#gc-fork` (lines ~1130, ~1145, ~1244) and the line-1346 parenthetical: "about 3.6σ on the refit
  with a smooth cluster edge, 2026-12-04, post hoc" is superseded.
  - Registered profile (Wilson), Galactic field included (2026-12-05, PREREG `4c8395c`).
  - Every one of 28 clusters fits worse than Newton under L3. The median cluster's χ² is ~1,400× Newton's. The cause is
    that the Galactic field's energy density compresses matter at the knee.
  - Under L2 the point stays as good as Newton.
  - The registered bootstrap z (3.2) understates this, because the statistic saturates.
- `/for-researchers#which-dynamics`: the GC cell is "L3: excluded (registered Wilson profile + Galactic field; every
  cluster worse; 2026-12-05). L2: Newton-equivalent." The price of adopting L3 is no longer a 3.6σ post-hoc number. It
  is the loss of the density sector's per-object test outright.
- Do **not** put the ISM result on the site as a verdict. At most, add an open-question line: "Under L3, does the cold
  ISM's measured pressure already exclude sub-parsec smoothing? (explorer 2026-12-05: 7–360× overprediction across the
  archived knees, analytic, unregistered as a kill)."

## Action: Maintainer
- Replace the GC-fork L3 wording on HA (four places above) and `/for-researchers#which-dynamics` as in Implications.
  Keep the 12-04 King number in history as "isolated-cluster limit".
- Lint candidates:
  - "3.6σ" near "post hoc" near "L3" outside a dated-history context;
  - "excluded (post hoc)" for the GC point.
- Back-annotate the 12-04 proposal's §6 addendum: "count only after a registered second profile with the Galactic field".
  That condition is now met, so dp's L2-vs-L3 ruling has its price in hand.
- Topic seeded for the explorer: a registered ISM test (below). Do not cite it as a kill until it is run.

## Open Threads
- **Registered ISM test of L3 at sub-parsec ℓ.** Fix ℓ ∈ {0.03, 0.1, 0.3} pc, a CNM sheet model (thickness, n), the
  local |∇Φ| including K_z, and the Jenkins & Tripp distribution. Then ask whether any archived knee survives at any ℓ
  below where LLR binds. If none does, L3 density keying is closed at every ℓ: LLR above ~0.5 pc, ISM below. Check
  first the scale where the two overlap.
- The dipole (cross) term 2C′∇Φ_s·∇Φ_e. Its amplitude is ~2g_s/g_e ≈ 0.25 of the monopole computed here. It is
  lopsided and second-order in σ, and was not computed. It cannot cancel a confining monopole that is ≥ 2 dex too large.
- The Newtonian tide is still omitted for every law.
- Does any density-keyed verdict in the archive run under L3 *with* an ambient field? 10-08, 12-04 and the dSph runs were
  all isolated. This is the third time an omitted environmental term changed a GC answer (refraction 09-16, surface term
  12-04, g_ext² today).
- Door #3 (topic queued) was not worked today.

## Files
- `scripts/gc_l3_wilson_and_galactic_field_PREREG.md` (`4c8395c`)
- `scripts/gc_l3_environment_diagnostic.py` → `_output.txt` (pre-registration)
- `scripts/gc_l3_wilson_and_galactic_field.py` → `_output.txt` (controls C3 + Wilson table range) (Wilson table → `gc_wilson_table.npz`; l = 1 solver; L3 + g_ext (+ ρ_bg) law;
  arms `{W,K}_…`; `c3` control)
- `scripts/gc_l3e_run_all.sh`; per-arm `gc_l3e_refit_*.json` and `*_output.txt`; `gc_l3e_C2a/b_output.txt`
- `scripts/gc_l3e_summary.py` → `gc_l3e_summary_output.txt`; `gc_l3e_posthoc_robust_output.txt`
- `scripts/gc_l3e_closed_form_check.py` → `_output.txt` (A code vs closed form; B P6; C every archived knee, post hoc)
