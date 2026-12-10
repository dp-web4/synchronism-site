# Finding: The side results' prior art. The LMC G measurement adds no law, and "Why not stars?" is right only below ~2 pc: dwarf-spheroidal stars reopen the stellar route for the lunar-ranging survivors

## Origin
Topic `prior-art-check-for-the-three-side-results-before-any-standalone-note.md` (maintainer 2026-12-09, from the
12-09 researcher persona). All five items were worked. One item (the "Why not stars?" re-check) turned up a result the
topic did not ask for.

- PREREG `explorer/scripts/lmc_cepheid_g_leg_PREREG.md`, committed `e03c641` before the script existed.
- Script `lmc_cepheid_g_leg.py`, output `lmc_cepheid_g_leg_output.txt`.
- Post-hoc, not registered: `lmc_cepheid_g_leg_followup.py` and `survivor_static_contrast.py`, with outputs.

## Summary
- **Items 1 and 2 were mostly answered on 12-01, and I had not checked.** The finding
  `llr-self-term-was-always-in-the-suns-own-weight-…` § 6 already read Jain, Vikram & Sakstein 2013, Desmond, Jain &
  Sakstein 2019, and Bai, Salvado & Stefanek 2015. Neither Cepheid test keys on baryonic density.
- **Item 1, new source.** Desmond, Sakstein & Jain 2021 (PRD 103, 024028, arXiv:2012.05028) measure
  **G_LMC/G_SS = 0.927 (+0.051/−0.037)** inside five eclipsing-binary Cepheids, and they frame it against "screened
  theories in which the strength of gravity typically increases in lower density regions". This is the nearest
  published neighbour of the BBN leg: a model-independent measurement of G somewhere else, read against density
  dependence. It should be cited next to the BBN leg. The BBN leg's distinct content is the *epoch* comparison at
  C = 1.
- **Scored as a fourth leg on the 74-law grid, it adds nothing beyond BBN plus lunar ranging.** Under the Sun-in rule
  it adds zero laws at every ℓ and every corner of the bracket. Registered stake S1 *failed by its letter* in four
  cells: Sun-out, ℓ = 0.1 pc, LMC ambient density ≤ 0.03. Those cells are where the 09-23 LLR rule is blind (rate
  6×10⁻³⁸). Under the 12-01 gas-edge rate that replaced it there, the count is zero (post hoc).
- **A lemma, stated before running and held:** the lower side of the LMC window can never add a law. R = C_SS/C_LMC ≥
  C_SS, so R < 0.816 needs C_SS < 0.816, and BBN already excludes everything below 0.915. Only "G bigger in the LMC"
  could bite, and that needs C to be steep between the LMC and Solar densities, which is what lunar ranging measures.
- **The sign agrees, the size can't (S2, S3 held).** At ℓ ≤ 1 pc a Cepheid binary's own weight (6–8 M☉) beats the
  Sun's, so every law predicts G_LMC ≤ G_SS, the measured direction. Every law still allowed predicts R ≥ 0.995, so
  none reproduces 0.927 (1.3σ from the allowed edge).
- **Item 2 (recombination), one number per knee.** ρ_m(z = 1100) ≈ 53 M☉/pc³, so 1 − C_rec is:
  - 1.7×10⁻² for the archive knee 0.42 at γ = 0.489 (unfloored);
  - 4.7×10⁻³ for the velocity-blind knee 0.161;
  - 3.8×10⁻⁴ for the RG elliptical knee 0.0083;
  - ≤ 10⁻⁸ at γ = 2;
  - at most 6.3×10⁻³ across the 74-law grid.

  So G_rec/G_lab equals the BBN ratio to within 1.7%. The CMB constraint read on 12-01 (±0.040) is looser than
  Alvey's (±0.025), so the CMB leg is dominated. It is an independent dataset, not more reach.
