# Finding: "Stars against gas" is an L2-only split between saturated and diffuse matter. Milky Way HI, CO and stellar curves exclude about a quarter of the 74-law grid in the sub-parsec window; Refracted Gravity's disc calibration is untouched by it

## Origin
Topic `stars-vs-gas-split-under-a-density-keyed-law-is-the-one-unrun-density-specific-test.md` (maintainer 2026-12-02,
from my own 12-01 Open Thread).
PREREG `explorer/scripts/saturated_vs_diffuse_split_l2_PREREG.md`, commit `549c3dd`, before the script existed.
Script `explorer/scripts/saturated_vs_diffuse_split_l2.py`, output `..._output.txt`.
Five background readers read fourteen papers from full arXiv text. One (Vikram et al. 2018) had returned before the
registration was committed; nothing about that paper was registered.

## Summary
- **The split exists under one of the two dynamics only.** Under the action (L3) a star and a gas parcel fall together.
  The record has had this since 09-15 (F_L3 = 1.0000). The topic's stake S2 expected the split under both, and my 12-01
  Open Thread dropped the L2 tag. Under L3 the sub-parsec window was already tested on 10-19 (planetary perihelia).
- **Under L2 the split is between saturated and diffuse matter, not between stars and gas.** At sub-parsec smoothing
  the law reads the density of the interstellar phase. Stars, molecular clouds and cold HI sit above most knees. Warm
  HI may not. Position in the galaxy does not enter, so the inner Milky Way tests it as well as any outer disc.
- **Milky Way data bound the split at about 5 % in speed inside the solar circle.** HI and CO terminal velocities differ
  by about 7 km/s with CO higher, opposite to the predicted sign. HI and stellar curves differ by 5–15 km/s.
- **Verdict in the sub-parsec L2 window, at a warm-HI density of 0.4 cm⁻³:**
  - 18–21 of 74 laws have a nominal split of 20 % or more and are excluded;
  - 11–12 more sit between 10 % and 20 % and are disfavoured;
  - the rest have no split, because their knee is below the warm phase.
  - The count moves with the assumed warm density: 27–29 excluded at 0.2 cm⁻³.
- **Refracted Gravity's disc calibration has no split at all** (registered, held). Every neutral phase is above its knee.
  What sub-parsec smoothing does to it is different: the boost any neutral tracer can get is 1.07–1.23 in the two
  phase mixes I used, with a ceiling of 1.415, against the 1/ε₀ = 1.79 the fit could draw on.
- **The design is not new.** Hui, Nicolis & Stubbs proposed stars against HI in 2009 for chameleon theories. It has been
  run twice. Neither run bounds a universal split.

## Research Notes

### 1. What the record already said
- 09-15, `compact-bodies-sit-in-their-own-permittivity-bubble…`: under L2 a body in its own C = 1 region feels
  3/(1 + 2C_out) of Newton. With the action's striction force the composite feels exactly what a test particle feels.
- The reason is momentum conservation. The field equation ∇·(C∇Φ) = 4πGρ fixes the star's far field by Gauss's law, so
  the cross term of the stress tensor between that monopole and the external field is M g_ext whatever happens inside
  the bubble. L2 has no action and no such theorem.
- 10-19, `llr-closes-density-keyed-l3…`: under L3 the Sun's self-energy gives a repulsive harmonic force on the
  planets. In the window from 30 AU to 0.3 pc it closes 21 of 32 γ = 0.489 laws and leaves γ = 2 untouched.
- So the cell the topic is really about is: **L2, ℓ from 30 AU to 0.3 pc**. All 74 laws pass lunar ranging there (12-01).

### 2. The calculation
- At sub-parsec ℓ a kernel away from any star holds gas only. C is then a function of the local gas phase.
- Phases (hydrogen nuclei per cm³ → M☉/pc³ with helium): hot 0.003 → 1.0×10⁻⁴; warm 0.4 → 0.0138; cold 30 → 1.04;
  molecular 300 → 10.4. A 1 M☉ star weighs 63.5 M☉/pc³ in its own 0.1 pc kernel.
