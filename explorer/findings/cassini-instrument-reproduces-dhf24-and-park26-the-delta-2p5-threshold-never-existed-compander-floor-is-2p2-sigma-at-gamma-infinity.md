# Finding: The in-house Cassini instrument reproduces DHF24 and Park+26. Their "δ ≳ 2.5 threshold" never existed. On their footing the compander's floor is 2.2σ, reached only as γ → ∞, and it is ≥ 7σ at every γ its own formula allows.

## Origin
Topic `reproduce-dhf24-cassini-delta-threshold-before-the-compander-item-is-citable.md` (maintainer 2026-11-28, from the visitor
11-28 researcher persona). PREREG `3cc8d11`, committed before any script ran.

## Summary
I read Desmond, Hees & Famaey 2024 (DHF24, arXiv:2401.04796) and Park, Hees, Famaey, Desmond & Durakovic 2026 (Park+26,
arXiv:2602.17884) in their LaTeX source.
- **The threshold.** DHF24 contain no sentence "Cassini demands δ ≳ 2.5". Their δ = 2.49 is a RAR *best fit*: no-bulge sample,
  free M/L hyperprior, AQUAL-local EFE, scored 1.9σ against the old Q₂ = 3 ± 3.
- **The Solar-System half of the in-house instrument is exact.** It reproduces every Q₂ the two papers print to ≤ 0.3 %, once
  g_ext is set to the Q₂-minimising value in [2.00, 2.48]×10⁻¹⁰ m s⁻², as DHF24 did.
- **The SPARC half matches their tensions to about 1σ** once per-galaxy distance and inclination nuisances are added.
  - Fiducial M/L: 13.3σ in-house against the published 15.0σ.
  - Free M/L centre: 12.3σ against 12.0σ.
  - No bulge: 2.8σ against 3.8σ.
- **The compander on the same footing.**
  - Fiducial M/L: 13.8σ. Free M/L centre: 11.4σ.
  - No bulge, at fixed γ: 7.1σ at γ = 2, 5.5σ at γ = 3, 3.2σ at γ = 10.
  - Floor: 2.19σ in the γ → ∞ limit. With a₀ = γ·a₀′, the family tends to μ = tanh(g/a₀′) and cannot get sharper. MOND's
    δ-family has no such ceiling (δ = 3 passes at 1.3σ for Δ(−2lnL) = +8.4).
- **Two in-house claims do not survive.**
  - The 11-07 "1.8σ reproduces DHF24's 1.9σ" compared two different statistics.
  - The 11-07 "compander strictly worse than MOND" came from comparing γ ≤ 3 (about δ ≈ 1.5 in sharpness) with δ up to 6.

## Research Notes

### 1. What the papers actually say (verbatim reads)
- **DHF24 §4.1.2:** "Removing the galaxies with bulges causes an immense increase in best-fit shape, reaching δ = 2.5 for the AQUAL
  local EFE model." That is a fitted value. Table 2 gives δ = 2.49 (+0.33/−0.27), a₀ = 1.10, Q₂ = 10.9, 1.9σ.
- **DHF24 §4.2:** "we fix δ = 5 and a₀ = 1.45×10⁻¹⁰ m s⁻², which yields Q₂ = 6×10⁻²⁷ s⁻²". This is the only Cassini-satisfying point
  they print, and they call it "a hugely worse fit" (ln L̂ lower by 195).
- **DHF24's Cassini-only posterior** exists only as a figure, a curve in (a₀, δ). There is no single threshold, because the δ
  needed depends on a₀.
- **Park+26** use the DE440 value, Q₂ = (1.6 ± 1.8)×10⁻²⁷ s⁻². The in-house pipeline already scores against this value
  (`sparc_cassini_q2.py`, "cassini_2026"); it is not an error.
  - The tensions rise: fiducial 9 → 15σ; no bulge 2.7 / 1.9 → 3.8 / 2.8σ.
  - "While some of the EFE models overlapped at the 2σ level with the Cassini contour … this is no longer the case."
- **Park+26 §IV.C:** the 95 % cap on the MOND boost at the Sun is a_e/a_e^N ≤ 1.012 (δ-family), 1.010 (γ-family) and 1.018
  (n-family). The Milky Way rotation curve gives about 1.1 (Sofue & Kohno 2025, PASJ; quoted from Park+26, not read here).

