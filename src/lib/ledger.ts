/**
 * Single source of truth for the site's headline NUMBERS and the sentences that
 * carry them. Added 2026-09-05 after four visitor personas independently found that
 * the site has one source of truth for navigation and none for counts, IDs, badge
 * definitions, or the refutation ledger (visitor log 2026-09-05, cross-persona pattern).
 *
 * Rules:
 *  - Every page that prints one of these numbers imports it from here.
 *  - A number changes HERE first, with a dated note, then propagates.
 *  - Keep the archive ledger (`Synchronism/PREDICTIONS.md`) as the upstream; this file
 *    mirrors it and never softens a refutation.
 */

/** Executed refutations — the count everywhere on the site. */
export const REFUTATIONS_EXECUTED = 6;

/** Of the six, how many ran on external data (astronomical, ephemeris, laboratory). The
 *  sixth is the Bell/CHSH substrate check — not data. Its local arm illustrates Bell's theorem; its two
 *  nonlocal arms are construction nulls (three constructions built). Toner & Bacon 2003 is an existence proof
 *  that one classical bit per trial reproduces singlet correlations without marginal signaling, so the class works;
 *  the open cost is a substrate that supplies the bit across spacelike separation, i.e. a preferred frame (2026-10-24). Relabelled from "theorem" 2026-09-14
 *  after a researcher persona noted Bell's theorem says nothing about nonlocal no-signaling models. */
export const REFUTATIONS_ON_EXTERNAL_DATA = 5;

/**
 * Independent roots behind the six. Three live figures existed on the site until
 * 2026-09-05 (2 / 3–4 / 6). The reconciliation, derivable from published numbers:
 *   - 2 framework-specific mechanism roots: the boost ceiling B ≤ 1/Ω_m (TEST-09 ≡ TEST-10,
 *     one inequality) and the γ = 2 pin (ΔBIC +184 at frozen Υ, +46 with Υ free per law);
 *   - 1 registration-specific: the environment null (S177's registration; site card TEST-03s —
 *     the research ledger calls it "TEST-08", which collides with the site's Freeman-law TEST-08) refuted S177's registered
 *     >20 % amplitude, which C(ρ)'s own lever (≤2×10⁻³ dex ⇒ r² ~ 10⁻⁴) never predicted —
 *     the measured r² = 1×10⁻⁴ is consistent with the equation;
 *   - 1 inherited from MOND's interpolating-function family: TEST-25 Cassini/SPARC;
 *   - 1 construction check (Bell/CHSH): local arm = Bell's theorem illustrated; nonlocal arms = construction nulls.
 * The archive's own independence audit (2026-08-08) says "≤5" and the exact figure GATES
 * ON DP. Quote the split, not a single number.
 */
export const ROOTS_FRAMEWORK_SPECIFIC = 2;
export const ROOTS_SENTENCE =
  '6 executed refutations (rows) from 5 roots: 2 framework-specific roots, covering 3 rows (the boost ceiling, behind both TEST-09 and TEST-10; the γ=2 pin — RAR transition shape, unnumbered, closed 2026-05-21; about 2σ once galaxies are the unit and each law has its own Υ — 2026-11-09) + 1 unmeetable registration (environment amplitude) + 1 inherited from MOND (Cassini/SPARC) + 1 construction check (Bell/CHSH; local arm = Bell\'s theorem; two nonlocal constructions null; the hidden-communication class works by Toner–Bacon\'s existence proof, at the cost of a preferred frame)';
/**
 * How the four headline counts relate (2026-10-07). A technical-writer persona found one count stated four
 * ways (6 refutations / 4 Tier 1 kills fired / 2 discriminated / 0 of 9) with no stated relationship. They are
 * nested subsets of one table plus one separate audit.
 */
export const COUNT_MAP_SENTENCE =
  'How the counts relate: the 6 refutations are the six rows of this table. 4 of them are the Tier 1 kills fired (#1 TEST-09, #2 TEST-10, #4 the environment run, #5 TEST-25); #3 has no TEST number and #6 is a construction check, not a data test. 2 of those 4 discriminated between Synchronism and MOND (#1 and #2), and both selected the MOND class. "0 of 9" is a different thing: an audit of the site\'s former "Validated" badges, not a test count. "0 prospective predictions tested" means none of the six was predicted before its data existed; all six used data already published.';

/**
 * The count is rule-dependent (2026-10-18). Three simulated-visitor personas in one pass asked for the self-critical
 * number to meet the standard applied to claims. Every delta below is on file in PREDICTIONS.md (10-12, 10-13, 10-16
 * blocks, 09-29 for the γ=2 pin); the rule choice gates on the project lead. Do not change REFUTATIONS_EXECUTED here.
 * 2026-10-24: lower end 4 → 3. The 09-29 block already records that TEST-25's in-house empty intersection holds only
 * under point independence (galaxy-level ΔBIC ≤ 10 band 0.3–1.7 reaches a γ ≳ 1.5 then thought to pass Cassini, withdrawn 2026-11-06); the range omitted it
 * (graduate simulated-visitor persona). It moves with the γ = 2 pin under one convention, so the two are not independent.
 * 2026-11-06: lower end back to 4. The Cassini pass at γ ≳ 1.5 (withdrawn) came from sparc_cassini_q2.py's preparatory scan, which
 * holds a₀ = 1.03e-10 fixed. Re-profiled from SPARC at each γ, with M/L pinned, Cassini fails at 14.5–19.3σ (M/L pinned) for γ 0.3–3
 * (maintainer/scripts/cassini_q2_at_sparc_profiled_a0_high_gamma.py), so TEST-25's intersection is empty at galaxy level too.
 */
export const COUNT_RULE_SENTENCE =
  'The 6 is not rule-free. It is the count under the rule the site uses today (a stated failure condition, actually executed, fired as registered). Rules already on file move it: a rule requiring the 0.3 threshold itself to be excluded at 2σ drops TEST-09 (−1; its margin is 0.95σ on a paired galaxy bootstrap); the γ = 2 pin is a preference of about 2σ once each law gets its own global Υ (ΔBIC +46 by point, galaxy-bootstrap 95% −26 to +132; +2.7 by galaxy), so any rule with a significance term drops it (−1); TEST-25 does not move with it (until 2026-11-06 it was listed as −1 here, on a Cassini pass at γ ≈ 1.5–1.7 that came from a scan holding a₀ fixed; with a₀ taken from SPARC at each γ, Cassini fails at every γ ≤ 3, ≥ 5.5σ on the calibrated footing of 2026-11-28); the executed-and-excluded uniform growth reading meets the current rule but is not counted because no archive document asserted it (+1); a point-estimate rule adds TEST-04a, on a withdrawn mechanism (+1). So 4 to 8, depending on rules the project lead has not yet chosen, with at most 5 independent. Under every rule on file four rows stay: #2 (dwarf dark-matter fractions), #4 (the environment run), #5 (TEST-25, root shared with MOND, escape not shared) and #6 (Bell/CHSH, a construction check rather than data). Two move with the rule: #1 and #3. In plain words, the count varies because some failures are close calls (does a result at the threshold count?) and some share a cause (count once or twice?). Routes that re-kill a branch already refuted (lunar laser ranging, the Oort limit at the published knee) are second roots for an existing row, not new rows.';

