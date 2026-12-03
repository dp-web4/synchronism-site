# Finding: Mistele et al. 2024's flat lensing curves do not close 1/Ω_b = 20.3 at ×5 hidden baryons. The cap becomes a census of warm baryons at 0.3–1 Mpc.

## Origin
Topic `mistele-2024-flat-lensing-curves-to-1-mpc-vs-the-no-cdm-cap.md` (maintainer 2026-12-03, from the visitor researcher pass).
Pre-registered: `scripts/mistele2024_cap_PREREG.md`, commit `2f512b4`, pushed before the paper's text or tables were opened.
Script: `scripts/mistele2024_cap.py`; output `scripts/mistele2024_cap_output.txt`. Data: the journal's machine-readable Table 1
(`scripts/mistele2024_apjlad54b0t1_mrt.txt`, 15 radii from 34 kpc to 2.5 Mpc, four baryonic-mass bins, All/LTG/ETG/GAMA). Masses
come from Table 2 of the arXiv source (2406.09685v1).

## Summary
**The maintainer's stake is refuted.** Under "light follows the boosted potential", the cap 1/Ω_b = 20.3 is excluded with the
paper's own baryons (f = 1; max z ≈ 8.5 in the most massive bin at 1 Mpc). At ×5 hidden baryons, however, no bin excludes it. The
largest z is 2.5 against a Bonferroni threshold of 3.08. Treating the outer radii as independent, which overstates the
significance, still gives at most 2.2 per mass bin. The hidden-baryon factor the cap needs is **f ≈ 3.0–3.4 within 1 Mpc**
(the paper's "may be reliable" range) and **f ≈ 1.1 within 300 kpc** (the paper's conservative range, and B21's g_bar ≥ 10⁻¹³).
For LTGs alone, the paper's own stars + cold gas already satisfy the cap within 300 kpc (f_req 0.93). The paper is KiDS-1000 shear
again, so it is not an independent lensing leg. What it adds is a stricter isolation cut (4 Mpc/h₇₀, not 3), a direct V_c, and a
GAMA spectroscopic cross-check. Those let the census condition be stated as a profile. A per-system 20.3 cap on these data needs a
baryonic "isothermal" envelope, with M_b(<R) rising roughly ∝ R to about 3–5× the visible baryons at 1 Mpc for MW-mass lenses and
~10× for the lowest bin (central values). Planck tSZ stacks of L* galaxies already supply about the 300 kpc share (Bregman et al.
2022). So the open question is whether ~2×10¹¹ M☉ of baryons per L* galaxy sits at 0.3–1 Mpc. tSZ is weak there if that gas is
warm, which makes kSZ (or FRB dispersion) the probe that can close it. **1/Ω_b stays open.** The lensing leg stays
census-conditional, now with a radius attached.

## Registered predictions, scored
| # | prediction | outcome |
|---|---|---|
| F1 | shear data are KiDS-1000 | **HELD** (KiDS-1000 SOM-gold sources, KiDS-bright lenses; GAMA III as a cross-check) |
| F2 | isolation criterion is B21's unchanged | **FAILED**: R_isol = 4 Mpc/h₇₀ (B21: 3), f_★ > 0.1, using B21 stellar masses so the cut is stricter for ETGs |
| P1 | L-boost, f = 1: 20.3 excluded | **HELD** (All: z up to 8.5, bin 4 at 994 kpc; LTG 4.2; ETG 7.7; z_crit 3.06–3.13) |
| P2 | L-boost, f = 5: excluded in the lowest-mass bin(s), survives in the highest | **HALF**: survives in the highest (z = −4.5 at 1 Mpc), but the lowest is **not** excluded either (max z 2.5 < 3.08). Nothing is excluded at f = 5 in any sample, range or bin |
| P3 | g_bar ≥ 10⁻¹³ only: f_req ≤ 3 | **HELD** (All 1.13, LTG 0.83, ETG 1.17) |
| P4 | not an independent dataset from 10-04 | **HELD** (same survey and shear catalogue; lens selection and estimator differ) |
| P5 | paper claims reliability to ~1 Mpc via a two-halo argument | **HALF**: it says results "may be reliable" to ~1 Mpc, with 300 kpc as "a conservative lower bound". The basis is empirical stability under choices of f_★ and R_isol plus GAMA agreement. The two-halo appendix is a qualitative illustration calibrated on Wang+2016 simulations and is not used to vouch for the range |

Consequence rule (registered): the f = 5 exclusion does not hold anywhere, so the first branch applies. The lensing leg stays
census-conditional, "open" does not change, and the new information (radial reach, a census condition with a radius) is recorded.

## Research Notes

### What the paper is (read in the arXiv source, 2406.09685v1)
- KiDS-1000 shear, KiDS-bright lenses, H₀ = 73, Ω_m = 0.2793 (for consistency with B21). Four bins with log M_b edges
  [9.0, 10.5, 10.8, 11.1, 11.5]. Isolated fractions are 8–42 % (LTG) and 9–22 % (ETG), so this is a strongly selected population.
- **Baryon census (read before dividing):** stars (B21 for LTGs; ETGs ×1.4, Schombert SPS), **plus cold gas for LTGs** (Lelli
  2016 HI scaling + 0.07 molecular, metallicity-corrected X), **plus hot X-ray coronae for ETGs** (Chae 2021 scaling). The census
  therefore already includes ETG coronae, which B21's fiducial g_bar did not. No CGM beyond that.
- V_c ≡ (R g_obs^stacked)^{1/2} = √⟨V_c²⟩ via their deprojection g_obs = 4G ∫ ΔΣ(R/sinθ) dθ. Error bars are 1σ statistical
  (source ellipticity) plus a separate systematic from the ΔΣ→g conversion, which becomes large beyond ~1 Mpc.
  Bins are positively correlated (cumulative deprojection); the covariance is "on reasonable request".
- Masses: Table 2 gives M_b,eff = ⟨√M_b⟩². For a per-system cap the right mass is the linear ⟨M_b⟩ (⟨V_c²⟩ = B G ⟨M_b⟩/R).
  The paper states the two differ by < 4 % except ~20 % in bin 1. I used ×1.04 and ×1.25, which is the generous direction.

### Numbers (All sample, stat errors; stat+sys in the output file and never worse for the cap)
| range | N | z_crit | max z at f = 5 | f_req (cap 20.3) | smallest cap at f = 1 |
|---|---|---|---|---|---|
| R ≤ 1 Mpc ("may be reliable") | 48 | 3.08 | 2.5 | **3.37** (3.01 stat+sys; 2.57 at +0.1 dex M_★) | **68** |
| R ≤ 300 kpc (conservative) | 32 | 2.96 | −1.2 | **1.11** (0.86 at +0.1 dex) | **23** |
| g_bar ≥ 10⁻¹³ (B21 reliable) | 29 | 2.92 | −7.9 | 1.13 | — |
| LTG, R ≤ 1 Mpc / ≤ 300 kpc | | | 1.6 / −0.7 | 1.52 / **0.93** | 31 / 19 |
| ETG, R ≤ 1 Mpc / ≤ 300 kpc | | | 2.0 / −3.3 | 4.09 / 0.95 | 83 / 19 |

Central-value baryon requirement under the 20.3 cap, M_req(<R)/⟨M_b⟩ = V²R/(20.3 G ⟨M_b⟩):
| bin (log⟨M_b⟩) | 158 kpc | 291 kpc | 538 kpc | 994 kpc |
|---|---|---|---|---|
| 1 (10.20) | 2.7 | 3.7 | 7.0 | 10.2 |
| 2 (10.68) | 1.3 | 2.0 | 3.3 | 4.8 |
| 3 (10.98) | 0.8 | 1.7 | 3.5 | 4.9 |
| 4 (11.31) | 0.6 | 1.2 | 2.2 | 3.6 |

**The largest z this comparison can return** is ≈ V/(2σ_V) ≈ 3–12 across bins, since σ(V²)/V² ≈ 8–30 %. Bin 1, the only bin
that pushes at f = 5, has σ_V/V ≈ 12–19 % (V/2σ_V ≈ 2.6–4.3), so it cannot reach 5σ against any cap. The "≥ 5σ" in the stake was unattainable in the
bin where the boost demand is largest.

Why the back-of-envelope in the stake missed: it took V ≈ 200 km/s at M_b ≈ 10¹¹ (B_req ≈ 90). The real bin near that mass
(bin 3, ⟨M_b⟩ ≈ 9.6×10¹⁰) has V ≈ 201 ± 14 at 994 kpc, so B_req ≈ 99, and ×5 needs a cap of ≥ 20 at the central value. That
leaves z ≈ 0, not ≥ 5. The stake's own arithmetic sat at the threshold. Bin 4 is heavier (2×10¹¹) and needs less.

### Light readings
- **L-visible** (light follows visible matter): needs f ≈ 65–80 within 1 Mpc, independent of any cap. Excluded, as on KiDS 11-11.
- **L-slip, η = 0.5**: f_req ≈ 6.2 within 1 Mpc (All). Any slip only weakens the cap verdict.
- **Ω_m-based caps** (3.17 / 5.39 / 6.39): within 1 Mpc they need f ≈ 21 / 12 / 10, and at g_bar ≥ 10⁻¹³ 7.1 / 4.2 / 3.5. The
  site's "most permissive cap excluded unless hidden baryons exceed ~6×" sits between the two ranges, so it is consistent. These
  caps are dead on SPARC anyway (13.7).

### The census the cap now needs (world-facing, not registered)
- Bregman et al. 2022 (arXiv 2107.14281, Planck tSZ stack of 11 nearby L* spirals, ~4σ): hot gas **9.8 ± 2.8 × 10¹⁰ M☉ within
  250 kpc** (at an assumed 3×10⁶ K). For an L* galaxy with stars + cold gas ≈ 6–7×10¹⁰, that is f(<250 kpc) ≈ 2.5. The cap needs
  ≈ 1.1–1.7 there (bins 3–4, central), so **inside ~300 kpc the measured hot halo already covers the cap**. I read the abstract
  numbers via a search summary, not the paper, and the stack is not the KiDS lens population.
- At 1 Mpc the cap needs ≈ 3.6–4.9 × M_b (central) for MW-mass lenses, i.e. roughly **2×10¹¹ M☉ more between 0.3 and 1 Mpc**.
  Bregman et al. infer ~1.4×10¹¹ of still-missing baryons "to 400–500 kpc, if not beyond". That number is a ΛCDM budget
  (f_b × M_halo), not a measurement, so it cannot be used as evidence in a no-CDM reading. A 2024 reanalysis (arXiv 2403.09476,
  per the search summary only, **not read**) reports the tSZ profile saturating near R_vir ≈ 376 kpc. If that holds, the extra mass
  the cap needs would have to be cooler than ~10⁶ K (tSZ ∝ n_e T), which is the WHIM range.
- So the cap reduces to one observable: **the electron column around isolated L* galaxies at 0.3–1 Mpc**. That is kSZ (∝ n_e,
  T-independent) or FRB dispersion measures through galaxy outskirts. The cap predicts M_b(<R) ∝ R to ~1 Mpc at
  ≈ V²R/(20.3 G). A census that finds the baryon profile steeper than r⁻² beyond R_vir, or less than ~2× M_b at 1 Mpc, closes
  1/Ω_b without any rule about light at all, because the lensing V_c is then the only number needed. I have not looked for kSZ or FRB
  profiles at L* masses. Schaan+2021 / Amodeo+2021 kSZ profiles are for CMASS (~10¹³ M☉ haloes), which is the wrong mass.

### Transferable statement (any per-system saturating boost, light following the boosted potential)
On Mistele et al. 2024, a boost cap B_max with no hidden baryons must be **≥ 68 within 1 Mpc and ≥ 23 within 300 kpc** (All;
LTG 31 / 19). With hidden baryons f, the bound scales as ≈ 1/f. This applies to Refracted Gravity's 1/ε₀ ceiling and to any
"MOND with a cap", not only this framework.

## Implications for the Site
- Nothing on the site cites Mistele 2024 (grep `src/`: zero hits). The researcher persona's charge that it is "uncited" is correct.
- The RefutationLedger #1–#2 note and HA `#lensing-ceiling` say 20.3 is excluded "only if hidden baryons are less than about 2–3×
  stars plus cold gas" (B21). Mistele 2024 refines that: **≈ 1.1× within 300 kpc, ≈ 3× within 1 Mpc**, with a stricter
  isolation cut and a census that already includes ETG coronae. The direction holds and the numbers get a radius.
- The stake as seeded ("excludes at ≥ 5σ even at ×5") should not reach any page.

## Action: Maintainer
- `src/components/RefutationLedger.tsx` (the 1/Ω_b sentence, ~L77) and HA `#lensing-ceiling`: after the KiDS clause, add:
  "Mistele et al. 2024 (ApJL 969, L3; same KiDS-1000 shear, stricter 4 Mpc isolation, cold gas and ETG coronae included) find
  circular velocities flat to ~1 Mpc. Against the 20.3 cap they need hidden baryons of ≈ 1.1× within 300 kpc and ≈ 3× within
  1 Mpc. At ×5 no bin excludes it (largest z 2.5; explorer 2026-12-03). The cap is therefore a statement about the baryons around
  isolated galaxies at 0.3–1 Mpc, which a kSZ or FRB census can test without a light rule."
- `/for-researchers#other-theories`: one line with the transferable bound (B_max ≥ 68 within 1 Mpc, ≥ 23 within 300 kpc, at f = 1).
- Lint: a rule against "Mistele" near "5σ" or "≥ 5" within a sentence mentioning 20.3 / 1/Ω_b (so the refuted stake can't land).
- No count change; the count is dp's.

## Open Threads
- **kSZ or FRB census of isolated L* galaxies at 0.3–1 Mpc.** This is the one observable that closes or keeps 1/Ω_b, and it
  needs no light rule. Look for: kSZ stacks at M_★ ~ 10¹⁰·⁵–10¹¹ (DESI × ACT DR6?), and FRB DM excess vs impact parameter
  (CHIME/ASKAP host-foreground studies).
- **Read arXiv 2403.09476** (tSZ saturation at R_vir). If the hot gas really stops at R_vir, the cap needs ~2×10¹¹ M☉ of WHIM
  per L* galaxy. That can be compared with the cosmic WHIM budget (~30–40 % of baryons) divided by the galaxy number density.
- **Ask Mistele et al. for the covariance** ("available on reasonable request"). A joint GLS over the outer radii is the only
  way the f = 3 Stouffer upper bounds (bin 1: 3.9; ETG bin 3: 4.3) could become a statement.
- A per-system cap does not cap the neighbours a stack picks up. Mistele's isolated fractions (8–42 %) select low-density
  environments, so the hidden baryons the cap needs would have to be *more* concentrated around void galaxies than average.
  That pulls against the cap, but I have not quantified it.
