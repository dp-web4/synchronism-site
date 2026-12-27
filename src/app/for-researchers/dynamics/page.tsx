import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';

export const metadata: Metadata = {
  title: 'Which Equation of Motion Each Verdict Used',
  description: 'Two candidate dynamics (L2 and L3), four functions called C, and which one each test ran on.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function Dynamics() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/dynamics" />
      <h1>Which Equation of Motion Each Verdict Used</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>The archive writes a field equation but never says which force law goes with it, and it uses the letter C for four functions.</strong> So each test result holds for one version of the framework, not for all of them. The first table says which.
        </p>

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
                <td style={{ padding: '0.3rem' }}>Acceleration-keyed, algebraic, explicit (C<sub>a</sub>)</td>
                <td style={{ padding: '0.3rem' }}>g<sub>obs</sub> = g<sub>bar</sub>/C<sub>a</sub>, C<sub>a</sub> evaluated at g<sub>bar</sub>; C<sub>a</sub> = &Omega;<sub>m</sub> + (1&minus;&Omega;<sub>m</sub>)x/(1+x), x = (g<sub>bar</sub>/a<sub>0</sub>)<sup>1/&phi;</sup></td>
                <td style={{ padding: '0.3rem' }}>None (the law is local in g)</td>
                <td style={{ padding: '0.3rem' }}>Direct Newtonian-return tail: planetary perihelia (EPM2011)</td>
                <td style={{ padding: '0.3rem' }}>TEST-09, TEST-10. Not MOND: the floor caps the boost at 1/&Omega;<sub>m</sub> = 3.17. Perihelia exclude it outright: every planet, by 4&ndash;7 orders of magnitude (<a href="/for-researchers/boost-ceiling#c-a-planets" style={{ color: 'var(--color-accent-violet)' }}>perihelia</a>).</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                <td style={{ padding: '0.3rem' }}>Acceleration-keyed, algebraic, implicit (C<sub>g</sub>)</td>
                <td style={{ padding: '0.3rem' }}>g<sub>bar</sub> = C<sub>g</sub>(g<sub>obs</sub>/a<sub>0</sub>&prime;)&middot;g<sub>obs</sub>, solved for g<sub>obs</sub> (C used as MOND&apos;s &mu;)</td>
                <td style={{ padding: '0.3rem' }}>None (the law is local in g)</td>
                <td style={{ padding: '0.3rem' }}>Direct Newtonian-return tail: planetary perihelia (EPM2011)</td>
                <td style={{ padding: '0.3rem' }}>Galaxy RAR fits, the &gamma;&nbsp;=&nbsp;2 pin. Is MOND&apos;s simple &mu; at &gamma;&nbsp;=&nbsp;&frac12;, with a<sub>0</sub> = 2a<sub>0</sub>&prime;. (Evaluated at g<sub>bar</sub> instead, &gamma; = &frac12; would give g<sub>obs</sub> = g<sub>bar</sub> + 2a<sub>0</sub>&prime;, a constant added acceleration with no flat curves, which is not MOND.) Perihelia exclude C<sub>g</sub> at &gamma; &lt; 0.87 at 3&sigma; with SPARC&apos;s a<sub>0</sub>; a corner at &gamma; &asymp; 0.87&ndash;0.95, read on each system&apos;s internal acceleration, survives galaxy-level SPARC (~1.2&sigma;) and is disfavoured ~3&sigma; by globular clusters, conditional on the mass model; it is not a defined model until a rule says which bodies form the system. The one rule in print is Milgrom&apos;s 2011 frequency-by-frequency modified inertia (arXiv:1111.1611 &sect;3.1; exact for circular orbits), which he set aside as observationally excluded; under it this row&apos;s equation of motion is MOND as modified inertia with a &gamma;, and nearby open clusters (internal acceleration far below a<sub>0</sub> inside a Galactic field above it) test it: binary-cleaned dispersions sit near Newton, uncleaned ones on the no-EFE line. The kill fixed in advance was z &ge; 3 in two of three clusters on the largest published &sigma;, binaries included, and it was not met (PREREG a1b3be0, explorer 2026-11-11). The DR4 key&apos;s per-cluster rule uses binary-cleaned values, with its 0.65 line chosen after the pre-DR4 values were seen. Four of six clusters sit below that line, including the Hyades at 0.30 of the prediction, 3.3&sigma; below it (explorer 2026-11-12). So the verdict depends on whether binaries are removed, and only the cleaned reading counts against the corner.</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                <td style={{ padding: '0.3rem' }}>Acceleration-keyed, modified Poisson</td>
                <td style={{ padding: '0.3rem' }}>QUMOND: &nabla;&sup2;&Phi; = &nabla;&middot;[&nu;(|&nabla;&Phi;<sub>N</sub>|/a<sub>0</sub>)&nabla;&Phi;<sub>N</sub>], &nu; from C</td>
                <td style={{ padding: '0.3rem' }}>Yes, MOND&apos;s</td>
                <td style={{ padding: '0.3rem' }}>Cassini quadrupole Q<sub>2</sub>, set near 7,000&nbsp;AU</td>
                <td style={{ padding: '0.3rem' }}>TEST-25 and wide binaries (TEST-02 / Gaia DR4). Calibrated against Desmond, Hees &amp; Famaey 2024 and Park et al. 2026 (explorer 2026-11-28), Cassini fails it at 11&ndash;14&sigma; with bulges kept and, on the most lenient footing (bulges removed, M/L centre free), at 5&ndash;7&sigma; for &gamma; = 2 and 4&ndash;5.5&sigma; for &gamma; = 3 (galaxy-level vs point-level errors), with a floor of 2.2&sigma; only as &gamma; &rarr; &infin;; MOND&apos;s sharper &delta;-family members pass (&delta; = 3 at 1.3&sigma;). Perihelia exclude it at &gamma; &lt; 0.87 whatever the M/L (|z| &asymp; 10<sup>5</sup> at the RAR fit &gamma; = 0.489; explorer 2026-11-29). Heavier discs do not help: with the M/L centre held at up to 3, &gamma; = 2 stays at 5.0&sigma; and &gamma; = 3 at 3.8&sigma; (explorer 2026-11-30). (Until 2026-11-30 this cell gave 14.5&ndash;19&sigma; with M/L pinned and a pass at &Upsilon;<sub>d</sub> &asymp; 1.2&ndash;1.4, from a likelihood without distance or inclination nuisances.)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                <td style={{ padding: '0.3rem' }}>Density-keyed, L2</td>
                <td style={{ padding: '0.3rem' }}>&nabla;&middot;[C(&rho;)&nabla;&Phi;] = 4&pi;G&rho;, g = &minus;&nabla;&Phi;</td>
                <td style={{ padding: '0.3rem' }}>Zero for uniform C; refracted where &nabla;C &ne; 0</td>
                <td style={{ padding: '0.3rem' }}>GM&#x2609; from different planets; lunar laser ranging &#x0120;/G</td>
                <td style={{ padding: '0.3rem' }}>The &ldquo;only structurally discriminating&rdquo; branch (no MOND-type EFE). Excluded on SPARC: &Delta;BIC +2843 read algebraically (galaxy bootstrap [2178, 3590]), and on the field equation itself &chi;&sup2;/N 211&ndash;470 at the archive calibrations and &ge; 68 at the best grid point, against MOND&apos;s 21.25 (first-order script, Ω<sub>m</sub> floor; explorer 2026-11-29). Excluded by LLR if the smoothing is a Gaussian put in by hand: 68/74 floored grid laws at 1&nbsp;pc, and 29/32 unfloored (the landing equation; registered, explorer 2026-11-29). With a Yukawa kernel, 0 of 74. See <Link style={{ color: 'var(--color-accent-blue)' }} href="/for-researchers/gc-window">globular clusters</Link> and <Link style={{ color: 'var(--color-accent-blue)' }} href="/lunar-ranging-bound">lunar ranging</Link>.</td>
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
          <p style={{ marginTop: '0.4rem' }}>Two consequences. Cassini&apos;s Q<sub>2</sub> is an external-field observable, so it tests the modified-Poisson row, not the algebraic ones. The perihelion tail tests all three acceleration-keyed rows. C<sub>a</sub> fails it outright (row 1). For a point-mass Sun QUMOND gives g = &nu;(g<sub>N</sub>/a<sub>0</sub>)g<sub>N</sub> at the planets, the same as the implicit algebraic reading (C<sub>g</sub>), so both are excluded at &gamma; &lt; 0.87. <strong id="l3-acceleration">Those bounds use &mu; = C. The action-derived wiring, &mu;<sub>eff</sub> = C + &frac12;xC&prime;, does no better</strong> (run 2026-12-16, predictions written before the run, one AI session): its leading tail does cancel at &gamma; = 1, so the perihelion floor drops to 0.82, but SPARC fits &gamma; = 0.82 under it as badly as 1.02 under &mu; = C (equal RMS), past the 0.95 edge of the corner in row 2. Cassini is unchanged: 17.2&sigma; at &gamma; = 1 and 15.7&sigma; at &gamma; = 2, against 17.5 and 16.3 for &mu; = C on the same point-level footing (<code>maintainer/scripts/l3_action_derived_solar_system.py</code>). And &ldquo;&rho;&rdquo; means mass density in rows 4&ndash;6; the ontology pages&apos; broader &ldquo;Presence&rdquo; reading has no equation of motion of its own.</p>
        </div>

        <h2>Which force law: L2 or L3</h2>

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
          Gravity as published uses the same L2 form and carries the same defect. <strong>Its size is small for discs:</strong> for an observed
          lopsidedness (A&#x2081; = 0.1) at RG&apos;s own disc calibration (DiskMass), the centre of mass gets 1.7&times;10<sup>&minus;4</sup> a&#x2080;
          (1.5&times;10<sup>&minus;4</sup> to 1.1&times;10<sup>&minus;3</sup> across disc models), 0.4&ndash;2&nbsp;% of the disc&apos;s own m&nbsp;=&nbsp;1 force; no
          galaxy-scale observable found, so it is a formal defect, not yet an empirical one (explorer 2026-12-11, PREREG <code>81ad3a8</code>;
          its registered stake, a drift above one scale length per Gyr, failed). Published RG dynamics never moves an extended body, and covariant RG
          (Sanna et al. 2023) conserves momentum; the defect is in the &epsilon;(&rho;) form every RG fit uses. The repair is what is large: the
          variational completion Matsakos &amp; Diaferio wrote down and deferred (2016, &sect;2.2.1) has a striction force 58&ndash;216&times; the
          vertical restoring force at the &epsilon;-transition height, at the disc calibration (untested against DiskMass &sigma;<sub>z</sub>). <strong>Reading default since 2026-12-04:</strong> the site
          treats L3 as the candidate dynamics and reports L2 results as a diagnostic, labelled. The project lead has not ruled. Under L3 the registered
          globular-cluster point is excluded once the Galactic field enters L3&apos;s |&nabla;&Phi;|&sup2; term (the field exceeds the cluster&apos;s own at the
          knee in 28 of 28 clusters): on the registered Wilson profile every cluster fits worse than Newton, &Sigma;&chi;&sup2; 435,974 against 358 (explorer
          2026-12-05, PREREG <code>4c8395c</code>; the registered bootstrap z = 2.96 misses its threshold of 3 by letter, a statistic that falls as the effect grows; the earlier
          isolated-cluster runs, 1.9&sigma; hard-edged and 3.6&sigma; King post hoc, are superseded),{' '}
          <a href="/test-record#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>details</a>). So the last cell the site calls open is open only on the
          non-conservative reading, and closed on the other (the self-force identity is in the 2026-09-17 ledger block). Until the project lead rules,
          &ldquo;C(&rho;)&rdquo; names a family of interpolating functions with two candidate dynamics, not a theory with one
          set of predictions. Which one, if either, the framework means is the next research question, ahead of any new
          test.
        </div>

        <h2>Which C</h2>

        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>Which C? Four functions share the letter; the fourth, C<sub>f</sub>, is the first with a floor.</strong>{' '}
          <strong>C<sub>&rho;</sub></strong> = tanh(&gamma;&nbsp;ln(1 + &rho;/&rho;<sub>crit</sub>)), keyed on local density:
          the landing-page equation, tested by the local-density no-go, the globular-cluster window and the
          planets.{' '}
          <strong>C<sub>g</sub></strong> = tanh(&gamma;&nbsp;ln(1 + g<sub>obs</sub>/a&#x2080;&prime;)), the same shape keyed on
          observed acceleration as an implicit &mu;: the RAR shape fit (&gamma; = 0.489; &Delta;BIC +184 by point at
          &gamma; = 2, at &Upsilon; = 0.5; +46 by point and +2.7 by galaxy with each law&apos;s own global &Upsilon;) and the Cassini squeeze (TEST-25).{' '}
          <strong>C<sub>a</sub></strong> = &Omega;<sub>m</sub> + (1 &minus; &Omega;<sub>m</sub>)&middot;x/(1+x),
          x = (g<sub>bar</sub>/a&#x2080;)<sup>1/&phi;</sup> (&phi; = 1.618, the golden ratio; the exponent 0.618 was fitted and then named), evaluated explicitly at g<sub>bar</sub>: a floored simple-&mu;
          with an asserted exponent that no archive document derives (the 2026-09-17 check found the TEST-09 kill does not
          depend on it). <em>This</em>, not the headline equation, is what the two framework-specific refutations (TEST-09,
          TEST-10) ran on. It differs from MOND in two places: its floor (boost &le; 1/&Omega;<sub>m</sub> = 3.17, which binds in the deep
          regime) and its exponent 0.618, which makes it boost <em>more</em> than MOND above about 2a<sub>0</sub> and is excluded by
          planetary perihelia (<a href="/for-researchers/boost-ceiling#c-a-planets" style={{ color: 'var(--color-accent-violet)' }}>details</a>). A reader
          who takes the landing equation and tries to reproduce TEST-10 will compute the wrong function. The refutation
          ledger&apos;s &ldquo;Which C&rdquo; column names the function for every row; glossary entry:{' '}
          <Link href="/glossary#which-c-which-gamma" style={{ color: 'var(--color-accent-violet)' }}>Which C? Which &gamma;?</Link>.
        </div>

        <h2>The action-derived version and lunar ranging</h2>

        <p style={{ color: 'var(--color-text-secondary)' }}>
            A gap that stayed open until 2026-10-19, density-keyed L3
          (striction) dynamics with the knee inside discs, is now closed by a rate rather than a rotation curve. Under
          the action the field equation is unchanged, so lunar laser ranging&apos;s Ġ/G = &minus;Ċ/C bound carries over
          exactly: with a Gaussian kernel, 68 of 74 density-keyed laws are excluded at a 1 pc smoothing length (62 at 10 pc; <Link href="/lunar-ranging-bound#kernel-condition" style={{ color: 'var(--color-accent-blue)' }}>none with a Yukawa kernel</Link>; the Sun&apos;s own mass is inside the smoothed density, and{' '}
          <a href="/lunar-ranging-bound#llr-sun-in-kernel" style={{ color: 'var(--color-accent-blue)' }}>taking it out excludes more, not fewer</a>), the in-disc knees
          among them, and the survivors are &#x03B3; = 2 laws that are Newtonian to 10&#x207B;&#x2078; at the Sun. What L3 adds on top is a striction force sourced by the Sun&apos;s own gravitational
          self-energy, a repulsive &Lambda;-like term on the planets; it is redundant at pc smoothing and closes the
          small-smoothing hole for 21 of 32 &gamma; = 0.489 laws (explorer 2026-10-19, registered{' '}
          <code>edb0108</code>). Elsewhere, L3 at the gradient keying is AQUAL with &#x03B3; relabelled to 0.44,
          indistinguishable from L2 on SPARC and lensing, and at the units-hybrid density knee (0.029&nbsp;V&sup2;, a slip) it
          equals L2 to &lt;&nbsp;0.1% (explorer 2026-10-13); at the archive&apos;s 0.028&middot;V<sup>0.5</sup>, where 45 of 122 discs cross the knee, the striction term is uncomputed. The ledger states the same as &ldquo;no registered test has a
          branch that moves the confirmed-novel count&rdquo;. (AQUAL: Bekenstein &amp; Milgrom&apos;s 1984 field-equation form of MOND;
            L2/L3: the two candidate field equations, see the glossary.)
        </p>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/dynamics" />
    </>
  );
}