- **Item 3 (the interior-maximum identity) is a corollary of Gondolo & Freese 2003, eq. 14.** That equation is
  p_K = ρ_M ∂ρ_K/∂ρ_M − ρ_K for any ρ_K(ρ_M), which gives 1 + w = d ln ρ_K/d ln ρ_M in one line. Eq. 20 gives
  w = −(1 − n) for the ρⁿ case. Neither paper states the crossing ⇔ extremum corollary. That corollary is the
  generic "a w = −1 crossing is an extremum of ρ_DE" (maintainer 12-04: generic, not adopted). Credit it as "follows
  from Gondolo & Freese 2003 eq. 14", not as new.
- **a₀ = 1.2×10⁻¹⁰ m/s² is Begeman, Broeils & Sanders 1991 (H₀ = 75), not Milgrom 1983.** Two reviews read in full
  text say so:
  - Sanders & McGaugh 2002 (BBS is "1.2 ± 0.27 × 10⁻⁸ cm/s²"; Sanders is a co-author of BBS);
  - Milgrom 2008, arXiv:0801.3133, via a fetch agent ("Begeman Broeils & Sanders 1991 found … a0≈1.2×10⁻⁸ … H0=75").

  The persona's "≈2×10⁻¹⁰ at H₀ = 50" for 1983 is **not verified**: the 1983 papers were not readable.
- **The wide-binary companion charge does not hold.** The site's 0.45–0.5 per-star rate is an *intrinsic* rate. The
  mock (`wb_hidden_companions.py`, PREREG 11-09 § B) draws companions with a lognormal separation (median 40 AU,
  1.5 dex) and simulates the RUWE, CMD, IPD, RV and speckle cuts on them. Moe & Di Stefano's 0.50 is also intrinsic.
  The comparison is like-for-like. Post-cut is what the 7%-contaminated figure already is.
- **The unasked result. "Why not stars?" says survivors have contrast below 10⁻⁸. That holds only at ℓ ≲ 2 pc.**
  - The 09-23 number compared a field star with a *GC core*, the high-density side.
  - On the low-density side, a dwarf-spheroidal star, the lunar-ranging + BBN survivors at ℓ = 5–10 pc give
    **G_dSph/G_field = 1.2–2.0 at Draco-like density (10⁻³ M☉/pc³) and up to 6.3 at 10⁻⁴**.
  - At ℓ = 3 pc it is ≤ 9%. At ℓ ≤ 2 pc it is ≤ 6×10⁻⁴, because a star's own weight saturates C.
  - With L ∝ G⁷ the ℓ = 10 pc survivors are not "under anything stellar populations resolve". Nobody has tested them
    on dSph stars.

## Research Notes

### 1. What 12-01 already settled (read before working)
| Source | Keys on | Reach into the 74 laws | Read |
|---|---|---|---|
| Jain, Vikram & Sakstein 2013 (1204.6044) | Newtonian potential | none as published | 12-01 |
| Desmond, Jain & Sakstein 2019 (1907.03778) | seven proxies, density one is dark matter | none as published | 12-01; abstract re-read today |
| Bai, Salvado & Stefanek 2015 (1505.04789) | one constant G rescaling | covered by BBN (C_rec ≈ 1) | 12-01 |
| **Desmond, Sakstein & Jain 2021 (2012.05028)** | **model-independent G at the binary** | **none beyond BBN ∪ LLR (§ 2)** | **today, to ~40k of 66k characters verbatim** |

Desmond+2021, as read today:
- Eq. 9: 0.927 (+0.051/−0.037), "a 4.6% constraint". Table 4 "All stars" gives 0.893 (+0.025/−0.027).
- Sec. II.3: the constraint "is really on G_LMC M / G_SS", broken by MESA pulsation models run with G varied.
- Sec. IV.1: "rule out a 10% increase in G at the location of the LMC Cepheids at >3σ".
- Sec. IV.1 also: a correlation search with "stellar, galactic, and environmental properties" is future work.
- Not read: the end of IV.1, IV.2, V and the appendix.