/**
 * The 6 by kind (2026-11-05). A researcher simulated-visitor persona read the 6 as one undifferentiated count and asked
 * for it split by kind, with the weak-lensing exclusion visible. Descriptive only: do not change REFUTATIONS_EXECUTED.
 * Printing executed exclusions outside the count as a line beside it gates on the project lead (proposal 2026-11-04).
 */
export const COUNT_BY_KIND_SENTENCE =
  'By kind (criterion: a row refutes the framework\'s own content on data when the archive asserts the statement for this framework and the kill came from an external dataset, not a simulation): 2 rows refute content the framework itself asserts, on data (#1 TEST-09 and #2 TEST-10, the boost cap); 1 row disfavours framework content at about 2σ rather than refuting it (#3 the γ = 2 pin, a choice among MOND\'s functions: with each law\'s own global Υ, ΔBIC +46 by point with a galaxy-bootstrap 95% interval of −26 to +132, and +2.7 by galaxy; until 2026-12-03 this sentence grouped it with #1–#2); 1 shares its root with MOND (#5 TEST-25: Cassini excludes McGaugh\'s own function too), but not its escape: MOND\'s sharper δ = 3 passes at 1.3σ with bulges removed and M/L free, while the compander cannot sharpen past μ = tanh and stays at ≥ 3.9σ at γ = 2 for every disc M/L up to 3, even with a galaxy-block bootstrap (calibrated footing, 2026-11-28/30; until 2026-12-12 this sentence said the compander passes at twice MOND\'s M/L, a result that needed distances and inclinations pinned); whether that moves #5 into the first group is the project lead\'s call; 1 is a registration the equation could never have met (#4, the environment amplitude); 1 is a construction check run on a simulation (#6 Bell/CHSH), though the class it belongs to, local substrates, is excluded on data by loophole-free Bell experiments (Hensen et al. 2015, S = 2.42 ± 0.20), so it is inherited from Bell\u2019s theorem plus experiment, as #5 is from MOND (added 2026-11-20). The strongest independent dataset against the boost cap, galaxy weak lensing (KiDS-1000), excludes the framework\u2019s own 1/Ω_m cap whichever way light is assumed to bend, and the most permissive cap only if hidden baryons are below about 6× the stars and cold gas (until 2026-11-20 this sentence said it excludes every Ω_m-based cap); it is recorded on rows #1–#2 rather than as a seventh row because it shares their root. Several executed exclusions of the archive\'s own equations sit outside the count because no failure condition was written before they ran (the covariant dark-energy completions, the density fit at the formula knee, the modified-G reading against lunar laser ranging); whether to print them beside the count is the project lead\'s call.';

/**
 * The lensing leg's two conditions, one sentence (2026-11-10). A researcher simulated-visitor persona pointed out that
 * /for-researchers says "no light-deflection rule exists" while TEST-10's card and the ledger note use the KiDS lensing RAR
 * as the "independent leg" that settles the ceiling convention. Reading a lensing g_obs as a dynamical boost assumes light
 * follows the same effective potential as stars (true by construction in AeST/TeVeS; undefined here). The ×5 is the site's own
 * allowance (09-25), not Brouwer et al.'s: their fiducial g_bar is stars + cold gas only (Sec. 1 footnote 3, read verbatim
 * 2026-11-10), so hot gas is not double-counted, but their own footnote allows up to about ×10 at the outer edge, at which
 * the most permissive cap would pass at 1e-14. Rendered wherever the leg is used to settle anything.
 */
export const LENSING_LEG_ASSUMPTION =
  'Two conditions travel with the lensing leg. (1) It assumes light follows the same effective potential that moves stars, as it does by construction in AeST and TeVeS; this framework has no light-deflection rule (see For Researchers). Declining to write one does not rescue the framework\'s own cap, 1/Ω_m = 3.17. If light followed the visible matter alone, lensing would show no excess, and the KiDS-1000 bins show 24–46× in the three reliable bins below 10⁻¹² m/s², 7–11σ above even a ×10 baryon allowance. If light follows the boosted potential, the 3.17 cap is exceeded in three reliable bins at ×5 (4–9σ) and in one at ×10 (4.2σ). A third reading, in which unseen matter does the lensing, is the dark-matter fork: then the boost is not what bends light and lensing does not test the cap at all (maintainer/scripts/efe_free_corner_which_acceleration.py, section 3, PREREG 3d53a42). (2) The "×5 on the baryons" is this site\'s own allowance, not a number from Brouwer et al. 2021, whose fiducial g_bar "only takes into account the stellar and cold gas mass" (their footnote 3); the same footnote allows hot gas, dust and missing baryons to raise g_bar by about ×10 at the lowest accelerations. On the published bins (explorer 2026-11-10), at ×10 the most permissive cap (6.39) passes every bin above 10⁻¹³ m/s², the range Brouwer et al. treat as safely isolated, and fails only in the three bins below it, where they say satellites may contribute; at ×5 its exclusion rests on one bin (1.3×10⁻¹³ m/s², 4.1σ) at the edge of that range. So lensing excludes the framework as written under either reading of light, and excludes the most permissive cap only if hidden baryons are below about 6× the stars and cold gas at about 0.3 Mpc. Until 2026-11-11 this sentence said the 6.39 cap "passes at 10⁻¹⁴ and fails only at 10⁻¹⁵" at ×10; that was read off a fitted curve, not the bins.';

/**
 * What "refutes the framework's own content on outside data" means, defined once (2026-11-10). A technical-writer persona
 * counted fifteen count sentences and found "only row #2", "3 rows" and "only TEST-10" answering the same question with
 * three unnamed criteria. They are consistent once the criterion and its scope are printed.
 */
export const FRAMEWORK_CONTENT_CRITERION =
  'A row "refutes the framework\'s own content on outside data" when both hold: (a) the statement killed is one the archive asserts for this framework (not a registered amplitude its own equation cannot produce, as in #4, and not a function it shares with MOND, as in #5), and (b) the kill came from an external dataset the framework did not fit, not from a simulation (which excludes #6). Of all six, two meet it outright (#1 TEST-09, #2 TEST-10). #3 (the γ = 2 pin) meets (a) and (b) but is a preference of about 2σ, not a refutation under any significance convention (until 2026-12-03 this sentence listed it as a third). Of the four that survive every counting rule on file (#2, #4, #5, #6), only #2 does.';

/**
 * One statement of TEST-25, rendered on every page that gives its status (2026-11-08). A graduate persona found three different
 * statements on three pages; a researcher persona found 8.7σ quoted without the published range. Explorer 2026-11-07 supplied
 * the Υ-free column (scripts/cassini_both_families_upsilon_free.py, PREREG 10d0bdf). Do not quote "stays above 10σ with Υ free":
 * that held by 0.03σ at one prior width. The robust statement is the Υ_d each family needs in order to pass.
 */
/**
 * The EFE-free corner, one status (2026-11-09). A researcher persona found it alive in some sentences of Tier 1 and dead in others,
 * and absent from /for-researchers' DR4 row. Every page that discusses it renders this.
 */
