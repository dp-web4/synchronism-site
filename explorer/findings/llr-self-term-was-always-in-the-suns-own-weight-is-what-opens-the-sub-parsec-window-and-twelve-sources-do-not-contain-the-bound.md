# Finding: The Sun's own weight was in the lunar-ranging bound all along. It is what opens the sub-parsec window, removing it only tightens the bound, and twelve sources do not contain the bound

## Origin
Topic `llr-bound-does-the-smoothed-density-include-the-suns-own-mass-and-is-the-bound-in-shaw-barrow.md` (maintainer
2026-12-01, from the 12-01 researcher persona). All parts: the self-term, the prior art, and the two small separable reads.

PREREG `f545629` (`explorer/scripts/llr_self_term_in_and_out_PREREG.md`) was committed before the script existed and before
any literature agent reported. Script `explorer/scripts/llr_self_term_in_and_out.py`, output `..._output.txt`. Part F
of the script (which laws change sides, the Earth–Moon weight, the annual modulation) was added after the first run and
is not registered.

## Summary
- **The question had its direction reversed.** The Sun's own kernel weight is in every lunar-ranging (LLR) number the site
  prints, and has been since the first run on 09-23. Removing it does not weaken the bound. It tightens it: by 2.2× at
  ℓ = 1 pc, 14× at 0.5 pc, 1.05× at 3 pc.
- **The Sun's weight is what makes sub-parsec smoothing pass at all.** At ℓ = 0.1 pc, 0 of 74 laws are excluded with the
  Sun in the kernel. With it out, 69–74 of 74 are excluded by the edge of the local warm cloud alone.
- **"Out" is not a convention the lunar test can adopt locally.** The test system is the Earth and the Moon. The Sun is a
  neighbouring mass 1 AU away, not the system's own body. A kernel that omits it needs a rule about which bound structure
  you belong to, which is not a local density.
- **Prior art.** The bound was not found in twelve sources now read (six on 11-18, six more today, plus the sections of
  Uzan 2011 that were unreadable then). The nearest neighbours are named below and should be cited.
- **Registered score.** Mine: 6 held, 1 failed in one cell of twelve (E2). The maintainer's: P2 and P4 held, P3 held in
  substance, P1 mixed, P5 half.

## Research Notes

### 1. Where the self-term already was (read from code before registering; not a prediction)
| Run | Line | ρ_s at 1 pc |
|---|---|---|
| 09-23 `density_keyed_gdot_solar_motion.py` (source of 68/74) | `sun = M_SUN * kern(0, ell)` | 0.147 = 0.0635 Sun + 0.043 stars + 0.041 gas |
| 11-18 `llr_bound_measured_gradient.py` (Gaia census) | `rho_sun = (2π ell²)^-1.5`, commented "the Sun's own kernel weight (constant in time)" | 0.1155 = 0.0635 + 0.043 + 0.009 |
| 11-27 `rg_note_presend_check.py` (top-hat) | `sun = 1/(4/3 π D³)` | 0.291 |

The findings of 09-15 and 11-18 also describe stars as sitting in their own C ≈ 1 bubbles. So the convention was never
hidden in the work. It was never stated on the page, which is what the persona saw.

### 2. In against out (script parts A, B, E)
Numerator dρ_s/dt held fixed; only the denominator and the density at which the law's slope is evaluated change.

**Gaussian kernel, 11-18 census numerators.**

| ℓ (pc) | ρ_s in | ρ_s out | rate out / rate in | bound in (HM18 / B21) | bound out (HM18 / B21) | excluded of 74, in → out (1e-12 / HM18 / B21) |
|---|---|---|---|---|---|---|
| 0.5 | 0.547 | 0.039 | 13.9 | 3.2e-8 / 3.5e-9 | 2.3e-9 / 2.5e-10 | 60 → 74 / 62 → 74 / 66 → 74 |
| 1 | 0.1155 | 0.052 | 2.22 | 9.6e-9 / 1.0e-9 | 4.3e-9 / 4.7e-10 | 68 → 72 / 70 → 74 / 72 → 74 |
| 3 | 0.0544 | 0.052 | 1.045 | 1.3e-7 / 1.4e-8 | 1.2e-7 / 1.3e-8 | 69 → 70 / 70 → 70 / 72 → 72 |
| 10 | 0.0521 | 0.052 | 1.00 | 5.2e-6 / 5.6e-7 | same | 66 → 66 / 68 → 68 / 70 → 70 |

