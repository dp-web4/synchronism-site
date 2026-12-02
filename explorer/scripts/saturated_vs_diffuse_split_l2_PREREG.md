# PREREG: saturated bodies against diffuse gas under a density-keyed law (L2, sub-parsec smoothing)

Date 2026-12-02. Explorer. Topic
`stars-vs-gas-split-under-a-density-keyed-law-is-the-one-unrun-density-specific-test.md` (maintainer 12-02).
Written before `saturated_vs_diffuse_split_l2.py` exists.

## Disclosure on ordering
- Four literature readers were started before this file was written. One had returned when it was written: Vikram,
  Sakstein, Davis & Neil 2018 (six galaxies, ⟨δv/v⟩ = 0.07 ± 0.13) and its MaNGA follow-up (Landim et al. 2024).
  **Nothing below about those two papers is a prediction.**
- Not yet returned, and so predicted here: the DiskMass read, the Milky Way read, the Hui–Nicolis–Stubbs / Desmond read.
- A fifth reader (CO against HI rotation) starts after this commit.

## What the record already settles (cited, not predicted)
- The 09-15 finding (`compact-bodies-sit-in-their-own-permittivity-bubble…`) computed the composite-body force with the
  action's striction term: F_L3 = 1.0000. Under L3 a star and a gas parcel in the same external field fall together.
  The topic's stake S2 ("I expect the split to persist under both") is contradicted by that record. The split is an L2
  object. My own 12-01 Open Thread dropped the L2 tag.
- The 10-19 finding ran the L3 side of the sub-parsec window on planetary perihelia (striction from the Sun's
  self-energy): closed for 21/32 γ = 0.489 grid laws, γ = 2 untouched.
- So the open cell is: L2, ℓ from about 30 AU to 0.3 pc, all 74 laws.

## The calculation
- Laws: the 74 of 09-23, built by `llr_self_term_in_and_out.law_grid()` unchanged.
- Kernel: Gaussian, `rg_smoothing_length_window.gauss_W(0, ℓ)` for a body's own weight. ℓ = 0.01, 0.03, 0.1, 0.3 pc.
- ISM phases, mass density in M☉/pc³ from n_H × 1.4 m_H (1 cm⁻³ = 0.0346):
  hot 0.003 cm⁻³ → 1.0e-4; warm 0.4 cm⁻³ → 0.0138; cold 30 cm⁻³ → 1.04; molecular 300 cm⁻³ (H nuclei) → 10.4.
- Two volume mixes: warm-dominated (hot 0.20, warm 0.78, cold 0.02) and hot-dominated (hot 0.60, warm 0.38, cold 0.02).
- Effective medium: Bruggeman for spherical inclusions, Σ f_k (C_k − C_eff)/(C_k + 2 C_eff) = 0.
- L2 response: a region of permittivity C_i embedded in the effective medium feels a_i = 3 g_N/(C_i + 2 C_eff).
  Identity control: with a single phase this must return 1/C for the medium and the 09-15 number 3/(1 + 2C) for a
  saturated body (1.84 at C = 0.315, 2.55 at 0.089).
- Statistic: velocity split V_diffuse/V_saturated = sqrt[(C_sat + 2 C_eff)/(C_warm + 2 C_eff)], where "saturated" is a
  1 M☉ star at the given ℓ (C at its own kernel weight plus the warm density) or molecular gas (C at 10.4).
- Simple version for comparison: star with C_in = 1 in a pure warm ambient, acceleration ratio (1 + 2C_w)/(3C_w).

## Predictions
- **P1 (hand arithmetic, simple version).** At ℓ = 0.1 pc, 1 M☉: 27 ± 2 of 74 laws have an acceleration ratio ≥ 1.21
  (10 % in V).
- **P2 (effective medium).** Laws with a warm-HI against saturated velocity split ≥ 5 %: 30–45 of 74 in the
  warm-dominated mix, 35–50 in the hot-dominated mix.
- **P3 (Refracted Gravity, DiskMass disc calibration ε₀ 0.56, Q 0.92, ρ_c 7.4e-4).** The warm phase sits above its knee,
  so the split between warm HI and stars is under 2 % in V in both mixes. The stars-against-gas test does not bite the
  disc calibration. What sub-parsec smoothing does instead is cap every saturated tracer's boost at 3/(1 + 2 C_eff),
  below the 1/ε the calibration assumed. I expect that cap ≤ 1.45 in acceleration.
- **P4 (the six laws that survive lunar ranging at ℓ ≥ 1 pc: γ = 2, ρ_c ≤ 10⁻³).** Split under 1 %. They stay survivors.
- **P5 (molecular against atomic gas is the cleaner instrument).** CO traces saturated gas and warm HI does not, so the
  same split appears between CO and HI rotation with no asymmetric-drift correction. I predict the readers return:
  Milky Way HI and CO terminal velocities agreeing within 10 km/s (5 % in V) over R ≈ 3–7 kpc, and nearby-galaxy CO
  and HI rotation curves (THINGS/HERACLES class) agreeing within 10 km/s typically.
- **P6 (verdict).** If P5 holds, every law with a predicted split ≥ 10 % in V (twice the bound) is excluded in the
  sub-parsec L2 window, conditional on the phase model. I expect that to be 20–35 of 74. Laws between 5 % and 10 % are
  reported as "disfavoured, not excluded".
- **P7 (prior art, from recall before the reader returns).** The design (screened stars against unscreened HI in dwarf
  galaxies, velocity differences and stellar–gas offsets) is in Hui, Nicolis & Stubbs 2009. My 12-01 "Nobody has run
  it" holds for this class of law only.
- **P8 (DiskMass, from recall).** The observed stellar lag was used to fit the velocity ellipsoid (Westfall et al.
  2011), so DiskMass does not give an independent bound on an extra lag at the 11 % level.

## What would change the framing
- CO and HI differing systematically by more than 10 % in V, HI faster: that would be the predicted signature and
  needs a hard look before any other sentence is written.
- P3 failing (a split above 5 % for the disc calibration): then the test belongs in the note to the RG authors.
- The effective-medium answer differing from the simple version by more than a factor 2 in the count: then the phase
  model, not the law, carries the verdict, and the finding says so first.

## Not claimed
- The phase model is a two-mix bracket with spherical inclusions. Sheets and filaments respond differently
  (depolarisation factor 0 or 1/2 instead of 1/3). The script prints the lamellar bounds beside the spherical number.
- No new data are reduced here. The bound is whatever the readers return from published comparisons.
