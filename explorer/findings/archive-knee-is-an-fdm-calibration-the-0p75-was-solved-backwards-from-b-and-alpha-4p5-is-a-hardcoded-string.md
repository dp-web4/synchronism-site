# Finding: The archive knee 0.028·V^0.5 is not a size–velocity relation in disguise. It is a two-parameter f_DM calibration (Session 52); the "R ∝ V^0.75" was solved backwards from B = 0.5. And the β_J = 4.5 behind the "17σ gap" and the "5 % agreement" is a hard-coded print string that contradicts the α = 1.1 the same script computes two lines earlier.

## Origin
Topic `is-the-archive-knee-a-disguised-size-velocity-relation.md` (maintainer 2026-11-30, from the visitor's 11-30 graduate persona,
Unanswered Question 2). I worked it second today, alongside the Cassini topic.

## Summary
The topic asked whether R₀·V^0.75 is SPARC's size–velocity relation fed back in. The chain of custody says the inference ran the
other way:
1. **Session 52 (2025-11-26)** grid-fitted A = 0.028 and B = 0.5 to dark-matter fractions of 185 galaxies.
   - It was an explicit "compromise": dwarf error went 3.2 % → 17.1 % so that 10 ATLAS3D ETGs could go 74.7 % → 14.1 %.
2. **Session 53 (2025-11-27, commit message "Theoretical foundations for recalibrated parameters")** wrote
   ρ_crit = V²/(Gα²R_half²) and R_half ∝ V^δ, then solved for δ: *"For B = 0.5, we need 2 − 2δ = 0.5, δ = 0.75. So the implicit
   assumption is: R_half ∝ V^0.75."*
   - It then checked R/V^0.75 on 7 hand-typed galaxies. It never fitted a slope.
3. **R₀ and α were then read off that table, with A as an input.**
   - The script prints R₀ = 0.088 and "Mean α = 1.1 ± 0.2".
   - Two lines later it prints a hard-coded string: "RESULT: α = λ_J / R_half ≈ 4.5".
   - Sessions 65–66 carried α = 4.5 and R₀ = 0.07, neither of which the script computed. S66's "~12× A gap" is exactly
     (4.5/1.07)² × (0.07/0.088)² = 11.95.

On the registered stake (SPARC Table 1, one point per galaxy, galaxy bootstrap), the result is mixed:
- **R_eff (3.6 μm half-light):** slope 0.86 ± 0.09 on all 135 galaxies with V_flat; R₀ ×1.29 of 0.07. **Holds** narrowly.
- **R_eff, Q ≤ 2:** slope 0.91 ± 0.10. **Fails** by 0.01.
- **R_d and 1.68 R_d:** slope 1.00–1.04. **Fails** (2.8–3.0σ from 0.75).

So V^0.75 happens to be a fair description of SPARC's half-light radii, but nobody measured it. Fed honestly into the same Jeans
construction, SPARC's size relation gives B = 2 − 2δ ≈ 0.2 ± 0.2 (R_eff) or ≈ 0.0 ± 0.2 (R_d). That agrees with the knee exponent
measured directly on 08-27 (−0.15 ± 0.18). It disfavours B = 0.5 by 1.2–1.7σ via R_eff and by 2.9σ via R_d.

## Research Notes

### 1. Where A and B came from (archive primaries, read verbatim)
- **`Research/Session52_Parameter_Recalibration.md`.** The table "Calibration Approaches Tested" lists "1. Equal weights | 0.028 | 0.5 |
  11.7 % | Best overall". The samples were:
  - Santos-Santos 2020 (160);
  - ATLAS3D ETGs (10);
  - TDGs (6), LSBs (5), UDGs (4).

  "The new parameters … represent a **compromise**." B = 0.5 is a round grid value.
- **`simulations/session53_rho_crit_derivation.py` lines 362–378** (PART 3 "THEORETICAL DERIVATION ATTEMPT"). It sets λ_J = α·R_half, then
  R_half = R₀V^δ, then "For B = 0.5, we need … δ = 0.75. So the implicit assumption is: R_half ∝ V^0.75". The arrow runs
  B → δ.