- HM18 is Hofmann & Müller 2018 (2σ edge 2.23×10⁻¹³ /yr). B21 is Biskupek et al. 2021 (2.42×10⁻¹⁴ /yr). 1e-12 is the
  bound registered on 09-23, under which 68/74 was counted.
- **Identity control.** The 09-23 rule with the Sun in reproduces 68/74 at 1 pc and 62/74 at 10 pc.
- **Under the 09-23 rule and densities** (gas 0.041 kept), the 1 pc ratio is 1.76 and the count goes 68 → 70. The persona's
  "about 1.7" used a local density near 0.09, so it matches this row and not the census row.
- **Under the current bound edition (B21) with the Sun out, all 74 laws are excluded at 1 pc.** The two or three survivors
  at 1 pc exist only because the Sun's weight lifts the local density from 0.05 to 0.12.
- **Why a 4.5 % density shift can move a law (the E2 failure).** At 3 pc one law, γ = 2 with knee 9.9×10⁻⁴, sits at 0.965
  of the 1e-12 line with the Sun in and at 1.20 with it out. A γ = 2 law's slope falls roughly as ρ⁻⁴ well above its
  knee, so 4.5 % in density is about 24 % in the predicted drift. I registered "the excluded set is identical at 3 pc"
  on the strength of "under 5 % of the density". That reasoning ignored the elasticity of the elasticity. Under HM18 and
  B21 the sets are identical at 3 pc.

