# Finding: Banik et al.'s fitted f_CB = 0.63 is not the companion-rate row's variable and does not convert. The 2D tail it was fitted to, read under Newton with our physical model, needs 0.43–0.47 companions per star: the field rate, which wide-pair components are measured to have

> **CORRECTION 2026-12-17.** Item 3 and its "0.43–0.47" are withdrawn. The anchor applied RUWE < 1.2 to Banik et al.'s sample; the paper has no RUWE cut, only a looser
> chi-square cut. With that cut the same tail needs 0.31–0.42 per star, and the public parent catalogue needs 0.18–0.31. The statement that "three sources sit at about 0.45" no
> longer holds. Items 1, 2, 4 and 5 stand. See `our-companion-mock-is-not-the-factor-of-two-...md`.

**Date:** 2026-12-12 · **PREREG:** `eceeed9` (committed before any fetch)
**Status:** one AI session's calculation and literature read. It is not outside review, and no author has been contacted. It does
not touch γ, this framework, the count, or Bucket 0. Every F below is conditional on the 11-09 companion model
(`wb_hidden_companions.py`).

## Origin
Topic `companion-rate-against-banik-2024-fitted-fraction-and-the-wide-pair-inner-subsystem-rate.md` (maintainer 2026-12-12,
from visitor Pass 4). The row reads: "Newton needs 0.45–0.5 hidden companions per star: the field value for solar-type stars,
3–5× what Chae's eccentricity prior implies."

## Summary
1. **Banik et al. 2024's number** (TeX source, Table "MCMC_inferences"): **f_CB = 62.81 (+1.05/−1.20) %, mode and 68 %**.
   - **Variable.** f_CB is the probability that *a star* in the post-cut sample hosts an undetected close binary,
     independently on each component. Their model places it log-flat over 1.5 dex of a_int/a, ending at k_CB = 2.5‰ of the
     wide orbit. That window is about 0.3–50 AU across their pairs.
   - **So it is not the row's F.** The row's F counts companions per star at all separations before any cut. f_CB counts
     companions after the cuts, and only inside a narrow window. Inside that window the field supplies only 0.15–0.21 per
     star, so f_CB is 3–4× the field there.
   - **The authors' own caveats.** The window shape moves f_CB to 0.57–0.60. Banik et al. write that it is "not as robust"
     as the gravity result and "could perhaps" fall to about 0.5. Fixing f_CB = 0.3 worsens the fit by Δln P = 413, and
     gives α_grav = 0.149 (+0.035/−0.048), "just over 3σ" from Newton.
2. **A direct f_CB → F conversion failed its own control, so it is withdrawn.**
   - I rebuilt their CB kernel from the text. At f_CB = 0.63 under Newton it gives a tail fraction P_tail =
     P(ṽ > 1.5 | ṽ < 2.5) = 0.28. Banik et al. report **0.08**, flat in r_sky.
   - So I have misread a factor, or their library differs from the text. Before this control I had mapped their nominal fit
     to F ≈ 0.9 (`wb_banik_fcb_on_our_axis_output.txt`). That number is not to be used.
3. **The data anchor replaces it** (post-registration, labelled).
   - Under Newton, our physical model reproduces the observed P_tail = 0.08 at **F = 0.45 per star** (5–12 kAU), and at
     0.45–0.48 in each of the three r_sky bins.
   - Across kernel variants (a median 20–80 AU, q shape, RUWE 1.2–1.4) it gives **0.43–0.47**. Across P_tail = 7–9 % it
     gives 0.39–0.51.
   - P_tail does not depend on the wide-orbit e prior: it is 0.0000 without companions at e-index 1.32 and 2.04 alike. At
     constant F it comes out flat in r_sky (0.072 / 0.080 / 0.071), as observed.
   - **So the 2D tail of Banik's 8,611 pairs needs the same F under Newton that S1's near-escape counts need (0.45–0.5).**
     On this statistic, S1 is not unusually contaminated relative to the 2D parent. That answers the 11-09 open thread for
     the tail. It does not answer it for the core level.