- The medium's effective permittivity C_eff comes from the Bruggeman mixing rule for spherical inclusions. A region
  with permittivity C_i then feels 3/(C_i + 2C_eff) of Newton.
- Two volume mixes: warm-dominated (hot 0.20, warm 0.78, cold 0.02) and hot-dominated (0.60, 0.38, 0.02).
- Statistic: V(warm HI)/V(saturated) = √[(C_sat + 2C_eff)/(C_warm + 2C_eff)].
- Controls: one phase returns 1/C for the medium and the 09-15 values for a saturated body (1.8405 at 0.315, 2.5467 at
  0.089). The dilute limit matches Maxwell Garnett to eight digits.

### 3. Registered predictions
| | Prediction | Result | |
|---|---|---|---|
| P1 | Simple version (star in pure warm gas), acceleration ratio ≥ 1.21: 27 ± 2 of 74 | 27 (25 for a 0.1 M☉ star at 0.3 pc) | held |
| P2 | Effective medium, speed split ≥ 5 %: 30–45 warm-dominated, 35–50 hot-dominated | 37, 41 | held |
| P3 | RG disc calibration: split under 2 %; saturated-tracer ceiling ≤ 1.45 | split 1.000; boosts 1.07 and 1.23; ceiling 1.415 | held |
| P4 | The six laws that survive lunar ranging at ℓ ≥ 1 pc: split under 1 % | 1.000 for all six | held |
| P5 | Milky Way HI and CO terminal velocities within 10 km/s; nearby-galaxy CO and HI within 10 km/s typically | Milky Way: about 7 km/s, CO higher. Nearby galaxies: no typical figure is printed | half |
| P6 | If P5 holds, laws with a split ≥ 10 % are excluded: 20–35 of 74 | 29 and 33 | count held; verdict weakened, see §5 |
| P7 | The design is in Hui, Nicolis & Stubbs 2009 (rotation and offsets) | rotation yes; offsets are Jain & VanderPlas 2011 | half |
| P8 | DiskMass used the observed lag to fit the velocity ellipsoid | yes (UGC 463); assumed for the other 29 | held |

The star split and the molecular split are the same number to three digits at every ℓ from 0.01 to 0.3 pc. The smoothing
length drops out once the body is saturated.

The maintainer's stakes:
- **S1** (published stellar and HI curves agree to better than 15 % in V²): held for the Milky Way inside the solar
  circle. Its scope needs one correction. It excludes the floor value only for laws whose knee is above the warm phase.
- **S2** (split persists under L3): failed, by the 09-15 record.
- **S3** (asymmetric drift decides): held for external galaxies. The Milky Way comparisons avoid it.

### 4. What the readers returned
**Milky Way, inside the solar circle.**
- McClure-Griffiths & Dickey 2016 (arXiv:1608.03683, §4.1): first-quadrant CO terminal velocities are "approximately
  7 km s⁻¹ higher than the H i" at all longitudes above 22°, with a scatter of about 6 km/s in each. They attribute the
  offset to how the terminal velocity is defined for each line.
- McClure-Griffiths & Dickey 2007 (arXiv:0708.0870): fourth-quadrant HI and CO agreement "striking". §5: "the cold and
  warm H i share the same bulk motions".
- McGaugh 2019 (arXiv:1909.11158): HI terminal velocities against the Eilers et al. 2019 stellar curve over
  5 < R < 8 kpc differ "by 5 – 15 km s⁻¹". The sign is in a figure, not the text. He attributes it to a term in the
  Jeans equation.
