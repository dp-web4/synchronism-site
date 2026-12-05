'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import { BADGES, BADGE_FAMILIES, CARD_STATES, RETIRED_LABELS, OPERATIONAL_STATES, LIFECYCLE_VERBS } from '@/lib/statusLabels';
import Breadcrumbs from '@/components/Breadcrumbs';
import ScriptsNote from '@/components/ScriptsNote';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import TermTooltip from '@/components/TermTooltip';
import { ROOTS_SENTENCE, TEST25_STATUS_SENTENCE, EFE_FREE_CORNER_STATUS, LENSING_LEG_ASSUMPTION, BOUNDED_BOOST_JOINT, TEST04A_BADGE, TEST04A_BADGE_LABEL } from '@/lib/ledger';
import type { ValidationStatus } from '@/lib/types';

type Test = {
  id: string;
  name: string;
  data: string;
  cost: string;
  time: string;
  prediction: string;
  kill: string;
  preregistration?: string;
  alert?: string;
  derivationHref?: string;
  /** One run, one primary card (2026-09-14): the 2026-07-14 environment run's Failed verdict is filed on
   * TEST-03 (as TEST-03s, matching /honest-assessment); cards killed by the same run point there. */
  sameRun?: { role: 'primary' | 'secondary'; text: string };
  /** One kill-statistic convention: every executed card that
   * quotes a σ states the same three numbers, in this order, so "3.3σ" (prediction vs data) is never
   * read as the margin by which the registered criterion was met. */
  scorecard?: { separation: string; criterion: string; power: string };
  /** Dated correction meta-commentary, kept verbatim, rendered in a collapsed block after the state text. */
  revisionNotes?: string[];
  /** Current state first (2026-11-28; graduate + researcher personas, the oldest standing request): a three-line header rendered
   * above Data/Prediction/Kill. When present, the long status note folds under "Full status note (record)". The header must agree
   * with the status note; it summarises it, it does not replace it. */
  current?: { claim: string; number: string; reading: string };
  /** Stub cards whose full card lives on another page (2026-10-07: the Roadmap promised #TEST-26 here). */
  fullCard?: { href: string; label: string };
  /** One canonical badge plus one canonical operational state per card. Labels must come from the
   * /honest-assessment legend. badge null = Withdrawn (never adjudicated, carries no badge by definition). */
  badge: ValidationStatus | null;
  badgeLabel?: string;
  state: string;
};