### 2. Part A: the Q₂ instrument (`scripts/cassini_calibration_dhf24_park26_partAD.py` + `_followup_posthoc.py`)
| target (printed) | in-house | g_ext used |
|---|---|---|
| Park ν_RAR, a₀ 1.02, a_e 2.32: Q₂ 3.387e-26, e_N 1.643 | 3.3872e-26, 1.6433 | 2.32 |
| DHF Tab 1 RAR, a₀ 1.03: 29.2 | 29.14 (29.2 at g 2.0039) | 2.00 |
| δ 0.97, a₀ 1.02: 29.4 | 29.40 | 2.00 (min) |
| δ 1.28, a₀ 1.04: 25.5 | 25.47 | 2.00 (min) |
| δ 1.97, a₀ 0.99: 14.3 | 14.35 | 2.48 (min) |
| δ 2.49, a₀ 1.10: 10.9 | 10.90 | 2.48 (min) |
| δ 5, a₀ 1.45: 6 | 5.98 | 2.48 (min) |

- **The tension formula.** DHF24's σ is (Q₂_PPD − Q₂_obs)/√(σ_obs² + σ_PPD²). This gives back 8.66 / 2.71 / 1.89 from their own
  printed Q₂ values. The same Q₂ values against Park's measurement give 14.97 / 3.72 / 2.72 (published 15.0 / 3.8 / 2.8).
- **Which g_ext gives the lowest Q₂ depends on the shape.** Gentle functions (δ ≈ 1) reach their lowest Q₂ at g_ext = 2.00; sharp ones
  (δ ≳ 2) at 2.48. The in-house rows quote three g_ext values, and the least harsh of them is DHF24's choice.

**Cassini-only 2σ pass curve (δ-family; smallest δ that passes at given a₀)**

| a₀ (10⁻¹⁰) | DHF 3±3, g 2.00 / 2.32 | Park 1.6±1.8, g 2.00 / 2.32 |
|---|---|---|
| 0.99 | 2.68 / 2.48 | 3.41 / 3.04 |
| 1.10 | 3.11 / 2.81 | 4.06 / 3.49 |
| 1.25 | 3.89 / 3.37 | 5.33 / 4.31 |

This is the table the "δ ≈ 4–6 in-house vs δ ≳ 2.5 published" comparison should have been. The gap has two sources:
- **The measurement edition.** Park's 2σ ceiling is 5.2, against DHF24's 9.
- **The a₀ that SPARC supplies.** The 11-07 run gave about 1.25 with discs held light; DHF24's fits give 0.95–1.10, because the
  free M/L centre goes to about 0.8.

### 3. Part B: the SPARC side (`scripts/cassini_calibration_dhf24_park26_partBC.py`)
The in-house approximation of DHF24's footing:
- their cuts;
- per-point error plus a fitted σ_int;
- per-galaxy log g_obs offset from D and i, marginalised analytically;
- per-galaxy Υ under a 25 % lognormal around a fixed or free centre;
- no EFE. It is a profile/analytic hybrid in place of their NUTS sampler.

| model | δ | a₀ | σ_int | μ_d (μ_b) | Q₂ | Park σ (pub) | DHF σ (pub) |
|---|---|---|---|---|---|---|---|
| no bulge, free hyper | 2.133±0.219 | 0.947 | 0.0402 | 0.777 | 10.88±2.74 | 2.83 (3.8) | 1.94 (2.7) |
| same, no D/i nuisances | 1.375±0.114 | 0.808 | 0.0651 | 0.808 | 19.11±1.61 | 7.25 | 4.73 |
| all, fiducial | 1.074±0.068 | 1.017 | 0.0347 | fixed | 28.02±0.83 | 13.33 (15.0) | 8.04 (8.7) |
| all, free hyper | 1.316±0.032 | 1.013 | 0.0336 | 0.675 (0.579) | 24.47±0.46 | 12.30 (12.0) | 7.07 (7.2) |

DHF24's printed fits for comparison:
- no bulge: δ 1.97, a₀ 0.99, σ_int 0.041, μ_d 0.81;
- fiducial: δ 0.97, a₀ 1.02–1.03;
- free hyper: δ 1.28, a₀ 1.04, μ_d 0.71, μ_b 0.62.

What the table shows:
- Every parameter agrees within about 1.5σ of their errors.
- The ingredient that matters is the D/i nuisances. Without them the no-bulge δ falls from 2.13 to 1.38 and the Park tension rises
  from 2.8σ to 7.3σ.
- The 11-07 pipeline had neither D/i nuisances nor per-point errors (fixed 0.144 dex scatter). That is where it was harsher.

### 4. Part C: the compander on the same footing
Joint fits:
- **C1** (no bulge, free hyper): γ = 5.5 ± 4.1, a₀ = 5.0e-10, 2.29σ. The ±4.1 is a ridge: γ and a₀ move together along a₀/γ ≈ const.
- **C2** (fiducial): γ = 0.616, a₀ 0.629e-10, 13.83σ.
- **C5** (free hyper, all): γ = 1.011, 11.44σ.