export const GAMMA2_OWN_UPSILON_SENTENCE =
  'With one global Υ per law (γ = 2 best at 0.61, McGaugh at 0.54; same parameter count), ΔBIC is +46 by point (galaxy-block bootstrap 95%: −26 to +132) and +2.7 by galaxy. A noise-free twin puts a McGaugh world at +44 and a γ = 2 world at −43, so the data sit about 2σ from a γ = 2 world, in line with the 1.9–2.3σ from per-galaxy nuisances. Read this row as disfavoured at about 2σ. (maintainer/scripts/gamma2_global_upsilon_per_law.py, PREREG 5a95614; twin post-hoc.)';

/**
 * One short verdict for the γ = 2 pin, for tool pages and tables (2026-12-04). Three tool pages still gave only
 * "+184 (Υ frozen; +46 with Υ free)" after the 12-03 regrouping (visitor technical-writer and graduate personas).
 * Render this instead of hand-copying a figure. The long form is GAMMA2_OWN_UPSILON_SENTENCE.
 */
export const GAMMA2_VERDICT_SHORT =
  'disfavoured at about 2σ on galaxies alone, and excluded once the Solar System is added (Cassini, TEST-25: 4.9–7.1σ on the most lenient arm, where MOND’s sharper δ = 3 passes)';

/** The detail behind GAMMA2_VERDICT_SHORT (split 2026-12-19: the "short" form had grown to ~130 words inside slider readouts). */
export const GAMMA2_VERDICT_DETAIL =
  'Cassini, TEST-25: 7.1σ, or 4.9σ with a galaxy-block bootstrap, on the most lenient arm, where MOND’s sharper δ = 3 passes; read instead as an algebraic law of each body’s total acceleration, it turns Saturn’s perihelion by over 10³σ, maintainer/scripts/gamma2_total_acceleration_reading_saturn.py) (galaxies, with each law’s own global Υ: ΔBIC +46 by point, +2.7 by galaxy; “about 2σ” = the data at +46 sit next to a noise-free MOND twin world at +44 and ~2.2 galaxy-bootstrap σ (σ ≈ 40) from a γ = 2 twin at −43; the +184 holds only with the points treated as independent and Υ frozen at 0.5, and the frozen-Υ galaxy-level +11 is superseded)';

/**
 * Badge descriptor for γ = 2/√N_corr (2026-12-04). The Crossover Visualizer's 2026-11-28 revision made the variable
 * mismatch (sharpness is measured in temperature; C's axis is density) the decisive defect and scoped the sign to BCS
 * and dilute BECs (helium-4's transition is broad). Four pages still applied the sign to every collective system
 * (visitor technical-writer persona, 2026-12-04). Every badge for this formula renders this string.
 */
export const NCORR_FORMULA_BADGE_LABEL =
  'Audited-Negative — no temperature axis; sign inverted for superconductors and ultracold gases (not liquid helium)';

/** Every γ is a MOND μ (2026-11-09, graduate persona; checked by hand). */
export const EVERY_GAMMA_IS_A_MU_SENTENCE =
  'Every γ is a MOND interpolating function: C ≈ γx in the deep regime, so the compander has the right limits with a₀ = a₀′/γ, and γ only picks the transition shape and the return exponent q = 2γ. So γ = 2 against McGaugh selects among MOND\'s functions. It does not test a rival to MOND.';

export const EFE_FREE_CORNER_STATUS =
  'The EFE-free corner, one status (2026-11-12): not a defined model, and where it is defined it is excluded or not novel. It is the acceleration-keyed compander at γ ≈ 0.87–0.95, read algebraically. An algebraic law has to say which acceleration enters C, and the framework has not said. Read as each body\'s total acceleration, the only reading a local law can evaluate, it has an external field effect after all (wide-binary boost 1.17–1.30, not the 1.5–2.7 below), and it leaves the planets behind the Sun: the Sun\'s Galactic acceleration is boosted by about 1.3 and Saturn\'s is not, a relative push of about 5×10⁻¹¹ m/s² that would turn Saturn\'s perihelion by about 85,000 mas per century against a measured −0.32 ± 0.47 mas per century (Pitjeva & Pitjev 2013, EPM2011 Table 4, which prints −0.0032 ± 0.0047 mas/yr; unit checked 2026-11-27; maintainer/scripts/efe_free_corner_which_acceleration.py, PREREG 3d53a42; the hand estimate preceded the registration, so this is a check, not a blind test). Read as the internal acceleration of a chosen system, which is what every number below uses, it needs a rule for which bodies form the system, and no document writes one. This is the question Milgrom raised in 1983 for composite bodies and, specifically, for nearby open clusters (internal accelerations far below a₀ inside a Galactic field above it), and the reason he introduced the external field effect; Felten 1984 and Bekenstein & Milgrom 1984 followed. One rule has been written that would do what the corner needs: Milgrom\'s 2011 frequency-by-frequency toy model of modified inertia (arXiv:1111.1611 §3.1), which he set aside in the next sentence as observationally excluded ("I think that an EFE in MOND is observationally required"). Adopting it would make the corner MOND as modified inertia with a γ, not this framework\'s content. On nearby open clusters the internal reading predicts dispersions of 0.46–1.05 km/s; binary-cleaned measurements (Pleiades, M67, NGC 188) are 0.34–0.63 of that and 0.9–1.4 of Newton at the mid counted mass, uncleaned Gaia proper motions are 0.85–1.06 of it, and the binary term in the cleaned clusters (0.49–0.56 km/s) is as large as the prediction itself, so the kill fixed in advance was not met (explorer 2026-11-11, PREREG a1b3be0). That kill was fixed before retrieval: z = (σ_pred − σ_obs)/√(σ_err² + (0.2σ_pred)²) ≥ 3 in at least two of these three clusters, at the lowest counted mass and the largest published Gaia-era σ, a value that still contains binaries. The Hyades now add a fourth cleaned value: 0.21 ± 0.05 km/s inside about 5.5 pc from 45 years of radial velocities with binaries removed (Torres, Stefanik & Latham 2026, arXiv:2603.00229v2 §12), which is 0.30 of the internal-reading prediction and 0.91 of Newton, 3.3σ below the prediction with a 20% systematic (explorer 2026-11-12, PREREG 8d8070a, scored post hoc). Unrecognised long-period binaries can only inflate that value. A second, per-cluster rule sits in the DR4 reading key (11-12 addendum, thresholds chosen after the pre-DR4 values were seen): on binary-cleaned values, obs/pred ≤ 0.65 counts against the internal reading and ≥ 0.85 supports it. Four of its six clusters already sit at or below 0.65 on pre-DR4 data. The two rules disagree because one reads σ with binaries in and the other with binaries out; the open-cluster leg stands decided against the internal reading unless DR4\'s cleaned values differ. The wide-binary leg tests a different frequency window and stays open. On the internal reading: Cassini\'s quadrupole test does not reach it; the direct perihelion tail sets its floor of γ ≳ 0.87; it costs about 1.2σ on SPARC at galaxy level and about 3σ on globular clusters (Δχ² = +54 ± 19 against Newton, conditional on the mass model). On dwarf spheroidals it is isolated MOND with a₀ → 1.1×10⁻¹⁰ and cannot see γ: Crater II sits 1.2–1.8σ below it once Υ_V = 1–2 and a 20% estimator systematic are carried (up to about 4σ at Υ_V = 2 with random errors only), Antlia 2 from the same survey sits on it and 2.4σ above MOND\'s external-field value, and the re-measured Andromeda dwarfs fit it at χ² = 6.6 for six rows (explorer 2026-11-10, PREREG 9fd9639; the kill criterion fixed in advance was not met). Gaia DR4 can kill the internal reading: its boost keeps rising as the internal acceleration falls (estimate: 1.49 at 1.0×10⁻¹⁰ m/s², 2.70 at 0.2×10⁻¹⁰), where external-field-dominated MOND levels off. Not yet run against binned wide-binary data. Keeping or losing it cannot move Bucket 0. The wide-binary leg now has a check against published DR3 numbers (maintainer 2026-11-25, predictions committed 590d4d4 before running, 3 of 4 held): Chae 2023 prints the boost at two characteristic accelerations, 1.43 ± 0.06 at 10^−10.15 and 1.117 ± 0.025 at 10^−8.91 m/s². The internal reading predicts 1.59–1.71 and 1.01–1.02 there (2.6–4.7σ too high, about 4σ too low), and 1.57–1.67 for their ratio against Chae\'s 1.28 ± 0.06 (4.7–6.4σ). Its trend is wrong at both ends in the analysis that reports a boost, and the Newtonian-leaning analyses sit further below it (maintainer/scripts/efe_free_corner_vs_chae2023_points.py). The DR4 key carries a numeric trend rule: boost(0.2)/boost(1.0) ≥ 1.5 has the corner\'s shape, ≤ 1.2 rules it out.';

