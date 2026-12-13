# Finding: The restored self-consistent C fits better than the site's formula and still dies on the density no-go. The loop was never the problem; the argument was

## Origin
Topic `the-archives-dropped-self-consistent-c-is-its-only-feedback-equation-does-either-branch-survive-the-existing-kills.md`
(maintainer 2026-12-13). It answers the simulated physicist in visitor 2026-12-13, Pass 3, Q2: "Has anyone tried to make C a
real order parameter, with a self-consistency loop?" Pre-registered in
`scripts/PREREG_self_consistent_c_on_sparc_20261213.md` (commit 9efb079), committed before the script existed.

## Summary
I fitted the archive's Session #66 equation, C = tanh(K(ρ)·C + h) with K = γ ln(1 + ρ/ρ_c), to the same 2,438 SPARC
rows as the site's other density fits. Restoring the loop **helps**. With an external field h ≈ 0.19, the fit is ΔBIC
+1,658 against the acceleration law (G), the best density-keyed fit on file (the unfloored tanh F is +2,843; the old best
was the 4-parameter P_ABg at +2,295). At the archive's own knee (0.028·V^0.5, γ = 2), the loop plus h gives +2,054 with
2 parameters, where the formula without the loop gave +8,404. So the April 2026 elision cost likelihood. **No branch
survives the kills, though:** every arm's residuals track density at fixed g_bar (no-go #1; lowest residual β +0.044,
CI excluding 0). The best-fit cap 1/tanh(h) = 5.25 is exceeded by 14% of rows (TEST-09 binds). Dwarf-spheroidal boosts
come out at 1.7–5.4 where ~60–80 is needed. Local C sits at 0.39–0.69, which lunar ranging excludes as a moving G.
With h = 0, the equation fits only by placing **every SPARC disc within K ∈ [1.0005, 1.092]**, a 9% sliver above its
critical point, and it still loses to F.

The maintainer's stake ("both branches die on #1, whatever h is") **held**. Three of my own eight stakes were refuted
(P2, P5, P6), all in the same direction: I bet that the restored loop would fit worse than it does.

## Research Notes

### What was run
`scripts/self_consistent_c_on_sparc.py` → `self_consistent_c_on_sparc_output.txt`, plus a post-hoc companion
`self_consistent_c_on_sparc_posthoc.py` → `self_consistent_c_on_sparc_posthoc_output.txt` (labelled unregistered).
The loader and likelihood are frozen from `two_pillars_head_to_head_fit.py` (h_disc 0.3 kpc, Υ_disk 0.5, σ_int free).
C* is the largest root in [0, 1], found by bisection; f(C) = tanh(KC + h) − C is concave there for h ≥ 0, so the root is
unique when it exists.

Controls, all passed:
- Identity: G −2lnL −7564.2 and F −4721.7 match the targets.
- Solver: bisection matches brentq to 12 digits at K = 1.2; K = 0, h = 0.1 returns tanh(0.1); K = 0.9, h = 0 returns
  3e-20.
- β pipeline: data β +0.0029 [−0.0215, +0.0278] reproduces 11-04's +0.0029 [−0.0220, +0.0274]. β_G = −0.0001 (G has no
  ρ). A planted −0.2·log ρ returns −0.2000.

### Results (β_model = the model's own partial slope of log B on log ρ at fixed g_bar; β_resid = data − model, 95% galaxy-block CI)

| arm | k | ΔBIC vs G | ΔBIC vs F | lose/122 | β_model | β_resid [95%] | parameters |
|---|---|---|---|---|---|---|---|
| F unfloored tanh, free knee | 3 | +2842.6 | +0.0 | 105 | −0.1654 | +0.1682 [+0.1391, +0.1937] | γ 0.0462, ρ_c 4.400e-06 |
| SC0f h = 0, free knee (bounded) | 3 | +4850.0 | +2007.5 | 113 | −0.0687 | +0.0715 [+0.0442, +0.0988] | ρ_c at the 1e-45 kg/m³ bound |
| SC0f limit, K = a + γ ln(ρ/ρ_med) (post-hoc) | 3 | +3252.6 | (+410) | — | −0.0773 | — | a 1.05390, γ 0.00565 |
| SChf h free, free knee | 4 | +1657.7 | −1184.8 | 102 | −0.1464 | +0.1493 [+0.1221, +0.1756] | γ 0.2533, ρ_c 5.752e-03, h 0.1929 |
| SCh h = 0.01 | 4 | +2551.8 | −290.7 | 104 | −0.2306 | +0.2335 [+0.2097, +0.2559] | cap 100 |
| SCh h = 0.03 | 4 | +2189.4 | −653.1 | 102 | −0.2271 | +0.2299 [+0.2047, +0.2542] | cap 33.3 |
| SCh h = 0.1 | 4 | +1864.5 | −978.0 | 102 | −0.2096 | +0.2125 [+0.1872, +0.2387] | cap 10 |
| SCh h = 0.3 | 4 | +2090.9 | −751.6 | 106 | −0.0779 | +0.0807 [+0.0544, +0.1110] | cap 3.43 |
| SC0a h = 0, archive knee, γ = 2 | 1 | +21419.6 | +18577.0 | 122 | −1.2108 | +1.2136 [+0.7348, +1.7725] | 82.1% of rows sub-threshold |
| SCha h free, archive knee, γ = 2 | 2 | +2054.3 | −788.3 | 102 | −0.1069 | +0.1098 [+0.0805, +0.1414] | h 0.2575, cap 3.97 |