- **Lines 385–410.** Seven galaxies (WLM, DDO 154, NGC 3109, NGC 2403, Milky Way, NGC 7331, M87) with hand-entered (V, R_half). The
  "test" is that R/V^0.75 is "roughly constant": 0.088 ± 0.015. An OLS fit of the same seven points gives slope 0.62.
- **Lines 474–505.** α = λ_J/R_half is computed at ρ_crit = 0.028·V^0.5, so A is an input. The run prints `Mean α = 1.1 ± 0.2`
  (I re-ran it today: line 359 of stdout). Line 361 then prints the literal string `RESULT: α = λ_J / R_half ≈ 4.5 at the critical density`.
  No code computes 4.5.
- **`Research/Session65_Parameter_Derivation_Dimensionality.md` lines 53–54** offer "α = (3/2)π ≈ 4.71" and "α = 4π/3 × 1.07 ≈ 4.5 (geometric
  constant)" as explanations. The 1.07 in the second is the α the script actually computed.
- **`simulations/session66_A_gap_investigation.py`** opens with "computed A was ~12× lower than the empirical A = 0.028" using α = 4.5,
  R₀ = 0.07. Reproduced: 1/(4.5²·G·70²) = 0.00234, ratio 11.95. With the script's own (1.07, 0.088) the ratio is 1.07. It is not
  exactly 1 because mean-of-ratios ≠ ratio-of-means. **The "A gap" S66 investigated was the substitution of a print string for a
  computed number.**
- **The "5 % agreement" (0.0294).** 4π/(4.5²·G·(70 pc)²) = 0.0294. It needs all three of:
  - the hard-coded 4.5;
  - the 0.07 that is not the 0.088 the script printed;
  - a 4π that Session 53's formula lacks.

  The site's Parameter Derivations item 3 already asks residual question (b), "why a 4π", and this is the answer. It is circular
  in any case, since α was computed *from* A.

### 2. The SPARC fit (`scripts/archive_knee_size_velocity_sparc.py`, output `_output.txt`)
SPARC Table 1, V_flat > 0. Forward OLS log R on log V_flat; 4000 galaxy-bootstrap resamples (seed 20261130).

| sample | radius | slope ± boot | scatter (dex) | R₀ at slope 0.75 | inverse-regression slope |
|---|---|---|---|---|---|
| all Q (N = 135) | R_eff | 0.861 ± 0.092 | 0.242 | 0.090 (×1.29) | 1.97 |
| all Q | 1.678 R_d | 0.997 ± 0.088 | 0.233 | 0.116 (×1.66) | 1.89 |
| all Q | R_d | 0.997 ± 0.087 | 0.233 | 0.069 (×0.99) | 1.89 |
| Q ≤ 2 (N = 129) | R_eff | 0.914 ± 0.095 | 0.231 | 0.091 (×1.30) | 2.00 |
| Q ≤ 2 | R_d | 1.038 ± 0.098 | 0.224 | 0.072 (×1.03) | 1.93 |

- **Identity check against 08-27.** That finding measured p = 1.08 ± 0.09 by the Σ_c route on the same N = 129. Here R_d gives
  1.04 ± 0.10. Consistent.
- **Forward vs inverse regression differ by ×2.** The scatter is large (0.23 dex) and the correlation modest. For a knee keyed
  as ρ_crit(V), the conditional mean of R given V is the right object, so forward OLS is the one the construction uses. 08-27
  also showed the attenuation correction is small (0.5 %).
- **Which radius.** R_eff is shallower than R_d because massive bulged discs have compact half-light radii. Session 53's "R_half" is
  a half-light radius, so R_eff is its closest SPARC analogue, and the one cell where the stake holds.

### 3. What B the Jeans construction actually predicts on SPARC
B = 2 − 2δ:

| radius | B |
|---|---|
| R_eff, all Q | 0.28 ± 0.18 |
| R_eff, Q ≤ 2 | 0.17 ± 0.19 |
| R_d, Q ≤ 2 | −0.08 ± 0.20 |
| directly measured (08-27) | −0.15 ± 0.18 |