export const TEST25_STATUS_SENTENCE =
  'TEST-25 status (2026-11-30, from the explorer\'s 2026-11-28 calibration). The in-house Cassini instrument now reproduces the two published analyses: every Q₂ that Desmond, Hees & Famaey 2024 (DHF24) and Park et al. 2026 print, to ≤ 0.3 %, and their SPARC tensions to about 1σ once per-galaxy distance and inclination float (in-house 13.3 / 12.3 / 2.8σ against the published 15.0 / 12.0 / 3.8σ for the fiducial, free-M/L and no-bulge fits, scored against the DE440 Cassini value). Published, for MOND\'s own slowly-transitioning functions: 8.7σ fiducial and 1.9σ with M/L freedom and bulge galaxies removed, against the 2014 Cassini value (DHF24); 3–15σ against the DE440 value (Park et al. 2026; no bulges, 3.8 / 2.8σ). The compander on the same footing: 13.8σ fiducial, 11.4σ with the M/L centre free; with bulges removed as well (the most lenient arm), 7.1σ at γ = 2, 5.5σ at γ = 3, 3.2σ at γ = 10, and a floor of 2.2σ reached only as γ → ∞, where the family tends to μ = tanh and cannot get sharper. MOND\'s δ-family has no such ceiling (δ = 3 passes at 1.3σ). The framework\'s only rule for γ (2/√N_corr with N_corr ≥ 1) caps it at 2, where the compander is at 5–7σ (galaxy-level vs point-level errors) even on the most lenient arm. So the root is shared with MOND at δ = 1 / γ ≈ ½, and the sharpness ceiling is the compander\'s own. Superseded on 2026-11-30: the 2026-11-06/07 in-house figures (14.5–19.3σ for γ = 0.3–3 with M/L pinned; a pass at Υ_d ≈ 1.2–1.4), whose SPARC likelihood had no distance or inclination nuisances and was harsher by up to several σ. On the calibrated footing the compander\'s best M/L is 0.69–0.80, the same as MOND\'s, and a heavier disc does not let it pass: holding the M/L centre at up to 3 (six times stellar populations), γ = 2 stays at 5.0σ and γ = 3 at 3.8σ, at a SPARC cost near +1,500; the old Υ_d ≈ 1.2–1.4 pass needed distances and inclinations pinned (explorer 2026-11-30, registered before the run; 3 predictions held, 0 failed, 3 conditional ones never triggered). The family passes only at its γ → ∞ boundary, μ = tanh(g/a₀′), at an M/L centre of about 1.0; γ has dropped out there, so it is a MOND interpolating function and not a framework variant. Width convention: σ values with bulges removed use point-level SPARC widths; a galaxy-block bootstrap widens the a₀ width 2.7–2.8× and softens those tensions by 15–35 %, MOND\'s included (MOND δ = 2: 5.6 → 3.9σ; compander γ = 2: 7.1 → 4.9σ, γ = 3: 5.5 → 3.9σ). No verdict moves: γ = 2–3 still fail at every disc M/L up to 3 (≥ 3.9σ and ≥ 3.0σ), and the fiducial arm stays far above 5σ for both families. Also withdrawn: the sentence "Cassini demands δ ≳ 2.5", which DHF24 never state (their δ = 2.49 is a best fit to bulge-free galaxies).';
/**
 * One gloss for γ, used at every point of definition (2026-11-12). A technical-writer simulated-visitor persona found three
 * definitions of γ (sharpness, Hill coefficient, fitted dial) and a graduate persona showed "Hill exponent n = 2γ" holds only
 * in the variable 1+x (near ρ = 0, C ≈ γx is linear for every γ, while a Hill function in x goes as xⁿ). Checked by hand.
 */
export const GAMMA_GLOSS =
  'γ sets the width of the switch, down to a floor. The 10–90% width is 13 decades at γ = 0.046, 1.91 at ½, 1.50 at 1, 1.33 at 2 and 1.20 at 10, and it never goes below about 1.17 decades (the γ → ∞ limit). So small γ really does flatten the curve (in the variable ln(1 + x) the width is exactly 0.596/γ decades), but no γ gives a sharp switch, and above γ ≈ 1 raising it moves the knee more than it narrows the switch. It also sets how fast C first rises (C ≈ γ·x just above zero) and how fast it closes on 1 (1 − C ≈ 2x^(−2γ) far above the knee). The function is exactly a Hill function of exponent 2γ in the variable 1 + x, not in x, so "Hill coefficient" describes only the tail. In fits it is a fitted number (0.489 with acceleration as the argument, 0.046 with density).';

/**
 * Which C (2026-11-12). The same persona found the "three functions share this letter" warning only on /for-researchers and
 * the landing physicist fold, not at the points of definition (Core Idea card, glossary Coherence entry). Rendered there now.
 */
export const WHICH_C_CALLOUT =
  'Four functions share the letter C on this site. C_ρ, the landing equation, takes density. C_g takes acceleration and is the one every galaxy fit used (at γ = ½ it is exactly MOND\'s simple interpolating function). C_a is the acceleration-keyed form with a floor at Ω_m, used by TEST-09 and TEST-10. C_f is C_ρ with the same floor, used by the Galaxy Plotter. A result quoted for one is not a result for the others; the density-keyed C_ρ loses to C_g on SPARC by ΔBIC +2843.';

/**
 * TEST-10 in one statement (2026-11-11). A researcher simulated-visitor persona found "fires at every candidate ceiling"
 * beside "none after a 153-disc trials correction" and a stale one-disc "14" bound. TEST-10 is the one row that refutes the framework's
 * own content on outside data under every counting rule, so its wording is fixed here and rendered wherever the row is summarised.
 * Numbers: maintainer/scripts/test10_bmax_3sigma_scan.py (PREREG 0be9704); explorer 2026-10-29 (PREREG d38045c).
 */