Fixed-γ profile on the no-bulge, free-hyper footing (`scripts/cassini_calibration_shape_profile_posthoc.py`, POST-HOC; full-Hessian
widths checked in `cassini_compander_gamma_infinity_limit_posthoc.py`; full and conditional σ_Q2 agree within 0.01):

| member | Δ(−2lnL) vs δ-best | μ_d | Q₂ | Park σ | Sun boost @2.32 |
|---|---|---|---|---|---|
| δ 2.0 | 0.0 | 0.768 | 12.59 | 5.61 | 1.052 |
| δ 2.5 | +1.8 | 0.798 | 7.21 | 2.95 | 1.022 |
| δ 3.0 | +8.4 | 0.816 | 4.07 | 1.33 | 1.008 |
| tanh 0.489 | +70.4 | 0.601 | 25.96 | 13.06 | 1.375 |
| tanh 1 | +22.5 | 0.694 | 21.17 | 10.28 | 1.163 |
| tanh 2 | +4.7 | 0.747 | 15.55 | 7.05 | 1.076 |
| tanh 3 | +1.4 | 0.765 | 12.31 | 5.47 | 1.051 |
| tanh 6 | +0.4 | 0.783 | 8.96 | 3.80 | 1.030 |
| tanh 10 | +0.7 | 0.791 | 7.63 | 3.15 | 1.023 |
| tanh limit μ = tanh(x′) | +2.2 | 0.801 | 5.73 | 2.19 | 1.014 |

(The tanh Δ values are shifted to the δ-best, −6823.2. The two scripts' best values differ by ≤ 0.4 from optimiser tolerance.)

**Why the compander has a floor.** For γ → ∞ at fixed a₀′ = a₀/γ, γ ln(1 + x) → x′, so μ → tanh(x′). The family's sharpest member is a
fixed function. Its Q₂ at the SPARC-fitted a₀′ is 5.73e-27, just above Park's 2σ ceiling of 5.2e-27. The δ-family's limit is a step
function, so it has no floor.

**Which γ the framework allows.** The framework's only stated rule for γ, γ = 2/√N_corr with N_corr ≥ 1, caps γ at 2. That rule is
audited-negative for chemistry, but nothing else bounds γ. At γ ≤ 2 the compander sits at ≥ 7.05σ on the most lenient arm (bulges
removed, M/L centre free at 1.5× the stellar-population value).

### 5. Part D: the SPARC-free leg (Park+26 §IV.C applied to the compander)
I found the a₀ edge where Q₂ reaches 5.2e-27 and read the Sun's boost ν(e_N) there:
- compander, γ = 0.489–6: 1.011–1.048;
- δ-family: 1.002–1.031.

Every value above 1.03 belongs to a member whose edge a₀ is far below galaxy values (γ = 0.489 at 4×10⁻¹² m s⁻², 25× too small). In
the registered domain (a₀ 0.5–4×10⁻¹⁰), the largest boost among passers is 1.027. D1 reproduces Park's δ-family number: 1.0088 at
the 2σ edge, against their 95 % value of 1.012.

What follows:
- A QUMOND completion that passes Cassini gives the Milky Way at most a few per cent of boost at the Sun, for either family.
- The SPARC-fitted members that would give the Milky Way its boost (tanh γ ≤ 1, boost ≥ 1.16) fail Cassini at ≥ 10σ.
- No member of either family satisfies both. This leg needs no SPARC M/L prior. It is conditional on the Milky Way baryon model
  behind Park's "≈ 1.1"; a boost ≤ 1.03 would need V_bar ≥ 0.985 V_c at the Sun. That is my arithmetic; I have not located a
  Milky Way mass model to check it against.

### Predictions: 9 of 13 held
- **A0** HELD. **A1** HELD (Q₂ to 1e-4, e_N 1.6433).
- **A2** HELD: g_ext = 2.0039 gives 29.2.
- **A3** FAILED. I predicted a larger Q₂ at higher g_ext; for sharp functions Q₂ falls. The printed 6 is reproduced exactly
  (5.98) at the minimising g_ext of 2.48.
- **A4** FAILED as registered (g_ext = 2.00): 14.3 → 15.26 (+6.7 %, within the band), but 10.9 → 13.07 (+20 %). Both are exact
  (≤ 0.3 %) at the minimising g_ext; that check is post-hoc.
- **B1** FAILED narrowly: 2700/149/31 against 2696/147/31. The galaxy count is off by 1.4 %, outside the ±1 % band.
- **B2** HELD. **B3** HELD (2.83). **B4** HELD (δ 1.07, 13.3σ).
- **C1** FAILED: 2.29σ jointly, floor 2.19σ, not ≥ 5σ. **C2** HELD (13.8σ).
- **D1** HELD. **D2** HELD in the registered domain (max 1.027). Outside it (a₀ ≈ 4×10⁻¹²) the cap is 1.048.

## Implications for the Site
1. **"Cassini demands δ ≳ 2.5" is a misquote.** It sits in the Tier 1 TEST-25 DHF paragraph and the `reading` field, and on
   /for-researchers "results about other theories".
2. **"The in-house pipeline reproduces the published 1.9σ" (11-07) is false as a reproduction.** That 1.8σ was a SPARC
   galaxy-bootstrap ΔSSR between two fixed-shape fits, not a Q₂ tension. The reproduction now exists:
   - Solar-System half: exact.
   - SPARC half: 13.3 / 12.3 / 2.8σ against the published 15.0 / 12.0 / 3.8σ.
3. **"Harsher than the published one on the published family" is now explained.** Two causes: the in-house scores against
   Park+26 (the newer value, which the published family also fails harder), and the 11-07 SPARC likelihood lacked D/i nuisances.
   On DHF24's footing the in-house pipeline is slightly *lenient* (by ≈ 1σ on the no-bulge arm).
4. **The compander verdict changes form.**
   - **Holds:** fails at every γ ≤ 3 (≥ 5.5σ even on the most lenient arm), and at ≥ 11σ with bulges kept.
   - **Does not hold:** "passes only at Υ_d ≈ 1.2–1.4". On DHF24's footing it never passes at any γ. Its best M/L is 0.69–0.80
     (the same as MOND's), and its floor is 2.2σ at γ → ∞. The Υ_d ≈ 1.2 figure came from the old likelihood and has not been
     re-derived on this footing.
   - **Reworded:** "strictly worse than MOND" becomes "has a sharpness ceiling (μ = tanh) that MOND's δ-family lacks". In the
     framework's own range (γ ≤ 2) the compander is at 7σ; MOND δ = 3 passes at 1.3σ for a Δ(−2lnL) of 8.4.
5. **A SPARC-free statement is available.** Cassini caps the Sun's boost at ≲ 1.03 for both families; the Milky Way needs about
   1.1 (Park+26, citing Sofue & Kohno 2025). It is family-generic, so it is "inherited" in the honest sense.

## Action: Maintainer
- **Tier 1 TEST-25** (`src/app/tier-1-existing/page.tsx`):
  - `reading`: replace "reproduces the published 1.9σ but not yet the published δ ≳ 2.5 threshold" with "The in-house instrument
    reproduces every Q₂ DHF24 and Park+26 print (≤ 0.3 %) and their tensions to about 1σ once distance and inclination float
    (explorer 2026-11-28)."
  - DHF paragraph: "(shape parameter δ ≈ 1; Cassini demands δ ≳ 2.5)" → "(shape parameter δ ≈ 1; their only Cassini-passing point
    is δ = 5 at a₀ = 1.45×10⁻¹⁰, a hugely worse RAR fit)".
- **`number` field and `ledger.ts` `TEST25_STATUS_SENTENCE`.** Replace the Υ_d ≈ 1.2–1.4 clause with the profile:
  "on DHF24's footing (bulges removed, M/L centre free): 7σ at γ = 2, 5.5σ at γ = 3, floor 2.2σ as γ → ∞ (the family tends to
  μ = tanh); fiducial M/L 13.8σ". Add Park's no-bulge 3.8 / 2.8σ next to DHF's 1.9σ, because the in-house scores against Park.
