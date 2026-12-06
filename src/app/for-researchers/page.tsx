import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import ScriptsNote from '@/components/ScriptsNote';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { THIRD_PARTY_CLAIM_LABEL, BOUNDED_BOOST_JOINT } from '@/lib/ledger';

export const metadata: Metadata = {
  title: 'For Researchers: What\'s Citable',
  description: 'Six citable negative results extracted from the failure documentation: the local-density locality no-go, dim-4 LIV naturalness gap for absolute-time substrates, the B1 CHSH check (Bell illustrated; two nonlocal construction nulls), density-keyed unidentifiability (knee above the sampled density ⇒ interpolant unmeasurable), the globular-cluster exclusion window on density-keyed knees (L2-conditional, quoted as residuals), and the lunar-laser-ranging Ġ/G no-go for ambient-density-keyed G (the most transferable). Plus one DESI power calculation (mechanism withdrawn, not citable) and one open question about the audit instrument (A2ACW), which is not a citable null.',
};

export default function ForResearchers() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers" />
      <h1>For Researchers: What&apos;s Citable</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        {/* 2026-12-06: answer first, then the citable list as a table (graduate and researcher simulated-visitor personas: the "No" sat 279 words into a 10,000-word preamble). */}
        <div id="answer-first" style={{ margin: '0 0 1.25rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', margin: '0 0 0.6rem' }}>
            <strong>Is any prediction that differs from MOND or &Lambda;CDM still alive? No,</strong> within the tests and readings run so far
            (<a href="#still-alive" style={{ color: 'var(--color-accent-blue)' }}>scope</a>). What an outside researcher can reuse is six negative results and two measurements about AI-run science.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ borderCollapse: 'collapse', fontSize: '0.85rem', width: '100%' }}>
              <thead><tr><th style={{ textAlign: 'left', padding: '0.3rem 0.6rem 0.3rem 0' }}>Result</th><th style={{ textAlign: 'left', padding: '0.3rem 0' }}>In one line</th></tr></thead>
              <tbody>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}><a href="#locality-no-go" style={{ color: 'var(--color-accent-blue)' }}>1. Local-density no-go</a></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>Worked instance of Milgrom&apos;s non-locality obstruction; cite the original</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}><a href="#dim4-liv" style={{ color: 'var(--color-accent-blue)' }}>2. Dim-4 Lorentz violation on absolute-time grids</a></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>Loop corrections land 15&ndash;27 orders above bounds unless a protecting mechanism exists; worked instance of Collins et al. 2004</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}><a href="#chsh" style={{ color: 'var(--color-accent-blue)' }}>3. CHSH substrate check</a></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>S &le; 2 in every construction built (local arm 1.98); Bell&apos;s theorem illustrated</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}><a href="#unidentifiability" style={{ color: 'var(--color-accent-blue)' }}>4. Density-keyed unidentifiability</a></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>Below the knee C &asymp; &gamma;x, so &gamma; and the knee cannot be measured separately</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}><a href="#gc-window" style={{ color: 'var(--color-accent-blue)' }}>5. Globular-cluster window on density-keyed knees</a></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>Conditional (L2) null, quoted as slope residuals against Newton and MOND+EFE</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}><a href="#gdot-llr" style={{ color: 'var(--color-accent-blue)' }}>6. Lunar-ranging &#x0120;/G null for ambient-density-keyed G</a></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>68 of 74 density-keyed laws excluded at 1 pc smoothing (62 at 10 pc)</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}><Link href="/research-philosophy" style={{ color: 'var(--color-accent-blue)' }}>Methodology (not physics)</Link></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>Persona-loop catch rate on planted errors: 31/40 on full text, 9/40 through fetch summaries; and the A2ACW audit calibration</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', margin: '0.5rem 0 0' }}>
            Ranked by how new they are to an outside reader: #6 and the BBN G-ratio leg are new combinations of published inputs; #1 and #2 are worked instances of published no-gos.
          </p>
        </div>
        <h2 style={{ fontSize: '1.2rem', margin: '0 0 0.75rem' }}>The answer in full: what can still move, and which dynamics</h2>
        {/* Added 2026-11-18: a researcher persona assembled this from the four forward-data rows and asked for it first. */}
        <p id="can-only-lose" style={{ fontSize: '1rem', color: 'var(--color-text-primary)', margin: '0 0 0.9rem', fontWeight: 600 }}>
          No dataset on the horizon can confirm a novel prediction of this framework. Every release on file (Gaia DR4, out since 2 December 2026 with no wide-binary analysis yet;
          BIG-SPARC and DESI DR3, upcoming; RC100, already in) can only remove options or leave them standing (<a href="#forward-data" style={{ color: 'var(--color-accent-blue)' }}>table</a>).
          The one exception in kind is the grid&apos;s p&#x2074;/M<sub>Pl</sub>&sup2; dispersion term. It sits at the reach of
          ultra-high-energy cosmic-ray threshold bounds, and at the archive&apos;s one cell per tick it must depend on direction.
          But no update rule (stencil) is committed, so it predicts no number yet (<a href="#distinct-content" style={{ color: 'var(--color-accent-blue)' }}>register</a>), and it is a
          prediction only <em>conditional on</em> the same substrate escaping its dimension-4 problem: loop corrections on any absolute-time grid generate
          Lorentz violation 15&ndash;27 orders above bounds unless a protecting mechanism exists, and none has been exhibited (register row directly above it).
          What an outside researcher can use is in the <a href="#other-theories" style={{ color: 'var(--color-accent-blue)' }}>results about other people&apos;s theories</a> and the
          transferable negatives below. Ranked by how new they are to an outside reader: the lunar-ranging &#x0120;/G null (#6) and the BBN G-ratio leg
          (<Link href="/wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>Wide Binaries</Link>) are new combinations of published inputs; #1 and #2 are
          worked instances of published no-gos, so cite the originals. For the AI-for-science reader the newest results are methodological: the
          persona loop&apos;s measured catch rate on planted errors (31/40 on full text, 9/40 through fetch summaries) and the A2ACW calibration, both on{' '}
          <Link href="/research-philosophy" style={{ color: 'var(--color-accent-blue)' }}>Research Philosophy</Link>. The loop&apos;s false-positive rate
          (how often it &ldquo;corrects&rdquo; a true sentence) has not been measured (ordering added 2026-12-04).
        </p>
        <div id="still-alive" style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #ef4444', paddingLeft: '0.75rem', margin: '0 0 1rem', scrollMarginTop: '5rem' }}>
          <strong>Is any prediction that differs from MOND or &Lambda;CDM still alive?</strong> No, within the registered
          tests and the readings run so far. Every prediction that differed sits in a branch already excluded (the
          framework&apos;s density-keyed C<sub>&rho;</sub>: environment null, &Delta;BIC +2843 on SPARC read algebraically, lunar laser ranging;
          the Refracted Gravity class it belongs to is scoped separately, <Link href="/test-catalog#what-excluded-covers" style={{ color: 'var(--color-accent-blue)' }}>here</Link>;
          all distinct items in <a href="#distinct-content" style={{ color: 'var(--color-accent-blue)' }}>one register</a>), and every surviving
          branch is nested in its parent: the galaxy fit is MOND&apos;s simple interpolating function (at &#x03B3; &asymp; &frac12; under the L2 field equation; the action-derived L3 draws the same curve at &#x03B3; &asymp; 0.44), the dark-energy sector is
          &Lambda;CDM at &gamma; = &frac12; (or Cardassian/wCDM-degenerate off it). Scope: this covers the 26 numbered tests and the
          versions of the equation actually run; it does not cover two things nobody has built: a substrate that could pass Bell
          tests, and &ldquo;door #3&rdquo; (the archive names three routes to a distinct prediction: #1 galaxy profiles, closed; #2
          discreteness and Lorentz violation, see <a href="#dim4-liv" style={{ color: 'var(--color-accent-blue)' }}>below</a>; #3 slow drifts
          over time, a direction with no registered bet). 
          <details style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginTop: '0.4rem' }}>
            <summary style={{ cursor: 'pointer' }}>Detail: the action-derived (L3) dynamics and lunar ranging</summary>
            A gap that stayed open until 2026-10-19, density-keyed L3
          (striction) dynamics with the knee inside discs, is now closed by a rate rather than a rotation curve. Under
          the action the field equation is unchanged, so lunar laser ranging&apos;s Ġ/G = &minus;Ċ/C bound carries over
          exactly: 68 of 74 density-keyed laws are excluded at a 1 pc smoothing length (62 at 10 pc; the Sun&apos;s own mass is inside the smoothed density, and{' '}
          <a href="#llr-sun-in-kernel" style={{ color: 'var(--color-accent-blue)' }}>taking it out excludes more, not fewer</a>), the in-disc knees
          among them, and the survivors are &#x03B3; = 2 laws that are Newtonian to 10&#x207B;&#x2078; at the Sun. What L3 adds on top is a striction force sourced by the Sun&apos;s own gravitational
          self-energy, a repulsive &Lambda;-like term on the planets; it is redundant at pc smoothing and closes the
          small-smoothing hole for 21 of 32 &gamma; = 0.489 laws (explorer 2026-10-19, pre-registered{' '}
          <code>edb0108</code>). Elsewhere, L3 at the gradient keying is AQUAL with &#x03B3; relabelled to 0.44,
          indistinguishable from L2 on SPARC and lensing, and at the units-hybrid density knee (0.029&nbsp;V&sup2;, a slip) it
          equals L2 to &lt;&nbsp;0.1% (explorer 2026-10-13); at the archive&apos;s 0.028&middot;V<sup>0.5</sup>, where 45 of 122 discs cross the knee, the striction term is uncomputed. The ledger states the same as &ldquo;no registered test has a
          branch that moves the confirmed-novel count&rdquo;. (AQUAL: Bekenstein &amp; Milgrom&apos;s 1984 field-equation form of MOND;
            L2/L3: the two candidate field equations, see the glossary.)
          </details>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.4rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
              <li>2026-10-20: the in-disc L3 door moved from &ldquo;probably closed, not shown closed&rdquo; (10-19, while the
              striction force on the lunar orbit was uncomputed) to closed, after the explorer computed it. The striction
              term turned out to be sourced by the Sun&apos;s self-energy, not by Earth&apos;s field (4&times;10&#x207B;&sup1;&#x2070; of it).</li>
              <li>Until 2026-10-14 this clause said L3 had never been run on SPARC. The sentence was added 2026-10-13.</li>
            </ul>
          </details>
        </div>
        <div id="which-dynamics" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid var(--color-accent-violet)', paddingLeft: '0.75rem', margin: '0 0 1rem' }}>
          <strong>The open frame question: which dynamics?</strong> The archive writes a field equation,
          &nabla;&middot;[C&nabla;&Phi;] = 4&pi;G&rho;, but never says which force law goes with it. <strong>L2</strong> takes
          g = &minus;&nabla;&Phi; and has no action; composite bodies then violate Newton&apos;s third law (globular clusters
          feel &asymp;&nbsp;0.63 of the Galactic field). <strong>L3</strong> derives the force from the action and adds a
          striction term; with a smoothing length, that term is sourced by every star&apos;s binding energy. Where the two have
          both been run they mostly agree; they disagree on the globular-cluster window, on the planets (the striction term)
          and wherever a density knee sits inside a disc. Formally the choice is the project lead&apos;s, but physics already weighs on it.
          Under L2 the net force on an isolated, lopsided body is &minus;(1/8&pi;G)&int;|&nabla;&Phi;|&sup2;&nabla;C&nbsp;d&sup3;x &ne; 0, so the body pushes
          itself and momentum is not conserved. That defect is why Bekenstein &amp; Milgrom (1984) rebuilt MOND from a Lagrangian (AQUAL). Refracted
          Gravity as published uses the same L2 form and carries the same defect. <strong>Reading default since 2026-12-04:</strong> the site
          treats L3 as the candidate dynamics and reports L2 results as a diagnostic, labelled. The project lead has not ruled. Under L3 the registered
          globular-cluster point is excluded once the Galactic field enters L3&apos;s |&nabla;&Phi;|&sup2; term (the field exceeds the cluster&apos;s own at the
          knee in 28 of 28 clusters): on the registered Wilson profile every cluster fits worse than Newton, &Sigma;&chi;&sup2; 435,974 against 358 (explorer
          2026-12-05, PREREG <code>4c8395c</code>; the registered bootstrap z = 2.96 misses its threshold of 3 by letter, a statistic that falls as the effect grows; the earlier
          isolated-cluster runs, 1.9&sigma; hard-edged and 3.6&sigma; King post hoc, are superseded),{' '}
          <a href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>details</a>). So the last cell the site calls open is open only on the
          non-conservative reading, and closed on the other (the self-force identity is in the 2026-09-17 ledger block). Until the project lead rules,
          &ldquo;C(&rho;)&rdquo; names a family of interpolating functions with two candidate dynamics, not a theory with one
          set of predictions. Which one, if either, the framework means is the next research question, ahead of any new
          test. (Box added 2026-10-20 at a researcher simulated-visitor persona&apos;s request; the statement was previously
          only in an open-items list on{' '}
          <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.)
        </div>
        <div id="dynamics-per-branch" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0 0 1rem', scrollMarginTop: '5rem', overflowX: 'auto' }}>
          <strong>Which equation of motion each verdict used.</strong> Different tests evaluated &ldquo;the framework&rdquo; under
          different dynamics. No verdict below changes, but each is a statement about one row, not about the others.
         
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem', fontSize: '0.8rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--color-dark-border)' }}>
                <th style={{ padding: '0.3rem' }}>Branch</th>
                <th style={{ padding: '0.3rem' }}>Equation of motion</th>
                <th style={{ padding: '0.3rem' }}>External-field effect?</th>
                <th style={{ padding: '0.3rem' }}>Solar-System observable</th>
                <th style={{ padding: '0.3rem' }}>Verdict and where it was run</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                <td style={{ padding: '0.3rem' }}>Acceleration-keyed, algebraic</td>
                <td style={{ padding: '0.3rem' }}>g<sub>obs</sub> = g<sub>bar</sub>/C, C evaluated at g<sub>bar</sub></td>
                <td style={{ padding: '0.3rem' }}>None (the law is local in g)</td>
                <td style={{ padding: '0.3rem' }}>Direct Newtonian-return tail: planetary perihelia (EPM2011)</td>
                <td style={{ padding: '0.3rem' }}>Galaxy fits, TEST-09, TEST-10, the &gamma;&nbsp;=&nbsp;2 pin. Is MOND&apos;s simple &mu; at &gamma;&nbsp;=&nbsp;&frac12;. Perihelia exclude the compander C<sub>g</sub> at &gamma; &lt; 0.87 at 3&sigma; with SPARC&apos;s a<sub>0</sub>, and exclude C<sub>a</sub> (the function TEST-09/10 ran on) outright: every planet, by 4&ndash;7 orders of magnitude (<a href="#c-a-planets" style={{ color: 'var(--color-accent-violet)' }}>below</a>); a corner at &gamma; &asymp; 0.87&ndash;0.95, read on each system&apos;s internal acceleration, survives galaxy-level SPARC (~1.2&sigma;) and is disfavoured ~3&sigma; by globular clusters, conditional on the mass model; it is not a defined model until a rule says which bodies form the system. The one rule in print is Milgrom&apos;s 2011 frequency-by-frequency modified inertia (arXiv:1111.1611 &sect;3.1; exact for circular orbits), which he set aside as observationally excluded; under it this row&apos;s equation of motion is MOND as modified inertia with a &gamma;, and nearby open clusters (internal acceleration far below a<sub>0</sub> inside a Galactic field above it) test it: binary-cleaned dispersions sit near Newton, uncleaned ones on the no-EFE line. The kill fixed in advance was z &ge; 3 in two of three clusters on the largest published &sigma;, binaries included, and it was not met (PREREG a1b3be0, explorer 2026-11-11). The DR4 key&apos;s per-cluster rule uses binary-cleaned values, with its 0.65 line chosen after the pre-DR4 values were seen. Four of six clusters sit below that line, including the Hyades at 0.30 of the prediction, 3.3&sigma; below it (explorer 2026-11-12). So the verdict depends on whether binaries are removed, and only the cleaned reading counts against the corner.</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                <td style={{ padding: '0.3rem' }}>Acceleration-keyed, modified Poisson</td>
                <td style={{ padding: '0.3rem' }}>QUMOND: &nabla;&sup2;&Phi; = &nabla;&middot;[&nu;(|&nabla;&Phi;<sub>N</sub>|/a<sub>0</sub>)&nabla;&Phi;<sub>N</sub>], &nu; from C</td>
                <td style={{ padding: '0.3rem' }}>Yes, MOND&apos;s</td>
                <td style={{ padding: '0.3rem' }}>Cassini quadrupole Q<sub>2</sub>, set near 7,000&nbsp;AU</td>
                <td style={{ padding: '0.3rem' }}>TEST-25 and wide binaries (TEST-02 / Gaia DR4). Calibrated against Desmond, Hees &amp; Famaey 2024 and Park et al. 2026 (explorer 2026-11-28), Cassini fails it at 11&ndash;14&sigma; with bulges kept and, on the most lenient footing (bulges removed, M/L centre free), at 7&sigma; for &gamma; = 2, 5.5&sigma; for &gamma; = 3, with a floor of 2.2&sigma; only as &gamma; &rarr; &infin;; MOND&apos;s sharper &delta;-family members pass (&delta; = 3 at 1.3&sigma;). Perihelia exclude it at &gamma; &lt; 0.87 whatever the M/L (|z| &asymp; 10<sup>5</sup> at the RAR fit &gamma; = 0.489; explorer 2026-11-29). Heavier discs do not help: with the M/L centre held at up to 3, &gamma; = 2 stays at 5.0&sigma; and &gamma; = 3 at 3.8&sigma; (explorer 2026-11-30). (Until 2026-11-30 this cell gave 14.5&ndash;19&sigma; with M/L pinned and a pass at &Upsilon;<sub>d</sub> &asymp; 1.2&ndash;1.4, from a likelihood without distance or inclination nuisances.)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                <td style={{ padding: '0.3rem' }}>Density-keyed, L2</td>
                <td style={{ padding: '0.3rem' }}>&nabla;&middot;[C(&rho;)&nabla;&Phi;] = 4&pi;G&rho;, g = &minus;&nabla;&Phi;</td>
                <td style={{ padding: '0.3rem' }}>Zero for uniform C; refracted where &nabla;C &ne; 0</td>
                <td style={{ padding: '0.3rem' }}>GM&#x2609; from different planets; lunar laser ranging &#x0120;/G</td>
                <td style={{ padding: '0.3rem' }}>The &ldquo;only structurally discriminating&rdquo; branch (no MOND-type EFE). Excluded on SPARC: &Delta;BIC +2843 read algebraically (galaxy bootstrap [2178, 3590]), and on the field equation itself &chi;&sup2;/N 211&ndash;470 at the archive calibrations and &ge; 68 at the best grid point, against MOND&apos;s 21.25 (first-order script, Ω<sub>m</sub> floor; explorer 2026-11-29). Excluded by LLR: 68/74 floored grid laws at a 1&nbsp;pc smoothing length, and 29/32 unfloored (the landing equation; pre-registered, explorer 2026-11-29). See items 4&ndash;6 below.</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                <td style={{ padding: '0.3rem' }}>Density-keyed, L3</td>
                <td style={{ padding: '0.3rem' }}>Same field equation; force from the action, with a striction term</td>
                <td style={{ padding: '0.3rem' }}>As L2, plus striction from self-energy</td>
                <td style={{ padding: '0.3rem' }}>Planetary perihelia (a repulsive, &Lambda;-like term); LLR</td>
                <td style={{ padding: '0.3rem' }}>Globular-cluster registered point excluded under L3 (2026-10-08; floored C<sub>f</sub>); the LLR exclusion carries over unchanged. On SPARC (floored, first order): &chi;&sup2;/N &ge; 86 at the best grid point and 249 at the archive calibrations, against MOND&apos;s 21 (explorer 2026-11-29; until then this cell read &ldquo;never run on SPARC&rdquo;).</td>
              </tr>
              <tr style={{ verticalAlign: 'top' }}>
                <td style={{ padding: '0.3rem' }}>Cosmology, mean density</td>
                <td style={{ padding: '0.3rem' }}>H&sup2; = 8&pi;G&rho;<sub>m</sub>/(3C(&rho;<sub>m</sub>)) (Cardassian class)</td>
                <td style={{ padding: '0.3rem' }}>Not applicable</td>
                <td style={{ padding: '0.3rem' }}>&#x0120;/G if the cosmic G/C also governs local dynamics</td>
                <td style={{ padding: '0.3rem' }}>Is &Lambda;CDM at &gamma;&nbsp;=&nbsp;&frac12;. The modified-G reading fails LLR by &ge;&nbsp;527&times;; only the fluid reading (gravity unmodified) survives.</td>
              </tr>
            </tbody>
          </table>
          <p style={{ marginTop: '0.4rem' }}>Two consequences. Cassini&apos;s Q<sub>2</sub> is an external-field observable, so it tests the second row, not the first. The perihelion tail tests both acceleration-keyed rows: for a point-mass Sun QUMOND gives g = &nu;(g<sub>N</sub>/a<sub>0</sub>)g<sub>N</sub> at the planets, the same as the algebraic reading, so both are excluded at &gamma; &lt; 0.87 (explorer 2026-11-29; until then this said the perihelion tail tests the first row only). And &ldquo;&rho;&rdquo; means mass density in rows 3&ndash;5; the ontology pages&apos; broader &ldquo;Presence&rdquo; reading has no equation of motion of its own.</p>
        </div>
        <h2 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.75rem' }}>What differs from MOND, &Lambda;CDM or standard QM, and what a referee asks</h2>
        <div id="distinct-content" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #f59e0b', paddingLeft: '0.75rem', margin: '0 0 1rem', scrollMarginTop: '5rem' }}>
          <strong>Distinct-content register: everything on this site that differs from MOND, &Lambda;CDM or standard QM, in one place.</strong>{' '}
          Until 2026-10-22 these items sat on four pages under four framings, and this page named only one of them (a researcher
          simulated-visitor persona). None is a confirmed prediction; most are already excluded or are someone else&apos;s.
          <div style={{ overflowX: 'auto', marginTop: '0.5rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-dark-border)', textAlign: 'left' }}>
                  <th style={{ padding: '0.3rem' }}>Item</th><th style={{ padding: '0.3rem' }}>Branch</th><th style={{ padding: '0.3rem' }}>Status</th><th style={{ padding: '0.3rem' }}>Prior art</th><th style={{ padding: '0.3rem' }}>Cheapest test</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={{ padding: '0.3rem' }}>Dim-4 Lorentz violation (species-dependent limiting speed)</td><td style={{ padding: '0.3rem' }}>Absolute-time substrate</td><td style={{ padding: '0.3rem' }}>Audited-Negative: one-loop natural value ~&alpha;/&pi; &asymp; 2&times;10&#x207B;&sup3;, 15&ndash;27 orders above bounds; custodial mechanism owed (<a href="#dim4-liv" style={{ color: 'var(--color-accent-blue)' }}>&sect;2</a>)</td><td style={{ padding: '0.3rem' }}>Collins et al. 2004</td><td style={{ padding: '0.3rem' }}>Already bounded (clock comparisons, cavities); time-of-flight cannot see it</td></tr>
                <tr><td style={{ padding: '0.3rem' }}>Dim &ge; 5 dispersion (quadratic only)</td><td style={{ padding: '0.3rem' }}>Discrete grid</td><td style={{ padding: '0.3rem' }}>At reach by threshold kinematics; untested as a self-consistent calculation. The grid&apos;s dispersion is even in k, so it has no linear (n = 1) term, the one GRB and LHAASO time-of-flight data bound at E<sub>QG,1</sub> &gt; 10 E<sub>Pl</sub>, and by time-of-flight its quadratic term sits ~10&#x2077; below reach in energy scale (~10&sup1;&#x2074;&ndash;10&sup1;&#x2075; in &#x03B7;). <strong>Threshold bounds reach it.</strong> The grid&apos;s own coefficient is |&#x03B7;| &asymp; 0.03&ndash;0.14 in E&sup2; = p&sup2; + m&sup2; + &#x03B7;p&#x2074;/M<sub>Pl</sub>&sup2; (by stencil, direction and species; <strong>convention:</strong> cell size h = 1/M<sub>Pl</sub> with the unreduced M<sub>Pl</sub> = 1.22&times;10&sup1;&#x2079; GeV, and &#x03B7; scales as (h&middot;M<sub>Pl</sub>)&sup2;, so a cell at the reduced Planck length would multiply &#x03B7; by 8&#x03C0; &asymp; 25; since the verdicts below sit at factor-of-two precision, the cell size is itself a parameter, and with it free every bound is a lower limit on the spacing rather than a test); the composition-agnostic Auger 2022 hadron bound sits right there (&#x03B7; &lt; 0.15, superluminal only). Its photon bound (&#x03B7; &#x2273; &minus;0.015) holds for photon-only Lorentz violation; with one coefficient shared by photons and e&plusmn;, the pair-production threshold moves to asymmetric splits, and the translated bound is |&#x03B7;| &#x2272; 0.04&ndash;40 depending on which photon energy drives Auger&apos;s limit, so it reaches the grid only if that energy is &#x2273; 10&sup2;&#x2070; eV (explorer 2026-11-26, one AI session; this corrects its own 11-22 translation, which assumed symmetric splits). Pure-proton composition bounds (Maccione et al. 2009; Galaverni &amp; Sigl 2008) exclude it by 1.5&ndash;5 orders, but every excluding bound holds one sector Lorentz-invariant, and a universal subluminal grid also switches off the cosmogenic photons the photon bounds assume. A universal coefficient does <em>not</em> cancel in reactions (only an n = 0 term does), and the sign is not &ldquo;subluminal for every field&rdquo;: it depends on how time is discretised and on each species&apos; stencil (until 2026-11-24 this cell said both). Explorer 2026-11-22 (pre-registered, one AI session, not externally reviewed); the self-consistent UHECR propagation with every species on its own stencil is unrun.
                  <span id="grid-anisotropy" style={{ display: 'block', marginTop: '0.3rem', scrollMarginTop: '5rem' }}><strong>Direction dependence (2026-11-26).</strong> A cubic grid need not give one &#x03B7; for every direction. For a scalar field with leapfrog time steps and any symmetric 27-point stencil, &#x03B7;(n&#x0302;) = &#x03B7;<sub>0</sub> + &#x03B7;<sub>4</sub>(&Sigma;n<sub>i</sub>&#x2074; &minus; 3/5), a cubic (&#x2113; = 4) pattern fixed in the grid&apos;s frame. Three results:
                  (i) the face-neighbour stencil gives &#x03B7; = &minus;1/18 along an axis and 0 along a body diagonal at its stability limit;
                  (ii) the direction dependence can be removed by a stencil choice, but then &#x03B7; = (&lambda;&sup2; &minus; 1)/12 &lt; 0 for every such stencil (&lambda; = c&middot;tick/spacing), and none of them is stable above &lambda; = &radic;3/2;
                  (iii) at FUNDAMENTALS&apos; one cell per tick (&lambda; = 1), the 651 stable stencils found all depend on direction, with an axis-to-diagonal spread of at least 0.028.
                  So within this class the p&#x2074; term cannot be made zero, and on the archive&apos;s own tick it cannot be made isotropic. Isotropic quantum-gravity dispersion does not have this pattern. Against the anisotropic d&nbsp;=&nbsp;6 bounds it was checked on 2026-11-26 (explorer, pre-registered, one AI session): about 15 orders below the strongest d&nbsp;=&nbsp;6 photon bound (time-of-flight, LHAASO GRB 221009A). A staggered lattice Maxwell field with transverse-averaged differences has the same pattern, is stable at one cell per tick, and does not split polarisations, so the birefringent d&nbsp;=&nbsp;6 bounds do not apply. Along the six grid axes these &lambda; = 1 stencils are luminal to all orders. The run had predictions written before it ran, and 4 of 5 held; the miss was a stencil with no p&#x2074; term at all, and none exists. Scalar field only. It is not an external review. Separately, one cell per tick is unstable for the face-neighbour stencil (79% of modes grow). The script is <code>maintainer/scripts/grid_dispersion_anisotropy_by_stencil.py</code> in the site repository.</span></td><td style={{ padding: '0.3rem' }}>Isotropic modified dispersion has loop-quantum-gravity precedents (Gambini &amp; Pullin 1999, gr-qc/9809038, photons at linear order; contested). Causal sets are the counter-example: discreteness <em>without</em> Lorentz violation (Bombelli, Henson &amp; Sorkin 2009, gr-qc/0605006). The cubic &#x2113; = 4 pattern belongs to the anisotropic dimension-6 coefficients of the Standard-Model Extension (Kosteleck&yacute; &amp; Mewes 2009, arXiv:0905.0031)</td><td style={{ padding: '0.3rem' }}>None for a scalar or photon stencil: time-of-flight is ~10&sup1;&#x2075; short, birefringence is zero, the photon threshold bound weakens under a shared coefficient, and arrival directions add nothing the spectrum does not. The fermion stencil is the one with data: a continuous-time Wilson neutrino is superluminal off the axes, and the single KM3-230213A event excludes 53% of grid orientations for that Wilson stencil (through pair emission); about five events at &#x2265; 200 PeV would close it. A staggered-fermion neutrino is subluminal everywhere and untouched. So the commitment that would make this a bet that can lose is the fermion action (explorer 2026-11-26)</td></tr>
                <tr><td style={{ padding: '0.3rem' }}>External-field refraction (&nabla;ln C)</td><td style={{ padding: '0.3rem' }}>Density-keyed field equation</td><td style={{ padding: '0.3rem' }}>Framework&apos;s permittivity excluded; for RG it is order unity and dipolar in satellites (<Link href="/test-catalog#what-excluded-covers" style={{ color: 'var(--color-accent-blue)' }}>scope</Link>)</td><td style={{ padding: '0.3rem' }}>Refracted Gravity (Matsakos &amp; Diaferio 2016)</td><td style={{ padding: '0.3rem' }}>Host-aligned m&nbsp;=&nbsp;1 lopsidedness of Milky Way satellites (unrun; would score for RG)</td></tr>
                <tr><td style={{ padding: '0.3rem' }}>Ambient density at fixed g<sub>ext</sub></td><td style={{ padding: '0.3rem' }}>Density-keyed</td><td style={{ padding: '0.3rem' }}>Branch excluded; lever capped by a tidal identity, signal/systematics &asymp; 4&times;10&#x207B;&sup3;</td><td style={{ padding: '0.3rem' }}>&mdash;</td><td style={{ padding: '0.3rem' }}>None useful (systematics-limited)</td></tr>
                <tr><td style={{ padding: '0.3rem' }}>Scan period T<sub>scan</sub> &ge; 1.6&ndash;9.4 &micro;s, drawn per particle</td><td style={{ padding: '0.3rem' }}>Measurement as synchronization</td><td style={{ padding: '0.3rem' }}>Audited-Negative: closed from both sides by one experiment. Fast scans fail g&sup2;(0); slow scans (and the R0 escape) fail single-photon interference (<Link href="/two-reframes#t-scan-interference" style={{ color: 'var(--color-accent-blue)' }}>Two Reframes</Link>)</td><td style={{ padding: '0.3rem' }}>Grangier, Roger &amp; Aspect 1986 (both halves: g&sup2;(0) and Mach&ndash;Zehnder fringes)</td><td style={{ padding: '0.3rem' }}>None left. A new scan rule would need a definite relative phase between modes, which is the quantum amplitude under another name</td></tr>
                <tr><td style={{ padding: '0.3rem' }}>Dark-energy sign lock, sign(w&#x2080;+1) = sign(w<sub>a</sub>)</td><td style={{ padding: '0.3rem' }}>Substituted Friedmann (superset of &Lambda;CDM)</td><td style={{ padding: '0.3rem' }}>Reparametrization: its kill is &Lambda;CDM&apos;s and its win is wCDM&apos;s (<Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>)</td><td style={{ padding: '0.3rem' }}>Cardassian (Freese &amp; Lewis 2002); freezing class (Caldwell &amp; Linder 2005)</td><td style={{ padding: '0.3rem' }}>DESI DR3; cannot single out the framework</td></tr>
                <tr><td style={{ padding: '0.3rem' }}>Joint galaxy + cosmology content (one &gamma; in both sectors)</td><td style={{ padding: '0.3rem' }}>Cross-sector</td><td style={{ padding: '0.3rem' }}>None, or already excluded. The galaxy &gamma; is fitted on acceleration (C<sub>g</sub>), the cosmology &gamma; on mean density (C<sub>&rho;</sub>), so &ldquo;one &gamma;&rdquo; mixes variables, and &gamma; = 2/&radic;N<sub>corr</sub> makes &gamma; system-dependent anyway. Read as one parameter, the local-fluid P(k) pin forces &gamma; = &frac12;, the galaxy law becomes MOND&apos;s simple &mu; exactly, and TEST-25&apos;s Cassini bound already excludes that function</td><td style={{ padding: '0.3rem' }}>&mdash;</td><td style={{ padding: '0.3rem' }}>None: no outcome is framework-specific</td></tr>
                <tr><td style={{ padding: '0.3rem' }}>Non-monogamous entanglement (dimension form)</td><td style={{ padding: '0.3rem' }}>Bell sector</td><td style={{ padding: '0.3rem' }}>Gated: needs a construction that exceeds S&nbsp;=&nbsp;2 first, and none exists (<a href="#chsh" style={{ color: 'var(--color-accent-blue)' }}>&sect;CHSH</a>)</td><td style={{ padding: '0.3rem' }}>&mdash;</td><td style={{ padding: '0.3rem' }}>None until the construction exists</td></tr>
                <tr><td style={{ padding: '0.3rem' }}>Intrinsic decoherence &prop; Dk&sup2; (door #3)</td><td style={{ padding: '0.3rem' }}>Dissipative substrate</td><td style={{ padding: '0.3rem' }}>A direction, not a registered bet; gated because the dissipative substrate cannot host matter. The diffusion is in <em>position</em> (a random displacement), not momentum, so the CSL (&lambda;, r<sub>C</sub>) exclusion plane does not apply to it; the binding bound is nuclear stability (Borexino &sup1;&sup1;C): D/D<sub>Pl</sub> &lt; 4&times;10<sup>&minus;39</sup> (explorer 2026-10-26)</td><td style={{ padding: '0.3rem' }}>Collapse-model class; the correlated-noise variant is Amelino-Camelia 1999 (Nature 398, 216), excluded with Caltech 40 m data</td><td style={{ padding: '0.3rem' }}>None winnable: with a correlation length &#x2113;, nuclei exclude &#x2113; &lt; 17 km and aLIGO &#x2113; &lt; 3&times;10<sup>7</sup> m at the natural D; the survivor is a global translation</td></tr>
                              <tr><td style={{ padding: '0.3rem' }}>The ontology itself: a deterministic discrete substrate in which observers are patterns</td><td style={{ padding: '0.3rem' }}>Substrate ontology (SPINE&apos;s &ldquo;one move&rdquo;)</td><td style={{ padding: '0.3rem' }}>Untested as physics; the nearest-neighbour version is excluded by Bell experiments (<Link href="/#bell-and-clock" style={{ color: 'var(--color-accent-blue)' }}>landing Bell row</Link>), leaving superdeterminism or a global update. For superdeterminism, a cosmic Bell test with settings taken from quasar light pushes any mechanism that correlates the settings back to at least about 7.8 billion years ago (Rauch et al. 2018, PRL 121, 080403; abstract read 2026-12-01)</td><td style={{ padding: '0.3rem' }}>&apos;t Hooft, <em>The Cellular Automaton Interpretation of Quantum Mechanics</em> (Springer 2016; arXiv:1405.1548): the same ontology, past Bell by superdeterminism. Not cited in the research archive before 2026-11-25. Wolfram-model work on observers inside the computation not checked.
                  <span id="cai-differences" style={{ display: 'block', marginTop: '0.3rem', scrollMarginTop: '5rem' }}><strong>How it differs (explorer 2026-11-25, pre-registered).</strong> In two places, and both cost the framework.
                  (1) <em>Dynamics.</em> CAI requires the update to be a permutation, so no information is lost. The stated diffusion rule (FUNDAMENTALS &sect;1/&sect;3) loses it: &Sigma;I&sup2; never increases, so its only repeating states are fixed points, plus a two-step checkerboard at the stability edge. In CAI&apos;s terms that gives no quantum dynamics at all; Stage&nbsp;1&apos;s &ldquo;0 of 24 oscillate&rdquo; is a theorem. Measurement as phase-locking also loses information (about 7 bits per lock). So it is either fundamental and irreversible, outside CAI, or decoherence, which is where standard QM and CAI already put measurement. Only the working substrate (the focusing Klein&ndash;Gordon lattice) is in CAI&apos;s class. It runs as an exact reversible integer automaton, but its particles survive only at &ge; 2&sup1;&sup2;&ndash;2&sup1;&#x2074; levels per cell (they die at 2&#x2078;&ndash;2&sup1;&sup1;).
                  (2) <em>Particles.</em> CAI&apos;s particles are templates, so single-particle interference comes for free. SPINE&apos;s are ontic lumps, which &apos;t Hooft calls &ldquo;hopeless&rdquo; (&sect;5.7.6). A lump would have to produce interference by its own dynamics. Doing it through its own tail is excluded: for Rb-87 fringes across 54&nbsp;cm (Kovachy et al. 2015), the binding would have to be &lt;&nbsp;10&#x207B;&sup3;&#x2074; of mc&sup2;. What remains needs a guiding background field (the walking-droplet class).
                  On the branch with quantum dynamics and particles as templates, the move is CAI with a specific lattice rule. That branch also inherits CAI&apos;s open problems: Hamiltonian positivity, Lorentz invariance and the Standard Model.</span></td><td style={{ padding: '0.3rem' }}>Owed: a breather sent at a double slit wider than its tail on the focusing lattice, with and without a thermal background (explorer stake: no fringes at the de Broglie spacing either way). Fringes with background only would be the first dynamical result the pattern ontology has and CAI lacks</td></tr>
</tbody>
            </table>
          </div>
          The galaxy-sector form of this is stated above: no galaxy-scale prediction that differs from MOND exists on a surviving
          branch of <em>this framework</em>. (The external-field-free corner, γ&nbsp;≈&nbsp;0.87–0.95, is not a defined model until a rule says which acceleration enters C; read on a system&apos;s internal acceleration it differs from MOND-with-EFE only
          the way MOND without its external field does; globular clusters disfavour it at about 3σ, conditional on the mass model, and its trend is wrong at both ends of Chae 2023&apos;s two published wide-binary points (<Link href="/wide-binaries#efe-free-corner" style={{ color: 'var(--color-accent-blue)' }}>Wide Binaries</Link>),
          <Link href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}> GC table</Link>.)
          The one live distinct thread nearby, refraction, belongs to Refracted Gravity.
        </div>
        <div id="relativistic-gaps" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #ef4444', paddingLeft: '0.75rem', margin: '0 0 1rem' }}>
          <strong>What a gravity referee asks first, and what is missing.</strong> (Added 2026-10-21 at a researcher
          simulated-visitor persona&apos;s request; each item was already stated somewhere on the site, never in one place.)
          <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
            <li><strong>Covariant action:</strong> none for the galaxy sector. L3&apos;s action is non-relativistic. The two minimal covariant
              completions of the dark-energy equation fail the DESI + CMB + supernova fit (one gives exactly Einstein&ndash;de Sitter, the
              Brans&ndash;Dicke-pinned one gives &Delta;&chi;&sup2; &ge; +79). The dark-energy sector fits only in its non-covariant form, where it is
              &Lambda;CDM.</li>
            <li><strong>Speed of gravitational waves:</strong> not derived. GW170817 bounds |c<sub>T</sub>/c &minus; 1| below ~10&#x207B;&sup1;&#x2075;.
              The one radiative model on file (scalar inflow) is refuted for having no spin-2 waves. Whether a Brans&ndash;Dicke-type completion
              stays luminal, as conformally coupled scalar&ndash;tensor theories do, has not been checked here.</li>
            <li><strong>CMB:</strong> not computed. The dark-energy equation belongs to the Cardassian class, whose perturbed versions over-produce
              the late ISW effect except near &Lambda;CDM (Koivisto, Kurki-Suonio &amp; Ravndal 2005; imported, not re-run).</li>
            <li><strong>Lensing:</strong> no light-deflection rule exists. The only lensing data used is the KiDS weak-lensing RAR (Brouwer et
              al. 2021) as a boost-ceiling test. No cluster strong-lensing comparison has been made.</li>
          </ul>
          Without an action, &ldquo;does it pass GW170817 or the CMB?&rdquo; is not yet a well-posed question for this framework, and the
          site counts none of these as passed.
        </div>
        <div style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.35)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>
          <strong>The program in three sentences.</strong> (1) <em>Claim:</em> the framework&apos;s tanh-log equation, fitted
          freely, goes to the one dial setting (&#x03B3; = &frac12;) where it turns into somebody else&apos;s formula: Milgrom&apos;s
          simple MOND interpolating function for galaxies, and a cosmological constant (&#x039B;) for dark energy.
          (2) <em>Caveat, before the numbers:</em> <strong>what follows is a deflation, not a concordance.</strong> The two
          numbers below are the same point of one function family in different variables, not one parameter measured twice;
          both standard models sit at &#x03B3; = &frac12; by construction, so the agreement had no power to fail (order
          swapped 2026-10-10: a graduate-physics persona skimming the numbers read concordance before reaching this sentence).
          (3) <em>Numbers:</em> &#x03B3; = 0.489 on SPARC rotation curves (acceleration-keyed; &Upsilon; frozen at 0.5,
          points unweighted &mdash; with mass-to-light, distance and inclination marginalized per galaxy the fit moves to
          0.6 [0.43, 0.95]), and 0.487 (+0.024/&minus;0.021) on DESI DR2 + CMB + supernovae (density-keyed, mean density).
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.4rem' }}>
            <summary style={{ cursor: 'pointer' }}>The algebra and the error bars</summary>
            &#x03B3; = &frac12; is the one value at which (1+x)<sup>2&#x03B3;</sup> is linear, so C = x/(x+2) (Milgrom&apos;s simple
            &#x03BC; at x/2) and &#x03C1;<sub>DE</sub> = 2&#x03C1;<sub>crit</sub> (exactly &#x039B;). On the local-density fluid reading
            of the cosmology, P(k) pins &#x03B3; to &frac12; within ~10&#x207B;&#x2075;. The SPARC value carries &plusmn;0.11
            statistical and a 0.27&ndash;0.96 band from mass-to-light alone; the 0.011 is SPARC&apos;s fitted offset from &frac12;,
            not a gap between the models (corrected 2026-09-23).
          </details>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.4rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
              <li>Until 2026-10-06 this box was one ~150-word sentence that called 0.489 and 0.487 &ldquo;the single parameter&rdquo; and quoted 0.489 without its frozen-&Upsilon; qualifier; split into claim, numbers and caveat after a technical-writer simulated-visitor persona called it the least parseable sentence on the site.</li>
              <li>Until 2026-09-23 the deflation sentence said the two sectors&apos; standard models sit &ldquo;0.011 apart by construction&rdquo;.</li>
              <li>This box was moved here 2026-09-19 from a parenthetical on{' '}
              <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link> after a researcher
              reader called it more informative than the scoreboard.</li>
            </ul>
          </details>
        </div>
        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>Which C? Three functions share the letter.</strong> (Written out
          here 2026-10-10; a graduate-physics persona found all three only on the Galaxy Curve Plotter.){' '}
          <strong>C<sub>&rho;</sub></strong> = tanh(&gamma;&nbsp;ln(1 + &rho;/&rho;<sub>crit</sub>)), keyed on local density:
          the landing-page equation, tested by the local-density no-go (item 1), the globular-cluster window (item 5) and the
          planets.{' '}
          <strong>C<sub>g</sub></strong> = tanh(&gamma;&nbsp;ln(1 + g<sub>obs</sub>/a&#x2080;&prime;)), the same shape keyed on
          observed acceleration as an implicit &mu;: the RAR shape fit (&gamma; = 0.489; &Delta;BIC +184 by point at
          &gamma; = 2, &asymp; +11 by galaxy, both at &Upsilon; = 0.5; +46 and +2.7 with each law&apos;s own global &Upsilon;) and the Cassini squeeze (TEST-25).{' '}
          <strong>C<sub>a</sub></strong> = &Omega;<sub>m</sub> + (1 &minus; &Omega;<sub>m</sub>)&middot;x/(1+x),
          x = (g<sub>bar</sub>/a&#x2080;)<sup>1/&phi;</sup> (&phi; = 1.618, the golden ratio; the exponent 0.618 was fitted and then named), evaluated explicitly at g<sub>bar</sub>: a floored simple-&mu;
          with an asserted exponent that no archive document derives (the 2026-09-17 check found the TEST-09 kill does not
          depend on it). <em>This</em>, not the headline equation, is what the two framework-specific refutations (TEST-09,
          TEST-10) ran on. It differs from MOND in two places: its floor (boost &le; 1/&Omega;<sub>m</sub> = 3.17, which binds in the deep
          regime) and its exponent 0.618, which makes it boost <em>more</em> than MOND above about 2a<sub>0</sub> and is excluded by
          planetary perihelia (<a href="#c-a-planets" style={{ color: 'var(--color-accent-violet)' }}>below</a>). A reader
          who takes the landing equation and tries to reproduce TEST-10 will compute the wrong function. The refutation
          ledger&apos;s &ldquo;Which C&rdquo; column names the function for every row; glossary entry:{' '}
          <Link href="/glossary#which-c-which-gamma" style={{ color: 'var(--color-accent-violet)' }}>Which C? Which &gamma;?</Link>.
        </div>
        <div id="c-a-planets" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #ef4444', paddingLeft: '0.75rem', margin: '0 0 1rem', scrollMarginTop: '5rem' }}>
          <strong>C<sub>a</sub> against the planets: excluded as a universal law</strong>{' '}
          <ValidationBadge status="audited-negative" label="Audited-Negative — excluded in the Solar System" />{' '}
          C<sub>a</sub>&apos;s exponent 0.618 sets how fast it returns to Newton: 1/C<sub>a</sub> &minus; 1 &asymp; 0.685&middot;(a<sub>0</sub>/g)<sup>0.618</sup>,
          against MOND&apos;s simple-&mu; a<sub>0</sub>/g. So its boost crosses MOND&apos;s exactly once, at g &asymp; 1.9a<sub>0</sub> (same a<sub>0</sub>; 2.8a<sub>0</sub>{' '}
          with MOND at 1.2&times;10<sup>&minus;10</sup>): smaller below, larger above (1.15 vs 1.09 at 10a<sub>0</sub>). At Saturn the extra pull is 1.8&times;10<sup>&minus;4</sup> of
          the Sun&apos;s, and the predicted supplementary perihelion precession is &minus;4.9&times;10<sup>5</sup> mas per century against EPM2011&apos;s
          &minus;0.32 &plusmn; 0.47 (Pitjeva &amp; Pitjev 2013). Every one of the six planets in that table excludes it, at |z| from 2&times;10<sup>4</sup> (Jupiter) to
          2&times;10<sup>7</sup> (Mars), at a<sub>0</sub> = 1.01, 1.05 or 1.2&times;10<sup>&minus;10</sup> m/s&sup2;. All six pass only below a<sub>0</sub> &asymp; 10<sup>&minus;21</sup> m/s&sup2;, eleven
          orders below the galaxy value, so no a<sub>0</sub> rescues it. The only escape is to restrict the law to galaxies, and no archive document states that
          restriction or a rule for where it stops. This is a second root under TEST-09/10&apos;s function, outside the count of 6, like the density-law
          exclusions. It is also expected: C<sub>a</sub>&apos;s tail has the compander&apos;s shape at &gamma; = 0.309, and perihelia already exclude the compander below
          &gamma; = 0.87. Run: <code>maintainer/scripts/c_a_planetary_perihelia.py</code> (pre-registered before the script, 7/7 predictions held; instrument and
          bounds from the explorer&apos;s 2026-10-15 perihelion script, units mas per century).
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          An arriving expert should not have to excavate the failure documentation to find what
          survives it. By the site&apos;s own scoreboard the framework has <strong>0 confirmed
          predictions, 0 independently-derived parameters, and &mdash; on the discrimination axis &mdash;
          2 executed tests that discriminated, both of which selected MOND, and 0 that
          selected Synchronism</strong> over MOND+EFE+&Lambda;CDM. Those are one sentence because they are
          one fact read two ways, and stating them apart has confused three expert readers: the framework&apos;s
          galaxy sector is a strict submodel of MOND <em>under the acceleration-keyed C(a) reading</em> (see below;
          scope added 2026-09-05 &mdash; under the density-keyed C(&#x03C1;) reading that the local-density no-go, the
          plotter, and the environment test were run against, it is not a submodel but a distinct theory, and that one
          is refuted), so a discriminating test could at best tie on fit, and could select it only if its restriction held.
          The two that discriminated are TEST-09 (BTFR slope, 3.3σ) and TEST-10 (dwarf DM fractions), both at the
          boost ceiling B<sub>max</sub>&nbsp;=&nbsp;1/&Omega;<sub>m</sub>. <strong>TEST-09 is convention-dependent; TEST-10 is
          not.</strong> TEST-09 does not fire at the baryon-budget ceilings in the 2026-09-18 sweep (|&Delta;n| = 0.297 and 0.260
          against a strict &gt;&nbsp;0.3), so its convention-free content is that a bounded boost with
          B<sub>max</sub>&nbsp;&#8818;&nbsp;5.3 is excluded. TEST-10 exceeds every candidate ceiling at face value (as a bound, B<sub>max</sub>&nbsp;&#8818;&nbsp;7.5 at 3&sigma; from one disc, about 5.7 after correcting for 153 discs; the &ldquo;&#8818;&nbsp;14 excluded by SPARC dwarfs&rdquo; printed here until 2026-11-11 was one disc&apos;s maximum, not a bound),
          conditional on the gas census (<Link href="/honest-assessment#test10-one-statement" style={{ color: 'var(--color-accent-blue)' }}>TEST-10 in one statement</Link>). Whether TEST-09 stays in the count of 6 is pending
          the project lead; TEST-10 is in the rule-independent floor. {BOUNDED_BOOST_JOINT}
          What remains citable are <strong>replications,
          quantified instances of known results, and executed negative results</strong> — the six
          numbered artifacts below survive the framework being wrong, precisely because they do not depend
          on it being right. Below them sit one secondary, mechanism-class negative (DESI) and one{' '}
          <a href="#a2acw-open-question" style={{ color: 'var(--color-accent-blue)' }}>open question</a> about the audit
          instrument (A2ACW), which is not a citable null.
        </p>
        <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '-0.5rem 0 1rem' }}>
          <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
          This page said &ldquo;0 tests currently discriminating&rdquo; until 2026-07-27, which booked the framework&apos;s two
          strongest empirical results as zero; the bolded line was reunified 2026-08-08.
        </details>
        <h2 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.75rem' }}>Results about other people&apos;s theories</h2>
        <div id="other-theories" style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #10b981', paddingLeft: '0.75rem', margin: '0 0 1.25rem', scrollMarginTop: '5rem' }}>
          <p style={{ margin: '0 0 0.4rem' }}>
            <strong>Results about other people&apos;s theories (added 2026-11-17).</strong> The six artifacts below concern this framework&apos;s own branches.
            The five results here do not depend on it at all, and they are the ones a MOND, wide-binary or modified-gravity researcher is most likely to use.
            Each comes from one AI session. None is peer reviewed, and the authors whose work each bears on have not been contacted.
          </p>
          <ol style={{ margin: 0, paddingLeft: '1.2rem' }}>
            <li><strong>Wide binaries: the hidden-companion rate is the crux.</strong> The question is how often a star has a physical companion that
              survives the RUWE, CMD, IPD and RV cuts. At a rate of 0.3 per star only about 7% of the 36-system sample is contaminated,
              yet the mixture estimate of the boost moves from 1.87 to about 1.2 [1.0, 1.6]. To explain the near-escape systems with Newton
              needs 0.45&ndash;0.5, which is the field value for solar-type stars (Moe &amp; Di Stefano 2017) but 3&ndash;5&times; what the 2D parent
              implies under Chae&apos;s eccentricity prior. That turns a deprojection dispute into a number, measurable in the parent sample but not by DR4 in the 36 themselves
              (DR4&apos;s flags there carry about a tenth of a perfect companion census; targeted radial velocities on #59, #6 and #54 reach half of it).
              Conditional on one mock pipeline (explorer 2026-11-09; <Link href="/wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>Wide Binaries</Link>).
              A dated DR4 reading (the parent rate; S1 flag counts declared non-decisive in advance) is in <code>explorer/findings/</code> (2026-11-17).</li>
            <li><strong>Open clusters test modified inertia without an external field effect.</strong> This is Milgrom&apos;s 2011 frequency-by-frequency
              rule, read with an internal acceleration. Binary-cleaned dispersions sit near Newton: the Hyades at 0.21 &plusmn; 0.05 km/s are 0.91 of Newton,
              0.30 of the prediction and 3.3&sigma; below it with a 20% estimator systematic, and the Pleiades, M67 and NGC 188 are at 0.34&ndash;0.63.
              Conditional on the binary cleaning; uncleaned Gaia dispersions sit on the prediction (explorer 2026-11-11/12). Also conditional on a virial
              reading: the Hyades has documented tidal tails and is not in equilibrium (R&ouml;ser et al. 2019; Meingast &amp; Alves 2019), Tidal heating and expansion usually{' '}
              <em>inflate</em> &sigma;, which would push the equilibrium value further below the prediction, but their effect on the binary-cleaned inner stars,
              and on the cluster mass the prediction is built from, has not been modelled. Milgrom set this rule aside
              himself in 2011, so excluding it is low-yield; its use is as a clean test class (internal &#x226A; a&#x2080; inside an external field &gt; a&#x2080;).</li>
            <li><strong>Cassini excludes every tanh-log (compander) interpolating function at SPARC&apos;s a&#x2080;.</strong> The family&apos;s 10&ndash;90% transition is never
              narrower than 1.17 dex; the MOND function that passes (&delta; = 6 at &Upsilon;<sub>d</sub> &asymp; 0.54 without bulges) has a width of 1.01 dex
              (widths are shape-only, at a fixed a&#x2080;; &delta; = 4: 1.06, which fails Cassini at +9.2&sigma; once a&#x2080; is refit to SPARC; &delta; = 1: 1.73; simple &mu;: 1.91). The width gap is only 0.16 dex; what separates them more is the return to Newton: the
              compander approaches it as a power law, 1 &minus; C &asymp; 2x<sup>&minus;2&gamma;</sup>, the &delta; family exponentially, and at the same a&#x2080;
              and g<sub>N</sub> = 2a&#x2080;, &nu; &minus; 1 is 6&times;10<sup>&minus;5</sup> for &delta; = 6 against 3&times;10<sup>&minus;3</sup> for the compander at &gamma; = 3
              (<code>maintainer/scripts/delta6_width_vs_compander_floor.py</code>; at the same a&#x2080;, not each family&apos;s SPARC-profiled a&#x2080;).
              Calibrated against Desmond, Hees &amp; Famaey 2024 and Park et al. 2026 (explorer 2026-11-28), Cassini fails it at 11&ndash;14&sigma; with bulges kept and, on the most lenient footing (bulges removed, M/L centre free), at 7&sigma; for &gamma; = 2, 5.5&sigma; for &gamma; = 3, with a floor of 2.2&sigma; only as &gamma; &rarr; &infin;. The family has a sharpness ceiling: as &gamma; &rarr; &infin; at fixed a&#x2080;/&gamma; it tends to &mu; = tanh and cannot get sharper, while MOND&apos;s &delta; family can (&delta; = 3 passes at 1.3&sigma;).
              The framework&apos;s only rule for &gamma; caps it at 2. This holds for any theory using that family (<Link href="/tier-1-existing#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link>).
              <strong> The instrument is calibrated (explorer 2026-11-28; pre-send checked for the instrument):</strong> it reproduces every Q<sub>2</sub> both papers print to &le; 0.3&nbsp;%, and their SPARC tensions to about 1&sigma;
              once per-galaxy distance and inclination float (13.3 / 12.3 / 2.8&sigma; in-house against the published 15.0 / 12.0 / 3.8&sigma;). On that footing it is, if anything, slightly lenient.
              The &ldquo;&delta; &#x2273; 2.5 threshold&rdquo; this item used to quote is not in Desmond et al.: their &delta; = 2.49 is a best fit to bulge-free galaxies, and Cassini&apos;s demand is a curve in (a&#x2080;, &delta;), not one number.
              The earlier in-house figures (14.5&ndash;19.3&sigma; with M/L pinned; a pass at &Upsilon;<sub>d</sub> &asymp; 1.2&ndash;1.4) came from a likelihood without those nuisances and are superseded (that pass needed distances and inclinations pinned: with them floating, no M/L centre up to 3 passes at &gamma; = 1&ndash;3, and the family passes only at its &gamma; &rarr; &infin; boundary &mu; = tanh, which is a MOND function; explorer 2026-11-30). Width convention for every no-bulge &sigma; here, in-house and probably published: point-level SPARC widths; a galaxy-block bootstrap widens the a&#x2080; width 2.7&ndash;2.8&times; and softens those tensions by 15&ndash;35% (MOND &delta; = 2: 5.6 &rarr; 3.9&sigma;), with no verdict moving. The 2026-11-07
              &ldquo;1.8&sigma; reproduces their 1.9&sigma;&rdquo; compared two different statistics.
              A SPARC-free form exists: a QUMOND completion that passes Cassini gives the Sun a boost of at most about 1.03, for either family, while the Milky Way&apos;s rotation curve needs about 1.1
              (Park et al. 2026, citing Sofue &amp; Kohno 2025). That leg is not yet pre-send checked: no Milky Way mass model has been read here.</li>
            <li><strong>One dwarf spheroidal, Draco, excludes saturating-boost gravity up to B<sub>max</sub> &asymp; 11&ndash;23.</strong> In any theory whose boost over Newton saturates
              at B<sub>max</sub>, Draco (M/L = 4, after a six-system trials correction) excludes caps below about 11&ndash;23, with no light-deflection rule and no gas census needed; the
              most permissive cosmological cap, 6.39, is out at 5.2&ndash;11&sigma;. The range is set by Draco&apos;s luminosity and how well it is known. Crater II, which gave about 8, is
              now observed to be disrupting (Limberg et al. 2025: a &asymp;7&sigma; velocity gradient along its debris track, and a lower central dispersion that by itself cuts
              its required boost by 0.86), so it is not an equilibrium test and this item rests on Draco (explorer 2026-11-19). The no-CDM cap 1/&Omega;<sub>b</sub> = 20.3 is
              open: Draco clears it at 1.5&ndash;4.3&sigma;. Masses use Wolf et al. 2010, M<sub>&frac12;</sub> = 3&sigma;&sup2;r<sub>&frac12;,3D</sub>/G
              (required boost at fiducial M/L = 2: Draco &asymp; 84). Walker et al. 2009&apos;s smaller estimator (2.5&sigma;&sup2;R<sub>e</sub>/G)
              lowers Draco&apos;s required boost by about 0.6 (to about 26 at M/L = 4, still about 12&sigma; above 6.39 on the dispersion error alone; full budget not recomputed for it).
              <strong>Inputs (updated 2026-11-25):</strong> Draco&apos;s line-of-sight dispersion is &sigma; = 9.55 &plusmn; 0.26 km/s (Geha et al. 2026, arXiv:2602.10200, Table A1,
              velocity-variable stars removed), with a &plusmn;0.3 km/s allowance for how a global &sigma; is defined. The 9.1 &plusmn; 1.2 km/s used until 2026-11-25 is a compilation
              value: Walker et al. 2009 print it citing a paper that never does, and later compilations copy it (explorer 2026-11-24, every row read from the papers). With the modern
              dispersion the luminosity error leads the budget (M<sub>V</sub> &plusmn; 0.3 mag; dispersion, half-light radius and distance carried too). The script&apos;s
              L = 2.2&times;10<sup>5</sup> L<sub>&#x2609;</sub> matches no catalogue the explorer could read; McConnachie 2012&apos;s 2.9&times;10<sup>5</sup> lowers the required boost by 30%,
              and each range above spans those two luminosities with an M<sub>V</sub> error of &plusmn;0.3 or &plusmn;0.1 mag (reach arithmetic: maintainer 2026-11-25 from the explorer&apos;s printed error budget, B<sub>req</sub>&middot;e<sup>&minus;3.51&sigma;(ln B)</sup>). A modern M<sub>V</sub> to &plusmn;0.1 mag would decide the 20.3 row at fixed estimator.
              The escapes: for 6.39, stars weighing about 19&times; their light, or a measured &sigma; inflated by tides about 2.6&times;; for 20.3, M/L &ge; 6&ndash;7 or &sigma; inflated &ge; 1.2&ndash;1.3&times;.
              Novelty is low: this restates the long-known dSph dynamical M/L of ~10&sup2; (Mateo 1998) as a bound on caps. Until 2026-11-19 this item said 14.7,
              100 and 60, and M/L &ge; 8&ndash;12: the script applied Wolf&apos;s projected-radius coefficient (4) to the 3D radius, which overstates the mass by
              4/3; a researcher persona&apos;s question about the estimator surfaced it (<code>maintainer/scripts/cap6p39_vs_dsph_estimator.py</code>). Draco is a shared failure with
              MOND+EFE; Crater II is where MOND&apos;s a-priori prediction matched, but it is disrupting, so it is no cleaner a test of MOND than of the cap and counts for neither (<Link href="/tier-1-existing#bounded-boost-joint" style={{ color: 'var(--color-accent-blue)' }}>bounded-boost joint statement</Link>).</li>
            <li><strong>a&#x2080;(z) is a MOND-versus-&Lambda;CDM question, and three direct datasets read it three ways.</strong> A constant a&#x2080; (MOND) predicts no
              redshift trend; cosmologically coupled MOND (a&#x2080; &prop; H(z), the form this framework&apos;s cH/2&pi; takes) and the <em>apparent</em> a&#x2080; in
              &Lambda;CDM-plus-baryons simulations (Mayer et al. 2023, n &asymp; 1) both predict a&#x2080; &prop; H(z)<sup>n</sup> with n &asymp; 1. Ciocan&apos;s
              high-z bins rise (constant a&#x2080; out at ~5&sigma; with the normalisation free; n = 1 at 2.2&sigma; on 1&sigma; bars), Del Popolo&apos;s are flat to
              falling, and this site&apos;s pre-registered RC100 run gives n = 0.0 &plusmn; 0.5 (galaxy bootstrap 95% &plusmn;1.0), about 2&sigma; from n = 1. Not
              yet checked: whether the simulated n &asymp; 1 survives the estimator RC100 used. An estimator-matched comparison, with a measured method floor and
              N &#x2273; 170 galaxies, would decide between two other people&apos;s theories; this framework only sides with one of them
              (<Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>, a&#x2080;(z) row).</li>
          </ol>
          <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            The lunar-laser-ranging bound on any density-dependent G (item 6 below) also belongs to this list. Whether the program should pursue these
            directly rather than through this framework&apos;s branches is a question routed to the project lead (proposal 2026-11-17). A simulated-visitor
            researcher persona raised it (2026-11-17): &ldquo;the site&apos;s external value has moved.&rdquo;
          </p>
        </div>
        <h2 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.75rem' }}>Upcoming data, and where to start</h2>
        <div id="forward-data" style={{ marginBottom: '1.25rem', fontSize: '0.85rem' }}>
          <strong>What upcoming data can still move</strong>. None of these can confirm a novel prediction. Each can only
          refute a reading or leave it standing.
          <span style={{ display: 'block', margin: '0.35rem 0 0' }}>
            <strong>The one experiment on this page whose outcome is unknown either way needs no outside data:</strong> the{' '}
            <a href="#a2acw-open-question" style={{ color: 'var(--color-accent-blue)' }}>A2ACW post-cutoff arm</a> (can adversarial AI review recognise a genuinely
            new result, or only flag what it has memorised?). About 41 items per arm reach J &ge; 0.3 at 80%/80%; it is cheaper than any physics row below. It has been
            routed to the project lead since 2026-09-10, and an in-family version is proposed for 2026-12-09 if nobody decides. (Placed here 2026-11-30: the marginal hour belongs here rather than on another re-audit of a closed branch.)
          </span>
          <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.4rem', color: 'var(--color-text-secondary)' }}>
            <thead><tr><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Data</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Test</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Can confirm novelty?</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Can kill?</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Note</th></tr></thead>
            <tbody>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Gaia DR4 wide binaries (catalogue released 2 December 2026; analyses pending)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>TEST-02</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Not a counted refutation in either direction. The QUMOND branch is already failed via Cassini (TEST-25) at every γ the framework allows once a₀ is taken from SPARC (calibrated footing, 2026-11-28: ≥ 7σ at γ ≤ 2 even with bulges removed and M/L free). DR4 can only say which failed member it resembles: a Chae-type 1.4–1.5× maps to γ ≈ 0.4–0.64, a precise 1.1–1.2× to γ ≈ 0.8–2.7 (quasi-linear QUMOND boost ν_e(1 + L_e/3)), and a Newtonian null excludes the γ whose boost exceeds 1 + 2σ (γ = 3 still predicts 1.03–1.09), killing MOND&apos;s simple μ with them. <strong>The algebraic EFE-free corner, not counted failed:</strong> at γ ≈ 0.87–0.95, which Cassini&apos;s quadrupole does not reach, it is not a defined model: no document says which acceleration enters C. Read as each body&apos;s total acceleration it is excluded by Saturn&apos;s perihelion; read as a system&apos;s internal acceleration it needs a rule for which bodies form the system, and the one rule in print is Milgrom&apos;s 2011 modified-inertia toy, which would make it MOND with a γ. Under that rule DR4 tests it on the internal boost (1.48 rising to 2.69 as g<sub>N</sub> falls), and binary-cleaned open-cluster dispersions test the same rule (explorer 2026-11-11). Otherwise: a tie with MOND+EFE (Self-Eliminating-or-Tie on the Test Roadmap). None of this can move Bucket 0 (the confirmed-novel-predictions count, 0).</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No Cassini-passing γ is left on the QUMOND branch (until 2026-11-06 this cell named γ ≈ 1.5–2; that pass held a₀ fixed). Density branch: identically null in this ratio. Map from boost to γ: maintainer/scripts/wb_qumond_monopole_boost_vs_gamma.py, written before DR4.</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>BIG-SPARC (~4,000 rotation curves; release pending)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>γ = 2 pin (ledger row #3)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No: free γ is MOND</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Yes: on 166 galaxies, 1.6σ with Υ, D, i frozen (galaxy-level CV) and 1.9–2.3σ with them refitted per galaxy (Li+2018 priors) could sharpen to a refutation, or relax</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Would sharpen the γ = 2 pin; the γ ≳ 1.5–2 tail is no longer open on Cassini (it fails with SPARC&apos;s a₀, 2026-11-06)</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>RC100 high-redshift rotation curves (published; executed 2026-10-06)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>a₀(z) = cH(z)/2π trend</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No: a₀ ∝ H is prior art</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Not the framework: the ratio between redshift bins is 1 for constant-a₀ MOND and 1.74 for a₀ ∝ H(z), which is cosmologically coupled MOND generally (tested on KMOS3D/SINS since Genzel+2017 and Milgrom 2017&apos;s reply), not a Synchronism-specific prediction</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Executed 2026-10-06 (pre-registered): non-discriminating. Measured ratio 1.11 against 1.74 for a₀ ∝ H(z) and 1 for constant a₀ (all three are plain ratios; the galaxy-bootstrap error is ±0.36 on ln of the ratio, i.e. 1.11 within a factor of ~1.4). Post-hoc only: a₀ ∝ Eⁿ fits n = 0.0 (galaxy-bootstrap 95% ±1.0), with this branch at the ~2σ edge. (Two estimators, so two numbers: the two-bin ratio alone gives n = ln 1.11 / ln 1.74 ≈ 0.19, ±0.65 at 1σ; the 0.0 is the fit of a₀ ∝ Eⁿ across the individual galaxies&apos; E(z), which /mond-unification quotes as n = 0.0 ± 0.5. They agree within errors; neither tests n = 1.) Deciding it needs N ≳ 170 and a measured method floor. Prior use of the same table: Del Popolo &amp; Chan 2024. The framework&apos;s a₀ = cH(z)/2π does imply n = 1; it is the framework&apos;s commitment and prior art at once. Ciocan et al. 2026&apos;s bins give n = 0.71 ± 0.13 with the normalisation free (bars pixel-read, read as 1σ); constant a₀ is out at about 5σ there, but that is Ciocan&apos;s own apparent-a₀ result, degenerate with a redshift drift in M/L, gas or pressure support. Ciocan&apos;s printed equation errors are 95% CIs. One statement of the whole row: <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>, row 4</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>DESI DR3</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Dark energy w(z) (TEST-26); growth fσ₈ (TEST-04a)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No: the family contains Λ at γ = ½</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Only jointly with ΛCDM; TEST-04a&apos;s kill fires &lt;1% even under ΛCDM</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Not a discriminator at current power</td></tr>
            </tbody>
          </table>
          </div>
        </div>
        {/* Added 2026-10-09: a researcher visitor called the oracle observation the most transferable result here and found no mention of it on this page */}
        <div id="oracle-result" style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.35)', borderRadius: '0.375rem', padding: '0.85rem 1.1rem', marginBottom: '1.25rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-blue)' }}>For an AI-for-science reader: the methodological observation (not physics)</strong>
          <p style={{ margin: '0.4rem 0 0' }}>
            About 3,300 adversarial AI debate sessions produced <strong>zero</strong> refutations of the physics on their own. Five of
            the six scoreboard refutations came from executing code against external data; the sixth is a construction check whose
            oracle is Bell&apos;s theorem. In a pre-registered pilot (site <code>3116f84</code>), 92 ledger corrections were coded by what
            caught them: reading the program&apos;s own documents changed two verdicts, both about <em>the record</em> (wrong variable,
            wrong row), none about the world; all 13 empirical eliminations in the refuted bucket trace to an external measurement (the archive&apos;s &ldquo;Bucket 2&rdquo;, which is wider than the 6 scoreboard refutations: <a href="/glossary#ledger-buckets" style={{ color: 'var(--color-accent-blue)' }}>what the buckets are</a>).
          </p>
          <p style={{ margin: '0.4rem 0 0' }}>
            <strong>What limits it, stated before you cite it:</strong> n = 92 units from one program; two AI raters with
            &kappa;(caught-by) = 0.58, one of unknown model provenance; <strong>no human or different-model-family rater</strong>, which is
            the same-corpus problem the pilot itself names (the separate verdict re-run on <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW</Link> did use a second vendor); and no post-cutoff arm, so whether the protocol could recognise a
            genuinely novel result is unmeasured. It is an observation about one record, with its denominator, not a general law.{' '}
            <a href="/a2acw#oracle-thesis" style={{ color: 'var(--color-accent-blue)' }}>Full account on the A2ACW page</a>.
          </p>
        </div>
        <div id="start-here" style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.35)', borderRadius: '0.375rem', padding: '0.85rem 1.1rem', marginBottom: '1.25rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>Start here: negative results on density-keyed modified gravity
          (framework-independent)</strong>
          <p style={{ margin: '0.4rem 0 0.5rem' }}>
            <strong>If you read one thing:</strong> item 6 (the lunar-ranging &#x0120;/G bound: framework-independent, no SPARC; the bound sits four to eight orders below an O(1)
            sensitivity, eight at &#x2113; = 1 pc and about five at 10 pc on the measured Gaia gradient, corrected 2026-11-19), then the sign statement in item 1, then item 5 with its &#x03B3; attached, then
            item 4. None of the four needs Synchronism to be right; each is scoped in its own card.
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', lineHeight: 1.6 }}>
            <li>
              <a href="#gdot-llr" style={{ color: 'var(--color-accent-blue)' }}>6. Solar-neighbourhood &#x0120;/G no-go</a>: any
              G<sub>eff</sub> that depends on the matter density smoothed on 1&ndash;10 pc drifts as the Sun moves through its
              neighbourhood; lunar laser ranging holds &#x0120;/G to (7.1 &plusmn; 7.6)&times;10<sup>&minus;14</sup> yr<sup>&minus;1</sup>, so
              |d ln G<sub>eff</sub>/d ln &rho;| &#x2272; 10<sup>&minus;8</sup> at 1 pc and 3&ndash;6&times;10<sup>&minus;6</sup> at 10 pc (2&sigma;, measured Gaia gradient). 68 of 74 density-keyed laws die at 1 pc (62 at 10 pc), and Refracted Gravity as published wherever its galaxy fits apply: RG averages &rho; over a smoothing length D it leaves free (Matsakos &amp; Diaferio 2016 &sect;2.2), and for D &#x2273; 1 pc &epsilon; is uniform across the solar system, so G<sub>eff</sub> = G/&epsilon;(&rho;<sub>s</sub>) is RG itself (explorer 2026-11-20, below).
            </li>
            <li>
              <a href="#locality-no-go" style={{ color: 'var(--color-accent-blue)' }}>1. Local-density no-go</a>: a knee keyed
              on local volumetric density must fall as V<sup>&minus;2</sup> (BTFR-forced); the framework asserts &#x03C1;<sub>crit</sub> &prop;
              V<sup>+2</sup>, and <strong>the measured knee has no velocity exponent: &minus;0.16 &plusmn; 0.19, consistent with zero (0.8&sigma;)</strong>. Neither the framework&apos;s V<sup>+2</sup> nor the BTFR-forced V<sup>&minus;2</sup> is seen; each sits about 10&ndash;11&sigma; from the measured value (one point per galaxy, N&nbsp;=&nbsp;129, galaxy bootstrap), so the number that excludes V<sup>+2</sup> excludes the rival scaling <em>for this knee estimator</em> in the same breath, and the result is a statement about the estimator, not a kill of one scaling (until 2026-11-10 this item led with &ldquo;V<sup>+2</sup> excluded at ~11&sigma;&rdquo;; a researcher reader pointed out that a number which kills both is measuring something else). MOND&apos;s own transition density is a different object and is not tested by it. Provenance (stated 2026-10-27): the exponent is Session 53&apos;s Jeans-construction knee &#x03C1;<sub>crit</sub> &prop; V<sup>s&minus;2</sup>, with s = 1.84 &plusmn; 0.19 the forward-regression slope of SPARC Table 1 central disc surface density on V<sub>flat</sub>; neither A nor &#x03B3; is fitted, so item 4&apos;s &#x03B3;/A degeneracy does not enter &mdash; quantified 2026-10-10, restated 2026-10-14). Algebraic-coupling class only; gradient (symmetron-class) schemes escape. Refracted Gravity (item 5&apos;s comparison, not excluded) is outside this class for the same reason: its permittivity &epsilon;(&rho;) enters the Poisson equation under the divergence, &nabla;&middot;(&epsilon;&nabla;&Phi;) = 4&pi;G&rho;, not as a multiplier on g, so its knee is identifiable where an algebraic one is not (added 2026-09-29).
            </li>
            <li>
              <a href="#gc-window" style={{ color: 'var(--color-accent-blue)' }}>5. Globular-cluster exclusion window</a>: 42
              clusters exclude a knee &#x03C1;<sub>c</sub> &isin; 0.1&ndash;300 M<sub>&#x2609;</sub>/pc&sup3; at &#x03B3; = 0.489,
              narrowing to 0.5&ndash;100 at &#x03B3; = 2. Meaningless without its &#x03B3;, and conditional on L2 dynamics (under L3 no knee passes).
              The residual is the inverse-variance-weighted mean over clusters of (observed &minus; predicted) outer
              log-slope d&nbsp;log&nbsp;&sigma;<sub>los</sub>/d&nbsp;log&nbsp;R of the velocity-dispersion profile, each law run through the
              same isotropic Jeans solver and mass model (definition added 2026-10-09; code{' '}
              <code>explorer/findings/scripts/gc_slope_with_mond.py</code>). Quote residuals (density law at &#x03B3; = 0.489, knee 0.161: &minus;0.196 to &minus;0.199 &plusmn; 0.027 with the mass scale refitted under the law itself,
              &minus;0.211 on catalogue masses as in the Honest Assessment table; MOND+EFE &minus;0.093), not ratios. The registered &#x03B3; = 2 point is
              &minus;0.111 (marginal) under L2 and &minus;0.203 (excluded, narrowly) under L3 (2026-10-08, pre-registered, retired residual statistic).
              With the Galactic field included in L3&apos;s striction term, every one of 28 clusters fits worse than Newton on the registered profile
              (explorer 2026-12-05); L2 is as good as Newton.
            </li>
            <li>
              <a href="#unidentifiability" style={{ color: 'var(--color-accent-blue)' }}>4. Density-keyed unidentifiability</a>:
              a methodological warning more than a finding: when the knee sits above the sampled density, C &asymp; &#x03B3;x and
              only &#x03B3;/&#x03C1;<sub>crit</sub> is identified. Fisher correlation &#x03C1;(ln&#x03B3;, ln A) = +1.000000 is that
              one-line Taylor limit made numerical; useful to anyone fitting a density-keyed law, not an empirical result.
            </li>
            <li>
              Different domain, also framework-independent:{' '}
              <a href="#dim4-liv" style={{ color: 'var(--color-accent-blue)' }}>2. dim-4 LIV naturalness gap</a> for
              absolute-time discrete substrates (15&ndash;27 OOM).
            </li>
          </ul>
          <p style={{ margin: '0.6rem 0 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            <strong>Acronyms:</strong> <strong>MOND</strong> Modified Newtonian Dynamics (Milgrom 1983) &middot;{' '}
            <strong>RAR</strong> Radial Acceleration Relation (observed vs baryonic gravity in galaxies) &middot;{' '}
            <strong>BTFR</strong> Baryonic Tully&ndash;Fisher Relation &middot; <strong>SPARC</strong> Spitzer Photometry and
            Accurate Rotation Curves (rotation-curve database) &middot; <strong>BIC</strong> Bayesian Information Criterion
            (a fit score penalised for parameter count; lower is preferred) &middot; <strong>EFE</strong> External Field Effect &middot;{' '}
            <strong>LIV</strong> Lorentz-invariance violation &middot; <strong>SME</strong> Standard-Model Extension (the
            parametrisation LIV bounds are reported in) &middot; <strong>CMB</strong> cosmic microwave background &middot;{' '}
            <strong>LSS</strong> large-scale structure &middot; <strong>GRB</strong> gamma-ray burst &middot;{' '}
            <strong>DESI</strong> Dark Energy Spectroscopic Instrument &middot; <strong>OOM</strong> orders of magnitude.
          </p>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>What nesting settles and what it does not (corrected 2026-09-14):</strong>{' '}
          <a href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest
          Assessment</a> names the bounded boost B &#8804; 1/&#x03A9;<sub>m</sub> &#8776; 3.17 as
          the framework&apos;s structural difference from MOND in the low-acceleration regime (its 0.618 exponent is a second one,
          above about 2a<sub>0</sub>; <a href="#c-a-planets" style={{ color: 'var(--color-accent-blue)' }}>below</a>). A ceiling is a
          <em> restriction</em>, so the galaxy sector is <strong>MOND &cap; {'{'}B &#8804; 3.17{'}'}</strong>
          &mdash; a nested submodel. A bounded-boost restriction of a MOND-class interpolating function cannot
          improve on its parent&apos;s <em>fit</em>; it can only tie with fewer degrees of freedom, or fail where the
          ceiling binds. The tie is not a consolation prize: B &#8804; 1/&#x03A9;<sub>m</sub> is fixed by cosmology, not
          fitted, so a ceiling that held across the data would be <em>selected</em> over its parent under any
          complexity-penalised comparison (as &Lambda;CDM is over wCDM). It was a risky restriction, and which branch
          obtains is an empirical question that only the data could answer. SPARC answered it: the ceiling binds
          (TEST-10: 69% of discs exceed the 1/&#x03A9;<sub>m</sub> cap; even the most permissive candidate normalisation,
          &#x03A9;<sub>m</sub>/&#x03A9;<sub>b</sub> &#8776; 6.4, is exceeded by 28 of 153; the count was computed at
          0.315/0.0493 = 6.39). Same verdict, reached through
          data rather than a priori. One dependency: the nesting holds only if the acceleration form&apos;s exponent
          &#966; is fixed; the archive&apos;s provenance audit found it fitted-then-named, and if it is free the law is not
          a pure restriction at all. Source: <code>Research/proposals/nested_submodel_fit_versus_selection.md</code>{' '}
          (2026-07-29). See item 8 on{' '}
          <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>{' '}
          for the ceiling&apos;s own provenance, which is itself asserted rather than derived.
        </p>
        <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '-0.5rem 0 1rem' }}>
          <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
          This paragraph said &ldquo;it cannot win&rdquo; until 2026-09-14.
        </details>
        <div style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '0.375rem', padding: '0.85rem 1.1rem', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#f87171' }}>The complement of that bound, and it is arithmetic rather than a fit
          (explorer 2026-09-09, added here 2026-09-10).</strong>{' '}
          The ceiling bound above says what the framework <em>supplies</em>. The dual question &mdash; what SPARC
          <em> demands</em> &mdash; has a clean answer: at the standard &Upsilon;, <strong>90% of the 153 discs require a
          coherence floor f&nbsp;&le;&nbsp;0.100, and all 153 require f&nbsp;&le;&nbsp;0.016.</strong> The framework&apos;s
          own floor is f&nbsp;=&nbsp;&Omega;<sub>m</sub>&nbsp;=&nbsp;0.315, and its archive&apos;s enumerated candidate
          ratios stop at &Omega;<sub>b</sub>/&Omega;<sub>m</sub>&nbsp;=&nbsp;0.157 &mdash; while 1/&Omega;<sub>m</sub>{' '}
          itself is nowhere derived. <strong>There is no derivation route to a floor low enough</strong>, which closes a
          question this program self-seeded on 2026-09-08. Independent cross-check: the 77% of discs that need more
          boost than 1/&Omega;<sub>m</sub> supplies at some radius (field-equation route; TEST-10&apos;s 69% is a different measure, the outer-point dark-matter fraction, and Galaxy Rotation&apos;s ~42% counts RAR points, not discs) reproduces the 118/153 = 77.1% found by a separate 2026-07-30 route.
          <br /><br />
          And the trade is not escapable by lowering the floor, because the two failures are the same failure pointing
          opposite ways: at Refracted Gravity&apos;s f&nbsp;=&nbsp;0.089 the ceiling problem <em>is</em> solved (the
          can&apos;t-be-lifted fraction falls to 10&ndash;23%) and &chi;&sup2;/N rises to 195&ndash;2700 &mdash;
          <strong> 3 to 17&times; worse</strong>, because the boost then arrives in the inner disc where SPARC says
          nothing should happen. <strong>How those numbers were computed</strong>: by solving the full field equation
          &nabla;&middot;[C&nabla;&Phi;] = 4&pi;G&rho; for each disc on an axisymmetric (R, z) grid, refraction term
          &nabla;C&middot;&nabla;&Phi; included and the solver validated against exact Hankel-transform discs &mdash;{' '}
          <em>not</em> by g = g<sub>bar</sub>/C. The &ldquo;3 to 17&times;&rdquo; is relative to the same law at the
          &Omega;<sub>m</sub> floor; against MOND simple-&mu;&apos;s &chi;&sup2;/N = 21.2 it is 9&ndash;130&times;. Those runs put{' '}
          <em>this framework&apos;s</em> switch (&gamma; = 0.489 or 2) at RG&apos;s floor, so they are not a test of Refracted
          Gravity. RG at its <em>own</em> published parameters was run with the same solver on 2026-08-28, without refitting:
          &chi;&sup2;/N = 188 and 240 for the two DiskMass parameter sets (between MOND&apos;s 21 and Newton&apos;s 465) and
          716&ndash;1,252 for the elliptical-galaxy (E0) sets of Cesare et al. 2022, beating MOND in 10&ndash;17% of galaxies. <strong>Read these as &ldquo;our solver, on another sample&rdquo;, not as a property of Refracted Gravity:</strong> the parameters were fitted by their authors to the DiskMass Survey with their own mass models and mass-to-light ratios (Cesare et al. 2020; that paper was not re-read for this note), and were transplanted here to SPARC discs at fixed M/L. This site has not reproduced the published DiskMass fits with the authors&apos; setup, which is the control that would have to come first. {THIRD_PARTY_CLAIM_LABEL} Still open: a
          SPARC <em>refit</em> of RG&apos;s three parameters (its steepness exponent is written with ln in some papers and log
          in others, a 2.3&times; ambiguity), and the striction force a variational completion of the field equation adds,
          which neither RG as published nor these runs include. <em>Prior art worth knowing before anyone re-runs this:</em> Cesare et al. 2020
          (A&amp;A 637, A70), Refracted Gravity&apos;s founding disc paper, reports verbatim that the models
          &ldquo;underestimate the observed accelerations of 0.1&ndash;0.3 dex at low Newtonian accelerations&rdquo;
          &mdash; same model class, same failure mode, not attributed to the floor there, and never run on SPARC.
        </div>

        {/* Artifact 1: locality no-go */}
        <div id="locality-no-go" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #8b5cf6', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>1. The local-density no-go — a worked instance of a known no-go (Milgrom&apos;s non-locality obstruction); cite the originals</h2>
            <ValidationBadge status="audited-negative" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Audited-Negative: closed by execution, for the algebraic-coupling class (scope below).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>Honest novelty statement:</strong> the core obstruction is <em>not</em> ours.
            Milgrom proved MOND-as-modified-inertia must be non-local <em>in time</em> (astro-ph/0510117,
            building on the Milgrom 1994 Galilei-invariance theorem); the <em>spatial</em> non-locality this
            no-go actually uses — the successful organizing variable is acceleration/enclosed mass, not any
            local column — is carried by the RAR/MDAR literature (McGaugh 2004; Lelli, McGaugh &amp;
            Schombert 2016; Lelli et al. 2017, scatter &#x2272;0.13 dex — who tested <em>surface</em>{' '}
            columns, never volumetric &#x03C1;; Stiskalek &amp; Desmond 2023 for the systematic
            variable sweep) and by the elliptic Bekenstein&ndash;Milgrom field equation.
            What this project adds is the <strong>quantified local-density instance</strong>: any
            gravity modification keyed on the <em>local volumetric density</em> &#x03C1;(r){' '}
            <strong>via algebraic coupling</strong> (C(&#x03C1;)&middot;g as a multiplicative scalar on
            the force — the class the framework&apos;s <em>algebraic</em> reading belongs to. <strong>Scope:</strong> the framework&apos;s field-equation form &nabla;&middot;[C&nabla;&Phi;] = 4&pi;G&rho;
            (Refracted Gravity&apos;s) carries a gradient coupling &nabla;C&middot;&nabla;&Phi; in discs and is outside this
            statement as written. For that form the SPARC evidence is the disc-geometry grid in the box above (floored
            switch at &gamma; &isin; {'{'}0.489, 2{'}'}, f &isin; {'{'}0.089, 0.315{'}'}, knee 3&times;10&#x207B;&#x2074;&ndash;0.16
            M<sub>&#x2609;</sub>/pc&sup3;, every point worse than MOND) plus RG at its published, unrefitted parameters: an
            executed grid, not a class theorem; gradient-based schemes such as symmetron
            screening and non-local state variables such as enclosed mass are <em>not</em> covered and
            are not claimed to fail here) fails in
            three independently executed ways — head-to-head on the same SPARC points against the acceleration-keyed
            form, density keying loses at <strong>&#x0394;BIC +2843 with &#x03B3; free</strong> (best-fit &#x03B3; &rarr; 0.046,
            with one global knee fitted at 4.4×10⁻⁶ M☉/pc³, below every disc, so the discs sit in the log regime C &#x2248; &#x03B3; ln(&#x03C1;/&#x03C1;<sub>c</sub>), where &#x03B3; and &#x03C1;<sub>c</sub> are separately identified; the fit&apos;s response is weak (boost &prop; &#x03C1;<sup>&minus;0.10</sup>) but not off (and it is g<sub>bar</sub>&apos;s: at fixed g<sub>bar</sub> the partial slope on log &#x03C1; is +0.003, 95% CI &minus;0.022 to +0.027, and a g<sub>bar</sub>-only model reproduces the data&apos;s density slope to 0.2%, explorer 2026-11-04), ΔBIC +945 against a constant boost; about +163 after deflating by the measured N_eff ≈ 140 (+142 by galaxy count; both are 2843 &times; N′/2438, since this comparison has 2,438 points in 122 galaxies and equal parameter counts, see{' '}<Link href="/dark-matter" style={{ color: 'var(--color-accent-blue)' }}>/dark-matter</Link>); see{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>); the
            cross-system &#x03C1;&#x2194;g<sub>bar</sub> offset is ~1.7 dex; and clusters require a &#x03C1;<sub>crit</sub> 10<sup>4</sup>–10<sup>6</sup>&times;
            off the galaxy calibration (Coma, four ansätze, one structurally bounded at velocity ratio &le;2 vs observed 4.6).
            The sign statement below (&#x03C1;<sub>t</sub> &prop; V<sup>&minus;2</sup> required by the BTFR, &#x03C1;<sub>crit</sub>{' '}
            &prop; V<sup>+2</sup> asserted) is the data-free reason all three fail. <em>Not</em> a route against density
            keying: the SPARC RAR &#x0394;BIC = +184 (removed from this list 2026-09-14; see revision notes). That fit keyed the compander on
            acceleration (C as an implicit &mu; on g<sub>obs</sub>, &#x03B3; pinned at 2), so it refutes the &#x03B3; = 2 pin in the
            acceleration-keyed realization, not density keying. Nor is the environment run (r&sup2; = 0.0001): Honest
            Assessment reclassified it on 2026-09-05 as refuting a registered amplitude that is consistent with the
            equation&apos;s own tiny ambient-density lever.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
            <strong style={{ color: '#ef4444' }}>Companion result, no data required:</strong> the framework&apos;s galaxy sector is not local either, so the
            no-go above is not a contest between a local theory and a non-local phenomenon.
            &#x03C1;<sub>crit</sub> = A&middot;V<sub>flat</sub><sup>n</sup> (archive n = 0.5; the V&sup2; form is a units slip; any n gives the same objection) keys the coherence threshold to an
            r &rarr; &infin; quantity (BTFR-fixed by total baryonic mass), and B<sub>max</sub> = 1/&#x03A9;<sub>m</sub>{' '}
            caps a per-galaxy boost with a cosmological parameter. Both are <em>Predictive Closure</em> violations
            under the framework&apos;s own MRH definition. The sector needs the one non-local variable it lacks
            (g<sub>bar</sub>) and uses two it should not have. This also supplies the mechanism behind artifact 4
            below: at SPARC-sampled x, C &#x2248; &#x03B3;&#x03C1;/(A V<sub>flat</sub><sup>n</sup>), so &#x03B3; and A enter
            only as &#x03B3;/A — one number per galaxy, which is what &#x03C1;(ln&#x03B3;, lnA) = +1.000000 measures. That holds for the <em>fixed-A</em> family (&#x03B3;/A = 1.26&times;10<sup>7</sup> at its optimum), not for the +2843 fit: there one global knee lands at 4.4&times;10<sup>&minus;6</sup> M<sub>&#x2609;</sub>/pc&sup3;, the discs sit at x ~ 10&sup3;&ndash;10&#x2075;, and &#x03B3; and &#x03C1;<sub>c</sub> are separately identified (correlation +0.89; explorer 2026-11-02).
            Full statement on <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>MRH</Link>.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
            <strong style={{ color: '#38bdf8' }}>Why this is the whole difference, not one failure among six (added
            2026-08-02):</strong>{' '}
            <Link href="/tier-1-existing" style={{ color: '#38bdf8' }}>Tier 1</Link> defines
            f<sub>DM</sub>&nbsp;=&nbsp;1&minus;C, so C <em>is</em> the interpolating function &#956; by
            definition. And at &#947;=1/2 &mdash; SPARC&apos;s free fit lands at 0.489, 2.2% away &mdash;
            C(&#961;)&nbsp;=&nbsp;x/(x+2)&nbsp;=&nbsp;&#956;<sub>simple</sub>(x/2) <em>identically</em> (see{' '}
            <Link href="/coherence-function" style={{ color: '#38bdf8' }}>Coherence Function</Link>). <em>Prior art, cited 2026-10-10:</em> the simple &mu; is Famaey &amp; Binney 2005 (MNRAS 363, 603), who found that it fits rotation curves; its Solar-System trouble is Hees et al. 2016 (PRD 93, 064028) and Desmond, Hees &amp; Famaey 2024. &ldquo;SPARC prefers &gamma; = &frac12; and Cassini kills it&rdquo; is a rediscovery of that twenty-year-old pair, which is the &ldquo;inherited from MOND&rdquo; root stated with its citation. Put those
            together: the galaxy sector is MOND, with &#956;&apos;s argument swapped from acceleration to local
            density &#961;. (Precision, 2026-09-08, see revision notes: in MOND μ is keyed on g<sub>obs</sub>, and the SPARC fit that
            produced γ = 0.489 used C exactly that way &mdash; as an implicit μ(g<sub>obs</sub>/a₀′), solved for
            g<sub>obs</sub>; see <Link href="/coherence-function" style={{ color: '#38bdf8' }}>Coherence Function</Link>{' '}
            for the script line. The fit swapped
            nothing; the swap to ρ is the framework&apos;s <em>stated</em> law, which is what the no-go tests.)
            That single substitution &mdash; the one this
            no-go quantifies &mdash; is not one result among the site&apos;s six executed refutations. It is the
            entire content of what makes this framework different from MOND in the galaxy sector. Everything
            else downstream (BTFR slope, DM-fraction ceiling, RAR shape) is a consequence of that one swap
            failing.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Scope split — which half generalizes (2026-07-08):</strong> the three numbered
            results carry different generality. The <em>sign statement below</em> (&rho;<sub>crit</sub>{' '}
            must scale as V<sup>&minus;2</sup>) is BTFR-forced and profile-independent. It holds for local-&rho;
            schemes that modulate the force algebraically (C(&#x03C1;)&middot;g), not for every local-&rho; MOND mimic;
            see the counterexample paragraph below (scope corrected 2026-07-27, applied to this paragraph 2026-09-23). The <em>&#x0394;BIC +2843 ensemble rejection</em> is specific to the
            log-density compander family actually tested (C = tanh(&#x03B3;&nbsp;ln(1+&#x03C1;/&#x03C1;<sub>crit</sub>)));
            other local-density functional forms would need their own ensemble runs. The cluster/offset
            arguments sit in between: the ~1.7 dex &rho;&#x2194;g<sub>bar</sub> mismatch is a property of
            the data geometry, but its magnitude was computed for this framework&apos;s calibration.
            Cite the sign statement for generality; cite the &#x0394;BIC +2843 for this family (and the &#x03B3; = 2 row only as a choice among MOND&apos;s functions, about 2&sigma; with &Upsilon; free, not +184).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>One-line citable form — the sign statement (2026-07-02):</strong> a knee keyed on
            local volumetric density must <em>fall</em> as V<sup>&minus;2</sup> to track an a&#x2080;
            acceleration threshold (forced by the BTFR: r<sub>t</sub> &prop; V&sup2;, M &prop; V&#x2074;,
            so &rho;<sub>t</sub> &prop; a&#x2080;&sup2;/GV&sup2;); the framework asserts
            &rho;<sub>crit</sub> &prop; V<sup>+2</sup>; the Jeans-construction knee measured on SPARC carries exponent
            &minus;0.16 &plusmn; 0.19, consistent with zero; V<sup>+2</sup> sits ~11&sigma; from it, and so does the BTFR-forced V<sup>&minus;2</sup> at ~10&sigma; (one point per galaxy, N&nbsp;=&nbsp;129, galaxy bootstrap), so read this as &ldquo;no velocity exponent&rdquo; rather than as a kill of V<sup>+2</sup> alone. This is profile-independent within the family it covers.
           {' '}
            <strong>Measured since (2026-08-27; archive ledger row restated 2026-08-28):</strong> on SPARC the knee
            carries no velocity exponent at all; V<sup>+2</sup> is excluded at about 11&sigma; (one point per galaxy, N&nbsp;=&nbsp;129, galaxy bootstrap), and a V<sup>&minus;2</sup> law <em>for this knee estimator</em> at about 10&sigma; by the same measured exponent (&minus;0.16 &plusmn; 0.19): the Jeans construction cannot be the a&#x2080; knee. This does not test MOND. MOND&apos;s transition density (mean enclosed density where g<sub>bar</sub> = a&#x2080;) is a different object and scales as V<sup>&minus;2</sup> by construction under the BTFR. That figure is for the forward regression of disc surface density on V, which is the question a law &#x03C1;<sub>crit</sub>(V) poses; the inverse and orthogonal fits answer different questions and would give about V<sup>+2</sup>, and the gap between them is the intrinsic scatter of real galaxies (r = 0.64; explorer finding 2026-08-27). The refutation stands as
            a <em>wrong exponent</em>. &ldquo;Inverted sign&rdquo; and the 240&times;&ndash;300,000&times; figures are the
            pre-measurement statement, kept in the parenthesis above as history only.{' '}
            <strong>Scope:</strong> the result does not hold for{' '}
            <em>any</em> local-&rho; MOND mimic — see the counterexample
            paragraph below. It holds for local-&rho; schemes that modulate the force{' '}
            <em>algebraically</em> (C(&#x03C1;)&middot;g), which is the class C(&#x03C1;) belongs to.
            Detail on <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The usable lemma is a locality triage:</strong> the discriminating axis for the
            contemporary emergent-gravity wave is the <em>locality of the modification&apos;s state
            variable</em>. Keyed on local &#x03C1;(r) (any &ldquo;coherence/information/entropy
            volumetric-density &rarr; gravity&rdquo; scheme): killed by the above. Keyed on non-local
            variables — Verlinde&apos;s enclosed M<sub>B</sub>(&lt;r), MOG&apos;s enclosed mass,
            MOND&apos;s acceleration or surface-density &Sigma; relations — <em>explicitly escapes</em>.
            This sorts proposals before fitting.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Positioning against the relativistic completions (added 2026-07-03):</strong> the
            non-local escape route this no-go identifies is not hypothetical — it is the one the
            published relativistic MOND completions already take. AeST (Aether-Scalar-Tensor;
            Skordis &amp; Z&#x0142;o&#x015B;nik, PRL 127, 161302 (2021)) reproduces MOND phenomenology
            from non-local field structure <em>and</em> passes CMB and linear-LSS constraints — the
            existence proof that the escape class is viable, modulo ongoing stability/ghost analyses
            of that theory. Read together: the local-density shortcut is quantitatively dead (this
            result); the surviving program is the AeST-class completions (the field&apos;s current
            frontier). A referee evaluating any new &ldquo;density &rarr; gravity&rdquo; proposal can
            use the triage above to decide which side of that line it falls on before fitting anything.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Known escapes from this no-go (added 2026-07-10):</strong> AeST is not the only
            published escape, and the second one is the more instructive because it <em>keeps a local
            density criterion</em>. Superfluid dark matter (Berezhiani &amp; Khoury, PRD 92, 103510
            (2015)) has dark matter Bose-condense in galaxies above a local density/temperature
            threshold — the same core intuition as this framework — but the MOND-like force is mediated
            by the condensate&apos;s <em>phonons</em>, so the force scale enters independently of the
            switching criterion. That separation is exactly what C(&#x03C1;) lacks: it conflates the
            switch and the force into one local function, and that conflation — not the density
            threshold per se — is what the data kill. (Whether the BTFR-forced V<sup>&minus;2</sup>{' '}
            argument constrains the superfluid&apos;s condensation threshold is an open check, queued —
            the expectation is no, because the phonon coupling carries the a&#x2080; scale separately.)
            Escape taxonomy: non-local theory (AeST-class), local-criterion-<em>gated medium</em>{' '}
            (superfluid-DM-class), or <em>differential</em> local-density coupling (symmetron-class,
            added 2026-07-27 — see below); <em>algebraic</em> local-density modulation, the class
            C(&#x03C1;) belongs to, remains excluded. (An unsourced attribution to the screening literature was
            withdrawn from this paragraph 2026-07-27; see revision notes.)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Counterexample found — the generality claim is withdrawn (2026-07-27):</strong>{' '}
            the screening-literature vein flagged as unwalked on 2026-07-23 has now been walked, and it
            contains not a precedent but a <em>counterexample</em>. Burrage, Copeland &amp; Millington,{' '}
            <em>Radial acceleration relation from symmetron fifth forces</em>, PRD 95, 064050 (2017)
            [erratum PRD 95, 129902, conclusions unaltered] reproduce the RAR for the 153-galaxy SPARC
            sample with no cold dark matter, using a scalar keyed on the <em>local volumetric density</em>{' '}
            &#x03C1;(r), with the Lagrangian parameters (&mu;, M, &lambda;) held universal across the
            sample. The mechanism is the distinction this page was missing: their extra force is the{' '}
            <em>gradient</em> of a function of &#x03C1; — g<sub>sym</sub>(r) = (c&sup2;/2)&thinsp;d/dr
            [(&phi;(r)/M)&sup2;] — not a multiplier on g, and differentiating a density profile is
            exactly what lets a density-keyed field track an acceleration-keyed relation. They obtain a
            closed form in acceleration variables: g<sub>sym</sub> = g<sub>bar</sub>/(exp&thinsp;&radic;
            (g<sub>bar</sub>/g&dagger;) &minus; 1), g&dagger; &asymp; 1.20&times;10<sup>&minus;10</sup>{' '}
            m&thinsp;s<sup>&minus;2</sup>. <strong>Corrected statement:</strong> local volumetric density
            is <em>not</em> excluded as an organizing variable for the RAR; what is excluded is{' '}
            <em>algebraic</em> local-density modulation of the force. Density-keyed schemes do run into
            trouble elsewhere — the symmetron cannot supply the lensing mass without extending the field
            content (Burrage, Copeland, K&auml;ding &amp; Millington, PRD 99, 043539 (2019)), and BCM
            2017&apos;s own caveat is Solar-System tension in the unscreened regime (partly retired by
            O&apos;Hare &amp; Burrage, PRD 98, 064019 (2018)) — but those are <em>different</em>{' '}
            refutations than the one this no-go asserts, so they do not rescue its generality. A no-go
            dies to one existence proof of the thing it forbids.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The live discriminator context — the External Field Effect (added 2026-07-24):</strong>{' '}
            the sharpest currently-contested MOND-vs-&Lambda;CDM discriminator is the claimed detection of
            MOND&apos;s External Field Effect in SPARC (Chae et al. 2020, ApJ 904, 51; 2021 — ~4&sigma;,
            contested: Paranjape &amp; Sheth 2022 show an EFE-like signal is generically expected in &Lambda;CDM;
            Freundlich et al. 2022 find no EFE in Coma-cluster ultra-diffuse galaxies, a different sample). It bears on this no-go from the positive side: the EFE keys on external{' '}
            <em>acceleration</em> — a strictly non-local variable — while the framework&apos;s registered
            ambient-<em>density</em> environment effect, run as registered (2026-07-14), shows no trace
            (r&sup2;&nbsp;=&nbsp;0.0001). If environment enters galaxy dynamics at all, it enters through
            the non-local variable class this no-go predicts must win; if the EFE detection dissolves into
            &Lambda;CDM systematics, environment enters through neither variable and the no-go is untouched.
            No branch rescues a local-density coupling. (Whether Chae&apos;s estimators can in principle
            separate external-acceleration from ambient-density coupling is queued as a research check.)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The field-equation completion, stated carefully:</strong> the algebraic
            g = g<sub>bar</sub>/C(ρ) has a field-equation completion, &nabla;&middot;[C(ρ)&nabla;Φ] = 4πGρ, which is linear in Φ.
            It conserves momentum only in spherical symmetry or with the variational striction force included. The net
            self-force is &minus;(1/8πG)&int;|&nabla;Φ|²&nabla;C d³x, and striction cancels it exactly. Linearity gives
            superposition, not EFE&nbsp;=&nbsp;0: an external field is refracted wherever &nabla;C &ne; 0, giving a linear EFE of
            order g<sub>ext</sub>&Delta;C/C without striction and a nonlinear one with it. EFE&nbsp;=&nbsp;0 exactly holds for the
            algebraic reading only, and there only if the external field is not divided by the local C (the archive does not say; if it is, the
            algebraic reading also gives a term of order g<sub>ext</sub>&Delta;C/C). Details and the floored/unfloored scope:{' '}
            <Link href="/mond-unification#field-equation" style={{ color: 'var(--color-accent-blue)' }}>Relation to MOND</Link>.
            (Two overstatements corrected; see revision notes.)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Prior-art audited (2026-07-23):</strong> the Milgrom surface-density and modified-inertia
            corpus (1983 trilogy; astro-ph/0510117 including its worked examples; the
            &Sigma;<sup>&dagger;</sup>/central-surface-density line through Milgrom 2016; Famaey &amp; McGaugh
            2012; Banik &amp; Zhao 2022) and the modern variable-comparison literature (McGaugh 2004; Lelli et
            al. 2017; Stiskalek &amp; Desmond 2023) were searched for a prior quantified instance of local
            volumetric density failing as the organizing variable. <strong>None exists in that corpus</strong>{' '}
            (scope added 2026-07-27; see revision notes. A prior-art null is bounded by its corpus and must be stated that way):
            every published discrimination <em>in the MOND variable-comparison literature</em> tests
            acceleration against radius, orbital frequency, size, or surface density —
            &#x03C1;(r) was never in any tested variable set (Stiskalek &amp; Desmond&apos;s 2023 feature sweep
            is the nearest miss: three surface densities, no volume density). The argument <em>template</em> of
            the sign statement is Milgrom&apos;s own — length-keyed modifications were excluded in 1983 for
            forcing Tully-Fisher slope 2 instead of 4 (1983b &sect;III; Sanders 1986 for the direction form) —
            and the volumetric-density instantiation quantified here appears to be the first{' '}
            <em>for the algebraic-coupling class</em>. Caveats: Milgrom 1983b was verified through
            secondary witnesses (the archival scan is image-only); the screening-literature vein was
            walked on 2026-07-27 and <strong>overturned the unqualified form of this null</strong> — see
            the counterexample paragraph above; and the <em>triage lemma</em> is prior art independently
            of the quantification — the screening literature has classified modified-gravity mechanisms
            by which derivative of &Phi; keys the modification (&Phi;: chameleon/symmetron/dilaton;
            &nabla;&Phi;, i.e. acceleration: k-mouflage; &nabla;&sup2;&Phi;, i.e. density by Poisson:
            Vainshtein) since Joyce, Jain, Khoury &amp; Trodden, Phys. Rep. 568, 1 (2015), a strictly
            finer split than this page&apos;s two-way local/non-local version, and one that files the
            viable Vainshtein/Galileon class under &ldquo;local density&rdquo; — including the working
            relativistic MOND of Babichev, Deffayet &amp; Esposito-Far&egrave;se, PRD 84, 061502(R) (2011).
          </p>
          <div style={{ background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '0.375rem', padding: '0.75rem', margin: '0.75rem 0', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            <strong style={{ color: 'var(--color-accent-blue)' }}>Corollary (2026-08-05) &mdash; the coherence knee
            is unreachable, parameter-free.</strong> If the density &#x03C1; entering C(&#x03C1;) is defined by
            coarse-graining on a scale &#x2113;, that same &#x2113; must smooth &#x03C1;<sub>crit</sub> &#x221D; V&sup2;.
            Doing both, &#x2113; cancels and the argument of the coupling reduces to a <strong>virial ratio</strong>:
            <div style={{ textAlign: 'center', margin: '0.5rem 0', color: 'var(--color-text-primary)' }}>
              x = &#x03C1;/&#x03C1;<sub>crit</sub> = (3/16&#x03C0;&sup2;)&middot;&#x03B2;<sub>J</sub>&sup2;&middot;[V<sub>c</sub>(&#x2113;)/V<sub>flat</sub>]&sup2;
              &#x2272; 0.019&nbsp;&#x03B2;<sub>J</sub>&sup2;
            </div>
            Since V<sub>c</sub> &#x2272; V<sub>flat</sub> for any bound system, x is bounded at ~0.02 in
            <em> every</em> sector at <em>every</em> &#x2113; <em>for the knee keyed on the host&apos;s V<sub>flat</sub> (ρ<sub>crit</sub> = A·V²)</em>
            &mdash; the knee is out of reach by ~40&times; with no
            fitted parameter. Verified on all five plotter disks (max over &#x2113;:
            1.7&times;10<sup>&minus;3</sup>&ndash;1.1&times;10<sup>&minus;2</sup>) and to four digits at Cassini and
            wide-binary scales; kernel-robust (Gaussian coefficient 0.00505, ceiling 3.8&times; lower still).
            <strong> This is the only galaxy-sector result on this site that depends on no estimator choice, no
            velocity definition, and no contested external measurement</strong> &mdash; every other one does.
            Sole escape: &#x03B2;<sub>J</sub> = 4.5 lifts x to 0.385, at 17&#x03C3; from the framework&apos;s own
            calibration &#x03B2;<sub>J</sub> = 1.1 &plusmn; 0.2. Does <em>not</em> add to the refutation count.
            <em>Scope:</em> the bound is about the A·V² knee only. The other knees
            in use on this site are fixed densities and are not bounded by it: the globular-cluster-measured 0.161, the
            solar/cluster joint window 0.0039&ndash;0.078 (γ-dependent), and Refracted Gravity&apos;s fitted knees. A knee keyed on
            the host&apos;s V<sub>flat</sub> is also a global quantity, so this corollary is not an instance of the local-density no-go.
            Derivation: <code>explorer/scripts/coarse_graining_length_universality.py</code>.
          </div>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0 0 0.75rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
              <li>Scope correction 2026-09-11 (simulated-visitor researcher persona): this page previously said the algebraic-coupling
              class is &ldquo;the class this framework belongs to,&rdquo; but the framework&apos;s field-equation form is outside
              the statement as written.</li>
              <li>The SPARC RAR &#x0394;BIC = +184 was cited in the list of routes against density keying until 2026-09-14.</li>
              <li>Precision 2026-09-08: the MOND-mapping sentence used to say the fit swapped &mu;&apos;s argument
              &ldquo;from g<sub>bar</sub>.&rdquo;</li>
              <li>Scope corrected 2026-07-27: an earlier version of the one-line sign statement claimed the result holds for{' '}
              <em>any</em> local-&rho; MOND mimic.</li>
              <li><strong>Attribution withdrawn 2026-07-27:</strong> the escapes paragraph previously stated that &ldquo;the
              &#x03C1;-vs-g<sub>bar</sub> mismatch is the standard reason screened scalars don&apos;t reproduce MOND.&rdquo; That
              attribution was never sourced, and the screening literature does not make it. Hinterbichler &amp; Khoury, PRL 104,
              231301 (2010) do not mention MOND, rotation curves, or dark matter anywhere; Joyce, Jain,
              Khoury &amp; Trodden, Phys. Rep. 568, 1 (2015) mention MOND once, attached to the{' '}
              <em>acceleration</em>-keyed (k-mouflage) screening class as a construction tool — the
              opposite valence; and the published reasons chameleon f(R) fails on SPARC are the
              f<sub>R0</sub> spread and core/cusp degeneracy (Naik, Puchwein, Davis &amp; Arnold, MNRAS
              480, 5211 (2018); MNRAS 489, 771 (2019)), not a variable mismatch.</li>
              <li>The field-equation paragraph used to say the completion &ldquo;conserves momentum&rdquo; and &ldquo;preserves
              EFE = 0 exactly&rdquo;; both were overstatements.</li>
              <li>Prior-art scope added 2026-07-27: the original wording said &ldquo;none exists,&rdquo; unqualified, which
              was false: the screening corpus, named as unwalked in that very paragraph, contains a counterexample.</li>
            </ul>
          </details>
          <Link href="/honest-assessment" style={{ fontSize: '0.85rem' }}>Full closure documentation in Honest Assessment &rarr;</Link>
        </div>

        {/* Artifact 2 (numbered 3 until 2026-09-14): The dim-4 LIV exclusion — transferable result */}
        <div id="dim4-liv" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #f59e0b', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>2. Dim-4 radiative LIV exclusion of absolute-time discrete substrates — a worked instance of a known no-go (Collins et al. 2004; Polchinski 2011)</h2>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <ValidationBadge status="untested" />
              <ValidationBadge status="audited-negative" />
            </div>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Untested: the time-of-flight face (dim &ge; 5, energy-dependent dispersion; this is <em>not</em> the dim-4 face, which time-of-flight cannot see), which is structurally unreachable. Audited-Negative: the
            preferred-frame / dim-4 face, a naturalness gap of 15&ndash;27 OOM with custodial escapes unexhibited.
          </p>

          {/* Citable result framing — what transfers beyond Synchronism */}
          <div style={{
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: '0.375rem',
            padding: '0.75rem 1rem',
            marginTop: '0.75rem',
            marginBottom: '0.75rem',
            fontSize: '0.85rem',
            color: 'var(--color-text-secondary)',
          }}>
            <strong style={{ color: '#f59e0b' }}>Transferable result (independent of Synchronism being correct):</strong>{' '}
            Any discrete absolute-time substrate without an added custodial boost-symmetry generates
            dimension-4 Lorentz-violating SME coefficients c<sub>μν</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup>{' '}
            at one loop (Collins, Perez, Sudarsky, Urrutia &amp; Vucetich, <em>PRL</em> 93, 191301, 2004 &mdash;
            author list corrected 2026-07-09; see revision notes).
            Existing bounds reach 10<sup>&#x2212;18</sup>–10<sup>&#x2212;30</sup> — a 15–27 OOM fine-tuning gap.
            The exclusion applies to any model whose defining commitment is an absolute preferred frame,
            regardless of the other details. A LIV/quantum-foundations referee can cite it as: excluded at its
            natural value, surviving only by fine-tuning or a custodial mechanism nobody has exhibited. That is a
            naturalness problem, not a data falsification of the framework. The distinction matters for the site&apos;s own
            epistemic discipline: &ldquo;refuted&rdquo; is reserved for data contradictions; this is a severe
            fine-tuning gap (matching the electroweak hierarchy problem in kind, if not in degree).
          </div>

          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Every other prediction in this framework either (a) reproduces MOND/ΛCDM/Zurek
            without discriminating content, or (b) faces a decisive constraint. The <strong>one channel that isn&apos;t
            MOND-or-Zurek</strong> is the substrate-discreteness Lorentz-violation signature
            (LIV). Its status has two faces — one that is genuinely unreachable, one that carries
            a severe naturalness gap under existing experiments:
          </p>

          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            Face 1 — Time-of-flight (dim≥5): three locks, genuinely unreachable
          </p>
          <ol style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', paddingLeft: '1.25rem', lineHeight: 1.7, marginTop: 0 }}>
            <li>
              <strong>Symmetry forbids the refutable channel</strong> <em>(under assumed reflection-symmetric substrate)</em>.{' '}
              The substrate dispersion relation is even in k (lattice reflection symmetry), so the leading
              LIV correction is <em>quadratic</em> (n=2) — no linear (n=1) term. Current GRB time-of-flight
              bounds put n=1 LIV <em>above</em> the Planck scale (LHAASO GRB 221009A 2024:
              E<sub>QG,1</sub> &gt; 10 E<sub>Pl</sub> at 95% confidence, arXiv:2402.06009 abstract, read 2026-11-11; this page said 5.9 until then, a figure with no source on file; Fermi-LAT: &gt; 7.6 E<sub>Pl</sub>, not re-read).
              <em>Note: Lock 1 holds only if the substrate has reflection symmetry. A parity-breaking
              discretization restores the n=1 term — which is already refuted. The choice of
              even-k symmetry is an assumption, not a derivation.</em>
            </li>
            <li>
              <strong>The same symmetry pins the prediction below reach.</strong> n=2 sits at
              E<sub>QG,2</sub> &#x2248; E<sub>Pl</sub>, while the current bound is
              E<sub>QG,2</sub> &gt; 6&times;10<sup>&#x2212;8</sup> E<sub>Pl</sub> (LHAASO 2024)
              — a gap of ~10<sup>7</sup>. Foreseeable GRB instruments gain factors of a few per
              event; closing 10<sup>7</sup> is not a foreseeable-instrument prospect.
            </li>
            <li>
              <strong>Non-uniqueness makes it non-confirming even if reached.</strong> n=2
              discrete-substrate LIV is generic to LQG and causal-set models; a detection would
              read as &ldquo;quantum gravity,&rdquo; not as Synchronism specifically.
            </li>
          </ol>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            Face 2 — Preferred frame + dim-4: <strong>CPSU 2004 naturalness gap</strong> (c<sub>&#x03BC;&#x03BD;</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup> at one loop, 15–27 OOM above bounds; custodial escapes unexhibited)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            A discrete substrate with absolute time picks out a preferred (CMB-rest) frame. Preferred-frame
            physics shows up at <strong>dimension four</strong> — the renormalizable, <em>non-Planck-suppressed</em>{' '}
            level — via two channels:
          </p>
          <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', paddingLeft: '1.25rem', lineHeight: 1.7 }}>
            <li>
              <strong>Species-dependent limiting speed (SME c<sub>μν</sub>).</strong> A dim-4
              operator ω²=m²+(1+c<sub>LIV</sub>)k² is <em>even in k</em> — the even-k symmetry
              does <em>not</em> forbid it. Existing bounds: |c<sub>LIV</sub>| ≲ 10<sup>&#x2212;18</sup>{' '}
              (cavity Michelson–Morley rotating resonators) to ~10<sup>&#x2212;22</sup>–10<sup>&#x2212;29</sup>{' '}
              (Hughes–Drever clock-comparison experiments). These are tabulated annually in the{' '}
              <em>SME Data Tables</em> (Kostelecký &amp; Russell, <em>Rev. Mod. Phys.</em> 83, 11 (2011), updated 2024).
              The framework&apos;s absolute-time / universal-clock commitment gives up boost invariance —
              the minimal custodial protector against radiative generation of this coefficient
              (Collins, Perez, Sudarsky, Urrutia &amp; Vucetich, <em>PRL</em> 93, 191301 (2004)).
              <strong> Verdict: severe naturalness/fine-tuning gap (CPSU 2004).</strong>{' '}
              Computation (2026-06-26 explorer): tree-level c<sub>&#x03BC;&#x03BD;</sub>=0 by single-substrate universality (no species-dependent k² coefficient at tree level). One-loop correction is UV-dominated and Planck-cutoff-independent: c<sub>&#x03BC;&#x03BD;</sub>&nbsp;~&nbsp;&#x03B1;/&#x03C0;&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup>. Existing bounds: ≲10<sup>&#x2212;18</sup> (cavity MM), ≲10<sup>&#x2212;29</sup>–10<sup>&#x2212;30</sup> (nucleon comagnetometer). Fine-tuning gap: <strong>15–27 orders of magnitude</strong>. Two standard perturbative custodial escapes exist in the literature but are unexhibited in this framework: (1) <strong>SUSY</strong> (Groot Nibbelink &amp; Pospelov, <em>PRL</em> 94, 081601, 2005): forbids dim-3/4 Lorentz-violating (LV) operators entirely (LV here is Lorentz violation, not the external reviewer called LV on Research Philosophy); (2) <strong>Anisotropic scale-hierarchy</strong> (Pospelov &amp; Shang, <em>PRD</em> 85, 105001, 2012): demonstrated for Hořava–Lifshitz gravity (the canonical absolute-time class) — separates the LV-generating scale from the electroweak scale via Λ_HL ≪ M_pl, suppressing SM-sector LV perturbatively without restoring boost invariance. The framework adopts neither: single-substrate universality is itself the obstacle to a Λ_HL ≪ M_pl scale separation. <strong>Computed on a lattice (explorer 2026-11-21):</strong> a one-loop Yukawa calculation with two species given equal speeds at tree level gives a speed difference of zero (to 10<sup>&minus;13</sup>) when time and space share one lattice spacing, and a finite one that does not vanish as the spacing goes to zero when they differ (&minus;0.27 and +2.46 in units of y&sup2;/16&pi;&sup2; for time steps twice and half the spatial spacing). That symmetric point exists only for a Euclidean (path-integral) lattice, not for a real-time tick. Whether the Collins et al. argument can be evaded at all has a published exchange that this section did not cite until 2026-12-01: Gambini, Rastgoo &amp; Pullin (arXiv:1106.1417) argue that non-perturbative treatments may produce Lorentz violations of a kind that need not show up at low energy, and Polchinski&apos;s comment (arXiv:1106.6346) replies that their models do not capture the relevant physics and that almost all Lorentz-violating theories are ruled out by low-energy tests, &ldquo;the only known exceptions&rdquo; being based on supersymmetry. Both full texts were read on 2026-12-01 (explorer). Their model is the same construction: a Euclidean lattice with spacing a in space and b&middot;a in time, where &ldquo;if one takes the same spacing in space and in time, the integral vanishes by symmetry reasons&rdquo;. Polchinski&apos;s objection is that a Lorentzian lattice with equal steps &ldquo;has no such enhanced symmetry&rdquo;, and his footnote credits Collins et al. with raising it first. So the zero at equal spacings and the &ldquo;Euclidean only&rdquo; caveat above restate that exchange. What the in-house run adds is narrow: explicit values at fixed unequal ratios. Gambini et al. let the ratio tend to 1, so their effect vanishes in the continuum limit, and Polchinski asserts the large effect at unequal steps without computing it. Their reply belongs here too: any regulator that &ldquo;preserves the invariance at the dominant order in the ultraviolet regime will behave like the calculation we carried out&rdquo;; Polchinski&apos;s answer is that this puts the smallness in by hand. The in-house result sits on Polchinski&apos;s side. The same effect appears at strong coupling in real lattice QCD: Edwards, Jo&oacute; &amp; Lin (PRD 78, 054501, 2008) need bare anisotropies 4.3 for the gauge field and 3.4 for the quarks to make both come out at 3.5, about 25% apart. A substrate would need the same per-species tuning, to 10<sup>&minus;18</sup> or better.{' '}
              Status: <em>open custodial-mechanism gap, not a closed refutation.</em> <strong>Why not &ldquo;refuted&rdquo;, argued:</strong> in the LV literature an effective theory that predicts c<sub>&#x03BC;&#x03BD;</sub> ~ &#x03B1;/&#x03C0; with no protecting mechanism counts as excluded, and on that reading the <em>minimal</em> completion (single substrate, absolute time, Standard-Model couplings) is excluded at its natural value; the research ledger records it that way. The framework as a whole is not counted refuted only because it specifies no interacting completion, so there is no EFT whose coefficient can be computed beyond that minimal one. That is a debt, not a defence: until a custodial mechanism is exhibited, &ldquo;not refuted&rdquo; here means &ldquo;not yet specified enough to refute&rdquo;.
            </li>
            <li>
              <strong>Velocity-anisotropic phase-transition threshold (Phase-16, 2026-06-24).</strong>{' '}
              If identity thresholds are fixed in the substrate/CMB frame, Earth&apos;s motion (v ≈ 370 km/s,
              β ≈ 1.2×10<sup>&#x2212;3</sup>) produces a fractional-frequency anisotropy: dipole ∼β ≈ 1.2×10<sup>&#x2212;3</sup>,
              quadrupole ∼β² ≈ 1.5×10<sup>&#x2212;6</sup>. Cavity-MM and clock-comparison experiments bound
              this at 10<sup>&#x2212;18</sup>–10<sup>&#x2212;22</sup>. The prediction is <strong>12–19 orders of
              magnitude above existing limits</strong>. Escape: co-moving thresholds — survivable but non-novel
              (recovers standard SR with zero new content).
            </li>
          </ul>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', fontStyle: 'italic', marginBottom: '0.25rem' }}>
            These are two distinct LIV operators: Face 1 (dim≥5 dispersion, time-of-flight) and Face 2 (dim-4 SME c<sub>&#x03BC;&#x03BD;</sub>, preferred-frame). Reading the badges together &mdash; &ldquo;structurally unreachable&rdquo; and &ldquo;naturalness gap&rdquo; &mdash; is not a contradiction. The protected channel cannot discriminate (non-unique, ~10<sup>7</sup> below reach); the preferred-frame channel carries a severe fine-tuning requirement. The framework&apos;s absolute-time commitment is the source of both.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Net:</strong> the time-of-flight face is symmetry-protected and unreachable (three locks stand). The threshold-kinematics face of the same quadratic term is <em>at</em> reach (explorer 2026-11-22; see the table row above).
            The preferred-frame / dim-4 face carries a <strong>severe naturalness gap</strong> (c<sub>&#x03BC;&#x03BD;</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup>, 15–27 OOM above existing bounds; CPSU 2004) — and it is the framework&apos;s defining commitment (absolute time) that generates it. This is the framework&apos;s only non-MOND, non-Zurek channel. Standard perturbative escapes (SUSY, anisotropic scale-hierarchy) exist in the literature but are unexhibited in the framework; without one, the naturalness gap is unresolved.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            Research lineage: PREDICTIONS.md B7 / Phase-12 / Phase-13 / Phase-16 in the{' '}
            <a href="https://github.com/dp-web4/Synchronism" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>
              Synchronism research archive
            </a>.{' '}
            Dim-4 c<sub>μν</sub> coefficient computed (2026-06-26): radiative value ~α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup>, 15–27 OOM above existing bounds (CPSU 2004 naturalness problem, not a data-driven refutation). For the framework to survive this channel, an unexhibited custodial mechanism must be specified — known candidates are SUSY (Groot Nibbelink &amp; Pospelov 2005) and anisotropic scale-hierarchy (Pospelov &amp; Shang 2012, demonstrated for Hořava–Lifshitz). This is the framework&apos;s most severe naturalness constraint (framing corrected per 2026-06-30 explorer audit; see revision notes).
          </p>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.35rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
              <li>Author list corrected 2026-07-09: CPSU 2004 was previously misattributed to Gambini &amp; Pullin, who are not
              authors on this paper.</li>
              <li>Corrected framing per 2026-06-30 explorer audit: earlier versions mislabeled this &ldquo;refuted&rdquo; and
              &ldquo;doubly-obstructed&rdquo; — both overstatements.</li>
            </ul>
          </details>
        </div>

        {/* Artifact 3 (numbered 4 until 2026-09-14): B1 CHSH check */}
        <div id="chsh" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-violet)', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>3. CHSH substrate check — Bell&apos;s theorem illustrated, plus two nonlocal construction nulls (Bet B1, executed)</h2>
            <ValidationBadge status="failed" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Failed: S &le; 2 in every construction built (executed 2026-06-21 / 2026-07-06). The local arm stays at 2 because it is local (factorisable): that is Bell&apos;s theorem. No-signaling alone would allow up to 2&radic;2 (quantum) or 4 (a PR box). The two nonlocal arms stay at 2 for a construction reason: their grid mixing turned out to be equivalent to relabelling the measurement angles. It is counted among
            the 6 as a theorem-level check, not as an executed refutation of the substrate class.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            The framework&apos;s substrate ontology was tested against Bell by direct CHSH simulation
            (kuramoto-lattice-suite, research-ledger bet B1), with freely chosen settings and
            measurement only through observer-pattern phase-lock. Results:{' '}
            <strong>no construction exceeded the local bound S = 2 without signaling</strong> (quantum mechanics
            reaches 2&radic;2 &asymp; 2.83): local construction S = 1.98; nonlocal-grid construction stuck at the
            bound, S &equiv; 2.00, at every coupling strength with zero signaling (a uniform shared phase is gauge-equivalent
            to relabeling the measurement angles — smooth single-grid mediation stays local-realist);
            a global-clock construction reaches S = 2.67 only by also signaling. The 2026-07-06 run
            extends the cap to the framework&apos;s <em>own</em> saturation-gated Intent-density
            substrate (S = 1.85 &le; 2, no signaling). On the local constructions the cap is Bell&apos;s theorem for any
            real-valued local-realist model, not an artifact of the phase substrate.{' '}<strong>The registered bet (research ledger B1, verbatim):</strong> &ldquo;a substrate measured only via an observer-pattern&apos;s phase-lock to a target (free CHSH setting choice) reproduces quantum correlations without superluminal signaling&rdquo;; &ldquo;refuted if observer-relative statistics obey CHSH S &le; 2 OR if violation only appears with signaling / superdeterminism.&rdquo; <strong>Run sizes:</strong> 400,000 trials per setting pair (local, nonlocal-grid and density-substrate scripts), 200,000 (global clock); the statistical error on S is about &plusmn;0.005 (binomial error on each correlator; the scripts do not report it, this is our estimate). The nonlocal-grid sweep reads 2.000&ndash;2.004 over ten couplings, i.e. 2 within error: a deterministic local strategy at the standard angles reaches exactly 2, which is what an angle relabelling leaves you with. The global-clock 2.67 is <em>not a Bell test</em>: once a model signals, any S up to 4 is available, so that arm shows only that this construction signals (setting-dependence of the far marginal 0.43). (Added 2026-10-13, from a simulated-visitor researcher persona who asked for the bet and the error bars.){' '}
            <strong>Scope, matching{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
            (2026-09-11):</strong> the local arm <em>illustrates</em> Bell&apos;s theorem and adds nothing to it. The two
            nonlocal constructions built (the grid, whose setting dependence is a relabeling, and the clock, which exceeds 2
            only by signaling) are <em>construction nulls</em>, facts about those constructions and not about the
            substrate class. Hidden-communication substrates were not built. The local constructions are excluded by data, not only by theorem: loophole-free experiments measure S = 2.42 &plusmn; 0.20 (Hensen et al. 2015, Nature 526, 682). And the hidden-communication class is constrained without being built: Bancal et al. 2012 (Nature Physics 8, 867) show that influences at any finite speed above c permit signalling, and Salart et al. 2008 bound the speed above 10<sup>4</sup>&nbsp;c in preferred frames where Earth moves slower than 10<sup>&minus;3</sup>&nbsp;c. The framework&apos;s nearest-neighbour update moves influence at most one cell per tick, so only a global, instantaneous update survives, which is Bohm-class (added 2026-11-20, researcher simulated-visitor persona; abstracts read). Toner &amp; Bacon (PRL 91,
            187904, 2003) reproduce singlet correlations from local variables plus one hidden bit per trial, with no
            observable signaling. Nothing here is a theorem about nonlocal substrates. The triptych A (real-local) = 2 &lt; B (Born-rule cos&sup2;
            projection) = 2&radic;2 &lt; C (PR-box) = 4 localizes the Tsirelson value as the fixed
            point of the projection law — reachable only by importing Hilbert-space structure wholesale.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <strong>Honest classification (sharpened 2026-07-18, simulated-reader review (researcher persona)): the number is a
            corollary, the lesson is what transfers.</strong> S &le; 2 was the <em>guaranteed</em> outcome for
            any no-signaling local-realist construction — Bell&apos;s theorem functioning as designed — so the
            simulations are pedagogy plus a registered bet honestly lost, not a new result. What transfers is
            the worked lesson: &ldquo;our substrate is nonlocal by construction, so Bell doesn&apos;t
            apply&rdquo; is a recurring move in emergent-QM proposals, and this is a minimal executed
            counterexample — declaring the substrate nonlocal does not evade Bell, it chooses the nonlocal
            horn, and the construction must then produce a non-relabelable, <em>conditional</em>{' '}
            setting-dependence (as Toner&ndash;Bacon&apos;s hidden bit does) or stay at S &le; 2. Cite it for that lesson, not for the number. Full
            construction detail and the open Born-rule problem on{' '}
            <Link href="/two-reframes" style={{ color: 'var(--color-accent-blue)' }}>Two Reframes</Link>.
          </p>
        </div>

        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>Referee-relevant structural gap — C has no
          measurement protocol:</strong>{' '}
          no protocol maps any laboratory or astronomical observable to the coherence value C, in any
          domain (the consciousness kill criterion named EEG phase coherence — a quantity the framework
          says C is <em>not</em>; BCS condensates sit at C &#x2248; 0). Combined with N<sub>corr</sub> being
          asserted rather than counted on all 17 scales, C is <strong>doubly unanchored</strong>: inputs
          asserted, output unmeasurable. This is why several claims are labeled{' '}
          <em>unrunnable as stated</em> rather than untested — a third category beyond
          refuted/untested. The only data contact is galaxy rotation, where C&apos;s parameters are fit
          to the prediction target.
        </div>

        {/* Artifact 4 (numbered 5 until 2026-09-14): density-keyed unidentifiability no-go (promoted 2026-09-06 from Parameter Derivations item 7) */}
        <div id="unidentifiability" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #8b5cf6', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>4. Density-keyed unidentifiability &mdash; when the knee sits above the sampled density, the interpolant is unmeasurable</h2>
            <ValidationBadge status="audited-negative" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Audited-Negative: executed 2026-09-03; the statement does not depend on the framework.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>Statement.</strong> For any algebraic modification of gravity keyed on local density,
            g<sub>obs</sub> = g<sub>bar</sub>/&#x03B5;(&#x03C1;) with a saturating &#x03B5; whose knee &#x03C1;<sub>c</sub> is
            calibrated above galactic midplane densities (here &#x03C1;<sub>crit</sub> &asymp; 10&sup3; M<sub>&#x2609;</sub>/pc&sup3;
            at V = 200 km/s against ~0.1 M<sub>&#x2609;</sub>/pc&sup3; in the solar neighbourhood), rotation-curve data sample
            only x = &#x03C1;/&#x03C1;<sub>c</sub> &#x226A; 1, where &#x03B5; equals its own linearisation to better than
            observational precision. The shape parameter and the knee normalisation then enter only through their
            product: the model has <em>one</em> measurable number, and it is the floor.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Numbers (SPARC, explorer 2026-09-03).</strong> SPARC samples x at a median of ~7&times;10<sup>&minus;5</sup>;
            C = &#x03B3;x holds to 1.8% at worst, 0.22&times; the data&apos;s precision on C. Fisher correlation
            &#x03C1;(ln&#x03B3;, ln A) = +1.000000. Moving &#x03B3; by 40&times; and A by 10&#x2079; changes &#x03C7;&sup2;/N by
            1.07&ndash;2.7&times;; moving the boost floor changes it by 6.35&times;10&#x2074;. The galaxy data measure the
            ceiling and nothing else.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Transferability and the counter-example.</strong> This applies to any &#x03B5;(&#x03C1;) model with a knee
            above ~10<sup>&minus;2</sup> M<sub>&#x2609;</sub>/pc&sup3;. Refracted Gravity (Matsakos &amp; Diaferio 2016;
            Cesare et al. 2020) is the contrast case: its permittivity &#x03B5;(&#x03C1;) is the <em>same family</em> as this
            framework&apos;s C<sub>&#x03A9;</sub> (the floored x/(1+x) form is RG at Q = ½ exactly; the tanh-log compander matches it
            only at γ = Q = ½ with the knee rescaled 2×; qualifier added 2026-09-16) but its knee is fitted <em>inside</em>{' '}
            the sampled range, so its shape parameters are identifiable and were measured. Same equation, one identifiable
            and one not, decided entirely by where the knee was placed &mdash; which is the citable point.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            <strong>Honest novelty statement:</strong> the identifiability logic is standard (a linearised model cannot
            constrain its nonlinearity); what is new is the executed Fisher analysis on the specific framework and the
            placement of Refracted Gravity as the identifiable member of the same family. A researcher persona
            (2026-09-06) called this &ldquo;a two-page note, not a subsection&rdquo; (promoted 2026-09-06; see revision notes).
            The full Fisher matrix is not yet written up as a standalone artifact &mdash; seeded to the
            explorer track.
          </p>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.35rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            Until its promotion on 2026-09-06 this result lived under item 7 of{' '}
            <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>.
          </details>
        </div>

        {/* Artifact 5 (numbered 6 until 2026-09-14): globular-cluster exclusion window */}
        <div id="gc-window" className="card" style={{ marginBottom: '1.5rem', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>5. Globular-cluster exclusion window on the knee of any density-keyed gravity law &mdash; a conditional (L2) null, quoted as residuals</h2>
            <ValidationBadge status="audited-negative" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Audited-Negative: executed 2026-09-07 on the Baumgardt &amp; Hilker 2018 catalogue. The bound does not depend on
            the framework.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>Citable form:</strong> for any theory of the form g = g<sub>N</sub>/C(ρ) with a floored tanh-in-log-density
            switch (the same family as Refracted Gravity&apos;s permittivity, but <em>identical</em> to it only at γ = Q = ½ with the
            knee rescaled 2×: below the knee the tanh-log form is linear in ρ at every γ, while RG goes as ρ<sup>2Q</sup>),{' '}
            <em>evaluated under L2 dynamics (algebraic, or the field equation without striction), on each cluster in isolation, with no smoothing (D ≲ 10 pc), without potential escapers, and on a post-hoc ratio criterion with no σ</em>,
            the outer velocity-dispersion slopes of 42 Galactic globular clusters exclude a knee density
            <strong> ρ<sub>c</sub> ∈ 0.1–300 M<sub>☉</sub>/pc³ (6.8×10⁻²⁴ – 2×10⁻²⁰ g/cm³)</strong> at a switch sharpness
            γ = 0.489 (Hill index 2γ ≈ 1 in (1+ρ/ρ<sub>c</sub>), not in ρ/ρ<sub>c</sub>), narrowing to 0.5–100 M<sub>☉</sub>/pc³ at γ = 2. &ldquo;Excluded&rdquo; = slope mismatch
            more than twice that of MOND with the external field effect, which these data admit (−0.093 vs Newtonian −0.057). Stated without a
            ratio, that is a mean outer-slope residual beyond ≈ 0.19 in magnitude; each mean carries ±0.027 (statistical only).
            <strong> Citable numbers, residual form (2026-09-24):</strong> density law −0.196 to −0.199 ± 0.027 after refitting the mass
            scale under the law itself (−0.211 on catalogue masses); MOND+EFE −0.093; MOND without EFE −0.245; Newton −0.057 (King-like) or
            +0.021 ± 0.027 (Plummer). There is no systematic budget. <strong>Under L3 (striction included) this band does not hold:</strong> it becomes 0.031–0.196 M<sub>☉</sub>/pc³ at γ = 0.489, with no passing knee, and the outer shells stop being bound (caveat iii below).
            <strong>Refracted Gravity is not excluded by this window</strong> (at globular-cluster densities only; its published covariant completion fails Cassini and lunar ranging, explorer 2026-10-22; its disc calibrations fail all 15
            Milky Way dwarf spheroidals by &ge; 3&sigma; and its elliptical calibration is in 2&ndash;4&sigma; tension on the equilibrium dwarfs,
            explorer 2026-10-21; see <Link href="/test-catalog#what-excluded-covers" style={{ color: 'var(--color-accent-blue)' }}>what &ldquo;excluded&rdquo; covers</Link>): its published ρ<sub>c</sub> = 10⁻²⁴·²⁵ g/cm³ = 0.0083
            M<sub>☉</sub>/pc³ lies below the excluded window, and every value in that set&apos;s 1σ range
            (0.0052–0.0158 M<sub>☉</sub>/pc³) scores within MOND+EFE&apos;s mismatch on the same statistic. <em>Provenance:</em> 0.0083 (with ε₀ = 0.089, Q = 0.47) is RG&apos;s <strong>elliptical-galaxy
            (E0) calibration</strong>, Cesare et al. 2022 (arXiv:2102.12499), not the disc one. RG&apos;s DiskMass disc calibrations
            are ρ<sub>c</sub> = 7.4×10⁻⁴ (mean; ε₀ = 0.56, Q = 0.92) and 4.3×10⁻³ M<sub>☉</sub>/pc³ (joint fit; ε₀ = 0.661, Q = 1.79).
            Both also sit below the excluded window, so no verdict changes.
            <em> Two open caveats on the window itself (added 2026-09-16):</em> (i) the clusters were treated as isolated. Under the
            field equation ∇·[C∇Φ] = 4πGρ a cluster whose knee lies inside it refracts the Milky Way&apos;s field, a term these rows do
            not contain (see the next paragraph); (ii) the window assumes density is read pointwise or smoothed over ≲ 10 pc, and
            at that smoothing the same equation makes halo clusters orbit at ~0.6 of the field acceleration felt by diffuse tracers,
            which Milky Way cluster and star kinematics disfavour at ~2σ (post-hoc).
            <strong> (iii) The window is an L2 object.</strong> Under the action, with striction included (L3), the knee shell is 1.7&ndash;13&times; gravity
            in striction with net outward force. 18 of 27 verdicts on the γ&nbsp;=&nbsp;0.489 row change, the excluded band becomes 0.031&ndash;0.196&nbsp;M<sub>☉</sub>/pc³,
            no knee passes, and with Plummer tails up to 39 of 42 clusters have outward net gravity (explorer, 2026-09-16).
            <strong> (iv) Potential escapers</strong> (energetically unbound stars inside r<sub>t</sub>; Küpper et al. 2010; Claydon, Gieles &amp; Zocchi 2017)
            are the known Newtonian flattening of outer σ(r). They are not in the mock. <strong>(v) Not prospective:</strong> Session 611 registered
            γ only, and the knee, floor and dynamics were chosen after, and they span pass to excluded. The criterion is a post-hoc ratio with
            no σ. <strong>(vi) Newton-conditioning through the catalogue mass: checked 2026-09-19, small.</strong> A researcher
            reader objected that the Baumgardt &amp; Hilker masses are N-body fits to these same σ(r) profiles under Newton, so
            every alternative is graded against a Newton-tuned model. The mechanism is real: the outer slope is mass-independent
            under Newton only, and the published run used catalogue M with no free scale. Pre-registered control (site{' '}
            <code>d9d7beb</code>, identity reproduces &minus;0.057 / &minus;0.093 / &minus;0.245 / &minus;0.211 first): refitting
            one mass scale per cluster <em>under each law</em> moves the density-law residual &minus;0.211 &rarr; &minus;0.195 and its
            ratio 3.73&times; &rarr; 3.45&times; (&minus;7%); MOND without EFE 4.33&times; &rarr; 4.26&times;; MOND+EFE 1.65&times; &rarr; 1.67&times;.
            The reason is visible in the fitted scales: the inner bins sit far above the knee where every law is Newtonian, and
            they pin the mass (density-law &lang;f&rang; = 1.28 against Newton&apos;s own 1.36). Swapping the N-body half-mass radius
            for the photometric half-light radius moves the density residual &minus;0.199 &rarr; &minus;0.196. Pre-fixed verdict:
            the &ldquo;manufactured exclusion&rdquo; reading is <strong>refuted at this level</strong>. Two of the maintainer&apos;s
            five registered predictions failed (the fitted scale is above 1, not 0.35&ndash;0.8; and under Plummer the{' '}
            <em>ratio</em> moved 46% because its Newtonian denominator, +0.021&nbsp;&plusmn;&nbsp;0.027, is consistent with zero).
            That second miss is the useful one: <strong>the ratio-to-Newton statistic is unstable wherever Newton fits well</strong>.
            The residuals carry a statistical error (&plusmn;0.027 on each mean; the density law is 7.8 stat-σ from zero, Newton 2.1);
            what has no number is the systematic budget. Still unaddressed by this control: escapers, anisotropy, L3, and the
            N-body-derived r<sub>c</sub> of the King-like model. Cite it as an L2 window, not as an exclusion.
            This sits beside the boost-cap bound from SPARC dwarfs (B<sub>max</sub> &asymp; 7.5 at 3&sigma; for one disc, &asymp; 5.7 after a 153-disc trials correction, nuisances propagated; the often-quoted 13.7 is a sample maximum) as the second class-level constraint this
            program has produced.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Why globular clusters, and why the EFE is the discriminating variable:</strong> read algebraically
            (g = g<sub>N</sub>/C(ρ), exact for an isolated spherical cluster), a density-keyed law has no external field to appeal
            to. <em>Scope (added 2026-09-16):</em> under the field equation that is no longer true. The law is linear in Φ, so the
            Galactic field enters by superposition, refracted by the cluster&apos;s own C profile: a linear external-field
            dependence, not MOND&apos;s nonlinear one. Its size inside real clusters has not been computed on this data (the
            maintainer&apos;s order-of-magnitude check is in <code>maintainer/scripts/gc_external_field_refraction_estimate.py</code>). MOND with its EFE switched off scores −0.245 on the same statistic, statistically
            indistinguishable from the density law; MOND survives these clusters <em>because of</em> the EFE and for no other
            reason. So the clusters separate density-keyed from acceleration-keyed gravity on the profile <em>shape</em> even
            where the two predicted boost amplitudes are collinear (Pearson r = +0.87 across the population, because
            outer-halo clusters are also the diffuse ones). Prior-art screen: Cesare et al. 2022 used globular clusters as
            tracers of elliptical-galaxy potentials, not as self-gravitating systems crossing the knee. Honest scope: the ± is
            statistical only. Quote the residuals, not ratios to the Newtonian residual: under a Plummer profile Newton&apos;s own
            residual is +0.021 ± 0.027, consistent with zero, so ratios to it swing from 3.7× to 9× while the density residual stays
            put (corrected 2026-09-24; this line previously said the opposite, and{' '}
            <Link href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link> had the right form).{' '}
            <strong>Tides and the contested clusters:</strong> dispersion bins beyond 0.98 of the catalogue tidal radius (a model-computed column: Baumgardt &amp; Hilker tabulate Jacobi radii from Webb et al. 2013 eq. 8 using the N-body mass and a Newtonian Galactic potential, so the cut inherits Newtonian tides; source stated 2026-10-10) were
            cut, and constant anisotropy was scanned (β from −0.6 to +0.8). Tidal heating and unbound extra-tidal stars inside
            r<sub>t</sub> were <em>not</em> modelled. The ≥ 10-bin cut leaves 42 clusters at R<sub>GC</sub> ≤ 22 kpc. That
            removes the remote, isolated clusters where MOND is actually contested: NGC 2419 (Ibata et al. 2011; Sanders
            2012), Pal 14 and Pal 4, with 1–3 dispersion bins each in the catalogue. The window rests on inner-halo clusters.{' '}
            <strong>What this bound does not do (scope correction 2026-09-09):</strong> it does not combine with the
            solar-neighbourhood (Oort-limit) constraint into a joint no-go. Evaluated <em>at the same γ</em>, the two windows overlap everywhere from γ = 0.3 to 3: the clusters
            call the bottom of the solar window <em>ok</em> and its top <em>marginal</em>, leaving a joint window at
            ρ<sub>c</sub> ∈ 0.0039–0.0079 M<sub>☉</sub>/pc³ (γ = 0.489) and 0.0735–0.078 (γ = 2), sliding as
            e<sup>1/γ</sup> between them. <strong>Quote this window with its γ attached; it is meaningless without one.</strong> Full result,
            robustness table and the γ fork it opens for this framework specifically:{' '}
            <Link href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
          </p>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.35rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            Scope correction 2026-09-09: evaluating the two windows at the same γ is the step this program got wrong twice.
            A briefly-published claim that the globular-cluster and solar-neighbourhood windows are disjoint was a γ mismatch
            and is withdrawn.
          </details>
        </div>

        {/* Artifact 6: LLR Gdot/G no-go (promoted from the Tier 1 TEST-02 card 2026-10-27) */}
        <div id="gdot-llr" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #38bdf8', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>6. Solar-neighbourhood &#x0120;/G no-go for ambient-density-keyed G &mdash; a transferable null from lunar laser ranging</h2>
            <ValidationBadge status="audited-negative" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Audited-Negative: executed 2026-09-23 (explorer; pre-registered at site commit <code>80b8c9c</code> before the script,{' '}
            <code>density_keyed_gdot_solar_motion.py</code>). The bound does not depend on the framework. It lived only inside the{' '}
            <Link href="/tier-1-existing#TEST-02" style={{ color: 'var(--color-accent-blue)' }}>TEST-02 card</Link> until a researcher
            simulated-visitor persona asked (2026-10-27) why the cleanest framework-independent result on the site was not on this list.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>The statement.</strong> Write any law as G<sub>eff</sub> = G&middot;f(&rho;<sub>s</sub>), with &rho;<sub>s</sub> the matter
            density smoothed on a length &#x2113;. A boost shared by everything in one volume cancels in a same-instant ratio (which is
            why TEST-02&apos;s Gaia statistic is identically null on this branch), but not in time: the Sun moves at ~20 km/s
            (2&times;10<sup>&minus;5</sup> pc/yr) through its neighbourhood, so
            &#x0120;/G = (d ln f/d ln &rho;)&middot;(d ln &rho;<sub>s</sub>/dt). The second factor is <em>measured</em>, not assumed
            (explorer 2026-11-18, Gaia DR3 census to 30 pc, each star weighted by its radial velocity): <strong>2.3&times;10<sup>&minus;5</sup> yr<sup>&minus;1</sup> at
            &#x2113; = 1 pc</strong> (set by &alpha; Centauri and Barnard&apos;s Star), 1.7&times;10<sup>&minus;6</sup> at 3 pc, and <strong>4&ndash;8&times;10<sup>&minus;8</sup> at
            10 pc</strong>, where the 2,640 stars in the kernel average down as &radic;N. Lunar
            laser ranging gives &#x0120;/G = (7.1 &plusmn; 7.6)&times;10<sup>&minus;14</sup> yr<sup>&minus;1</sup> (Hofmann &amp; M&uuml;ller 2018),
            so at the 2&sigma; upper edge (|&#x0120;/G| &lt; 2.2&times;10<sup>&minus;13</sup> yr<sup>&minus;1</sup>) <strong>|d ln G<sub>eff</sub>/d ln &rho;<sub>s</sub>| &#x2272; 1&times;10<sup>&minus;8</sup> at
            &#x2113; = 1 pc, 1.5&times;10<sup>&minus;7</sup> at 3 pc and 3&ndash;6&times;10<sup>&minus;6</sup> at 10 pc</strong>; beyond ~30 pc the Galaxy&apos;s own radial
            density gradient and the Sun&apos;s inward motion set a floor of about 5&times;10<sup>&minus;5</sup>. <strong>Those numbers assume a smooth (Gaussian, &sigma; = &#x2113;) kernel</strong>, and
            the 1 pc rate comes from that kernel&apos;s tails reaching &alpha; Cen (1.34 pc) and Barnard&apos;s Star (1.83 pc). Under a sharp-edged (top-hat) kernel no star
            lies inside 1 pc, stars inside larger kernels are a constant, and the rate between star crossings is interstellar gas crossing the edge: the bound becomes
            4&times;10<sup>&minus;7</sup>&ndash;1&times;10<sup>&minus;5</sup> at 1 and 3 pc and <strong>1&times;10<sup>&minus;4</sup>&ndash;4&times;10<sup>&minus;3</sup> at 10 pc</strong> (the 10 pc gas rate is a
            cloud-edge model, the weakest input here). A star crossing a top-hat edge during the 48-year LLR span is a step LLR would see (chance 0.1&ndash;0.3 % at 1 pc, 8&ndash;23 % at 10 pc).
            <strong>Bound edition:</strong> Biskupek, M&uuml;ller &amp; Torre 2021 (Universe 7, 34; arXiv:2012.12032) give &#x0120;/G = (&minus;5.0 &plusmn; 9.6)&times;10<sup>&minus;15</sup> yr<sup>&minus;1</sup>,
            a 2&sigma; edge of 2.4&times;10<sup>&minus;14</sup>, 9.2&times; tighter than the 2018 value used above; every bound in this paragraph tightens by that factor
            (Gaussian 1&times;10<sup>&minus;9</sup> at 1 pc; top-hat 10 pc 1&times;10<sup>&minus;5</sup>&ndash;4&times;10<sup>&minus;4</sup>). So the bound sits at least about four orders below an O(1)
            sensitivity for a smooth kernel, and at least about 2.4 orders (2018) or 3.4 orders (2021) for a sharp-edged one (maintainer 2026-11-28,{' '}
            <code>llr_density_keyed_kernel_and_bound_edition.py</code>, pre-registered at <code>13639ec</code>, reusing the explorer&apos;s 11-18 and 11-27 inputs). (Until 2026-11-19 this line assumed a density e-fold over &#x2113; and printed
            1&times;10<sup>&minus;8</sup> to 1&times;10<sup>&minus;7</sup> for &#x2113; = 1&ndash;10 pc; the e-fold holds only at 1 pc, so the 10-pc end was 25&ndash;50&times; too strong.) (Until 2026-11-18 this line divided the LLR <em>central value</em>, 7.1&times;10<sup>&minus;14</sup>, and printed 4&times;10<sup>&minus;9</sup> to 4&times;10<sup>&minus;8</sup>, which is not an upper limit; a researcher persona caught it. The 68/74 count below is unaffected: its script uses a looser cut, 10<sup>&minus;12</sup> yr<sup>&minus;1</sup>.) <strong>Which density carries that gradient matters, and a referee will ask:</strong> an e-fold over 1&ndash;10 pc is the lumpy part of &rho;<sub>s</sub>, the individual stars and gas clouds that pass through the smoothing volume. If &rho;<sub>s</sub> is the total mass density and is smooth over 100 pc or more, the gradient is the Galaxy&apos;s and the bound is &#x2272; 5&times;10<sup>&minus;5</sup> (2&sigma;), about four orders below O(1), weaker near &#x2113; &asymp; 100 pc where disc terms can partly cancel. In the small-x regime of this framework&apos;s C, d ln C/d ln &rho; = 1,
            so the whole gradient lands on &#x0120;/G.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>What it kills.</strong> 68 of 74 density-keyed grid laws at &#x2113; = 1 pc (62 at 10 pc; Sun&apos;s own weight in the kernel, see (b&prime;) below), including every TEST-02
            &ldquo;Newtonian-null&rdquo; window, and an algebraic, pc-smoothed G<sub>eff</sub> = G&middot;f(&rho;<sub>s</sub>) evaluated at both Refracted Gravity
            calibrations&apos; knee values. <strong>Refracted Gravity as published:</strong> RG averages &rho; over a smoothing length D that it leaves
            free (Matsakos &amp; Diaferio 2016 &sect;2.2: &ldquo;tens of astronomical units or larger&rdquo;). For D &#x2273; 1 pc, &epsilon; is uniform across the solar
            system and G<sub>eff</sub> = G/&epsilon;(&rho;<sub>s</sub>) exactly, so this item tests RG itself. At D = 1&ndash;10 pc, LLR excludes all three published
            calibrations under all three in-repo readings of Eq. 4.1 (30&times; to 10<sup>7</sup>&times; the 2018 2&sigma; bound, smooth kernel). At D &#x2273; 30 pc only the DMS joint
            calibration survives the 2018 bound, and only if the smoothed solar density is &#x2273; 0.06 M<sub>&#x2609;</sub> pc<sup>&minus;3</sup>; under Biskupek et al. 2021 it is
            excluded too (2.3&ndash;5.2&times;), and it fails the dwarf-spheroidal leg on file. RG&apos;s papers write &epsilon; as tanh[ln(&rho;/&rho;<sub>c</sub>)<sup>Q</sup>] (the Q&middot;ln reading,
            checked against the authors&apos; LaTeX, explorer 2026-11-27). <strong>Kernel shape is the escape:</strong> with a sharp-edged kernel, D &asymp; 1 pc (DMS joint 0.03&ndash;0.9&times;
            the 2018 bound) and D &asymp; 10 pc (both DMS calibrations straddle it) loosen; D = 2&ndash;5 pc stays excluded under both bound editions, and a kernel holding a fixed number
            of nearest stars makes the bound stronger (4&times;10<sup>3</sup>&ndash;5&times;10<sup>7</sup>&times;). Below about 0.5 pc the local tests pass (because the Sun&apos;s own weight saturates &epsilon;, see (b&prime;) below), but RG&apos;s galaxy fits were never computed there: &epsilon; would follow the interstellar
            medium&apos;s phase structure, and the verdict there is <em>untested</em>. The D &rarr; 0 reading, which Matsakos &amp; Diaferio disclaim, also fails
            (the 2026-09-15 Earth&ndash;Saturn check). Explorer 2026-11-20, pre-registered, one AI session, not reviewed, RG authors not contacted. The six
            survivors are &#x03B3; = 2 laws with &rho;<sub>c</sub> &le; 10<sup>&minus;3</sup> M<sub>&#x2609;</sub>/pc&sup3;, Newtonian to
            10<sup>&minus;8</sup> at the Sun. Even the floored units-hybrid knee (&rho;<sub>crit</sub> = 0.029&middot;V&sup2; &asymp; 650
            M<sub>&#x2609;</sub>/pc&sup3;, &#x03B3; = 2; a units slip no archive fit uses, labelled &ldquo;published&rdquo; here until 2026-11-20) fails, and the archive&apos;s
            own 0.028&middot;V<sup>0.5</sup> (x &asymp; 0.2 at the Sun, d ln C<sub>f</sub>/d ln &rho; &asymp; 0.36 at &#x03B3; = 2) fails by far more. At the hybrid: d ln C<sub>f</sub>/d ln &rho; = (1&minus;&Omega;<sub>m</sub>)&middot;&#x03B3;x/C<sub>f</sub>
            &asymp; 7&times;10<sup>&minus;4</sup> at the solar x &asymp; 1.5&times;10<sup>&minus;4</sup>, about five orders above the 2&sigma; bound at 1 pc and two above it at 10 pc.
            Under the action-derived (L3) dynamics the field equation is unchanged, so the bound carries over exactly (explorer 2026-10-19).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Assumptions that must travel with it.</strong> (a) The smoothing length &#x2113; &isin; [1, 10] pc, which is also what
            the wide-binary null needs (&#x2113; &#x226B; 10&#x2074; AU) and what the galaxy fits&apos; smooth profiles need (&#x2113; &#x2273; 1 pc).
            (b) &rho;<sub>s</sub> includes the discrete stellar neighbourhood. At &#x2113; &asymp; 1 pc the rate is set by the nearest stars
            (and is epoch-specific: &alpha; Cen is still approaching, closest in ~28 kyr, which does not matter for a 50-year baseline); at larger
            &#x2113; it averages down as &radic;N (Gaia DR3 census, explorer 2026-11-18). If &rho;<sub>s</sub> is a smooth stellar-plus-halo density
            on &ge; 100 pc, the Galaxy&apos;s radial gradient sets the rate and the bound is ~5&times;10<sup>&minus;5</sup>, about four orders.
            <span id="llr-sun-in-kernel" style={{ scrollMarginTop: '5rem' }}><strong>(b&prime;) The Sun is inside &rho;<sub>s</sub>.</strong></span> Its own kernel weight
            (0.063 M<sub>&#x2609;</sub>/pc&sup3; at &#x2113; = 1 pc for a Gaussian kernel, 0.24 for a 1 pc top-hat; the stars-plus-gas background is about 0.05) has been in
            every run since 2026-09-23, and no page said so until a researcher reader pass asked on 2026-12-01. For an Earth&ndash;Moon test the Sun is a
            neighbouring mass, not the system&apos;s own body, so no local rule removes it; a kernel that left it out would need a rule about which bound
            system the laboratory belongs to, and no density-keyed law on file has one. The Sun&apos;s weight is constant in time, so it dilutes the
            fractional drift: taking it out <em>tightens</em> the bound, 2.2&times; at 1 pc, 14&times; at 0.5 pc, 1.05&times; at 3 pc (top-hat: 5.6&times;, 1.14&times;, 1.005&times; at 1, 3, 10 pc).
            The count both ways at 1 pc: <strong>68 of 74 with the Sun in, 70&ndash;72 with it out</strong> (the 10<sup>&minus;12</sup> cut the count was registered under); under Biskupek et al. 2021, 71&ndash;72 in and 74 out (ranges are over the two density inventories on file).
            At 3 pc and above nothing excluded becomes allowed under either published bound.
            <strong>Below about 0.3 pc every law passes only because the Sun&apos;s own weight (64 M<sub>&#x2609;</sub>/pc&sup3; at 0.1 pc) saturates it:</strong> with
            the Sun in, 0 of 74 are excluded at 0.1 pc; with it out, the edge of the local interstellar cloud alone excludes 69&ndash;74. So the sub-parsec
            &ldquo;pass&rdquo; is the star&apos;s own C &asymp; 1 bubble, not a property of the law. Inside that window, under L2 only, the law also keys on
            interstellar phase: warm HI would rotate faster than molecular gas and stars, while Milky Way terminal velocities show CO 7 km/s above HI and
            stars within 5&ndash;15 km/s of it, which excludes 18&ndash;21 of the 74 laws (split &ge; 20% at a warm density of 0.4 cm&#x207B;&sup3;; 27&ndash;29 at 0.2);
            under L3 there is no split (explorer 2026-12-02; <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>Test Roadmap</Link>, &ldquo;no test ID&rdquo; list) (explorer 2026-12-01, pre-registered at <code>f545629</code>, 6 predictions held and 1 failed in one cell of twelve;{' '}
            <code>explorer/scripts/llr_self_term_in_and_out.py</code>; one AI session, not reviewed).
            (c) The coupling is keyed on the <em>ambient</em> density, smoothed over more than the Earth&ndash;Moon&ndash;Sun bodies. Screened couplings
            (chameleon, symmetron, stiff-field) and couplings keyed on each body&apos;s own density or potential escape, because each body pins the field
            to its interior value; this framework cannot use that escape, since its own wide-binary and galaxy fits need &#x2113; &#x226B; 10&#x2074; AU.
            <strong> Escapes:</strong> a relaxation-time law (&tau; &#x2273; 83 Myr, which is a different, orbit-averaged law), or C as a
            field with its own dynamics (covariant Refracted Gravity&apos;s route; that theory itself fails the same &#x0120;/G bound by &ge; 900&sigma;, 2026-10-23. Screening assumption, stated: on this project&apos;s weak-field reduction the covariant completion&apos;s scalar obeys an exactly linear equation, &omega; = &minus;1 Brans&ndash;Dicke with a 2.2&nbsp;Gpc range, so the high-density saturation of RG&apos;s original permittivity, which would act like screening, is not in the covariant theory, and its cosmological &#x0120;/G &ge; 0.99&nbsp;H&#x2080; reaches the Moon unscreened. That reduction is an in-house computation, unchecked outside this project, and it contradicts the authors, who present the theory as viable in the Solar System; read the &sigma; as conditional on it (<Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>, Refracted Gravity row). Screening note added 2026-11-30). <strong>Scope:</strong> the archive ledger counts this as a second root of the density-keyed row,
            not a seventh refutation; on this page the question is what an outsider can cite, and on that axis this is the cleanest item.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Prior art.</strong> Both ingredients are published: converting a spatial gradient times the observer&apos;s motion into a
            laboratory drift is Berengut &amp; Flambaum 2010 (eq. 4, for the fine-structure constant), and couplings keyed on the ambient matter
            density are Olive &amp; Pospelov 2008 (eq. 2.7, with G<sub>N</sub> held fixed). Applying LLR to a G keyed on parsec-smoothed ambient
            density was <em>not found</em> in twelve sources read (six on 2026-11-18; on 2026-12-01 Uzan 2011 &sect;4, &sect;5.4.2 and &sect;6, Shaw &amp; Barrow 2006 I and II,
            Clifton, Mota &amp; Barrow 2005, two Mota &amp; Barrow 2004 papers, and Barrow &amp; O&apos;Toole 2001). The nearest neighbours, each one step away:
            Shaw &amp; Barrow 2006 I &sect;VIII (gr-qc/0512022), where interstellar matter flowing past the Sun enters the local rate of a field that carries G, as a fractional
            correction of order 10<sup>&minus;14</sup> n to a cosmological rate, not as a bound on a density response; Uzan 2011 &sect;6.1 (arXiv:1009.5514), a seasonal signal for clocks
            moving in the Sun&apos;s potential, with coefficients for &alpha;, &mu; and quark masses and none for G; and Barrow &amp; O&apos;Toole 2001 (astro-ph/9904116), where local density sets the
            local value and rate of G for static observers, with no lunar ranging. Coverage limits: Uzan was read in arXiv v1, those sections in full and the rest by keyword;
            the long matched-asymptotics sections of Shaw &amp; Barrow were keyword-searched only. &ldquo;Not found in twelve sources&rdquo; is not &ldquo;new&rdquo;.
          </p>
        </div>

        {/* Not citable: DESI mechanism-class (retitled 2026-10-27; mechanism withdrawn 2026-08-11) */}
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #ef4444' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Not citable: the DESI growth-suppression negative (mechanism withdrawn 2026-08-11; kept as a power calculation)</h2>
            <ValidationBadge status="failed" label="Disfavored 2.4σ on σ₈ (a GR-conditioned statistic); ~1.5σ on the registered fσ₈(z=0.51); underpowered as registered; post-hoc, not counted as a refutation" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            <strong>Not citable (2026-10-27):</strong> the mechanism behind the 0.418 (Session 107&apos;s G<sub>local</sub>/G<sub>global</sub>)
            was withdrawn in the archive on 2026-08-11, and the executed uniform G/C reading moves growth the other way (+21%, 2026-10-12);
            a null for a mechanism nobody holds is not a citable negative. What remains is a power calculation: the DR2 kill branch fires
            under 1% of the time if &Lambda;CDM is true. Same badge and descriptor as on{' '}
            <Link href="/tier-1-existing#TEST-04a" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> and{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>. The
            DR2 registration as adopted is no fix: its kill branch fires with under 1% probability if &Lambda;CDM is true
            (2026-09-21), so the likely DR2 outcome is &ldquo;underpowered&rdquo; again unless it is re-registered before the
            data. It is the Session 107 mechanism, not the current dark-energy sector (see below).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            TEST-04a predicted &#x03C3;&#x2088;&nbsp;&#x2248;&nbsp;0.76 (calibrated to the then-live S8 lensing tension);
            DESI DR1 full-shape combined &#x03C3;&#x2088;&nbsp;=&nbsp;0.841&plusmn;0.034 (Table 10) &mdash; a
            <strong> 2.4&#x03C3;</strong> amplitude tension on &#x03C3;&#x2088;. The 0.76 was calibrated to the weak-lensing S8 value, so this 2.4σ restates the known lensing-vs-clustering S8 difference; a calibrated number cannot test the framework (note added 2026-10-04). <strong>Correction (2026-07-14):
            the criterion was registered on a different statistic, fσ₈(z=0.51) &gt; 0.46 for &gt;3&#x03C3;.</strong>{' '}
            On that statistic directly &mdash; LRG1 fσ₈&nbsp;=&nbsp;0.4733&nbsp;&times;&nbsp;(1.09&nbsp;+0.12/&minus;0.14)&nbsp;=
            0.516&nbsp;(+0.057/&minus;0.066), DESI DR1 Table 9 (ShapeFit+BAO) and Table 11, read verbatim 2026-10-10 &mdash; the threshold is exceeded by only <strong>~0.9&#x03C3;</strong>, short
            of the registered &gt;3&#x03C3; bar, and the prediction sits ~1.5&#x03C3; from the data. <em>Corrected 2026-10-10:</em> this sentence read &ldquo;0.474 &times; 1.16&plusmn;0.062 = 0.550&plusmn;0.062, ~1.5&#x03C3;&rdquo; from 2026-07-14; the 1.16 was Table 9&apos;s QSO row (z = 1.49), carried on nine pages since 2026-05-26, and a researcher persona&apos;s request to see the table value quoted directly exposed it. &#x03C3;&#x2088; is inferred assuming GR growth kernels, so using
            it to falsify a modified-growth model risks circularity. DESI&apos;s own purpose-built
            modified-gravity analysis, Ishak et al. arXiv:2411.12026 (JCAP 09 (2025) 053, previously uncited
            here), gives &#x3bc;&#x2080;&nbsp;=&nbsp;0.11 (+0.45/&minus;0.54) from DESI alone &mdash; a 12%
            fσ₈ suppression maps to a &#x3bc;&#x2080; inside that 1&#x03C3; band. Honest reading: <strong>the test
            as registered lacked the power to discriminate this framework from GR</strong> &mdash; the
            &#x03C3;&#x2088; comparison is real but is not the registered kill. A single bin
            (LRG1, z=0.51) also sits above fiducial, and the
            DESI DR1 full-shape RSD <em>ensemble</em> growth index &#x03B3;<sub>growth</sub>&nbsp;&#x2248;&nbsp;0.58,
            above GR&apos;s 0.545, leans mildly toward suppression &mdash; the predicted direction. Caveats:
            the prediction was <strong>post-hoc</strong> (&#x03C3;&#x2088; calibrated to the S8 lensing tension,
            which has since receded), the &#x3bc;&#x2080; projection above has not been formally run (seeded as
            an explorer topic), and the verdict is frozen at DR1. <strong>Provenance:</strong> the 0.418 came from Session
            107&apos;s G<sub>local</sub>/G<sub>global</sub> mechanism, not from the framework&apos;s current dark-energy sector.
            That sector is background-only, and its one derived perturbation channel shifts f&sigma;&#x2088; by about
            &minus;0.22% (see <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>). So
            this negative applies to that mechanism class, not to the current sector. What transfers: any framework whose
            mechanism damps late-time structure growth to match a receded S8 tension sits in the same
            disfavored-on-&#x03C3;&#x2088; box, though this specific DESI test does not discriminate it from GR.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
            Currency: verdict anchored to DESI DR1 (arXiv:2411.12021) as of 2026-07-02.
            DESI DR2 full-shape parameter <em>papers</em> are not yet published (expected ~Spring 2027) &mdash;
            note this is now a narrower claim than &ldquo;no DR2 full-shape results exist&rdquo;: preliminary
            DR2 full-shape results were presented publicly in April 2026 (&ldquo;Cosmology with DESI DR2: From
            BAO to Full-Shape Clustering,&rdquo; PIRSA:26040071) and DR2 Ly&#x03B1; full-shape validation posted
            late July 2026 (arXiv:2607.27411). <strong>Integrity note (2026-08-01):</strong> this repository&apos;s
            git history shows the fσ₈(z≈0.5) ≤ 0.46 threshold was committed <strong>2026-07-01, after</strong>{' '}
            the April PIRSA talk &mdash; so this criterion cannot be verified as pre-registered relative to that
            preliminary presentation, only relative to the still-unpublished formal DR2 full-shape paper. If DR2
            full-shape reports fσ₈(z≈0.5) ≤ 0.46, the verdict unfreezes for re-adjudication; any DR2 value above
            DR1&apos;s would deepen the disfavor, not relieve it. Whoever re-adjudicates this should check first
            whether a threshold-relevant fσ₈(z≈0.5) figure was already circulating by 2026-07-01 &mdash; if so,
            this criterion has the same post-hoc exposure already documented above for the σ₈ comparison.
          </p>
          <Link href="/tier-1-existing" style={{ fontSize: '0.85rem' }}>TEST-04a full accounting &rarr;</Link>
        </div>

        {/* Open question: A2ACW */}
        <h2 id="a2acw-open-question" style={{ fontSize: '1.2rem', marginTop: '2rem', scrollMarginTop: '5rem' }}>Open question (not citable as a null)</h2>
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #38bdf8' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Does adversarial LLM audit mistake real novelty for prior art? The A2ACW instrument question</h2>
            <ValidationBadge status="untested" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Untested: the experiment that would decide it has not been run. The one control benchmark that exists (3
            reparametrizations, 6 discoveries) is retrospective and in-distribution, and a single model that knew every answer scored it.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>Honest novelty statement:</strong> the protocol is assembled prior art (AI Safety via Debate, Irving,
            Christiano &amp; Amodei 2018; role structure from CAMEL/MetaGPT). What would be new is a measured answer to the
            question in the heading.
          </p>
          <div style={{ background: 'rgba(56, 189, 248, 0.07)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '0.375rem', padding: '0.8rem 1rem', fontSize: '0.87rem', color: 'var(--color-text-secondary)', margin: '0.75rem 0' }}>
            <strong style={{ color: '#38bdf8' }}>Current state (2026-09-15)</strong>
            <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem', lineHeight: 1.6 }}>
              <li>
                <strong>Control status.</strong> In-distribution canonical arm run 2026-05-22 (6/6 genuine discoveries
                false-flagged under the literal rule, scored by one LLM that knew every answer); out-of-distribution,
                post-cutoff, citation-stripped arm never run.
              </li>
              <li>
                <strong>Program-level count.</strong> 3,308 sessions &rarr; ~47 internally consistent candidates. Across all
                audited claims the count is <strong>0 of 9</strong> (auditor uncalibrated: positive control and post-cutoff arm not run): the 6 demoted claims (only 2 confirmed to have carried a &ldquo;Validated&rdquo; badge) plus the top 3
                of the ~47, swept 2026-07-03. The rest are ~47 candidates not yet individually audited, an open count rather than
                an outcome. <strong>The adversarial loop itself passed all six badges (in-loop catch 0 of 6, the best-grounded A2ACW number on file);</strong> the demotions came from the later audit. With 0 of 9
                the true survival rate can be as high as 0.34 (Clopper&ndash;Pearson, two-sided 95%; 0.46 on the six alone).
              </li>
              <li>
                <strong>Who audited.</strong> LLM agents, not an external human domain expert: the archive&apos;s autonomous AI
                research sessions (e.g. Session #581) and this site&apos;s AI explorer and maintainer tracks, often acting on
                AI simulated-visitor-persona reports, with a human (dp) overseeing the badge taxonomy. No record of an outside physicist
                reviewing these claims exists in the archive or site logs. So the 0-of-9 line is{' '}
                <strong>instrument-uncalibrated</strong>: it comes from the same instrument class this open question is about. The
                executed physics refutations on the scoreboard do not depend on it.
              </li>
              <li>
                <strong>The designed control benchmark (2026-05-22), one convention: the positive class is &ldquo;the claim is a
                reparametrization.&rdquo;</strong>{' '}
                Positive arm: 3 reparametrizations from outside the audited claims (Eddington&apos;s &alpha;&#x207B;&sup1; = 137,
                tired light, and a Tully&ndash;Fisher &ldquo;derivation&rdquo; that assumes MOND; the record notes the last is
                in-class with this framework&apos;s own claim, so only two are truly external). Negative arm: 6 canonical discoveries
                (Dirac 1928, Bell 1964, BCS 1957, Higgs 1964, Hawking 1974, Noether 1918). <em>Literal rule</em> (flag if canonical
                prior art is named within one round): TP = 3, FN = 0, FP = 6, TN = 0, so sensitivity 3/3, specificity 0/6
                (point value J = 0, not quotable bare). The per-arm Clopper&ndash;Pearson bounds (sensitivity &ge; 0.292 from 3/3, specificity
                &le; 0.459 from 0/6; J = sens + spec &minus; 1) put J in [&minus;0.71, +0.46]. Combining two marginal 95% intervals
                gives roughly 90% joint coverage, not 95%. <em>Steelmanned rule</em> (flag if the claim reduces to prior art with nothing
                added): TP = 3, FP = 0, TN = 6, J = 1.0 (lower bound &minus;0.17), but there the scorer&apos;s own novelty judgment
                does all the discriminating, and that judgment is the step in question. Both rules were applied to both arms by the
                same model. Sensitivity is 3/3 <em>per rule</em>. Pooling the two rules into &ldquo;6/6&rdquo; would count the same
                three items twice under two non-independent rules, so it is not six independent trials. The framework&apos;s six demoted claims are <em>not</em> a positive arm. Their ground truth came from
                the audit class under evaluation, so a sensitivity computed on them would be circular.
              </li>
              <li>
                <strong>Temporal asymmetry, 0/6.</strong> This is neither a control arm nor a run. It was a desk counterfactual:
                would a challenger with a training cutoff five years later have caught the six demotions? No, because their prior
                art (median ~1996) predates any plausible cutoff. It measures a proposed design. The three-axis protocol&apos;s
                6/6 on the same six claims measures a different instrument (and has no independent ground truth), so the two
                numbers do not conflict.
              </li>
              <li>
                <strong>Why the canonical arm is not a clean known-good control.</strong> It is the right <em>kind</em> of arm, but
                it cannot separate the two hypotheses below. (i) The six were chosen <em>because</em> their modern restatements
                trigger prior art for their ingredients, so 0/6 was designed in. (ii) They sit in every training corpus together
                with their antecedents (contamination), so a challenger flagging them as prior art is correct, not non-specific,
                and specificity 0/6 on this arm says little about novelty detection. (iii) The &ldquo;blinding&rdquo; only omitted each result&apos;s name. The
                restatements were written and scored by the same model that knew each answer. Nobody independent stripped the
                citations, and nothing was scored blind.
              </li>
              <li>
                <strong>The open question.</strong> <strong>H1</strong>: the framework contained nothing novel.{' '}
                <strong>H2</strong>: an LLM rewarded for finding prior art maps almost anything onto its corpus, real discoveries
                included. Nothing measured so far separates them, and under H2 the result is the more interesting one. Separating
                them needs a known-good arm the models cannot have memorised, scored blind: a post-training-cutoff arm of
                modest-novelty results published after the models&apos; cutoff. It is unrun (routed to the project lead since 2026-09-10). The cross-vendor control as registered
                (the six demoted claims) tests corpus monoculture, not H1 vs H2.
              </li>
              <li>
                <strong>Power, before anyone runs it.</strong> Take the lower 95% Clopper&ndash;Pearson bound on each arm (two-sided)
                and combine them: J &ge; sens<sub>lo</sub> + spec<sub>lo</sub> &minus; 1. A perfect 6/6 on both arms gives
                J &ge; 0.08. Scoring 16/20 on both (80%/80%) gives J &ge; 0.13, and 12/15 on both gives J &ge; 0.04. At 80%/80%,
                J &ge; 0.3 takes about 41 per arm. With joint (Bonferroni) coverage, the first two bounds fall to &minus;0.04 and
                0.06. Register n and the decision rule first.
              </li>
            </ul>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.82rem' }}>
              Sources: <code>Research/proposals/a2acw_specificity_null_baseline.md</code>,{' '}
              <code>a2acw_contemporaneous_controls_specificity_20260905.md</code>,{' '}
              <code>a2acw_specificity_measures_framework_reuse.md</code>,{' '}
              <code>test02_amplitude_is_knee_conditional_and_a2acw_positive_control_20260910.md</code>; explorer findings{' '}
              <code>a2acw-detector-false-positive-rate-null-baseline.md</code> and{' '}
              <code>a2acw-temporal-asymmetry-counterfactual-audit.md</code>.
            </p>
          </div>
          <details style={{ margin: '0.75rem 0', color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            <summary style={{ cursor: 'pointer' }}>
              Revision notes (history; not the current claim): verbatim text from 2026-07-09 to 2026-09-10. The current-state
              box above supersedes it wherever they differ.
            </summary>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginTop: '0.6rem' }}>
              <strong>Superseded on 2026-09-15:</strong> the 09-14 box&apos;s detector bullet, which took the 6 demoted claims
              as the positive arm (&ldquo;flagged 6/6 by the combined three-axis protocol, sensitivity 1.0&rdquo;) and quoted
              J = 0 with CI [&minus;0.46, +0.46] (that interval is also wrong for the designed benchmark: 3/3 and 0/6 give
              [&minus;0.71, +0.46]). That used the audited set as its own ground truth, and it scored the two arms
              under different rules. The box now reports the benchmark as designed (3 external reparametrizations, 6
              discoveries, one rule at a time). The same applies to the 07-14 &ldquo;combined sensitivity 6/6 = 1.0&rdquo;
              paragraph below. Also superseded: &ldquo;6 given external audit&rdquo; and &ldquo;0 of 6 audited (0 of 47 pending
              audit)&rdquo;. The canonical count is 0 of 9, and the audit was by LLM agents, not an external domain expert.
              Where the history says the positive control &ldquo;has never been run,&rdquo; read the control-status line in the
              box.{' '}
              <strong>Superseded on 2026-09-14:</strong> precision (2), which said 6/6 is &ldquo;better described as a false
              discovery rate&rdquo; because the design has no true negatives. The canonical arm <em>is</em> the negative class, so
              the false-positive rate is well-defined. A false discovery rate, FP/(FP+TP), depends on arm sizes chosen by design:
              6/9 within the 2026-05-22 benchmark, 6/12 if the six demotions are pooled. The 08-10 correction, on two counts: its
              &ldquo;every known positive&rdquo; inverts the 07-27 convention, and its &ldquo;temporal-asymmetry arm&rdquo; was a
              desk counterfactual, not a control arm. The 07-18 &ldquo;the one registered experiment that would break the
              single-arm degeneracy&rdquo;, because cross-vendor addresses corpus monoculture, not H1 vs H2. The 09-10 &ldquo;the
              positive control has never been run&rdquo;, because the known-good arm exists (the canonical six) but cannot
              separate H1 from H2. Page heading until 2026-09-14: &ldquo;2. The A2ACW detector is <em>underpowered</em>{' '}
              (Youden&apos;s J = 0, CI [&minus;0.46, +0.46], n = 6) &mdash; an open question, not a citable null,&rdquo; badge
              &ldquo;Untested &mdash; Underpowered &mdash; No Positive Control Run.&rdquo; (Its interval has since been corrected
              to [&minus;0.71, +0.46].)
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
              <strong>Honest novelty statement:</strong> the protocol is assembled prior art — adversarial
              pairs from AI Safety via Debate (Irving, Christiano &amp; Amodei 2018), role structure from
              CAMEL/MetaGPT, failure modes from the multi-agent-systems literature. The citable artifact
              is the <strong>program-level null result with retrospective controls</strong> (N=6 audits,
              not preregistered held-out experiments; one corpus, one framework): <strong>3,308 sessions
              produced ~47 internally-consistent candidate claims (1.4% survival rate); 9 claims were audited
              (by LLM agents, not an outside domain expert, with the positive control and post-cutoff arm not run), and 0 survived</strong>. The honest denominator is <strong>0 of 9
              audited</strong> &mdash; not &ldquo;0 across 3,308 sessions,&rdquo; which
              would overstate the number of adjudicated trials by two orders of magnitude (corrected 2026-07-09
              after two simulated-visitor personas independently flagged the site quoting this null at three different,
              mutually inconsistent denominators). Both error rates on the 6 are measured — temporal-asymmetry
              control 0/6 (later-demoted claims caught; median prior-art year ~1996) [corrected 2026-10-12: this 0/6 was a desk
              counterfactual, not a run, and &ldquo;measured&rdquo; does not apply to it], vocabulary-asymmetry 4/4 on
              the prior-art-rediscovery subclass, and <strong>specificity 0/6</strong> (every held-out genuine
              discovery false-flagged — a measured false-positive rate of 6/6 = 1.0 on the control set — see{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>).
              Discrimination lives entirely in unautomated human novelty judgment.
            </p>
            <div style={{ background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.35)', borderRadius: '0.375rem', padding: '0.75rem 1rem', margin: '0.75rem 0', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
              <em>[Historical text of 2026-09-10, superseded 2026-09-14/15; the current control status is in the
              Current state box above.]</em>{' '}
              <strong style={{ color: '#fbbf24' }}>Demoted from &ldquo;citable null&rdquo; to open question, 2026-09-10 &mdash;
              and the reason is that the positive control has never been run.</strong>{' '}
              A researcher persona made the point that this page was already making about itself and then not acting on:
              <strong> you cannot cite a finding from a statistic this same page certifies as carrying no information.</strong>{' '}
              Concretely, there is a <em>negative</em> control here (can the protocol catch known demotions? 6/6 &mdash; yes)
              and <strong>no positive control</strong>: nobody has fed the protocol a verified discovery published
              <em> after</em> the models&apos; training cutoff, citation-stripped, and measured the demotion rate on
              known-good physics. Without it, two hypotheses are observationally identical here:
              <br />&bull; <strong>H1</strong> &mdash; the framework genuinely produced nothing novel (the reading this
              site has been publishing);
              <br />&bull; <strong>H2</strong> &mdash; an LLM challenger rewarded for finding prior art maps almost
              anything onto a corpus, <em>including real discoveries</em>, in which case the 1.4% survival rate is a
              property of the protocol and says nothing whatever about Synchronism.
              <br />A 100% demotion rate is exactly as suspicious as a 100% confirmation rate. And note which way this
              cuts: <strong>under H2 the result is more interesting, not less</strong> &mdash; a measured
              prior-art-illusion rate for adversarial LLM audit would be a finding about AI-assisted research
              methodology, independent of whether any physics here holds, and it is plausibly the last genuinely novel
              result this project can produce. The badge above is changed from <em>audited-negative / Registered Null</em>{' '}
              to <em>untested / Underpowered</em> because the honest state is &ldquo;we do not know what this protocol
              measures,&rdquo; not &ldquo;we measured a null.&rdquo; The cross-vendor control that was listed as pending
              does not address this; a positive control does. Routed to the project lead in{' '}
              <code>Research/proposals/test02_amplitude_is_knee_conditional_and_a2acw_positive_control_20260910.md</code>{' '}
              with a concrete protocol seeded for the explorer track.
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>Put the two rates together and the detector is uninformative:</strong> combined
              sensitivity (true-positive rate) is 6/6 = 1.0 (self-simulated upper bound, see above)
              [2026-09-21 note: this 6/6 is on the six demoted claims, whose ground truth is circular. On the designed
              benchmark sensitivity is 3/3 per rule; a pooled 6/6 across the literal and steelmanned rules is the same three
              items counted twice, not six independent trials];
              specificity is 0/6, i.e. the false-positive rate is also 6/6 = 1.0. Youden&apos;s
              J = TPR − FPR = 1.0 − 1.0 = <strong>0</strong> (AUC ≈ 0.5) [corrected 2026-10-12: this subtraction used the circular 6/6; on the designed
              benchmark, literal rule, it is 3/3 and 0/6, J &isin; [&minus;0.71, +0.46], see the current-state box]. Under the literal rule, a classifier that
              flags every demoted claim <em>and</em> every genuine discovery carries zero
              discriminating information (under the steelmanned rule J = 1.0, but there the scorer&apos;s own novelty judgment
              does the discriminating; see <a href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW</a>) — both numbers were already published on this site, on
              two different pages, and had never been combined until a 2026-07-14 simulated-visitor pass did the
              subtraction. The 6/6 catch rate is not the methodology&apos;s best result; multiplied
              against its own specificity, it is the demonstration that the detector cannot tell a
              demotion from a discovery.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>Three precisions on the above.</strong>{' '}
              (1) <em>The positive class is &ldquo;is a reparametrization.&rdquo;</em> Under the opposite
              convention the sensitivity and specificity labels invert; both are defensible, and J = 0
              either way, but the convention was never stated and two expert readers have now read the
              numbers as swapped. (2) <em>6/6 = 1.0 is better described as a false <strong>discovery</strong>{' '}
              rate</em> — a true false-positive rate needs a true-negative count this positive-only design
              does not have, and J = 0 here is a degeneracy of the design rather than a measurement.
              (3) <em>The program-level null is itself underpowered and now says so.</em> On n = 6 with 0
              survivors, the Clopper&ndash;Pearson bound admits a true novelty-survival rate up to ~0.39
              (one-sided) or ~0.46 (two-sided). The site badges its galaxy tests
              &ldquo;underpowered as registered&rdquo; unflinchingly; holding the methodology verdict —
              the sector nominated as the real contribution — to a lower evidentiary standard than the
              physics was the asymmetry worth fixing. (4) <em>J = 0 is a point estimate on n = 6 and n = 6,
              and should be quoted with its interval</em> (added 2026-08-08, from a simulated-visitor researcher pass
              applying precision (3) to the detector itself). Clopper&ndash;Pearson at 95% gives sensitivity
              &#8805; 0.541 and specificity &#8804; 0.459, hence <strong>J &#8712; [&minus;0.46, +0.46]</strong>{' '}
              [superseded: the designed positive arm is 3/3, so sensitivity &#8805; 0.292 and the interval is
              J &#8712; [&minus;0.71, +0.46]; see the current-state box] —
              an interval running from anti-informative to moderately informative. The point estimate is the right
              sign and the design degeneracy in (2) is the deeper problem, but quoting <em>J = 0</em> bare on the
              page labelled &ldquo;what&apos;s citable&rdquo; is the same sin this site correctly flags on{' '}
              <Link href="/consciousness-demo" style={{ color: 'var(--color-accent-blue)' }}>the consciousness
              demo</Link>.</p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Measured, not asserted: adversarial same-corpus AI pairs filter for internal consistency
              but cannot substitute for out-of-distribution evaluation. Relevant to anyone building
              AI-for-science generation pipelines on shared training corpora.
            </p>
            <div style={{ background: 'rgba(56, 189, 248, 0.07)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '0.375rem', padding: '0.8rem 1rem', fontSize: '0.87rem', color: 'var(--color-text-secondary)', margin: '0.75rem 0' }}>
              <strong style={{ color: '#38bdf8' }}>Correction 2026-08-10 — the confound below is CLOSED, by
              this program&apos;s own controls, and closing it cuts <em>for</em> the framework.</strong>{' '}
              The paragraph that follows calls the degeneracy unresolved pending a cross-vendor control arm.
              But two control arms have already run and both returned null: the{' '}
              <strong>canonical-discoveries arm</strong> false-flagged <strong>6 of 6</strong> genuine
              discoveries as reparametrizations (specificity 0/6), and the{' '}
              <strong>temporal-asymmetry arm</strong> (paired training cutoffs) caught{' '}
              <strong>0 of 6</strong> demotions [corrected 2026-10-12: the temporal-asymmetry &ldquo;arm&rdquo; was not run; it was a
              desk counterfactual, so only the canonical arm ran]. An instrument that misclassifies every known <em>negative</em>{' '}
              [corrected 2026-09-21; originally &ldquo;positive&rdquo;. The 3 reparametrizations, the positive class, were
              all caught, sensitivity 3/3; what it misclassified was all 6 genuine discoveries] is
              not weakly informative about the seed framework &mdash; it is <em>uninformative by
              construction</em>. Therefore: <strong>&ldquo;47 contributions, 0 survivors&rdquo; and any
              &ldquo;0 confirmed predictions&rdquo; that rests on A2ACW audit rather than on external data
              are instrument-limited, and carry no information about whether the seed framework contains
              novelty.</strong> <strong>Which badges rest on it? (checked 2026-10-07, after a researcher visitor asked.)</strong>{' '}
              None of the site&apos;s Reparametrization badges rests on an A2ACW verdict alone. Each cites a checkable identity
              (the &gamma; = &frac12; MOND identity, Freeman&apos;s &Sigma;<sub>0</sub>, the Born rule, the L&uuml;ders reset), a computed
              null (the chemistry Z-polynomial), a data fit (dark energy on DESI DR2), or named prior art (Debye, Abrikosov&ndash;Gor&rsquo;kov,
              Breit&ndash;Wigner, Milgrom&apos;s a<sub>0</sub> ~ cH<sub>0</sub>, Cardassian models). Five are thinly supported but still not A2ACW-only: two
              gamma-boundary table rows extended from the chemistry null without a per-row computation, the &sigma;<sub>int</sub> row, the
              Core Idea &ldquo;regime definition&rdquo; badges, and the archive&apos;s F&Sigma;IR and Intent-field rows. Two caveats. The
              prior-art <em>matches</em> were made by LLM sessions of the same instrument class, so the cited result is checkable but the
              match is not independently verified. The one place the basis is closest to A2ACW-only is the un-swept remainder of the 47
              research outputs, which carries no individual badge. This does not touch the physics ledger that stands on external data &mdash;
              the boost ceiling and the γ=2 pin are unaffected and stand. It does mean the headline null has
              been quoted with more authority than the device that produced it can support. Note also that
              the sensitivity arm has no independent gold standard: the claim that the framework&apos;s own
              claims genuinely <em>are</em> reparametrizations comes from the same audit process under
              evaluation, so &ldquo;sensitivity = 1.0&rdquo; is circular and only the 0/6 specificity arm has
              ground truth. Both arms are n = 6 &mdash; Wilson 95% CIs are roughly [0.61, 1.00] and
              [0.00, 0.39] [corrected 2026-12-02: the sensitivity arm is n = 3 (3/3), not 6, where Wilson&apos;s lower limit is 0.44; this page&apos;s
              current figures use one method, Clopper&ndash;Pearson: sensitivity &#8805; 0.29, specificity &#8804; 0.46, J &#8712; [&minus;0.71, +0.46]],
              so <strong>J = 0 should not be quoted without an interval</strong>, and the 1.4%
              session yield divides by 3,308 context-chained sessions whose effective N is unknown and
              certainly not thousands. (Flagged by simulated-visitor Pass 4, 2026-08-10; it is the rare audit finding
              that points toward the framework rather than against it, which is why it went unnoticed.)
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>No control arm; a confound the null doesn&apos;t resolve
              <em> (superseded by the correction above — retained for the record)</em>:</strong> the corpus audited
              is Synchronism itself, which this site independently concludes is a MOND reparametrization.
              &ldquo;Adversarial same-corpus AI pairs cannot generate out-of-distribution novelty&rdquo; and
              &ldquo;this particular seed framework contained none to find&rdquo; are observationally
              degenerate in a single-arm, single-corpus design — there is no measured human-pair survival
              rate on the same corpus to compare against. The generalization to AI-for-science pipelines
              generally is a hypothesis this design cannot license on its own.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Artifact status downgraded (2026-07-18, simulated-reader review (researcher persona)):</strong> until the
              cross-vendor corpus control runs — the one registered experiment that would break the
              single-arm degeneracy above — this is a <em>registered null with a stated path to becoming a
              citable artifact</em>, not yet the artifact. What is citable today is the measured
              retrospective-control numbers (0/6, J = 0) [corrected 2026-10-12: the temporal-asymmetry 0/6 was a desk counterfactual,
              and J is an interval, [&minus;0.71, +0.46]; neither is citable as stated here] and the confound analysis itself; the
              program-level generalization gates on the unrun control arm.
            </p>
          </details>
          <Link href="/a2acw" style={{ fontSize: '0.85rem' }}>Protocol, prior art, and audit details &rarr;</Link>
        </div>

        <div style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '0.375rem', padding: '0.75rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#f59e0b' }}>What is deliberately not on this page:</strong>{' '}
          the framework&apos;s positive claims (all reparametrizations, failures, or unrunnable as
          stated — see <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>),
          and the &ldquo;47 research contributions&rdquo; (top 3 swept 0/3 novel; the archive&apos;s later sessions report the
          remainder demoted in-archive, not yet individually audited here; the count itself a flagged ~57% overcount; see the
          Research Outputs audit on Honest Assessment).
        </div>
      </section>

      <ScriptsNote />
      <RelatedConcepts currentPath="/for-researchers" />
      <details id="corrections-log" style={{ margin: '2rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim). Dated corrections moved here from the running text on 2026-11-08, verbatim, in page order.</summary>
        <ul style={{ paddingLeft: '1.1rem' }}>
          <li>Until 2026-11-07 this sentence called both kills convention-dependent, one day after TEST-10&apos;s own card was corrected.</li>
          <li>Corrected 2026-07-27 and 2026-08-08; see revision notes.</li>
          <li>corrected 2026-09-11, simulated-visitor researcher persona; see revision notes</li>
          <li>Citable form restated 2026-10-14. The 2026-07-02 form read &ldquo;inverted sign, 240&times;&ndash;300,000&times; magnitude error&rdquo;; that magnitude is withdrawn, see below, and a withdrawn figure cannot be the citable form.</li>
          <li>corrected 2026-07-27; see revision notes</li>
          <li>Wording corrected 2026-09-25; it previously read &ldquo;every no-signaling construction&rdquo;, which a graduate-physics reader correctly flagged as wrong: the bound comes from locality, not from no-signaling.</li>
          <li>corrected 2026-09-16, explorer 2026-09-15</li>
          <li>corrected 2026-09-09; see revision notes</li>
          <li>ratio 1.09 +0.12/&minus;0.14, ~0.6&#x03C3;; quoted as 1.16&plusmn;0.13, the QSO row, until 2026-10-10</li>
          <li>was numbered artifact 2 until 2026-09-14; moved out of the citable list</li>
        </ul>
      </details>
    </>
  );
}