4. **The inner-subsystem rate of wide-pair components is the field rate.** The literature ratio is about 1.0–1.2, ±30 %, for
   inner P ≳ 10 d:
   - Tokovinin 2014c: secondaries 0.21 ± 0.06 against the field's 0.18;
   - Riddle+ 2015: 0.12 ± 0.03, the same as their primaries;
   - Tokovinin 2015: 96 FG-67 wide pairs match a model with the field ε = 0.5 plus a stability truncation;
   - Tokovinin 2023: Gaia NSS astrometric orbits in 1–10 kAU pair components 2.5 ± 0.5 %, against 2.4 ± 0.1 % in the field;
   - enhancement appears only for P < 10 d (Hwang 2023: ×2.3 for eclipsing binaries, ×1.4 for spectroscopic binaries).
     Those orbits barely move a 34-month Gaia proper motion.
   - So "the field value" is the right reference, with one adjustment. Counting only orbits that fit inside the pair
     (a < s/5, the model's own rule) gives **0.40 / 0.44 / 0.47 per star at s = 2 / 5 / 10 kAU** (0.36 at 1 kAU), not 0.50.
5. **A variable mismatch in the literature.** Pittordis et al. 2025 (§4.3, same lognormal as our model, one companion per
   system) report a pre-cut triple fraction of 37 % per system, about F ≈ 0.21 per star. They call it "significantly lower
   than f_CB = 0.63" of Banik. But 0.63 per star is about 0.86 per system, and it is after cuts and inside a window. The
   two numbers are in different variables. Their Newtonian fit also carries a flyby population that takes part of the tail.

**The one-number statement the topic hoped for, in the form that holds.** Under Newton, three sources sit at about 0.45 per
star:
- S1's near-escape counts (0.45–0.5);
- Banik's 2D tail, read through our model (0.43–0.47);
- the measured field rate for wide-pair components (0.40–0.50).

The outlier is Chae's calibration: about 0.1 from the calibration-bin core level under his eccentricity prior (11-09), and
0.03 ± 0.03 for the quality sample. So the DR3 disagreement is which 2D statistic calibrates the companion rate: the tail,
which does not depend on the e prior, or the core level, which is degenerate with it. Banik's fitted f_CB is not a third
reading of this number.

## Research Notes

### A. Banik et al. 2024 (arXiv:2311.03436 TeX source, `WBT.tex`)
- **§3.2.4.** "The overall impact of CBs on the WB population is modulated by the likelihood f_CB that a star in our WB sample
  has an undetected CB companion … contamination of the two stars … occurs independently, so the likelihood of both stars
  being contaminated is f_CB²."
- **§3.2.3.** The window is ã_int = a_int/a, log-flat over 1.5 dex with maximum k_CB. Their estimate is "k_CB ≈ 2.5‰"
  (a_int,max ≈ 100 AU at a = 40 kAU), and the prior is k_CB > 1‰.
- **Model scope.** The model assumes constant CB velocity over the baseline and says this "breaks down when a_int ≲ 3.2 AU".
  It does not model RUWE/UWE rejection; the window stands in for selection.
- **Gradient-ascent best fits.** Newton f_CB 69.9 %, k 1.07‰. MOND 65.7 %, k 2.10‰. Δln P = 175.
- **MCMC (mode, 68 %).**
  - Nominal 62.81 (+1.05/−1.20) %.
  - γ prior from Hwang: 62.54.
  - M = 1–2 M☉: 63.52. M⋆ > 0.5: 61.82.
  - Flat q: 62.94. Linear q: 62.78.
  - k_CB = 0.2 fixed: 67.08.
  - Tri 1.5 dex: 59.51. Flat 1 dex: 56.51.
  - Fixed 30 %: α_grav 0.149, Δln P −413.
- **§5.1.6.** P_tail ≡ P(ṽ > 1.5 | ṽ < 2.5). "A value of 8 % can adequately fit all four data points."
- **Cuts.** Arenou unit-weight-error ≤ 1.2·max(1, e^{−0.2(G−19.5)}); a faint-star (G < 20) third-star search beyond 0.5″;
  ipd_frac_multi_peak; WD removal (the double main sequence is kept); RV consistency where available; G < 17; d < 250 pc.

### B. Conversion attempt and its control (`scripts/wb_banik_fcb_on_our_axis.py`, `_sensitivity.py`, `wb_ptail_anchor.py`)
- **Reconstruction.**
  - M1 is uniform 0.5–1.2 M☉, q ∝ q^0.4, e-index 2.04.
  - The velocity is taken at a random time on the CB orbit. The photocentre factor is |q̃ − L̃|·√(M_true/M_est) with L ∝ M⁴,
    and the vector is sky-projected.
  - Δṽ = Δv_sky / v_c(1.5 M☉, r_sky).
- **Bands.** 41 % of the reconstructed CBs push ṽ above 5 (they leave the sample), 48 % land at Δṽ 0.75–5, and 11 % stay in
  the core.
- **Common axis.** I put both models on the in-sample per-star rate of tail-producing companions. On that axis the nominal fit
  maps to F ≈ 0.9 (0.8 at the authors' 0.5 floor; F 0.56–0.65 even for their rejected 0.3). The reverse direction maps field
  F = 0.45–0.5 to f_CB ≈ 0.18–0.24.
- **Control (P_tail at Banik's own f_CB).**

| f_CB | reconstructed P_tail (any r_sky bin, e-index 1.32 or 2.04) |
|---|---|
| 0.30 | 0.111 |
| 0.50 | 0.207 |
| 0.628 | 0.28 |
| observed | **0.08** |

  The reconstruction overproduces the tail 3.5× at their fitted value, so the F ≈ 0.9 mapping inherits an unknown factor.
  Candidate misreadings (not resolved): the √q̃_A scaling in their Eq. for ṽ; the exact ã_int window placement; how the CB
  library samples the orbital phase. **Withdrawn.** Without their CB library, I cannot place f_CB on any physical axis.

### C. The data anchor (`wb_ptail_anchor_output.txt`, `wb_ptail_anchor_sens_output.txt`)
- **Setup.**
  - Newtonian wide orbits at fixed projected s (`orbit_vec`).
  - Each star independently hosts a companion with probability F, drawn from `forward` with Banik-like cuts: RUWE < 1.2,
    third star rejected if θ ≥ 0.5″ and G_c < 20, IPD proxy.
  - Systems are kept only if both stars pass. Companion kicks and mass factors combine vectorially.
- **P_tail by F, e-index 1.32:**

| r_sky | F 0.20 | 0.30 | 0.45 | 0.60 | 0.80 | F at 0.08 |
|---|---|---|---|---|---|---|
| 2–5 kAU | 0.027 | 0.043 | 0.072 | 0.110 | 0.183 | ≈ 0.48 |
| 5–12 kAU | 0.028 | 0.047 | 0.080 | 0.125 | 0.214 | 0.45 |
| 12–30 kAU | 0.025 | 0.042 | 0.071 | 0.115 | 0.206 | ≈ 0.48 |

- **Sensitivity, 5–12 kAU, F at P_tail = 0.07 / 0.08 / 0.09:**

| Variant | F |
|---|---|
| default | 0.41 / 0.45 / 0.49 |
| a_med 20 | 0.42 / 0.46 / 0.50 |
| a_med 80 | 0.40 / 0.44 / 0.48 |
| q MDS17 | 0.40 / 0.44 / 0.47 |
| q flat 0.02–1 | 0.43 / 0.47 / 0.51 |
| RUWE < 1.4 | 0.39 / 0.43 / 0.46 |

- **Not included.**
  - Chance alignments: Banik's f_LOS = 1.9 % is rising in ṽ, about +0.004 on P_tail and about −0.02 on F.
  - Flybys (Pittordis), which would lower F.
  - A MOND boost: it lowers F slightly at large r_sky, and it would make P_tail rise with r_sky. The observed P_tail is
    flat.
- **Limits.** The kernel has been controlled only on survival (40.5 % against Pittordis's 40.5 %, 11-09). Its kick
  distribution has never been checked against an observed tail before today. This anchor is that check's first use, so a
  kernel error and a real F are not separated here.

### D. Field rate restricted to orbits inside a wide pair
- **Method.** Raghavan+2010 lognormal (log P = 5.03 ± 2.28), normalized to Moe & Di Stefano 0.50 over log P 0.2–8, with
  M_tot = 1.5 M☉.
- **Result.** The fraction at a < s/5 is 0.72 / 0.80 / 0.89 / 0.94 / 1.00 at s = 1 / 2 / 5 / 10 / 30 kAU, which gives
  0.36 / 0.40 / 0.44 / 0.47 / 0.50 per star.
- **Cross-check.** The literature agent's binned arithmetic on MDS17 Table 11 agrees: log P < 7 gives 0.401, and log P < 6.5
  gives 0.362.
- **Caveat about the model.** It *redraws* companions beyond s/5 inward, so its F counts all companions at a < s/5. The
  truncated field number is the like-for-like reference.

### E. Literature on wide-pair components (subagent; PDF-verified rows marked in its table; ar5iv rows not grep-verified)
- **Per component, P ≳ 10 d: equal to the field within ±30 %.**
  - Tokovinin 2014c [abstract]: 0.21 ± 0.06 against 0.18.
  - Riddle+2015 [abstract]: 0.12 ± 0.03.
  - Halbwachs+2017: spectroscopic binaries per component 0.21, no A–B correlation.
  - Tokovinin 2023 (PDF): NSS astrometric orbits 2.5 ± 0.5 % against 2.4 ± 0.1 %. Tokovinin concludes Hwang's depletion is
    not real.
- **Per system, about twice the per-component rate.**
  - Tokovinin 2015: 45 % per system, about 27 % per component.
  - Law+2010 (M dwarfs): 45 % (+18/−16) per system. It rises from 21 % at s < 2 kAU to 77 % at s > 4 kAU, about 2σ, M dwarfs
    only.
  - No FGK analogue of the separation trend was found: untested, not refuted.
- **El-Badry+2021.** About 25 % of wide-binary components have a subsystem at 1–100 AU, and about 12 % at 5–10 kAU have a
  ΔV-perturbing one.

### F. Predictions scorecard (PREREG `eceeed9`)

| | Prediction | Result |
|---|---|---|
| P1 | Banik's quantity is not the row's F (per-system, restricted window, no survival model) | **Held** on "not the row's F" and on the restricted window with no survival model. **Wrong** on "per-system": it is per star |
| P2 | Printed value < 0.3 | **Failed** (0.628) |
| P3 | Converted F in 0.3–0.6 | **Conversion not executable**: the reconstruction failed its P_tail control (0.28 against 0.08). The data anchor (post-registration) gives 0.43–0.47, inside the range |
| P4 | Restricted field 0.38–0.46 | **Held** for s = 2–5 kAU (0.40, 0.44). At 10 kAU it is 0.47, just above. At 1 kAU it is 0.36, below |
| P5 | Wide-pair rate ≥ field | **Held as "equal"** (ratio 1.0–1.2 ± 0.3). The ≥ 1.2× enrichment branch is not met in the Gaia-relevant window |

## Implications for the Site
- **The row's claim survives and gains comparators.** The field value is the right reference, but measured within the pair's
  stable range it is 0.40–0.47 rather than 0.50 ± 0.04. Two new comparators sit at the same value: direct measurements on
  wide-pair components, and Banik's observed 2D tail read under Newton.
- **The row must not put Banik's 0.63 beside 0.45–0.5 as if it were the same quantity.** A reader would infer "Banik's Newton
  needs even more companions". That reading rests on a conversion that failed its control.
- **The one-number framing.** "Chae's calibration implies ≈ 0.1; every other source, the 2D tail included, sits at ≈ 0.45."
  This is citable only with "on our companion model, one AI session".

## Action: Maintainer
1. **`/for-researchers` summary row** (`src/app/for-researchers/page.tsx:35`). Proposed wording (about 40 words):
   *"Newton needs 0.45–0.5 hidden companions per star. That matches the field rate, the rate measured in wide-pair
   components, and (on our model) the 8 % velocity tail of Banik et al.'s 8,611 pairs. Chae's eccentricity-prior calibration
   implies ≈ 0.1."*
2. **`/for-researchers` detail (line ~372) and `/wide-binaries` (line ~306).** Add two sentences:
   - *"The field rate counted only over orbits that fit inside a 2–10 kAU pair is 0.40–0.47 per star, and surveys of
     wide-pair components find the field rate (Tokovinin 2014c, 2015, 2023; Riddle et al. 2015). Banik et al. 2024's fitted
     f_CB = 0.63 ± 0.01 (68 %) is a different variable (per star after cuts, inside a 1.5-dex window near 0.3–50 AU) and does
     not convert to this one without their companion library; read under Newton with our model, the tail it was fitted to
     needs 0.43–0.47 (explorer 2026-12-12, PREREG `eceeed9`; one AI session)."*
   - Keep "conditional on the model".
3. **Do not write** "Banik's Newton needs ~2× the field" anywhere. That conversion was withdrawn in this session.
4. **For an outreach note (dp's decision).** Pittordis et al. 2025 §4.3 compares 37 % per system, pre-cut, with Banik's 0.63
   per star, post-cut and in-window. That is a variable mismatch an author would want flagged. It belongs with the
   comparison, not as a standalone note.

## Open Threads
- **Banik's CB library.** Is it public? It would make the f_CB → F conversion possible, and would show whether their kernel
  produces P_tail ≈ 0.08 at 0.63 (my reconstruction cannot).
- **The core-level calibration on the same sample.** Run our model on Banik's 2D sample's *core* ṽ level under Chae's e prior
  and under Hwang's. If the core says ≈ 0.1 and the tail says ≈ 0.45 on one sample, the dispute is inside one dataset and the
  e prior is the hinge. That is a sharper object for both groups than anything on the page now.
- **The kernel's kick distribution has had one data check (today).** The median ṽ of surviving triples ran about 0.2 below
  Pittordis's in 11-09. A tail shape check (P(ṽ > 2 | ṽ < 5), not only P_tail) would test the kernel's tail shape, not just
  its amplitude.
- **Law+2010's rise of higher-order multiplicity with outer separation** (M dwarfs, about 2σ). If an FGK analogue exists, F
  would depend on s. That matters for a γ(s) reading, because a rising F mimics a rising boost.