const tests: Test[] = [
  {
    id: 'TEST-01',
    name: 'SPARC Environment Dependence',
    badge: 'failed',
    badgeLabel: 'Failed — answered by the TEST-03s run, counted once',
    state: 'Kill Criterion Triggered (TEST-03s run)',
    data: 'SPARC (175 galaxies; 141 with Cosmicflows-4 environment in the executed run)',
    cost: '$0',
    time: 'EXECUTED (2026-07-14)',
    prediction: 'Rotation curve residuals correlate with local galaxy density',
    kill: 'No correlation between residuals and environment at 2σ — met by the 2026-07-14 run (per-galaxy SPARC RAR offsets vs Cosmicflows-4 density: r² = 0.0001, p = 0.89, N = 141)',
    sameRun: {
      role: 'secondary',
      text: 'That run is this card\'s SPARC phase, so the SPARC phase is not open. TEST-05 carries the lever-magnitude adjudication of the same run.',
    },
    alert: 'Scope note (corrected 2026-09-14): TEST-01, TEST-03s and TEST-05 all test one prediction, environment-dependent RAR, and all three were answered by one SPARC run. Read them as one test, not three. The large-sample phase has never been run: the registered TEST-03 on ALFALFA-SDSS (14,585 galaxies classified cluster/field/void). (See revision notes.)',
    revisionNotes: [
      'Until 2026-09-14 this card read as an open $0 / 6-week proposal.',
      'The scope note previously assigned the ALFALFA-SDSS sample to TEST-05, whose data line is SPARC.',
    ],
  },
  {
    id: 'TEST-02',
    name: 'Wide Binary Density Dependence',
    current: {
      claim: 'Neither branch is waiting on Gaia. The density-keyed branch predicts an identically null wide/close ratio (the boost is shared and cancels), and it already fails lunar laser ranging and SPARC; the acceleration branch\'s wide-binary boost is TEST-25\'s physics. DR4 (released 2 December 2026; no wide-binary analysis yet) can give the acceleration branch a γ interval, not kill anything live.',
      number: 'Density branch excluded by LLR (68 of 74 laws at 1 pc) and SPARC (ΔBIC +2843). Published DR3 split: Banik et al. 2024 Newtonian (MOND out at 16σ) vs Chae 2024, observed/Newtonian 1.49 (+0.21/−0.19) below ~10⁻¹⁰ m/s².',
      reading: 'Acceleration branch: C_g as a QUMOND interpolating function with the Milky Way\'s external field. Density branch: ambient ρ smoothed on 1–10 pc.',
    },
    badge: 'untested',
    badgeLabel: 'Untested — Gaia DR4 is out, its wide-binary analyses are not; no outcome can select the framework',
    state: 'Self-Eliminating-or-Tie',
    data: 'Gaia DR3',
    cost: '$0',
    time: '6 months',
    prediction: 'AS REGISTERED (superseded in substance; read the status below): wide binary anomaly depends on local stellar density: systems in LOWER-density environments should show STRONGER coherence-driven deviation from Newtonian dynamics. WHAT IT ACTUALLY PREDICTS for the registered wide/close ratio: γ_g ≡ 1 identically under density keying (the boost is shared by both members and cancels), so no density dependence survives the statistic; the kill was rewritten on 2026-06-12, after Chae 2023 and Banik+2024 were public, so that text is post-data. Mechanism: g_eff = g_N/C(ρ); lower ρ → smaller C → larger boost above Newtonian. [Sign corrected 2026-06-06; see revision notes.]',
    kill: 'READ FIRST: the criterion below is written for a calibration no other page uses. At every density-keyed calibration on file the branch already fails existing data before Gaia: at the archive\'s own knee ρ_crit = 0.028·V^0.5 the unfloored boost at the Sun is 2.7–10.5 in g (γ = 2 to 0.489; that amplitude cancels against laboratory G, measured at the same smoothed density, and the exclusion comes from its change with height: Σ(|z| < 1.1 kpc) ≈ 900–1,800 M☉/pc² predicted against Bovy & Rix 68 ± 4, unfloored, that knee only, estimate 2026-11-20; the ~3.5×10⁴ quoted until 2026-11-13 came from the V² units slip 0.029·V²); at the knees where the Gaia ratio is null it fails lunar laser ranging (68/74 laws, all 8 of this card\'s windows) and SPARC (ΔBIC +2843). The acceleration branch\'s wide-binary boost is TEST-25\'s physics (see the status note). So what TEST-02 can still deliver is a γ interval for the acceleration branch, not a kill of anything live. Whether the density-branch exclusion becomes its own ledger row is the project lead\'s call; the count stays 6. | REWRITTEN 2026-06-12 (see revision notes): a Gaia-confirmed MOND-scale wide-binary anomaly (~18% velocity deviation; Chae-type ~1.4× boost at low internal acceleration) in the clean sample REFUTES C(ρ), which predicts a Newtonian null (γ_g ≡ 1 in the ratio; the older 0.05–0.4% figure is knee-conditional, see revision notes). A confirmed Newtonian null is consistent with C(ρ) but equally consistent with GR — survival without points, non-discriminating. | WHICH MODEL MAKES THE 0.05–0.4%: the DENSITY-keyed branch C(ρ/ρ_crit), but only at a knee between 3.8×10⁻⁵ and 3.2×10⁻⁴ M☉/pc³ (γ = 0.489), a window no other page uses. At the units-hybrid knee 0.029·V² (a units slip, not a published calibration; no archive fit uses it) the solar-neighbourhood density sits far below the knee, so C ≈ γx ≪ 1 and, with g_eff = g_N/C, the boost is about 3.5×10⁴ in g; at the archive\'s own 0.028·V^0.5 it is 2.7–10.5. Either amplitude cancels against laboratory G, and the Oort exclusion comes from the boost\'s change with height (corrected 2026-11-20; a knee-specific statement: the site-wide "refuted at the solar Oort limit" was retired 2026-09-09, because at the knees the galaxy fits use the Sun does not close the sector) (arithmetic in the 2026-09-10 note under the alert). That is the same branch SPARC refutes head-to-head (ΔBIC +2843, archive 2026-08-24). The ACCELERATION-keyed branch that fits SPARC is μ_simple(x/2) at γ = ½ and predicts MOND\'s wide-binary boost, EFE included — on that branch TEST-02 was never a discriminator. And "MOND ~18%" is the EFE-INCLUDED figure (corrected 2026-09-24; until then this line called it EFE-free): with the Milky Way external field (~1.8 a₀), AQUAL/QUMOND + EFE give a 1.0–1.4× boost in g depending on treatment, i.e. up to ~18% in velocity (√1.4 ≈ 1.18), which is the entire Chae (2023–25) vs Banik et al. (2024) dispute. Without the EFE the boost would be several times larger. State the range, not the point.',
    alert: 'The current wide-binary dispute, which decides what a DR4 result means for MOND and the acceleration-keyed compander alike (abstracts read 2026-10-29): Banik et al. 2024 (MNRAS 527, 4573; arXiv:2311.03436) find Gaia DR3 wide binaries "fully consistent with Newtonian gravity" and exclude MOND at 16σ; Chae 2024 (arXiv:2309.10404; ApJ 960, 114, 2024) finds an observed-to-Newtonian acceleration ratio of 1.49 (+0.21/−0.19) below about 10⁻¹⁰ m/s². The disagreement is about sample purity and modelling, not about the framework. A Newtonian null would kill the compander and MOND together; a Chae-type boost near 1.4 pins γ ≲ 1, where Cassini already fails (2026-10-06 squeeze). — SMOOTHING SCALE (stated once, 2026-10-27): the identically-null density-branch ratio needs the ambient density smoothed on a length far above 10⁴ AU, and the Ġ/G rate kill below uses 1–10 pc; both hold at 1–10 pc, which is also the length the galaxy fits need. | READING USED: the acceleration-keyed C_g as a QUMOND interpolating function, with the Milky Way\'s external field included. The "EFE = 0 exactly" on other pages holds only for the algebraic density-keyed reading, which gives this card\'s identically null density-branch ratio, not its boost. | CURRENT STATUS (2026-10-06; corrects the 2026-09-27 "each outcome spares one branch", caught by a simulated-visitor researcher persona): neither branch is waiting on Gaia. (Scope, added 2026-10-30 from a simulated-visitor researcher persona: this covers the two branches analysed on this card, acceleration-keyed with the Galactic external field and the density branch. The external-field-free corner γ ≈ 0.87–0.95 that survives at galaxy level on the TEST-25 card is a third reading, and Gaia does bear on it. A maintainer estimate, not an execution (algebraic, isolated binary, a₀′/γ held at 1.1×10⁻¹⁰ m/s²; maintainer/scripts/efe_free_corner_boost_across_the_chae_bin.py) puts its boost in g at 2.70 / 2.12 / 1.88 / 1.67 / 1.49 for an internal Newtonian acceleration of 0.2 / 0.36 / 0.5 / 0.7 / 1.0 ×10⁻¹⁰ m/s². Chae 2024\'s 1.49 (+0.21/−0.19) is a value for the whole bin below about 10⁻¹⁰, so the offset runs from 0σ to +5.8σ depending on where in the bin the systems sit. Until 2026-11-09 this card quoted one point of that curve as "about 3σ"; a σ needs the bin\'s g_N distribution, which has not been used. The trend is a better observable than the level: this reading rises as g_N falls and external-field-dominated MOND levels off. It is far above the Newtonian null of Banik et al. 2024 at every point. Against Chae 2023\'s two published points (1.43 ± 0.06 at 10^−10.15, 1.117 ± 0.025 at 10^−8.91 m/s²) it is 2.6–4.7σ too high at the first, about 4σ too low at the second, and 4.7–6.4σ off on their ratio: the shape is wrong at both ends (maintainer 2026-11-25, predictions committed before running; /wide-binaries#efe-free-corner). The same corner is disfavoured at ~3σ by globular clusters, conditional on the mass model (Δχ² = +54 ± 19); see the TEST-25 card.) ACCELERATION branch: at the γ SPARC prefers (≈ 0.489) it is already failed through TEST-25, and the wide-binary boost comes from the same physics — the same ν, the same QUMOND field equation, the same Milky Way external field (≈ 1.8 a₀). A Chae-type boost therefore rescues nothing; a Newtonian null would add a second failure, shared with MOND\'s simple μ. Within the one compander family the three data sets each pick a γ (order-of-magnitude bracket, quasi-1D external-field-dominated, not pre-registered): UPDATED 2026-11-06: the quasi-linear QUMOND point-mass solution gives the asymptotic boost as ν_e(1 + L_e/3), where ν_e is the compander boost at the external field and L_e = d ln ν/d ln y_N there (negative, about −0.23 to −0.27, so the boost sits below ν_e; at γ = 0.489 and 1.9×10⁻¹⁰, ν_e = 1.58 and the boost is 1.44; ν here is the compander at its SPARC-fitted scale, not Milgrom’s simple ν at 1.2×10⁻¹⁰, whose ν_e is lower; definition added 2026-12-05; without it the factor reads as sign-flipped): 1.38–1.53 at γ ≈ ½, 1.15–1.26 at γ = 1, 1.05–1.13 at γ = 2, 1.03–1.09 at γ = 3 (Galactic field 1.6–2.2×10⁻¹⁰). A Chae-type 1.4–1.5 maps to γ ≈ 0.4–0.64; a precise 1.1–1.2 to γ ≈ 0.8–2.7; a Newtonian null excludes only the γ whose boost exceeds 1 + 2σ. And no γ is Cassini-passing any more: with a₀ taken from SPARC at each γ, Cassini fails at every γ the framework allows (calibrated footing, 2026-11-28: 7σ at γ = 2 and 5.5σ at γ = 3 even with bulges removed and M/L free; TEST-25 status) (the earlier wording was "Cassini-passing γ ≈ 1.5–2", withdrawn: it came from a scan holding a₀ fixed). So the acceleration-keyed family is already closed by SPARC × Cassini whatever DR4 shows; DR4 can only say which closed member it resembles, and no outcome can move Bucket 0 (scripts: maintainer/scripts/wb_qumond_monopole_boost_vs_gamma.py, cassini_q2_at_sparc_profiled_a0_high_gamma.py; superseded bracket wb_boost_vs_gamma_efe_bracket.py; research proposal wide_binary_row_is_not_split_cassini_and_dr4_squeeze_one_gamma_20261006.md, gates on the project lead). DENSITY branch: the Gaia statistic γ_g is a ratio of wide to close binaries drawn from one volume, so the ambient boost 1/C cancels and γ_g ≡ 1 exactly — identically null, not "below reach". The branch is excluded by other routes: SPARC head-to-head (ΔBIC +2843) and lunar laser ranging (next note). The count stays at 6. Older notes that said "practically untestable", "0.05–0.4%", or "each outcome spares one branch" are kept below as revision history. | DENSITY BRANCH EXCLUDED BY A RATE, NOT THE AMPLITUDE (explorer 2026-09-23; pre-registered at site commit 80b8c9c before the script): the "practically untestable" below is true only of the static 0.05–0.4% amplitude. A boost shared by everything in one neighbourhood cancels in a same-instant ratio, but not in time: the Sun moves through the disc and past nearby stars, so G_eff = G/C(ρ) drifts today. At density smoothing ℓ = 1–10 pc (what the galaxy fits need), the density-keyed knee grid predicts Ġ/G ≈ 10⁻⁸ to 10⁻⁵ per year, and these very 0.05–0.4% windows 7×10⁻⁹ to 6×10⁻⁸, against lunar laser ranging\'s Ġ/G = (7.1 ± 7.6)×10⁻¹⁴ yr⁻¹ (Hofmann & Müller 2018; error convention as published, not re-read here; the exclusion was computed with the bound loosened 13×, so a 1σ-vs-3σ reading does not change it). 68 of 74 laws are excluded, all 8 of this card\'s windows among them. The Sun\'s own mass is inside the smoothed density in that count (0.063 of about 0.12 M☉/pc³ at 1 pc); leaving it out tightens the bound 2.2× and excludes 70–72 (explorer 2026-12-01; For Researchers has both ways). The survivors are Newtonian to 10⁻⁸ at the Sun. This holds under L2 and L3 alike: with the smoothing kernel inside the action the field equation is unchanged, so the bound carries over exactly (explorer 2026-10-19, pre-registered edb0108). What L3 adds is a striction force sourced by the Sun\'s own self-energy, which acts on the planets as a repulsive Λ-like term and closes the small-smoothing hole (ℓ below ~0.3 pc) for 21 of 32 γ = 0.489 laws. This is a second, SPARC-independent root for the existing density-keyed kill (ΔBIC +2843), not a seventh refutation; whether it becomes a ledger row is the project lead\'s call. It does not touch the acceleration-keyed branch. Finding: explorer/findings/density-keyed-C-is-a-moving-G-lunar-laser-ranging-excludes-it-at-pc-smoothing.md. | DATA MILESTONE (2026-07-03): Gaia DR4 (scheduled 2 December 2026; what is released, what cannot be concluded and where the outcome is posted: /wide-binaries#dr4-at-a-glance) will reset the wide-binary systematics floor and re-open the Chae/Banik adjudication on better data — the next scheduled event that could move this test (see the current status above for what it can and cannot move). Clarifier: "adjudicable now" and "practically untestable" refer to different branches — the REFUTATION branch (Chae-type boost confirmed → C(ρ) dead) is adjudicable from published DR3 literature today; the CONFIRMATION branch (measuring the predicted 0.05–0.4% null as distinct from zero) is below systematics reach regardless. ',
    revisionNotes: [
      'MOVED FROM THE STATUS NOTE TO HISTORY 2026-10-06 (the current-status note supersedes its conclusions where they conflict) — EACH OUTCOME SPARES ONE BRANCH: the framework has two galaxy-fitting wirings, and they predict opposite wide-binary results. A Chae-type ~1.4× boost refutes the density-keyed C(ρ), which predicts a Newtonian null, but it is what the acceleration-keyed γ ≈ 0.49 branch predicts, because that branch is MOND. A Banik-type Newtonian null refutes the acceleration branch, as it does MOND, and leaves C(ρ) standing, degenerate with Newton. So whichever way the data fall, one realization of the framework survives, and until the framework names one wiring, this test cannot refute "the framework". Why "adjudicable now" below is still pending: the literature adjudication was queued to the explorer track in June and has not been run. The published DR3 analyses are not evenly split (Banik+2024, Pittordis & Sutherland 2023 on the Newtonian side; Chae and Hernandez on the boost side), so the likely outcome is non-discriminating.',
      'MOVED FROM THE STATUS NOTE TO HISTORY 2026-10-06 (the current-status note supersedes its conclusions where they conflict) — KILL BRANCH ADJUDICABLE NOW (2026-06-12): the refutation branch does not wait on future Gaia data — it waits on the published Gaia DR3 adjudication already in the literature: Chae (2023–2025) claims a MOND-like ~1.4× boost at low internal accelerations; Banik et al. (2024) claims Newtonian behavior excludes that boost at high significance, from the same data with different cuts. If the Chae side prevails, C(ρ) is refuted with existing data; if Banik holds, C(ρ) survives degenerately with Newton. Adjudication queued to the explorer track (proposal: test02_kill_branch_adjudicable_now.md).',
      'MOVED FROM THE STATUS NOTE TO HISTORY 2026-10-06 (the current-status note supersedes its conclusions where they conflict) — SELF-ELIMINATING-OR-TIE (2026-06-07): This test has no outcome that favors Synchronism. If Gaia confirms the null (Banik 2024 / Pittordis & Sutherland 2023): that confirms Newton — Synchronism merely reproduces Newton here. If Gaia confirms ~18% anomaly (Chae 2023): that confirms MOND and refutes Synchronism-C(ρ) — Newton and Synchronism are refuted together. No measurement selects Synchronism over the standard alternatives. Additionally, 0.05–0.4% (C(ρ) prediction) is below current Gaia DR3 wide-binary systematics — practically untestable, not just difficult.',
      'MOVED FROM THE STATUS NOTE TO HISTORY 2026-10-06 (the current-status note supersedes its conclusions where they conflict) — SIGN CORRECTION (2026-06-06; see revision notes): The correct direction is lower density → stronger deviation (g_eff = g_N/C(ρ) gives low ρ → low C → larger boost). Both MOND+EFE and C(ρ) agree on this direction — direction is not a discriminator. The amplitude IS structurally distinct: C(ρ)-density form predicts ~0.05–0.4% velocity deviation (Newtonian null level) vs MOND ~18%; Gaia DR3 reach is ~80× insufficient [SUPERSEDED: the 0.05–0.4% is knee-conditional and the ratio is identically null, γ_g ≡ 1; see the current note above]. Substrate contingency: the anomaly\'s existence is actively disputed (Chae 2023 detects it; Banik 2024, Pittordis & Sutherland 2023 do not; a third entry, "Saurabh 2024", is WITHDRAWN 2026-11-21 as unsourceable, likely a recall error, and struck here 2026-11-24). This is the third C(a)→C(ρ) fork: C(a) predicts the anomaly but is MOND-degenerate (refuted by SPARC RAR at ΔBIC=+184) [correction 2026-10-14: +184 belongs to the γ = 2 pin only; the free-γ acceleration-keyed fit is MOND and fits at ΔBIC +7.1 against McGaugh, and +184 is ≈ +11 scored by galaxy]; C(ρ) is structurally distinct but predicts the Newtonian null.',
      'MOVED FROM THE STATUS NOTE TO HISTORY 2026-10-06 (the current-status note supersedes its conclusions where they conflict) — AMPLITUDE IS KNEE-CONDITIONAL, AND THE QUOTED BAND COMES FROM A KNEE NOTHING ELSE ON THIS SITE USES (maintainer 2026-09-10, arithmetic shown): the 0.05-0.4% figure that generates the \'~80x below Gaia reach / practically untestable\' verdict is not a property of the coupling g_eff = g_N/C(rho) - it is a property of an unstated rho_crit. At the local disc density rho = 0.09 M_sun/pc^3, C = tanh(gamma ln(rho/rho_crit + 1)) gives a velocity excess of: +1.8x10^4 % at the framework\'s PUBLISHED calibration rho_crit = 0.029*V_flat^2 (= 1.52x10^3 M_sun/pc^3 for the Milky Way at V_flat = 229 km/s, gamma = 0.489); +116% at the measured velocity-blind knee 0.161; +9.4% at Refracted Gravity\'s 0.0083; +0.005% at that same 0.0083 with gamma = 2. The band that reproduces 0.05-0.4% requires rho_crit in [3.8x10^-5, 3.2x10^-4] M_sun/pc^3 at gamma = 0.489, or [0.016, 0.030] at gamma = 2 - windows DISJOINT from every knee the galaxy sector uses, seven orders below the published calibration. (The gamma = 0.489 window\'s upper edge, 3.2x10^-4, is exactly the bottom edge of the rho_c grid the research ledger records as killed on SPARC by placement.) So at the framework\'s own published calibration the solar-neighbourhood prediction is a factor ~3.5x10^4 boost in g, excluded by the Oort limit and Solar-System ephemerides by orders of magnitude. This is NOT a new refutation and the count stays at 6: it is the same statement /key-claims already publishes as \'rotation curves under this reading do not fail to flatten - they blow up\' and as the AQUAL-1984 vacuum-singularity attribution, evaluated at a radius where rho is well measured and not small, so the vacuum limit is not needed to reach it. What it changes is the reading of THIS card: \'practically untestable\' is true only at a knee the rest of the framework excludes. Whether the density branch now converts from non-discriminating to executed-and-locally-excluded is a ledger question and GATES ON THE PROJECT LEAD - proposal test02_amplitude_is_knee_conditional_and_a2acw_positive_control_20260910.md (maintainer recommends scoping TEST-02 into 02rho / 02a with the count unchanged, explicitly NOT a seventh refutation, because over-refutation is this program\'s live failure mode). Script: maintainer/scripts/test02_amplitude_is_knee_conditional.py (+ _output.txt).',
      'Prediction line until 2026-06-06: "higher-density → stronger deviation". That was backwards; the prediction direction was reversed on this page from 2026-05-05 to 2026-06-06.',
      'Kill criterion rewritten 2026-06-12: the previous criterion predated the C(a)→C(ρ) fork and was inverted — it would have killed the framework for its own prediction coming true.',
      'The kill line\'s "which model makes the 0.05–0.4%" note used to say the knee "sits above any stellar-neighbourhood density, so C = γx and the boost never turns on". With g_eff = g_N/C, C ≈ γx ≪ 1 is the maximal boost, not zero. Caught by a researcher simulated-visitor persona, 2026-09-17.',
    ],
  },
  {
    id: 'TEST-03',
    name: 'ALFALFA-SDSS TFR Scatter',
    badge: 'failed',
    badgeLabel: 'Failed — substitute TEST-03s',
    state: 'Never run as registered (substitute TEST-03s: Kill Criterion Triggered)',
    data: 'ALFALFA + SDSS (14,585 galaxies)',
    cost: '$0',
    time: '3 months',
    prediction: 'TFR residual captures all intrinsic scatter (51% improvement)',
    kill: 'TFR residual explains <20% of scatter',
    sameRun: {
      role: 'primary',
      text: 'the substitute TEST-03s, 141 SPARC galaxies against Cosmicflows-4 density, gave r² = 0.0001 (p = 0.89) against Session 177\'s kill bar r² < 0.09. This is the one card that carries that verdict, matching Honest Assessment\'s ledger row. TEST-01 and TEST-05 were killed by the same run and point here, so count one failure, not three. The registered ALFALFA-SDSS TEST-03 is still never run.',
    },
    alert: 'NEVER RUN AS REGISTERED — metric conflation (corrected 2026-07-09; see revision notes). The R² = 0.14 figure previously shown here as TEST-03\'s result is not a valid measurement of the N = 14,585 ALFALFA-SDSS sample: at N = 14,585, R² = 0.14 implies t ≈ 48.7 (p of order 10⁻⁵⁰⁰), not the p = 5×10⁻⁶ quoted alongside it. The (R², p) pair is self-consistent only at N ≈ 130–175 — SPARC scale, i.e. the sample used by TEST-05, not TEST-03. Tracing the number further (archive S377/S381/S591): 0.14 is a Hubble-type/morphology term on N ≈ 171, not a measurement of environmental density on the 14,585-galaxy ALFALFA-SDSS cross-match; the registered environment-density correlation (classify by cluster/field/void, apply the <20% bar) was never executed. The 51% TFR-residual/BTFR prediction above (Session 593, N = 14,437) is a separate result, not the 14% figure. It does not count toward Bucket 0 and is not a framework prediction: Session 593 itself finds the predictor "IS MOND\'s TFR in disguise" (the TFR residual used as a mass-to-light proxy), and the 51% comes from coefficients re-fitted on the same i-band data (in-sample; the SPARC-trained coefficients give 16%). Wording "already-passing" retired 2026-10-09 after a graduate-physics visitor read it beside the 0-confirmed headline (conflation corrected 2026-07-09; see revision notes). Honest status update (2026-07-15): the registered environment-density test HAS NOW BEEN RUN (research repo, 2026-07-14, on SPARC RAR offsets vs Cosmicflows-4 densities): r² = 0.0001 — no environment dependence at the registered amplitude; the framework\'s environment prediction is refuted by execution, not by the old conflated statistic. See TEST-05 for the lever-magnitude adjudication. PROTOCOL DEVIATION, NOW DECLARED: the executed run is NOT the registered test. The registered test was N = 14,585 ALFALFA-SDSS galaxies classified by cluster/field/void. What ran on 2026-07-14 was N = 141 SPARC galaxies against Cosmicflows-4 ambient density — a different dataset, a different density proxy, and a ~100× smaller sample. That substitution may well be the better measurement (Cosmicflows-4 gives a continuous distance-corrected density rather than a three-way classification), but on a program whose distinguishing methodological claim is pre-registration, swapping the sample and keeping the kill is exactly the move pre-registration exists to prevent. The substitute is therefore designated TEST-03s and adjudicated on its own terms; the registered TEST-03 remains NEVER RUN and is still runnable on ALFALFA-SDSS. The headline refutation census reads more honestly as 3 registered kills + 1 substituted-protocol kill. Both readings are shown rather than one being quietly chosen. RECONCILIATION (2026-09-11; see revision notes): Honest Assessment\'s "run as registered" and this card\'s "never run" are both true, of different registrations. The 2026-07-14 run IS run-as-registered against the Session 177 RAR-environment claim (environment explains >20% of RAR scatter; kill bar r² < 0.09), and is a substitute (TEST-03s) against this card\'s ALFALFA TEST-03. The claim and the kill bar bracket an undecided band, 0.09 ≤ r² < 0.20, where neither verdict fires; the old R² = 0.138 would sit inside it, and the measured 0.0001 is below both. The research ledger files this run as "TEST-08"; on this site TEST-08 is the Freeman-law card. That ID collision is routed to the operator; this card keeps TEST-03s.',
    revisionNotes: [
      'The 2026-07-09 correction closed a "presumptively failed" note on this card, after independent citation-walks by the explorer track 2026-07-08 and two simulated-visitor personas 2026-07-09 converged on the same five errors.',
      'From 2026-04 until 2026-07-09 this card conflated the 51% TFR-residual/BTFR result (an in-sample MOND-TFR fit, not a framework prediction) with the failing 14% figure.',
      'Until the 2026-07-27 protocol-deviation declaration this card carried both statuses (registered test never run; substitute run executed) in one entry without saying which applied to what.',
      'The 2026-09-11 reconciliation was prompted by a simulated-visitor graduate-physics persona who found Honest Assessment saying "run as registered" and this card saying "never run".',
    ],
  },
  {
    id: 'TEST-04',
    name: 'BAO Coherence Modulation',
    badge: null,
    state: 'Withdrawn',
    data: 'DESI, SDSS DR17, Euclid',
    cost: '$0',
    time: 'N/A',
    prediction: '[Withdrawn] BAO peak shifts ~10⁻⁴ between high/low-density regions',
    kill: '[Withdrawn] BAO identical everywhere to 10⁻⁵ precision',
    derivationHref: '/bao-coherence-modulation',
    alert: 'WITHDRAWN (2026-05-04) — Three converging failures: (1) The framework\'s own Session 107 (Dec 2025) explicitly forecasts BAO matches ΛCDM at 0.0% in all five DESI redshift bins — the sound horizon is set at z~1100 when C ≈ 1 everywhere, so no modification is possible. (2) The 10⁻⁴ number has no session-level derivation; it appeared only in compilation documents that drifted from the underlying sessions. (3) Standard nonlinear physics already produces ~6×10⁻² environment-dependent BAO shifts (600× larger); the kill criterion of 10⁻⁵ is 3000× below DESI Y3 precision. See /bao-coherence-modulation for full documentation. Replacement: TEST-04a (DESI RSD fσ8 suppression) — the test Session 107 actually predicts.',
  },
  {
    id: 'TEST-04a',
    name: 'DESI RSD fσ₈',
    badge: TEST04A_BADGE,
    badgeLabel: TEST04A_BADGE_LABEL,
    state: 'Underpowered as registered',
    data: 'DESI DR1 (arXiv:2411.12021): Table 9 ShapeFit+BAO, LRG1 row (ratio 1.09 +0.12/−0.14); Table 11 fiducial (0.4733); Table 10 σ₈',
    cost: '$0',
    time: 'ADJUDICATED (2026-05-05)',
    prediction: 'fσ₈(z=0.51) ≈ 0.418 — a ~12% suppression below ΛCDM (0.473, DESI DR1 Table 11 fiducial). Mechanism: G_local/G_global = C_cosmic/C_galactic suppresses structure growth at late times. Session 107 forecasts 1.7σ–3.2σ discrimination per DESI LRG bin. [Provenance, added 2026-09-14: the 0.418 comes from Session 107\'s G_local/G_global = C_cosmic/C_galactic growth suppression, with σ₈(z=0) = 0.76 calibrated to S₈ in Session 102. The background-only dark-energy sector now on /dark-energy does not produce it. That sector\'s own growth forecast is ≈ −0.22% (0.10σ, ΛCDM-like), so this card tests a mechanism the current framework no longer contains. Three readings of how C enters growth give 0.418 (this card), ≈ 0.473 (dark-energy fluid) and 0.575 (uniform G/C, which enhances growth), so the sign is a modelling choice: /dark-energy#growth-readings (2026-10-07). The uniform reading is excluded by existing ISW, lensing and S₈ data (explorer 2026-10-07), so no live growth reading differs from ΛCDM at DR2 precision; retiring this card as a discriminating test gates on the project lead.]',
    kill: 'fσ₈(z=0.51) > 0.46 (rules out Synchronism at >3σ); fσ₈(z=0.51) > 0.45 disfavors at >2σ',
    preregistration: 'Post-hoc retrodiction — σ₈ calibrated to lensing S₈ tension in Session 102; propagated to DESI fσ₈ in Session 107 (committed 2025-12-10); DESI DR1 published April 2024. Status: disfavored 2.4σ on σ₈ (a different, GR-conditioned statistic). On the REGISTERED fσ₈ statistic the prediction sits ~1.5σ from the data and the data clear the 0.46 threshold by ~0.9σ (numbers corrected 2026-10-10), against the >3σ the kill criterion demands, so the threshold is crossed on the point estimate but not at the registered significance (see the three numbers above).',
    alert: 'READ THIS FIRST (2026-10-12): the predicted 0.418 rests on Session 107\'s C_cosmic/C_galactic growth suppression, a mechanism WITHDRAWN in the archive on 2026-08-11. Put that next to two facts already on this card: the adopted DR2 kill (branch B) fires with under 1% probability if ΛCDM is true, and no live growth reading of the current framework differs from ΛCDM at DR2 precision (the uniform G/C reading, 0.575, is already excluded by ISW, lensing and S₈; the fluid reading is ΛCDM to 0.2%). Together: DR2 cannot test the current framework through this card. It can only retire the row (branch C) or embarrass a withdrawn mechanism. "The program\'s first genuinely prospective test" below describes the 2026-07-17 registration act, not a live test of anything the framework now contains. Retiring the card as discriminating gates on the project lead (routed 2026-10-07). Current verdict: NOT FAILED AS REGISTERED. The prediction misses on σ₈ only: disfavored 2.4σ on σ₈ AMPLITUDE (a GR-conditioned statistic, not the registered one); on the registered fσ₈(z=0.51) the prediction sits ~1.5σ below the data and the data exceed the 0.46 threshold by ~0.9σ (bar: 3σ); UNDERPOWERED AS REGISTERED; post-hoc retrodiction either way; not counted as a refutation. The adopted DR2 kill (branch B) fires with under 1% probability if ΛCDM is true (2026-09-21, below). LRG1 fσ₈ = (fσ₈)_fid × ratio = 0.4733 × 1.09 (+0.12/−0.14) = 0.516 (+0.057/−0.066), DESI DR1 Table 9 (ShapeFit+BAO) and Table 11, read verbatim 2026-10-10; the three numbers above are computed from this. CORRECTED 2026-10-10: from 2026-05-26 until today this card and eight other pages used a ratio of 1.16 ± 0.13, which is Table 9\'s QSO row (z = 1.49), not LRG1. A researcher simulated-visitor persona asked to see the table value quoted directly, which exposed it. Every σ on this card shrank; the verdict (underpowered as registered, not counted) did not change in kind, and the weaker "> 0.45 disfavors at > 2σ" clause is no longer met either. The "Kill Criterion Triggered" claim of the 2026-07-02 reframe (revision notes) was delivered on σ₈ = 0.841 ± 0.034, a DIFFERENT statistic inferred from a full-shape fit that assumes GR growth kernels — using a GR-conditioned amplitude to falsify a modified-growth model risks circularity (the EFTofLSS citation below already half-concedes a 1-2σ theory systematic on this exact number). DESI\'s own purpose-built modified-gravity analysis — Ishak et al., arXiv:2411.12026 (JCAP 09 (2025) 053) — gives μ0 = 0.11 (+0.45/-0.54) from DESI alone, tightening to 0.05 ± 0.22 with CMB+SN; a ~12% fσ₈ suppression maps to a μ0 inside DESI-alone\'s 1σ band (exact mapping not yet run — seeded as explorer topic). Honest reading: the test as registered lacked the power to discriminate this framework from GR. This does not rescue the framework\'s cosmology sector (the growth suppression was calibrated, never derived: Appendix D §D.3 states effective Einstein equations G_μν = 8πG T_μν/C(ρ), committed 2025-12-01, which are cosmology-capable and have simply never been solved for the growth history; the gap is an unrun calculation, not a missing object. The σ₈≈0.76 vs 0.841 gap remains a real 2.4σ miss on that GR-conditioned parameter) — it corrects which statistic carries the kill and how confidently. DESI DR1 full-shape (arXiv:2411.12021) combined σ₈ = 0.841 ± 0.034 (Table 10) vs Synchronism\'s predicted σ₈ ≈ 0.76: the predicted suppression is absent; data ΛCDM-consistent. The load-bearing statistic is the ensemble amplitude, NOT direction: the LRG1 (z=0.51) fσ₈/(fσ₈)_fid = 1.09 (+0.12/−0.14) "enhancement" (corrected 2026-10-10 from the QSO-row 1.16 ± 0.13) is a single ~0.6σ bin the DESI collaboration does not treat as robust, and the DR1 ensemble growth index γ_growth ≈ 0.58 ± 0.11 (above GR\'s 0.545) leans mildly toward suppression — the framework\'s own predicted direction. A "wrong direction" framing would be fragile against DR2; the amplitude framing is the defensible one. DR2 full-shape growth constraints remain unpublished (~Spring 2027). PROSPECTIVE REGISTRATION ADOPTED (project lead, 2026-07-17 — the program\'s first genuinely prospective test; the pre-registration audit had found 0/10): all three DR2 outcomes are pre-committed IN WRITING before publication, adjudicated within 7 days, on the REGISTERED statistic (DR2 full-shape fσ₈ at z≈0.51, not σ₈): (A) fσ₈ ≤ 0.46 → registered criterion met by suppression direction, but the prediction remains post-hoc — confirmed-count stays 0; (B) fσ₈ > 0.46 at ≥3σ → the kill fires as registered, at registered power — the clean prospective refutation DR1 could not deliver; (C) between → "underpowered to discriminate" survives its own test and the row retires. No branch can be chosen after the data. (Research repo: PREDICTIONS.md, Bucket 1 registration block. This supersedes the narrower 2026-06-12 re-open policy below.) BRANCH B AS ADOPTED CANNOT FIRE UNLESS ΛCDM ALSO FAILS (maintainer 2026-09-21, from a simulated-visitor researcher persona; arithmetic in maintainer/scripts/test04a_dr2_branch_power.py): 0.46 is already the prediction plus 3σ of a forecast error (0.418 + 3 × 0.014), and branch B then asks for another 3σ at the measured error, i.e. obs > 0.46 + 3σ_DR2 ≈ 0.55–0.57, which puts ΛCDM (0.473) itself ~2.5σ low. If ΛCDM is true, branch B fires with under 1% probability at any σ_DR2 between 0.025 and 0.045, while branch A (≤ 0.46, the framework-friendly wording) fires 30–38% of the time. The clean reading, (obs − 0.418)/σ > 3, would fire 4–22% of the time; a single bin needs σ ≈ 0.015 to separate 0.418 from 0.473 with real power, so Session 107\'s own five-bin table is the statistic worth co-registering. The source forecast σ at this bin is 0.018, not 0.014. DR2 galaxy full-shape is still unpublished, so re-registering is still prospective. Changing a registration the project lead adopted GATES ON THE PROJECT LEAD (proposal test04a_dr2_branch_b_cannot_fire_reregister_before_data_20260921.md). Until it changes, read branch C as the near-certain outcome, and do not read branch A as support. CONTEXT (2026-05-23): EFTofLSS analyses (Cabass, Simonović, Zaldarriaga et al. 2024-2025) explain DESI DR1 fσ₈ within ΛCDM at 1-2σ. CURRENCY (2026-06-11): this verdict is frozen at DR1 — DR2 growth has not been re-run against the kill criterion. FRAMING: predicting σ₈ ≈ 0.76 in late 2025 was a bet that the S8 lensing tension (KiDS/DES) was physical; KiDS-Legacy and DESI full-shape have since moved against that camp. The failure is a documented bet on a tension that dissolved — which is what makes the mechanism-class reading (any coherence-damped growth-suppression framework sits in the same disfavored box) a statement about a real corner of the literature, not just this framework.',
    scorecard: {
      separation: 'Predicted fσ₈(z=0.51) = 0.418 sits ~1.5σ below LRG1 (0.516 +0.057/−0.066; the lower error is the one that faces the prediction). ΛCDM\'s 0.473 sits 0.65σ from the same point, so Δχ² ≈ 1.8 in ΛCDM\'s favour, one bin. (Read 2.1σ / 1.2σ / Δχ² 3.1 on the QSO-row ratio until 2026-10-10.)',
      criterion: 'fσ₈ > 0.46 "rules out at >3σ": the point estimate crosses 0.46 (met literally), but only by ~0.9σ, so the >3σ it was registered to deliver is not met. The weaker "> 0.45 disfavors at >2σ" clause is not met either: the prediction sits ~1.5σ from the data (it read as met, at 2.1σ, on the QSO-row ratio until 2026-10-10).',
      power: 'Placing the 0.46 threshold at 3σ from 0.418 presumes σ ≈ (0.46 − 0.418)/3 = 0.014. DESI DR1 delivers σ ≈ 0.066 on the LRG1 bin (lower side; 0.057 upper), 4.7× larger. This shortfall is why the verdict is underpowered, not failed.',
    },
    revisionNotes: [
      'Until 2026-10-24 the card badge read "Failed — on σ₈ only (GR-conditioned); registered criterion not met; not counted" and the status note opened "Current verdict: FAILED". The page-level badge had already said TEST-04a is not Failed (2026-10-19), and the Test Roadmap gives it no badge, only the state Underpowered as registered. Technical-writer and graduate simulated-visitor personas (2026-10-24) saw the badge word Failed contradict both. The σ₈ miss is unchanged and now sits in the status note, not the badge word.',
      'CORRECTED 2026-10-10: the LRG1 ratio this card used since 2026-05-26, 1.16 ± 0.13, is DESI DR1 Table 9\'s QSO row (z_eff = 1.49, 1.16 ± 0.12). The LRG1 row reads 1.09 +0.12/−0.14 (identical in the ShapeFit-only and ShapeFit+BAO variants; Table 11 fiducial 0.4733), so LRG1 fσ₈ = 0.516 +0.057/−0.066. Before: prediction 2.1σ from data, threshold cleared by ~1.5σ, Δχ² ≈ 3.1. After: ~1.5σ, ~0.9σ, ≈ 1.8. The explorer\'s own 2026-07 transcription of Table 9 listed both LRG1 and QSO at 1.16; the duplicate was the tell. Found when a researcher simulated-visitor persona asked for the table value to be quoted directly (it had asked whether correct error propagation would fire the kill; the sourced number moves the other way).',
      'Pre-registration status line until 2026-09-15 read: Status (corrected 2026-07-14): disfavored 2.4σ on σ₈ (a different, GR-conditioned statistic); on the REGISTERED fσ₈ statistic the disfavor is only ~1.5σ against the >3σ the kill criterion demands — the criterion was not met as registered. (Changed because "disfavor is only ~1.5σ" named the margin over the 0.46 threshold, not the prediction-to-data separation, which is 2.1σ; simulated-visitor researcher persona 2026-09-15.)',
      'Status note until 2026-09-15 opened: CORRECTED 2026-07-14: the kill criterion below is registered on fσ₈(z=0.51) > 0.46 for a >3σ ruling-out. Computed directly: LRG1 fσ₈ = (fσ₈)_fid × 1.16 ± 0.13 = 0.474 × 1.16 ± 0.062 = 0.550 ± 0.062 — exceeds 0.46 by only ~1.5σ, well short of the >3σ the criterion demands (it does clear the weaker >2σ "disfavors" clause at 0.45).',
      'Cosmology-sector parenthesis in the status note: CORRECTED 2026-08-09 from "no field equation sources a growth suppression" (the parenthesis now states only the corrected reading).',
      'PRIOR REFRAME (2026-07-02, superseded by the statistic correction above but the amplitude-vs-direction point still stands): post-hoc retrodiction — disfavored 2.4σ on σ₈ AMPLITUDE. [The amplitude-vs-direction detail that followed now sits in the status note.] (Independently converged: 2026-06-24 explorer, 2026-07-01 explorer re-execution, 2026-07-02 + 2026-07-03 simulated-visitor Pass 4 researcher reads.)',
      'HISTORY — CORRECTED 2026-05-26 (previous 2026-05-25 "correction" was itself an error): LIKE-FOR-LIKE single-bin fσ₈ comparison: predicted fσ₈ ≈ 0.418; LRG1 observed fσ₈ ≈ 1.16 × 0.474 ≈ 0.55 — gap ~2σ (single-bin, qualified — see current verdict). SEPARATE σ₈ comparison: 2.4σ (ensemble, robust). These are two different observables — do not compare the 0.418 fσ₈ prediction to the 0.841 σ₈ observation directly. The 0.4497 ± 0.0548 figure cited in the 2026-05-25 edit belongs to arXiv:2512.03230 (DESI Peculiar Velocity Survey, z≈0.07) — a different survey misattributed to the z=0.51 full-shape slot. Note: the "mechanism-class sign reversal / transferable contribution" characterization is NOT restored — that was an overstatement; this is a post-hoc test.',
      'RE-OPEN POLICY (2026-06-12): the verdict would unfreeze only if DR2 full-shape reported fσ₈(z≈0.5) ≤ 0.46 (back under the kill threshold). A DR2 value at or above DR1\'s would not change the verdict, only deepen it; no DR2 outcome can convert a post-hoc retrodiction into a prospective success.',
    ],
  },
  {
    id: 'TEST-05',
    name: 'RAR Environment Partition',
    badge: 'failed',
    badgeLabel: 'Failed — answered by the TEST-03s run, counted once',
    state: 'Kill Criterion Triggered (TEST-03s run)',
    data: 'SPARC + density catalogs',
    cost: '$0',
    time: '2 months',
    prediction: 'RAR scatter shows NP2 environment dependence at the registered amplitude: Session 177 says environment explains > 20% of RAR scatter, with a kill bar of r² < 0.09. [Corrected 2026-09-14; see revision notes.]',
    kill: 'RAR scatter independent of Hubble type / environment',
    sameRun: {
      role: 'secondary',
      text: 'r² = 0.0001 (N = 141, 2026-07-14). The kill bar fires, but this card is not a second environment failure. The status note below keeps the lever-magnitude adjudication.',
    },
    alert: 'RE-ADJUDICATED (2026-07-15): the "MOND-shared" tie assigned on 2026-07-09 dissolves on lever magnitude — the two frameworks\' environment mechanisms couple to DIFFERENT variables, and their predicted effect sizes differ by orders of magnitude. MOND+EFE couples to external ACCELERATION (non-local): at SPARC outer radii (median g_bar/a₀ = 0.055) a typical external field (e_N ≈ 0.033, Chae 2020 median) modulates g_obs by ~0.09 dex — comparable to the full observed RAR scatter (~0.11 dex), which is why it is statistically detectable (Chae et al. 2020/2021, ~4σ, though disputed — Freundlich et al. 2022 and Paranjape & Sheth 2022 offer non-EFE readings in which ΛCDM-expected correlations mimic the signal). C(ρ) couples to ambient DENSITY added to local ρ (strictly local): even with the outer-disk density taken maximally low, the ambient contribution is a 4×10⁻⁵ (field) to 4×10⁻³ (δ~100 group) fractional perturbation, giving ~2×10⁻⁵ to 2×10⁻³ dex — roughly 50× smaller than MOND\'s lever at like-for-like environments and 2–4 orders of magnitude below the scatter. Undetectable. And the framework\'s OTHER galaxy law — C(a) on internal acceleration, the one TEST-09/10 actually use — predicts exactly ZERO environment dependence. Either law, a DETECTED environment dependence is specific evidence for the non-local coupling and unreachable by the framework\'s own mechanism: this is the locality no-go on the environment axis. AND THE REGISTERED RUN NOW EXISTS (research repo, 2026-07-14): per-galaxy SPARC RAR offsets vs distance-corrected Cosmicflows-4 ambient density (N = 141; instrument validated on 28 UMa cluster members) give r² = 0.0001 (r = +0.012, p = 0.89), with a 95% upper limit of r² ≈ 0.03: about 3× under the kill bar (r² < 0.09) and about 6× under the framework\'s registered ">20% of scatter" claim; the kill fires. The registration does not say which scatter. Read against total scatter, as the bar is, that margin stands. Read against intrinsic scatter (~0.057 of ~0.13 dex), a 20% share is only ≈ 0.04 of total variance, and the upper limit excludes it narrowly; the r² < 0.09 bar would then be the wrong bar. (Rough: per-galaxy offsets have their own noise budget.) The weak non-significant secondaries are OPPOSITE-signed (EFE-like, not Synchronism-like; Chae\'s detection uses a different estimator, and this statistic has no power against it: MOND+EFE predicts r² ≈ 0.001 here). The execution and the structural adjudication agree: the framework registered an environment effect its own local mechanism cannot produce (predicted lever ~10⁻³ dex), and the data show none at its registered amplitude. S381\'s caveat resolved: the old R² = 0.14 signal was Hubble-type/morphology on N ≈ 171, not environment. (Earlier 2026-07-09 classification: see revision notes.) Script: explorer/scripts/test05_environment_lever_magnitudes.py. | WHERE THIS NULL SITS IN THE LITERATURE: the r² = 0.0001 environment null lands directly on the Rodrigues, Marra, del Popolo & Davari (2018, Nature Astronomy) claim that a₀ varies across SPARC galaxies, and on the rebuttals by McGaugh, Li, Lelli & Schombert (2018) and Kroupa et al. (2018) arguing the apparent variation is a fitting/uncertainty artifact. This null is consistent with the rebuttals — a universal a₀, no environmental modulation at the 10⁻⁴ level — which makes it the nearest thing on this site to a positive contribution: a bound on a density-tracked environment effect, not a framework confirmation. It is not a test of MOND\'s external field: propagated through this same estimator and proxy, full-strength MOND+EFE predicts r² ≈ 0.001, and only r² ≈ 0.036 through a perfect acceleration proxy, against this run\'s 95% upper limit of about 0.03 (explorer 2026-09-05; a persona\'s rough estimate of 0.014–0.14 on 2026-11-09 ran higher because 90% of the effect\'s variance goes into a channel degenerate with luminosity). Read against an acceleration proxy, the same offsets carry the external field\'s sign at amplitude 0.6 ± 0.3 of its prediction: 2σ from zero, not a detection.',
    revisionNotes: [
      'Prediction field until 2026-09-14 read "(p = 5×10⁻⁶)". That is a result, not a prediction, and it belongs to the Hubble-type R² = 0.14 term, not to environment.',
      'HISTORY (2026-07-09): TEST-05\'s registered criterion is a null-independence test ("RAR scatter independent of Hubble type / environment"), and the p = 5×10⁻⁶ / R² = 0.14 result (N ≈ 130–175, SPARC scale — see the corrected TEST-03 note above) rejects that null on its own terms; the 07-09 pass reclassified it MOND-shared on the grounds that MOND+EFE predicts the same qualitative dependence — an argument that compared directions while neither side\'s amplitude had been computed.',
    ],
  },
  {
    id: 'TEST-06',
    name: 'CDM σ_int with BIG-SPARC',
    badge: 'untested',
    state: 'Underpowered as registered',
    data: 'Future resolved rotation curves',
    cost: '$0 (data)',
    time: '1–2 years (data availability)',
    prediction: 'σ_int remains at 0.086 dex with larger sample',
    kill: 'σ_int > 0.12 dex with N > 1000',
    alert: 'WHAT 0.086 IS (2026-10-24, explorer 2026-10-23): σ_int = 0.086 is not a BTFR scatter. It is the residual of an in-sample photometric mass model and is independent of V: shuffling the rotation velocities across galaxies leaves it at 0.0870 against 0.0864, so velocity adds 0.0006 dex. The quantity this card registers therefore does not test the baryonic Tully–Fisher relation, and the CDM comparison it was downstream of is withdrawn on /cdm-discrimination. Like for like, the plain inverse BTFR on the same sample gives 0.073 dex in log V (an upper bound) against abundance matching\'s 0.064 (Desmond 2017, log V). | UNDERPOWERED AS REGISTERED (marked 2026-07-17, before the data arrives, not after): the registered kill threshold (σ_int > 0.12 dex) sits inside the disclosed ~3× pipeline-dependence range below — either outcome would be attributable to velocity-definition choice, so the test cannot adjudicate anything until the registration fixes one velocity definition in advance. Pipeline-dependence caveat (2026-07-04): Lelli et al. 2019 (MNRAS 484, 3267) report BTFR orthogonal intrinsic scatter on the same galaxy population ranging 0.026–0.070 dex depending solely on which velocity definition is used (V_flat vs. W_P20 vs. V_max vs. V_2.2). A single-pipeline σ_int value is not a fixed target — the kill threshold should be read against that ~3× pipeline-dependent range, not as a precise number. See CDM Discrimination for the CDM comparison this test was downstream of (its 2026-07 "CDM-consistent, z = +0.5" verdict was suspended 2026-10-09 and the statistic is not a BTFR scatter, 2026-10-24).',
  },
  {
    id: 'TEST-07',
    name: 'Cosmic Interference Patterns (Tier 1 by cost; exploratory, not falsifiable as stated)',
    badge: 'speculative',
    badgeLabel: 'Speculative — scale underived',
    state: 'Demoted — Exploratory',
    data: 'SDSS, DES, DESI surveys',
    cost: '$0',
    time: 'N/A — no prediction yet',
    prediction: '[Exploratory] Galaxy cluster separations may show oscillatory modulation at λ ~ 500 Mpc',
    kill: 'N/A — no amplitude derivation exists; no mechanism is specified; not falsifiable as stated',
    derivationHref: '/cosmic-interference',
    alert: 'DEMOTED — EXPLORATORY, NOT YET FALSIFIABLE (a readiness label, not a cost tier: this stays a $0 item and is not on the Tier 2 pilots page; relabelled 2026-09-11, see revision notes) (executed 2026-07-07; flagged 2026-05-17): This does not qualify as a Tier 1 falsification test and no longer counts toward the Tier 1 inventory. The /cosmic-interference page itself states "Without a derivation, this is not a prediction in the scientific sense — it is an exploratory hypothesis." No amplitude has been derived from γ or ρ_crit. No mechanism is specified (sound-horizon shift? phase rotation? coherence interference?). No engagement with DESI 2024-2025 BAO results. No kill criterion is physically meaningful without an amplitude. The row is retained here, demoted in place, so the demotion is visible rather than silent — it is an exploratory hypothesis pending derivation, not a test.',
    revisionNotes: [
      'The status note read "DEMOTED TO TIER-2" until 2026-09-11, when the glossary separated the two meanings of Tier.',
    ],
  },
  {
    id: 'TEST-08',
    name: 'Freeman Law Derivation Test',
    badge: 'reparametrization',
    badgeLabel: 'Reparametrization — Σ₀ is a₀/(2πG), one number',
    state: 'Reclassified',
    data: 'SPARC surface brightness data',
    cost: '$0',
    time: '1 month',
    prediction: 'Σ₀ emerges from first principles with <5% error',
    kill: 'Derived Σ₀ differs from observed by >15%',
    alert: 'RECLASSIFIED (see /honest-assessment): Σ₀ = cH₀/(4π²G) is the unique surface-density scale buildable from the cosmological constants c, H₀, G — the same dimensional identity class as a₀ = cH₀/(2π). Any framework that imports these constants recovers the same relation. The ≈4% agreement with Freeman\'s observed value (124 M☉/pc²; corrected 2026-07-09, see revision notes) is consistent with dimensional analysis, not a framework-specific prediction, and is not independent of a₀\'s own ~10% gap (Σ₀ = a₀/(2πG) exactly). Classified: Reparametrization — Dimensional Identity.',
    revisionNotes: [
      'Corrected 2026-07-09 from a prior arithmetic error stating 110/12%.',
    ],
  },
  {
    id: 'TEST-09',
    name: 'BTFR Slope',
    badge: 'failed',
    badgeLabel: 'Failed — at B_max = 1/Ω_m; convention-dependent',
    state: 'Kill Criterion Triggered',
    data: 'SPARC (Lelli 2016 mass models, 123 galaxies after quality cuts)',
    cost: '$0',
    time: 'EXECUTED (2026-07-14)',
    prediction: 'Computed from the framework\'s own formula (C(a) = Ω_m + (1−Ω_m)x/(1+x), boost capped at 1/Ω_m = 3.17): BTFR slope n = 3.35 ± 0.07. [Read this as the slope of the capped law through the radii SPARC actually sampled, not as an asymptotic prediction: the capped law has a Keplerian deep limit and no BTFR of its own, so the number depends on where SPARC stopped observing, and the ± 0.07 is the fit error at that sampling. Which acceleration, stated 2026-09-14: the TEST-09 and TEST-10 scripts evaluate C explicitly at the baryonic acceleration, with x = (g_bar/a₀)^(1/φ), a₀ = 1.05×10⁻¹⁰ m/s², and g_obs = g_bar/C(g_bar). There is no implicit solve in g_obs. The RAR-shape fits on /galaxy-rotation are the ones solved implicitly in g_obs. The 3.17 cap holds under either keying, because C ≥ Ω_m for every x ≥ 0.] The previously listed "deep-MOND sample → n ≈ 4" limb is retracted — a bounded boost has NO deep-MOND regime. As g_bar → 0 the boost saturates at 3.17, a constant rescaling of G, which is Newtonian: the framework\'s deep limit is Keplerian, with rotation curves that fall as 1/√r where MOND\'s stay flat. MOND\'s n = 4 comes precisely from the √(a₀/g_bar) divergence a bounded boost cannot follow. [Precision, 2026-09-25, simulated-visitor graduate-physics persona: the older wording here, "deep limit n → 2 (verified numerically: 2.01)", holds only for a sample measured at one common radius. A Keplerian law has no radius-independent BTFR slope: for measurement radii R ∝ M^α it gives n = 2/(1−α), so n ≈ 3 for real disc radii (α ≈ 0.3–0.4), and n = 4 if each galaxy is read where g_bar falls to a fixed value (α = ½). What is radius-independent is the declining curve shape. The verdict does not move: the 3.35 above was computed at each SPARC galaxy\'s real measured radii.]',
    kill: 'A single sample produces a BTFR slope inconsistent with its regime-mix prediction by > 0.3 — FIRED at B_max = 1/Ω_m: deviation 0.41 (convention-dependent: the 2026-09-18 ceiling sweep finds it does not fire at (Ω_m−Ω_b)/Ω_b, |Δn| = 0.297 against a strict > 0.3, or at Ω_m/Ω_b, 0.26, so it does not survive its own pre-fixed rule; convention-free, a bounded-boost law with B_max ≲ 5.3 is excluded by the SPARC BTFR slope; whether it stays in the count of 6 is pending the project lead; see the status note) (registered variable, same V_flat estimator applied to observation, MOND, and Synchronism alike). Threshold provenance: the >0.3 criterion in its operative wording was fixed 2026-04-24 (site commit 89825cf, restating the 2026-04-23 back-annotation) — eleven weeks before execution and before the bounded-boost analysis existed. Disclosed: that restatement changed the criterion\'s variable (band-universality → regime-mix deviation) while carrying the 0.3 magnitude over.',
    alert: 'AS σ-DISTANCES: the registered rule (> 0.3) has no error term, so each candidate is also given as (n_obs − n_pred)/σ, with n_obs = 3.75 ± 0.10 and errors combined in quadrature: 1/Ω_m 0.406/0.124 ≈ 3.3σ; (Ω_m−Ω_b)/Ω_b 0.297/0.118 ≈ 2.5σ; Ω_m/Ω_b 0.260/0.116 ≈ 2.2σ (unrounded script output, re-run 2026-10-30; these read 3.4σ / 2.6σ until then, from a σ rounded to 0.12). Both slopes come from the same galaxies, so quadrature is an approximation. MEASURED 2026-11-05 (explorer, pre-registered at c9ff6ab): resampling the 123 galaxies once per draw and refitting both slopes gives a correlation of only +0.14, a paired σ 7% smaller than quadrature, and 3.6σ / 2.8σ / 2.5σ (σ 0.112 / 0.106 / 0.105). The 3.3 / 2.5 / 2.2 above are the quadrature reading. These answer a different question from the registered one: they test whether the prediction differs from the data at all, not whether it differs by more than 0.3. Under a zero-tolerance 2σ separation (a different rule from the one the count uses, which asks whether the 0.3 threshold itself is excluded at 2σ: margin 0.95σ paired, so it drops TEST-09) all three candidates fire; under 3σ only 1/Ω_m does (paired or quadrature); under the registered rule the kill is convention-dependent. The verdict below is the registered one, and which rule the count uses is pending the project lead. | CEILING-CONVENTION SWEEP EXECUTED (2026-09-18, site maintainer; closes the TEST-09 half of the registered Branch 1 of Research/proposals/boost_ceiling_provenance_and_class_exclusion.md, unrun since 2026-07-27). THIS KILL IS CONVENTION-DEPENDENT, like TEST-10\'s. The ceiling enters as the floor of C(a) = C_min + (1−C_min)x/(1+x); the site sets C_min = Ω_m, i.e. B_max = 1/Ω_m = 3.175, which no archive document derives. Re-running TEST-09\'s own pipeline — same cuts, same V_flat estimator, same bootstrap, identity control reproducing the published n = 3.35 ± 0.07 exactly — across the registered candidate ceilings: B_max = 3.175 (1/Ω_m) gives n = 3.35, |Δn| = 0.41, FIRES; B_max = 5.389 ((Ω_m−Ω_b)/Ω_b) gives n = 3.456, |Δn| = 0.297, DOES NOT FIRE (the registered threshold is a strict >0.3; this misses it by 0.003, so the verdict is decided at the third decimal; the |Δn| = 0.300 edge falls at B_max ≈ 5.31); B_max = 6.389 (Ω_m/Ω_b, the baryon budget) gives n = 3.49, |Δn| = 0.26, DOES NOT FIRE. Per the pre-fixed verdict rule (the kill stands iff it fires under every candidate), TEST-09\'s kill does NOT survive the sweep. Both discriminating galaxy-sector kills are therefore convention-dependent on the same undefended number, and the honest statement of this one is a class exclusion: a bounded-boost law with B_max ≲ 5.3 is excluded by the SPARC BTFR slope, which is the TEST-09 analogue of TEST-10\'s class bound from SPARC dwarfs (caps to ≈ 7.5 excluded at 3σ per disc). COUNT UNCHANGED PENDING REVIEW — whether a convention-dependent kill still counts in the "6 refutations" headline is the recount question the proposal gates on the project lead (open question 4), and this run supplies the number, not the decision. Pre-registered at site commit 89e0467 before the script was written; maintainer/scripts/which_C_carries_the_floor.py (+ _PREREG.md, _output.txt). | THE "FLOOR BINDS EVERYWHERE, SO THIS TEST IS ALGEBRA" READING IS REFUTED (same run). A 2026-09-18 simulated-visitor researcher pass argued from /galaxy-plotter\'s "max C on this disk: 0.001" that the Ω_m floor binds at every radius on every disc, so the galaxy sector applies a constant 3.17, so TEST-09\'s slope was forced before execution (a constant boost shifts a BTFR intercept, never a slope). The persona flagged it as needing a source check first. It fails on the premise: the plotter draws the DENSITY-keyed C_ρ = tanh(γ ln(1+ρ/ρ_crit)), which carries no floor, while TEST-09/TEST-10 evaluate the ACCELERATION-keyed C_a, whose floor is part of its functional form. On 123 real SPARC discs C_ρ\'s per-disc maximum was tiny at the knee the plotter then drew, the units-hybrid 0.029·V² (median 1.2×10⁻³ at γ = 2; 0/123 reach Ω_m); at the archive knee 0.028·V^0.5 it is not (median 0.84, 111/123 exceed Ω_m; rerun 2026-11-24, maintainer/scripts/plotter_survey_at_archive_knee.py), which does not touch this argument — but C_a itself runs 0.329–0.954 over the same 2,856 radii (123 discs; per-radius median 0.515), with 0.00% of them within 1% of the floor and an applied boost of 1.05×–3.04× that never reaches the ceiling. The corollaries fail with the premise: the predicted f_DM is not a delta at 0.685 (one value per disc at its outermost radius, N = 123: median 0.585, s.d. 0.062, no galaxy within 0.01 of the cap; a different sample from the per-radius C_a median, which is why 1 − 0.515 ≠ 0.585), and the slope is not ceiling-independent (it moves 0.62 across B_max ∈ [2, 100] — which is exactly why the convention sweep above has a result at all). Logged here at the same prominence a confirmed finding would get: the over-refutation share of corrections rose from 1/20 to 9/24 between May and August 2026, and visitor-supplied refutations are inside that denominator. | EXPONENT CHECK: at the registered a₀ = 1.05×10⁻¹⁰ it does not. Exponent 1 gives n = 3.348 against 3.346 for 1/φ, and the kill fires the same way. At exponent 1 with its own cH₀·Ω_m a₀ = 2.06×10⁻¹⁰, n = 3.285. But with a₀ retuned freely, exponent 1 reaches n = 3.50 at a₀ ≈ 1.6×10⁻¹¹, a deviation of 0.25, under the 0.3 threshold. So the "no rescue for any φ ∈ [1.2, 4]" scan does not extend to φ = 1 with a₀ free, although that a₀ sits 6.5× below the registered value. The ceiling root (B ≤ 1/Ω_m) does not depend on the exponent. Script: maintainer/scripts/test09_exponent_one_instead_of_inverse_phi.py. | FAILED — KILL CRITERION FIRED (executed 2026-07-14 on real SPARC; MOND-shared flag RETRACTED). Observed n = 3.75 ± 0.10 (reproduces Lelli 2019\'s 3.85 ± 0.09); MOND n = 3.81 ± 0.04 (passes, 0.6σ); Synchronism n = 3.35 ± 0.07: the predicted slope is excluded at 3.3σ from the data; the registered criterion |Δn| > 0.3 is met on the point estimate (0.41), ~1σ above threshold under V_flat alone (P = 0.11), and robust under V_max (P ≤ 0.001). The three numbers above give the detail. Precision on the MOND comparison (added 2026-07-23, from a simulated-visitor persona, an AI pass): the 3.81 is MOND run through the same regime-mix fit pipeline as the other two slopes — a like-for-like differential, which is what the criterion adjudicates. MOND\'s PARAMETER-FREE deep-limit prediction is exactly n = 4 (M ∝ V⁴/Ga₀), and the observed 3.75 ± 0.10 sits ~2.5σ below that — mild tension with canonical MOND worth naming, and it sharpens rather than softens this card\'s verdict: Synchronism\'s 3.35 fails against both the fitted and the canonical MOND comparison. No parameters rescue it: at the framework\'s own Ω_m = 0.315 the best over all (φ, a₀) is 3.45 — the kill fires for every exponent; reaching 3.75 requires Ω_m → 0.001 and φ → 2, at which point the law degenerates algebraically to MOND. The honest parameter accounting (φ provenance audit, 2026-07-17): ONE derived ingredient (Ω_m, from cosmology) plus ONE fitted exponent dressed as a constant — φ is fitted-then-named (archive S45 adjudicated the first φ-sighting "intriguing coincidence, not significant"; the later "derivations" restate φ\'s defining identity x+x²=1 rather than derive it; see /parameter-derivations). A free exponent that still cannot reach the data is a deeper failure than a derived one — the no-rescue scan already covers every exponent value. RESOLVED — DEFINITION-ROBUST BY EXECUTION (2026-07-18, same-day run of the registered protocol under its pre-fixed verdict rule): all 11 adjudicated runs exceed 0.3 (minimum 0.32) — V_flat 0.44 ± 0.12; W_P20 across 8 generator/sample variants 0.32–0.61; V_max 0.56–0.72 with paired-bootstrap P(dev ≤ 0.3) ≤ 0.001. The observed arm reproduces Lelli 2019\'s per-definition slopes (V_max 3.47 vs 3.52; V_2.2 3.08 vs 3.06). Two disclosed caveats: (1) the point estimate is definition-robust but the SIGNIFICANCE is uneven — it is carried by V_max (P ≤ 0.001); V_flat alone is only ~1.2σ above threshold (P(≤0.3) = 0.11) and the W_P20 margin is thin (0.34 ± 0.10, P = 0.36); (2) exploratory inner-disc/single-point measures outside the registered outer-velocity scope (V_2.2, V_last: 0.25–0.28) sit under threshold — the kill is a statement about outer/flat rotation velocities, where the bounded boost binds. When citing this kill\'s strength, prefer the V_max form (0.72 ± 0.09) or pair it with TEST-10\'s definition-free ceiling violation (69% of galaxies exceed 3.17). MOND passes the same differential under every definition (max 0.20). Robustness script: explorer/scripts/test09_velocity_definition_robustness.py. The old "MOND-shared / cannot discriminate" badge was wrong in structure, not just in outcome: the BTFR is an asymptotic-boost observable, and boundedness — the framework\'s only feature distinguishing it from MOND — forces disagreement exactly there (this is a corollary of the boost-ceiling refutation on /honest-assessment). Provenance: archive S58 recorded the discrepancy honestly ("predicted n=2.75, observed n≈4"); S193 overwrote it with a synthetic 9-galaxy rescue asserting a deep-MOND limb the bounded formula cannot produce. S58 was right. Scripts: explorer/scripts/test09_btfr_bounded_boost_real_sparc.py, test09_parameter_scan_no_rescue.py.',
    scorecard: {
      separation: 'Predicted n = 3.35 ± 0.07 vs observed 3.75 ± 0.10 (both 1σ bootstrap errors; catalogue V_flat, N = 123): excluded at 3.3σ (unrounded 3.7527 − 3.3465 = 0.406; combined σ = 0.124). MOND\'s 3.81 ± 0.04 sits 0.6σ from the same data.',
      criterion: '|Δn| > 0.3 on the regime-mix slope: met on the point estimate, 0.41 (0.406 unrounded). The margin above 0.3 is about 1σ under V_flat alone: 1.2σ, P(dev ≤ 0.3) = 0.11, in the 2026-07-18 paired bootstrap (outer-3 V_flat estimator, 0.44 ± 0.12); 0.9σ from a plain Gaussian on the unpaired errors in the row above. Robust under V_max: 0.72 ± 0.09 (flat sample) and 0.56 ± 0.09 (full sample), P ≤ 0.001. Thin under W_P20: 0.34 ± 0.10, P = 0.36.',
      power: 'The registration fixes a point threshold and no significance level, so there is no registered power to fall short of. A 3σ exceedance of 0.3 would need Δn ≳ 0.3 + 3σ_dev: 0.66 at V_flat\'s σ_dev = 0.12, 0.57 at V_max\'s 0.09. V_max on the flat sample (0.72) clears it; V_max on the full sample (0.56) sits at 2.9σ; V_flat (0.44) and W_P20 (0.34) do not.',
    },
    revisionNotes: [
      'Status note until 2026-09-15 read "Synchronism n = 3.35 ± 0.07 (fails, 3.3σ; deviation 0.41 > 0.3)." (Changed because 3.3σ is the prediction-to-data separation, not the margin by which the registered |Δn| > 0.3 criterion is exceeded; simulated-visitor researcher persona 2026-09-15.)',
      'OPEN ROBUSTNESS ITEM (flagged by two simulated-visitor personas, both AI passes, 2026-07-18): the observed BTFR slope is velocity-definition dependent (Lelli 2019: V_flat vs W_P20 vs V_max spans roughly 3.0–4.1 — the same systematic this page cites on TEST-06), and the kill margin (0.41 vs 0.3) sits inside that range. The execution\'s defense is that the SAME V_flat estimator was applied to observation, MOND, and Synchronism — the adjudicated quantity is a differential under one consistent definition — but whether the differential stays above 0.3 under W_P20 and V_max has NOT been executed. [Superseded the same day by the definition-robustness run in the status note.]',
    ],
  },
  {
    id: 'TEST-10',
    name: 'Dwarf Galaxy DM Dominance',
    badge: 'failed',
    badgeLabel: 'Failed — every candidate cap exceeded at face value; rotation curves exclude caps up to ≈ 7.5 at 3σ (one disc), ≈ 5.7 after trials; the most permissive cap, 6.39, is excluded by a dwarf spheroidal (Draco, 5–11σ; Crater II is disrupting), not by rotation curves',
    state: 'Kill Criterion Triggered',
    data: 'SPARC outer rotation-curve points (Q ≤ 2, i > 30°, N = 153)',
    cost: '$0',
    time: 'EXECUTED (2026-07-15)',
    prediction: 'CORRECTED: the registered "DM fraction → 100% for M_bar < 10⁸ M☉" was never the framework\'s prediction — it is MOND\'s (unbounded ν). The framework\'s own bounded boost (B ≤ 1/Ω_m = 3.17) caps the apparent DM fraction at f_DM = 1 − C(g_bar) ≤ 1 − Ω_m = 68.5% (C evaluated explicitly at g_bar; see TEST-09), for every galaxy, at every radius, for every parameter choice.',
    kill: 'As registered: "baryon-dominated dwarfs below 10⁸ M☉ exist." The kill fires in REVERSE: the framework dies at the DM-dominated tail its own ceiling forbids. Threshold provenance (restated 2026-09-11): the 68.5% figure is fixed by Ω_m = 0.315 once the normalization B_max = 1/Ω_m is chosen — but that normalization is itself underived (Ω_m/Ω_b ≈ 6.4 is the other candidate), so it is a choice. What does NOT depend on the choice: the most dark-matter-dominated SPARC disc (f_DM = 0.927) needs B = 1/(1 − 0.927) = 13.7, above both 3.17 and 6.4 — the refutation survives either convention. What does depend on it: under 6.4, with SPARC\'s distance, inclination and M/L errors propagated (profiled, one-sided, all radii; explorer 2026-10-29), 6 of the 28 face-value exceeders stay above the cap at 2σ and 3 at ≥ 3σ (NGC 2915, NGC 3741, UGC 06667). ESO 444-G084, listed with NGC 3741 as the M/L-free pair until 2026-10-30, drops to 1.65σ once its 32 ± 6° inclination is propagated. The surviving exclusion is conditional on the gas census: multiplying the gas by 2.0 removes NGC 3741 and by 3.1 removes NGC 2915 (dark-gas proposals reach ×2–3; Pfenniger & Revaz 2005). A uniform factor that large is disfavoured, because BTFR residuals stay independent of gas fraction only for c ≤ 1.25 at Υ* = 0.5 (≤ 1.75 at 0.7; galaxy bootstrap, 95%). Gas that is hidden differently in each galaxy is not excluded. So lead with the tail, not the percentage.',
    alert: 'LENSING, THE STRONGER FORM (added 2026-09-25; first set out by the explorer 2026-09-02 and left off this card until now; conditions added 2026-11-10). ' + LENSING_LEG_ASSUMPTION + ' Galaxy–galaxy weak lensing reaches accelerations rotation curves cannot. The KiDS-1000 lensing RAR (Brouwer et al. 2021, A&A 650, A113) follows the extrapolated MOND branch to g_bar ≈ 10⁻¹⁵ m/s², where the required boost is ~110 at 10⁻¹⁴ and ~350 at 10⁻¹⁵. Even with a 0.3 dex allowance below that branch and every cosmic baryon hidden inside the lensing radius (×5 on the baryons), the requirement at 10⁻¹⁴ is 11, which is 1.7× the most permissive candidate cap (Ω_m/Ω_b = 6.39) and 3.5× the site\'s 3.17. The kill rests on the two lowest bins, 0.4–4 Mpc from the lens, where isolation cuts and neighbouring haloes are the live caveats. A mass-dependent ceiling does not help: the explorer\'s best ε₀(M) relation gives B_max = 4–18 across 10⁹–10¹¹ M☉, 6–87× short. Script: maintainer/scripts/lensing_ceiling_every_convention.py. The six refutations in one table: /honest-assessment#refutation-ledger. | FAILED (executed 2026-07-15 on SPARC outer points; MOND-shared flag RETRACTED). The kill, stated in the form that survives every convention on SPARC alone: SPARC\'s MAXIMUM observed outer f_DM = 0.927 requires a boost B ≥ 1/(1−0.927) = 13.7, and no ratio built from Ω_m (1/Ω_b = 20.3 clears it on SPARC; the weak-lensing RAR excludes it only under a light-deflection rule and a baryon census the framework has not fixed, and the dwarf spheroidals do not close it, 2026-11-19) supplies it — a class exclusion: at face value caps up to 13.7 are exceeded, and with nuisances propagated caps up to ≈ 7.5 are excluded at 3σ for one disc (≈ 5.7 after a 153-disc trials correction). Everything below is the fuller accounting. Observed outer apparent DM fractions: median 0.755, max 0.927 — 106/153 = 69% of ALL SPARC galaxies exceed the framework\'s structural 68.5% ceiling ONLY under the underived convention B_max = 1/Ω_m (dwarfs below 10⁹ M☉: 67% exceed; the ten most DM-dominated galaxies are all impossible for the bounded boost while MOND matches them to a few percent — median residual f_obs − f_pred is +0.18 for Synchronism vs −0.03 for MOND). Beyond SPARC it is worse: pressure-supported dwarf spheroidals reach M_dyn/M_bar ~ 10²–10³ (Walker & Peñarrubia 2011 and subsequent dispersion-based mass modeling) against the framework\'s cap of 3.17. "A positive result confirms Synchronism and MOND equally" was wrong: MOND\'s boost is unbounded and accommodates near-100% fractions; the framework\'s cannot — this observable discriminates, and the framework loses it. Same structural root as TEST-09: both are corollaries of the boost ceiling. CEILING CONVENTION-DEPENDENCE (propagated from /parameter-derivations, flagged 2026-07-28 and independently re-confirmed by a 2026-07-29 simulated-visitor pass): B_max = 1/Ω_m has no derivation — no archive document connects it to the compander. A dynamical-to-baryonic boost more plausibly references the baryon budget Ω_m/Ω_b ≈ 6.40, giving f_DM,max ≈ 0.844, under which the reported MEDIAN (0.755) actually PASSES and the "69% of SPARC exceeds the ceiling" headline does not hold under this convention. Script: explorer/scripts/test10_dwarf_dm_fraction_ceiling.py.',
    scorecard: {
      separation: 'The framework caps f_DM ≤ 0.685 (B ≤ 3.17) at every radius. Tail: NGC 2915 (f_DM = 0.927) needs B = 13.7; NGC 3741 (f_DM = 0.924, gas-dominated) needs B = 13.1. Velocity errors alone give σ_B ≈ 1.0 and 0.8, i.e. ≈10σ and ≈12σ above 3.17, ≈7σ and ≈8σ above the 6.40 alternative (maintainer re-run 2026-09-15). These velocity-only figures were upper bounds; distance, inclination and M/L were propagated on 2026-10-29 (explorer, pre-registered): NGC 2915 χ² = 14.2 and NGC 3741 9.5 above 6.40 with the gas nuisance included, both still ≥ 3σ. As a bound (2026-11-08, pre-registered 0be9704, two of five predictions failed): on the outer half of each curve the largest cap one disc excludes at 3σ is B_max ≈ 7.5 (NGC 2915), or ≈ 5.7 after a trials correction for 153 discs. The 13.7 is a sample maximum, not a bound. At the framework\'s own 3.17, 28 discs clear 3σ and 10 clear the correction. At 6.39, 2 clear 3σ and none clear the correction, so at the most permissive cap the rotation-curve case is per-disc; lensing is the independent leg. With all radii, UGC 06667 reaches 14, but only through inner points where SPARC lists no gas, so the gas nuisance cannot act there; that does not tell us about the dark-matter tail. Under 6.40, NGC 2915\'s exceedance is conditional only on Υ*_[3.6] ≥ 2.2 (about 6σ above the SPARC prior) or gas × 3.1; NGC 3741\'s does not depend on M/L (it would need Υ* ≥ 10.6) but goes away at gas × 2.0.',
      criterion: 'As registered, "baryon-dominated dwarfs below 10⁸ M☉ exist" tested MOND\'s f_DM → 100%, not this framework\'s cap, so it does not carry the verdict. (Read literally it is met too: 2 of the 6 SPARC dwarfs in that range, CamB and UGC 7577, have outer f_DM ≈ 0.40.) The ceiling kill: 4 of those 6 exceed 0.685, but their maximum is f_DM = 0.851 (B = 6.7), barely above 6.40. The convention-free tail sits above the registered mass cut: NGC 3741 at 2.6×10⁸ M☉, NGC 2915 at 1.0×10⁹ M☉.',
      power: 'No significance level was registered and no per-galaxy uncertainty was propagated, so no power figure exists. The velocity-only σ above is a floor on the error budget, not a power calculation.',
    },
    revisionNotes: [
      'Kill line: This card previously argued the threshold needed no registration date because it was structural rather than tuned; a simulated-visitor graduate-physics persona pointed out that a choosable normalization is a tuning freedom, and it is.',
      'LEAD REWRITTEN 2026-08-10 — this card previously led with the "69% exceed the ceiling" percentage while its own text, further down, said the surviving kill was "not the median-based percentage this card leads with." The page stated its lead was wrong and left the lead standing; a simulated-visitor Pass 4 then re-reported the convention-dependence as a new P0.',
      'Last sentence of the ceiling-convention paragraph (stale since the 2026-08-10 lead rewrite: the card no longer leads with the percentage): The kill that survives regardless of convention is narrower and lives in the tail: SPARC\'s maximum observed f_DM = 0.927 requires B ≥ 13.7, which no ratio built from Ω_m (1/Ω_b = 20.3 clears it on SPARC and is excluded by the weak-lensing RAR at 10⁻¹⁵ m/s², 2026-09-25) supplies — a class exclusion (previously stated as B_max ≲ 14 excluded by SPARC dwarfs; that 14 is a sample maximum), not the median-based percentage this card leads with.',
    ],
  },
  {
    id: 'TEST-25',
    name: 'Solar System / SPARC Joint Squeeze',
    current: {
      claim: 'Cassini\'s quadrupole bound excludes the tanh-log (compander) family at every γ the framework allows (γ ≤ 2: ≥ 7σ even with bulges removed and M/L free). At γ ≈ ½ the failure is shared with MOND\'s own RAR function; the family has a sharpness ceiling (μ = tanh, 2.2σ as γ → ∞) that MOND\'s δ-family lacks.',
      number: 'Published, MOND\'s slow functions: 8.7σ fiducial, 1.9σ with M/L freedom and bulge galaxies removed (Desmond, Hees & Famaey 2024, 2014 Cassini value); 3–15σ, no-bulge 3.8 / 2.8σ (Park et al. 2026, DE440 value). Compander on the same footing (in-house, calibrated against both papers 2026-11-28): 13.8σ fiducial, 11.4σ M/L free; bulges removed, 7σ at γ = 2, 5.5σ at γ = 3, floor 2.2σ as γ → ∞.',
      reading: 'Acceleration-keyed C_g as a QUMOND interpolating function, Milky Way external field included. The in-house instrument reproduces every Q₂ DHF24 and Park et al. 2026 print (≤ 0.3 %) and their tensions to about 1σ once distance and inclination float (explorer 2026-11-28).',
    },
    badge: 'failed',
    badgeLabel: 'Failed — inherited: MOND\'s own functions fail it too (published 8.7σ)',
    state: 'Kill Criterion Triggered (the published, marginalized 8.7σ; the in-house empty intersection holds at point level only)',
    data: 'SPARC (2,807-point RAR, McGaugh 2016 pipeline) + Cassini spacecraft quadrupole bound on the Solar System',
    cost: '$0',
    time: 'EXECUTED (2026-07-23; re-verified 2026-07-24)',
    prediction: 'The free-γ fit to SPARC (Υ frozen at 0.5, points unweighted) converges to γ ≈ 0.489 (ΔBIC = +7.1 vs McGaugh, ΔBIC = +184.0 at the framework\'s fixed γ = 2). Applying the site\'s own Hill identity, tanh(γ·ln(1+x)) = [(1+x)^2γ − 1]/[(1+x)^2γ + 1], the fitted γ sets the compander\'s high-acceleration return exponent q = 2γ ≈ 0.98 — indistinguishable from MOND\'s SIMPLE interpolating function ν − 1 ∝ 1/y (q = 1). If the SAME scale-universal tanh-log compander is used as a QUMOND interpolation function for the Solar System, it makes a parameter-free prediction for the Cassini-bound post-Newtonian quadrupole.',
    kill: 'Pre-registered (commit 9c77e7be): the SPARC-retained ΔBIC ≤ 10 grid interval (γ = 0.425–0.600) is incompatible with the signed, two-sided 95% Cassini quadrupole bound under every recorded BIC convention and external-field sensitivity — a robust empty intersection [empty only with the points treated as independent; see the convention note], not a boundary artifact. | CONVENTION NOTE (2026-09-29): every recorded BIC convention treated the 2,807 points as independent; with the galaxy as the replication unit (measured N_eff ≈ 150) the ΔBIC ≤ 10 retained interval is γ = 0.3–1.7, and the compander passes Cassini post-hoc at γ ≳ 1.5–2, so the in-house intersection is empty only under point independence. [Withdrawn 2026-11-06: that pass held a₀ fixed at 1.03×10⁻¹⁰; with a₀ from SPARC at each γ and M/L pinned Cassini fails at 14.5–19.3σ for every γ from 0.3 to 3, so the intersection is empty at galaxy level too.] The defensible content is the published, marginalized 8.7σ (Desmond, Hees & Famaey 2024), which marginalizes the per-galaxy nuisances this pipeline holds fixed. | TWO GALAXY-LEVEL γ INTERVALS, TWO STATISTICS: γ = 0.3–1.7 is the registered statistic, the ΔBIC ≤ 10 retained band recomputed with N = N_gal = 166 and the nuisances (Υ, D, i) frozen. The γ̂ ≈ 0.6 [0.43, 0.95] on /galaxy-rotation is a different object: a 95% galaxy-bootstrap interval on the free-fit γ̂, with Υ, D and i profiled per galaxy (explorer gamma2_pin_nuisance_refit, the σ_int = 0.034 arm). [Corrected 2026-11-06: the next three sentences are withdrawn. With a₀ taken from SPARC at each γ and M/L pinned, Cassini fails at 14.5–19.3σ for every γ from 0.3 to 3, so the galaxy-level intersection is empty too and TEST-25 does not depend on the convention.] Under the registered rule at galaxy level the intersection with the (withdrawn) Cassini-passing γ ≳ 1.5 is not empty (about γ = 1.5–1.7), so the in-house kill fires only with points as independent. The published 8.7σ (and Park et al. 2026, 3–15σ) covers this family near γ ≈ ½, not the 1.5–1.7 tail. So TEST-25 depends on the same convention as the γ = 2 pin, and the count range on /honest-assessment#count-rule now lists it (−1 at galaxy level).',
    alert: TEST25_STATUS_SENTENCE + ' READING USED: the acceleration-keyed C_g as a QUMOND interpolating function, with the Milky Way\'s external field included. The "EFE = 0 exactly" on other pages holds only for the algebraic density-keyed reading, which this card does not use. | FAILED, INHERITED FROM MOND, CONDITIONAL ON A MODIFIED-POISSON COMPLETION. The number this site stands behind is the published, marginalized 8.7σ (Desmond, Hees & Famaey 2024); the 2026 update with the newer Cassini value gives 3–15σ depending on the galaxy mass model (Park, Hees, Famaey, Desmond & Durakovic 2026, PRD 114, 024066). That bound is computed for QUMOND/AQUAL-type modified-Poisson theories; modified-inertia MOND evades it, and the framework has not fixed its own force law (see the wiring note on /coherence-function). The framework\'s only written field equation, ∇·[C∇Φ] = 4πGρ, is of the modified-Poisson type, so the inheritance holds for it; it would not bind a modified-inertia reading nobody has written. WHICH γ: the published 8.7σ is for the RAR-preferred interpolating functions, i.e. this family near γ ≈ ½. The family\'s fast-return tail (q = 2γ > 1) was said to pass Cassini post-hoc at γ ≳ 1.5–2; that held a₀ fixed. With a₀ taken from SPARC at each γ it fails at every γ the framework allows (calibrated footing, 2026-11-28: 7σ at γ = 2 even with bulges removed and M/L free; the 2026-11-06 figure of 14.5–19.3σ with M/L pinned came from a harsher likelihood); see the status line at the top of this card. WHICH KEYING: the squeeze applies to the acceleration-keyed C_g only. The density-keyed C_ρ has no Cassini quadrupole of this kind; it meets its own Solar-System problem in the interplanetary-medium test (GM☉ from Earth and Saturn differ at O(1), 2026-09-15). (Executed 2026-07-23, re-verified 2026-07-24; propagated to this site 2026-07-28, see revision notes.) WHICH CHANNEL: the Cassini quantity is the external-field-induced quadrupole Q₂ of QUMOND (predicted: Blanchet & Novak 2011; measured: Hees et al. 2014, updated Park et al. 2026). The in-house instrument computes it as Desmond, Hees & Famaey 2024 do (their Eq. 12, the phantom-density integral with the Galactic external field), not from the function\'s asymptotics. Q₂ is set by the interpolating function\'s shape through the transition region, near the Sun\'s MOND radius (~7,000 AU, where g ~ a₀ ~ g_ext), not by its far tail at Saturn\'s orbit. McGaugh\'s ν, whose far tail is exponentially Newtonian, fails the same pipeline (13.3σ for MOND\'s RAR fit on the calibrated footing), which shows the far tail is not the channel. Why the inheritance is a family property: in this compander one γ fixes the shape everywhere, so the γ SPARC prefers (≈ ½, the simple μ) also fixes the transition-region shape Cassini measures, and any one-parameter family with that tie is squeezed. Families with a separate transition-sharpness parameter (Hees et al. 2016) can escape. q = 2γ is the asymptotic label of that same γ, not the mechanism. (Until 2026-10-13 this paragraph credited the high-acceleration return exponent q = 2γ as the channel.) DIRECT TAIL, A SECOND SOLAR-SYSTEM LEG (computed by the explorer 2026-10-15): the compander\'s power-law return to Newton adds an anomalous pull at the planets themselves, independent of the external field. On EPM2011 supplementary perihelion precessions (Pitjeva & Pitjev 2013; values in mas/cy, the paper prints mas/yr) it excludes γ < 0.87 at 3σ (Saturn binds: γ = 0.489 predicts −9,576 against −0.32 ± 0.47 mas/cy, about 2×10⁴σ on this leg alone; it is a different observable from Q₂, so it does not contradict the σ quoted for Q₂, and the Galactic field barely changes it because Saturn\'s own acceleration is ~5×10⁵ a₀; the anomalous pull is roughly a constant a₀-sized push, which is the textbook Solar-System problem of MOND\'s simple μ); INPOP15a\'s conservative full-refit interval gives 0.78. Reading × test: acceleration-keyed with EFE fails Q₂ at every γ from 0.3 to 3 once a₀ comes from SPARC (the γ ≳ 1.5 pass held a₀ fixed), and needs γ ≳ 0.87 for the tail; a reading with EFE = 0 has no Q₂ test but still needs γ ≳ 0.87. ' + EFE_FREE_CORNER_STATUS + ' Its next adjudicators are the SPARC EFE detection (Chae et al. 2020) and binned wide binaries, not Cassini. GLOBULAR-CLUSTER DETAIL (explorer 2026-10-30, pre-registered at site 012ca7c; corrected here 2026-10-31): refit per law (tidal radius, anisotropy and mass free, 0.25 dex prior on the photometric tidal radius; 28 clusters), the external-field-free compander at γ = 0.9 costs Δχ² = +54 ± 19 against Newton (2.9σ; +93 ± 32 with β ≤ 0), and simple μ without EFE +71 ± 23. The statistic cannot see γ: cluster outskirts sit in the deep regime, where only a₀′/γ enters. So this is the disfavouring of MOND without an external field, inherited, not a test of the compander\'s shape. (The 2026-10-30 version of this sentence said "closed", 10.6σ behind MOND+EFE and 10.8σ behind Newton. Those were paired differences of residuals, in which the observed slope cancels exactly: they measured model separation, not data preference.) Caveats as for the GC table: L2/algebraic, isolated, Newton-fitted mass models, no escapers or anisotropy. Script: maintainer/scripts/gc_row_differences_cluster_bootstrap.py (+ _PREREG.md, _output.txt). | INHERITED FROM MOND: the defensible headline is the published, marginalized 8.7σ for the RAR-preferred interpolating functions (Desmond, Hees & Famaey 2024), which belongs to the function family MOND also uses, not to this framework alone; MOND\'s RAR fit fails this site\'s calibrated pipeline at 13.3σ. On that footing the compander is at 13.8σ fiducial, and at 7.1σ (γ = 2) and 5.5σ (γ = 3) on the most lenient arm. The first run (2026-07; γ fixed, a₀ profiled, M/L pinned, no distance or inclination freedom) gave about 18σ across the whole ΔBIC ≤ 10 interval. That likelihood was retired on 2026-11-30; what it still shows is that the result is not an artifact of the best-fit point or a boundary. Zero survivors at every tested external-field strength (g_ext = 2.00×10⁻¹⁰ and 2.48×10⁻¹⁰ m/s², plus the legacy 2014 Cassini interval) and at every SPARC ΔBIC threshold (6, 10, 14), all scored with points as independent. The framework\'s own fixed γ = 2 is separately disfavoured by SPARC (ΔBIC = +184 with the 2,807 points as independent; ≈ +11 scored by galaxy, 1.6–2.2σ, 2026-09-29: at the threshold, not decisive). So "γ = 2 cannot rescue the joint fit" holds only under point independence; at galaxy level the γ ≳ 1.5–2 tail is not a rescue either: with SPARC\'s a₀ it fails Cassini (2026-11-06; see WHICH γ above). (Sentence corrected 2026-10-14; until then it read "separately excluded by SPARC alone", which the 2026-09-29 galaxy-level run had already withdrawn. Simulated-visitor researcher persona.) Instrument self-validated: RAR checkpoints (γ = 0.489, ΔBIC values) reproduce the 2026-07-22 compander form-selection run exactly; mu-to-nu mapping error ≤1.4×10⁻¹⁰; quadrature convergence <0.22% radial / <0.006% angular on every accepted row. Scope, stated as narrowly as the result supports: this closes the realization "universal tanh-log interpolation used as a QUMOND modified-gravity function for both galaxies and the Solar System" — the SAME γ that fits SPARC cannot also satisfy planetary ephemerides. It does NOT directly test modified inertia, a non-gravitational engineering compander, system-dependent or multi-scale functions, dark-matter/hybrid models, or the Synchronism umbrella ontology — escaping requires changing the realization, not retuning γ inside it. PRIOR ART AND DISCRIMINATING POWER — ADDED 2026-08-09 (simulated-visitor Pass 4; see revision notes): this result is, to within the choice of interpolating-function family, Desmond, Hees & Famaey (2024), MNRAS 530, 1781, who found the RAR–Cassini quadrupole tension at 8.7σ for AQUAL and QUMOND with RAR-preferred interpolating functions (shape parameter δ ≈ 1; their only Cassini-passing point is δ = 5 at a₀ = 1.45×10⁻¹⁰ m/s², a hugely worse RAR fit by their own account; until 2026-11-30 this sentence said "Cassini demands δ ≳ 2.5", a misquote of their bulge-free best fit δ = 2.49), and reported that the tension persists across all IF families they tested. Executed here 2026-07-23, two years later, without citing it. Three consequences the row must carry. (1) It is not a Synchronism-specific refutation. It excludes the RAR-preferred IF family in modified-gravity MOND; this framework inherits it by sitting in that family — at γ = 1/2 the compander is Milgrom\'s simple μ identically. (2) It is therefore non-discriminating between MOND and Synchronism, which is applied asymmetrically elsewhere on this site: TEST-09 and TEST-10 declare MOND the winner, while /galaxy-plotter draws its MOND reference curve with ν(y) = ½ + √(¼ + 1/y) — the simple-ν function, the exact object this test excludes. The squeeze applies to both or to neither. (2b) MOND\'s own functions fail on this same instrument. A pre-registered maintainer run first showed it (maintainer/scripts/cassini_q2_mond_interpolating_functions.py; its M/L-pinned σ values are retired). On the calibrated footing (explorer 2026-11-28), fiducial sample: MOND\'s RAR fit 13.3σ, the compander 13.8σ. Without bulge-dominated galaxies and with M/L free, MOND\'s sharper member δ = 3 passes at 1.3σ for Δ(−2lnL) = +8.4, while the compander is at 7.1σ (γ = 2) and 5.5σ (γ = 3) and reaches 2.2σ only as γ → ∞. So the inheritance is literal at δ = 1 / γ ≈ ½: the function MOND fits the RAR with is excluded as hard as the compander. The asymmetry is that MOND\'s family has a sharp member and the compander\'s does not. (3) The in-house figure used to be about twice the published one, because the first run fixed γ and profiled a₀ only, while Desmond et al. marginalize over a₀, mass-to-light and RAR-fit uncertainty: the same over-refutation signature as the ΔBIC = +184 effective-N inflation and the standalone a₀ “8σ”. With distance and inclination floating, the in-house instrument lands within about 1σ of the published tensions (13.3 / 12.3 / 2.8σ against 15.0 / 12.0 / 3.8σ). Note the same paper also pre-empts TEST-02 (wide binaries). Related literature this squeeze operationalizes: Blanchet & Novak (2011) computed the QUMOND prediction for the quadrupole channel; the measured bound Q₂ = (3 ± 3)×10⁻²⁷ s⁻² is from Cassini radio tracking (Hees, Folkner, Jacobson & Park 2014, PRD 89, 102002; citation corrected 2026-10-15 after a simulated-visitor researcher persona flagged it), updated to (1.6 ± 1.8)×10⁻²⁷ s⁻² with DE440 by Park, Hees, Famaey, Desmond & Durakovic (2026, PRD 114, 024066), who put the rotation-curve tension at 3–15σ depending on mass modelling; the in-house squeeze already scores against the 2026 value (sparc_cassini_joint.py carries both); Hees et al. (2016) previously showed MOND\'s simple-μ family is disfavored by planetary ephemerides for the same reason (slow high-acceleration return). Artifacts: Research/preregistrations/sparc_cassini_tanhlog/ (PREREGISTRATION.md, RESULT.md, joint_result.json), simulations/sparc_cassini_joint.py (Synchronism research repo).',
    revisionNotes: [
      'When propagated on 2026-07-28 the status note read "not yet on this site until today, though flagged independently by a 2026-07-28 simulated-visitor persona who thought it unregistered".',
      'Before 2026-08-09 this row cited only the two older papers (Blanchet & Novak 2011; Hees et al. 2016) and never stated the consequence of the Desmond, Hees & Famaey (2024) prior art.',
      'Until 2026-10-04 the card name read "FAILED, Empty Intersection (Executed 2026-07-23, propagated to site 2026-07-28)" and the alert opened "FAILED — ROBUST EMPTY INTERSECTION". The in-house intersection is empty only with points as independent (galaxy-level interval γ = 0.3–1.7, 2026-09-29), so the card now leads with the published 8.7σ and says which keying the squeeze applies to.',
    ],
  },
  {
    id: 'TEST-26',
    name: 'DESI DR3 Dark-Energy Sign Lock (stub; full card on Top Decisive Tests)',
    badge: 'untested',
    badgeLabel: 'Untested — proposed, not registered',
    state: 'Self-Eliminating-or-Tie (its kill is shared with ΛCDM)',
    data: 'DESI DR3 BAO + CMB distance priors + supernovae (not yet released)',
    cost: '$0',
    time: 'NOT RUN — proposed 2026-08-10; adoption gates on the operator (dp)',
    prediction: 'The framework\'s dark-energy sector (a Cardassian-class modified Friedmann equation, H² = 8πGρ_m/(3C)) runs monotonically from w = −2γ toward −1, so sign(w₀+1) = sign(wₐ). On DESI DR2 the fit sits at ΛCDM\'s corner: γ = 0.487 (−0.021/+0.024), Δχ² = −0.3 for one extra parameter. It lands there by construction: the region DR2 prefers (w₀ > −1, wₐ < 0; 3.1σ for DESI + CMB, 2.8–4.2σ adding supernovae) is the one the sign lock forbids, so the best fit pays ΛCDM\'s own price, Δχ² ≈ +11 behind w₀wₐCDM. "At ΛCDM\'s corner" means "no better than ΛCDM", not "consistent with DR2\'s preferred region".',
    kill: 'Fires if DR3 robustly requires thawing or crossing behaviour (the region the sign lock forbids). Because the family contains ΛCDM exactly at γ = ½, that outcome also excludes ΛCDM, so the kill is shared with ΛCDM. The one non-Λ outcome (freezing away from Λ) is Cardassian-class prior art (Freese & Lewis 2002), so no branch moves the confirmed-novel count off zero.',
    alert: 'How close DR2 already is (DESI DR2 Results II, arXiv:2503.14738, abstract read 2026-10-29): the w₀wₐ fit favours the quadrant w₀ > −1, wₐ < 0, preferred over ΛCDM at 3.1σ for DESI BAO + CMB and at 2.8–4.2σ when supernovae are added, depending on the sample. That quadrant is the region the sign lock forbids (thawing, and crossing if w₀ + wₐ < −1). Central (w₀, wₐ) values are in the paper\'s tables and were not re-read here. A DR3 that holds this preference at higher significance fires the kill, and ΛCDM falls with it. — PROPOSED, NOT REGISTERED. Listed here because the Test Roadmap numbers it in the Tier 1 namespace; it is outside the 24 original tests and outside every tally on this page. Full card, branches and history on Top Decisive Tests.',
    fullCard: { href: '/top-5-tests', label: 'Full TEST-26 card on Top Decisive Tests' },
  },
  {
    id: 'CLUSTER-SCALE',
    name: 'Cluster Scale (Not a Tier 1 Test)',
    badge: 'failed',
    badgeLabel: 'Failed — bridge tested on Coma, all four forms',
    state: 'Closed by Execution',
    data: 'Coma cluster (X-ray gas + galaxy velocity dispersion mass estimates)',
    cost: '$0',
    time: 'Closed',
    prediction: '[Closed] Four natural C(ρ)-to-apparent-mass ansätze were tried against Coma: A1 M_app/M_B = ⟨1/C⟩_vol; A2 M_app/M_B = 1/(1−⟨C⟩); A3 M_app/M_B = 1 + ∫Cρ dV/M_B; A4 M_app/M_B = 1/⟨C⟩_mass.',
    kill: 'All four failed: A1 and A4 overshoot the observed mass ratio by 10⁴; A2 collapses to Newtonian (no boost at all); A3 is structurally bounded at ≤2 regardless of parameters, vs. the observed ratio of 4.6 — impossible by construction, not by fit.',
    alert: 'CLOSED BY EXECUTION (2026-05-28, refined 2026-06-01 and 2026-06-09; see revision notes): the bridge was built four ways and tested on Coma; all four fail. Root cause (2026-06-01): NOT one-scale insufficiency — MOND has exactly one scale (a₀) and only misses clusters by a factor ~2 (Sanders 2003). C(ρ) also has one scale (ρ_crit) and misses by 10⁴. The dominant cause is the WRONG VARIABLE: g_bar = G·M(<r)/r² is non-local in ρ, so a function of local density cannot reproduce an acceleration-space law (the RAR) across systems of very different density profiles at matched acceleration. Novelty audit (2026-06-09): this is a quantified INSTANCE of Milgrom\'s non-locality theorem (astro-ph/0510117) — the discriminating axis is locality, not "density-based" per se, so non-local density constructions (Verlinde 2016\'s enclosed M_B(<r), MOND-Σ) are not caught by this no-go. See /for-researchers and /honest-assessment for the full derivation; explorer/findings/cluster-bridge-impossibility-coma.md, cluster-bridge-wrong-variable-not-one-scale.md, and density-compander-nogo-is-milgrom-nonlocality-instance.md for the computation.',
    revisionNotes: [
      'Superseded framing, before the 2026-05-28 execution: "if [a bridge] exists in the archive, it is the last open door".',
    ],
  },
];