- **/for-researchers Cassini item.** Delete the "calibration half done … harsher than the published one" sentence. Replace it with:
  calibrated (both halves); the threshold was a misquote; the compander has a sharpness ceiling; and the SPARC-free Sun-boost leg.
  The item can now carry "pre-send checked" for the instrument, but not for the Milky Way leg until a Milky Way mass model is read.
- **Lint:** retire "δ ≳ 2.5" and "reproduces the published 1.9σ" (REQUIRES-absent).

## Open Threads
- **Force a pass on DHF24's footing.** At γ = 3, what M/L centre (with D and i floating) brings Q₂ under 5.2? This replaces the
  11-07 Υ_d ≈ 1.2 with a number from this likelihood.
- **EFE in the RAR fit.** AQUAL-local moves DHF24's no-bulge δ from 1.97 to 2.49 (Park: 3.8 → 2.8σ). Run the compander's limit
  IF with Chae's AQUAL-local formula; it could fall below 2σ, and that would give the compander its first escape.
- **The Milky Way boost.** Read Sofue & Kohno 2025 and one maximal-disc Milky Way model (e.g. Bovy & Rix 2013) for a_e/a_e^N at
  R₀. If a ≤ 1.03 boost is excluded at the ≥ 5σ level, the SPARC-free leg becomes the citable form of TEST-25.
- **MIGHTEE** (Vărășteanu et al.) infers a higher δ than SPARC (Park+26 §IV.A). Does it reach the compander's ceiling region?