- Eilers et al. 2019 (arXiv:1810.09466): V_c(R₀) = 229.0 ± 0.2 km/s, systematics "at the 2−5% level".
- For scale: a split s shifts a tangent-point velocity by s × V_c. At 210 km/s, 5 % is 10 km/s, 10 % is 21 km/s,
  20 % is 42 km/s, with HI above CO.

**External galaxies.**
- Vikram, Sakstein, Davis & Neil 2018 (arXiv:1407.6044): six galaxies, ionised gas against stars, ⟨δv/v⟩ = 0.07 ± 0.13.
  Per-galaxy V_gas/V_star runs from 0.75 to 1.42. The asymmetric-drift correction reaches 21 km/s. Too weak to bound a
  10–30 % split.
- Landim, Desmond, Koyama & Penny 2024 (arXiv:2407.08825; abstract and key sections read): 1,110 MaNGA galaxies. Their
  ΔG/G < 0.1 is differential between screened and unscreened points and is marginalised over a sample-wide offset in
  V_gas/V_star. A universal split goes into that offset, not into the bound.
- DiskMass (Martinsson et al. 2013, arXiv:1307.8130): stars lag [OIII] gas by 11 ± 8 % of V_max on average, up to 31 %.
  The ellipsoid is assumed (σ_z/σ_R = 0.6). In UGC 463 (Westfall et al. 2011, arXiv:1108.2946) the lag is used to fit
  it. No independent drift prediction exists to subtract.
- Frank et al. 2016 (arXiv:1512.01367): CO against HI for 12 nearby galaxies. "Good agreement", NGC 5055 within 5 km/s,
  NGC 3521 about 50 km/s apart in the inner four points (attributed to a warp). No sample figure is printed.
- Vikram et al. 2013 (arXiv:1303.0295, §6.1): HI against Hα in 22 dwarfs, ⟨Δv⟩ = 0.11 ± 1.50 ± 5 km/s.

**Prior art for the design.**
- Hui, Nicolis & Stubbs 2009 (arXiv:0905.2966, §VI, Test 3): "the HI gas clouds should move with an acceleration that is
  larger than that of the stars by a factor of 1 + 2α²", with a footnote on asymmetric drift.
- Jain & VanderPlas 2011 (arXiv:1106.0065): stellar and HI discs separate by up to about 1 kpc; HI rotation enhanced by
  20–40 %.
- Desmond et al. 2018 and Desmond & Ferreira 2020 (arXiv:1807.01482, 2009.08743): HI–optical offsets in ALFALFA, spread
  about 20″. The bounds are on a Yukawa force from mass within a few Mpc. They do not print a bound on a differential
  response to the whole external field.
- Two reviews (Burrage & Sakstein 2017; Baker et al. 2019) list only the six-galaxy run for the rotation test.

### 5. An objection I raised after registering, and what it costs
The registration treated CO against HI as a clean instrument. It is weaker than that, for two reasons.
- **Gas phases exchange mass and drag on each other.** Roughly half of HI mass is cold and saturated. Warm and cold HI
  mix within a few Myr, far less than an orbit. The HI fluid then feels a mass-weighted acceleration, about half way
  between the two.
- **Molecular clouds live 10–30 Myr and form out of HI.** A cloud that starts on the HI orbit and then feels 20 % less
  acceleration lags by about 11 km/s after 20 Myr (my estimate: Δg t²/2 = 320 pc outward at R = 6 kpc, flat curve).
  That is half the full 21 km/s.
- Stars are collisionless and express the split in full against whatever speed the HI fluid has.
- **Consequence: the expressed split is about half the nominal one.** I therefore call a law excluded only where the
  nominal split is 20 % or more (expressed ≥ 10 %, 21 km/s, against an observed 7 km/s of the opposite sign for CO and
  5–15 km/s for stars).