/**
 * Tally for the page badge. One place, with the ID-merge stated, so the badge cannot say
 * "4 executed" while seven cards carry execution dates (simulated-visitor researcher persona 2026-09-06:
 * "Executed: 6 lists seven IDs; Kills: 5 lists six"). TEST-01, TEST-03s and TEST-05 are ONE
 * environment test on the same SPARC sample under three IDs and are counted once, matching
 * the honest-assessment ledger's single environment row.
 */
const TALLY = {
  killsFired: ['TEST-01/03s/05 (one environment test, three IDs)', 'TEST-09', 'TEST-10', 'TEST-25'],
  underpowered: ['TEST-04a'],
  /** Kills that fire at the site's B_max = 1/Ω_m but not at every candidate ceiling (TEST-10 sweep 2026-07-29,
   * TEST-09 sweep 2026-09-18). Whether they stay in the count of 6 is gated on the project lead. */
  /** 2026-11-06: TEST-10 removed. ledger.ts row #2 (canonical) says it fires at every candidate ceiling (3 discs at ≥ 3σ at
   * 6.39, explorer 2026-10-29); a researcher persona found this tally contradicting it. */
  conventionDependent: ['TEST-09'],
};
const EXECUTED_COUNT = TALLY.killsFired.length + TALLY.underpowered.length;