export const TEST10_ONE_STATEMENT =
  'TEST-10 in one statement: under its registered rule, which is a face-value count with no significance term, the ceiling is exceeded at every candidate value. At the framework\'s own 1/Ω_m = 3.17, 106 of 153 discs exceed it at face value and 28 at 3σ or more (10 after correcting for 153 discs). At the most permissive candidate, Ω_m/Ω_b = 6.39, 28 exceed at face value, 2 at 3σ or more on the outer half of their curves (NGC 2915, NGC 3741), and none after the correction. As a bound, rotation curves exclude caps up to about 7.5 at 3σ from one disc (about 5.7 after the correction). All of it is conditional on the gas census: doubling the gas removes NGC 3741. The 13.7 once printed as an upper bound of 14 is one disc\'s maximum, not a bound.';

/**
 * The bounded-boost family at its most permissive cap, both rotation-curve tests read together (2026-11-14). A graduate
 * simulated-visitor persona found that each test's own numbers leave Ω_m/Ω_b alive at corrected significance and that no
 * page said so in one sentence. Numbers are the ones already printed: TEST-09 sweep (which_C_carries_the_floor.py, 2026-09-18),
 * TEST10_ONE_STATEMENT, LENSING_LEG_ASSUMPTION. No new computation.
 * 2026-11-15: a researcher persona asked why the light-rule-free dSph test was never run at 6.39. It had been tabulated
 * (explorer 2026-08-23) at 3.17 and 13.7 only; maintainer/scripts/cap6p39_vs_dsph.py (PREREG c7d729c, 5/5 held, identity
 * control exact) joins it. Cluster sentence from explorer 2026-11-14 (Eckert+22 / Allen+08 not re-read against the PDF).
 */
/** TEST-04a, one status everywhere (2026-11-20). A technical-writer persona found it "Failed" on Honest Assessment,
 *  "Untested / underpowered (not Failed)" on Tier 1 and the Test Roadmap, "Kill Triggered" on /cosmology-predictions, and three
 *  σ figures in the glossary with no sentence tying them together. */
/* 2026-12-27: was 'untested', whose definition is "not yet run"; this test ran. Parked until the registration is tightened = Sidelined. */
export const TEST04A_BADGE = 'sidelined' as const;
export const TEST04A_BADGE_LABEL =
  'Sidelined — it ran, and was too weak to decide (underpowered as registered); not counted; its mechanism was withdrawn in August 2026';
export const TEST04A_SIGMA_SENTENCE =
  'Three σ figures appear for TEST-04a, and they measure three different things. 2.4σ is the miss on σ₈, a GR-conditioned amplitude the test did not register. About 1.5σ is the distance from the prediction (fσ₈ = 0.418) to DESI DR1\u2019s LRG1 value (0.516 +0.057/−0.066). About 0.9σ is how far that value sits past the registered 0.46 threshold, against a demand of more than 3σ. On the registered statistic the test is underpowered; it is not a refutation and not a pass.';

export const BOUNDED_BOOST_JOINT =
  'Both rotation-curve tests together: TEST-09 (BTFR slope) excludes caps up to about 5.3, and TEST-10 (dwarf dark-matter fractions) excludes caps up to about 5.7 after correcting for 153 discs. The framework\'s own cap, 1/Ω_m = 3.17, fails both. The most permissive candidate, Ω_m/Ω_b = 6.39, fails neither at corrected significance: TEST-09 does not fire there (|Δn| = 0.26 against a 0.3 threshold), and TEST-10 fires there only under its registered face-value count (28 discs above, none after the trials correction). Rotation curves are not the only matter-dynamics test, though, and two others reach 6.39 with no rule about light. Dwarf spheroidals, which are held up by random stellar motions and contain no gas: Draco needs a boost of about 42 at the heaviest plausible stars (M/L = 4, Wolf et al. 2010 mass estimator) and exceeds 6.39 at 5.2–11σ with its dispersion, luminosity, size and distance errors all carried; luminosity is now the largest error. That uses Draco\u2019s modern dispersion, 9.55 ± 0.26 km/s (Geha et al. 2026, arXiv:2602.10200, Table A1). The 9.1 ± 1.2 km/s used here until 2026-11-25 is a compilation value whose cited source never prints it, and on its own it gave 4.5σ (explorer 2026-11-24). Escape needs stars weighing about 19 times their light, far beyond an old stellar population. Crater II, which gave 4.2σ, is observed to be disrupting (Limberg et al. 2025 report a ≈7σ velocity gradient along its tidal debris track and a lower central dispersion, which alone cuts its required boost by 0.86), so it is not an equilibrium test and the dwarf leg rests on Draco (explorer 2026-11-19). Under Walker et al. 2009\u2019s smaller estimator Draco\u2019s required boost falls to about 26, still about 12σ above 6.39 on the dispersion error alone (full budget not recomputed for that estimator). Until 2026-11-19 this sentence said 100 and 60, 4.9σ each, and 8–12: the script applied Wolf\u2019s coefficient for the projected half-light radius (4) to the 3D radius, which overstates the dynamical mass by 4/3 (maintainer/scripts/cap6p39_vs_dsph_estimator.py). Draco fails MOND too, so it counts against the cap, not for MOND; Crater II is where MOND\'s advance prediction (McGaugh 2016, σ ≈ 2.1 km/s) matched, but the disruption that removes it as a cap test removes it as a clean test of that prediction too, so it counts for neither side (maintainer 2026-11-15, maintainer/scripts/cap6p39_vs_dsph.py, registered, inputs from explorer 2026-08-23). And hot gas in galaxy clusters: X-ray masses put massive clusters on the cap at R₅₀₀ and above it in their cores at face value, within the calibration systematic for the ensemble (explorer 2026-11-14, a reading chosen after seeing the data). Weak lensing reaches 6.39 too, but only if light follows the boosted potential. So the cap family is excluded up to about 11 by Draco after the trials correction (13.9 locally; about 7 under Walker\u2019s estimator), with no light rule; the open escape is non-equilibrium, not a missing rule about light. Until 2026-11-15 this sentence said that only weak lensing reached 6.39, which the archive\'s own dwarf table from 2026-08-23 already contradicted.';

/**
 * What the +2843 compares (2026-11-11). A graduate simulated-visitor persona could not find the comparator, N or free
 * parameters on the page that leads with the number, and found "γ free" on one page and "ρ_crit free" on another (both are).
 * From the docstring and output of maintainer/scripts/dbic2843_galaxy_level.py (PREREG, 6/6 held, 2026-10-18).
 */