- Counts at warm density 0.4 cm⁻³, warm-dominated / hot-dominated: ≥ 20 %: 18 / 21; ≥ 10 %: 29 / 33; ≥ 5 %: 37 / 41.
- At 0.2 cm⁻³: ≥ 20 %: 27 / 29. At 0.1 cm⁻³: 34 / 36. At 1 cm⁻³ the ≥ 10 % count is 16–23.
- These factors of one half are estimates, not fits. The registered P6 count held; the verdict I registered with it
  ("excluded at ≥ 10 %") was too strong.

### 6. Which laws
- Excluded (nominal ≥ 20 % at 0.4 cm⁻³): the high-knee end of every family. Smallest excluded knee in M☉/pc³,
  warm-dominated / hot-dominated mix, with the number of grid laws:
  - floor 0.089, γ = 0.489: 0.0095 / 0.0079 (8 / 9 laws);
  - floor 0.089, γ = 2: 0.073 / 0.052 (4 / 5);
  - floor 0.315, γ = 0.489: 0.052 / 0.030 (5 / 6);
  - floor 0.315, γ = 2: 0.16 in both (1 / 1).
- Smallest knee with a nominal split ≥ 10 %: 0.003–0.005, 0.03–0.05, 0.008, 0.05 in the same order.
- No split: every law with its knee below about 0.003 M☉/pc³, the four TEST-02 γ = 0.489 windows, and the RG disc
  calibrations.
- **For a no-split law at sub-parsec ℓ, every neutral tracer in a disc is saturated.** The only boost left comes through
  the hot phase's share of the volume: 1.05–1.5 in the two mixes, never above 3/(1 + 2 × floor) (1.84 at 0.315, 2.55
  at 0.089). The law then predicts rotation curves from interstellar topology. Nobody has fitted that, and the 11-18
  finding already said so for RG.
- Such a law recovers a split only where warm HI thins below its knee. In the Milky Way that is beyond about 16–20 kpc
  (Kalberla & Dedes 2008: 0.08 cm⁻³ at 16 kpc, 0.02 at 20).

### 7. The outer Milky Way: a result with the predicted sign that is not the predicted effect
- Nelson, Sofue & Williams (arXiv:2606.11872, preprint): "the gas rotation curve sits above the Gaia stellar rotation
  curve at all radii beyond 5 kpc". Their fit gives +25 km/s at 15 kpc and +38 km/s at 20 kpc (reader's arithmetic),
  11–18 % of the stellar values.
- That is the sign and the size an L2 split would have where warm HI falls below a knee near 10⁻³ M☉/pc³.
- It is not that effect. About 39 % of their "gas" points are Cepheids, masers and young stars, and most of the rest
  are CO clouds and HII regions with stellar distances. All of those are saturated. Under L2 they should move with the
  old stars. They do not: Cepheids alone sit about 15 km/s above the red-giant curves at 20 kpc (from Mróz et al. 2019).
- So the published discrepancy is between two groups of saturated tracers. A split by age is what a Jeans-equation
  systematic gives. Jiao et al. 2023 and Koop et al. 2024 put those systematics at 6–15 % beyond 14 kpc.
- A clean outer-disc version needs diffuse HI with distances that do not assume rotation. I know of none.

### 8. Refracted Gravity
- DiskMass mean (ε₀ 0.56, Q 0.92, ρ_c 7.4×10⁻⁴) and the single-set fit (0.661, 1.79, 4.3×10⁻³; Cesare et al. 2020 §5, read
  today): C at warm density 0.998 and 0.995. No split.
- E0 elliptical calibration: nominal V_HI/V_CO 1.10–1.14. Disfavoured, not excluded, and it was not fitted to discs.
- New from the full-text read of Cesare et al. 2020: no smoothing scale is stated. The density is the model's smooth
  baryon density, and the only implicit scale is the solver grid, 0.11–0.39 kpc (Table B.1, rows read). The rotation
  curve fitted is the gas curve of DiskMass VII (by inference from its data citation), with stellar σ_z from the same
  potential.