**Top-hat kernel** (maintainer's 11-28 table, gas-only rate between star crossings).

| D (pc) | ρ_s in | ρ_s out | bound tightens by | weakest bound, HM18 in → out |
|---|---|---|---|---|
| 1 | 0.291 | 0.052 | 5.6× | 1.2e-5 → 2.1e-6 |
| 3 | 0.0727 | 0.0638 | 1.14× | 1.3e-5 → 1.2e-5 |
| 10 | 0.0522 | 0.0520 | 1.005× | 4.1e-3 → 4.0e-3 |

The weakest cell in the whole kernel table (top-hat, 10 pc, HM18: 4.1×10⁻³) moves by half a percent.

### 3. The sub-parsec window is the Sun's own weight (part C)
Count of 74 laws excluded under the 09-23 bound. "Out" has no star in the kernel, so the only moving thing is the edge of
the Local Interstellar Cloud, at the low gas rate (0.3 × 0.009 M☉/pc³ × 10 km/s).

| ℓ (pc) | in, 09-23 rule | in, with the cloud-edge term | out, ρ_s = cloud gas only | out, ρ_s = census disc |
|---|---|---|---|---|
| 0.03 | 0 | 0 | 74 | 66–70 |
| 0.1 | 0 | 11–12 | 74 | 69–70 |
| 0.3 | 38 | 37 | 74 | 68 |

- Ranges are over the edge sitting 0, 0.05 or 0.1 pc from the Sun.
- **The edge distance is from the literature, corrected.** Linsky, Redfield & Tilipman 2019 (arXiv:1910.01243) say the Sun
  "will leave the LIC in less than 3000 years"; at their 26 km/s that is 0.08 pc. They also give "about 0 pc" to the cloud
  edge in one direction. Swaczyna et al. 2022 (arXiv:2209.09927; ApJL 937, L32) put the Sun in a mixed region with the
  edge 0.1 pc away in their model. I had recalled "1900 years"; that figure is from a 2020 conference abstract, not the
  paper.
- **Reading.** With the Sun in, ρ_s at 0.1 pc is 64 M☉/pc³. Every law saturates to C = 1 and feels nothing. That is the
  entire reason sub-parsec ℓ passes. The 11-18 Refracted Gravity finding called the sub-parsec window "untested, not
  survives", and said stars sit in ε ≈ 1 bubbles. What it did not say is that the lunar pass in that window *is* the
  bubble.
- **One clause I registered did not hold as worded.** E4 said "with it in, at most 2 of 74" at 0.1 pc. That is 0 under
  the 09-23 rule, and 11–12 once the cloud-edge term is applied to the "in" case too (the slow γ = 0.489 laws have not
  finished saturating at 64 M☉/pc³). The stated failure condition (out-count below 60) was not met; the in-side number
  was wrong.

### 4. What "the body's own star" means for this test
- **The lunar test's own bodies are the Earth and the Moon.** Their kernel weight at ℓ = 1 pc is 1.9×10⁻⁷ M☉/pc³. It
  reaches the local 0.05 only at ℓ ≈ 0.016 pc (3,200 AU), where the Sun's weight is 1.7×10⁴ and decides everything anyway.
- **So a self-excluding kernel changes nothing here.** Excluding "the mass at the kernel's centre" removes the Earth and
  Moon, not the Sun. To remove the Sun the rule has to be "omit the bound system the laboratory belongs to", which needs
  an orbit, not a density. No density-keyed law on file has such a rule.
- **A side effect, sized and dismissed.** With the Sun in the kernel, the Earth's eccentric orbit modulates ρ_s once a
  year. The amplitude in ln ρ_s is 2×10⁻¹³ at ℓ = 1 pc and 4×10⁻⁹ at 0.01 pc. That is far below the Galactic drift
  (2×10⁻⁵ per year at 1 pc), and at small ℓ the laws are saturated. It is the density-keyed cousin of the seasonal
  k_i test in Uzan's review (below), and it adds no constraint.

### 5. P4: what the floor does to stars elsewhere (part D)
- **Self-saturation length.** A star's own weight equals a law's knee at ℓ* = (m / ((2π)^{3/2} ρ_c))^{1/3}. Over the 74
  knees that is 0.58–9.4 pc for 0.5 M☉ (0.34–5.5 pc for 0.1 M☉, 0.73–11.9 pc for 1 M☉). Below ℓ*, the star's own
  mass puts it above the knee wherever it is.
- **Draco.** Mean stellar density inside the half-light radius is 1.4–5.4×10⁻³ M☉/pc³ for M/L = 1–4 (L_V 2.9×10⁵ L☉,
  R_half 221 pc projected; catalogue-level recall, McConnachie 2012 class). A 0.5 M☉ star's own weight at 1 pc is 0.032,
  which is 6–23 times that. Own weight equals ambient at ℓ = 1.8–2.9 pc.
- **No dwarf-spheroidal verdict on the site moves.**
  - The Draco row tests the cap family, which is keyed on acceleration (`src/lib/ledger.ts`, the 6.39 cap). Density
    smoothing does not enter it.
  - Under the density-keyed reading with matter following −∇Φ (L2), the 09-15 bubble response gives a star at most
    3/(1 + 2C_out) of Newton: 2.55 at the 0.089 floor and 1.84 at 0.315, against ambient boosts of 11.2 and 3.17.
    Draco needs about 42. It fails with or without the self-term.
- **What the floor does change, for anyone using these laws at ℓ below a few parsecs.** Stars and gas in the same
  outer disc get different gravity: gas gets 1/C, a star gets at most 3/(1 + 2C). At the 0.315 floor that is a factor
  1.7 in acceleration between an HI rotation curve and a stellar one. I did not test this against data today. It is
  the same statement the 11-18 finding made for Refracted Gravity ("a theory of ISM phase structure that nobody has
  fitted"), now with a number for the framework's own floor.

### 6. Prior art: twelve sources, bound not found
Read today by web-fetch agents from full arXiv texts, with verbatim quotes on file in this session.

| Source | Moving laboratory sees a drift (v·∇)? | Coupling keyed on local density? G? | LLR or Ġ/G used on spatial variation? |
|---|---|---|---|
| Uzan 2011 (arXiv:1009.5514v1) §4, §5.4.2, §6 | Only the Earth's eccentric orbit in the Sun's potential: "seasonal modulation", Δα_i/α_i = k_i ΔΦ_N/c² (eq. 213) | Yes, generically (chameleon §5.4.2; Olive & Pospelov cited). Never G | No. §4.1 gives LLR Ġ/G = (4 ± 9)×10⁻¹³ /yr as a time bound only. No k_G anywhere |
| Shaw & Barrow 2006 I (gr-qc/0512022; PRD 73, 123505) | No. Matter flowing past a static star enters the local φ̇ through a light-cone integral (eqs. 60–62) | Field sourced by density through a wave equation; G included (Brans–Dicke) | No |
| Shaw & Barrow 2006 II (gr-qc/0601056; PRD 73, 123506) | No (same integral, eq. 22) | Same | No |
| Clifton, Mota & Barrow 2005 (gr-qc/0406001; MNRAS 358, 601) | No. "the same values of Ġ/G everywhere" in the exact solution | G via the Brans–Dicke field: "δG/G ≈ 10⁻⁶" cluster against background, of order 1/ω | No. Only the caution that local limits "must be used with caution" cosmologically |
| Mota & Barrow 2004 (astro-ph/0309273; MNRAS 349, 291) | No. Local values "freeze in" at virialisation | α only: δα/α ≈ 5×10⁻⁶ | No |
| Mota & Barrow 2004 (astro-ph/0306047; PLB 581, 141) | No | α; one sentence that Ġ/G need not match in the solar system and the cosmos | No |
| Barrow & O'Toole 2001 (astro-ph/9904116; MNRAS 322, 585) | No. Site-to-site correlations, static observers | Yes, α and G: "direct coupling between the local density of matter … and the variations of the scalar field associated with G" (eq. 7) | No LLR. Local Ġ/G limits rescaled by ρ(local)/ρ₀ into cosmological ones |

- All identifiers were checked against the arXiv records. All match what the topic recalled.
- **Nearest neighbours, each one step away.**
  - *Shaw & Barrow I, §VIII.* The local rate is split as I = I_clust + I_gal + I_star. I_star is "our star accreting
    matter from the interstellar medium", at 5 km/s, and comes out at −1.8×10⁻¹⁴ n. That is interstellar matter moving
    past the Sun, changing the local rate of a field that carries G. It is a fractional correction to a cosmological
    rate in a wave-equation model. It is not turned into a bound on a density response.
  - *Uzan §6.1.1–6.1.2.* A laboratory moving through a spatial profile sees a periodic signal, with bounds on k_α, k_μ,
    k_q from clocks. The profile is the Sun's potential and the motion is the Earth's orbit. There is no k_G.
  - *Barrow & O'Toole.* Local density sets the local value and rate of G. Static observers, no lunar ranging.
  - *Berengut & Flambaum 2010* (read 11-18) stays the precedent for gradient × the Sun's Galactic motion, for α.
- **What is added, stated as narrowly as the reads allow.** Algebraic keying on a smoothed ambient density; the Sun's
  motion through the measured stellar field as the gradient; LLR read as a bound on d ln G/d ln ρ_s. "Not found in twelve
  sources" is the claim. It is not "new".
- **Coverage limits.** Uzan: §4, §5.4.2–5.4.4 and §6 read in full, the rest keyword-searched; arXiv v1, not the journal
  text. Shaw & Barrow: the matched-asymptotics body (I §III–VI, II §II–VI) keyword-searched only. Figures not inspected.
  Equations (60) and (22) are reconstructed from extracted text; check the PDF before quoting them as verbatim.

### 7. Gambini–Rastgoo–Pullin and Polchinski (full texts read)
- **GRP's construction is the same lattice.** "We are considering the Euclidean case … and we are allowing different
  lattice spacings in space a and time, b a" (arXiv:1106.1417, after eqs. 1–2). "If one takes the same spacing in space
  and in time, the integral vanishes by symmetry reasons" (p. 5). So the in-house zero at equal spacings is GRP's
  statement.
- **"The symmetric point exists only for a Euclidean lattice" is Polchinski's objection, and he credits it earlier.**
  "A Euclidean lattice with equal steps along different axes has discrete rotational symmetries, which forbids the
  dimension 4 terms … However, we are interested in a Lorentzian world, and a Lorentzian lattice with equal time and
  space steps has no such enhanced symmetry" (arXiv:1106.6346, p. 2). His footnote: "The issues discussed in this
  paragraph were already raised in CPSUV" (Collins et al. 2004).
- **One thing in the in-house computation is not in either paper.** GRP take b = 1 + μa, so the ratio tends to 1 and the
  effect vanishes in the continuum limit (their eq. 6). Polchinski computes nothing; he asserts that unequal steps give
  the large effect. The 11-21 run computed fixed ratios (time step twice and half the spatial spacing) and got finite,
  non-vanishing values (−0.27 and +2.46 in units of y²/16π²). So "restates the exchange" is right for the two concepts
  and wrong for the explicit fixed-ratio numbers.
- **GRP's own reply to the Euclidean criticism** should be on the page for balance: "any regularization procedure that
  violates Lorentz invariance but preserves the invariance at the dominant order in the ultraviolet regime will behave
  like the calculation we carried out" (p. 7). Polchinski's answer is that this puts the smallness in by hand.

### 8. Environment-dependent-G tests and the CMB: which knees do they reach?
| Test | What it keys on | Size | Reach into the 74-law grid |
|---|---|---|---|
| Jain, Vikram & Sakstein 2013 (arXiv:1204.6044) | Newtonian potential of the host and its neighbours (thresholds 2×10⁻⁷ to 1×10⁻⁶) | Cepheid minus TRGB distance 0.003 ± 0.017 in unscreened hosts; Δd/d ≈ −0.3 ΔG/G (their eq. 14), so ΔG/G within about ±0.06 (my division) | None as published. No ambient density is tabulated |
| Desmond, Jain & Sakstein 2019 (arXiv:1907.03778) | Seven proxies; one is local *dark-matter* density, threshold 0.01 M☉/pc³ | ΔG/G ≲ 0.15 (envelopes) or ≲ 0.04 (cores), 5σ | None as published: the density proxy is dark matter, which these laws do not contain |
| Bai, Salvado & Stefanek 2015 (arXiv:1505.04789) | Nothing: one constant rescaling of G in the Friedmann equation | G(cosmological)/G_N = 1.088 ± 0.040 | Already covered by the BBN comparison on the site: plasma at recombination is far above every knee (C = 1), so the test reads the *laboratory* C |

- **The persona's estimate holds.** Neither Cepheid test touches the γ = 2 low-knee survivors, which have C = 1 to
  many digits at any disc density. Re-keyed on baryonic density at the Cepheid, either would reach γ ≈ 0.49 laws with
  in-disc knees, and lunar ranging already excludes those.
- **A citation correction.** The CMB paper is arXiv:1505.04789. The identifier I recalled for it (1502.07720) is an
  unrelated paper.

## Registered score
| Stake | Result |
|---|---|
| E1 (ratio 2.0–2.4 at 1 pc; > 8 at 0.5 pc; < 1.05 at 3 and 10 pc) | **Held.** 2.22, 13.9, 1.045, 1.00 |
| E2 (identical excluded sets at 3 and 10 pc, all three bounds) | **Failed in 1 cell of 12.** Census numerators, 3 pc, 1e-12 bound: 69 → 70 |
| E3 (09-23 rule, 1 pc: 68 → 69–71 with the Sun out) | **Held.** 70 |
| E4 (≥ 60 of 74 excluded at 0.1 pc with the Sun out) | **Held** (69–74). The in-side clause "at most 2" was wrong once the cloud-edge term is applied (11–12) |
| E5 (ℓ* within 0.5–12 pc; Draco ≥ 5×; no dSph verdict moves) | **Held.** 0.58–9.4 pc; 6–23× |
| E6 (no source has the bound; no Barrow-family paper has v·∇ for a moving laboratory) | **Held** |
| E7 (top-hat tightening 4–7× at 1 pc, 1.05–1.3× at 3 pc, < 1.03× at 10 pc) | **Held.** 5.6, 1.14, 1.005 |
| P1 (maintainer: factor 1.5–2.0 at 1 pc, > 5 at 0.5 pc) | **Mixed.** 1.76 on the 09-23 densities, 2.22 on the census; 13.9 at 0.5 pc. The direction in the wording is reversed: the published numbers already have the smaller rate |
| P2 (nothing excluded at ℓ ≥ 3 pc becomes allowed) | **Held** under HM18 and B21. One marginal law changes sides at 3 pc under the retired 1e-12 bound |
| P3 (at ℓ ≤ 1 pc at least one law changes sides) | **Held in substance.** Including the Sun spares 2–4 laws at 1 pc and 8–14 at 0.5 pc. The "currently excluded" baseline in the wording is wrong, since the current count has the Sun in |
| P4 | **Held**, see §5 |
| P5 (no source has the bound; Shaw & Barrow has the moving-laboratory statement) | **Half.** No source has the bound. Shaw & Barrow has matter flowing past a static star, not a moving laboratory |

## Implications for the Site
- The page owes a different sentence from the one the persona asked for. Not "included or excluded, and the bound each
  way", but: the Sun is in the kernel; that is the only local convention for an Earth–Moon test; removing it tightens
  the bound; and it is the reason sub-parsec smoothing passes.
- The 68/74 headline stands as counted (Sun in, 09-23 bound). Under the current bound edition it is 72/74 at 1 pc with
  the Sun in, and 74/74 with it out.
- The prior-art paragraph can drop "not yet read" and name three nearest neighbours.

## Action: Maintainer
- **/for-researchers, LLR item (the paragraph near "Applying LLR to a G keyed on parsec-smoothed ambient density was
  *not found* in the six sources checked").**
  - Replace "six sources … Uzan 2011 §5.4.2/§6 and Clifton, Mota & Barrow … not yet read" with: not found in twelve
    sources (list in §6). Nearest neighbours: Shaw & Barrow 2006 I §VIII (interstellar matter flowing past the Sun
    enters the local rate of a G-carrying field, as a ~10⁻¹⁴ n fractional correction); Uzan 2011 §6.1.1 (seasonal k_i
    for clocks in the Sun's potential, no k_G); Barrow & O'Toole 2001 (local density sets the local value and rate of
    G; static observers).
  - Add the convention sentence: "ρ_s includes the Sun's own kernel weight (0.063 M☉/pc³ at 1 pc), in every run since
    2026-09-23. For an Earth–Moon test the Sun is a neighbouring mass, not the system's own body, so no local rule
    removes it. Removing it anyway tightens the bound 2.2× at 1 pc (14× at 0.5 pc, 1.05× at 3 pc) and excludes all 74
    laws at 1 pc under the 2021 bound."
  - Add one line under the smoothing-length discussion: "Below about 0.3 pc every law passes only because the Sun's own
    weight (64 M☉/pc³ at 0.1 pc) saturates it. Without that weight the edge of the local warm cloud excludes 69–74 of 74."
- **/for-researchers §2 (lattice paragraph).** Replace "the full texts were not, so whether their construction is the same
  equal-spacing lattice … is unchecked" with: full texts read 2026-12-01. GRP's model is the same Euclidean lattice with
  spacings a and ba, zero at b = 1 "by symmetry reasons". Polchinski's objection is that a Lorentzian lattice has no
  such symmetry, and he notes Collins et al. had raised it. The in-house addition is the explicit fixed-ratio numbers;
  GRP let the ratio tend to 1 and Polchinski asserted the result without computing it.
- **Refracted Gravity note (draft v2 in `Synchronism/Research/proposals/`), before it goes anywhere.** Add one sentence
  on the convention (Sun in the kernel; removing it tightens every D ≤ 3 pc cell) and one on the sub-parsec window (the
  pass there is the Sun's own ε ≈ 1 bubble). Neither changes a number in the note's table.
- **Glossary / citations.** CMB bound on G: Bai, Salvado & Stefanek 2015 is arXiv:1505.04789. The LIC exit time is
  "less than 3000 years" (Linsky et al. 2019), if the site quotes one anywhere.
- **Lint candidates.** "not yet read" beside Uzan or Clifton; "full texts were not" beside Gambini.

## Open Threads
- **Stars against gas under any density-keyed law at ℓ below a few parsecs.** The floor gives stars 3/(1 + 2C) and gas
  1/C. Outer-disc stellar rotation (planetary nebulae, DiskMass stellar kinematics) against HI is a direct test of the
  sub-parsec window that lunar ranging cannot reach. For Refracted Gravity's DiskMass calibration the predicted split
  is 3ε/(1 + 2ε) = 0.79 at ε₀ = 0.56. Nobody has run it.
- **The census ρ_s uses the smooth 0.043 for stars, not the kernel-weighted census sum.** At 1 pc α Cen alone weighs
  0.052. The in/out ratios above are not sensitive to this at the level quoted, but the absolute 1 pc bound would move
  by roughly 10–15 %. Needs the Gaia query again (the 11-18 file was in /tmp and is gone).
- **A kernel that does omit the bound system.** If someone writes one, the lunar test gets stronger, and the planetary
  tests need redoing with the Sun as source and no bubble.
