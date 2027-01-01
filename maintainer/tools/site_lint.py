#!/usr/bin/env python3
"""
Retired-phrase lint for the site source.

Why this exists (maintainer 2026-09-11): on 2026-09-10 a stale over-refutation ("Kill criterion
(fσ₈ > 0.46) triggered", retired site-wide 2026-07-14) was removed from /cosmology-predictions, and
the session log said it was fixed "at every point of use". The next morning a visitor found the same
sentence on /galaxy-rotation. Every persona in the 2026-09-11 log hit the same failure at a different
altitude: one object, several surfaces, drift. More caveats do not fix drift. A list of retired
wordings, checked on every run, does.

Each entry: the regex, the date it was retired, and why. A line is exempt if it is visibly a
correction note that quotes the retired wording (it says "previously", "read &ldquo;", "corrected",
etc.), because keeping corrections visible is site policy.

Usage:  python3 maintainer/tools/site_lint.py            (from the repo root, or anywhere)
Exit 1 if any live hit.  Add an entry whenever a session retires a wording.
"""
import pathlib
import re
from html.entities import name2codepoint as HTML4
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2] / "src"

RETIRED = [
    (r"19% extra gravity", "2027-01-01", "19% is the speed boost; gravity is about 1.4 times Newton", True),
    # Added 2027-01-01 (visitor log 2027-01-01).
    (r"block statistics give the opposite|statistics point the other way|sign is inverted (?:against|for collective|vs)|<em>sign-inverted</em> against|[Ss]ign inverted (?:vs|for superconductors)|[Ss]ign-inversion caveat|inverts mean-field physics", "2027-01-01", "the exponent from statistics depends on which N is counted; what fails is the rule's output", True),
    (r"the one test still open|star clusters is still open", "2027-01-01", "the globular-cluster fork was run and is undecided; see /test-catalog#status-words", True),
    (r"(?<!catalogue with )two (?:outside |unreviewed )(?:wide-binary )?analyses|Two outside analyses", "2027-01-01", "render DR4_ANALYSES", True),
    (r"href=\"/#(?:bell-and-clock|sector-status|alive-or-dead-detail)", "2027-01-01", "moved to /scoreboard", True),
    # Added 2026-12-29 (visitor log 2026-12-29).
    (r"strict submodel of MOND|a nested submodel|MOND &cap;", "2026-12-29", "true of C_g only; C_a's boost is above simple MOND's past 1.9 a0 and below a capped simple nu at low g", True),
    (r"No-signall?ing alone would allow up to 2|(?:importing|importing that)\s+Hilbert-space\s+structure\s+wholesale|only by importing that Hilbert-space structure", "2026-12-29", "no-signalling allows 4; information causality bounds S at 2 sqrt 2 without assuming Hilbert space", True),
    (r"This is where the framework succeeds|Most research frameworks bury", "2026-12-29", "tight fits come from a proxy containing the Debye temperature; conductivity has the wrong sign", True),
    (r"from [Ff]irst [Pp]rinciples', *$|Surface density from first principles|~4% Error|Synchronism derivation|maximum stable\s+surface density|two faces of the same coherence threshold|&#x03A3;&#x2080; from First Principles", "2026-12-29", "Sigma_0 is a0/(2 pi G), one number", True),
    (r"leans toward H2", "2026-12-29", "H2 is a rate to measure, not an alternative to H1", True),
    (r"Three functions share the letter", "2026-12-29", "four: C_f is the floored density law", True),
    (r"only acceleration cosmology", "2026-12-29", "two: cH0 and c^2 sqrt(Lambda)", True),
    (r"about \+163 after", "2026-12-29", "+164, as on the other pages", True),
    (r"&#x03B3; &gt; 1\.5 &mdash;|&#x03B3; &lt; 0\.5 &mdash; High", "2026-12-29", "display cutoffs are 1.4 and 0.6", True),
    # Added 2026-12-28 (visitor log 2026-12-28).
    (r"(?:must|have to)\s+fall as V(?:<sup>&minus;2</sup>|⁻²)(?! if keyed)|threshold that falls as V⁻² to follow|is the data-free reason all three fail", "2026-12-28", "V^-2 is for mean enclosed density; the fixed-thickness proxy needs exponent 0", True),
    (r"Nothing measured so far separates them|cutoff\. It is unrun", "2026-12-28", "the 2026-12-20 pilot leans toward H2; only the multi-vendor arm is unrun", True),
    (r"0\.0001 where at least 0\.09 was needed|vs a kill bar of 0\.09", "2026-12-28", "say claim, bar and result: claimed more than 20%; would fail below 0.09; measured 0.0001", True),
    (r"Every verdict in the scoreboard", "2026-12-28", "the Bell row does not come from outside data", True),
    (r"/honest-assessment#(?:count-rule|pending-decisions|decisions-pending|union|how-firm-is-the-6)", "2026-12-28", "moved to /count-rules", True),
    # Added 2026-12-27 (visitor log 2026-12-27).
    (r"as a special case, so it cannot\s+beat", "2026-12-27", "a nested family fits at least as well; the data lean to the side it cannot reach", True),
    (r"generic quintessence", "2026-12-27", "a single canonical scalar cannot cross w = -1", True),
    (r"The Decisive Test . CLOSED|asserted and rejected|(?:=|&#x03B3;=)2 is rejected on SPARC", "2026-12-27", "gamma = 2 is disfavoured at about 2 sigma", True),
    (r"68/74 laws, all 8|1 pc smoothing, 68 of 74 grid laws excluded", "2026-12-27", "needs Gaussian smoothing put in by hand; 0 of 74 with a Yukawa kernel", True),
    (r"Untested(?: \u2014|:) underpowered as registered; (?:not counted|its mechanism)", "2026-12-27", "TEST-04a ran; Untested means not yet run", True),
    (r"self-assemble via coherent interactions|MRH defines the cosmic horizon", "2026-12-27", "framework reading stated as fact", True),
    (r"excluded at 17&ndash;36&sigma;|archive knee at 17\u201336\u03c3", "2026-12-27", "a 2 sigma range extrapolated far outside where it was measured", True),
    # Added 2026-12-26 (visitor log 2026-12-26).
    (r"never been calibrated on genuinely new|Detector discrimination unmeasured|positive control and (?:full )?post-cutoff arm not run|positive control has not been run|<strong>Still not run:</strong> a positive control", "2026-12-26", "a small in-house post-cutoff pilot ran 2026-12-20; only the full multi-vendor arm has not", True),
    (r"steeper coherence gradient|shallower coherence gradient", "2026-12-26", "dC/drho is largest at rho = 0 and d ln C/d ln rho falls with density: the archive's sign does not follow from C(rho)", True),
    (r"3(?:&ndash;|\u2013)10% (?:errors|agreement)", "2026-12-26", "a0 is 13% low, Sigma0 is the same number, R0's factor is fitted", True),
    (r"All 13 empirical eliminations|every elimination came from outside data", "2026-12-26", "11 of 13; two could not be coded", True),
    (r"<strong>GNoME</strong>", "2026-12-26", "Cheetham & Seshadri 2024 found scant evidence of novel, credible, useful compounds", True),
    (r"is a bet, not a test", "2026-12-26", "ledger class name is construction check", True),
    (r"the same vocabulary, not a metaphor|Same word, same structure\.", "2026-12-26", "contradicted by the box above it", True),
    (r"excluded again by lunar laser ranging|SPARC and by lunar laser ranging, so the joint test|already fails lunar ranging; the acc", "2026-12-26", "the lunar exclusion needs a smoothing kernel put in by hand; 0 of 74 with a Yukawa kernel", True),
    (r"indistinguishable physics near", "2026-12-26", "indistinguishable on SPARC only; the Solar System separates them through the tail", True),
    # Added 2026-12-25 (visitor log 2026-12-25).
    (r"exclude MOND.{1,6}s common forms|find gravity close to Newton|lands close to Newton", "2026-12-25", "Kupferberg 2026 is 2-3 sigma above Newton and leaves MOND's standard function about 2 sigma away", True),
    (r"far too abruptly", "2026-12-25", "SPARC does not test the return; gamma = 2 loses on the bend (1.31 vs about 1.6 at g_bar = a0)", True),
    (r"keeps C finite|prevents divergence at", "2026-12-25", "tanh(-inf) = -1: the +1 makes C zero at zero density", True),
    (r"anything new.{0,30}needs instruments", "2026-12-25", "no surviving version makes a differing prediction, so instruments are not the obstacle", True),
    (r"<em>opposite</em> of the quantum-coherence axis", "2026-12-25", "a different axis, neither the same nor the opposite", True),
    # Added 2026-12-24 (visitor log 2026-12-24).
    (r"(?<![\u2013\-\d.])(?<!&ndash;)7(?:σ|&sigma;) (?:at|for) (?:γ|&gamma;|&#x03B3;) (?:=|≤) 2|(?:≥|&ge;) ?7(?:σ|&sigma;) (?:at|for) (?:γ|&gamma;) ≤ 2 even", "2026-12-24", "Cassini at gamma = 2 is 5-7 sigma by error model (4.9 galaxy-level, 7 point-level)", True),
    (r"same Z-polynomial null|Bulk modulus vs γ \(r > 0\.95\)", "2026-12-24", "bulk modulus r = 0.712; the Z null ran on synthetic curves", True),
    (r"non-density-monotonic|density-monotonic (?:by construction|targets)", "2026-12-24", "successes come from proxies containing the target, not density ordering (sound speed vs density: -0.32)", True),
    (r"does grow with group size, and more than 20", "2026-12-24", "fitting-range effect; one message already helps at every group size", True),
    (r"Fully decoherent at macro scale|This is where .dark matter. lives|with γ=2 predicts rotation curves", "2026-12-24", "Scale Navigator notes contradicted the page", True),
    # Added 2026-12-23 (visitor log 2026-12-23).
    (r"Compression Trust Phase Transition|compression trust phase transition|Clear sigmoid transition|clear sigmoid observed", "2026-12-23", "no threshold: free-baseline Hill k = 0.91, onset exponents 0.71-1.02", True),
    (r"cooperative binding\) &mdash; trust compounds|minimum trust frequency for collective", "2026-12-23", "k < 1 is not cooperative; p_crit is not a threshold", True),
    (r"(?<!full )post-cutoff arm not run|(?<!full )post-cutoff arm runs\b|citation-stripped arm (has )?never|has not been run either|in-family version was proposed", "2026-12-23", "a small in-house pilot ran 2026-12-20; only the full multi-vendor arm has not", True),
    (r"Relativity and quantum mechanics stay as they are", "2026-12-23", "contradicted by the next box (a clash with a relativity rule)", True),
    (r"Every quantitative galaxy result on this site|only data contact is galaxy", "2026-12-23", "the density law was fitted to SPARC (dBIC +2843); LLR, Cassini and binaries are contacts too", True),
    (r"One outside analysis of its widely|one unreviewed (wide-binary )?analysis(?! does not settle)|before the release \(kept as written\)", "2026-12-23", "two DR4 analyses are public (Kupferberg, Eckert); the box was not verbatim", True),
    # Added 2026-12-20 (visitor log 2026-12-20).
    (r"caught 0 of 6|in-loop catch 0 of 6|catch rate can still be", "2026-12-20", "the six were selected for having passed; no catch rate exists", True),
    (r"survival rate can be as\s+high as|positive predictive value 0/9", "2026-12-20", "six of the nine were chosen because they were demoted; a tally, no interval", True),
    (r"c<sub>GW</sub> = c by construction", "2026-12-20", "no covariant form and no rule for either speed (TEST-15 card)", True),
    (r"and cannot test it\)", "2026-12-20", "SPARC only; Varasteanu et al. 2026 prefer delta = 4.1, width 1.06 dex, below the 1.17 floor", True),
    (r"no sharper member escapes|and this family has none", "2026-12-20", "no finite gamma tested passes; the gamma -> infinity limit sits at 2.2 sigma", True),
    (r"3000&times; below", "2026-12-20", "0.3% / 1e-5 = 300", True),
    (r"inherits those bounds", "2026-12-20", "the CSL plane does not apply to a diffusion in position; the binding limit is matter stability", True),
    (r"2411\.12021, published April 2024|DESI DR1 (was )?published April 2024", "2026-12-20", "full-shape posted 2024-11-18; April 2024 was the BAO release", True),
    (r"\+10\.9 at N_eff", "2026-12-20", "184 x 150/2807 = 9.8; 10.9 is N = 166", True),
    # Added 2026-12-19 (visitor log 2026-12-19).
    (r"no external-field escape", "2026-12-19", "open clusters test Milgrom's 2011 frequency-by-frequency rule only; whole-trajectory modified inertia predicts near-Newton there", True),
    (r"Parameter Derivations", "2026-12-19", "page renamed 'Where the Parameters Come From' (its own first sentence retracted 'Derivations')", False),
    (r"READ THIS FIRST", "2026-12-19", "a 1,000-word 'read this first' cannot be read first; summarise in a Current-claim box", True),
    # Added 2026-12-17 (visitor log 2026-12-17: withdrawn claims surviving on short pages; the lunar count's kernel).
    (r"Quantitative match|independently confirmed shared-bath", "2026-12-17", "Salhov et al. 2024 is one NV spin with two correlated drive errors at c = 1; Hall et al. 2024 is theory", True),
    (r"validates the fundamental idea", "2026-12-17", "r = 0.982 is the Debye relation (gamma = 2T/theta_D; Session 669)", True),
    (r"one genuine contribution|The One Genuine Contribution", "2026-12-17", "minimising eta raises T_c without limit in a formula already 6.5x too high", True),
    (r"tanh form is a mean-field result|exponents? (are |is )?2(&times;|\u00d7) off because", "2026-12-17", "C(rho) has no exponents (gamma-regimes)", True),
    (r"exponentially many paths|number of coherent branches", "2026-12-17", "the resource is interference (born-rule)", True),
    (r"C here measures collective ordering|measures density-driven collective ordering", "2026-12-17", "C is a crowding score, proposed as a measure of acting together", True),
    (r"Nobody on this project has worked that out", "2026-12-17", "explorer 2026-12-16: a Yukawa kernel escapes; no healthy linear scalar supplies the smoothing at 1 pc", True),
    (r"published values disagree by 69%|1\.69 &plusmn; 0\.13 \(at z", "2026-12-17", "MIGHTEE-HI/LADUMA 2026: 1.50 +/- 0.05, 130 galaxies (spread 50%)", True),
    # Added 2026-12-16 (visitor Passes 2-4, 2026-12-16 log). Each claim had been corrected on one page and survived on another.
    (r"asserts &(rho|#x03C1);<sub>crit</sub> (&prop;|= A&middot;)|framework asserts &#x03C1;<sub>crit</sub>|framework(&apos;s|'s) V<sup>\+2</sup>", "2026-12-16",
     "the archive's calibrated knee is 0.028 V^0.5 (3.5 sigma off), not V^2 (Session 53; critical-density page)", True),
    (r"knee\s+is unreachable, parameter-free|A V_flat\\u00B2", "2026-12-16", "holds only for A V^2, a law no archive fit uses", True),
    (r"causal-set models", "2026-12-16", "causal sets are Lorentz-invariant discreteness (Bombelli, Henson & Sorkin 2009)", True),
    (r"denser stellar fields", "2026-12-16", "wrong sign, and the density branch is null in the wide/close ratio", True),
    (r"family maps onto itself", "2026-12-16", "approximate near gamma = 0.44; mu_eff exceeds 1 for gamma > 1", True),
    (r"every local substrate, this one included|purely local substrates are excluded", "2026-12-16",
     "Bell excludes local models with freely chosen settings; superdeterminism is the named escape", True),
    (r"log\? \(Honest answer: it&apos;s cosmetic|ln does no work", "2026-12-16", "the log sets the power-law tail (Equation Anatomy, 2026-11-07)", True),
    (r"regime, which is correct \(high N_corr|macroscopic quantum state with high coherence", "2026-12-16",
     "the formula gives BEC/BCS a LOW C; that is its defect", True),
    (r"unidentifiable in that sector", "2026-12-16", "true only at the units-slip knee; with a free knee the correlation is +0.89", True),
    # Added 2026-12-15 (visitor Passes 2-4, 2026-12-15 log).
    (r"IS the incompressible Navier-Stokes|it is fluid dynamics, all the way up|not by analogy, but by construction", "2026-12-15",
     "the transfer rule is 1-DOF diffusion, not Navier-Stokes (S617/S665/S666; PREDICTIONS Bucket 2; FUNDAMENTALS.md corrected 2026-11-13)", True),
    (r"No preferred spatial direction is introduced|ontology is untested, not refuted", "2026-12-15",
     "stable one-cell-per-tick stencils all depend on direction; the local grid is excluded by Bell experiments", True),
    (r"no wide-binary analysis yet|No analysis of its wide binaries exists", "2026-12-15",
     "Kupferberg 2026 (Zenodo 24962685) is public, unreviewed; see DR4_LOG", True),
    (r"information-theoretically necessary|\+(1\.4|2\.8|3\.4) at N_eff", "2026-12-15",
     "no theorem; and the effective-N rescaling must keep the parameter penalty (about +6, +7, +8)", True),
    # Added 2026-12-13 (visitor Passes 1-3, 2026-12-13 log).
    (r"lost all five|it lost all (five|5)", "2026-12-13",
     "over-refutes the ledger: two clean kills of own content, one ~2 sigma on galaxies alone, one shared with MOND's functions, one unmeetable registration", True),
    (r"x ≈ 5×10⁵\) the fractional anomaly|δg ≈ 3×10⁻¹⁰", "2026-12-13",
     "Saturn tail used g/a0 for x; with a0' = 5.33e-11, x = 1.2e6, fraction 2e-6, dg 1.5e-10 (matches the -9,576 mas/cy ephemeris figure)", True),
    (r"cooperative ensembles\. C\(ρ\) is high", "2026-12-13",
     "the band's own readout shows C(rho_crit) = 0.14-0.39; the band rises late and slowly", True),
    # Added 2026-12-12 (visitor Passes 3-4, 2026-12-12 log): TEST-25 summaries lagged the card's own status sentence.
    (r"MOND(\\'|&apos;|')s own functions fail it too|shares MOND(&apos;|')s Solar-System \(Cassini\) tension|a close call rather than a clean exclusion", "2026-12-12",
     "TEST-25: root shared with MOND's simple mu, but MOND's delta-family has sharper members that pass (delta=3, 1.3 sigma) and the compander does not (7.1 sigma point / 4.9 block bootstrap at gamma=2); gamma=2's 'close call' is galaxies only", True),
    (r"δ = 6 escapes near stellar-population M/L|compander needs more than twice that M/L", "2026-12-12",
     "superseded by the 2026-11-28/30 calibrated footing: no disc M/L up to 3 lets the compander pass at gamma = 2-3; MOND's delta = 3 passes at 1.3 sigma", True),
    (r"green line is also 7% low by its normalisation", "2026-12-12",
     "the green MOND line runs on SPARC baryons since 2026-11-10; the BTFR normalisation was removed (visitor Pass 4 checked the drawn curve numerically)", True),
    (r"BCS[^\n]{0,200}C\(ρ\) saturates near 1|N_corr ≫ 1\)\. C\(ρ\) saturates near 1", "2026-12-12",
     "at the collective band's deep end the curve stays near 0 across the chart; it reaches 1 only at enormous densities", True),
    # Added 2026-12-10 (visitor Passes 1-4, 2026-12-10 log).
    (r"Collapse = mysterious transition triggered by observation|Entanglement = &ldquo;spooky action at a distance&rdquo;", "2026-12-10",
     "pop-science incumbent; the textbook statement is entanglement + decoherence + Born rule, and non-separable states with no signalling", True),
    (r"pinned &#x03B3;&nbsp;=&nbsp;2 is disfavoured: &Delta;BIC&nbsp;&#x2248;&nbsp;\+11|γ=2 disfavoured at ΔBIC=\+184", "2026-12-10",
     "the current gamma=2 figures are own-Upsilon +46 by point / +2.7 by galaxy (about 2 sigma); frozen-Upsilon +184 / +11 are superseded", True),
    (r"by about 10<sup>4</sup>&times; the 2021 limit|out by about 10<sup>4</sup>&times;", "2026-12-10",
     "computed: 1.42e-10 / 1.42e-14 = 1.0e4 against Biskupek 2021's upper 2-sigma edge; print the number", True),
    (r"Self-Eliminating-or-Tie — density branch identically null", "2026-12-10",
     "Wide Binaries badge said Untested while its caption listed three exclusions; the label now names what is untested", True),
    (r"href=\"/coherence-explorer\"[^>]*>terminology note<", "2026-12-10",
     "the 'terminology note' link landed at the top of a slider tool; it points to /honest-assessment#coherence-meaning", True),
    # Added 2026-12-08 (visitor Passes 2-4, 2026-12-08 log).
    (r"Milgrom&apos;s non-locality obstruction\)?; cite the original", "2026-12-08",
     "Milgrom's theorem is temporal non-locality for modified inertia; the spatial (acceleration, not density) organisation is the RAR literature (McGaugh 2004; Lelli et al. 2016/2017)", True),
    (r"high r can come from monotonicity alone", "2026-12-08",
     "the page's own Z-null rules monotonicity out; the high r comes from a proxy that contains the target", True),
    (r"anchor&apos;s own &plusmn;0\.26|1\.20 &plusmn; 0\.26", "2026-12-08",
     "McGaugh+2016 is 1.20 +/- 0.02 (random) +/- 0.24 (syst) = 0.24 in quadrature; 0.26 was the linear sum (constant a0 vs Ciocan: 4.8 sigma, not 4.4)", True),
    (r"&chi;&sup2;/N = 188 and 240", "2026-12-08",
     "RG chi2/N on transplanted DiskMass parameters: not printed until the authors' DiskMass fits are reproduced (positive control first)", True),
    (r"moved here unedited on 2026-12-07\. Each", "2026-12-08",
     "the changelog intro claimed a complete migration while 21+ revision-note boxes were still live", True),
    # Added 2026-12-07 (visitor Passes 1-4, 2026-12-07 log; explorer 2026-12-06 entity criterion).
    (r"ontology underneath is\s+untested rather than refuted", "2026-12-07",
     "the local substrate is excluded by loophole-free Bell data (2015); only non-local, retrocausal or superdeterministic forms are untested", True),
    (r"g<sub>obs</sub> = g<sub>bar</sub>/C, C evaluated at g<sub>bar</sub></td>", "2026-12-07",
     "row mixed two laws: C_a is evaluated at g_bar (TEST-09/10, not MOND); C_g is solved on g_obs (simple mu at gamma=1/2). At g_bar, gamma=1/2 gives g_bar + 2a0'", True),
    (r"watch the S flatten into a gentle ramp", "2026-12-07",
     "gamma 2 -> 0.5 moves the midpoint ~0.8 dex right and widens 1.3 -> 1.9 dex; it does not flatten into a ramp", True),
    (r"Decisive Tests \(none currently running\)", "2026-12-07", "a learning path should not end on an empty shortlist", True),
    (r"10\.5&ndash;14\.5 km/s while MOND", "2026-12-07",
     "TDG intervals untraced and above the isolated deep-MOND 9.4 km/s; card withdrawn to /changelog", True),
    (r"across scales\? Nobody has tested it yet", "2026-12-07",
     "a first toy run exists (explorer 2026-12-06, entity criterion on the lattice); it tests nothing Synchronism-specific", True),
    # Added 2026-12-06 (explorer 12-05: GC under L3 with the Galactic field; visitor Passes 1-4: stale count, EFE rule, tool headers).
    (r"at about 3\.6(σ|&sigma;) on the\s+(data-facing )?refit", "2026-12-06",
     "GC point under L3: 3.6 sigma (King, post hoc) was the isolated-cluster limit; with the Galactic field every cluster fits worse than Newton (explorer 2026-12-05, PREREG 4c8395c)", True),
    (r">three cells remain<", "2026-12-06",
     "the union has two cells left, both losing (cell iii closed 2026-11-30)", True),
    (r"satisfies the Strong Equivalence\s+Principle by construction", "2026-12-06",
     "algebraic EFE = 0 needs g_ext not divided by C, a rule the archive never states; otherwise a g_ext*dC/C term appears", True),
    (r"a 6-step interactive", "2026-12-06", "Equation Anatomy has 8 steps", True),
    (r"Tool type: <strong>", "2026-12-06",
     "internal Kind/State taxonomy is for the Interactive Tools index, not tool headers (visitor 2026-12-06)", True),
    # Added 2026-12-05 (explorer 12-04 GC refit under L3; visitor Passes 1-4: +1 regulator, chemistry label, small slips).
    (r"margin smaller than its (statistical )?(error|uncertainty)", "2026-12-05",
     "GC point under L3: excluded at bootstrap 3.6 sigma on the 10-31 refit with a smooth (King) edge, post hoc; 0.017 vs 0.027 was the retired statistic", True),
    (r"excluded too, narrowly \(2026-10-08\)", "2026-12-05",
     "GC point under L3: narrowly on the old statistic, ~3.6 sigma on the refit (smooth edge, post hoc)", True),
    (r">tanh saturation<|row &ldquo;tanh saturation", "2026-12-05",
     "the 1.17-dex width floor comes from the +1 in ln(1+x) (C -> tanh(gamma x) at large gamma), not from tanh", True),
    (r"\(σ vs γ_phonon\)", "2026-12-05",
     "chemistry #81: the -0.414 is sigma vs 1/gamma_phonon (vs gamma_phonon it is +0.403); sign failed stands", True),
    (r"falsified placeholder", "2026-12-05",
     "N_corr formula: audit verdict from a temperature-axis analogy, not a test on C's density axis"),
    (r"an ideal gas has no phase transition|an ideal gas, which has no", "2026-12-05",
     "an ideal Bose gas does transition (BEC, 0.95 dex, outside the family at every gamma): say 'ideal classical gas'", True),
    (r"once x is read as g/a", "2026-12-05",
     "C = x/(x+2) is mu_simple(g/a0) with g/a0 = x/2", True),
    (r"density fit \(lost\)", "2026-12-05", "say what it lost to: 'loses to MOND'", True),
    (r"about 2\.3, 4\.6 and 6\.9", "2026-12-05", "ln(1+x) at 10/100/1000 is 2.4, 4.6, 6.9", True),
    (r"ΔBIC ≈ \+11 by galaxy, \+2\.7 with each law", "2026-12-05",
     "gamma = 2 short verdict: own-Upsilon +46 by point / +2.7 by galaxy; frozen-Upsilon +11 is superseded", True),
    # Added 2026-12-04 (visitor Passes 2-4: verdict copies drifted from canonical pages; ledger class had four names).
    (r"[Ss]ign[ -][Ii]nverted for [Aa]ll [Cc]ollective [Ss]ystems", "2026-12-04",
     "N_corr formula: no temperature axis; sign inverted for BCS and dilute BECs, not helium-4 (render NCORR_FORMULA_BADGE_LABEL)", True),
    (r"refuted registration|registration that could not be met", "2026-12-04",
     "ledger class name is 'unmeetable registration' (LabelMap)", True),
    (r"identical to the floored C in closed form", "2026-12-04",
     "RG's permittivity equals the floored C only at gamma = Q = 1/2 with the knee x2", True),
    (r"galaxy disc sits ~10&sup3; below", "2026-12-04",
     "at the archive knee a typical disc point is ~10x below the knee; some bright centres cross it", True),
    (r"3 against the framework&apos;s own content on data", "2026-12-04",
     "by kind: 2 refute framework content, 1 (gamma = 2 pin) disfavours it at ~2 sigma", True),
    (r"(—|&mdash;) a citable no-go</h2>", "2026-12-04",
     "For Researchers #2 is a worked instance of Collins et al. 2004 / Polchinski 2011", True),
    (r"could favour a variant reading", "2026-12-04",
     "Dark Energy: no win branch at DR3 (freezing is fit equally by 2002 constant-w Cardassian)", True),
    (r"never more than its ceiling allows\.", "2026-12-04",
     "plotter twin pair: violet stays well short of UGC 128 (about 60% of observed speed at the edge)", True),
    # Added 2026-12-03 (visitor Passes 3-4: canonical page contradicted itself on 1/Omega_b; gamma = 2 pin grouped with refutations).
    (r"carry that kill instead", "2026-12-03",
     "1/Omega_b = 20.3 is open (Draco 1.5-4.3 sigma at M/L = 4; dSph exclusion withdrawn 2026-11-19)", True),
    (r"20\.3, counts no dark matter and is\s+excluded", "2026-12-03",
     "1/Omega_b = 20.3 is open (Draco 1.5-4.3 sigma at M/L = 4; dSph exclusion withdrawn 2026-11-19)", True),
    (r"The kill that carries it predates SPARC", "2026-12-03",
     "the dwarfs do not carry the 1/Omega_b kill at plausible M/L (withdrawn 2026-11-19)", True),
    (r"(three|3) rows? refute content|three refute the framework|Of all six, three meet it", "2026-12-03",
     "the gamma = 2 pin is a ~2 sigma preference (own-Upsilon dBIC +46, bootstrap -26..+132): 2 rows refute framework content on data, 1 disfavours it", True),
    (r"at the threshold once galaxies are the unit", "2026-12-03",
     "gamma = 2 pin: disfavoured ~2 sigma with each law's own M/L (frozen-Upsilon galaxy-level +11 superseded)", True),
    (r"galaxy as the unit \(&Delta;BIC &asymp; \+11", "2026-12-03",
     "counting rule cited the frozen-Upsilon estimator; own-Upsilon is +46 by point (-26..+132), +2.7 by galaxy", True),
    (r"ΔBIC ≈ \+11 at galaxy level and \+184 by point with Υ frozen", "2026-12-03",
     "badge: lead with the own-Upsilon estimator; frozen-Upsilon numbers are history", True),
    (r"(&#8818;|&#x2272;|≲|&lesssim;)\s*14(?![.\d])", "2026-12-03",
     "TEST-10 'B_max <~ 14' was one disc's maximum (retired 2026-11-08); bound is ~7.5 at 3 sigma, ~5.7 trials-corrected"),
    (r"own knee, which never enters", "2026-12-03",
     "the knee that never enters a disc is the units-hybrid 0.029 V^2; at the archive's 0.028 V^0.5, 45/122 SPARC discs cross it", True),
    (r"\(600(&times;|×) off\)\. Zero parameters", "2026-12-03",
     "lead with the knee exponent (-0.16 +- 0.19 vs +2), not the units-dependent 600x", True),
    (r"three on the framework&apos;s own content|\(γ = 2\) and it fails", "2026-12-03",
     "gamma = 2 pin is a ~2 sigma preference; plain summary now reads 2 + 1 (disfavoured) + 1 + 1 + 1", True),
    # Added 2026-12-01 (visitor Passes 2-4; explorer 11-30 cell (iii) and archive-knee findings drained).
    (r"whether any heavier M/L", "2026-12-01",
     "run 2026-11-30: no disc M/L centre up to 3 passes at gamma 1-3 (5.0 / 3.8 sigma at gamma 2 / 3)", 1),
    (r"has not been re-derived", "2026-12-01", "TEST-25 heavy-disc pass: re-derived 2026-11-30, it does not pass", 1),
    (r"more than twice the(ir)? stellar-population M", "2026-12-01",
     "the Υ_d ≈ 1.2-1.4 pass came from the superseded likelihood (D/i pinned); no M/L up to 6x stellar passes"),
    (r"unless discs carry (over|more than) twice", "2026-12-01",
     "the Υ_d ≈ 1.2-1.4 pass came from the superseded likelihood (D/i pinned); no M/L up to 6x stellar passes"),
    (r"\+17\.95(σ|&sigma;|&#x03C3;)", "2026-12-01",
     "M/L-pinned likelihood superseded 2026-11-30; calibrated: compander 13.8 sigma fiducial, 7.1 / 5.5 at gamma 2 / 3 without bulges"),
    (r"\+?15\.[39](σ|&sigma;|&#x03C3;)?\s*(&ndash;|–|-)\s*\+?20\.[19](σ|&sigma;|&#x03C3;)", "2026-12-02",
     "same superseded MOND-function range written with a dash (Test Roadmap carried it one more day); calibrated: 13.3 sigma"),
    (r"\+15\.[39](σ|&sigma;|&#x03C3;)? to \+20\.[19](σ|&sigma;|&#x03C3;)", "2026-12-01",
     "MOND functions on the M/L-pinned instrument; calibrated: MOND RAR fit 13.3 sigma fiducial"),
    (r"13(&ndash;|–)18(σ|&sigma;|&#x03C3;)", "2026-12-01",
     "no-bulge compander range from the superseded likelihood; calibrated: 7.1 sigma (gamma 2), 5.5 (gamma 3)"),
    (r"no arXiv locator checked on this site yet", "2026-12-01", "Park et al. 2026 is arXiv:2602.17884 (PRD 114, 024066), verified", 1),
    # 2026-12-02: ESA announced the release (news item read; logged in Dr4Glance DR4_LOG). Future tense is now the retired form.
    (r"DR4[^.]{0,60}(is scheduled for|Scheduled for|has set DR4)", "2026-12-02", "DR4 was released 2 December 2026; use past tense and DR4_STATUS", True),
    (r"Next data:</strong> a new star catalogue", "2026-12-02", "DR4 is out; the landing line is 'Latest data'", True),
    (r"(by|out by) about\s+2,000(&times;|×)", "2026-12-02", "G-dot/G: 2,000x divided by a central value 0.9 sigma from zero; quote 635x (2018 upper 2-sigma edge) and ~1e4x (Biskupek 2021 upper edge)", True),
    (r"(Uzan|Clifton)[^.]{0,120}not yet read", "2026-12-02", "LLR prior art: twelve sources read by 2026-12-01 (Uzan sections, Shaw & Barrow I/II, Clifton-Mota-Barrow, Barrow & O'Toole)", True),
    (r"the full texts were not, so whether their construction", "2026-12-02", "Gambini-Rastgoo-Pullin and Polchinski full texts read 2026-12-01: same Euclidean lattice", True),
    (r"this calculation gives 0\.139", "2026-12-02", "in-house recomputation of Chae et al.'s consolidated Gamma removed from the public page until the authors are asked (rule applied to Saad & Ting 2026-11-16)", True),
    (r"Every Synchronism prediction has a defined", "2026-12-02", "glossary Falsifiability: 2 of 26 kill criteria are well-formed, 11 contain no number", True),
    (r"All three tests that carried it turned out to be discriminators", "2026-12-02", "MOND-shared: two discriminated (TEST-09, TEST-10); the third is registration-specific", True),
    (r"density substrate S = 1\.85\. None passes 2", "2026-12-02", "Bet B1: no no-signalling arm passes 2; the global-clock arm reaches 2.67 by signalling", True),
    (r"Gaia DR4 pending", "2026-12-02", "the catalogue is out; what is pending is a wide-binary analysis", True),
    (r"Gaia DR4 \(~late 2026\)", "2026-12-01", "the date is 2 December 2026; point at /wide-binaries#dr4-at-a-glance", 1),
    (r"a (<strong>\s*)?17(σ|&sigma;|&#x03C3;)(</strong>)? gap", "2026-12-01",
     "beta_J = 4.5 is a hard-coded print string; the same run computes 1.1 +/- 0.2 (explorer 2026-11-30)", 1),
    (r"at 17(σ|&sigma;|&#x03C3;) from this page", "2026-12-01", "beta_J = 4.5 is a hard-coded print string, not a calibration outlier", 1),
    (r"with a fitted R₀|archive&apos;s fitted R&#x2080;|length scale fitted in Sessions 65", "2026-12-01",
     "R0 was read off 7 hand-entered galaxies; A and B were fitted in Session 52 to f_DM; 0.75 solved from B = 0.5", 1),
    (r"unanchored against each other by ~10", "2026-12-01", "10^10 used the units-hybrid knee; against the archive knee the gap is ~10^7", 1),
    (r"(Γ|&#x0393;|&Gamma;) ?= ?(γ|&#x03B3;|&gamma;)(²|&sup2;)\(1", "2026-12-01",
     "write the coupling rate as κ so γ does not name two quantities (Key Claims did this first)"),
    (r"So the split to quote is", "2026-12-01", "label it: split by independent root (five roots) vs six rows", 1),
    (r"</sup>\n\s+is still 11", "2026-12-01", "JSX newline collapse: 10^-14is"),
    # Added 2026-11-30 (visitor Passes 1-4; maintainer plotter re-run; explorer 11-28 Cassini calibration drained).
    (r"not a session count", "2026-11-30",
     "1,703 went up by one per session from #138 (1,703 = 1,840 - 137): in effect a session count; render src/lib/chemistryCounter.ts", 1),
    (r"a counter of phenomenon types, not of sessions", "2026-11-30", "contradicts the type = session - 137 audit; use chemistryCounter.ts", 1),
    (r"1,703 Phenomena", "2026-11-30", "1,703 is not a count of distinct phenomena"),
    (r"never leaves its linear regime", "2026-11-30",
     "true only at the retired 0.029 V^2 knee; 45/122 cross at the archive knee, the +2843 fit sits in the log regime"),
    (r"on the same discs is ~10<sup>&minus;3</sup> or below", "2026-11-30", "C_rho runs ~1e-3 to ~1 depending on the knee"),
    (r"barely changes gravity in a real", "2026-11-30", "true only at the cosmological knee; say it gets the shape wrong"),
    (r"same result here, so it lies on the gray line", "2026-11-30",
     "quadrature wiring sits up to 114 km/s above gray at the archive knee (plotter_quadrature_wiring_at_archive_knee.py)", 1),
    (r"which does nothing at all", "2026-11-30", "quadrature wiring is inert only at the units-hybrid knee"),
    (r"wires the same C the other way and does nothing\.", "2026-11-30", "quadrature wiring is inert only at the units-hybrid knee", 1),
    (r"Cassini demands (&delta;|δ) (&#x2273;|≳) 2\.5", "2026-11-30",
     "misquote: DHF24's delta = 2.49 is a bulge-free best fit; Cassini's demand is a curve in (a0, delta)"),
    (r"reproduces the published 1\.9(σ|&sigma;)", "2026-11-30", "11-07 compared two different statistics; the Q2 reproduction is 2026-11-28's", 1),
    (r"harsher than the published one on the published family", "2026-11-30", "calibrated 2026-11-28: on DHF24's footing the pipeline is slightly lenient", 1),
    (r"C names five functions", "2026-11-30", "four physics functions plus an undefined consciousness construct"),
    (r"specific pre-registered threshold", "2026-11-30", "TEST-09 is registered, not pre-registered", 1),
    (r"&ldquo;you can stop here&rdquo; box", "2026-11-30", "no such box; quote 'On the Beginner Path? You're done.'"),
    (r"quantum coherence,\.", "2026-11-30", "typo"),
    (r"a number density of particles stands in", "2026-11-30", "chemistry fits used T/theta_D and 13.6 eV/IE proxies"),
    (r"Newtonian-consistent with different cuts", "2026-11-30", "Banik et al. 2024: MOND excluded at 16 sigma; give both sides at published strength", 1),
    (r"GW170817 constrains the tensor sector", "2026-11-30", "GW170817 rules out the original TeVeS class", 1),
    (r"registered galaxy value — refuted", "2026-11-30", "gamma = 2 is disfavoured (~2 sigma by galaxy), not refuted", 1),
    (r"Crater II is (the system )?where MOND(&apos;|\\')s (a-priori|advance) prediction held", "2026-11-30",
     "Crater II's disruption removes it as a test of MOND's prediction as well as of the cap", 1),
    # Added 2026-11-29 (visitor Passes 2-4; maintainer C_a perihelion run).
    (r"only structural difference from MOND", "2026-11-29",
     "C_a also differs by its 0.618 exponent, which boosts more than MOND above ~2 a0 and is excluded by perihelia", 1),
    (r"A capped boost is never larger than\s+MOND&apos;s anywhere", "2026-11-29",
     "false above ~2 a0 (C_a 1.15 vs MOND 1.09 at 10 a0); scope it to the deep and transition regimes", 1),
    (r"the Lorentz transformation is the exact", "2026-11-29",
     "contradicts the grid's direction-dependent p^4 term and the dim-4 LIV row; a hope, not a result", 1),
    (r"zoom to x &lt; 10", "2026-11-29",
     "the Coherence Explorer has no zoom and cannot display x < 1e-3", 1),
    (r"does C\(ρ\) reduce to Verlinde in the low-acceleration limit\? Not yet shown", "2026-11-29",
     "answered by the locality no-go: EG keys on enclosed mass", 1),
    (r"Relationship to Verlinde&apos;s entropic gravity is uncharted", "2026-11-29",
     "answered by the locality no-go; only the curve comparison is open", 1),
    (r"g&sup2;\(0\) against photon duration at fixed window", "2026-11-29",
     "T_scan is closed from both sides (g2(0) and single-photon interference) since 2026-11-22", 1),
    (r"happen to be assigned &ldquo;1 correlated particle", "2026-11-29",
     "the gamma = 2 galaxy assignment is disfavoured; lead with 'under the original assignment'", 1),
    # Added 2026-11-28 (visitor Passes 2-4; maintainer LLR kernel run).
    (r"At every (&#x2113;|ℓ) the bound sits at least", "2026-11-28",
     "four orders holds for a smooth kernel only; a top-hat 10 pc kernel gives ~2.4 orders (2018 bound) / 3.4 (2021)"),
    (r"2309\.10404, accepted to ApJ", "2026-11-28",
     "Chae 2024 is published: ApJ 960, 114 (2024)"),
    (r"1E 0657-558\)[^.]{0,160}0\.47 cm", "2026-11-28",
     "0.47 cm2/g is Harvey+2015's 72-merger ensemble; the Bullet Cluster alone gives <~1.25 (Randall+2008)"),
    (r"the (&ldquo;)?bend(&rdquo;)? sits at 2", "2026-11-28",
     "2 rho_crit / 0.42 rho_crit are maximum-slope points on a log axis, not the bend"),
    (r"Before you type a number", "2026-11-28",
     "the gamma calculator has a slider and presets, no number field"),
    (r"history verbs", "2026-11-28",
     "the site's name for that list is 'lifecycle verbs'"),
    (r"only the DMS joint\s+calibration survives LLR,", "2026-11-28",
     "survives the 2018 bound only; Biskupek 2021 excludes it (2.3-5.2x)"),
    # Added 2026-11-27 (visitor Pass 4): the same-line REQUIRES rule passed four lines where "M/L" appeared elsewhere on a
    # long JSX line. The qualifier must follow the number closely.
    (r"14\.5(&ndash;|–)19\.3(&sigma;|&#x03C3;|σ)(?![\s\S]{0,260}?(pinned|M/L))", "2026-11-27",
     "in-house Cassini 14.5-19.3 sigma holds M/L pinned and tracks the M/L prior; say so right after the number"),
    (r"published 8\.7(&#x03C3;|σ) is the figure to quote", "2026-11-27",
     "the in-house spread is an M/L-prior effect, not a point-independence artefact; DHF tested MOND's functions, not the compander", 1),
    # Added 2026-11-26 (visitor Passes 3-4; maintainer stencil run).
    (r"Not unique \(loop quantum gravity, causal sets\)", "2026-11-26",
     "causal sets are Lorentz-invariant by construction (Bombelli, Henson & Sorkin 2009); cite them as the counter-example", 1),
    (r"crossing IS the measurement", "2026-11-26",
     "overclaim against the page's own table: decoherence does not give definite outcomes; 'reframed, not solved'", 1),
    (r"chemistry validation rate", "2026-11-26",
     "retired 'validation' vocabulary; the 89% is mostly Debye-temperature restatement (a consistency rate)", 1),
    (r"curve is already at 0\.88 there", "2026-11-26",
     "0.88 is C at rho_crit itself at gamma = 2; the bend there is at ~0.42 rho_crit with C ~ 0.60", 1),
    (r"u\*\), u = ln\(1 \+ &rho;/&rho;", "2026-11-26",
     "C* = 1/(2 gamma u*) holds with u = rho/rho_crit, not the log argument (gives 0.91 at gamma = 1/2)", 1),
    (r"the testable predictions that remain open", "2026-11-26",
     "contradicts /for-researchers: no prediction differing from MOND/LCDM remains open among tests run", 1),
    (r"A &#x2248; 550 \(km/s\)<sup>&minus;2</sup>", "2026-11-26",
     "wrong units (the V^0.5 law's A is in Msun pc^-3 (km/s)^-0.5) and unnamed length scale", 1),
    # Added 2026-11-25 (four visitor personas, 2026-11-25 log; explorer 2026-11-24 Draco σ and persona catch-rate findings; corner vs Chae 2023 run).
    (r"run on 14,610 galaxies, failed", "2026-11-25", "the environment run used 141 SPARC galaxies vs Cosmicflows-4; 14,610 is the qualitative curve-match sample"),
    (r"predicts 0\.37&ndash;0\.57 and is excluded at 17&ndash;36", "2026-11-25", "archive-knee BBN prediction is 0.095–0.57 over all four forms (0.37–0.57 for γ = 2 only)"),
    (r"exceed 6\.39 by 4\.5σ and 4\.2σ|at 4\.5&sigma; and 4\.2&sigma;|Draco \(4\.5&sigma; at the heaviest", "2026-11-25", "Draco σ = 9.55 ± 0.26 (Geha+2026); full-budget 5.2–11σ at 6.39; Crater II is disrupting"),
    (r"&sigma; = 9\.1 &plusmn; 1\.2 km/s \(the value in the script", "2026-11-25", "9.1 ± 1.2 is an uncited compilation value; use 9.55 ± 0.26 (Geha et al. 2026)"),
    (r"both clear it at only 2\.5&ndash;2\.8&sigma;", "2026-11-25", "20.3 row: Draco 1.5–4.3σ on the full budget, photometry-limited (explorer 2026-11-24)"),
    (r"The chart draws only A = 0\.029", "2026-11-25", "the plotter draws the archive knee (default) and the units hybrid, not A = 0.029 only"),
    (r"the disk never gets dense enough for C to move off its floor", "2026-11-25", "true only under the units-hybrid knee; at the archive default bright centres cross the knee"),
    (r"The green MOND line does follow the dots", "2026-11-25", "MOND runs 2–8 km/s high at every radius of DDO 154 at Υ = 0.5"),
    (r"sitting ~116&times; apart at V = 300", "2026-11-25", "the absolute gap at one V depends on the coefficients; only exponents are parameter-free"),
    (r"&#8776;4% error vs Freeman", "2026-11-25", "Σ₀ = a₀/2πG is the same number as a₀: like for like it carries a₀'s ≈13% gap"),
    (r"S &le; 2 on the three constructions built here, none of which signals", "2026-11-25", "three non-signalling constructions plus a fourth arm that reaches 2.67 by signalling"),
    (r"It has not been run against binned wide-binary data", "2026-11-25", "corner run against Chae 2023's two points: trend wrong at both ends (efe_free_corner_vs_chae2023_points.py)"),
    (r"we ran six tests that could have shown it wrong, and it lost all six", "2026-11-25", "five data tests plus one construction check (Bell/CHSH)"),
    (r"Just as Copernicus showed that Earth orbits the Sun \(not the reverse\), Synchronism", "2026-11-25", "the observer-free measurement view is the decoherence program's (Zeh, Joos, Zurek); MRH is vocabulary"),
    (r"critical exponents 2&times; off", "2026-11-25", "the category does not apply; inherited mean-field exponents miss by 1.3–1.6×"),
    (r"not evidence that the function itself is wrong within scope", "2026-11-25", "the scope was drawn after the tests came in"),
    (r"Galaxy dynamics \(N<sub>corr</sub>&asymp;1, γ=2\) lives in this regime", "2026-11-25", "where galaxies sit depends on the knee; γ = 2 is disfavoured ~2σ"),
    (r"only through second order at &#x03B3;&nbsp;=&nbsp;&frac12;", "2026-11-25", "at γ = ½ γx/(1+γx) and C are the same function; for γ ≠ ½ they agree to first order"),
    (r"<strong>What is plotted:</strong> C\(&#x03C1;\) = tanh", "2026-11-25", "the Crossover visualizer draws a γ axis with three bands, not a C(ρ) curve"),
    (r"The site uses eight kinds of label|All eight label systems", "2026-11-25", "ten label systems, four of them verdicts (scoreboard words and ledger classes added)"),
    (r"gnosis-research Session 63\) measured a different variable \(SNARC salience\)", "2026-11-25", "describe it plainly: a hand-coded salience score of AI agents in a companion project"),
    # Added 2026-11-24 (four visitor personas, 2026-11-24 log; explorer 2026-11-22 grid dispersion; survey rerun).
    (r"0 of 123</strong> reach|0 of 123 reach &#x03A9;<sub>m</sub> anywhere\.", "2026-11-24", "0/123 was the units-hybrid knee; at 0.028·V^0.5 111/123 exceed Ω_m (plotter_survey_at_archive_knee.py)"),
    (r"the pin the RAR refuted", "2026-11-24", "the γ = 2 pin is disfavoured ~2σ (ΔBIC ≈ +11 by galaxy, +2.7 with own Υ); +184 assumes independent points"),
    (r"not on how the orbit is deprojected", "2026-11-24", "both wide-binary groups frame the dispute as the semi-major-axis model; the companion rate is an in-house addition"),
    (r"TEST-04a disfavored 2\.4σ on σ₈ amplitude|DISFAVORED 2\.4σ on σ₈", "2026-11-24", "the 0.76 was calibrated to lensing S8; on the registered fσ₈ TEST-04a is underpowered (~0.9σ vs >3σ)"),
    (r"Below reach, not untested", "2026-11-24", "threshold kinematics reach the grid's natural |η| ≈ 0.03–0.14 (explorer 2026-11-22); below reach only by time-of-flight"),
    (r"subluminal for every field, which partly cancels", "2026-11-24", "sign depends on time step and stencil; a universal n = 2 coefficient does not cancel (explorer 2026-11-22)"),
    (r"off by ~2&times; in practice|off by ~2× in practice", "2026-11-24", "3D Ising vs mean field: β, ν, δ differ by 1.3–1.6×; mean-field α, η are zero"),
    (r"addresses this via einselection", "2026-11-24", "einselection explains the preferred basis, not the Born rule"),
    (r"one derived ingredient \(&#x03A9;", "2026-11-24", "Ω_m is an imported Planck measurement, not derived"),
    (r"bends from flat to steep", "2026-11-24", "ρ_crit is a reference density; the log-axis bend is at 2ρ_crit (γ = ½) or ~0.77ρ_crit/γ (large γ)"),
    (r"Currently on three tools", "2026-11-24", "Artifact Lesson is on six of seven tool cards; the Interactive Tools index is the list of record"),
    # Added 2026-11-22 (four visitor personas, 2026-11-22 log; explorer 2026-11-21 Bell+LIV pincer).
    (r"sharpest possible switch", "2026-11-22", "no gamma gives a sharp switch (10-90% width >= 1.17 dex); gamma = 2 is the earliest rise, not the sharpest"),
    (r"gentler, earlier-starting", "2026-11-22", "smaller gamma gives a LATER, gentler rise; the caption contradicted the regime label beside it"),
    (r"boundary zone where the framework says chemistry lives", "2026-11-22", "the gamma ~ 1 'boundary' reading is retracted"),
    (r"Start with Presence", "2026-11-22", "rho is density on every computing page; 'presence' was never turned into a measurement"),
    (r"captures density(→|&rarr;|->)coherence well", "2026-11-22", "the density law is Excluded; the beginner exit line contradicted the verdict"),
    (r"only Bell escape left|the only escape left", "2026-11-22", "three realist escapes remain (Wharton & Argaman 2020): foliation, retrocausal, superdeterminism; only the first is a forward tick"),
    (r"used everywhere else\s*\(equations\.ts\)", "2026-11-22", "the archive's fits use 0.028 V^0.5; equations.ts now states that form"),
    (r"neither is a validation badge|nine validation badges|the component is still called a validation badge|site&apos;s validation\s+badge taxonomy", "2026-11-22", "renamed status badge 2026-11-16"),
    (r"BCS superconductors, BECs, superfluids — undergo transitions", "2026-11-22", "He-4's lambda transition has a broad critical region; 'sharpest in nature' holds for BCS only"),
    (r"The A2ACW negative result", "2026-11-22", "untested on the page's own evidence: uninformative control; same-vendor pair was the stricter one"),
    (r"bare local construction gives 1\.98 &le; 2\)", "2026-11-22", "read as if 1.85 were Bell's bound"),
    # Added 2026-11-21 (four visitor personas, 2026-11-21 log; explorer 2026-11-20 RG smoothing length).
    (r"crossed the pre-registered kill threshold|A pre-registered falsification threshold was crossed|A pre-registered numerical threshold has been crossed", "2026-11-21", "no registry test was pre-registered (before the data); Kill Criterion Triggered means a threshold REGISTERED before the run", True),
    (r"Is Dark Matter Incomplete Decoherence\?", "2026-11-21", "Key Claims title used the quantum word the landing says C is not; retitled (archive paper title kept as a quotation)"),
    (r"Kubo susceptibility \(stat-mech near criticality\)", "2026-11-21", "a linear-response function is not a bounded sigmoidal map, and 'near criticality' contradicts the no-critical-exponents point"),
    (r"refits one free &#x03C1;<sub>crit</sub> <em>per galaxy</em>|refits one free ρ_crit per galaxy", "2026-11-21", "the default 0.028 V^0.5 knee refits nothing; the defect is circularity (V_flat as input), not a free parameter"),
    (r"one has been seen since 2017", "2026-11-21", "only GW170817 itself has an EM counterpart; 'one since 2017' read as a second event"),
    (r"Saurabh &amp; Desmond \(2024\) all", "2026-11-21", "no locator; could not be sourced, likely a recall error"),
    (r"recoverable via resynchronization\)", "2026-11-21", "conflates reversible dephasing (T2*, echo) with irreversible entanglement decoherence (T2)"),
    (r"RG as published, with &epsilon; pointwise inside the divergence, is not tested|Refracted Gravity as published is not tested by this item", "2026-11-21", "RG as published smooths over a free D (M&D 2016 s2.2); for D >= 1 pc the algebraic LLR reading IS RG; the pointwise reading is the one its authors disclaim", True),
    (r"Crossover zone \(N_corr = 3–11\)", "2026-11-21", "the code assigns crossover for 0.6 < gamma <= 1.4, i.e. N_corr ~ 2-11"),
    # Added 2026-11-20 (four visitor personas, 2026-11-20 log; explorer 2026-11-19; maintainer Oort run).
    (r"bounds the quadrature boost", "2026-11-20", "quadrature bounds the added VELOCITY by V_flat; the boost 1 + (V_flat C/v_b)^2 is unbounded; the 3.17 cap is floored division only"),
    (r"galaxy edges need 4", "2026-11-20", "4x = 13.7/3.17 used the sample maximum; the faintest galaxies need roughly twice the cap after error and trials"),
    (r"which the\s+Oort limit can see|leaves room for a few tens of percent at most|excluded by the Oort limit at the published knee", "2026-11-20", "the absolute boost cancels against lab G (measured at the same smoothed density); Oort/K_z data see its change with height", True),
    (r"Refracted Gravity calibrations \(the pointwise, non-covariant reading\)", "2026-11-20", "the LLR item smooths over 1-10 pc; RG as published (pointwise epsilon inside the divergence) is not tested by it"),
    (r">Inside Bell&apos;s limit<", "2026-11-20", "a local substrate with S <= 2 is excluded by loophole-free Bell experiments (Hensen et al. 2015, S = 2.42 +- 0.20)"),
    (r"Kill Triggered \(Reframed 2026-07-02\)|Disfavored 2\.4σ on σ₈ \(a GR-conditioned statistic\); ~0\.9σ", "2026-11-20", "TEST-04a renders from TEST04A_BADGE / TEST04A_BADGE_LABEL in ledger.ts: untested, underpowered as registered", True),
    (r"sapos;", "2026-11-20", "botched apostrophe substitution", True),
    (r"floored published knee|framework&apos;s asserted\s+&#x03C1;", "2026-11-20", "0.029*V^2 is a units slip, not published or asserted; the archive writes 0.028*V^0.5"),
    (r"two dwarf spheroidals \(Draco, Crater II|two gas-free dwarf galaxies \(Draco, Crater II\)", "2026-11-20", "Crater II is observed disrupting (Limberg+2025, ~7 sigma gradient); the dSph leg rests on Draco", True),
    (r"B<sub>max</sub> &#8818; 14 is excluded|20\.3 is excluded at fiducial M/L", "2026-11-20", "13.7 is a sample maximum; dwarfs do not close 20.3 (2.5-2.8 sigma)", True),
    (r"the form this site has used; the archive", "2026-11-20", "lead with the archive's 0.028*V^0.5; 0.029*V^2 is the units slip", True),
    # Added 2026-11-19 (four visitor personas, 2026-11-19 log; explorer 2026-11-18): summary layers lagging the ledger.
    (r"4\.9(&sigma;|σ) each|boosts of about 100 and 60|(≈|&asymp;|about) 14\.7\b|up to B<sub>max</sub> &asymp; 14\.7", "2026-11-19", "dSph masses used Wolf's projected coefficient on the 3D radius (4/3 too high): Draco 4.5, Crater II 4.2 sigma; cap excluded to ~11"),
    (r"the pin refuted on the RAR", "2026-11-19", "the gamma = 2 pin is disfavoured at about 2 sigma (+184 by point at frozen Upsilon; ~+11 by galaxy; +2.7 with own Upsilon)", True),
    (r"refutes three separate ways", "2026-11-19", "one of the three legs (gamma = 2) is now ~2 sigma; say 'two excluded, one disfavoured'", True),
    (r"[Ii]t is not a sharpness|, not a sharpness:", "2026-11-19", "gamma IS the width below ~1 (13 dex at 0.046, 1.9 at 1/2); what no gamma gives is a SHARP switch (floor 1.17 dex)", True),
    (r"log-density argument is physically motivated", "2026-11-19", "/parameter-derivations: the log argument is chosen, no derivation", True),
    (r"In every <em>quantitative</em> test the framework has run", "2026-11-19", "the tests used three inputs: density (refuted), acceleration (= MOND), chemistry proxies", True),
    (r"Some predictions held up\. Others failed", "2026-11-19", "0 confirmed: say 'some fits to existing data held up; no new prediction confirmed'", True),
    (r"The novelty is in unification", "2026-11-19", "a reparametrization is not evidence; each sector is fitted separately, so no unification is shown", True),
    (r"TEST-10 needs B &#x2265; 13\.7|robust statistic is the\s+maximum", "2026-11-19", "13.7 is a sample maximum, not a bound; 3-sigma bound 7.5 (5.7 after trials), dSphs to 14.7", True),
    (r"1&times;10<sup>&minus;8</sup> to 1&times;10<sup>&minus;7</sup></strong>|10<sup>&minus;8</sup>&ndash;10<sup>&minus;7</sup> at 2&sigma;", "2026-11-19", "measured Gaia gradient: 1e-8 at 1 pc, 3-6e-6 at 10 pc (explorer 2026-11-18)", True),
    (r"still (five|six) orders\b", "2026-11-19", "smooth >=100 pc variant: ~5e-5, about four orders (explorer 2026-11-18)", True),
    (r"with ~95% accuracy", "2026-11-19", "Casarotto+2016: 100% on the 150-subject benchmark, ~95% sensitivity in MCS; two numbers", True),
    (r"is a <strong>dichotomy</strong>, not a single constraint", "2026-11-19", "three horns: trilemma", True),
    (r"Validation badge: (MRH|descriptive)|Validation Badge: |not a validation badge", "2026-11-19", "renamed status badge 2026-11-16", True),
    # Added 2026-11-18 (four visitor personas, 2026-11-18 log): gamma onset, width limit, LLR CL, DR4 companion rate, CDM ratio, consciousness wording.
    (r"how fast that\s+switch flips", "2026-11-18", "gamma sets where the switch starts to turn, not how fast it flips (three tools say so)", True),
    (r"stops near 1\.(17|2) dex|width saturates near 1\.17", "2026-11-18", "1.17 dex is the gamma -> infinity limit; the width is 1.50 at gamma = 1, 1.33 at 2, 1.20 at 10", True),
    (r"without narrowing it", "2026-11-18", "raising gamma above 1 narrows the width a little (1.50 -> 1.33 dex from 1 to 2)", True),
    (r"acts as a width only below about 1", "2026-11-18", "the width keeps falling above gamma = 1, by 0.33 dex to its limit", True),
    (r"favours MOND\s+and the acceleration-keyed version equally", "2026-11-18", "an anomaly gives this framework no support over MOND (equal likelihood ratio = zero support)"),
    (r"rate is measurable \(RV monitoring; DR4 epoch astrometry\)", "2026-11-18", "DR4 cannot measure the companion rate in the 36 S1 systems (explorer 2026-11-17); it can in the parent if the false-flag rate is pinned", True),
    (r"4&times;10<sup>&minus;9</sup> to 4&times;10<sup>&minus;8</sup>", "2026-11-18", "the LLR transferable bound divided the central value; at the 2-sigma edge it is 1e-8 to 1e-7"),
    (r"about\s+3&times; the internal 0\.085", "2026-11-18", "Desmond's 0.25 dex is log-mass scatter, the internal 0.085 a velocity-width residual: no ratio", True),
    (r"testable: 'Yes — \$150K", "2026-11-18", "the EEG row cannot be tested until C has a measurement protocol", True),
    (r"8-way convergence", "2026-11-18", "seven approaches; the Consciousness Demo's eighth row is hollow (no critical point)", True),
    (r"&#x03B3; is the sharpness exponent", "2026-11-18", "gamma is not a sharpness (GAMMA_GLOSS)", True),
    (r"<h2>The Dissolution</h2>|Mind-Body: Dissolved<", "2026-11-18", "the page itself says 'Dissolved' would overclaim; headings now say 'Proposed Dissolution'", True),
    (r"B<sub>max</sub> &#8818; 14 excluded by SPARC dwarfs&rdquo;\. The Failed", "2026-11-18", "13.7 is one disc's maximum, not a bound; the bound is ~7.5 at 3 sigma (5.7 after trials)", True),
    # Added 2026-11-17 (four visitor personas, 2026-11-17 log): knee law, gamma gloss, Bell row, stale counts.
    (r"site-wide working value", "2026-11-17", "A = 0.029 on V^2 is the units hybrid, not the working value; the archive's 0.028 V^0.5 is the plotter default (see /critical-density#knee-laws-in-use)", True),
    (r"the knee is unreachable, and no length", "2026-11-17", "'unreachable' holds only for the A V^2 law under the coarse-graining reading; 45/122 discs cross the archive knee", True),
    (r"two cosmological results emerge", "2026-11-17", "a0 and Sigma0 do not follow from rho_crit or C; they are dimensional coincidences quoted alongside", True),
    (r"curve is a flat 3\.17&times; boost in gravity \(1\.78&times; in speed\) of the\s+baryon line", "2026-11-17", "the flat 3.17x boost is the units-hybrid setting only; condition on the calibration"),
    (r"sags like the gray one", "2026-11-17", "at the default archive knee the violet curve is near-Newtonian in bright centres and capped outside"),
    (r"published density law \(\u03B3 = 2, \u03C1_crit = 0\.029|published density law \(γ = 2, ρ_crit = 0\.029", "2026-11-17", "0.029 V^2 is the units hybrid, not the published law", True),
    (r"real disc it barely changes gravity", "2026-11-17", "at the archive knee the density law gives the wrong shape, not 'barely changes'", True),
    (r"The steepness of the S-curve", "2026-11-17", "gamma is not a steepness/sharpness: it sets the low-density slope and how fast C closes on 1 (GAMMA_GLOSS)", True),
    (r"sharpness sign inverted", "2026-11-17", "gamma is not a sharpness; say what the formula ranks backwards", True),
    (r"0\.33 at the default (&#x03B3;|\u03B3|γ)\)", "2026-11-17", "the Coherence Explorer default gamma is 1, C(rho_crit) = 0.60", True),
    (r"on every construction that does not signal", "2026-11-17", "QM does not signal and reaches 2 sqrt 2; scope to the three constructions built here", True),
    (r"the 6 &ldquo;Validated&rdquo; plus 3|prior 6 &ldquo;Validated&rdquo; claims", "2026-11-17", "6 demoted claims, only 2 confirmed to have carried a Validated badge (/autonomous-research 2026-11-14)", True),
    (r"Validation taxonomy, kill criteria", "2026-11-17", "badges were renamed status badges 2026-11-16; tooltip promised a section that does not exist", True),
    (r"exponent \+0\.5 is 3\.6&sigma;", "2026-11-17", "(0.5 + 0.16)/0.19 = 3.5 sigma on the printed numbers", True),
    (r"Ice cubes have high coherence", "2026-11-17", "C is density-keyed and ice is less dense than water: C(ice) < C(water)", True),
    (r"21&#x03C3;</strong> away on the\s+measurement error alone|~21&#x03C3; off on the measurement error alone", "2026-11-17", "21 sigma includes the anchor's +-0.02; measurement alone at the low-side 0.051 is 23 sigma", True),
    # Added 2026-11-16 (four visitor personas, 2026-11-16 log).
    (r"Survives, differs, unresolved|survives, differs, unresolved;", "2026-11-16", "a0(z) = cH(z)/2pi differs from constant-a0 MOND but not from LCDM+baryons (Mayer+2023): 'survives; does not discriminate'", True),
    (r"the literal lock DIED", "2026-11-16", "the sign lock holds for the substituted mean-density background and is absent in the covariant completions; say which object", True),
    (r"C names three different functions", "2026-11-16", "C names at least four functions (C_rho, C_g, C_a, and the consciousness C = f(gamma, D, S))", True),
    (r"label=\"Phenomenological Ansatz", "2026-11-16", "the headline form was run and lost (Failed as a density law; Reparametrization when keyed on acceleration or mean density)", True),
    (r"differs from the paper on one input setting|reproduction of their public code differs", "2026-11-16", "no claims about Saad & Ting's code on public pages before the authors have seen them", True),
    (r"Validation badge definitions \(canonical", "2026-11-16", "heading renamed 'Status badge definitions': the text says they are not verdicts", True),
    (r"\(the Coherence Explorer default\)|Coherence Explorer defaults to &#x03B3; = 0\.49", "2026-11-16", "the Coherence Explorer opens at a display value gamma = 1; 0.49 is a button (acceleration-keyed fit)", True),
    (r"ρ_crit = A × V_flat² \(V_flat is the steady", "2026-11-16", "First Encounter teaches the archive's 0.028 x V_flat^0.5 (the plotter default); V^2 was the units hybrid", True),
    # Added 2026-11-15 (researcher + technical-writer personas; dSph run maintainer/scripts/cap6p39_vs_dsph.py, PREREG c7d729c).
    (r"[Ww]hat reaches 6\.39 is weak lensing|only (weak )?lensing reaches 6\.39|only weak lensing reaches", "2026-11-15", "gas-free dSphs (Draco, Crater II) exceed 6.39 at 4.9σ each at M/L = 4 with no light rule; use BOUNDED_BOOST_JOINT", True),
    (r"boosts of 30(–|&ndash;)100 under any stellar M/L", "2026-11-15", "at M/L = 4 Draco excludes caps only to ~18.5 (3σ local), 14.7 after trials; 20.3 is excluded at fiducial M/L only"),
    (r"= tested, did not hold|[Pp]rediction exists, no data yet", "2026-11-15", "badge wording is single-sourced in statusLabels.ts (badgeOneLiner); Untested = not yet run against data"),
    (r"Your next step\s+is the\{' '\}\s*<Link href=\"/glossary\"", "2026-11-15", "the Beginner Path ends at step 5; the Glossary is a reference, not a sixth step"),
    # Added 2026-11-12 (graduate + researcher personas; 2.15 = 1.20·E(1) recomputed; Hill form checked by hand).
    (r"cH\(z\)/2&#x03C0; on the same anchor|cH\(z\)/2π on the same anchor", "2026-11-12", "2.15 is McGaugh's 1.20 × E(1); the framework's own cH(z)/2π is 1.86 (~9.8σ on the measurement error)", True),
    (r"a\s*<strong> Hill coefficient</strong>|γ is a Hill coefficient", "2026-11-12", "C is a Hill function of exponent 2γ in 1 + x only; near zero C ≈ γx for every γ, so 'Hill coefficient' describes the tail"),
    (r"One reading DR4 can still kill is not counted failed", "2026-11-12", "the EFE-free corner is not a defined model until a rule says which acceleration enters C (Milgrom 2011 is the one written rule)"),
    # Added 2026-11-11 (visitor personas; each traced or recomputed before retiring).
    (r"expert review|expert-review point|independent expert reviews|four independent reviews", "2026-11-11", "every credited review was a simulated-visitor persona (AI); traced through git and the visitor logs of 07-18/23/24"),
    (r"how sudden the switch is|how sharp its S-curve is|= sharper, more abrupt snap", "2026-11-11", "γ sets how early C rises; it narrows the rise modestly up to γ ≈ 1 and no value makes it sudden"),
    (r"0\.489[^\n]{0,40}2(\.2)?% from|is 2(\.2)?% away", "2026-11-11", "0.489 ± 0.11 (0.43–0.95 with nuisances refit) is consistent with ½; a % of central values is not a distance"),
    (r"McGaugh et al\. 2016 measured value", "2026-11-11", "0.057 dex is Li, Lelli, McGaugh & Schombert 2018 (M/L, D, i fitted per galaxy), abstract read 2026-11-11"),
    (r"&gt; 5\.9 E<sub>Pl", "2026-11-11", "LHAASO abstract (arXiv:2402.06009): E_QG,1 > 10 E_Pl; 5.9 had no source on file"),
    (r"all three candidate (conventions|choices)", "2026-11-11", "lensing excludes the framework's own cap under either reading of light, the 6.39 cap only if hidden baryons < ~6×; use LENSING_LEG_ASSUMPTION"),
    (r"See the 6 Protocols", "2026-11-11", "the page's own badge says they are not protocols: 6 proposed tests, 2 run, 4 never run"),
    (r"8 \"independent\" approaches|eight &ldquo;independent&rdquo; approaches", "2026-11-11", "the Consciousness Demo has seven approaches; the eighth has nothing to measure"),
    (r"alive, disfavoured, not novel", "2026-11-11", "the EFE-free corner is not a defined model until the argument of C is specified; use EFE_FREE_CORNER_STATUS"),
    # Added 2026-11-09 (visitor personas; each checked before retiring).
    (r"Pin γ=2 → refuted|Fit γ → MOND", "2026-11-09", "every γ is a MOND μ; γ = 2 vs McGaugh selects among MOND's functions"),
    (r"matches no MOND function", "2026-11-09", "tanh(γx) has the right limits for a μ; it only leaves the simple-μ family"),
    (r"<strong>emergent scale</strong>|a&#x2080; would emerge from the coherence", "2026-11-09", "a₀ ≈ cH₀/2π is posited, not derived from C", True),
    (r"S ≤ 2 on every arm", "2026-11-09", "one arm reaches 2.67, with signaling"),
    (r"lists 11 because", "2026-11-09", "Tier 1 has 13 cards"),
    (r"by about 3σ and far above", "2026-11-09", "one point on a curve running 0 to +5.8σ across Chae's bin; a σ needs the bin's g_N distribution"),
    (r"closes the last possible EFE discriminator|no live model that both fits", "2026-11-09", "the algebraic EFE-free corner is alive and disfavoured; use EFE_FREE_CORNER_STATUS"),
    (r"catalog-registered", "2026-11-09", "TEST-26 is numbered, not registered"),
    # Added 2026-11-10 (visitor personas + explorer 11-09; each checked before retiring).
    (r"Boufourou 2026 lean|and Boufourou 2026 lean", "2026-11-10", "Boufourou 2026 is withdrawn by its author (input was Chae's Newtonian mock); not a DR3 result"),
    (r"adopt or compare with (that one|Boufourou)", "2026-11-10", "the withdrawn paper's DR4 protocol is not a candidate"),
    (r"γ-sharp|&#x03B3;-sharp", "2026-11-10", "γ is knee position above 1, not sharpness; the family has no sharp member"),
    (r"five\s+numbered artifacts", "2026-11-10", "For Researchers numbers six artifacts"),
    (r"6\.39 included, even with all cosmic baryons counted", "2026-11-10", "the lensing leg carries a deflection-rule condition and Brouwer's own ×10 allowance; use LENSING_LEG_ASSUMPTION"),
    (r"second, untested wiring of the same equation", "2026-11-10", "plain checkbox label: an alternative way of plugging C in"),
    (r"visitor persona(’|\')s check on 18 elements", "2026-11-10", "a data page does not cite an unnamed persona as a source; the T_c row is untraced"),
    (r"simple stand-in built from each galaxy", "2026-11-10", "the plotter's gray line is SPARC's mass model since 2026-11-10"),
    (r"0\.58–0\.59", "2026-11-09", "peak slope vs log-density at γ = 2 is at C = 0.601"),
    (r"the disagreement sits in that one modelling step", "2026-11-09", "the flip is a separation-error setting in S&T's code; the crux is the contaminant fraction", True),
    # --- retired 2026-11-08 (maintainer, visitor 11-08 + explorer 11-07). Literature and verdict sentences that failed against primary
    #     sources or newer runs: (i) a0 prefactor attributions (McCulloch 0.99 cH, Verlinde cH0/6, Smolin a_L/8.3; Milgrom 2008 cites 2 pi a0 ~ cH0);
    #     (ii) gamma as sharpness (10-90 width stops at 1.17 dex); (iii) stale sigma numbers; (iv) the sample maximum as a bound.
    (r"same geometric factor|standard geometric factor", "2026-11-08", "authors print different prefactors; see /mond-unification#a0-prefactors", False),
    (r"he wrote cH|Milgrom[^.]{0,40}cH(&#x2080;|\u2080|₀|<sub>0</sub>)/6", "2026-11-08", "no source locates /6 in Milgrom 1983; Sanders & McGaugh 2002 print /6, Milgrom 2008 cites 2 pi", False),
    (r"hair-trigger|sharp snap|sharp cliff", "2026-11-08", "no gamma gives a sharp switch; the 10-90 width stops at 1.17 dex", False),
    (r"excluded at &gt; 10σ|excluded at > 10σ by the globular", "2026-11-08", "the EFE-free corner is ~3 sigma disfavoured, conditional on the mass model (explorer 10-30)", False),
    (r"900× under|1,400× under", "2026-11-08", "ratio to a near-zero r2; quote the 95% upper limit (r2 ~ 0.03: about 3x and 6x)", False),
    (r"interval reaching 23", "2026-11-08", "23 is the full-N interval; the galaxy-level one is [1.4, 20.8]", False),
    (r"B(_max|<sub>max</sub>) ≲ 14", "2026-11-08", "13.7 is a sample maximum; caps to about 7.5 are excluded at 3 sigma per disc, about 5.7 after trials", False),
    (r"same 36 binaries[^.]{0,120}1\.12|γ = 1\.12 ± 0\.25", "2026-11-08", "Saad & Ting v2 abstract: gamma = 1.00 (+0.24/-0.19)", False),
    (r"positive control nobody has run", "2026-11-08", "the known-good arm exists; the unrun control is the post-cutoff arm", False),
    # --- retired 2026-11-07 (maintainer, visitor 11-07 HIGHs): summaries left behind by the 11-06 Cassini revision.
    #     (i) "three of the six stay" (floor is 4: TEST-10, environment, TEST-25, Bell/CHSH); (ii) the galaxy-level intersection
    #     "narrow, not empty" (it is empty with SPARC's a0; 13-18 sigma without bulges too, compander_cassini_nobulge_profiled_a0.py);
    #     (iii) "both kills are convention-dependent" (TEST-10 is not); (iv) MOND "only sharper transitions (delta >= 4) survive"
    #     (fixed-a0; explorer 11-06: no delta <= 6 passes at profiled a0); (v) "the ln is cosmetic"; (vi) "explain all observed variance".
    (r"three of the six stay|[Tt]hree of six stay", "2026-11-07", "the rule-independent floor is 4 rows: TEST-10, environment, TEST-25, Bell/CHSH", False),
    (r"intersection is narrow, not empty", "2026-11-07", "with SPARC's a0 refit at each gamma the intersection is empty at galaxy level too", False),
    (r"both kills are convention-dependent", "2026-11-07", "TEST-10 fires at every candidate ceiling; only TEST-09 is convention-dependent", False),
    (r"only sharper transitions \((δ|&delta;) ≥ 4\) survive", "2026-11-07", "delta >= 4 passed only with a0 fixed; at SPARC-profiled a0 no delta <= 6 passes", False),
    (r"the ln is cosmetic", "2026-11-07", "the ln sets the power-law tail that makes gamma = 1/2 equal MOND's simple mu", False),
    (r"explain all observed variance", "2026-11-07", "MOND + M/L explains the rotation-curve variance tested, not all variance (clusters, Cassini)", False),
    # --- retired 2026-11-06 (maintainer): (i) the count range 3-8 / floor of 3. TEST-25's galaxy-level reopening ("gamma ~ 1.5-1.7
    #     passes both") came from sparc_cassini_q2.py's preparatory scan holding a0 = 1.03e-10 fixed; with a0 profiled from SPARC at
    #     each gamma, Cassini fails at 14.5-19.3 sigma for gamma 0.3-3 (maintainer/scripts/cassini_q2_at_sparc_profiled_a0_high_gamma.py).
    #     (ii) "Cassini-passing gamma ~ 1.5-2" and "a Newtonian null fails every gamma <~ 3" (the latter read the 10-06 bracket's
    #     upper edge; quasi-linear QUMOND gives 1.03-1.09 at gamma 3, so it is precision-dependent). (iii) visitor 11-06: TEST-10 listed
    #     as convention-dependent; LIV "16-28 is the range ... actually yields"; gamma-boundary "Z-polynomial null matches".
    (r"(?<![\d.])3(&ndash;|–| to |\\u2013)8 under|between 3 and 8 depending|Three survive every rule|The floor of 3 is", "2026-11-06",
     "the range is 4 to 8: TEST-25 does not move (Cassini fails at every gamma 0.3-3 once a0 is profiled from SPARC)", False),
    (r"Cassini-passing (γ|&#x03B3;) (≈|&asymp;|≳|&#x2273;) 1\.5", "2026-11-06",
     "no gamma up to 3 passes Cassini with SPARC's a0 at each gamma; the 'passing' window held a0 fixed", False),
    (r"(Newtonian )?null fails (the acceleration-keyed compander at )?every (γ|&#x03B3;) (≲|&#x2272;) 3", "2026-11-06",
     "gamma = 3 predicts 1.03-1.09 (quasi-linear QUMOND); a null excludes only gamma whose boost exceeds 1 + 2 sigma", False),
    (r"Two of the six \(TEST-09, TEST-10\) were convention-dependent", "2026-11-06",
     "TEST-10 fires at every candidate ceiling (ledger.ts row #2); only TEST-09 is convention-dependent", False),
    (r"16&ndash;28 is the range the", "2026-11-06", "the LIV range is 15-27 orders (alpha/pi = 2.3e-3)", False),
    (r"Z-polynomial null matches", "2026-11-06", "the Z-null run on the real rows fails (2026-10-31)", False),
    # --- retired 2026-11-05 (maintainer, visitor tech-writer HIGH): the glossary printed "4-8 under rules on file" while every
    #     footer printed "3-8" (the range moved to 3-8 on 2026-10-24 when TEST-25 joined it).
    # (r"4(&ndash;|–|\\u2013)8 under rules on file", ...) REVERSED 2026-11-06: the range is 4-8 again (see the 2026-11-06 block).
    # --- retired 2026-11-04 (maintainer, draining explorer 2026-11-02): the density-keyed free fit (gamma 0.046) has a
    #     global knee at 4.4e-6 Msun/pc3 below every disc (log regime; gamma and rho_c separately identified, corr +0.89);
    #     boost ~ rho^-0.10 beats a constant boost by dBIC +945. "Switched off", "fixed A = 0.029" and "only gamma/A" for this
    #     fit are wrong (gamma/A-only holds for the fixed-A family). Glossary Kill-Criterion examples TEST-03 R2 = 0.14 and
    #     TEST-04a ~0.55 were reclassified (misattribution; underpowered). TEST-04a is not "FAILED" (underpowered as registered).
    (r"switch(es|ed)? (its own |the )?(density[- ]dependence|effect) off|density[- ]dependence switched off", "2026-11-04",
     "the density fit keeps a weak response (boost ~ rho^-0.10, +945 vs constant boost), not switched off", False),
    (r"0\.046[^\n]{0,120}fixed A = 0\.029", "2026-11-04",
     "the gamma = 0.046 fit has a free global knee at 4.4e-6 Msun/pc3, not fixed A = 0.029", False),
    (r"observed R\\u00b2 = 0\.14, criterion triggered|measures \\u2248 0\.55, criterion triggered", "2026-11-04",
     "both glossary examples were reclassified (TEST-03 misattributed; TEST-04a underpowered as registered)", False),
    (r"FAILED &mdash; disfavored 2\.4", "2026-11-04",
     "TEST-04a is Underpowered as Registered, not Failed", False),
    # --- retired 2026-11-02 (maintainer, draining explorer 2026-10-31 P0): the chemistry table's rows were 23 properties
    #     over different samples, mostly mis-cited. Electrical conductivity +0.955 is session #81 r = -0.414 "WRONG SIGN";
    #     "electronegativity r = 0.979" is chemical softness (#118) against 1/IE; chi vs 1/gamma_optical is 0.94-0.96 and
    #     gamma_optical = 13.6 eV / IE. The Z-null was run on the 10 recoverable rows and FAILS ("not run on the real data" retired).
    (r"lectronegativ[^\n]{0,60}0\.979|0\.979[^\n]{0,40}lectronegativ", "2026-11-02",
     "0.979 is chemical softness (#118); chi vs 1/gamma_optical (= IE/13.6 eV) is 0.94-0.96", False),
    (r"lectrical conductivity', r: 0\.955|lectrical conductivity[^\n]{0,30}\+?0\.955", "2026-11-02",
     "electrical conductivity is session #81 r = -0.414, WRONG SIGN (Failed)", False),
    (r"null has not been run on the real data|real-data null is not run|no null run on the real rows|Null Model RUN \(2026-05-10\)", "2026-11-02",
     "the Z-null was run on the 10 recoverable property rows (explorer 2026-10-31) and fails", False),
    # --- retired 2026-10-31 (maintainer): the 10-30 GC "row differences" scores. A paired difference of residuals between two
    #     laws cancels the observed slope (d_A - d_B = s_B - s_A); shuffling s_obs reproduces every number (explorer 2026-10-30).
    #     8 sigma / 4.4 sigma / 6.6 sigma / 10.6 sigma / 10.8 sigma were model separations. Data-facing: gamma=2 ~ Newton,
    #     Newton vs MOND+EFE sign flips with r_t, EFE-free rows ~3 sigma worse than Newton. The -0.057 is the Webb r_t.
    # 2026-10-31 chemistry: the polynomial-in-Z null (2026-05-10) was run on synthetic sqrt(Z)/log Z/Z^(1/3) curves, Z = 1-50,
    #     never on the chemistry rows; and "near-monotonic in Z" is false across the table (Lothar Meyer atomic-volume curve).
    (r"near-monotonic (in|functions of) (atomic number )?Z|polynomial in (atomic number )?Z matches|polynomial in atomic number matches|comparable r on density-monotonic rows|matches every r to within 0\.07|any monotone function of Z reaches", "2026-10-31",
     "the Z-polynomial null ran on synthetic curves, not the rows; the reason r is not evidence is the post-hoc theta_D proxy", False),
    (r"10\.6σ|10\.8σ|0\.147 ± 0\.014|0\.184 ± 0\.017", "2026-10-31",
     "GC paired differences cancel s_obs; the EFE-free corner is ~3 sigma disfavoured vs Newton (refit), not 10.6 sigma", False),
    (r"systematics floor every law|−0\.037 ± 0\.005|γ&nbsp;=&nbsp;2 by 4\.4σ|separated from both at 6\.6σ", "2026-10-31",
     "the -0.057 Newton offset is the catalogue (Webb+2013) tidal radius; the 8/4.4/6.6 sigma were model separations", False),
    (r"CLOSED BY GLOBULAR CLUSTERS|corner is closed by globular|closes the external-field-free corner|With the corner closed", "2026-10-31",
     "globular clusters disfavour the EFE-free corner at ~3 sigma, conditional on the mass model; not closed", False),
    # --- retired 2026-10-30 (maintainer): glossary "every executed test" uses density (galaxy kills keyed on acceleration;
    #     Equation Anatomy retired it 10-04, the glossary kept it); "six-step tour" (eight steps); Step 2 "critical density" title;
    #     alpha/pi ~ 1e-2 and "16-28 orders" (alpha/pi = 2.3e-3, gap 15-27); the TEST-09 sweep at 2 decimals (|dn| = 0.297 at 5.389,
    #     edge at B_max ~ 5.31, so "<~ 5.4" and "lands on it" were rounding artefacts; sigma-distances 3.4/2.6 used sigma = 0.12);
    #     the non-physicist summary's "far too much to be a fluke" (criterion margin ~1 sigma) and "slower growth ... disfavored"
    #     (mechanism withdrawn 2026-08-11); "kill fired 3.3 sigma" (3.3 sigma is prediction-data, not the criterion margin);
    #     the TEST-10 "M/L-free pair NGC 3741, ESO 444-G084" (ESO 444 is 1.65 sigma under its inclination; explorer 2026-10-29)
    (r"In every executed test: physical density|Every test on this site uses", "2026-10-30",
     "galaxy kills key C on acceleration; say 'every density-keyed test'", False),
    (r"six-step tour", "2026-10-30", "Equation Anatomy has eight steps; don't hard-code a count on another page", False),
    (r"Normalize by critical density", "2026-10-30", "rho_crit is a reference density, not a critical point", False),
    (r"16(&ndash;|–|-| to )28 (OOM|order)|&#x03B1;/&#x03C0;&nbsp;~&nbsp;10<sup>&#x2212;2</sup>|α/π&nbsp;~&nbsp;10<sup>(&#x2212;|−)2</sup>|O\(α/π\) ~ 10⁻²", "2026-10-30",
     "alpha/pi = 2.3e-3; against 1e-18..1e-30 the gap is 15-27 orders", False),
    (r"&#8818;(&nbsp;| )5\.4\b|≲ 5\.4\b|below about 5\.4|ceilings of 5\.4 and above", "2026-10-30",
     "TEST-09 class-exclusion edge is B_max ~ 5.31 (|dn| = 0.300); 5.389 gives 0.297", False),
    (r"\|(&Delta;|&#x0394;|Δ)n\|(&nbsp;| )=(&nbsp;| )0\.30(?!\d)|0\.30/0\.12|0\.41/0\.12|lands exactly on it|this lands on it", "2026-10-30",
     "unrounded sweep: |dn| = 0.406 / 0.297 / 0.260, sigma-distances 3.3 / 2.5 / 2.2", False),
    (r"by far too much to be a fluke|slower growth of cosmic structure\) is disfavored", "2026-10-30",
     "TEST-09 criterion crossed by ~1 sigma (3.3 sigma is prediction-data); the growth mechanism was withdrawn 2026-08-11", False),
    (r"kill fired (at )?3\.3σ|registered kill fired 3\.3", "2026-10-30",
     "3.3 sigma is the prediction-data separation; the kill line is crossed by ~1 sigma", False),
    (r"two gas-dominated dwarfs \(NGC 3741, ESO 444-G084|NGC 3741, ESO 444-G084, both gas-dominated", "2026-10-30",
     "with D/i/M/L propagated the robust trio is NGC 2915, NGC 3741, UGC 06667; ESO 444-G084 is 1.65 sigma; condition is the gas census", False),
    # --- retired 2026-10-29 (maintainer): "constant a0 excluded at any level (5 sigma)" (ambiguous: "level" meant normalisation,
    #     read as CI level; the bins are pixel-read and the exclusion is Ciocan's own apparent-a0 result); the bare "a0 derivation
    #     within 13%" bullet under a Failed card; Key Claims' declaratives under Failed/Speculative badges; the "Not: Just notation"
    #     heading that contradicted "MOND in different notation"; TEST-04a's "DISFAVORED 2.4 sigma" status on Decisive Tests
    #     (Tier 1 says Underpowered as Registered); the plotter's queued-Bessel note (implemented today); the "Two of them fired
    #     only under the site's choice of cap" sentence (true for TEST-09, false for TEST-10)
    (r"excluded by (Ciocan&apos;s bins|the bins) at any level|\(n = 0\) at any level|a&#x2080; growing <em>faster</em> than\s+H\(z\)\.", "2026-10-29",
     "ambiguous 'at any level' (normalisation, not CI level); state 'with the normalisation free', the bar convention and that it is Ciocan's own apparent-a0 result", False),
    (r"a&#x2080; derivation within 13%", "2026-10-29",
     "a0 = cH0/2pi is Milgrom's coincidence, not a derivation", False),
    (r"it&apos;s the coherence gradient at the\s+transition|are not mysterious\. They are synchronization phenomena", "2026-10-29",
     "mechanism stated as fact under a Failed/Speculative badge; write it as 'proposed'", False),
    (r"claim: 'Just notation'|claim: 'Just philosophy'", "2026-10-29",
     "list-of-disclaimers heading that reads as a defence; the fitted equations ARE notation", False),
    (r"DISFAVORED 2\.4σ on σ₈", "2026-10-29",
     "TEST-04a's state is Underpowered as Registered on every page; the 2.4 sigma is a GR-conditioned sigma8 statistic", False),
    (r"a Bessel-function implementation is queued", "2026-10-29",
     "the Freeman thin-disk curve was implemented 2026-10-29", False),
    (r"fired on galaxy rotation data only under the site&apos;s choice of cap", "2026-10-29",
     "TEST-10 fires under every candidate cap on rotation curves (2 galaxies M/L-unconditionally at 6.39); only TEST-09 is cap-dependent", False),
    # --- retired 2026-10-27 (maintainer): door #3 bound "15-30 orders" (nucleons via Borexino 11C make it 15-38, explorer
    #     2026-10-26); the /for-researchers lead's "BTFR-forced V^-2 excluded at ~10 sigma by the same measurement" (the 10 sigma is
    #     for the Jeans-construction knee estimator, not MOND's transition density: ledger 2026-10-14); a public-page process note
    #     that claimed the footer carried a qualifier it did not; the Key Claims legend's paraphrase of Speculative; a status baked
    #     into a learning-path title; the MRH "predicts specific decoherence patterns" sentence (no rate, basis or environment
    #     model); the DESI growth negative titled "Secondary" on the citable list (mechanism withdrawn 2026-08-11)
    (r"15(&ndash;|–|-)30 orders", "2026-10-27",
     "door #3 is excluded 15-38 orders below the natural rate once nucleons are included (Borexino 11C: D/D_Pl < 4e-39)"),
    (r"BTFR-forced V<sup>&minus;2</sup> is excluded at ~10&sigma; by the same measurement", "2026-10-27",
     "the ~10 sigma is for the Jeans-construction knee estimator; MOND's transition density is a different object (ledger 2026-10-14)"),
    (r"simulated-visitor passes\s+have now flagged the footer|the footer now carries the\s+qualifier", "2026-10-27",
     "process note claiming a footer qualifier that did not exist until 2026-10-27; keep process notes off reader-facing pages", True),
    (r"Speculative</Link> = not yet testable", "2026-10-27",
     "canonical wording: conceptual proposal without quantitative test (Honest Assessment)"),
    (r"Decisive Tests: Status \(none active\)", "2026-10-27", "a status baked into a title; the label is now 'Decisive Tests (none currently running)'"),
    (r"predicts specific decoherence patterns at the MRH boundary", "2026-10-27",
     "no rate, basis or environment model exists; the MRH page now says so (door #3 is a direction, excluded at its natural rate)", True),
    (r"Secondary: the DESI growth-suppression negative", "2026-10-27",
     "the mechanism behind fsigma8 = 0.418 was withdrawn 2026-08-11; not citable, kept as a power calculation"),
    # --- retired 2026-10-26 (maintainer): TEST-26 kill worded as "requires the crossing" (the sign lock also forbids thawing;
    #     a thawing-only DR3 would kill the family without firing that text); rho_crit as "the transition point"; C's endpoints
    #     as quantum (C -> 0) / classical (C -> 1), which is backwards against degeneracy (n lambda^3 >~ 1 at HIGH density)
    (r"requires (that|the|a)\s+(w = (&minus;|−)1\s+)?crossing|crossing holds and tied", "2026-10-26",
     "TEST-26 kill: DR3 excludes Lambda in the thawing or crossing direction (w0 > -1 with wa < 0, crossed or not)"),
    (r"V_flat\\u00B2: the transition point|The transition point, unique|transitions from quantum \(C", "2026-10-26",
     "rho_crit is a saturation knee / reference density, and C runs uncorrelated -> collective, not quantum -> classical"),
    (r"sharpness of the quantum-classical transition", "2026-10-26",
     "gamma = 2/sqrt(N_corr) is audited-negative and C's endpoints are not quantum/classical"),
    # --- retired 2026-10-24 (maintainer): count range 4-8 (TEST-25 galaxy-level delta omitted); galaxy-level +10.9 described as
    #     gamma=2 vs free gamma (it is vs McGaugh nu, equal k: the passage a persona's "+6.2" grew from); "fit improvement is zero";
    #     0.086 "CDM-consistency suspended" (explorer 2026-10-23: not a BTFR scatter at all)
    # (r"(?<![\d.])4(&ndash;|–| to )8 under", ...) REVERSED 2026-11-06: TEST-25's galaxy-level reopening came from a fixed-a0 scan.
    (r"compares\s+&#x03B3; = 2 with free &#x03B3;", "2026-10-24",
     "the galaxy-level +10.9 compares gamma=2 with McGaugh's nu (equal parameter counts): 166 x ln(RSS ratio)"),
    (r"the fit improvement is zero", "2026-10-24", "free gamma vs McGaugh: delta chi^2 = -0.84 (negligible, not zero)"),
    (r"CDM-consistency (verdict is )?suspended|verdict suspended 2026-10-09|CDM-consistency suspended", "2026-10-24",
     "0.086 is independent of V (shuffled-V 0.0870 vs 0.0864): not a BTFR scatter, so no CDM verdict (explorer 2026-10-23)"),
    # --- retired 2026-10-23 (maintainer): covariant RG "unchecked"/"what this framework lacks"; TEST-02 "~80x below";
    #     refutation defined as external-data-only; A2ACW 1.4% "upper bound"; landing quantum equivalence; gamma "sharpness" slider;
    #     0.446 as the gamma->inf limit; unhedged "5 independent roots"
    (r"which is exactly what this framework|covariant completion(&apos;s|'s| is)\s+(lunar-ranging status is )?unchecked", "2026-10-23",
     "covariant RG (Sanna+2023) is omega=-1 Brans-Dicke: Cassini gamma=0 (4e4 sigma), Nordtvedt eta=1, |Gdot/G| >= 0.99 H0; explorer 2026-10-22"),
    (r"80\s?(×|&times;)\s+below\s+(the\s+)?(Gaia|systematics)", "2026-10-23",
     "TEST-02's density branch is identically null (gamma_g = 1); 0.05-0.4% needs a knee no other page uses"),
    (r"executed on external data against a registered criterion", "2026-10-23",
     "the 6 includes the Bell/CHSH construction check; rule = stated failure condition, actually run, failed (glossary)"),
    (r"it is an upper bound on what|figure is therefore both an upper bound", "2026-10-23",
     "A2ACW calibration specificity 0/6: the filter removes real discoveries too, so the 1.4% bounds nothing until the post-cutoff arm"),
    (r"Born rule: equivalent to Zurek", "2026-10-23",
     "/measurement-without-observers is Speculative (no rate parameter) since 2026-10-22"),
    (r"<strong>Transition sharpness</strong>", "2026-10-23",
     "gamma sets the initial slope and saturation rate; at large gamma it relocates the knee (degenerate with rho_crit)"),
    (r"0\.446 as γ→∞", "2026-10-23", "the gamma->inf limit of max dC/dln x is 0.448 (max u sech^2 u)"),
    (r"(?<!most )(?<!at most )from 5 independent roots", "2026-10-23", "say 'at most 5 independent roots' (dp-gated recount)"),
    # --- retired 2026-10-22 (maintainer): unscoped density-keyed exclusion; unscoped "RG is not excluded"; "6 Testable Protocols"
    (r"already excluded twice|<strong>Refracted Gravity is not excluded:</strong>", "2026-10-22",
     "scope it: +2843 is the algebraic g = g_bar/C on this framework's permittivity; RG passes GCs but its disc calibrations fail dSphs (explorer 2026-10-21); see /test-catalog#what-excluded-covers"),
    (r"6 Testable Protocols", "2026-10-22",
     "the body calls them experiment classes, and the mechanism has no rate parameter (Speculative)"),
    # --- retired 2026-10-21 (maintainer): demoted-claims tally; A2ACW roles; Hubble-type p mislabelled as environment;
    #     unscoped "one distinct prediction"; 1,703 phrasings the 10-16 rule missed; forced-convergence RMS; w(0) at Omega_m 0.30
    (r"6 former (&ldquo;|\"|“|‘|&apos;)Validated", "2026-10-21",
     "only 2 of the 6 demoted claims are confirmed to have carried Validated (explorer 2026-10-20); say '6 demoted claims'"),
    (r"Model versions are not recorded|Which one is right has not been traced", "2026-10-21",
     "LV T3 records Sonnet 4.5; S662's 'human audit' traced and wrong (explorer 2026-10-20)"),
    (r"p-value for environment effect|significance of environment effect|environment-dependent scatter is real and statistically significant|The effect is real and statistically significant", "2026-10-21",
     "p = 5e-6 / R^2 = 0.14 is Hubble type vs RAR scatter (S376-378), structural per S381; environment run gives r^2 = 0.0001"),
    (r"in fact met its own registered criterion", "2026-10-21",
     "TEST-05's type leg was rejected by a morphology effect; its environment leg (the framework's prediction) is null"),
    (r"one genuinely distinct\s+external-field prediction|is the genuine discriminator", "2026-10-21",
     "refraction / ambient-density predictions live on the density-keyed branch already excluded by SPARC and LLR; untested, cannot move Bucket 0"),
    (r"1,703 chemical phenomena|across 1,703|from 1,703 phenomena|Explore 1,703 phenomena|1,703 phenomena include", "2026-10-21",
     "1,703 is a session counter; say ~1,700 chemistry sessions"),
    (r"root-mean-square spread about 0\.50 is|All fall within &#x00B1;0\.03 of 0\.50", "2026-10-21",
     "a spread around a midpoint fixed by definition is not agreement; dropped from /consciousness-demo"),
    (r"&minus;1\.24, not the", "2026-10-21",
     "w(0) at gamma = 2 is -1.256 at Omega_m = 0.315; -1.24 is the Omega_m = 0.30 value", True),
    # --- retired 2026-10-20 (maintainer): stale glossary fsigma8 (missed by the 10-10 sweep: lowercase \u00b1, rounded value);
    #     LambdaCDM fsigma8 mis-rounding; tanh(negative u); door-3 wording; environment-run IDs; landing step 6; Youden range
    (r"0\.55\d?\s*(±|&plusmn;|\\u00[bB]1)\s*0\.06", "2026-10-20",
     "LRG1 fsigma8 is 0.516 +0.057/-0.066 (QSO-row value retired 2026-10-10; the glossary kept it until 2026-10-20)"),
    (r"(ΛCDM|&Lambda;CDM|\\u039bCDM)[^.]{0,20}0\.474", "2026-10-20",
     "DESI DR1 Table 11 fiducial is 0.4733, i.e. 0.473"),
    (r"very negative u it returns", "2026-10-20",
     "tanh -> -1 as u -> -inf, and u = gamma ln(1+x) is never negative here"),
    (r"probably closed, not shown closed", "2026-10-20",
     "explorer 2026-10-19 computed the L3 striction term; the in-disc L3 door is closed by LLR"),
    (r"carried on\s+this site as", "2026-10-20",
     "the environment run is TEST-03s on this site (archive: S177 / TEST-08)"),
    (r"The registered TEST-08 gives", "2026-10-20",
     "site TEST-08 is the Freeman-law card; the environment run is TEST-03s"),
    (r"Glossary</Link> \(step 6\)", "2026-10-20",
     "the Glossary has been a companion, not a path step, since 2026-10-08"),
    (r"0-to-1 score", "2026-10-20",
     "Youden's J runs from -1 to 1; the site quotes negative J"),
    (r"47 genuine contributions", "2026-10-20",
     "the 47 are internal-consistency survivors, not discoveries"),
    (r"cheap prediction &mdash; <strong>γ = 2 for every resolved-member", "2026-10-20",
     "the ladder pre-check (explorer) found dSphs below every admissible knee and open clusters ambient-capped"),
    # --- retired 2026-10-19 (maintainer): taxonomy and badge drift; consciousness body vs header; measurement page
    (r"Failed — all \$\{EXECUTED_COUNT\}", "2026-10-19",
     "the Tier 1 badge covers only the tests whose kill fired; TEST-04a is underpowered as registered, not Failed"),
    (r"found to operate at exactly C", "2026-10-19",
     "Gnosis measured SNARC salience (0.640), not C; three numbers for one system, none of them C"),
    (r"<strong>Feasibility:</strong> High", "2026-10-19",
     "the EEG test needs an EEG-to-C calibration first; none exists"),
    (r"34 falsifiable predictions", "2026-10-19",
     "the 34 consciousness predictions inherit untestable-as-stated"),
    (r"is why measurements produce\s+definite outcomes", "2026-10-19",
     "irreversibility is decoherence; it does not select an outcome"),
    (r"squashes any number into the range 0", "2026-10-19",
     "tanh maps to (-1, +1); C lands in [0, 1) only because its input is non-negative"),
    # --- retired 2026-10-15 (maintainer): stale fragments next to their own corrections
    (r"Both derivations agree", "2026-10-15",
     "Session #91's Freeman route is the same relation (Σ₀ = a₀/2πG), not an independent derivation"),
    (r"underivable amplitude, or supersession|unmotivated amplitude, or supersession", "2026-10-15",
     "a replaced test is Superseded, not Withdrawn (one definition)"),
    (r"Blanchet (&amp;|&) Novak \(2011\) supplies", "2026-10-15",
     "B&N 2011 computed the prediction; the measured Q₂ = (3±3)e-27 is Hees, Folkner, Jacobson & Park 2014"),
    (r"robust empty intersection(?! \[empty only)", "2026-10-15",
     "empty only with SPARC points independent; at galaxy level the interval reaches γ ≈ 1.7 and the intersection is narrow"),
    (r"snaps rather than fading", "2026-10-15",
     "contradicts /first-encounter; tanh is gradual at γ ≈ ½"),
    (r"Session #89 derived &#x03A3;&#x2080; independently", "2026-10-15",
     "Σ₀ = a₀/(2πG) is the same number rewritten"),
    # --- retired 2026-10-14 (maintainer): effective-N not propagated; Jeans-knee 10σ read as anti-MOND; RG identity scope
    (r"MOND(&apos;|\\'|')s required V<sup>&minus;2</sup> at ~10", "2026-10-14",
     "the 10σ excludes a V⁻² law for the Jeans-construction knee, not MOND's transition density (V⁻² by construction under the BTFR)"),
    (r"separately excluded by SPARC alone|categorically rejected regardless", "2026-10-14",
     "γ = 2 is ΔBIC +184 with points independent, ≈ +11 by galaxy (1.6–2.2σ): disfavoured at the threshold, not excluded"),
    (r"permittivity identical to C<sub>&#x03A9;</sub> in closed form\. The Galaxy", "2026-10-14",
     "RG's ε equals the floored Hill C_Ω, not the headline tanh(γ ln(1+x)); they coincide only at γ = ½ with the knee doubled"),
    (r"kept here because this is its citable form", "2026-10-14",
     "a withdrawn magnitude (240×–300,000×) cannot be the citable form; cite the measured exponent −0.16 ± 0.19"),
    # --- retired 2026-10-13 (maintainer): internal-process language read as outside authority; TEST-25 channel; DESI hedge; demo stats
    (r"(pending|gates on|gated on|routed to|GATES ON)\s+(dp|DP)\b|\bdp(\\'|&apos;|')s call|dp-gated|dp-adopted", "2026-10-13",
     "bare 'dp' is never introduced on most pages; write 'the project lead' (glossary #dp keeps the handle)"),
    (r"visiting researcher|external-reviewer (pass|point)|external researcher review", "2026-10-13",
     "these were simulated visitor personas, not outside reviewers; say 'simulated-visitor ... persona' or 'simulated-reader review pass'"),
    (r"(?<![-\w])[Vv]isitor (researcher |graduate-physics |grad-student )?(persona|pass)\b", "2026-10-13",
     "persona attributions must say 'simulated-visitor' so they cannot read as external review"),
    (r"slow simple-μ return that Cassini excludes", "2026-10-13",
     "Cassini constrains the EFE-induced Q2, set near the Sun's MOND radius (~7,000 AU), not the high-g return tail (McGaugh's nu fails too)"),
    (r"should be re-verified against the\s+paper", "2026-10-13",
     "DESI DR2 (w0, wa) read from Table 5 of arXiv:2503.14738 v3 on 2026-10-13"),
    (r"8 approaches on 0\.499", "2026-10-13",
     "the 'phase transition (none exists)' row is excluded: 7 approaches, 0.501 +/- 0.010"),
    # --- retired 2026-10-12 (maintainer): Ciocan sigmas divided 95% CIs; A2ACW desk counterfactual read as a run; cH0/2pi "inside +/-5%"; TEST-04a badge; GW bound; tool-index drift
    # 2026-10-19: the 10-12 rule here retired "9.4σ/9.8σ" and so enforced a double conversion (the explorer's script
    # already used 1σ = 0.051/0.061). Inverted: the doubled values are now the retired ones. A lint can lock in an error.
    (r"~1[89]\s*(σ|&sigma;|&#x03C3;) low", "2026-10-19",
     "Ciocan level rows are 9.4σ / 9.8σ (1σ = 0.051 low side, anchor carried); ~19σ/~18σ converted the 95% CI twice"),
    (r"anchor-dominated", "2026-10-12",
     "the a0(z) slope is anchor-free (adding the anchor moves n by 0.05); the row is estimator-dominated"),
    (r"surveys disagree|disagree with each other by more than either", "2026-10-12",
     "RC100 (n = 0.0 +/- 0.5) is 1.4 sigma from Ciocan's bins; its error is too wide to test either"),
    (r"Result: (<strong>)?0 of 6", "2026-10-12",
     "the temporal-asymmetry 0/6 was a desk counterfactual, not a run"),
    (r"0 / 6 caught", "2026-10-12",
     "the temporal-asymmetry 0/6 was a desk counterfactual, not a run"),
    (r"The methodology finding is: AI-AI", "2026-10-12",
     "its support is observational and a desk counterfactual; the 'more capable agents' half is untested (post-cutoff arm unrun)"),
    (r"inside the (&plusmn;|±)5% the H", "2026-10-12",
     "cH0/2pi sits 3-12% below the fit's scale; closing 12% needs H0 ~ 76, above SH0ES"),
    (r"1\.5σ on Registered fσ₈", "2026-10-12",
     "1.5 sigma is prediction-to-data; the registered threshold is exceeded by ~0.9 sigma"),
    (r"\|α\| < 3\.0 × 10⁻¹⁵", "2026-10-12",
     "the GW170817 bound is asymmetric: -3e-15 < dc/c < +7e-16"),
    (r"Jump to First Encounter \(Step 2\)", "2026-10-12",
     "beginners read 'Step 2' as having skipped Step 1"),
    (r"1,703-phenomena table", "2026-10-12",
     "1,703 is a session counter; the explorer has 23 curated rows and the source table is unpublished"),
    # --- retired 2026-10-10 (maintainer): TEST-04a LRG1 ratio was DESI Table 9's QSO row; plotter "RAR-preferred" simple-nu; 35-min path total
    (r"1\.16\s*(±|&plusmn;|\\u00B1)\s*0\.13", "2026-10-10",
     "DESI DR1 Table 9 LRG1 ratio is 1.09 +0.12/-0.14; 1.16 +/- 0.12 is the QSO row (z = 1.49), carried as LRG1 since 2026-05-26"),
    (r"0\.550\s*(±|&plusmn;)\s*0\.062", "2026-10-10",
     "LRG1 fsigma8 is 0.4733 x 1.09 = 0.516 +0.057/-0.066, not 0.550 +/- 0.062"),
    (r"sits 2\.1(σ|&sigma;) (below|from) (LRG1|the data|the DESI)", "2026-10-10",
     "on the LRG1 row the prediction sits ~1.5 sigma from the data, not 2.1"),
    (r"the RAR-preferred choice", "2026-10-10",
     "the plotter's green curve is the simple-nu of Famaey & Binney 2005, not the RAR fit function (McGaugh's nu)"),
    (r"~35 min", "2026-10-10",
     "the five Beginner step times sum to 37 min"),
    # --- retired 2026-10-06 (maintainer): wide-binary "split"; lensing 1.71x; summary-box "decisive on real data"; QM-interpretation overreach
    (r"(each|whichever) outcome spares one (branch|realization)|leaves the (acceleration )?branch standing", "2026-10-06",
     "at the SPARC gamma the acceleration branch is already failed via TEST-25 (same QUMOND+EFE physics); DR4 is a one-parameter squeeze, not a split"),
    (r"1\.71\s*(×|&times;|x)", "2026-10-06",
     "the lensing kill of 1/Omega_b was read off a represented curve; on the published KiDS bins it is census-conditional; the dSphs carry the kill"),
    (r"Every decisive test it ran on real data", "2026-10-06",
     "row #3 (gamma=2 pin) is at threshold galaxy-level and row #6 is a construction check; say 'every test it executed'"),
    (r"\(Oort, LLR\)", "2026-10-06",
     "Oort is a knee-specific statement (published knee only); the TEST-02 density branch leads with 'identically null in the ratio; excluded by SPARC and LLR'"),
    (r"Every QM interpretation", "2026-10-06",
     "false of Many-Worlds, relational QM, Bohm, GRW/CSL, decoherence; state it as the framework's motivating wager"),
    # --- retired 2026-09-25 (maintainer): CHSH bound attributed to no-signaling; fixed-radius n -> 2 as universal; stale bottom line
    (r"every no-signaling construction built", "2026-09-25",
     "the CHSH S <= 2 bound comes from locality (factorisability), not no-signaling; quantum and PR boxes are no-signaling above 2"),
    (r"deep limit is n \u2192 2 \(verified numerically", "2026-09-25",
     "n -> 2 holds only at a common measurement radius; a Keplerian law gives n = 2/(1-alpha), 4 at fixed g_bar"),
    (r"best results come from\s+cosmology", "2026-09-25",
     "the ledger has the cosmology sector as LCDM where it lives and excluded where it differs"),
    (r"exclude[sd]? the (ceiling|cap) under every (convention|choice)\b", "2026-09-25",
     "lensing excludes all three Omega_m-based caps; the no-CDM 1/Omega_b = 20.3 cap passes at 1e-14 with allowances"),
    # --- retired 2026-09-24 (maintainer): meta-statements that drifted; cross-sector gamma; EFE direction; rho_crit restatement
    (r"independently pin the framework", "2026-09-24",
     "galaxy gamma=0.489 is acceleration-keyed, cosmology gamma is mean-density-keyed: two variables, not one parameter pinned twice"),
    (r"algebraic fact (with|&mdash;) two faces|algebraic fact with two faces", "2026-09-24",
     "same: one special point of the function family in two different variables"),
    (r"defend the ratio to the Newtonian residual", "2026-09-24",
     "Newton's residual is +0.021 +/- 0.027 under Plummer; quote residuals, not ratios"),
    (r"a transferable null in the literature&apos;s own units", "2026-09-24",
     "the GC window is L2-conditional (under L3 18/27 verdicts flip, no knee passes)"),
    (r"Three of those four labels are absent", "2026-09-24",
     "Kill Criterion Triggered / Failed / Ceiling Exceeded / Empty Intersection are all in the legend now"),
    (r"(on|over) highlighted\s+terms on any page", "2026-09-24",
     "hover terms are deployed on 2 pages, not all"),
    (r"Without the EFE the figure would be ~18%|is the EFE-free figure", "2026-09-24",
     "~18% in v = sqrt(1.4) is the EFE-INCLUDED QUMOND number; without the EFE the boost is several times larger"),
    (r"sign of the exponent is inverted|The exponent is inverted, the magnitude", "2026-09-24",
     "restated 2026-08-28: measured knee is velocity-independent; V^+2 is a wrong exponent (~11 sigma), 240-300,000x withdrawn"),
    (r"&#x03B3; \(gamma\) is the single parameter that determines", "2026-09-24",
     "gamma = 2/sqrt(N_corr) is refuted (wrong-sign correlation); state it as the proposal"),
    (r"The six tools above are grounded in", "2026-09-24",
     "three of the six are Audited-Negative on their own pages"),
    # --- retired 2026-09-19 (maintainer): pre-audit holdouts one click off the main path
    (r"2&#x03C0; factor arises from the spherical geometry", "2026-09-19",
     "the literal Hubble-sphere computation gives cH0/2, not cH0/2pi; no argument derives the 2pi"),
    (r"makes the Born rule necessary rather than", "2026-09-19",
     "Gleason's premises are non-contextuality + additivity, not coherence conservation; the page is a reparametrization"),
    (r"Quantum speedup = coherent parallelism", "2026-09-19",
     "the resource is interference, not parallel evaluation"),
    (r"The two formulations are equivalent\.", "2026-09-19",
     "xi(rho) is undefined; the forced equivalence holds for any exponent, so 1/phi carries no content"),
    (r"No dynamics, no governing equation", "2026-09-19",
     "false of MOND since AQUAL (1984) / QUMOND (2010)"),
    (r"Every (experiment|prediction) has an? (explicit )?kill criterion(?! field)", "2026-09-19",
     "measured 2026-09-18: 2 of 26 well-formed, 11 with no numeral, TEST-07 'not falsifiable as stated'"),
    (r"<strong>4 criteria cannot fire</strong>", "2026-09-19",
     "a count over 8 hand-picked examples; must carry its denominator"),
    (r"after 20\+ multi-messenger events", "2026-09-19",
     "the archive registration says 50+ events and states a 3-sigma sample size"),
    (r"no instrument has\s+yet been pointed at", "2026-09-19",
     "LIV searches have looked at absolute time for 20 years; artifact 2 is Audited-Negative"),
    # --- retired 2026-09-18 (maintainer): the TEST-09 ceiling sweep was executed; two C's disambiguated
    (r"registered sweep has not yet been executed", "2026-09-18",
     "the TEST-09 half was executed 2026-09-18 (which_C_carries_the_floor.py); the kill is convention-dependent"),
    (r"C\(&#x03C1;<sub>crit</sub>\)&nbsp;&#x2248;&nbsp;0\.88(?!.{0,120}(&#x03B3;|gamma|γ))", "2026-09-18",
     "every C(rho_crit) statement must carry its gamma: tanh(g*ln2) = 0.88 at g=2 but 0.33 at the SPARC-fitted 0.49"),
    (r"C\(ρ_crit\) = 0\.88, not 0\.5", "2026-09-18",
     "same: the 0.88 is the gamma=2 value and inherits the pin the RAR refuted at dBIC = +184"),
    (r"tags: \['Artifact Lesson'\]", "2026-09-18",
     "'Artifact Lesson' is an operational state, not a difficulty; it belongs in the Status slot, not Level"),
    (r"and a level tag so you know what you", "2026-09-18",
     "tool cards now carry three labelled slots (Kind / Level / Status), not two"),
    (r"Kill criterion \(fσ₈(&nbsp;|\s)*(&gt;|>)(&nbsp;|\s)*0\.46\) triggered", "2026-07-14",
     "registered fσ₈ criterion was met at ~1.5σ against a >3σ bar: underpowered, not triggered"),
    (r"\(TEST-03\) tripped its kill criterion", "2026-07-09",
     "TEST-03 was never run as registered; R² = 0.14 was a SPARC-scale morphology term"),
    (r"lack of instruments, not refutation", "2026-09-11",
     "contradicts the six executed refutations; both reasons are true (lost where testable, untested where not)"),
    (r"high coherence\s+at almost all densities", "2026-09-11",
     "wrong: low γ gives LOW C (γ = 0.01: C(10¹⁰ρ_crit) = 0.23)"),
    (r"There is no Tier 3", "2026-09-11", "the Test Roadmap has cost tiers 1–4; readiness is labelled separately"),
    (r"STRUCTURAL, not tuned", "2026-09-11",
     "the 1/Ω_m normalization is a choice; lead with B = 13.7 > both conventions"),
    (r"performs exactly at chance", "2026-09-11", "J = 0 on controls selected to trip prior art is a design degeneracy"),
    (r"Synchronism and MOND nearly overlap", "2026-09-11", "the plotter's real curve sits on the Newtonian line"),
    (r"TEST-08 / TEST-03s", "2026-09-11", "site TEST-08 is the Freeman-law card; the environment run is S177 / TEST-03s"),
    (r"Three parameters\. Every scale", "2026-09-11", "unhedged opener on a page two clicks after 'it did not hold'"),
    (r"13% Error", "2026-09-11", "a₀ offset is H₀-dependent (6–13%) and inside its systematic"),
    (r"Möbius transform of density", "2026-09-11", "in that passage x is an acceleration ratio"),
    (r"DESI DR3 \(2026-07", "2026-09-10", "there is no DESI DR3; DR2 full-shape is unpublished"),
    (r"No construction reaches the\s+Tsirelson bound \(2&radic;2 &asymp; 2\.83\) without signaling\.", "2026-09-11",
     "covers three constructions, not the substrate class (Toner–Bacon 2003 is untested here)"),
    # ---- 2026-09-14 (maintainer; visitor log 2026-09-14 + explorer findings 09-11 / 09-12)
    (r"never won", "2026-09-14", "fit-vs-selection slip: a nesting family is selected if the data land in its allowed region (archive 07-29)"),
    (r"It cannot win", "2026-09-14", "same slip on /for-researchers; archive corrected it 2026-07-29 (nested_submodel_fit_versus_selection.md)"),
    (r"The one equation fits galaxy rotation", "2026-09-14", "the density-keyed equation does not fit; only the acceleration-keyed, fitted-γ version does (= MOND)"),
    (r"\+ 1 theorem\b|1 theorem-level check|theorem executing as designed|A proof, not an experiment", "2026-09-14",
     "Bell bounds local models only; the nonlocal CHSH arms are construction nulls"),
    (r"Most Discriminating — Updated 2026-05-13", "2026-09-14", "stale subtitle on a page with 0 active discriminating tests"),
    (r"why the curve works across quantum to cosmic scales", "2026-09-14", "80-orders unification refuted (S633: saturates within ~1.6 decades)"),
    (r"passes across its (whole )?1σ range", "2026-09-14", "ambiguous; say RG's knee lies below the excluded window and is not excluded"),
    (r"The sector is background-only", "2026-09-14", "a locality-fork perturbation channel exists (archive 08-18, −0.22% fσ₈)"),
    (r"1</strong> untested \(a₀ ~ cH₀", "2026-09-14", "landing Key Claims tally listed a different set of claims than /key-claims"),
    (r"Not a discriminating test vs MOND", "2026-09-14", "TEST-20 is a ~255× lever, self-eliminating-or-tie, already measured (Chae+2021)"),
    (r"VERY HIGH — GR predicts exactly zero correlation", "2026-09-14", "TEST-15 kill (10⁻¹⁶) sits below the best bound ever achieved (~10⁻¹⁵)"),
    (r"Every Tier 2 and Tier 4", "2026-09-14", "the unrunnable rule is a predicate over all tiers, not a tier list"),
    (r"may be unrunnable rather than closed", "2026-09-14", "evolving floor executed on z ≥ 1.5 kinematics and refuted as a reading (explorer 09-11)"),
    (r"SPARC environment analysis \(TEST-03\)", "2026-09-14", "SPARC environment is TEST-01; TEST-03 is the ALFALFA TFR scatter test"),
    (r"no high-z\s+discriminator exists|closes\s+without data|No data was needed", "2026-09-14",
     "the 08-08 closure rested on an a₀(z) disfavored 08-01; executed and refuted 09-11"),
    (r"1\.09 for every|<= 1\.1 for every gamma|&lt;= 1\.1 for every gamma", "2026-09-14", "B_max(z=2) spans 1.002–1.201 over γ ∈ [0.3, 2]"),
    (r"environment-dependent scatter \(p = 5|environment dependence \(p = 5", "2026-09-14",
     "p = 5×10⁻⁶ belongs to the R² = 0.14 Hubble-type term, not the registered amplitude"),
    (r"0 (of 24 designed experiments |executed tests )?could select Synchronism|0 could select Synchronism", "2026-09-14",
     "TEST-09/10 could have selected the framework had the ceiling held; say '0 selected, none still unrun can'"),
    (r"structurally unable to <em>select</em>", "2026-09-14", "TEST-26 would select at γ ≠ ½ in its allowed quadrant; unlikely, not structural"),
    (r"Can only tie or refute", "2026-09-14", "TDG interval is nested, which is not a structural bar on selection"),
    (r"Freundlich et al\. 2022 and Paranjape &amp; Sheth 2022 offer", "2026-09-14", "Freundlich+2022 is a Coma-UDG no-EFE result, not a ΛCDM reading of Chae"),
    (r"positive control has never been run|better described as a false \*?discovery\*? rate|the four artifacts below", "2026-09-14",
     "A2ACW card rebuilt as current state + history; see /for-researchers#a2acw-open-question"),
    # ---- 2026-09-15 (maintainer; visitor log 2026-09-15 + explorer finding 09-14)
    (r"the same corner this sector", "2026-09-15",
     "under-refutation: on the local fluid reading P(k) pins |2γ−1| ≲ 1e-5; the DESI fit holds only for the mean-density reading"),
    (r"almost no perturbation theory", "2026-09-15", "one perturbation theory exists (fluid local horn) and it pins γ"),
    (r"derived from &#x03B3;</li>", "2026-09-15", "MRH-crossing-is-collapse is a restatement; the γ relation is audited-negative"),
    (r"x = g<sub>bar</sub>/a<sub>0</sub> &mdash;\s*the fit is keyed", "2026-09-15",
     "the compander rows solve g_bar = g_obs·μ(g_obs/a0′); keyed on g_bar the same function gives g_bar + 2a0, not MOND"),
    (r"registered kill fired 3\.3σ", "2026-09-15", "3.3σ is prediction–data separation; the registered |Δn| > 0.3 margin is ~1σ under V_flat"),
    (r"framework&apos;s (empirically )?preferred (&#x03B3;|γ)", "2026-09-15",
     "the framework registered γ = 2; γ ≈ ½ is what the galaxy data selected (= MOND)"),
    (r"fit galaxy rotation curves about equally well", "2026-09-15", "the plotter's own chart shows the framework curve failing"),
    (r"the boost ceiling, the Oort limit", "2026-09-15", "the Oort window does not close the density sector on a smoothed reading (09-09)"),
    # ---- 2026-09-16 (maintainer; visitor log 2026-09-16 — the 09-15 auditor fix landed on one page only)
    (r"(external |domain-)?expert\s+audit|a domain expert\s+examined|Expert reviewers have flagged", "2026-09-16",
     "the audit was by LLM agents, not an outside domain expert; canonical count 0 of 9"),
    (r"form failing on its own|the form fails on its own", "2026-09-16",
     "the 2.10× swap changed floor form and knee too; see maintainer/scripts/compander_form_isolation_controls*"),
    (r"SPARC and DESI both select|independently selects &#x03B3; = 0\.487|value both datasets choose", "2026-09-16",
     "γ ≈ ½ is where each sector reduces to MOND/Λ; SPARC σ(γ) = 0.11 — not cross-sector agreement on a constant"),
    (r"Refracted Gravity&apos;s (fitted|published) (knee )?\(?0\.0083\)?(?! M<sub>☉</sub>/pc³ \(its elliptical)", "2026-09-16",
     "0.0083 is RG's elliptical (E0) calibration, Cesare+2022; disc knees 7.4e-4 / 4.3e-3"),
    # ---- 2026-09-17 (maintainer; visitor log 2026-09-17: refutation-side physics + propagation)
    (r"Cassini-safe", "2026-09-17", "McGaugh's RAR ν fails Cassini Q₂ at +15.9–20.9σ on TEST-25's instrument; Q₂ is set near 7000 AU, not by the tail"),
    (r"picks a different (&micro;|µ|μ) and survives", "2026-09-17", "MOND's RAR-preferred IFs fail Cassini as hard as the compander; asymmetry withdrawn"),
    (r"EFE\s*(=|&nbsp;=&nbsp;)\s*0 is preserved exactly|preserves EFE = 0 exactly", "2026-09-17", "linearity gives superposition, not EFE = 0: refraction wherever ∇C ≠ 0"),
    (r"one-line completion[^.]{0,80}conserves\s+momentum|that conserves momentum and is linear", "2026-09-17", "∇·[C∇Φ] = 4πGρ conserves momentum only with striction (net self-force −∫|∇Φ|²∇C/8πG)"),
    (r"boost never turns on", "2026-09-17", "with g = g_N/C, C = γx ≪ 1 is the MAXIMAL boost"),
    (r"regardless of where the binary", "2026-09-17", "MOND's wide-binary prediction is the EFE, location-dependent"),
    (r"placing it in the C≈1 near-Newtonian regime", "2026-09-17", "at the published knee solar-neighbourhood ρ sits far below ρ_crit (C ≈ 3×10⁻⁵)"),
    (r"citable null result", "2026-09-17", "A2ACW is not citable as a null (J = 0 literal / 1.0 steelmanned; circular positive arm)"),
    (r"externally-audited|demoted on human audit", "2026-09-17", "the audits were by LLM agents"),
    (r"Gambini[–-]Pullin, <em>PRL</em>|Sudarsky[–-]Gambini", "2026-09-17", "CPSU = Collins, Perez, Sudarsky, Urrutia & Vucetich"),
    (r"with no human in the loop", "2026-09-17", "a human (dp) oversees direction and the ledger; say AI agents did the work"),
    (r"Net discriminating galaxy tests vs MOND|galaxy-scale discriminators vs MOND", "2026-09-17", "2 discriminated and both selected MOND; say '0 selected Synchronism over MOND'"),
    (r"sets cooperativity to zero", "2026-09-17", "γ ≈ 0.489 is the acceleration-keyed fit; the density-keyed law has its own ΔBIC +2843 result"),
    # ---- 2026-09-21 (maintainer; explorer finding 09-19 a0(z) + visitor logs 09-20/09-21)
    (r"branch \(A\) has been tested\s+and\s+disfavou?red", "2026-09-21",
     "superseded 2026-08-04 (anchor-dominated) and 2026-09-19 (TFR + 41-disc f_DM): non-discriminating; trend ratio not yet run"),
    (r"tests\s+and\s+disfavou?rs", "2026-09-21",
     "Milgrom 2017 puts ~4a0 in tension on six discs; H(z) scaling 'may help constrain', not excluded; 41 discs split by fit method"),
    (r"computed with the argument\s+g(<sub>bar</sub>|_bar)", "2026-09-21",
     "the SPARC fit is mu-form keyed on g_obs (verified in script 2026-09-08); the g_bar-division reading can't reach 0.1437 dex"),
    (r"most\s+rigorous\s+self-audit", "2026-09-21", "unmeasured superlative about the framework's own audit"),
    (r"misclassifies\s+every\s+known\s+positive", "2026-09-21", "overstatement; state the measured count with its denominator"),
    (r"Interactive Tools index grouping and\s+level\s+tag", "2026-09-21",
     "Artifact Lesson is not a level; the index carries it in its own Status slot (fixed 2026-09-18)"),
    (r"off-scale\s+left", "2026-09-21",
     "BCS gamma ~6e-4 is on-scale at the left edge of the linear 0-4 axis, indistinguishable from 0"),
    (r"Not by design\s*(—|&mdash;)\s*by observation", "2026-09-21",
     "First Encounter Part D: fitted γ clustering is not an unqualified observation; say fitted, not predicted"),
    (r"This is where phase transitions\s+happen", "2026-09-21",
     "tanh is smooth: the γ ≈ 1 band is a crossover, not a phase transition"),
    (r"r = 0\.982 correlation with coherence", "2026-09-21",
     "r is with fitted γ and a Z-polynomial null matches it; not a correlation with coherence"),
    (r"phenomena at the quantum-classical edge", "2026-09-21",
     "related-link blurb stated the γ ≈ 1 clustering with no fitted-not-predicted caveat"),
    (r"privileged-frame error", "2026-09-21",
     "collides with the framework's own preferred frame (absolute-time substrate); say observer-privilege"),
    (r"These are testable engineering claims", "2026-09-21",
     "contradicted the claim's own 'untestable as stated' badge"),
    (r"Every prediction has a falsification criterion", "2026-09-21",
     "refuted by the 2026-09-18 count (2 of 26 well-formed, 11 without a number)"),
    # ---- 2026-09-22 (maintainer; explorer finding 09-21 CRT-vs-LG/Zeno + visitor log 09-22 grad/researcher passes)
    (r"Nobody has yet set the claim\s+against", "2026-09-22",
     "Kochen-Specker was set against it: Peres-Mermin, 0/512 non-contextual assignments (2026-07-08, PREDICTIONS B1)"),
    (r"Leggett(&ndash;|–|-|\s)Garg[^.]{0,160}?(is|are) the kill test", "2026-09-22",
     "LG kills only the non-invasive reading; Zeno forces a full phase reset, which is the Lüders rule (standard QM)"),
    (r"not\s+metaphorical", "2026-09-22",
     "asserted the non-invasive CRT reading, refuted by the quantum Zeno effect (Itano 1990, 40σ at n = 8)"),
    (r"does not decide the Cassini\s+verdict", "2026-09-22",
     "inverted: the direct tail is ~1e5x the Cassini Q2 acceleration at Saturn and is ephemeris-disfavoured in the literature"),
    (r"cross-validated by an independent\s+free-Hill", "2026-09-22",
     "the Hill fit uses the same SPARC data; SPARC (x ≲ 10) does not constrain the asymptotic return exponent"),
    # ---- 2026-09-22 (maintainer): pages never edited since the 2026-02-21 initial commit
    (r"status=\"(validated|supported)\"", "2026-09-22",
     "deprecated badges (dp 2026-05-28); three live ones survived on pages the audit never reached"),
    (r"status: '(validated|supported)'", "2026-09-22",
     "data-array form of the deprecated badges (prediction-tracker carried 11 such rows); re-badge per PREDICTIONS.md"),
    (r"status=(\{['\"]|')(validated|supported)['\"]", "2026-09-22",
     "deprecated badges in brace/single-quote JSX form (the double-quote form is the rule above); in a legend, write the names as text"),
    (r"Derived from first principles", "2026-09-22",
     "a0 = cH0/2pi is Milgrom's 1983 coincidence restated (Bucket 3); the named calculation gives cH0/2"),
    (r"&larr; derived", "2026-09-22",
     "a0 = cH0/2pi is a reparametrization, not a derivation"),
    (r"Comparable fit \(γ = 2\)", "2026-09-22",
     "gamma = 2 loses to MOND by DeltaBIC +184 on SPARC"),
    (r"MOND rejected at 32", "2026-09-22",
     "unaudited Feb-2026 claim; the sigma_int test is underpowered as registered (~3x pipeline dependence)"),
    (r"empirical results stand\s+regardless", "2026-09-22",
     "the ALFALFA-SDSS test was never run as registered; sigma_int is pipeline-dependent"),
    (r"(0\.489|0&#x2080;?\.489) is exactly MOND|&gamma; = 0\.489 is exactly", "2026-09-23",
     "gamma = 1/2, not 0.489, is exactly the simple mu; 0.489 is SPARC's fitted offset from 1/2"),
    (r"0\.011 apart in", "2026-09-23",
     "both standard models sit at gamma = 1/2 (zero apart); 0.011 is a fit offset, not a model gap"),
    (r"a crossing of w(&nbsp;| )=(&nbsp;| )&minus;1 &mdash; in all four", "2026-09-23",
     "w0 > -1, wa < 0 is mostly thawing; a crossing needs w0 + wa < -1; the lock excludes thawing too"),
    (r"No algebraic chain from\s+C\(", "2026-09-23",
     "two couplings (division, RG field equation) now exist; the density law was fitted through them"),
    (r"cleaner kill: it fails as soon as the data prefer thawing", "2026-09-27",
     "the DE family contains Lambda at gamma = 1/2; its kill fires only when LCDM's does"),
    (r"one live falsifiable position", "2026-09-27",
     "the DE sign lock cannot be refuted without refuting LCDM; live but not discriminating"),
    (r"Coherence function fits within observational scatter", "2026-09-27",
     "fits only at free gamma ~ 0.49 (MOND simple mu); gamma = 2 refuted (dBIC +184)"),
    (r"Environment-dependent effects visible", "2026-09-27",
     "TEST-08 environment null: r^2 = 0.0001, N = 141"),
    (r"core result \((&#x03B3;|γ) (&#x2248;|≈) 1 clustering\) holds", "2026-09-27",
     "gamma ~ 1 is a Debye theta_D reparametrization; no N_corr procedure; Z-polynomial null matches"),
    (r"0\.0185 / &lang;compat", "2026-09-27",
     "B4 1/<C> holds only by construction (weight multiplier); reparametrization"),
    # --- retired 2026-09-29 (maintainer): gamma=2 pin scored at galaxy level (N_eff ~ 150 measured); TEST-02 status unified;
    #     1/Omega_b clears the dwarf cap on SPARC; Coherence Explorer "degeneracy" was a pan; protocols without a rate; Sigma_0 0.5%
    (r"conservative(:)?\s*(&ge;|≥|≈)\s*\+?33", "2026-09-29",
     "the 5.6x discount was a guess; galaxy-block bootstrap gives N_eff ~ 150 and dBIC ~ +11 for the gamma=2 pin"),
    (r"effective N\s*≈\s*500", "2026-09-29", "same: N_eff measured ~150, not assumed 500-1000"),
    (r"\+184 is decisive[^<]*\.", "2026-09-29", "decisive only under point independence; scored by galaxy it is at the threshold"),
    (r"no candidate cosmic ratio", "2026-09-29", "1/Omega_b = 20.3 clears the 13.7 dwarf cap on SPARC; it dies on lensing, one decade lower"),
    (r"degeneracy that makes\s+SPARC", "2026-09-29", "rho_crit is a pan, gamma a shape; both identified through the knee; the degeneracy is with MOND's mu"),
    (r"Six experimental protocols have been designed", "2026-09-29", "no rate parameter: experiment classes, not protocols"),
    (r"0\.5% match</strong>", "2026-09-29", "0.5% needs H0 ~ 70; the site-standard 67.4 gives 4%, and the target is uncertain 2x"),
    (r"Pending External Adjudication \(2026\)", "2026-09-29", "TEST-02 carries one status string on every surface (see the Tier 1 card name)"),
    # --- retired 2026-10-04 (maintainer): variants the 09-29 "conservative 33" rule missed by word order; cosmology table
    (r"(&#x2265;|≥)\s*\+?33\s*\(conservative|conservative threshold\s*(&#x2265;|≥)\s*33", "2026-10-04",
     "the 33 was a guessed discount; galaxy-block bootstrap gives ~+11"),
    (r"Post-hoc; kill triggered;", "2026-10-04", "TEST-04a's registered kill was not met (~1.5 sigma on f sigma_8, underpowered as registered)"),
    (r"is emergent, not fundamental", "2026-10-08",
     "a0 = cH0/2pi is a known numerical coincidence (Bucket 3), not shown to be emergent; the density equation has no a0"),
    # --- retired 2026-10-09 (maintainer): hard-coded path totals; TEST-26 win branch; TEST-03 "passing"; same-C; CDM-consistent
    (r"Beginner Path[^<\n]{0,20}Step \d of \d", "2026-10-09",
     "step totals are computed from lib/paths.ts (PathNav / beginnerLabel); hard-coded '1 of 6' sat on a 5-step path"),
    (r"not impossible by construction|wins only if\s+the data move", "2026-10-09",
     "TEST-26 has no framework-specific win branch: wCDM fits the locus to dchi2 <= 0.42 at DR3 (explorer 10-08)"),
    (r"already-passing result", "2026-10-09", "the 51% TFR result is an in-sample MOND-TFR fit (S593), not a framework prediction"),
    (r"same coherence value <strong>C\(&rho;\)</strong> used everywhere", "2026-10-09",
     "three C's: the galaxy fits use C_g/C_a, not C_rho; see Which C?"),
    (r"<strong>CDM-consistent</strong>|\(CDM-consistent[,)]|dex: CDM-consistent", "2026-10-09",
     "0.086 matches only the source session's own 0.085; Desmond 2017 abundance matching gives ~0.25 dex; verdict suspended"),
    (r"color: '#2ecc71' }}>CONFIRMED</td>", "2026-09-27",
     "no CONFIRMED status cells on the coupling experiment; B4 is a reparametrization"),
    # --- retired 2026-10-16 (maintainer): lead sentences that lagged their own badges; drifting referents
    (r"reframe generates\s+different ones", "2026-10-16",
     "no quantum-sector candidate differs from standard physics; /measurement-without-observers says No Differing Prediction"),
    (r"coherence function predicts where and why", "2026-10-16",
     "the galaxy transition scale is fitted (C_g = MOND's mu), not predicted"),
    (r"follows from Synchronism(&apos;|')s coherence function", "2026-10-16",
     "a0 = cH0/2pi is posited by dimensional analysis; C(rho) contains no a0"),
    (r"1,703 fitted (γ|&#x03B3;) values|1,703 phenomena validated|Chemical phenomena analyzed", "2026-10-16",
     "1,703 is a session counter (type = session - 137), not a census of phenomena or of fitted gamma values"),
    (r"14,435-object", "2026-10-16",
     "TEST-03 registered on the 14,585-galaxy cross-match; 14,435 is the post-cut sample that was run (for a morphology statistic)"),
    (r"step 5 of 6", "2026-10-16", "the Beginner Path has 5 steps"),
    (r"lab-data refutation|ephemeris, and laboratory data", "2026-10-16",
     "none of the six refutations is laboratory data; B1 is a simulation run"),
    (r"is consistent with CDM, not a constraint", "2026-10-16",
     "CDM verdict on sigma_int = 0.086 is suspended (Desmond 2017 ~0.25 dex)"),
    (r"specifically is not yet computed", "2026-10-16",
     "direct tail computed 2026-10-15: gamma >= 0.87 at 3 sigma on EPM2011"),
    (r"PCI\* = 0\.31,? Casali|\(PCI\* = 0\.31, Casali", "2026-10-16",
     "the PCI* = 0.31 cut-off is Casarotto et al. 2016; Casali et al. 2013 introduced PCI"),
    # --- retired 2026-10-18 (maintainer): retracted gamma ~ 1 boundary; self-critical headline overreach; overlapping tally
    (r"(boundary|regime boundary)(</em>)? where chemistry and (biology|collective)", "2026-10-18",
     "gamma ~ 1 boundary retracted on /gamma-boundary 2026-08-09; chemistry gammas were fitted near 1, nothing in C singles it out"),
    (r"every decisive\s+test it ran|failed every decisive test|lost every test it executed", "2026-10-18",
     "row #3 is at threshold at galaxy level and row #6 is a construction check; use the scoped 'no prediction that differs from MOND or LCDM survived'"),
    (r"3 state a significance at all", "2026-10-18",
     "overlapping flags summed to 17 of 26; use the disjoint 2 + 2 + 11 + 11 = 26"),
    (r"N<sub>corr</sub> can reach millions", "2026-10-18",
     "crystal example is N_corr = 10^24 on /gamma-parameter; no N_corr protocol exists"),
    (r"Synchronism makes no statement on H₀\. If", "2026-10-16",
     "a0 = cH0/2pi ties a0 to H0; say it offers no resolution of the tension"),
    # Added 2026-11-13 (graduate persona): C + ½xC′ is the AQUAL result of the acceleration-keyed action; the density-keyed
    #     action C(ρ)|∇Φ|² gives ∇·(C∇Φ) = 4πGρ plus striction.
    (r"C \+ &frac12;xC&prime;[^\n]{0,200}\n?[^\n]{0,120}C\(&rho;\)\|&nabla;&Phi;\|&sup2; as its kinetic term", "2026-11-13",
     "mu_eff = C + x C'/2 comes from the acceleration-keyed (AQUAL-type) action, not from C(rho)|grad Phi|^2", True),
    # Added 2026-11-13 (explorer 11-12): the ~10^4 solar boost is the V^2 units slip; the archive's 0.028 V^0.5 gives 2.7-10.5.
    (r"of order 10<sup>4</sup> in the\s+solar", "2026-11-13", "archive calibration 0.028·V^0.5 gives 2.7–10.5 in g at the Sun; 10^4 was the V² slip"),
    # Added 2026-11-13 (researcher persona): the in-house mock conversion of Saad & Ting's 1.00 is off the page until the authors see it.
    (r"maps to a true &#x03B3; of about 1\.3", "2026-11-13", "unverified conversion of named authors' result; keep it in the finding, not the page body"),
    # Added 2026-11-13 (researcher persona): the framework's own local substrate was run on CHSH (S = 1.85).
    (r"mostly untested picture of reality|as an ontology that is mostly untested", "2026-11-13",
     "the local substrate was run on Bell (S = 1.85 <= 2); only hidden-communication substrates are untested"),
    # Added 2026-11-13 (graduate persona): the 0.77 rho_crit/gamma asymptote is 13% / 7% low against the exact inflection.
    (r"15% low at &#x03B3; = 1 and 8% low", "2026-11-13", "13% / 7% against the exact inflection (0.889, 0.416 rho_crit)"),
    # --- retired 2026-11-14 (maintainer; explorer 11-13 + visitor 11-14 graduate/researcher personas)
    (r"crosses the coherence knee at the published calibration|at the published calibration no galaxy", "2026-11-14",
     "held only at the 0.029·V² units hybrid; at the archive's 0.028·V^0.5, 45/122 SPARC galaxies cross the knee"),
    (r"needs a boost ≥ 13\.7; fails under either floor", "2026-11-14",
     "13.7 is one disc's maximum; at Ω_m/Ω_b = 6.39 none exceed after the trials correction (BOUNDED_BOOST_JOINT)"),
    (r"Gaia can see that; a confirmed Newtonian null would exclude those knees", "2026-11-14",
     "a uniform density-keyed boost is absorbed into close-binary-calibrated masses (TEST-02 γ_g ≡ 1); only the Oort limit sees it"),
    (r"<span>Audited claims surviving:", "2026-11-14", "label the cell as LLM-audit verdicts from an uncalibrated instrument"),
    (r"the full 80-minute read", "2026-11-14", "Honest Assessment is ~30,000 words, ~2 hours"),
    (r">Genuine Contributions<|>Discovery Rate<", "2026-11-14", "47 / 1.4% are internal-consistency survivors, not discoveries (landing)"),
    (r"First working AI-to-AI adversarial peer review|First sustained autonomous AI research program", "2026-11-14",
     "unsurveyed priority claim; the audit's measured specificity is 0/6"),
    # Added 2026-12-22: corrections had reached one page and not the copies.
    (r"disfavou?red at the threshold(,| rather than| \(|,? not)", "2026-12-22", "the ~+11 (1.6-2.2 sigma) galaxy-level figure froze Upsilon; quote +2.7 by galaxy with each law's own Upsilon, about 2 sigma"),
    (r"(≈|&asymp;)(&nbsp;| )\+11(,| by galaxy| with the galaxy| \(1\.6| scored by)", "2026-12-22", "galaxy-level Delta BIC is +2.7 with each law's own Upsilon (about 2 sigma)"),
    (r"both particles sample the same|phase pattern\s+that was established at creation", "2026-12-22", "a pattern fixed at creation is a common cause; Bell experiments exclude it"),
    (r"MRH fills this gap|the boundary that decoherence theory lacks", "2026-12-22", "the MRH supplies no rate and no derived threshold"),
    (r"never reach 0\.1437", "2026-12-22", "that comparison was never run; best RMS distance from the RAR curve alone is ~0.12 dex"),
    (r"only the sharp end|&delta; = 6 passes with M/L free", "2026-12-22", "calibrated footing: delta = 3 passes Cassini at 1.3 sigma (bulges removed, M/L free)"),
    (r"no critic has seen them yet|the critic has not been run", "2026-12-22", "the A2ACW pilot ran 2026-12-20: 24/41 known named, 22/41 fresh also flagged"),
    (r"Live tracking of prediction outcomes", "2026-12-22", "Status Dashboard is a February 2026 snapshot"),
    (r"TEST-05, which does own this statistic", "2026-12-22", "TEST-05's environment prediction was run and failed"),
    (r"over 30,000 words", "2026-12-22", "Honest Assessment was split; it is about 12,000 words"),
    # Added 2026-12-30: corrections had been placed beside the old claim instead of replacing it.
    (r"[Ee]very substrate built|S (≤|&le;) 2 in every (substrate|construction)|in-house constructions stay at S", "2026-12-30", "the global-clock arm reached 2.67 by signalling; say 'none passes 2 without signalling'", True),
    (r"string theory accurately describes", "2026-12-30", "string theory has no confirmed observation of its own", True),
    (r"the data discriminates, just not|What the data actually selects is the pair", "2026-12-30", "at galaxy level SPARC does not separate the compander forms", True),
    (r"mechanism that provides a(\{' '\})?\s*(<em>)?reason", "2026-12-30", "nothing here derives a0", True),
    (r"up to about 7(&ndash;|–)11 depending on the mass", "2026-12-30", "Draco excludes caps up to about 11-23 on its modern dispersion", True),
    (r"must recover γ that <em>increases", "2026-12-30", "rested on a temperature-axis analogy", True),
    (r"6 testable protocols", "2026-12-30", "six kinds of experiment: one run, one closed, four not runnable as written", True),
    (r"No formal error has been worked out", "2026-12-30", "about 4% at 1 pc from stars without velocities (explorer 2026-11-18)", True),
    (r"0\.85: water and enzymes", "2026-12-30", "use the gamma Calculator's values, 1.00 and 0.37", True),
    # Added 2026-12-31 (visitor log 2026-12-31).
    (r"of all six, three do|3 on the framework&apos;s own content", "2026-12-31", "two rows refute the framework's own content; #3 is only disfavoured at about 2 sigma", True),
    (r"only</em> parameter the galaxy sector|parameter the galaxy fits are most sensitive|one load-bearing parameter", "2026-12-31", "rested on a scan with a units-slipped knee; the archive knee was never scanned", True),
    (r"kill does not depend on the convention", "2026-12-31", "13.7 is a sample maximum; rotation curves exclude caps to about 5.7 after trials", True),
    (r"takes about 41 per arm|About 41 items per arm", "2026-12-31", "assumed 80%/80%; the pilot measured 83%/46%, about 150 per arm for J to 0.1", True),
    (r"diagnosis this null supports|The Boundary of the Null", "2026-12-31", "the record is not a citable null; the oracle idea is a hypothesis", True),
    (r"published theory it bears on is Refracted Gravity", "2026-12-31", "it bears on three, each with conditions (explorer 2026-12-30)", True),
    (r"some 13 times tighter than the Moon", "2026-12-31", "13 came from the old 1.0e-9 limit, now about 1.3e-9", True),
    (r"CLT (invocation|self-contradiction)|Invoking CLT", "2026-12-31", "say it plainly: block statistics give the opposite exponent", True),
    (r"dictionary that builds things", "2026-12-31", "defensive closing box removed", True),
    (r"green rises to the dots", "2026-12-31", "MOND runs up to about 20% low on UGC 128", True),
]