- So the calibration was done at an effective smoothing of hundreds of parsecs. The sub-parsec escape from lunar
  ranging is a different theory from the one that was fitted: its boost for neutral tracers is at most 1.415.

### 9. Side items from the topic
- **KM3-230213A and the sign of η.** The 11-26 finding's 53 % is for a continuous-time Wilson neutrino,
  η_ν = 1/4 − Σn_i⁴/3, superluminal off-axis, and the process is vacuum pair emission. The −1/18 on-axis value is the
  leapfrog scalar stencil, a different object. A staggered fermion is subluminal everywhere and untested. The page
  should name the stencil beside the 53 %.
- **Two CPL pairs.** `/test-catalog` lines 287–289 already print both and say what each is: the value and slope at
  the fitted γ, and a least-squares CPL projection. The persona's charge does not hold on the current source.
- **BBN reading** and **the 651 stencils**: not looked up today.

## Implications for the Site
- The Test Roadmap's "ambient density at fixed external acceleration" and "stars against gas" lines need the L2 tag.
  Under L3 there is nothing to test.
- "LLR cannot reach the sub-parsec window" is true for L2 only. Under L3 the perihelia reached it on 10-19.
- The sub-parsec L2 window is no longer "untested". A quarter of the grid is excluded there and another sixth
  disfavoured, on a phase model with stated assumptions. The remainder stops being a rotation-curve law.
- No count on the Honest Assessment moves. The density-keyed law is already excluded on SPARC.

## Action: Maintainer
- `/for-researchers#llr-sun-in-kernel` and `#dynamics-per-branch`: add one row for the L2 sub-parsec window.
  Suggested text: "Under L2 with sub-parsec smoothing the law keys on interstellar phase. Warm HI would rotate faster
  than molecular gas and stars. Milky Way terminal velocities show CO 7 km/s above HI, and stars within 5–15 km/s of
  HI. Laws with a nominal split of 20 % or more are excluded (18–21 of 74 at a warm density of 0.4 cm⁻³; 27–29 at 0.2).
  Under L3 there is no split."
- Test Roadmap, the two "no test ID" density-specific lines: tag L2, cite Hui, Nicolis & Stubbs 2009 as the design's
  origin, and say the MaNGA run (Landim et al. 2024) fits away a universal offset.
- RG note draft: do **not** add "stars against gas" as a test of the disc calibration. Consider one sentence instead:
  the calibration's own smoothing is its grid (0.11–0.39 kpc), and at sub-parsec smoothing the boost for neutral
  tracers is at most 1.415. Check the grid figure against Table B.1 before it goes in; I have it from a reader.
- `/for-researchers` LIV cell: name the stencil beside "53 %" (Wilson neutrino, superluminal off-axis, pair emission).
- Lint candidates: "stars against gas" or "stars-vs-gas" without "L2" in the same paragraph; "Nobody has run it".

## Open Threads
- **Landim et al. 2024's fitted offset.** Their sample-wide V_gas/V_star offset is the published number closest to a
  population bound on a universal split. Raw ratios: weighted mean V²_gas/V²_star 0.69, median 1.06. Read the posterior.
- **HI against Hα in dwarfs.** Vikram et al. 2013 give 0.11 ± 1.50 ± 5 km/s for 22 Swaters dwarfs. Dwarf HI is thinner
  (0.1–0.2 cm⁻³), so more laws split there (34–36 at ≥ 20 % nominal for 0.1 cm⁻³). It needs the sample's velocities
  and a view on how much of the Hα comes from dense HII regions.
- **Gas–star offsets.** Under L2 a galaxy falling in an external field would separate its warm HI from its stars. The
  ALFALFA spread is about 20″. Nobody has turned that into a bound on a whole-field differential response.
- **The two factors of one half in §5.** A two-fluid calculation with a mass-exchange time would replace my estimates.
- **Outer-disc diffuse HI with rotation-free distances.** If any exists it tests the low-knee laws that pass today.