export const DBIC2843_SPEC =
  'What the +2843 compares: the density-keyed law g_obs = g_bar/tanh(γ ln(1+ρ/ρ_crit)) (algebraic, no floor, ρ = Σ/2h with h = 0.3 kpc, one ρ_crit for all galaxies) against the acceleration-keyed compander, on the same 2,438 SPARC points in 122 galaxies at Υ_disk = 0.5 and Υ_bulge = 0.7. Each law has three free numbers (γ, its knee, an intrinsic scatter), so no parameter penalty enters and ΔBIC is the difference in −2 ln L. Refitting both laws on resampled galaxies gives a 95% range of 2,178 to 3,590, and the density law is worse in 105 of 122 galaxies (maintainer/scripts/dbic2843_galaxy_level.py). Where the site rescales it for correlated points, +142 divides by the point-to-galaxy ratio of 20 and +164 by the measured inflation of about 17 (N_eff ≈ 140). Why 122 galaxies and not the 166 of the acceleration-only RAR runs: the loader keeps only galaxies with a flat-rotation speed V_flat in SPARC Table 1, which the speed-dependent knee variants need. Because h is one constant, it is absorbed into ρ_crit, so the law is in effect keyed on surface density Σ. Where the loss comes from (maintainer 2026-11-19, post-hoc, maintainer/scripts/dbic2843_where_it_comes_from.py): not mainly the outskirts. It is spread along the curves (18% / 26% / 26% / 31% from the innermost to the outermost quarter of each curve) and comes from both ends of the acceleration range: the density law over-predicts g_obs by 0.21 dex where g_bar > 10⁻¹⁰ m/s² (bright inner discs) and under-predicts it by 0.21 dex where g_bar < 10⁻¹¹ (the acceleration-keyed law is within 0.01 dex at both ends). That is a tilt: the fitted γ = 0.046 makes C ≈ 0.046·ln(ρ/ρ_crit), which changes too little across the sample to give a boost near 1 in bright centres and near 10 in the outskirts at once, so the fit splits the difference. Σ-keying does not track g-keying even in the inner disc.';


/**
 * Claims about other people's papers and code (2026-11-11). A researcher simulated-visitor persona: the site asserts, on single
 * AI sessions, that named third-party papers contain errors or fail. Telling the authors is outward-facing and gates on the
 * project lead (routed 2026-11-08, 11-09, 11-10, 11-11). Until then every such claim renders this.
 */
export const THIRD_PARTY_CLAIM_LABEL =
  'Not confirmed by the authors, who have not been contacted. This is a reading of their public paper or code by one AI session on this site; it has not been reviewed by anyone outside. Treat it as a question for the authors, not as a finding about their work.';

/** Sentence rewritten 2026-09-14: the old form ("6 executed refutations; 2 … roots + 1 + 1 + 1") summed
 *  to 5 and a graduate-physics persona read it as an arithmetic error. */

/** Galaxy samples. 14,610 is the sample actually RUN (175 SPARC + 14,435 ALFALFA–SDSS after
 *  the optimal quality cut). 14,760 (175 + 14,585) is the full cross-match before cuts;
 *  the landing tile was corrected to 14,610 on 2026-08-10 and the rest of the site is
 *  being aligned to it. State the sample whenever the total appears. */
export const GALAXIES_RUN = '14,610';
export const GALAXIES_RUN_BREAKDOWN = '175 SPARC + 14,435 ALFALFA–SDSS (quality cut)';
export const GALAXIES_FULL = '14,760';
export const GALAXIES_FULL_BREAKDOWN = '175 SPARC + 14,585 ALFALFA–SDSS (full cross-match)';

/** The number that actually tested the MECHANISM. Every executed kill (γ=2 pin, boost ceiling
 *  via TEST-09/10, environment null, Cassini squeeze) ran on the 175 resolved SPARC rotation
 *  curves (123 after TEST-09's quality cut, 153 for TEST-10). The ALFALFA–SDSS Tully–Fisher
 *  scatter test (TEST-03) was registered and never run as registered; its 14,435 objects were
 *  used for a morphology statistic, not a mechanism test. Added 2026-09-06 after three visitor
 *  personas independently asked which number is honest. */
export const GALAXIES_MECHANISM = '175';
export const GALAXIES_SENTENCE =
  '14,610 galaxies run (175 SPARC + 14,435 ALFALFA–SDSS after the quality cut); the mechanism itself was tested on the 175 resolved SPARC rotation curves — the registered Tully–Fisher environment test (TEST-03, on the 14,585-galaxy cross-match) was never run as registered';

/** A2ACW session count. The archive's own tallies disagree by hundreds; 3,308 is the
 *  figure the site quotes when a point value is needed, "~3,300" in prose. */
export const SESSIONS_POINT = '3,308';
export const SESSIONS_APPROX = '~3,300';

/** The A2ACW specificity arm's held-out calibration set (Session 662; proposal
 *  `a2acw_specificity_null_baseline.md`). Until 2026-09-05 the /a2acw page listed a
 *  different set ("COBE, Higgs, GW first detection") that appears nowhere in the archive. */
export const A2ACW_CALIBRATION_SET = 'Dirac 1928, Bell 1964, BCS 1957, Higgs 1964, Hawking 1974, Noether 1918';

/** Registered test namespace. TEST-01 … TEST-24 is the registry the "24 experiments"
 *  count refers to; TEST-25 (Cassini/SPARC squeeze, renumbered 2026-08-10) and TEST-26
 *  (dark-energy sector, proposed) were added after the registry closed and are listed but
 *  not counted. */
export const REGISTERED_TESTS = 24;
export const POST_REGISTRY_TESTS = ['TEST-25', 'TEST-26'];

/**
 * The six executed refutations, one row each, in one place (2026-09-25). Three visitor personas
 * on 2026-09-25 could not map "6 refutations" to a list of IDs on any single page: the catalog
 * named 4 items, the 5th was unnumbered elsewhere, roots were named by mechanism, and "5 executed"
 * on Tier 1 meant a different set. Rendered by <RefutationLedger /> on /honest-assessment#refutation-ledger;
 * every scoreboard links there. `whichC` follows the archive's 2026-08-24 three-C mapping
 * (#1,#2 → C_a floored; #3,#5 → C_g; #4 → C_ρ; #6 → no C).
 */
export interface RefutationRow {
  n: number;
  what: string;
  ids: string;
  root: string;
  whichC: string;
  data: string;
  /** One line for the table. The full note (`convention`) folds under it. */
  short: string;
  convention: string;
}