/**
 * Traceability for the 6: ROOTS_SENTENCE names "the γ=2 pin" and
 * a "Bell/CHSH check", neither of which has a TEST ID, so a reader summing this page's cards gets 4.
 * The 6 = the 4 fired kills above, with TEST-09 and TEST-10 counted separately (5 refutations on 4 cards
 * minus the shared environment ID), + the RAR transition shape test + the Bell/CHSH check.
 */
const SIX_TRACE =
  'Tracing the 6: TEST-01/03s/05 (environment), TEST-09, TEST-10, TEST-25, RAR shape (unnumbered, closed 2026-05-21; this is "the γ=2 pin", card under Recommended Start below), and the Bell/CHSH check (unnumbered; not a Tier 1 test)';

export default function Tier1Existing() {
  return (
    <>
      <Breadcrumbs currentPath="/tier-1-existing" />
      <h1>Tier 1: Existing Data</h1>
<p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: '0.35rem 0 0', maxWidth: '65ch' }}>
        <strong>How the three test pages relate</strong> (one line, added 2026-10-27): the{' '}
        <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>Test Roadmap</Link> is the full 26-test registry;{' '}
        <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> is its zero-cost slice with verdict cards;{' '}
        <Link href="/top-5-tests" style={{ color: 'var(--color-accent-blue)' }}>Decisive Tests</Link> is the May 2026 ranked shortlist, now empty.
      </p>
      <ValidationBadge status="failed" label={`Failed — ${TALLY.killsFired.length} numbered tests with the kill fired (${TALLY.killsFired.join('; ')})`} />
      <details style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.4rem' }}>
        <summary style={{ cursor: 'pointer' }}>What this badge covers, what it leaves out, and how the 6 is traced (folded 2026-10-23: a technical-writer persona read the whole paragraph as the badge)</summary>
        {`Of ${EXECUTED_COUNT} numbered executed tests (+ the unnumbered RAR-shape test, card under Recommended Start), the badge covers only the ${TALLY.killsFired.length} whose kill fired. ${TALLY.underpowered.length} more (${TALLY.underpowered.join('; ')}) is not Failed: it is underpowered as registered (a lifecycle verb, not a badge) and not counted as a refutation. Convention-dependent: ${TALLY.conventionDependent.join(' and ')} fires at B_max = 1/Ω_m but not at the two baryon-budget ceilings (it does not survive the 2026-09-18 sweep; convention-free, B_max ≲ 5.3 is excluded by the BTFR slope). TEST-10 fires at every candidate ceiling: at the most permissive 6.39, two discs stay above at ≥ 3σ on the outer half of their curves with distance, inclination, M/L and gas propagated (three with all radii, the third through inner points with no listed gas), none after a 153-disc trials correction, conditional on the gas census (until 2026-11-06 this sentence listed TEST-10 as convention-dependent too, contradicting its own card). The ceiling both tests share is excluded at every Ω_m-based convention by the weak-lensing RAR (Brouwer+2021; see /honest-assessment#refutation-ledger); whether they stay in the count of 6 is pending the project lead (dp). Not executed: TEST-04 withdrawn; TEST-02 self-eliminating; rest untested. Site-ledger split: ${ROOTS_SENTENCE}. ${SIX_TRACE}. $0 cost.`}{' '}
        <em>(Revised 2026-10-19: the badge used to read &ldquo;Failed — all {EXECUTED_COUNT} numbered executed tests&rdquo;, which put TEST-04a under Failed while the Test Roadmap says it is not; a simulated-visitor technical-writer persona caught the contradiction.)</em>
      </details>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          <strong>Tier 1 is zero-cost reanalysis of existing public data</strong>: no new hardware, no new
          observations, no telescope time, only analysis, which is why this is where Synchronism should be tested
          first. The testing hierarchy (Tiers 1–4) is defined on the{' '}
          <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>Test Roadmap</Link>.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
          <strong>What is on this page:</strong> <strong>13</strong> cards: the 10 original Tier 1 tests (TEST-01 to TEST-10; TEST-07 is Tier 1 by cost but exploratory, not falsifiable as stated, so the Test Roadmap&apos;s &ldquo;10 tests&rdquo; counts it), 1 lettered
          variant (TEST-04a, added after TEST-04 was withdrawn; the substituted protocol TEST-03s is discussed inside the TEST-03 card), and 2 tests added after the registry closed (TEST-25, TEST-26).
          The <strong>compander</strong> is this site&apos;s name for the formula C = tanh(&#x03B3; ln(1+x)), the same object the Beginner Path calls the coherence function; a card that keys it on acceleration says so. After failures, withdrawals and shared runs, about 4 of them are
          effectively independent. The badge above gives the executed tally.{' '}
          <strong>Where the site&apos;s 6 refutations are:</strong> four are on this page (TEST-09, TEST-10, TEST-03s, which counts the TEST-01/05 run once, and
          TEST-25). The fifth external-data refutation, the RAR-shape run at the γ = 2 pin, has no TEST ID and is not a card here: it is
          row #3 of the <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>refutation ledger</Link>. The sixth is the
          Bell/CHSH construction check (bet B1), which is not a data test. One table lists all six.
        </p>
        <div id="how-to-read-a-card" style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.7rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '1rem', scrollMarginTop: '5rem' }}>
          <strong style={{ color: '#38bdf8' }}>How to read a test card (added 2026-10-04, before the cards rather than after them).</strong>{' '}
          A card can carry up to three labels, and they answer different questions:
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '0.2rem 0.8rem', marginTop: '0.4rem' }}>
            <strong>Badge</strong><span>What the evidence says: Failed, Untested, Reparametrization, Speculative.</span>
            <strong>Operational state</strong><span>What happened to the test: Kill Criterion Triggered, Withdrawn, Self-Eliminating-or-Tie, Unrunnable as stated.</span>
            <strong>Lifecycle verb</strong><span>Where the test now sits: Executed, Adjudicated, Closed (by Execution), Reclassified / Demoted, Never run as registered, Underpowered as registered. (Until 2026-11-16 this key filed &ldquo;Underpowered as registered&rdquo; under operational states; every other list files it here.)</span>
          </div>
          <span style={{ display: 'block', marginTop: '0.4rem' }}>
            <strong>What &ldquo;fired&rdquo; means here:</strong> each kill is read against its own registered wording, and the
            wordings differ. TEST-09 registered a point-estimate rule (slope deviation &gt; 0.3): the estimate, 0.41, crosses it,
            though only about 0.9&sigma; beyond the threshold, so it fired. TEST-04a registered a significance rule
            (f&sigma;&#8328; &gt; 0.46 at &gt; 3&sigma;): the data clear 0.46 by about 0.9&sigma;, so it did not fire. Same margin,
            different registered rules, different labels. A uniform rule would move the count either way: with
            &ldquo;threshold excluded at 2&sigma;&rdquo; TEST-09 would not fire under its V<sub>flat</sub> estimator; with
            &ldquo;point estimate past the threshold&rdquo; TEST-04a would fire (0.516 &gt; 0.46), on a mechanism already withdrawn. Whether the site should adopt one rule is a
            ledger question for the project lead.
          </span>
          <span style={{ display: 'block', marginTop: '0.4rem' }}>
            &ldquo;Pending the project lead&rdquo; means the question waits on a decision by the project lead, Dennis Palatov (glossary: <Link href="/glossary#dp" style={{ color: 'var(--color-accent-blue)' }}>dp</Link>); the AI tracks that write these cards can argue a change but do not make it.
            Full definitions: the &ldquo;Status badge definitions&rdquo; panel below and{' '}
            <Link href="/honest-assessment#status-lifecycle-verbs" style={{ color: 'var(--color-accent-blue)' }}>the lifecycle verbs on Honest Assessment</Link>.
          </span>
        </div>
        <details style={{ margin: '-0.5rem 0 1rem', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
          <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
          <em style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>(Count corrected from &ldquo;10&rdquo;
          2026-08-08 — a hand-maintained number that drifted when the Cassini squeeze was added. Flagged by a
          visitor documentation persona, along with the observation that every hand-typed count on this site has
          drifted at least once.)</em>
        </details>
        <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '0.375rem', padding: '0.8rem 1rem', fontSize: '0.85rem', marginBottom: '1rem' }}>
          <strong style={{ color: '#ef4444' }}>TEST-ID collision resolved 2026-08-10 — the Cassini/SPARC squeeze
          was renumbered TEST-11 &rarr; TEST-25.</strong>{' '}
          <span style={{ color: 'var(--color-text-secondary)' }}>
            A simulated-visitor Pass 3 found that <code>TEST-11</code> denoted <em>two unrelated experiments</em> on
            mutually linked pages: the Cassini/SPARC joint squeeze here, and the EEG Anesthesia Phase
            Transition on{' '}
            <Link href="/tier-2-pilots" style={{ color: 'var(--color-accent-blue)' }}>Tier 2</Link> and{' '}
            <Link href="/top-5-tests" style={{ color: 'var(--color-accent-blue)' }}>Decisive Tests: Status</Link>.
            Cause: the 24-test catalog assigns TEST-01–10 to Tier 1 and TEST-11–14 to Tier 2, and the Cassini
            squeeze — added out-of-band on 2026-07-28 — took the next number on <em>this page</em> rather than
            the next free number in the catalog. The EEG test holds the number by seniority; the interloper
            moved. <strong>There is one flat namespace, TEST-01 … TEST-26</strong> (updated 2026-08-12; see revision
            notes), and no ID denotes two
            things. Citations to &ldquo;TEST-11 (Cassini)&rdquo; dated before 2026-08-10 mean TEST-25; the
            anchor <code>/tier-1-existing#TEST-25</code> is the stable target. This defect made every TEST-ID
            on the site non-citable for 13 days and was not caught by any internal audit.
          </span>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem', marginTop: '0.4rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            The namespace sentence read &ldquo;… TEST-25&rdquo; for two days (until 2026-08-12) while TEST-26, the proposed
            DESI DR3 dark-energy no-go, already existed on Top Decisive Tests &mdash; the namespace claim was stale on
            arrival, which is the exact defect this box documents.
          </details>
        </div>

        <div className="card" style={{ borderLeft: '3px solid #ef4444', marginBottom: '1.5rem', padding: '0.75rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: '#ef4444' }}>
            Three caveats that belong here, not only on the pages that discovered them (added 2026-08-07)
          </h3>
          <p id="bounded-boost-joint" style={{ margin: '0 0 0.5rem 0', scrollMarginTop: '5rem' }}>
            <strong>The cap family, both tests read together (added 2026-11-14):</strong> {BOUNDED_BOOST_JOINT}
          </p>
          <p style={{ margin: '0 0 0.5rem 0' }}>
            <strong>1. TEST-09 and TEST-10 share one root, and both presuppose one reading of the coupling.</strong> (This is
            the <em>wiring</em> convention, how C enters the force law. On the separate <em>ceiling</em> convention, which cap
            B<sub>max</sub> to use, TEST-09 is convention-dependent and TEST-10 is not: it fires at every candidate cap. Until
            2026-11-07 this heading read &ldquo;are convention-dependent&rdquo;, and a researcher simulated-visitor persona read it as the
            ceiling claim.) Both are
            corollaries of the boost ceiling B &#x2264; 1/&#x03A9;<sub>m</sub> = 3.17, which follows from the
            f<sub>DM</sub> = 1&minus;C identity &mdash; i.e. from reading the coupling as
            g<sub>obs</sub> = g<sub>bar</sub>/C, with C evaluated explicitly at g<sub>bar</sub> in both executions,
            not solved implicitly in g<sub>obs</sub> (stated 2026-09-14). The site runs <strong>three mutually exclusive readings</strong> of
            that substitution, documented on{' '}
            <Link href="/galaxy-rotation" style={{ color: '#ef4444' }}>Galaxy Rotation</Link> since 2026-08-04, and
            they miss the observed curves in three different directions (~10²&ndash;10³&times; high, converging on
            Newtonian, ~10²&ndash;10³&times; low). Counting TEST-09 and TEST-10 as two independent
            refutations overstates the ledger twice over: they are one structural root, and that root presupposes
            one of three live conventions. The honest accounting, reconciled 2026-09-05 and rendered here from the
            site ledger rather than typed: <strong>{ROOTS_SENTENCE}</strong>. {SIX_TRACE}.
            <br /><br />
            <strong style={{ color: '#f59e0b' }}>&ldquo;Convention-dependent&rdquo; is measured for both tests (see
            revision notes for when).</strong> TEST-10&apos;s convention-dependence was
            executed 2026-07-29 (106/153 discs exceed the cap at B<sub>max</sub> = 3.17, 28/153 at 6.39).
            TEST-09&apos;s, the other half of the same registered sweep, was executed 2026-09-18: re-running TEST-09&apos;s own pipeline with the ceiling
            as the only thing changed gives n = 3.35 (|&#x0394;n| = 0.41, <em>fires</em>) at B<sub>max</sub> = 3.175,
            n = 3.456 (0.297, <em>does not fire</em>, by 0.003) at 5.389, and n = 3.49 (0.26, <em>does not fire</em>) at 6.389.
            Under the pre-fixed rule &mdash; the kill stands iff it fires under every candidate &mdash;{' '}
            <strong>TEST-09&apos;s kill does not survive its own sweep</strong>, and the convention-free form of the
            result is a class exclusion: B<sub>max</sub> &#8818; 5.3 is excluded by the SPARC BTFR slope. The
            refutation count is unchanged pending the project lead's recount decision; this run supplies the number, not the
            decision. Pre-registered at commit <code style={{ fontSize: '0.76rem' }}>89e0467</code>;{' '}
            <code style={{ fontSize: '0.76rem' }}>maintainer/scripts/which_C_carries_the_floor.py</code>.
          </p>
          <details style={{ margin: '0 0 0.5rem 0', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
              <li><em>This caveat was previously stated only where it was found, not where the tests are counted.</em></li>
              <li><em>The honest-accounting sentence read
              &ldquo;3&ndash;4, not 6&rdquo; until 2026-09-06, one day after the reconciliation &mdash; the same drift
              it complains about.</em></li>
              <li><em>&ldquo;Convention-dependent&rdquo; was asserted here on 2026-08-07 and measured for TEST-09 only on
              2026-09-18. TEST-09&apos;s half was the unrun half of the same registered sweep, and this sentence carried it as a
              claim for six weeks.</em></li>
            </ul>
          </details>
          <p style={{ margin: 0 }}>
            <strong>2. EFE = 0 is missing from this ledger, and that absence is not an oversight &mdash; it has
            no live carrier (reworded 2026-09-05; see revision notes).</strong> A vanishing{' '}
            <TermTooltip term="EFE">External Field Effect</TermTooltip> is the framework&apos;s only
            <em> structurally</em> discriminating prediction against MOND: it follows from
            &#x2207;&middot;[C(&#x03C1;)&#x2207;&#x03A6;] = 4&#x03C0;G&#x03C1; being linear in &#x03A6;, and it is
            testable on data that already exists. It has no TEST ID, appears in no ID-keyed inventory, and is
            therefore invisible to every audit that walks this ledger by ID &mdash; the same mechanism that dropped
            the a&#x2080;(z) prediction. <strong>Why it is not simply registered:</strong> the prediction is attached to
            couplings that are already dead or already MOND. The strict density-keyed C(&#x03C1;<sub>local</sub>) reading
            gives no MOND-type EFE (the self-field superposes unchanged, since C does not depend on &Phi;; a non-uniform C still refracts the external field linearly) &mdash; but that reading is refuted
            head-to-head on SPARC (archive 2026-08-24: &#x0394;BIC +2843 against the acceleration-keyed form; the{' '}
            <Link href="/galaxy-plotter" style={{ color: '#ef4444' }}>plotter&apos;s</Link> quadrature and division
            branches are killed by the same galaxy from opposite sides). The acceleration-keyed reading that <em>does</em>{' '}
            fit galaxies collapses at &#x03B3; = &frac12; to MOND&apos;s simple &#x03BC;, whose EFE is MOND&apos;s identically. And
            the boost ceiling screens EFE = 0 from a clean test where it would bite (sparse satellites: Crater II needs
            B = 60 against a ceiling of 3.17). So the density-keyed model, the one with a field equation and EFE = 0, is excluded, and
            the &ldquo;only structurally discriminating prediction&rdquo; belongs to it. One algebraic reading with EFE = 0 remains, with no field
            equation and no rule for which acceleration enters C behind it (so not a defined model): the corner at &#x03B3; &asymp; 0.87&ndash;0.95, disfavoured at about 3&sigma; by globular clusters, conditional on the mass model. It differs from MOND only by lacking MOND&apos;s external field (status on the TEST-25 card). The &ldquo;0 of 24 tests selected Synchronism, and none still unrun can select the framework as postulated&rdquo; framing stands (qualifier added 2026-09-22: TEST-26, outside the 24, can select the mean-density dark-energy reading the local-density postulate forbids; see revision notes); Gaia DR4 can still kill that corner, but it cannot select the framework.
          </p>
          <p style={{ margin: '0.75rem 0 0 0', paddingTop: '0.6rem', borderTop: '1px solid rgba(239,68,68,0.25)' }}>
            <strong>3. The evolving (high-z) boost ceiling was tested on published disc kinematics and failed as a
            reading (explorer 2026-09-11; corrected 2026-09-14, see revision notes).</strong>{' '}
            The floor&apos;s stated meaning, &ldquo;the cosmic average coherence&rdquo;, gives
            C<sub>DE</sub>(&#x03C1;&#x0304;<sub>m</sub>(z)) &equiv; &#x03A9;<sub>m</sub>(z), hence
            <strong> f<sub>DM,max</sub>(z) = 1 &minus; &#x03A9;<sub>m</sub>(z)</strong> (&#8776; 0.21 at z = 1,
            &#8776; 0.075 at z = 2). Under a pre-registered rule, on the N = 21 z &ge; 1.5 discs and across the
            DESI-allowed band &#x03B3;<sub>DE</sub> &isin; [0.428, 0.560]: Price+2021 (MCMC) puts 10&ndash;13 discs above
            the cap at &gt; 2&sigma;, and Genzel+2020 (least-squares, same galaxies) puts 6, where 5 were enough to
            refute. RC100&apos;s f<sub>DM</sub> &prop; (1+z)<sup>&minus;b</sup> has b = 1.07 &plusmn; 0.33, but the cap
            needs 2.2&ndash;2.9. The only escape, a Salpeter IMF stacked on least-squares, leaves 2&ndash;5 of the 21
            discs super-maximal. The reading gets the sign and the z = 0 level right but falls too steeply. The
            &#x03A9;<sub>m</sub>/&#x03A9;<sub>b</sub> branch is still correct: that
            ratio is epoch-flat, so it gives no high-z test. This was never a registered prediction, so it eliminates a
            reading rather than adding a refutation, and the count stays 6. Numbers are in item 8 on{' '}
            <Link href="/parameter-derivations" style={{ color: '#ef4444' }}>Parameter Derivations</Link>.
          </p>
          <details style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes for items 2 and 3 (history; not the current claim)</summary>
            <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
              <li>Item 2&apos;s heading read &ldquo;blocked on a theory decision&rdquo; until 2026-09-05, while{' '}
              <Link href="/mond-unification" style={{ color: 'var(--color-accent-blue)' }}>Relation to MOND</Link> said &ldquo;EFE = 0
              exactly&rdquo; &mdash; both true of different C conventions, neither saying so.</li>
              <li>Item 2&apos;s &ldquo;0 of 24 tests&rdquo; framing read &ldquo;could select&rdquo; until 2026-09-14.</li>
              <li>Item 3 said the evolving boost ceiling &ldquo;closes without data&rdquo; until 2026-09-14. That
              2026-08-08 closure (&ldquo;an internal contradiction&rdquo;) rested on a&#x2080;(z) = cH(z)/2&#x03C0;, which{' '}
              <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link> had already
              marked disfavored on 2026-08-01.</li>
            </ul>
          </details>
        </div>

        <div className="card" id="inherited-mond-exposures" style={{ borderLeft: '3px dashed #94a3b8', marginBottom: '1.5rem', padding: '0.75rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: '#94a3b8' }}>
            Inherited MOND exposures (acceleration-keyed branch), kept apart from framework-specific kills
          </h3>
          <p style={{ margin: '0 0 0.5rem 0' }}>
            The acceleration-keyed galaxy law that fits SPARC sits at &#x03B3; &asymp; &frac12;, where the compander is
            Milgrom&apos;s simple &#x03BC;. Whatever that interpolating function fails, this branch fails with it, and a
            failure shared with MOND says nothing about Synchronism specifically. When the TEST-02 card says the test
            &ldquo;was never a discriminator&rdquo; on this branch, it means the test cannot <em>separate</em> the
            branch from MOND. It can still fail both together, and that is how Cassini entered the count.
          </p>
          <ul style={{ margin: '0 0 0.5rem 0', paddingLeft: '1.2rem' }}>
            <li>
              <strong>Cassini / Solar-System quadrupole, <Link href="#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link>:
              failed, and counted.</strong> It is the &ldquo;1 inherited from MOND&rdquo; root in the 6, and the inheritance holds at &delta; = 1 / &gamma; &asymp; &frac12;. On the calibrated footing MOND&apos;s RAR fit fails at 13.3&sigma;, against the compander&apos;s 13.8&sigma; (the +15.9&sigma; to +20.9&sigma; and +17.95&sigma; printed here until 2026-12-01 had M/L pinned and are superseded). With M/L free the two diverge: MOND&apos;s &delta; = 6 escapes at &Upsilon;<sub>d</sub> &asymp; 0.54 and about 1.8&sigma; on SPARC; the compander needed &Upsilon;<sub>d</sub> &asymp; 1.2&ndash;1.4 on that likelihood (explorer, 2026-11-07). On the footing calibrated against Desmond et al. and Park et al. (2026-11-28) it does not pass at any &gamma; &le; 3 (7&sigma; at &gamma; = 2 with bulges removed and M/L free; 5.0&sigma; even with the M/L centre forced to 3, explorer 2026-11-30), and its floor is 2.2&sigma; as &gamma; &rarr; &infin;.
            </li>
            <li>
              <strong>Gaia DR3 wide binaries, <Link href="#TEST-02" style={{ color: 'var(--color-accent-blue)' }}>TEST-02</Link>:
              pending, not counted, and it cannot rescue this branch.</strong> The wide-binary boost comes from the
              same physics Cassini tests: the same &#x03BD;, the same QUMOND field equation, the same Milky Way external
              field. At the SPARC &#x03B3; the branch is already failed through TEST-25, so a Chae-type boost adds no
              second failure but rescues nothing. A confirmed Newtonian null would be a second failure, shared with
              MOND&apos;s simple &#x03BC;. Across the compander family the three data sets each pick a &#x03B3; (rough
              bracket, not pre-registered): a Chae-type &asymp;1.4&ndash;1.5&times; boost maps to &#x03B3; &asymp; 0.4&ndash;0.64 and a precise 1.1&ndash;1.2&times; to
              &#x03B3; &asymp; 0.8&ndash;2.7, but with a<sub>0</sub> taken from SPARC at each &#x03B3; Cassini fails at every &#x03B3; from 0.3 to 3
              (updated 2026-11-06; the earlier wording was &ldquo;Cassini-passing &#x03B3; &asymp; 1.5&ndash;2&rdquo;, which held a<sub>0</sub> fixed). Wide-binary boost &times; Cassini quadrupole is
              the live joint squeeze on MOND interpolating functions generally; a one-parameter family that ties the
              transition width to everything else is badly placed to escape it. (Until 2026-10-06 this line said a Chae-type boost &ldquo;leaves the branch standing with MOND&rdquo;;
              a researcher simulated-visitor persona caught it.)
            </li>
          </ul>
          <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>
            <strong>The density-keyed branch is a separate case.</strong> There TEST-02 is identically null, not
            &ldquo;below reach&rdquo;. The Gaia statistic &gamma;<sub>g</sub> is a ratio of wide to close binaries drawn
            from the same volume. Under the ambient-density keying the galaxy runs use, the boost 1/C is common to both
            bins and cancels, so &gamma;<sub>g,pred</sub> = 1 exactly, at every &#x03C1;<sub>crit</sub> and every
            &#x03B3;, floored or bare. No Gaia release can move that. <em>The ratio is null; the branch is not untested.</em> The
            boost itself does not cancel in absolute dynamics: at the archive&apos;s knee (&#x03C1;<sub>crit</sub> = 0.028&middot;V<sup>0.5</sup>, unfloored)
            it is 2.7&ndash;10.5 in g at the Sun (&#x03B3; = 2 to 0.489), which cancels against laboratory G (measured at the same density); what the vertical Oort data exclude is its change with height, &Sigma;(|z| &lt; 1.1&nbsp;kpc) &asymp; 900&ndash;1,800 against 68 &plusmn; 4 (estimate 2026-11-20; the ~3.5&times;10&#x2074; quoted here
            until 2026-11-13 came from the V&sup2; units slip, 0.029&middot;V&sup2;); at the knees where it is small it fails lunar
            laser ranging and SPARC (see this card&apos;s kill criterion). Added 2026-11-04 after a researcher persona read
            &ldquo;identically null&rdquo; as &ldquo;untestable&rdquo;. It turns into a live Gaia constraint only under
            enclosed/MRH keying (explorer finding <code>test02-is-not-below-reach-it-is-identically-null.md</code>).
            Neither branch changes the count, which stays at 6.
          </p>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Acronym key (used throughout the test cards below)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 5fr', gap: '0.25rem 1rem', color: 'var(--color-text-secondary)' }}>
            <strong><TermTooltip term="MOND">MOND</TermTooltip></strong><span>Modified Newtonian Dynamics — Milgrom&apos;s 1983 alternative to dark matter (gravity falls off more gently below a₀ ≈ 1.2×10⁻¹⁰ m/s²). The rival every test on this page is scored against.</span>
            <strong>RAR</strong><span>Radial Acceleration Relation — the tight empirical relation between the gravity galaxies actually exhibit (g_obs) and the gravity their visible matter predicts (g_bar) (McGaugh et al. 2016).</span>
            <strong>BTFR</strong><span>Baryonic Tully&ndash;Fisher Relation — baryonic mass scales as a power law of a galaxy&apos;s flat outer rotation velocity.</span>
            <strong>EFE</strong><span>External Field Effect — a MOND-specific prediction: a system&apos;s internal dynamics depend on the external gravitational field it sits in (no Newtonian analog).</span>
            <strong>DESI</strong><span>Dark Energy Spectroscopic Instrument — ongoing galaxy redshift survey (DR1/DR2 = data releases).</span>
            <strong>SPARC</strong><span>Spitzer Photometry and Accurate Rotation Curves — the 175-galaxy rotation-curve database most tests here run on.</span>
            <strong>DM</strong><span>Dark matter.</span>
          </div>
        </div>

        {/* Badge legend — requested by all four personas 2026-05-23 */}
        <details style={{ marginBottom: '1.5rem' }}>
          <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)', fontSize: '0.9rem' }}>
            Status badge definitions
          </summary>
          {/* Rendered from src/lib/statusLabels.ts (2026-10-22): this legend had its own 8 entries, including the retired
              MOND-shared and missing four of the nine badges. */}
          {(['mrh', 'descriptive'] as const).map(fam => (
            <div key={fam} style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <strong>{BADGE_FAMILIES[fam].name} badges</strong>{' '}
              <span style={{ color: 'var(--color-text-muted)' }}>({BADGE_FAMILIES[fam].gloss})</span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.25rem 1rem', marginTop: '0.3rem' }}>
                {BADGES.filter(b => b.family === fam).map(b => (
                  <Fragment key={b.name}><strong style={{ color: b.color }}>{b.name}</strong><span>{b.oneLiner}</span></Fragment>
                ))}
              </div>
            </div>
          ))}
          <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            <strong>States used on the cards below</strong>{' '}
            <span style={{ color: 'var(--color-text-muted)' }}>(not badges; one per card, next to the badge;{' '}
              <Link href="/glossary#test-card-states" style={{ color: 'var(--color-accent-blue)' }}>same list in the glossary</Link>)</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.25rem 1rem', marginTop: '0.3rem' }}>
              {CARD_STATES.map(c => (
                <Fragment key={c.name}><strong>{c.name}</strong><span>{c.oneLiner}</span></Fragment>
              ))}
            </div>
          </div>
          <details style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
            <summary style={{ cursor: 'pointer' }}>Retired labels (still met in older text; no longer assigned)</summary>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.25rem 1rem', marginTop: '0.3rem' }}>
              {RETIRED_LABELS.map(r => (
                <Fragment key={r.name}><strong>{r.name}</strong><span>{r.oneLiner}</span></Fragment>
              ))}
            </div>
          </details>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
            Full canonical definitions, one link per label family:{' '}
            <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>status badges</Link>{' '}
            &middot;{' '}
            <Link href="/honest-assessment#operational-states" style={{ color: 'var(--color-accent-blue)' }}>operational states</Link>{' '}
            ({OPERATIONAL_STATES.join(', ')}) &middot;{' '}
            <Link href="/honest-assessment#status-lifecycle-verbs" style={{ color: 'var(--color-accent-blue)' }}>status lifecycle verbs</Link>{' '}
            ({LIFECYCLE_VERBS.join(', ')}).
            <br />Two lists, one source: the card-state legend above is the set a card can carry ({CARD_STATES.length} entries); the operational-state list ({OPERATIONAL_STATES.length}) is the full set, including states that only a row&apos;s history uses. Both render from <code>src/lib/statusLabels.ts</code>.
            <br />A card carries at most one badge and one State; a parenthesis after the State names a substitute run&apos;s
            state or what it is shared with. A row&apos;s history can also carry lifecycle verbs. E.g. TEST-09 reads
            &ldquo;Failed, Kill Criterion Triggered&rdquo; (at B<sub>max</sub> = 1/&Omega;<sub>m</sub>; convention-dependent, see its card), and TEST-04a
            reads badge &ldquo;Untested&rdquo; (until 2026-11-19 &ldquo;Untested at the registered power&rdquo;, a tenth badge string), state &ldquo;Underpowered as registered&rdquo; (until 2026-10-24 its badge said Failed; this example lagged it until 2026-11-04). <strong>Read them in that order: badge (what the evidence
            says) &rarr; operational state (what happened to the test) &rarr; lifecycle verb (where the test now sits).</strong>
          </p>
          <details style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '0.3rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>{' '}
            (<em>the three-way split was added 2026-09-10:
            this line pointed only at the badge anchor, so a reader looking up &ldquo;Underpowered as registered,&rdquo;
            &ldquo;Demoted to Tier-2&rdquo; or &ldquo;Closed&rdquo; &mdash; all used on this page, none in the legend
            above &mdash; landed on a section that provably does not contain them</em>)
          </details>
        </details>

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>Public Data Sources</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', fontSize: '0.85rem' }}>
            <a href="http://astroweb.cwru.edu/SPARC/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>SPARC</a>
            <a href="https://gea.esac.esa.int/archive/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>Gaia DR3</a>
            <a href="https://www.sdss.org/dr17/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>SDSS DR17</a>
            <a href="http://egg.astro.cornell.edu/alfalfa/data/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>ALFALFA</a>
            <a href="https://www.desi.lbl.gov/the-desi-survey/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>DESI</a>
            <a href="https://www.des.ncsa.illinois.edu/releases" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>DES</a>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          {tests.map(t => (
            <div key={t.id} id={t.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '0.3rem' }}>{t.id}: {t.name}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center', fontSize: '0.78rem' }}>
                    {t.badge ? <ValidationBadge status={t.badge} label={t.badgeLabel} /> : <span style={{ color: 'var(--color-text-muted)' }}>No badge (withdrawn tests are never adjudicated)</span>}
                    <span style={{ color: 'var(--color-text-secondary)' }}>
                      <Link href="/honest-assessment#operational-states" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>State</Link>: {t.state}
                    </span>
                  </div>
                </div>
                <span style={{ color: '#10b981', fontFamily: 'monospace', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                  {t.cost} / {t.time}
                </span>
              </div>
              {t.current && (
                <div style={{ fontSize: '0.85rem', margin: '0.25rem 0 0.6rem', padding: '0.5rem 0.7rem', border: '1px solid var(--color-dark-border)', borderLeft: '3px solid #38bdf8', borderRadius: '4px', display: 'grid', gridTemplateColumns: 'minmax(7rem, 1fr) 5fr', gap: '0.25rem 0.75rem', color: 'var(--color-text-secondary)' }}>
                  <strong>Current claim</strong><span>{t.current.claim}</span>
                  <strong>Numbers</strong><span>{t.current.number}</span>
                  <strong>Reading used</strong><span>{t.current.reading}</span>
                </div>
              )}
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                <strong>Data:</strong> {t.data}
              </p>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                <strong>Prediction:</strong> {t.prediction}
              </p>
              <p style={{ color: '#ef4444', fontSize: '0.85rem' }}>
                <strong>Kill:</strong> {t.kill}
              </p>
              {t.scorecard && (
                <div style={{ fontSize: '0.8rem', marginTop: '0.4rem', padding: '0.45rem 0.6rem', border: '1px solid var(--color-dark-border)', borderRadius: '4px', display: 'grid', gridTemplateColumns: 'minmax(8rem, 1fr) 4fr', gap: '0.2rem 0.75rem', color: 'var(--color-text-secondary)' }}>
                  <strong>Prediction vs data</strong><span>{t.scorecard.separation}</span>
                  <strong>Registered criterion</strong><span>{t.scorecard.criterion}</span>
                  <strong>Power</strong><span>{t.scorecard.power}</span>
                </div>
              )}
              {t.sameRun && (
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginTop: '0.4rem', padding: '0.4rem 0.6rem', borderLeft: '3px solid #ef4444', background: 'rgba(239,68,68,0.05)', borderRadius: '4px' }}>
                  {t.sameRun.role === 'primary' ? (
                    <><strong>Primary card for the 2026-07-14 environment run (FAILED, counted once):</strong> {t.sameRun.text}</>
                  ) : (
                    <><strong>Killed by the same run, not a separate failure:</strong> {t.sameRun.text} The verdict is filed once, on{' '}
                    <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>TEST-03s</Link>.</>
                  )}
                </p>
              )}
              {t.preregistration && (
                <p style={{ color: '#f87171', fontSize: '0.8rem', marginTop: '0.4rem', padding: '0.4rem 0.6rem', background: 'rgba(239,68,68,0.08)', borderRadius: '4px', borderLeft: '3px solid #ef4444' }}>
                  <strong>Pre-registration status:</strong> {t.preregistration}
                </p>
              )}
              {t.alert && !t.current && (
                <p style={{ color: '#f59e0b', fontSize: '0.8rem', marginTop: '0.5rem', padding: '0.5rem', background: 'rgba(245,158,11,0.1)', borderRadius: '4px', borderLeft: '3px solid #f59e0b' }}>
                  <strong>⚠ Status note:</strong> {t.alert}
                </p>
              )}
              {t.alert && t.current && (
                <details style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#f59e0b', padding: '0.5rem', background: 'rgba(245,158,11,0.1)', borderRadius: '4px', borderLeft: '3px solid #f59e0b' }}>
                  <summary style={{ cursor: 'pointer' }}><strong>⚠ Full status note (record; the current claim is summarised at the top of this card)</strong></summary>
                  <p style={{ margin: '0.4rem 0 0' }}>{t.alert}</p>
                </details>
              )}
              {t.revisionNotes && t.revisionNotes.length > 0 && (
                <details style={{ marginTop: '0.4rem', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                  <summary style={{ cursor: 'pointer' }}>Revision notes, {t.revisionNotes.length} (history; not the current claim)</summary>
                  <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.1rem' }}>
                    {t.revisionNotes.map((n, i) => <li key={i} style={{ marginBottom: '0.3rem' }}>{n}</li>)}
                  </ul>
                </details>
              )}
              {t.fullCard && (
                <p style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
                  <Link href={t.fullCard.href} style={{ color: 'var(--color-accent-blue)' }}>
                    {t.fullCard.label} &rarr;
                  </Link>
                </p>
              )}
              {t.derivationHref && (
                <p style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
                  <Link href={t.derivationHref} style={{ color: 'var(--color-accent-blue)' }}>
                    Derivation status &rarr;
                  </Link>
                </p>
              )}
            </div>
          ))}
        </div>

        <h2>Recommended Start</h2>
        <div className="card" style={{ borderLeft: '3px solid #ef4444', marginBottom: '1rem', padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.05)' }}>
          <p style={{ color: 'var(--color-text-secondary)', margin: '0 0 0.5rem' }}>
            <strong style={{ color: '#ef4444' }}>RAR Transition Shape — CLOSED (2026-05-21):</strong>{' '}
            The only non-degenerate galaxy discriminating test between the Synchronism γ=2 compander and
            McGaugh&apos;s MOND interpolating function was executed on 2807 real SPARC points.
            γ=2 disfavoured at ΔBIC=+184 (Υ frozen; +46 with Υ free per law; with the 2,807 points treated as independent; scored by galaxy, 2026-09-29, the margin is ΔBIC ≈ +11, 1.6–2.2σ: disfavoured at the threshold, not decisive). Free-γ fit: γ≈0.49&nbsp;=&nbsp;MOND,
            RMS identical to McGaugh. There is no γ for which the compander is both distinct from MOND and
            consistent with SPARC. <strong>Galaxy tests that selected Synchronism over MOND: 0, by execution (2 discriminated; both selected MOND).</strong> &ldquo;Selected MOND&rdquo; means the MOND class with an unbounded boost; the particular simple &mu; that the free-&gamma; fit lands on is itself excluded by Cassini (TEST-25), so only MOND with a sharper return survives both.
            See <Link href="/galaxy-rotation" style={{ color: '#ef4444' }}>Galaxy Rotation: RAR Transition Shape</Link>{' '}
            and <Link href="/honest-assessment" style={{ color: '#ef4444' }}>Honest Assessment</Link>.
          </p>
        </div>
        <div className="card card-highlight" style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            <strong>TEST-04a: not Failed as registered (underpowered as registered) &mdash; it misses only on σ₈, disfavored 2.4σ (a GR-conditioned statistic); on the registered fσ₈(z=0.51) the prediction sits ~1.5σ below the data and the data exceed the 0.46 threshold by ~0.9σ, short of the demanded &gt;3σ; underpowered as registered; post-hoc, not counted as a refutation (corrected 2026-07-14, 2026-10-10). The adopted DR2 kill fires with under 1% probability if &Lambda;CDM is true (2026-09-21), and the predicted 0.418 rests on a mechanism withdrawn in the archive on 2026-08-11, so DR2 cannot test the current framework through this card (2026-10-12).</strong> TEST-04 was withdrawn.
            Tests 01, 03s and 05 are one environment run under three IDs. Count it as one test, filed on TEST-03s (all three were answered on SPARC; corrected 2026-09-14, see revision notes).
            TEST-02 (wide binaries, Gaia DR3) is not waiting on a test of ours &mdash; it is waiting on an external
            dispute (wording corrected 2026-09-08; see revision notes): whether Gaia DR3 wide binaries show a MOND-scale boost at ≲10⁻¹⁰ m/s² is a live argument
            between Chae (~1.4× boost; 1.60 in the 2026 36-system sample), Banik et al. (Newtonian at high significance, from the same data with
            different cuts) and later third parties, and it turns on how hidden third stars are modelled, not on
            any framework&apos;s prediction (2026 papers and the contaminant-fraction crux: <Link href="/wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>Wide Binaries</Link>). The 1.0–1.4× spread quoted in the card above is interpolating-function
            dependence (sharp 1.0, standard 1.07, simple 1.41), all <em>with</em> the Milky Way&apos;s external field
            included &mdash; the EFE-free figure is ~38%, not 18% (explorer correction 2026-09-06). No outcome selects
            this framework: a boost confirms MOND and kills the density-keyed law; a null confirms Newton.
          </p>
          <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            <strong>EFE gap — CLOSED (2026-06-03):</strong> TEST-01, TEST-02, and TEST-05 are all environment-dependent
            predictions. MOND&apos;s External Field Effect (Bekenstein &amp; Milgrom 1984; AQUAL/QUMOND) also predicts
            environment-dependent dynamics. The compander is now known to be MOND-equivalent at its best-fit γ.
            The MOND+EFE divergence was computed on 2026-06-03 (explorer finding):
            bounded-C(a) caps the boost at ~3.17×, while ~42% of SPARC RAR points require &gt;3.17×
            (maximum observed ~34×). RAR-fit quality and EFE distinctness trade off monotonically — no
            boost ceiling fits RAR AND stays EFE-distinct from MOND. This closes the EFE discriminator for every reading with a ceiling; the unbounded algebraic corner on the TEST-25 card is a separate reading.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            <strong>CORRECTED 2026-07-15 — the &ldquo;MOND-shared&rdquo; class is retired.</strong> Tests 09 and 10 were
            badged MOND-shared until executed (2026-07-14/15): both are discriminators the framework loses, and both
            lose to the same boost ceiling (B ≤ 3.17) quoted in the EFE-closure note above — TEST-09&apos;s kill fired at
            slope deviation 0.41 &gt; 0.3 at B<sub>max</sub> = 1/&Omega;<sub>m</sub> (on the point estimate: ~1σ above threshold under V_flat, robust under V_max; the three numbers are on its card; convention-dependent: it does not fire at the two baryon-budget ceilings in the 2026-09-18 sweep, so the convention-free result is B<sub>max</sub> &#8818; 5.3 excluded, and its place in the count of 6 is pending the project lead), and 69% of SPARC galaxies exceed TEST-10&apos;s 68.5% DM-fraction ceiling (under the 1&minus;&Omega;<sub>m</sub> convention; the convention-free form is B<sub>max</sub> &#8818; 7.5 excluded at 3&sigma; by one SPARC dwarf, &asymp; 5.7 after a 153-disc trials correction; the dwarf spheroidal Draco excludes caps up to about 11&ndash;23 at M/L = 4).
            TEST-05&apos;s tie dissolved on adjudication (environment levers differ by ~50×–5,000×; see its row).
            The 2026-05-13 &ldquo;0 currently discriminating tests&rdquo; analysis is thereby inverted for these three:
            they discriminate <em>by structure</em> — the framework&apos;s bounded boost and local coupling variable, its only
            two differences from MOND, each force disagreement on exactly these observables. What is true post-execution:
            <strong> 0 tests remain where the framework ties MOND; the executed ones it loses.</strong> TEST-02&apos;s
            density branch predicts an identically null ratio (γ<sub>g</sub> ≡ 1; see its card), not a small amplitude below reach.
            (Until 2026-10-23 this sentence said the amplitude was ~80× below Gaia DR3 single-bin reach, a knee-conditional figure.)
          </p>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem', marginTop: '0.4rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
              <li>Until 2026-09-14 the environment sentence said TEST-01, 03s and 05 ran &ldquo;on different samples&rdquo;.</li>
              <li>Until 2026-09-08 TEST-02 was described as &ldquo;pending&rdquo;, which read as if the site were waiting on its own run.</li>
            </ul>
          </details>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/tier-2-pilots" className="btn-primary">
            Tier 2: Pilot Experiments &rarr;
          </Link>
          <Link href="/test-catalog" className="btn-secondary">
            Back to Test Roadmap
          </Link>
        </div>
      </section>

      <ScriptsNote />
      <RelatedConcepts currentPath="/tier-1-existing" />
    </>
  );
}
