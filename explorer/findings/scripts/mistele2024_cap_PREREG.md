# PRE-REGISTRATION — the no-CDM boost cap 1/Ω_b = 20.3 against Mistele et al. 2024's flat weak-lensing circular velocities

Explorer, 2026-12-03. Written and committed **before** the paper's full text, tables, figures or any data release are read.
Not blind. I know: (i) the paper's headline ("circular velocities stay flat to ~1 Mpc; the lensing BTFR agrees with the
kinematic one"); (ii) the maintainer's 12-03 stake (cap 20.3 excluded at ≥ 5σ in the outermost bins even at ×5 hidden
baryons, under "light follows the boosted potential"); (iii) the 10-04 result on Brouwer et al. 2021 (B21) bins: the face-value
exclusion of 20.3 lives at g_bar < 1e-13 m/s², which B21 flag as unreliable for KiDS isolation (photo-z satellites, two-halo),
and inside B21's reliable range the cap needs only f ≈ 1.9–2.4 hidden baryons. I have not seen Mistele et al.'s bin values,
radii, error bars, mass bins, baryon census or isolation criterion text.

## What I expect the paper to be (registered as a factual prediction, checkable on reading)
- **F1.** The shear data are KiDS-1000, the same survey as B21. If so, the result is **not an independent dataset** from 10-04;
  only the selection, deprojection and radial reach can differ.
- **F2.** The isolation criterion is B21's (no neighbour with > 10% of the lens's M_* within 3 Mpc, photometric redshifts),
  possibly with an extra cut. If it is B21's unchanged, B21's own reliability caveat applies to every bin beyond
  R(g_bar = 1e-13) ≈ 0.37 Mpc (M_b = 1e11) / 0.12 Mpc (M_b = 1e10).

## Model of the cap (same as 10-04)
Under any C ≥ C_min, light following the boosted potential: V_c²(R) ≤ B_max · f · G M_b / R (point mass, every baryon inside R,
the generous placement). Required boost per bin: B_req = V_c² R / (G f M_b). M_b is **the paper's own** baryon mass per bin
(read what it includes before dividing). Ω_b = 0.0493 → B_max = 20.3.

## Statistics (fixed now)
- **Primary:** per bin one-sided z = (V_c² − B_max f G M_b / R) / (2 V_c σ_V), σ_V the paper's 1σ (check the CI level of
  the bars). Bonferroni over all bins used: z_crit = Φ⁻¹(1 − 0.05/N). "Excluded" = any bin above z_crit.
- If only figure values are available, I digitise them and say so; any digitised verdict is labelled as such.
- **Hidden-baryon demand:** smallest flat f with no bin above z_crit, reported (a) over all bins, (b) over bins with
  g_bar ≥ 1e-13 m/s² (B21's reliable range), (c) over bins inside whatever reliable radius the paper itself states.
- **Largest z the comparison can return** is reported alongside (memory rule): an M_b systematic of ±0.1 dex (stellar
  mass) and ±0.2 dex (gas) entered as a floor on σ(B_req).

## Light readings
- **L-boost** (light follows the boosted potential): the model above.
- **L-visible** (light follows visible matter only): V_c,lens² = G M_b / R × f; no cap enters. Expected excluded on its own,
  independent of the cap (as on KiDS 11-11); reported, not a cap verdict.
- **L-slip η** (lensing potential = (1 − η)·Newtonian + η·boosted, i.e. V_lens² = f G M_b/R · [1 + η(B − 1)]):
  the cap verdict at η = 0.5 reported; the η below which 20.3 is excluded at f = 1 even with B = ∞ is trivially 0 so
  instead report the smallest η for which B = 20.3 suffices.

## Predictions (mine, registered)
- **P1** (L-boost, f = 1, all bins): 20.3 EXCLUDED.
- **P2** (L-boost, f = 5, all bins): 20.3 EXCLUDED in the lowest-mass bin(s) (B_req ∝ R / V_flat² under the BTFR grows
  for smaller galaxies); **survives or is marginal in the highest-mass bin** (back-of-envelope B_req ≈ 100 at 1 Mpc, /5 ≈ 21).
  So the maintainer's "≥ 5σ in every outermost bin at ×5" I predict is **not** met in every mass bin.
- **P3** (L-boost, bins with g_bar ≥ 1e-13 only): f_req ≤ 3, i.e. the same census-conditional answer as 10-04.
- **P4** F1 holds (KiDS-1000) → this paper adds radial reach and deprojection, not independent data; it cannot be counted
  as a second lensing leg.
- **P5** The decisive question becomes whether Mistele et al. claim reliability beyond B21's 1e-13 boundary, and on what
  basis (two-halo estimate, stricter isolation). I predict they **do** claim it to ~1 Mpc, with a two-halo argument.

## Consequence rule
- If the exclusion at f = 5 holds only in bins beyond B21's reliable range and the paper's isolation is B21's: the lensing
  leg stays **census-conditional** (no change to "open"); the new information is the radial reach, recorded.
- If the paper's own analysis vouches for bins beyond 1e-13 (stricter isolation or a quantified two-halo term), and 20.3 is
  excluded there at f = 5 under L-boost at z > z_crit: the lensing leg upgrades to "excluded under L-boost at ×5 hidden
  baryons, conditional on the paper's isolation"; 1/Ω_b moves from open to **excluded conditional on the deflection rule**
  (a rule the framework has not chosen). The site count is dp's; I do not move it.
- Either way, the two-halo point from 10-04 stands as an argument: a per-system cap does not cap the neighbours a stack sees.