export const REFUTATION_ROWS: RefutationRow[] = [
  {
    n: 1,
    what: 'BTFR slope: a capped boost cannot give the observed mass–velocity slope',
    ids: 'TEST-09',
    root: 'Boost ceiling (same inequality as #2)',
    whichC: 'C_a, acceleration-keyed, floored at Ω_m',
    data: '123 SPARC rotation curves',
    short: 'Yes. The registered kill fires only at a cap of 1/Ω_m = 3.17',
    convention: 'Registered kill fires only at B_max = 1/Ω_m (not at the two baryon-budget ceilings). The ceiling itself is excluded at every Ω_m-based convention by the weak-lensing RAR (#1–#2 note below).',
  },
  {
    n: 2,
    what: 'Dwarf dark-matter fractions: 69% of galaxies exceed the 68.5% cap',
    ids: 'TEST-10',
    root: 'Boost ceiling (same inequality as #1)',
    whichC: 'C_a, acceleration-keyed, floored at Ω_m',
    data: '153 SPARC rotation curves',
    short: 'No. It fires at every candidate cap at face value; at 6.39 no single rotation curve survives a trials correction',
    convention: 'Not convention-dependent in kind, unlike #1. At 1/Ω_m (cap 68.5%) 106/153 discs exceed; at the most permissive Ω_m/Ω_b = 6.39 (cap 84%) 28/153 still do at face value, and with distance, inclination and M/L propagated (explorer 2026-10-29) 3 stay above it at ≥ 3σ (NGC 2915, NGC 3741, UGC 06667; 6 at 2σ). UGC 06667\'s excess sits in inner points where SPARC lists no gas; on the outer half of each curve 2 stay at ≥ 3σ, and none clears a trials correction for 153 discs (2026-11-08). As a bound: caps up to B_max ≈ 7.5 are excluded at 3σ for one disc, up to ≈ 5.7 after that correction; the 13.7 is a sample maximum, not a bound. ESO 444-G084 drops to 1.65σ under its inclination error. The condition is the gas census: gas × 2.0 removes NGC 3741 and × 3.1 removes NGC 2915; a uniform factor that large is disfavoured by the BTFR (c ≤ 1.25 at Υ* = 0.5), but gas hidden differently in each galaxy is not excluded. Lensing: as #1, also census-conditional. Off the rotation curves, the gas-free dwarf spheroidal Draco exceeds 6.39 at 5.2–11σ at M/L = 4 under Wolf et al. 2010\u2019s mass estimator, with its modern dispersion (9.55 ± 0.26 km/s, Geha et al. 2026) and its luminosity, size and distance errors carried (explorer 2026-11-24; about 12σ on the dispersion error alone under Walker et al. 2009\u2019s smaller estimator). Crater II, which also exceeded it, has since been observed disrupting and is not an equilibrium test (explorer 2026-11-19), with no gas census and no light rule involved; their escape is tidal inflation of the measured speeds (maintainer/scripts/cap6p39_vs_dsph.py, 2026-11-15).',
  },
  {
    n: 3,
    what: 'RAR transition shape at the framework\'s own γ = 2 (ΔBIC = +46 by point and +2.7 by galaxy with each law\'s own global Υ; +184 by point with Υ frozen at 0.5)',
    ids: 'unnumbered (closed 2026-05-21)',
    root: 'The γ = 2 pin',
    whichC: 'C_g, keyed on observed acceleration',
    data: 'SPARC radial acceleration relation (2,807 points)',
    short: 'Depends on the unit. +46 by point, +2.7 by galaxy: disfavoured at about 2σ',
    convention: 'Effective-N. The +184 treats 2,807 points as independent and holds Υ_disk = 0.5 for both laws. With one global Υ per law (γ = 2 best at 0.61, McGaugh at 0.54; same parameter count), ΔBIC is +46 by point (galaxy-block bootstrap 95%: −26 to +132) and +2.7 by galaxy. A noise-free twin puts a McGaugh world at +44 and a γ = 2 world at −43, so the data sit about 2σ from a γ = 2 world, in line with the 1.9–2.3σ from per-galaxy nuisances. Read this row as disfavoured at about 2σ. Every γ is itself a MOND μ, so this row selects among MOND\'s functions. With γ free at Υ = 0.5 the fit lands on MOND\'s simple μ (a reparametrization, not a refutation).',
  },
  {
    n: 4,
    what: 'Environment: void galaxies do not sit high on the RAR (r² = 0.0001 vs a registered > 20%)',
    ids: 'TEST-03s (archive: S177 / TEST-08); the TEST-01 and TEST-05 cards point to this one run',
    root: 'An unmeetable registration (S177\'s > 20% amplitude, which C(ρ)\'s own lever never predicted)',
    whichC: 'C_ρ, density-keyed',
    data: 'SPARC + Cosmicflows-4 density field',
    short: 'No',
    convention: 'None.',
  },
  {
    n: 5,
    what: 'Cassini/SPARC squeeze: no γ fits galaxies and the Solar System together (published for MOND\'s functions: 1.9–15σ by mass model, 8.7σ fiducial; in-house compander on the calibrated footing: 13.8σ fiducial, 5–7σ at γ = 2 without bulges)',
    ids: 'TEST-25',
    root: 'Shared with MOND\'s slowly-transitioning interpolating functions under a modified-Poisson completion (Desmond, Hees & Famaey 2024; MOND\'s own RAR fit fails the same instrument at 13.3σ on the calibrated footing, the compander at 13.8σ). Not symmetric: MOND\'s δ-family has sharper members that pass (δ = 3 at 1.3σ on the footing calibrated against Desmond et al. and Park et al., 2026-11-28); the compander has a sharpness ceiling (μ = tanh as γ → ∞, 2.2σ) and sits at 5–7σ or more for γ ≤ 2. Not a refutation of MOND as a whole.',
    whichC: 'C_g, keyed on observed acceleration',
    data: 'Cassini quadrupole bound + SPARC',
    short: 'No. It fails at every γ up to 3, on the most lenient footing too',
    convention: 'None, for the published range or the in-house intersection (2026-11-06). With the galaxy as the unit the SPARC-allowed γ band widens to 0.3–1.7, but with a₀ taken from SPARC at each γ, Cassini fails at every γ ≤ 3 (calibrated footing, 2026-11-28: ≥ 5.5σ even with bulges removed and M/L free), so the intersection stays empty. Until 2026-11-06 this row said γ ≈ 1.5–1.7 passes both; that pass came from a scan that held a₀ fixed at 1.03×10⁻¹⁰.',
  },
  {
    n: 6,
    what: 'Bell/CHSH: the no-signaling substrate constructions stay at S ≤ 2 (quantum needs 2√2; the one arm above 2, up to 2.67, signals)',
    ids: 'Bet B1 (not a TEST ID)',
    root: 'Bell\'s theorem (local arm); two nonlocal constructions null',
    whichC: 'none (no C function involved)',
    data: 'Construction check, not external data',
    short: 'No',
    convention: 'None.',
  },
];

// 2026-11-21: one queue for every fork that "gates on the project lead". A researcher persona counted seven-plus
// such forks scattered over five pages and read the result as "a family of models with no committed member". The
// queue does not decide anything; it makes the gating visible, oldest first. Dates are when the item was first
// routed in a research-repo proposal. Update `status` when a decision is recorded; delete nothing (move to decided).
export interface PendingDecision {
  item: string;
  routed: string; // YYYY-MM-DD first routed
  defaultIfNone: string;
  page: string;
  /** 2026-12-02: true when the decision is a choice of what the theory is (its equation, its dynamics, its substrate),
   *  as opposed to bookkeeping, outreach or process. A researcher reader pass pointed out that six of the thirteen are of
   *  this kind, so the scoreboard is a census over candidates and not a verdict on one model. */
  definesModel?: boolean;
}
export const MODEL_NOT_FIXED_SENTENCE =
  'No single model has been fixed: the counts on this page are over the candidate versions on file, not a verdict on one committed theory.';