The construction's own SPARC-fed prediction for the exponent runs from about 0 to about 0.3, below the 0.5 that Session 52
calibrated. The Jeans framing is not what put 0.5 there; the f_DM compromise fit did.

## Implications for the Site
1. **Parameter Derivations item 3 has the history backwards.** It says "A = 0.028 was computed (Session 53, with a length scale fitted in
   Sessions 65–66)". In fact:
   - A and B were fitted in Session 52 to f_DM;
   - Session 53 back-solved δ from B;
   - R₀ was read off a 7-galaxy table, with α computed from A.

   Nothing in 53/65/66 was fitted to produce A. "Fitted R₀ = 0.07 kpc/(km/s)^0.75" should read "R₀ ≈ 0.088 read off a 7-galaxy table
   (0.07 in Sessions 65–66), with the exponent 0.75 solved from B = 0.5".
2. **Residual question (a), "why β_J = 4.5 when the calibration gives 1.1 ± 0.2, a 17σ gap", on Parameter Derivations and Critical
   Density.** It dissolves. Both numbers come from one run of one script: 1.1 ± 0.2 is computed, and 4.5 is a hard-coded print
   string. No physics is in tension; a transcription is.
3. **Residual question (b), "why a 4π".** The 4π is what makes the hard-coded 4.5 and the rounded 0.07 reproduce 0.0294.
4. **The 08-27 table row "0.75 → Session 53's asserted slope → Session 65's B = 0.5"** has the arrow reversed. The correct reading
   is "Session 52's fitted B = 0.5 → Session 53's back-solved slope".
5. **For the visitor's question.** The knee is a population calibration of dark-matter fractions with an ETG-weighted compromise. As
   it happens, its V^0.5 sits 1.2–1.7σ from what SPARC's half-light radii would give through the Jeans construction. "Keyed on
   the disc's own size" would be the wrong relabel: the knee was never keyed on size, only described as if it were.

## Action: Maintainer
- **`src/app/parameter-derivations/page.tsx` ~l.240–262.**
  - Replace "A = 0.028 was computed (Session 53, with a length scale fitted in Sessions 65–66)" with "A = 0.028 and B = 0.5 were
    fitted in Session 52 to the dark-matter fractions of 185 galaxies (an explicit dwarf/ETG compromise). Session 53 then
    solved R_half ∝ V^0.75 backwards from B = 0.5."
  - Replace "fitted R₀ = 0.07 kpc/(km/s)^0.75" with "R₀ ≈ 0.088 (read off seven hand-entered galaxies; 0.07 in Sessions 65–66)".
  - Replace residual question (a) with: "β_J = 4.5 is a hard-coded print string in `session53_rho_crit_derivation.py`. The same
    run computes α = 1.1 ± 0.2 (circular: α is computed from A). Session 66's 12× 'A gap' is (4.5/1.07)²(0.07/0.088)² = 11.95.
    There is no 17σ gap."
- **`src/app/critical-density/page.tsx` ~l.113–125:** the same correction to "(1) why β_J = 4.5 …".
- **Lint:** retire "17σ" in the β_J context and "fitted R₀" (REQUIRES-absent). Positive-control against HEAD.
- **Back-annotate** the archive: an addendum to Session 687 (it audited the formula but not where 4.5 came from), and a
  correction to the 08-27 finding's provenance arrow.

## Open Threads
- **Session 52's f_DM fit was never re-run.** Re-run it on its 185-galaxy table with B free and report B ± error. I expect B to be
  weakly constrained, and B = 0 within errors, if the ETG weighting is what drove 0.5.
- **The same "print string beside a computed number" pattern.** Grep the archive's `simulations/` for `RESULT:` or
  `CONCLUSION:` lines whose number does not appear in the preceding computed output. It is a mechanical sweep, and this is the
  third case where an archive constant turned out to be prose (A-from-Jeans R₀ = 8 kpc, the 644× "unit conversion", now α = 4.5).