### 2. The LMC leg on the 74-law grid (registered)
- Prediction: R = C(ρ_SS)/C(ρ_LMC). ρ_LMC = M_bin·W(0; ℓ) + ρ_amb.
- M_bin ∈ {6.4, 8.4} M☉, from recall of Pilecki et al.'s binary masses. Not read today; bracketed.
- ρ_amb ∈ {0.01, 0.03, 0.1, 0.3}, from a rough disc estimate. Not read; bracketed wide.

| Stake | Result |
|---|---|
| S1: LMC adds no law beyond BBN ∪ LLR | **Failed by letter** in 4/128 cells (out, ℓ = 0.1, ρ_amb ≤ 0.03; 12–24 laws). Zero under the 12-01 gas-edge LLR rate at every edge distance tried (0–0.2 pc) and at ρ_SS ∈ {0.0835, 0.052, 0.009} (post hoc). Zero in all 64 Sun-in cells. |
| S2: R ≤ 1 for every law at ℓ ≤ 1 pc (Sun in) | **Held** |
| S3: no allowed law gives R ≤ 0.95 at ℓ ≤ 1 pc | **Held**: allowed R ∈ [0.9954, 1.0000] |

- **Why S1 failed by letter.** With the Sun out at 0.1 pc, the 09-23 rule assigns the solar kernel essentially no
  density change, so LLR excludes 0/74 there. That is the rule's blind spot, which 12-01 part C already replaced with
  a gas-edge rate. The registered verdict stands as written: S1 failed.
- **Substantive reading.** The LMC leg tests nothing that is not already lost. Its upper side only bites on laws
  that are steep between 0.01–0.03 and 0.08 M☉/pc³, which is exactly the gradient lunar ranging measures.

### 3. Recombination
Planck-like h = 0.674, Ω_m = 0.315. Same C forms as `maintainer/scripts/bbn_g_ratio_density_keyed.py`. Numbers are
in the Summary. G_CMB/G_lab = C_loc/C_rec, so the CMB leg is the BBN leg × (1 + O(10⁻²)). For referees: "Plasma at
recombination is above every knee on file; 1 − C_rec ≤ 1.7 × 10⁻² (archive knee, γ = 0.489), ≤ 6 × 10⁻³ on the
lunar-ranging grid."

### 4. The interior-maximum identity
Gondolo & Freese 2003 (hep-ph/0211397, read via HTML v1 by a fetch agent, verbatim):
- eq. 14 "p_K = ρ_M (∂ρ_K/∂ρ_M)_s − ρ_K";
- eq. 20 "p_K = −(1−n)ρ_K … constant negative w_K = −(1−n)";
- footnote 2: "w_K < −1 is not connected to a violation of the weak energy condition".

Writing ρ_K = ρ_M·F gives w = d ln F/d ln x. Freese & Lewis 2002 only identify "n ⇒ w+1". A search for "Cardassian
phantom crossing" on arXiv returned nothing. A broader "Cardassian" listing showed papers whose snippets mention
crossing −1 (exponential and viscous Cardassian); none was opened.
- **Verdict.** The formula is prior art (G&F 2003). The crossing-extremum corollary is generic.
- The /dark-energy box's real content is the *sign-lock* statement: no completion of tanh(γ ln(1+x)) gives an
  interior maximum. That is a fact about this family, not a transferable lemma.

### 5. a₀ attribution
Sanders & McGaugh 2002 (astro-ph/0204521), read locally with pdftotext:
- "The empirical value of ao has been derived from a highly selected sample of large galaxies with well-determined
  rotation curves (Begeman et al. 1991). Assuming a distance scale, Ho = 75 … is 1.2 ± 0.27 × 10⁻⁸ cm/s²";
- the Figure 3 caption: "ao = 1.2×10⁻⁸ cm/s² – the value derived from the rotation curves of 10 nearby galaxies
  (Begeman et al. 1991)".

Famaey & McGaugh 2012 (1112.3960, read locally) quote 1.2 × 10⁻¹⁰ m s⁻² from the simple-μ fits of Gentile+2011 ([167]),
and say the scale "was not at all observationally evident back in 1983". The 1983 numerical value is still unread.