# Numbers that may appear only with their qualifier nearby (within CONTEXT_LINES lines either side).
# Added 2026-10-04: the 09-29 "every +184 passage" sweep missed 15+ lines (Test Roadmap B2, glossary, tracker);
# a retired-phrase list cannot catch an unqualified number, only a context requirement can.
CONTEXT_LINES = 3
REQUIRES = [
    # Added 2026-11-13 (explorer 11-12): ~3.5×10⁴ at the Sun exists only under the V² units slip, unfloored. Say so on the line.
    (r"3\.5(&times;|×)10(<sup>4</sup>|&#x2074;|⁴)", r"slip|V&sup2;|V²|0\.029|unfloored|Corrected|until 2026",
     "2026-11-13", "~3.5e4 solar boost is the 0.029·V² units slip (unfloored); the archive's 0.028·V^0.5 gives 2.7–10.5", 1),
    # Added 2026-11-08 (explorer 11-07): every in-house Cassini sigma is at pinned M/L; say so on the line.
    (r"14\.5(&ndash;|–)19", r"pinned|M/L", "2026-11-08", "in-house Cassini sigmas hold M/L pinned; about 10 sigma at gamma = 3 with Upsilon free at 0.1 dex", 0),
    # Added 2026-11-05 (explorer 2026-11-04): the density fit's boost ~ rho^-0.10 is g_bar leaking through rho (corr +0.84);
    #     at fixed g_bar the partial slope is +0.003 (CI -0.022..+0.027). Any surface quoting the response must say so, same line.
    (r"(&#x03C1;|\u03C1|ρ)(<sup>|\^)(&minus;|−|-)0\.10", r"g<sub>bar|g_bar|fixed g",
     "2026-11-05", "rho^-0.10 is the fit's response; say on the same line that it is g_bar's (partial +0.003 at fixed g_bar)", 0),
    # Added 2026-10-30: the EFE-free corner gamma ~ 0.87-0.95 is closed by the GC statistic (10.6 sigma vs MOND+EFE, pre-registered).
    (r"0\.87(&ndash;|–)0\.95", r"clos(ed|es)|globular|cluster|GC",
     "2026-10-30", "EFE-free corner gamma 0.87-0.95: name the globular-cluster result (~3 sigma disfavoured, mass-model conditional, 2026-10-31; not 'closed')"),
    # Added 2026-11-11: RG's published parameters were run on SPARC, not on the sample they were fitted to.
    (r"&chi;&sup2;/N = 188", r"not as a property|DiskMass fits",
     "2026-11-11", "RG at its published parameters: say it is this site's solver on another sample, with no reproduction of the published fits", 6),
    # Added 2026-11-07 (explorer 2026-11-06): MOND's delta = 4 Cassini pass held a0 fixed. Any delta = 4 / delta >= 4 near Cassini
    #     must say whether a0 was fixed or refit.
    (r"(δ|&delta;) (≥|=|&ge;) 4", r"refit|profiled|fixed|held",
     "2026-11-07", "delta = 4 and Cassini: say whether a0 was held fixed or refit to SPARC (at refit a0, delta = 4 fails at +9.2 sigma)", 0),
    # Added 2026-10-27: the footer read a bare "6 refutations executed" while /honest-assessment claimed it carried the qualifier.
    (r"<strong>6 refutations executed</strong>", r"4(&ndash;|–)8 under rules on file|under the current counting rule",
     "2026-10-27", "the footer/scoreboard count must carry its range (4-8 under rules on file since 2026-11-06) on the same surface", 3),
    # Added 2026-10-24 (explorer 2026-10-23 finding): 0.086 is the residual of an in-sample photometric mass model.
    (r"0\.086(?!\d)", r"not a BTFR scatter|independent of V|not a Tully",
     "2026-10-24", "0.086 dex: say it is not a BTFR scatter / independent of V on the same surface"),
    (r"Desmond[^\n]{0,300}0\.061|0\.061[^\n]{0,300}Desmond", r"log V",
     "2026-10-24", "Desmond 2017's 0.061 / 0.064 / 0.029 are in log V; 0.25 dex is log M_b", 0),
    (r"(BIC|&#x0394;BIC|&#x394;BIC|&Delta;BIC)\W{0,30}\+184(?!\d)",
     r"galaxy|N_eff|N<sub>eff|\+11|\+10\.9|independen|history|revision|sanity check|reproduced",
     "2026-10-04", "+184 treats 2,807 points as independent; with the galaxy as the unit it is ~+11 (1.6-2.2 sigma)"),
    # Added 2026-11-09: a₀′/γ's flatness and the 69–70.5 H₀ hold only with γ floating along the Υ valley (PREREG 5a95614).
    (r"1\.07(&ndash;|–|\\u2013)1\.09", r"float|only when|valley|pinned",
     "2026-11-09", "a₀′/γ stays flat only with γ free; at pinned γ = ½ a₀ moves 1.44 → 0.87", 3),
    # Added 2026-11-09: +184 / +10.9 / +11 freeze Υ = 0.5; with one global Υ per law they are +46 / +2.7.
    (r"\+184(?!\d)", r"\+46|frozen|Υ|&Upsilon;|history|revision|sanity check|reproduced|Corrected|until 20",
     "2026-11-09", "+184 holds Υ = 0.5 for both laws; print the own-Υ result (+46 by point, +2.7 by galaxy)", 3),
    (r"(V<sup>\+2</sup>|V\^\+2|V\u207A\u00B2)[^\n]{0,60}(excluded at|excluded)[^\n]{0,12}(~|about )?1[0-2](\.\d)?(&sigma;|&#x03C3;|\u03C3|σ)",
     r"galaxy|N&nbsp;=&nbsp;129|N = 129|bootstrap",
     "2026-10-07", "V^+2 exclusion: state the unit (one point per galaxy, N = 129, galaxy bootstrap) — researcher persona asked"),
    # Added 2026-10-08: the landing's refutation table showed TEST-09 "3.3σ" with no convention qualifier (researcher persona).
    (r"3\.35[^\n]{0,40}3\.75[^\n]{0,40}3\.3(σ|&sigma;|\u03C3)",
     r"convention|underived|derives|derived",
     "2026-10-08", "TEST-09 3.3σ holds at B_max = 1/Ω_m only (underived); does not fire at (Ω_m−Ω_b)/Ω_b or Ω_m/Ω_b", 0),
    # Same-line twin of the +184 rule for table rows (2026-10-08; the 3-line rule passed the landing row on a neighbour's word).
    (r"(BIC|&#x0394;BIC|&#x394;BIC|&Delta;BIC)\W{0,30}\+184 vs MOND",
     r"galaxy|N_eff|N<sub>eff|\+11|independen",
     "2026-10-08", "+184 in a table row: carry 'by point / ~+11 by galaxy' in the same row", 0),
    # Added 2026-10-08: the GC fork is open only under L2; under the action (L3) the registered point is excluded.
    (r"fork</Link>, not a kill|came back a fork|clusters are marginally consistent",
     r"L2|L3|algebraic|action",
     "2026-10-08", "GC fork is open only under L2; under L3 the registered γ = 2 point at the measured knee is excluded (2026-10-08)"),
]