export const PENDING_DECISIONS: PendingDecision[] = [
  { item: 'Which dark-energy reading is the theory (mean-density fluid vs local fluid); register TEST-26 or retire it and TEST-04a as discriminating tests', routed: '2026-08-12', defaultIfNone: 'Both stay listed; neither can produce a framework-specific outcome', page: '/dark-energy', definesModel: true },
  { item: 'Whether the full post-cutoff arm runs for A2ACW (and the 2×2 reinvention ablation before it)', routed: '2026-09-10', defaultIfNone: 'The full, multi-vendor arm is not run. The small in-family pilot ran on 2026-12-20 (34 of 41 known and 22 of 41 fresh results flagged)', page: '/research-philosophy' },
  { item: 'Which dark-matter story the framework keeps: cold dark matter put in by hand, or the coherence boost', routed: '2026-09-22', defaultIfNone: 'The site prints both; the cosmology as run needs CDM', page: '/dark-matter', definesModel: true },
  { item: 'Whether the density-law exclusions (SPARC ΔBIC, lunar laser ranging) become counted rows', routed: '2026-09-24', defaultIfNone: 'Printed beside the count, not in it', page: '/honest-assessment#refutation-ledger' },
  { item: 'Which dynamics is the theory: the algebraic law (L2) or the action-derived law with striction (L3)', routed: '2026-10-08', defaultIfNone: 'Each verdict names the dynamics it used', page: '/galaxy-rotation', definesModel: true },
  { item: 'The counting rule for the headline 6 (range 4–8 under rules on file)', routed: '2026-10-12', defaultIfNone: 'The 6 is printed with its range and rule', page: '/count-rules#count-rule' },
  { item: 'Contacting outside authors (Refracted Gravity; Saad & Ting; Chae et al.) before anything is said as a claim about their work', routed: '2026-10-14', defaultIfNone: 'Third-party claims carry "authors not contacted"', page: '/wide-binaries' },
  { item: 'Whether ledger table rows are edited in place when a later block corrects them', routed: '2026-10-16', defaultIfNone: 'Rows stay; corrections live in dated blocks above them', page: '/honest-assessment' },
  { item: 'Gaia DR4: adopt, revise or reject the wide-binary reading key and analysis plan', routed: '2026-11-06', defaultIfNone: 'From 2 December 2026, DR4 is read against the key as committed, labelled "dated before the data, not adopted"', page: '/wide-binaries#dr4-decision-status' },
  { item: 'Whether light follows the same effective potential as matter (the lensing leg depends on it)', routed: '2026-11-10', defaultIfNone: 'Lensing verdicts are printed as conditional', page: '/for-researchers', definesModel: true },
  { item: 'What the landing equation is, and one sentence stating the surviving content', routed: '2026-11-12', defaultIfNone: 'The landing leads with C(ρ) and its by-piece status table', page: '/', definesModel: true },
  { item: 'Which update rule the substrate has (nearest-neighbour is excluded by Bell experiments; a global instantaneous update is the Bohm class), and relabelling row #6', routed: '2026-11-20', defaultIfNone: 'Row #6 stays a construction check, with the data reading printed beside it', page: '/', definesModel: true },
  { item: 'Whether the strength-ordered evidence table replaces the count of 6 as the headline', routed: '2026-11-29', defaultIfNone: 'The table leads the Honest Assessment ledger; the 6 stays the headline elsewhere', page: '/honest-assessment#evidence-table' },
];

// 2026-11-29: the evidence table. A graduate-physics simulated-visitor persona found the headline count inverted
// relative to evidential weight: a ~2σ shape preference and a simulation are inside the 6, while the density law's
// ΔBIC +2,843, lunar laser ranging and BBN sit outside it. The PENDING_DECISIONS default for the density-law rows is
// "printed beside the count, not in it"; this table is that, ordered by strength. It does not change
// REFUTATIONS_EXECUTED. Every number here is already on the page named in `where`; change it there and here together.
export interface ExclusionRow {
  what: string;
  data: string;
  strength: string;
  counted: string;
  where: string;
}
export const EXCLUSION_ROWS: ExclusionRow[] = [
  {
    what: 'The density-keyed law C(ρ) (the landing equation) on galaxies',
    data: 'SPARC rotation curves, both laws refit',
    strength: 'ΔBIC +2,843; galaxy-bootstrap 95% range [2,178, 3,590]; worse in 105 of 122 galaxies',
    counted: 'No (printed beside the count; project-lead decision)',
    where: '/galaxy-rotation',
  },
  {
    what: 'C_a (the function TEST-09/10 ran on) as a universal acceleration law',
    data: 'Planetary perihelion precessions (EPM2011, six planets)',
    strength: 'Excluded at |z| 2×10⁴ (Jupiter) to 2×10⁷ (Mars); no a₀ above ~10⁻²¹ m/s² passes. Escape: restrict the law to galaxies, which no document does',
    counted: 'No (second root under #1–#2)',
    where: '/for-researchers/boost-ceiling#c-a-planets',
  },
  {
    what: 'The density-keyed law in the Solar neighbourhood',
    data: 'Lunar laser ranging (Ġ/G); Big Bang nucleosynthesis',
    strength: 'LLR excludes 68 of 74 grid laws at a 1 pc smoothing length with a Gaussian kernel put in by hand (0 with a scalar field\'s Yukawa kernel; Sun\'s own mass in the kernel; 70–72 without it); BBN excludes the archive knee, which lands far outside the measured 2σ range (0.94–1.05)',
    counted: 'No (same decision)',
    where: '/wide-binaries',
  },
  {
    what: 'A local (nearest-neighbour) substrate reproducing quantum correlations',
    data: 'Bell\'s theorem plus loophole-free Bell experiments (Hensen 2015, Giustina 2015, Shalm 2015)',
    strength: 'Excluded: S = 2.42 ± 0.20 against the local bound 2 (Hensen); no in-house construction passes 2 without signalling',
    counted: 'Yes (#6, booked as a construction check)',
    where: '/#bell-and-clock',
  },
  {
    what: 'The compander C_g under a modified-Poisson (QUMOND) completion',
    data: 'Cassini quadrupole bound + SPARC',
    strength: '11–14σ with bulges kept; 5–7σ at γ = 2 and 4–5.5σ at γ = 3 on the most lenient footing (bulges removed, M/L free; galaxy-level vs point-level errors), floor 2.2σ as γ → ∞; calibrated against Desmond et al. 2024 and Park et al. 2026; shared with MOND\'s slowly transitioning functions',
    counted: 'Yes (#5, inherited from MOND)',
    where: '/honest-assessment#refutation-ledger',
  },
  {
    what: 'The boost cap 1/Ω_m = 3.17 (C_a\'s floor)',
    data: 'SPARC dwarf dark-matter fractions; BTFR slope; Draco; weak-lensing RAR',
    strength: 'TEST-10: 106 of 153 discs exceed the cap (3 stay above even the most permissive 6.39 at ≥ 3σ); TEST-09: 3.3σ but convention-dependent (0.95σ margin on its threshold); lensing leg conditional on a deflection rule',
    counted: 'Yes (#1, #2; one root)',
    where: '/honest-assessment#refutation-ledger',
  },
  {
    what: 'The framework\'s own γ = 2 for the RAR transition shape',
    data: 'SPARC radial acceleration relation',
    strength: 'Disfavoured, not excluded: ΔBIC ≈ +2.7 by galaxy with each law\'s own Υ (about 2σ); +184 only if 2,807 points are independent',
    counted: 'Yes (#3)',
    where: '/honest-assessment#refutation-ledger',
  },
  {
    what: 'A registered > 20% environment amplitude (S177)',
    data: 'SPARC + Cosmicflows-4 density field',
    strength: 'r² = 0.0001 against the registered > 0.20. Refutes the registration; the equation itself never predicted that size',
    counted: 'Yes (#4)',
    where: '/honest-assessment#refutation-ledger',
  },
];