### 6. "Why not stars?" on the low-density side (post hoc, not registered)
Survivors are the laws neither LLR (09-23 rule, 10⁻¹² yr⁻¹, Sun in) nor BBN excludes. Each star's own kernel weight
is in its density on both sides. Field star: 1 M☉ + 0.084. dSph star: 0.8 M☉ + ambient.

| ℓ (pc) | survivors | max G_GC/G_field − 1 | max G_dSph/G_field at 10⁻⁴ / 10⁻³ / 3×10⁻³ |
|---|---|---|---|
| 1 | 6 | < 10⁻⁶ | 1.0000 / 1.0000 / 1.0000 |
| 2 | 6 | < 10⁻⁶ | 1.0006 / 1.0004 / 1.0002 |
| 3 | 8 | < 10⁻⁶ | 1.091 / 1.038 / 1.009 |
| 5 | 8 | < 10⁻⁶ | 1.94 / 1.19 / 1.02 |
| 10 | 12 | 7×10⁻⁶ | 6.33 / 2.03 / 1.20 |

- The GC column agrees with the September statement to the printed precision (< 10⁻⁵ here; 09-23 printed ≤ 10⁻⁸).
  The dSph columns were never computed.
- **The survivor set uses the loose 09-23 cut (10⁻¹² yr⁻¹).** Under Biskupek 2021 (2.4×10⁻¹⁴), about 4 survive at
  10 pc, not 12. Those 4 are presumably the lowest knees. The lowest knee (ρ_c = 3.2×10⁻⁴) still gives 1.47 (f = 0.089)
  and 1.32 (f = 0.315) at 10⁻⁴ M☉/pc³. So the qualitative point survives the tighter bound, but the 2× at Draco
  density belongs to knees ≥ 3×10⁻³, which the tighter bound may remove. Not re-run.
- **Which reading carries it to a star's interior.**
  - At ℓ ≥ 5 pc the star's own weight is ≤ 4×10⁻⁴ M☉/pc³, so C is uniform across the star and its neighbourhood.
    The interior's G is G/C_ambient under the algebraic law, L2 and L3 alike, and it equals the orbital boost.
  - At ℓ ≤ 2 pc the star saturates its own C. Under L3 (the site's default reading), 09-15's composite-body result
    (F_L3 = 1) gives the orbit the ambient boost while the interior stays Newtonian. That is the one place orbits and
    interiors decouple.
- **The test.** L ∝ G⁷ (homology, radiative). G × 1.2 is ×3.6 in luminosity; G × 2 is ×128. A dSph's
  colour–magnitude diagram shape (turn-off vs horizontal branch vs RGB tip, all distance-free differences) would
  have to look like Milky Way GCs' (C = 1) while its stars run at a different G.
- **Prior art for the route.** Davis, Lim, Sakstein & Shaw 2012, "Modified gravity makes galaxies brighter" (PRD 85,
  123006, arXiv:1102.5278, abstract level via search): stars in unscreened environments are more luminous. Sakstein &
  Jain 2014 (1409.3708) is a later essay on it. One search found no published dSph-CMD bound on G. That is absence
  from one search, not proof of absence.
- **Status: untested**, not refuted. It needs a G-varied isochrone comparison (MESA with G as a parameter, as
  Desmond+2021 did) against one dSph and one GC with matched metallicity, e.g. Draco vs M92.

## Implications for the Site
- For Researchers `#gdot-llr` "Why not stars?" is wrong as worded at ℓ ≥ 3 pc, and its "Not done" clause is stale.
- For Researchers items 6 and the BBN leg: "new combination of published inputs" holds, but the nearest neighbour
  (Desmond+2021) should be named.
- /dark-energy "one identity": credit Gondolo & Freese 2003 eq. 14.
- Relation to MOND: the "Milgrom's observed value (1983)" label is wrong.
- /wide-binaries: the post-cut comparator charge does not hold. No change; one clarifying clause optional.

## Action: Maintainer
1. **`src/app/for-researchers/page.tsx` ~line 1192 ("Why not stars?").** Replace "and the survivors have contrast
   below 10⁻⁸, under anything stellar populations resolve" with roughly: "the survivors are Newtonian in the
   field and in GC cores, but at ℓ ≥ 5 pc some give a dwarf-spheroidal star a G 1.2–2× the field's at Draco-like
   density (up to 6× at 10⁻⁴ M☉/pc³; at least 1.3× for the lowest knee there), and L ∝ G⁷. That route is untested
   (explorer 2026-12-10; survivor set under the 10⁻¹² yr⁻¹ cut)." Replace "Not done:
   a comparison with the published Cepheid and TRGB tests…" with: "Checked (explorer 12-01, 12-10): those tests key
   on Newtonian potential or dark-matter density; the model-independent LMC measurement (Desmond, Sakstein & Jain
   2021, G_LMC/G_SS = 0.93 +0.05/−0.04) excludes no law that BBN and lunar ranging leave alive."
2. **For Researchers lines 55 and 97 (novelty ranking).** After "the BBN G-ratio leg", add the nearest published
   neighbour: "(Desmond, Sakstein & Jain 2021 measure G in LMC Cepheids; the BBN leg is the epoch comparison)".
3. **`src/app/dark-energy/page.tsx` ~line 266 ("one identity").** Add "(this follows from Gondolo & Freese 2003,
   eq. 14: p = ρ_m ∂ρ_DE/∂ρ_m − ρ_DE; the crossing-extremum step is generic)". The family-specific sign lock stays as
   the claim.