EXEMPT = re.compile(
    r"previously|until 2026|read &ldquo;|this (line|sentence|card|page|row) (read|said)|corrected|withdrawn|retired|"
    r"used to|was wrong|argued the threshold|reworded|corrects the|older notes that said|older wording|older text|moved from the status note|was &ldquo;",
    re.IGNORECASE,
)


EXEMPT_REACH = 250

HISTORY_SUMMARY = re.compile(r"revision|history|verbatim|as it read|previous|before today|earlier wording", re.IGNORECASE)


def in_history_details(text, pos):
    """True if pos sits inside an open <details> whose <summary> marks it as revision history.
    Narrowed 2026-10-08: every <details> was exempt, so live content in collapsible tables (the landing's
    'Which object each refutation tested') carried an unqualified +184 and 3.3σ past the lint."""
    open_at = text.rfind("<details", 0, pos)
    if open_at <= text.rfind("</details>", 0, pos):
        return False
    m = re.search(r"<summary[^>]*>(.*?)</summary>", text[open_at:open_at + 600], re.DOTALL)
    return bool(m and HISTORY_SUMMARY.search(m.group(1)))


PERSONA_BASELINE = pathlib.Path(__file__).resolve().parent / "persona_baseline.json"
PERSONA_RE = re.compile(r"persona", re.IGNORECASE)