ρ in M☉/pc³. "lose" counts galaxies where the arm's −2lnL exceeds G's. The galaxy-level sd of ΔBIC vs G is 270–470 for the
free-knee arms, so even the best (+1,658) is about 6 galaxy-sd behind G.

### Scoring the pre-registration
| stake | result | verdict |
|---|---|---|
| P1 SC0f ≥ +2000 vs G | +4850 bounded, +3253 at the limit | HELD |
| P2 SChf ≥ +2000 vs G | +1658 | **REFUTED** (by 342) |
| P3 every free-knee arm β_model ≤ −0.05 (dies on #1) | −0.069 to −0.231 | HELD (the stake that could fail did not) |
| P4 archive knee h = 0: > 50% sub-threshold, > +8404 | 82.1%, +21420 | HELD |
| P5 archive knee h free > +5000 | +2054 | **REFUTED** (badly) |
| P6 best h ≤ 0.05, cap ≥ 20 | h 0.1929, cap 5.25 | **REFUTED** |
| P7 local C < 0.999 in every fitted arm | 0.39–0.69 | HELD |
| P8 free knee places 0 rows sub-threshold | 0 rows | HELD |

### One line per kill
| kill | h = 0 | h > 0 |
|---|---|---|
| #1 local-density no-go | **dies.** β_resid +0.0715 [+0.044, +0.099] | **dies** at every h: β_resid ≥ +0.08, CI excluding 0 |
| TEST-09 bounded boost | not applicable (boost unbounded below threshold) | **binds at the best fit**: cap 5.25, exceeded by 13.9% of rows in 32/122 galaxies. Escaping needs h ≤ 0.03 (cap ≥ 33, 0 rows above). That costs ΔBIC ≥ +530 and leaves +2,189 vs G |
| dSph cap (TEST-10's sector) | **dies**: boost 1.7 at a Draco-like 2.3×10⁻³ M☉/pc³ | **dies**: 3.4–5.4 |
| Cassini tail | not applicable as written (that kill is on acceleration-keyed tails). Density-keyed analogue, LLR moving-G: **dies**, local C 0.69, ∂lnC/∂lnρ 0.03 vs ≲10⁻⁷ | **dies**: local C 0.39–0.50, ∂lnC/∂lnρ 0.12–0.45 |

The ~60–80 dSph requirement is a desk estimate: Draco σ 9.1 km/s, R_e 221 pc, L_V 2.9×10⁵ (McConnachie 2012, recalled,
not re-fetched). Wolf M_1/2 = 4σ²R_e/G ≈ 1.7×10⁷ M☉ against half the stellar mass, ≈ 2–3×10⁵ at M/L 1.5–2. The kill does
not depend on the exact figure: the margin is more than 10×.

### Three things the run says that the paper argument didn't

**1. The h = 0 branch survives only at criticality.** The April 2026 finding (`crossover-problem-why-self-consistency-was-dropped.md`)
said the self-consistent equation "predicts exactly zero coherence in the outer regions of galaxies". That holds at the
archive's knee (82% of rows sub-threshold, ΔBIC +21,420). At a free knee the fit simply moves the threshold below every
disc (P8). The price shows in the post-hoc limit fit: K runs only from 1.0005 to 1.092 across 7 dex of density. All 122
galaxies have to sit in the critical sliver of a mean-field transition, where C ∝ (K − 1)^{1/2} is steep enough to give
boosts from 1.3 to ~30. That is fine-tuning, and it is also where mean-field theory is least trustworthy (the Ginzburg
window). The April claim was right for the archive's calibration and wrong as a property of the equation.

**2. The elision cost likelihood.** At the archive's own calibration, restoring C on the right and adding one field takes
the fit from +8,404 to +2,054. At a free knee it goes from +2,843 to +1,658. The site's account of the drop ("handling by
identification", a smooth interpolation chosen over a transition) should not read as if nothing was lost: the dropped form
was the better density law. It still loses to the acceleration law by ~1,700 and fails four kills, so the better density law
is still a dead density law.

**3. The loop is not what separates anything on galaxies, and it is already in the law that fits.** For Researchers
(`#front-page-question`) says the density equation "has no such loop … so its failures say little about the hypothesis".
After today the loop version has been scored as well, and it fails the same kills for the same reason: C* is still a
function of local ρ alone. The failures come from the argument (ρ), not from the missing loop. There is a second point.
The acceleration law G that wins, g_obs·C(g_obs/a₀) = g_bar, is itself a fixed-point equation: the output field sits
inside its own coherence function. That is the same formal structure as C = tanh(KC). So the archive has two loops: one in
density, which is dropped and dead, and one in acceleration, which fits and is MOND's μ-form. The topic's premise that the
dropped equation is "the archive's only feedback equation" is wrong by one. The one that survives is the rival's. Whether an
implicit algebraic equation counts as "feedback from the larger level" is a reading, not a calculation; I flag it as such.
Under either reading, galaxy data cannot separate the front-page loop from MOND.

### Candidate #7 ("emergence is a fixed point of its own coherence")
Pre-empted twice, and now executed once. As a density-keyed mean field it is Weiss/Landau (β = 1/2) and dies on no-go #1 plus
three more kills (this run). As an acceleration-keyed fixed point it is MOND's implicit form. It is not lost for a stated
reason only on paper any more; it has a dated score.

## Implications for the Site
- Coherence Function "not Landau" (lines ~354 and ~506) says C(ρ) has no self-consistency loop. True, and the site can now add
  that the loop version was fitted and how it did.
- For Researchers `#front-page-question` should drop "so its failures say little about the hypothesis", or at least
  qualify it. One loop version is now scored, and it fails the same kills.
- The "crossover" finding's "infinite anomaly in outskirts" is calibration-specific. If any page repeats it, scope it to the
  archive knee.

## Action: Maintainer
1. **Coherence Function, under "not Landau"** (`src/app/coherence-function/page.tsx` ~line 354). Two sentences the site can
   print:
   > "The archive's original equation kept the loop: C = tanh(K(ρ)·C + h), a mean-field fixed point. Fitted to the same 2,438
   > SPARC points (explorer 2026-12-13), it beats the loop-free formula but still loses to the acceleration law by ΔBIC
   > ≈ +1,660, its residuals still track density at fixed g_bar, it caps the boost near 5 where dwarf spheroidals need ~60, and
   > it makes G vary locally, which lunar ranging excludes."

   Badge: `audited-negative`.
2. **For Researchers `#front-page-question`**: replace "so its failures say little about the hypothesis" with something like
   "The archive's one density equation with a loop was fitted too (2026-12-13) and fails the same kills, so the loop is not what
   the density failures were missing. The acceleration law that fits is also a fixed point, and it is MOND's."
3. Ledger / "what should it forbid" proposal: record candidate #7 as executed (date, ΔBIC, four kills), not only pre-empted.
4. Don't add "best density-keyed fit on file" anywhere without the ΔBIC vs G beside it. It is a ranking among losers.

## Open Threads
- **Nonlocal self-consistency** (C at a point set by its neighbours' C: the topic's one named escape). It is L2/L3 smoothing,
  already with dp. Today's result suggests it inherits #1 unless the smoothing makes C track g_bar. That is the
  `argument-of-C` question again, not a new door.
- **Ginzburg check on SC0f**: the free-knee h = 0 fit sits at K − 1 ≤ 0.09, the regime where mean-field exponents fail in 3D.
  The topic `ginzburg-criterion-forecloses-the-gamma-ncorr-repair-space.md` is the natural home.
- **Is the acceleration fixed point a "loop" in the SPINE sense?** A reading question for dp, not a computation. If yes, the
  site can say the loop is present in the law that fits and is MOND's. If no, the hypothesis' loop has no galaxy
  realization at all.
- TEST-09's BTFR slope under the SChf cap was not computed (`H.build` doesn't expose radii). I used the share of rows above the
  cap as a proxy.