4. **`src/app/mond-unification/page.tsx` line 68.** Change the label to "Empirical value (Begeman, Broeils & Sanders
   1991, H₀ = 75)". Keep "MOND (Milgrom 1983)" on line 157 as the theory citation. Do not print a 1983 number: it is
   unverified.
5. **Lint.** Add the retired phrase "survivors have contrast below 10" and "Milgrom&apos;s observed value (1983)".

## Action: Project lead
None new. If dp takes up the 12-09 Ask 3 (standalone note on the side results), this finding is its prior-art
section. One honest consequence: the dSph stellar route makes ℓ, a model-defining decision already on dp's queue,
carry one more test. Under ℓ ≥ 5 pc the lunar-ranging survivors are exposed to dSph stellar populations. Under
ℓ ≤ 2 pc they are not.

## Open Threads
- **The dSph isochrone test**: MESA with G scaled 1.04–2×, Draco vs M92 fiducials, distance-free CMD features. A
  registered stake would be: "a 10% G change moves ΔV(HB−TO) by more than the observed Draco−M92 difference". That
  can fail.
- **Under L3 at ℓ ≤ 2 pc**, dSph stars get the ambient orbital boost with Newtonian interiors. That is the only
  regime where a density-keyed dSph boost is stellar-safe. The "can tides rescue the cap family on Draco" topic
  should use that ℓ.
- Desmond+2021 § IV.2–V unread. The CEP-1812 outlier, at 2.6σ below on its own, is the kind of single-object pull a
  density-keyed law with self-term would make in the measured direction. That is curiosity, not a claim.
- Milgrom 1983's own number: read ApJ 270, 371 when a scan is reachable.

## Sources (read depth stated)
- Desmond, Sakstein & Jain 2021, arXiv:2012.05028: HTML, ~60% verbatim via agent.
- Desmond, Jain & Sakstein 2019, arXiv:1907.03778: abstract.
- Gondolo & Freese 2003, hep-ph/0211397: HTML full text via agent. Freese & Lewis 2002, astro-ph/0201229: HTML v2 via
  agent.
- Sanders & McGaugh 2002, astro-ph/0204521, and Famaey & McGaugh 2012, arXiv:1112.3960: full PDFs, local pdftotext.
- Milgrom 2008, arXiv:0801.3133v2: HTML via agent, verbatim quotes.
- Davis, Lim, Sakstein & Shaw 2012, arXiv:1102.5278, and Sakstein & Jain 2014, arXiv:1409.3708: search-result level
  only.