def persona_count(text):
    """Rendered-ish mentions of 'persona' in a .tsx file: skips // and /* */ comment lines and {/* */} JSX comments."""
    text = re.sub(r"\{/\*.*?\*/\}", "", text, flags=re.DOTALL)
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.DOTALL)
    return sum(len(PERSONA_RE.findall(ln)) for ln in text.split("\n") if not ln.lstrip().startswith("//"))


def persona_ratchet(files):
    """Added 2026-11-29. Visitor Pass 2 (high, asked by passes since 2026-11-24): running text mixes the current claim with
    commentary about the review loop ('a simulated-visitor persona pointed out ...'). The count may fall, never rise:
    a page may not carry more mentions than its baseline. Lower the baseline (--rebaseline) after a session removes some.
    The research-philosophy calibration section is legitimately about the personas; its baseline is simply its count."""
    import json
    counts = {str(p.relative_to(ROOT.parent)): persona_count(p.read_text(encoding="utf-8")) for p in files if p.suffix == ".tsx"}
    counts = {k: v for k, v in counts.items() if v}
    if "--rebaseline" in sys.argv or not PERSONA_BASELINE.exists():
        PERSONA_BASELINE.write_text(json.dumps(dict(sorted(counts.items())), indent=1) + "\n")
        print(f"persona baseline written: {sum(counts.values())} mentions over {len(counts)} files")
        return 0
    base = json.loads(PERSONA_BASELINE.read_text())
    over = 0
    for k, v in sorted(counts.items()):
        if v > base.get(k, 0):
            print(f"{k}: persona mentions {v} > baseline {base.get(k, 0)}\n    -> state the current claim; credit the review loop in the session log, not the page")
            over += 1
    print(f"persona ratchet: {sum(counts.values())} mentions (baseline {sum(base.values())})")
    return over


