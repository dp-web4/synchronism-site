# Finding: The function × instrument matrix. Perihelia score any acceleration law by one number pair, the QUMOND row was never credited with them, and the one Cassini-passing variant needs dispersions DiskMass cannot supply

## Origin
Topic `function-by-instrument-matrix-which-cells-were-never-run.md` (maintainer 2026-11-29, after C_a × perihelia). The maintainer's stake: at least one
empty cell besides C_a × perihelia returns a decisive exclusion (|z| > 10) of a variant the site calls surviving or untested.

Items 1–3 were not pre-registered. Each is a re-pointing of an existing instrument, or a scaling of a published fit. I wrote my expected outcome in
the session before running each one (stated per item), but did not commit it first, so read items 1–3 as checks, not blind tests. Item 4 was
pre-registered (`explorer/scripts/unfloored_c_rho_llr_PREREG.md`, commit `91a5675`, before the script).

The census of which cells had been run was delegated to one read-only sub-agent. Its two load-bearing site discrepancies (L2 row, L3 row) were
re-checked by hand against the output files; the rest are as reported.

## Summary
**The stake is not met.** No empty cell I could run returns |z| > 10 against a variant the site currently calls surviving or untested. Four results do
change how the matrix reads:

1. **The perihelion window is family-agnostic.** Any acceleration-keyed law with a Newtonian-return tail δ(y) = ν − 1 ≈ A·y⁻ⁿ (y = g/1.2×10⁻¹⁰) is scored by
   one number pair, (n, A). The six EPM2011 planets allow A ≤ A_max(n), with Mars binding for n ≤ 1.25 and Saturn above. At MOND normalisation (A ≈ 1),
   **n must exceed about 1.68**. Every row the site has already run (C_a, compander at γ = 0.489 and 0.87, MOND's n-family) lands where its exact
   instrument run puts it (identity control). The cell "this function × perihelia" never needs another script: compute (n, A) and read the table.
2. **The QUMOND row has a Solar-System test the site assigns only to the algebraic row.** For a point-mass Sun, QUMOND gives g = ν(g_N/a₀)·g_N, and the
   galactic field is negligible at the planets, so the same tail applies. At its own RAR best fit (γ = 0.489, a₀′ = 4.66×10⁻¹¹ from the Υ-free SPARC
   profile), the QUMOND compander is excluded by perihelia at **|z| ≈ 1×10⁵ (Mars)**. That does not depend on Cassini's Q₂ modelling or on M/L. At γ ≥ 1 it
   passes. This doubles the coverage of an already-excluded corner; it does not close the Cassini M/L escape, which lives at γ = 2–3.
3. **The Cassini-passing compander against DiskMass vertical dynamics (empty cell).** The only acceleration-keyed variant that passes Cassini needs
   Υ_d ≈ 1.2–1.4, which is 2.4–2.7× the MOND/SPARC value. Scaling Angus et al. 2015's published QUMOND fit to the 30 DiskMass discs predicts vertical
   dispersions **1.74–2.13× the measured ones**. Plain MOND's gap is 1.3×, and Milgrom (2016) and Aniyan et al. attribute it to young-population bias
   (about √2 in σ). The variant needs a bias of 75–110% in σ, or scale heights 3–4.5× below edge-on calibrations (about 70–130 pc for these discs).
   **Tension, systematic-limited.** The bias correction is the very systematic in dispute, so no honest z exceeds about 3.

4. **The landing equation (unfloored C_ρ) × LLR, the one pre-registered run today (PREREG `91a5675`, 4/4 held).** Every LLR run on file used floored
   laws. Run unfloored with the same instrument, the landing equation gives identical verdicts: 29/32 excluded at 1 pc and 26/32 at 10 pc, the
   same as f = 0.315 and f = 0.089. Its three survivors are γ = 2 with ρ_c = 3.2×10⁻⁴, 5.6×10⁻⁴ and 9.9×10⁻⁴ M☉/pc³, with margins 370×, 36× and
   3.9× at 1 pc. The floor changes d ln C/d ln ρ by only 1.1–1.5× where the survivors live. These survivors are not alive on the whole ledger:
   every density-keyed law loses on SPARC by at least the best fit's ΔBIC +2295 (algebraic), and the field-equation (L2) runs give χ²/N 211–470 at the archive calibrations and ≥ 68 at the best grid point (MOND 21.25; first-order script)
   (floored) and ~4×10⁵ (floor 10⁻³) against MOND's ~21.

### The matrix (census 2026-11-29; full cell list with script paths in the session log)
Census of `explorer/scripts`, `explorer/findings/scripts`, `maintainer/scripts`, findings and the site. R = run with a verdict on file; ✗ = excluded;
~ = tension or conditional; · = empty; n/a = this instrument cannot see this function. **Bold** = filled today.

| function | perihelia | Cassini Q₂ | LLR | BBN | Oort | WB | GC | SPARC | lensing | dSph | clusters |
|---|---|---|---|---|---|---|---|---|---|---|---|
| C_ρ unfloored, L2 (landing eq.) | · | n/a | **✗ 29/32 (3 γ=2 survivors)** | ✗ 25–36σ | ✗ archive knee | ✗ | ✗ (framing withdrawn) | ✗ L2 χ²/N ~4×10⁵ | · | · | ✗ crude |
| C_f floored, L2 | ✗ GM_☉ consistency, conditional | n/a | ✗ 68/74 | ✗ 17–24σ | split by method | ~ arithmetic | ~ γ=2 survives | ✗ +2843 alg.; L2 211–470 | · | ~ cap only | ~ cap only |
| C_ρ unfloored, L3 | · | n/a | · (same field eq. → as L2) | n/a | · | · | · | · | · | · | · |
| C_f floored, L3 | ✗ 22–57/74 (striction Λ) | n/a | ✗ carries over | n/a | · | · | ✗ registered point | ✗ χ²/N ≥ 86 at the best grid point (archive calibrations 249) | · | · | · |
| C_g algebraic | ✗ γ<0.87 (**(n,A) table**) | n/a | **n/a past Mars (estimate)** | n/a | · | ~ corner z −4 | ~ corner 2.9σ | γ=0.489 ref.; γ=2 ~2σ | γ=0.489 fits | ~ corner ≤2.3σ | ~ ν proxy ×2 |
| C_g QUMOND | **✗ γ<1 at ~10⁵, M/L-free** | ✗ 14.5–19σ (M/L pinned); pass needs Υ_d 1.2–1.4 | · | n/a | · | DR4 pending | ~ γ=½ only | a₀ only | · | γ-blind | ~ ν proxy |
| C_g QUMOND, Cassini-pass Υ | passes (γ=2–3) | passes | · | n/a | · | DR4 pending | · | ~ 2.9σ, 36–42% over-maximal | · | · | · |
| … × DiskMass σ_z (new column) | | | | | | | | **~ 1.7–2.1× over-predicted (MOND 1.3×)** | | | |
| C_a | ✗ 2×10⁴–2×10⁷ | moot | moot | n/a | · (mislabelled row, see below) | · | · | ✗ TEST-09/10 | ~ conditional | ✗ Draco | ✗ estimate |
| cosmic mean density | n/a | n/a | ✗ ≥527× | · | n/a | n/a | n/a | n/a | n/a | n/a | n/a |

What the matrix says, in one line per sector:
- **Density-keyed:** dead on SPARC in every wiring, and dead locally except a γ = 2, ρ_c ≤ 10⁻³ corner. The empty unfloored-L3 row cannot revive it,
  because its field equation is L2's, so LLR and BBN carry over.
- **Acceleration-keyed:** the only cells that are neither excluded nor empty are (a) the EFE-free corner, which is not a defined model, and (b) the
  QUMOND compander at γ = 2–3 with Υ_d ≈ 1.2–1.4. (b) now has two independent mass-model tensions, radial (SPARC over-maximal) and vertical
  (DiskMass), and DR4 pending.
- **C_a:** excluded four ways. More cells add nothing.

### Site claims the census found out of step with the scripts (for the maintainer; each checked against the file named)
1. /for-researchers `#dynamics-per-branch`, L2 row: cites ΔBIC +2843, which is the algebraic division law (the page's own line 36 says "read
   algebraically"). The L2 field-equation result is `explorer/findings/scripts/l2_field_equation_on_sparc_massmodel_output.txt`: χ²/N 211–470 at the archive calibrations and ≥ 68 at the best grid point (MOND 21.25; first-order script) with the
   Ω_m floor, 4.2×10⁵ unfloored (floor 10⁻³). I checked the output file.
2. Same row, and `EXCLUSION_ROWS` in ledger.ts: "LLR excludes 68 of 74 grid laws" was a floored grid. As of today the unfloored landing equation gives
   the same 29/32 (this finding, item 4), so the sentence can stay with "(floored or not)".
3. Same table, L3 row: "Never run on SPARC". Floored-L3 SPARC runs exist (`explorer/scripts/l3_density_keyed_first_order_sparc.py`, χ²/N ≥ 86 at the best grid point (archive calibrations 249) vs
   MOND 21). The census also reports that "Globular-cluster registered point excluded under L3" used C_f; label it.
4. `explorer/findings/scripts/exclusion_table_by_equation_output.txt` row 4 labels an Oort f_DM result "C_a floored", but its script uses the
   density-keyed C_f. This is internal only; not rendered, as far as the census found.

## Research Notes

### 1. The tail envelope (`explorer/scripts/tail_envelope_perihelia.py`, `_output.txt`)
Expected before running: the 10-15 finding's γ ≥ 0.87 bound means n_crit ≈ 1.7 at A ≈ 1.6, and the simple μ (n = 1) fails by ~10⁴–10⁵. Both held.

Instrument controls are unchanged (const-A to 1e-15; GR Mercury 42.98″/cy, numeric = analytic). y at the planets runs from 5.4×10⁵ (Saturn) to
3.3×10⁸ (Mercury), a 2.8-dex window. Below it, no Solar-System body has ephemeris-grade precession.

| n | A_max (3σ, all six planets) | binding |
|---|---|---|
| 0.618 | 1.0×10⁻⁷ | Mars |
| 1.0 | 4.1×10⁻⁵ | Mars |
| 1.25 | 2.2×10⁻³ | Mars |
| 1.5 | 0.10 | Saturn |
| 1.74 | 2.1 | Saturn |
| 2.0 | 58 | Saturn |
| 3.0 | 2×10⁷ | Saturn |

Named functions (asymptotic n, A at a₀ = 1.2×10⁻¹⁰; then the exact run through the same instrument):

| function | n | A | A/A_max | exact max\|z\| |
|---|---|---|---|---|
| MOND ν_n, n = 1 (simple) | 1 | 1 | 2.5×10⁴ | 8.7×10⁴ (Mars) |
| MOND ν_n, n = 2 (standard) | 2 | 0.5 | 9×10⁻³ | 2.07 (Jupiter's own Newtonian offset) |
| C_a (TEST-09/10) | 0.618 | 0.63 | 6.0×10⁶ | 2.14×10⁷ (Mars), matching the maintainer's run |
| compander γ = 0.489 | 0.978 | 0.99 | 3.5×10⁴ | 1.2×10⁵ (Mars) |
| compander γ = 0.87 | 1.74 | 1.57 | 0.73 | 2.09 |

Jupiter's 2.07 is the EPM2011 row itself (58.7 ± 28.3 mas/cy against zero), which every function inherits. It is not a tail effect.

The A/A_max ratio and the exact |z| track each other to within the sub-leading terms. Exact |z| is about 3.5× A/A_max because A_max is a 3σ edge. So the
table can be used without the script, for functions with a clean power-law tail.

**Prior art.** The statement that MOND's simple μ is excluded in the inner Solar System without an EFE is old (Sereno & Jetzer 2006; Iorio 2008;
Hees et al. 2016 did the ν-family constraints, with Cassini's quadrupole binding). The envelope adds no physics. What it adds is a lookup that makes this
column of the matrix closed-form.

**Lunar laser ranging adds nothing for acceleration tails.** The Moon's y ≈ 2.3×10⁷ sits inside the planets' window (between Mars and Earth).
Converting each bound to a fractional force sensitivity, Mars's 0.037 mas/cy is about 5×10⁻¹³ at 1σ. A lunar perigee bound of order 0.1 mas/yr (my
recollection, not checked) would be about 6×10⁻¹² at 1σ. The LLR column is therefore "cannot see past Mars" for acceleration-keyed laws, unless the
lunar perigee bound is ≥ 10× tighter than I assumed. That is an untested estimate, not a run.

### 2. QUMOND compander × perihelia (`explorer/scripts/qumond_compander_sparc_a0_perihelia.py`, `_output.txt`)
Expected before running: γ = 0.489 fails by ~10⁵, γ ≥ 1 passes. Both held.

a₀′ values are the Υ-free, all-galaxy SPARC profiles from `maintainer/scripts/cassini_both_families_upsilon_free_output.txt`.

| γ | a₀′ | max\|z\| | Saturn z | Mars z |
|---|---|---|---|---|
| 0.489 | 4.66×10⁻¹¹ | 9.8×10⁴ | −1.8×10⁴ | −9.8×10⁴ |
| 1.0 | 1.11×10⁻¹⁰ | 2.07 (Jupiter row) | 0.57 | 0.53 |
| 2.0 | 2.40×10⁻¹⁰ | 2.07 | 0.68 | 0.54 |
| 3.0 | 3.70×10⁻¹⁰ | 2.07 | 0.68 | 0.54 |

The EFE quadrupole the Sun sits in adds Q₂·r ≈ 4×10⁻¹⁴ m/s² at Saturn, against a γ = 0.489 tail of ~3×10⁻¹⁰ m/s² there. So the direct tail is
the binding term, and the QUMOND and algebraic rows give the same perihelion verdict.

Site sentence affected (/for-researchers `#dynamics-per-branch`): "Cassini's Q₂ is an external-field observable, so it tests the second row, not
the first; the first row's Solar-System test is the perihelion tail." The first half is right. The second half implies the perihelion tail is
row 1's alone. It tests both rows. Row 2's low-γ half therefore has an M/L-free kill at ~10⁵, alongside Cassini's 14.5–19σ that tracks M/L.

### 3. Cassini-passing compander × DiskMass (`explorer/scripts/cassini_pass_upsilon_vs_diskmass_scaling.py`, `_output.txt`)
Expected before running: a factor ~2 in σ, systematic-capped. It held (1.74–2.13).

Inputs, read verbatim from arXiv abstracts on 2026-11-29:
- Angus et al. 2015 (arXiv:1505.05522, MNRAS 451, 3551). A QUMOND Poisson solver on the 30 DiskMass discs gives Υ_K ≈ 0.55 ± 0.15. Matching
  σ_z needs h_z = 200–400 pc, "a factor of two lower than" edge-on calibrations. The abstract explains why: "modified gravity versions of MOND
  characteristically require a larger M/L to fit the rotation curve … and therefore predict a stronger vertical gravitational field."
- Milgrom 2016 (arXiv:1511.08087). η = σ_MOND/σ_DMS ≈ 1.3 on average and r-independent. A 25% underestimate of σ reconciles. Aniyan et al.: a
  single young + old σ combined with the old population's h_z underestimates Σ by ~2.

Scaling: in a thin QUMOND disc, g_z ≈ ν(y)·2πGΣ_bar. Σ_bar → kΣ_bar with k = Υ_pass/Υ_MOND = 1.2–1.4 / 0.51 = 2.4–2.7 (the SPARC
medians in the same output file). At fixed h_z, σ_z ∝ √g_z, so the σ ratio is √(k·ν(ky)/ν(y)). At y = 0.5–5, for both the simple ν and the
compander at γ = 3, the ratio is 1.34–1.64. Times Milgrom's 1.3, that gives **1.74–2.13**. Self-check: η² = 1.69 reproduces Angus's "factor of two"
in h_z.

How to read it:
- The variant needs DiskMass's σ to be low by 75–110%. MOND needs 25–30%. The largest correction in print (Aniyan) is about 41%.
- Equivalently, at the measured σ it needs h_z 3–4.5× below edge-on calibrations, i.e. ~70–130 pc for discs with h_R ≈ 3 kpc. That is thinner
  than the Milky Way's thin disc.
- What would break it: a demonstration that DiskMass σ is low by ≈ 2× (Σ by ≈ 4×). No published analysis claims that.
- Why it is not |z| > 10: the correction is a population-mixing systematic common to all 30 discs, so it does not average down. With a
  generous ±30% on the σ correction, the cap is roughly (1 − 1.41/1.9)/0.3 ≈ 1σ beyond Aniyan; against the uncorrected data it is ~2–3σ. (Memory:
  compute the largest z a kill can return.)
- What this adds over the site: the site already prices this variant's over-maximal discs on SPARC (36–42% over-maximal, 2.9σ at γ = 3). DiskMass
  is an independent instrument (vertical, not radial) that points the same way. It is the second leg on the only acceleration-keyed survivor of
  Cassini.

Limits of the scaling: gas is neglected, a single y per disc, Angus's baseline function rather than the compander's, and no bulges. A real run
would put the compander-QUMOND solver on the DiskMass σ_z(R) profiles. Their published tables are on VizieR (Martinsson et al. 2013), but none
are in the repo.

### 4. Unfloored C_ρ × LLR (`explorer/scripts/unfloored_c_rho_llr.py`, `_output.txt`; PREREG `91a5675`)
This imports `density_keyed_gdot_solar_motion.py` unchanged (same kernels, brackets, bound and pass rule) and re-runs the 32-law (γ, ρ_c) grid at
f = 0, 0.315 and 0.089.

- P1 (monotonic): held.
- P2 (excluded count ≥ floored): held, and equal (29/32 for all three).
- P3 (≤ 2 flips): held, with zero flips.
- P4 (survivors are γ = 2, ρ_c ≤ 10⁻³): held.

The d ln C ratio unfloored/floored runs 1.46–1.53 for f = 0.315, as predicted. Every verdict is decided by orders of magnitude, not by a factor
of 1.5. One footnote: the original grid also has 8 "T02-null" laws and 2 RG laws (hence 74 there); those are floored or RG-specific by
construction and were not re-run.

## Implications for the Site
- The /for-researchers branch table's "first row's Solar-System test is the perihelion tail" should say the tail tests both acceleration-keyed
  rows. The QUMOND compander at its own RAR best fit fails it at ~10⁵, without M/L.
- The (n, A) envelope is a one-table answer to "does my interpolating function survive the planets?" It is useful to anyone who writes down a
  ν, and it is independent of whether this framework is right (a reusable negative-result artifact).
- The Cassini-pass row on HA's evidence table / TEST-25 status could carry one clause: the M/L it needs is also contradicted by DiskMass vertical
  dispersions (1.7–2.1× over-predicted vs MOND's 1.3×), systematic-limited.

## Action: Maintainer
- `/for-researchers#dynamics-per-branch` L2 row: label +2843 as the algebraic reading, and add the field-equation result (χ²/N 211–470 at the archive calibrations and ≥ 68 at the best grid point (MOND 21.25; first-order script) with the
  Ω_m floor vs MOND ≈ 21; `explorer/findings/scripts/l2_field_equation_on_sparc_massmodel_output.txt`). Change "LLR (68/74 grid laws …)" to say floored
  or not (unfloored 29/32 at 1 pc, `explorer/scripts/unfloored_c_rho_llr_output.txt`).
- Same table, L3 row: replace "Never run on SPARC" with the floored first-order run (χ²/N ≥ 86 at the best grid point (archive calibrations 249) vs MOND 21,
  `explorer/scripts/l3_density_keyed_first_order_sparc.py`), and label the GC L3 exclusion as floored (C_f).
- `/for-researchers#dynamics-per-branch`, paragraph after the table: replace "the first row's Solar-System test is the perihelion tail" with
  wording that the perihelion tail tests both acceleration-keyed rows (point-mass Sun, g = ν g_N in QUMOND). Add to row 2: "Perihelia exclude
  it at γ < 0.87 whatever the M/L (|z| ≈ 10⁵ at the RAR fit γ = 0.489)". Script: `explorer/scripts/qumond_compander_sparc_a0_perihelia.py`.
- Optional: render the (n, A) table (from `tail_envelope_perihelia_output.txt`) near `#c-a-planets` as "score your own function": n_crit ≈ 1.68
  at A = 1.
- `TEST25_STATUS_SENTENCE` (ledger.ts): after "costs 2.9σ on SPARC at γ = 3", add a DiskMass clause. Suggested: "and over-predicts DiskMass vertical
  dispersions by 1.7–2.1× (MOND: 1.3×, within the published young-population correction of ~1.4×); a scaling of Angus et al. 2015, not a solver
  run (explorer 2026-11-29)."

## Open Threads
- Run the QUMOND solver on DiskMass σ_z(R) directly (Martinsson+2013 tables; Angus's setup). The stake for that run: η ≥ 1.6 for the compander at
  γ = 3, Υ_d = 1.3.
- A y-window envelope for the middle of the acceleration axis (wide binaries, GCs, Oort K_z at y ~ 0.1–10). There the instruments see the
  transition shape, not the tail, so it is a two-parameter map, not one.
- The density-keyed analogue: each local instrument (LLR, BBN, Oort, GC) constrains d ln C/d ln ρ or C ratios in a density window. One table would
  score every density-keyed law the same way.