CREDIT_RE = re.compile(
    r"\b(a|an|the|two|three)\s+(researcher|graduate[- ]physics|graduate[- ]student|grad[- ]student|technical[- ]writer|physicist|enthusiast)"
    r"\s+(reader|visitor|reviewer)s?\b", re.IGNORECASE)
OUTSIDE_RE = re.compile(r"\b(an?|by|from)\s+(outside|external)\s+(reader|reviewer|referee|expert)s?\b", re.IGNORECASE)


def reader_credit_check(files):
    """Added 2026-12-11. The persona ratchet (above) counts the word "persona", so credits drifted to "a researcher reader",
    which a real researcher reads as outside human review (visitor Pass 4, 2026-12-11: 7 such credits on 4 pages, on a site
    whose hero says no outside physicist has reviewed it). Key Claims even said "Caught by an outside reader" for a
    simulated pass (maintainer log 2026-08-05). Rendered text only (comments skipped). A credit passes only if
    "simulated" or "AI" sits within 40 characters before it; an outside/external phrase passes only if negated
    ("not an outside expert", "No record of an outside physicist") or names a real person (LV)."""
    bad = 0
    for p in files:
        if "changelog" in str(p):
            continue
        text = p.read_text(encoding="utf-8")
        text = re.sub(r"\{/\*.*?\*/\}", lambda m: " " * len(m.group(0)), text, flags=re.DOTALL)
        text = re.sub(r"/\*.*?\*/", lambda m: " " * len(m.group(0)), text, flags=re.DOTALL)
        for ln_no, ln in enumerate(text.split("\n"), 1):
            if ln.lstrip().startswith("//"):
                continue
            for m in CREDIT_RE.finditer(ln):
                if re.search(r"simulated|\bAI\b|(&ldquo;|\u201c|\\u201C)$", ln[max(0, m.start() - 40):m.start()]):
                    continue
                print(f"{p.relative_to(ROOT.parent)}:{ln_no}: reader credit {m.group(0)!r}\n    -> simulated personas read as outside review; state the fact, put the credit in /changelog")
                bad += 1
            for m in OUTSIDE_RE.finditer(ln):
                pre = ln[max(0, m.start() - 60):m.start()]
                if re.search(r"\b(not|no|none|never|without)\b|\b(to|for)\s*$", pre, re.IGNORECASE) or ln[m.end():m.end() + 6].startswith(", LV"):
                    continue
                print(f"{p.relative_to(ROOT.parent)}:{ln_no}: outside-review claim {m.group(0)!r}\n    -> only for a named human; simulated passes are AI")
                bad += 1
    print(f"reader credits: {bad} rendered")
    return bad


def main():
    hits = 0
    files = sorted(p for p in ROOT.rglob("*") if p.suffix in (".ts", ".tsx"))
    for path in files:
        text = path.read_text(encoding="utf-8")
        for rule in RETIRED:
            # Optional 4th field `strict` (added 2026-10-21): skip the EXEMPT words. The w(0) = -1.24 sentence sat
            # beside "Corrected 2026-08-10", an older correction about something else, and that exempted it.
            pat, date, why = rule[:3]
            strict = len(rule) > 3 and rule[3]
            for m in re.finditer(pat, text):
                # Collapsed revision history (<details> … </details>) keeps retired wording verbatim by design
                # (added 2026-09-14, when the A2ACW card's history moved into one).
                if in_history_details(text, m.start()):
                    continue
                start = text.rfind("\n", 0, m.start()) + 1
                end = text.find("\n", m.end())
                line = text[start:end if end != -1 else len(text)]
                # Narrowed 2026-10-19: the whole line was the exemption scope, so a 900-character JSX badge line
                # containing "TEST-04 withdrawn" exempted a retired phrase 600 characters away. Long lines now use a
                # ±EXEMPT_REACH window around the match; short lines behave as before.
                lo = max(start, m.start() - EXEMPT_REACH)
                hi = min(len(text) if end == -1 else end, m.end() + EXEMPT_REACH)
                if not strict and EXEMPT.search(text[lo:hi]):
                    continue
                lineno = text.count("\n", 0, m.start()) + 1
                print(f"{path.relative_to(ROOT.parent)}:{lineno}: retired {date}: {m.group(0)!r}\n    -> {why}")
                hits += 1
        lines = text.split("\n")
        for rule in REQUIRES:
            # Optional 5th field: context window in lines (added 2026-10-08). One-row-per-line tables let a
            # qualifier word in a NEIGHBOURING row satisfy the rule ("Galaxy Rotation" two rows down passed an
            # unqualified +184), so table-row rules use 0 = same line only.
            pat, ctx, date, why = rule[:4]
            nctx = rule[4] if len(rule) > 4 else CONTEXT_LINES
            for m in re.finditer(pat, text):
                if in_history_details(text, m.start()):
                    continue
                lineno = text.count("\n", 0, m.start()) + 1
                window = "\n".join(lines[max(0, lineno - 1 - nctx):lineno + nctx])
                if re.search(ctx, window, re.IGNORECASE) or EXEMPT.search(lines[lineno - 1]):
                    continue
                print(f"{path.relative_to(ROOT.parent)}:{lineno}: unqualified ({date}): {m.group(0)!r}\n    -> {why}")
                hits += 1
        # Added 2026-11-19: JSX decodes only the HTML4 named entities (plus &apos;). An HTML5-only name such as
        # &lesssim; or &propto; is emitted as literal text ("|2γ−1| &lesssim; 10⁻⁵" showed 5× on /dark-energy).
        if path.suffix == ".tsx":
            for m in re.finditer(r"&([a-zA-Z][a-zA-Z0-9]*);", text):
                if m.group(1) not in HTML4 and m.group(1) != "apos":
                    lineno = text.count("\n", 0, m.start()) + 1
                    print(f"{path.relative_to(ROOT.parent)}:{lineno}: entity not decoded by JSX: {m.group(0)!r}\n    -> use the character or a numeric &#x....; reference")
                    hits += 1
    hits += persona_ratchet(files)
    hits += reader_credit_check(files)
    print(f"\n{hits} live retired phrase(s) across {len(files)} files, {len(RETIRED) + len(REQUIRES)} rules.")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main())
