'use client';

import Link from 'next/link';
import PathNextButtons from '@/components/PathNextButtons';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import EquationDisplay from '@/components/EquationDisplay';

export default function MondUnification() {
  return (
    <>
      <Breadcrumbs currentPath="/mond-unification" />
      <PathNav currentPath="/mond-unification" />
      <h1>Relation to MOND</h1>
      <ValidationBadge status="reparametrization" label="Dimensional Analysis — 6–13% Below Milgrom's a₀, H₀-Dependent" />
      {/* 2026-10-08: retitled from "MOND Unification" (URL kept) after a graduate-physics visitor showed the page's field equation cannot produce MOND */}
      <div style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '0.375rem', padding: '0.7rem 1rem', margin: '1rem 0 0', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
        <strong style={{ color: '#f87171' }}>Read this first: the density-keyed field equation on this page contains no acceleration scale, so it cannot produce MOND.</strong>{' '}
        The working equation below, &nabla;&middot;[C(&rho;)&nabla;&Phi;] = 4&pi;G&rho;, makes C a function of local density alone. Then
        a&#x2080; = cH&#x2080;/2&pi; appears only in the prose; nothing in the operator connects it to MOND&apos;s deep limit g = &radic;(g<sub>N</sub>a&#x2080;) or
        to V&#x2074; &prop; M. A coefficient keyed on &rho; acts as a position-dependent G. MOND phenomenology needs |&nabla;&Phi;|/a&#x2080; inside the
        coefficient, as in AQUAL and QUMOND. That is the acceleration-keyed branch the site&apos;s galaxy fits actually use. The density-keyed
        version is excluded separately: a knee that tracks a&#x2080; would have to scale as V<sup>&minus;2</sup>, the framework asserts V<sup>+2</sup>, and
        SPARC shows no velocity exponent (V<sup>+2</sup> excluded at ~11&sigma;, one point per galaxy, N = 129, galaxy bootstrap; see{' '}
        <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>). It also loses to the
        acceleration-keyed form on SPARC by &Delta;BIC +2843 with &gamma; and the knee free in both laws (<Link href="/galaxy-rotation#dbic2843-spec" style={{ color: 'var(--color-accent-blue)' }}>comparator, sample and script</Link>; read algebraically, g = g<sub>bar</sub>/C; the field-equation
        class it belongs to, Refracted Gravity, is not excluded by that number, see{' '}
        <Link href="/test-catalog#what-excluded-covers" style={{ color: 'var(--color-accent-blue)' }}>what &ldquo;excluded&rdquo; covers</Link>). So this page is about how the framework <em>relates</em> to MOND
        (the a&#x2080; coincidence and the acceleration-keyed reparametrization), not a unification. Until 2026-10-08 it was titled &ldquo;MOND Unification&rdquo;.
      </div>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <EquationDisplay size="lg" label="The MOND acceleration scale from cosmology">
          a&#x2080; = cH&#x2080; / (2&#x03C0;) &#x2248; 1.04 &times; 10<sup>&minus;10</sup> m/s&sup2;
        </EquationDisplay>

        <p>
          The MOND acceleration scale a&#x2080; is close to cH&#x2080;, and this is not unique to Synchronism. What is shared is the
          dimensional origin, not the number: authors who write the relation put different prefactors in front of it, and none is
          forced. This is dimensional analysis, not a derivation from first principles.
        </p>
        <div id="a0-prefactors" style={{ overflowX: 'auto', margin: '0.75rem 0', scrollMarginTop: '5rem' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            <thead><tr style={{ textAlign: 'left' }}><th style={{ padding: '0.3rem 0.6rem 0.3rem 0' }}>Source (read 2026-11-08)</th><th style={{ padding: '0.3rem 0.6rem' }}>What it writes</th><th style={{ padding: '0.3rem 0.6rem' }}>&times; cH&#x2080;</th></tr></thead>
            <tbody>
              <tr><td style={{ padding: '0.3rem 0.6rem 0.3rem 0' }}>Milgrom 2008 (arXiv:0801.3133 &sect;VI), of his 1983 paper</td><td style={{ padding: '0.3rem 0.6rem' }}>&ldquo;observed that 2&pi;a&#x2080;&asymp;cH&#x2080;&rdquo;; no derivation</td><td style={{ padding: '0.3rem 0.6rem' }}>0.16</td></tr>
              <tr><td style={{ padding: '0.3rem 0.6rem 0.3rem 0' }}>Sanders &amp; McGaugh 2002 (astro-ph/0204521)</td><td style={{ padding: '0.3rem 0.6rem' }}>a&#x2080; ~ cH&#x2080;/6; Milgrom noticed a&#x2080; &asymp; cH&#x2080; &ldquo;to within a factor of 5 or 6&rdquo;</td><td style={{ padding: '0.3rem 0.6rem' }}>0.17</td></tr>
              <tr><td style={{ padding: '0.3rem 0.6rem 0.3rem 0' }}>Famaey &amp; McGaugh 2012 (arXiv:1112.3960 &sect;4.1)</td><td style={{ padding: '0.3rem 0.6rem' }}>&ldquo;a&#x2080;&asymp;cH&#x2080;/2&pi;&rdquo;; no derivation</td><td style={{ padding: '0.3rem 0.6rem' }}>0.16</td></tr>
              <tr><td style={{ padding: '0.3rem 0.6rem 0.3rem 0' }}>McCulloch 2007 (astro-ph/0612599, Eq. 12)</td><td style={{ padding: '0.3rem 0.6rem' }}>0.99&times;cH, &ldquo;about six times larger&rdquo; than MOND&apos;s value; a Pioneer-anomaly paper</td><td style={{ padding: '0.3rem 0.6rem' }}>0.99</td></tr>
              <tr><td style={{ padding: '0.3rem 0.6rem 0.3rem 0' }}>Verlinde 2016 (arXiv:1611.02269, Eq. 1.7)</td><td style={{ padding: '0.3rem 0.6rem' }}>a<sub>M</sub> = a&#x2080;/6 in d = 4, with his a&#x2080; defined as cH&#x2080;; a factor from d</td><td style={{ padding: '0.3rem 0.6rem' }}>0.17</td></tr>
              <tr><td style={{ padding: '0.3rem 0.6rem 0.3rem 0' }}>Smolin 2017 (arXiv:1704.00780, Eq. 3)</td><td style={{ padding: '0.3rem 0.6rem' }}>a&#x2080; &asymp; a<sub>&Lambda;</sub>/8.3, a<sub>&Lambda;</sub> = c&sup2;&radic;&Lambda;; an empirical ratio</td><td style={{ padding: '0.3rem 0.6rem' }}>~0.17 (at &Omega;<sub>&Lambda;</sub> &asymp; 0.69)</td></tr>
              <tr><td style={{ padding: '0.3rem 0.6rem 0.3rem 0' }}>This framework</td><td style={{ padding: '0.3rem 0.6rem' }}>cH&#x2080;/2&pi;; the 2&pi; has no derivation here, and the named Hubble-sphere calculation gives cH&#x2080;/2</td><td style={{ padding: '0.3rem 0.6rem' }}>0.16</td></tr>
            </tbody>
          </table>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.4rem' }}>
            Milgrom&apos;s 1983 paper is not on arXiv and was not read directly, so the first row is his own later description of it.
            cH&#x2080;/6 and cH&#x2080;/2&pi; differ by about 5%, which a<sub>0</sub> alone cannot separate.
          </p>
        </div>

        <h2>The Significance</h2>
        <p>
          In Modified Newtonian Dynamics (MOND), a&#x2080; is the acceleration below which gravity
          deviates from Newton&apos;s law. Milgrom observed it empirically:
        </p>
        <EquationDisplay size="sm" label="Milgrom&apos;s observed value (1983)">
          a&#x2080;<sup>obs</sup> &#x2248; 1.20 &times; 10<sup>&minus;10</sup> m/s&sup2;
        </EquationDisplay>
        <p>
          For 40 years, the coincidence that a&#x2080; &#x2248; cH&#x2080; has been noted by many
          researchers, with several different prefactors (table above).
          In Synchronism, the coherence function provides a physical narrative for why this
          relationship holds, but the result itself is shared with other approaches.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>Update 2026-08-01, revised 2026-08-04 (this page not updated until 2026-09-05):</strong> positing
          a&#x2080; = cH/2&#x03C0; (the relation is posited, not derived from C) is not cost-free &mdash; taken at every epoch it is a commitment to
          a&#x2080;(z) = cH(z)/2&#x03C0;. That differs from a constant a&#x2080;, but it is prior art (cosmologically coupled MOND), not this framework&apos;s own, and it does not discriminate on the RC100 sample. It has been tested: Ciocan et al. 2026 (MUSE-DARK III, A&amp;A 709, L16;{' '}
          <a href="https://arxiv.org/abs/2604.22613" style={{ color: 'var(--color-accent-blue)' }}>arXiv:2604.22613</a>)
          fit the RAR directly in 79 galaxies at 0.33 &lt; z &lt; 1.44 and find a&#x2080; growing with redshift. How fast depends on the
          estimator: the paper&apos;s global line gives a&#x2080; &prop; E(z)<sup>1.15</sup>, <em>faster</em> than H(z); the site&apos;s fit to the
          paper&apos;s four quantile bins gives n = 0.71 &plusmn; 0.13, <em>slower</em> than H(z) (bins read off the paper&apos;s figure, whose bars state no
          confidence level; read here as 1&#x03C3;, which puts n = 1 at 2.2&#x03C3; from the bins; if the bars are 95%, it is about 4.4&#x03C3;, and the &ldquo;survives&rdquo; reading below holds only under the 1&#x03C3; convention). Details below. This sentence read &ldquo;disfavored by 2&#x03C3;&ndash;6&#x03C3;&rdquo; for a month after{' '}
          <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>{' '}
          had already revised the verdict: the <em>level</em> deviation depends on the anchor (four published a&#x2080;(0)
          values disagree by 69%; against the McGaugh+2016 anchor the site uses elsewhere, branch (A) is consistent at
          0.5&#x03C3;; revised 2026-10-12: the anchor does not enter the slope, the prediction&apos;s own statistic, below),
          and &#x039B;CDM+baryons simulations predict the same growth (Mayer et al. 2023, MNRAS 518, 257). Verdict:{' '}
          <strong>non-discriminating</strong>, not disfavored, and not counted. The coincidence has a second face the
          site long omitted &mdash; a&#x2080; &#x221D; c&#x221A;&#x039B;, which predicts <em>zero</em> evolution and fares worse
          against Ciocan than the H(z) branch; if the paper&apos;s global n = 1.15 holds, a&#x2080; running faster than H(z) embarrasses both readings of the 1983
          coincidence, not this framework specifically (on the bin fit, 0.71, it runs slower instead). Full four-anchor table on Parameter Derivations, row 4.{' '}<strong>The three numbers, like for like:</strong> measured a&#x2080;(z&nbsp;&asymp;&nbsp;1) = 2.38 (+0.12/&minus;0.10, a <em>95% CI</em>; 1&#x03C3; = 0.061 above, 0.051 below) (Ciocan; one fit over 0.33 &lt; z &lt; 1.44 with no median z given, and the paper&apos;s own line reaches 2.38 at z &asymp; 0.87, where the E(z)-scaled rows below read larger: 9.8&#x03C3; &rarr; ~12.5&#x03C3;, 0.5&#x03C3; &rarr; 0.9&#x03C3;; no verdict moves, both columns on Parameter Derivations); constant a&#x2080; = 1.20 (McGaugh+2016 anchor): ~21&#x03C3; off with the low-side 1&#x03C3; (0.051) and the anchor&apos;s own &plusmn;0.02 in quadrature, the convention of the rows above; ~23&#x03C3; on the measurement error alone (the paper&apos;s own figure is 19&#x03C3;, from 1&#x03C3; &#x2248; 0.06), 4.4&#x03C3; once the anchor&apos;s own &plusmn;0.26 is carried; the McGaugh anchor scaled by E(z), 1.20&nbsp;&times;&nbsp;E(1) = 2.15: ~4&#x03C3; and 0.5&#x03C3; under the same two conventions. <strong>The framework&apos;s own cH(z)/2&#x03C0;</strong> (anchor 1.04 at H&#x2080; = 67.4) gives 1.86: ~9.8&#x03C3; low on the measurement error (0.52 divided by the lower 1&#x03C3;, 0.051, combined in quadrature with the anchor&apos;s own Planck-H&#x2080; error, 0.014; 10.2&#x03C3; on the measurement alone; <code>explorer/findings/scripts/a0_epoch_anchor_dependence.py</code>), ~1.4&#x03C3; with a 20% level systematic (McGaugh&apos;s at z&nbsp;=&nbsp;0) carried at z&nbsp;&asymp;&nbsp;1 as well (the z&nbsp;=&nbsp;0 comparison on Key Claims, 0.7&#x03C3;, carries it; use one budget at both epochs). <em>(Corrected 2026-10-12: Ciocan&apos;s errors are 95% CIs; earlier &#x03C3;&apos;s divided them as 1&#x03C3;, so the measurement-only figures shipped 2026-10-10 were about half size. The anchor-carried figures barely move.)</em> Against a <em>constant</em> a&#x2080; the forced commitment comes out closer, under either convention. The level comparison is not the prediction&apos;s own statistic, though. Branch (A) is a ratio, a&#x2080;(z)/a&#x2080;(0) = E(z); its statistic is the slope n in a&#x2080; &prop; E(z)<sup>n</sup> with the level free, and <strong>the anchor does not enter the slope</strong> (adding the SPARC anchor moves n by 0.05; explorer 2026-10-10, pre-registered). On the slope: Ciocan&apos;s four quantile bins give n = 0.71&nbsp;&plusmn;&nbsp;0.13, which excludes constant a&#x2080; (n = 0) with the normalisation free at 5&#x03C3; (bars read as 1&#x03C3;; this is Ciocan&apos;s own apparent-a&#x2080; result, degenerate with a drift in &Upsilon; or gas fraction) and n = 1 at 2.2&#x03C3;; the paper&apos;s own global line gives n = 1.15 and its MOND-track refit 0.99. n = 1 lies between the paper&apos;s two estimators, which disagree with each other at 3&#x03C3;: the row is <strong>estimator-dominated; the anchor does not enter the slope</strong>. That is not evidence for the framework. &#x039B;CDM+baryons sits at n &asymp; 1 too: Mayer, Teklu, Dolag &amp; Remus 2023 (MNRAS 518, 257; arXiv:2206.04333) find the RAR-fitted a&#x2080; grows by a factor &asymp;3 from z = 0 to 2 in Magneticum ΛCDM simulations, which is n &asymp; 0.99. And at high z, &ldquo;a&#x2080;(z) rises&rdquo; and &ldquo;the stellar M/L (&Upsilon;), gas fraction or pressure-support correction drifts with z&rdquo; predict the same shift in the RAR intercept, so the level and the slope both inherit that degeneracy. The other intermediate-z sample, RC100, gives n = 0.0&nbsp;&plusmn;&nbsp;0.5 (galaxy-bootstrap 95% interval about [&minus;1, +1]; explorer 2026-10-06), 1.4&#x03C3; from Ciocan&apos;s bins: RC100&apos;s slope error (&plusmn;0.5) is too wide to test either. <em>(Revised 2026-10-12: a sentence here, shipped 2026-10-10, said the two samples conflict more than either conflicts with any model; at 1.4&#x03C3; that was not supported, and it was withdrawn.)</em> Full slope table on Parameter Derivations, row 4. <strong>Why it is not counted either way:</strong> the site&apos;s counting rule (glossary, &ldquo;Refutation (executed)&rdquo;) admits a test only when a failure condition was stated before the comparison. TEST-25&apos;s was pre-registered, so its failure counts although MOND shares it; a&#x2080;(z) had no failure condition registered before Ciocan published, so neither its miss on three anchors, nor its hit on one, nor the bins&apos; 2.2&#x03C3; slope miss enters the tally. One rule, applied both ways.
          Why not use high-z Tully&ndash;Fisher zero points instead? They cannot decide this: Milgrom (2017, &sect;4)
          already notes that V<sub>max</sub> zero points do not constrain a&#x2080;(z), and modelled, the lever is
          0.12&ndash;0.24 dex against a 0.25&ndash;0.35 dex spread between two surveys measuring the same relation at
          z &asymp; 0.9 (explorer 2026-09-19). The level-free test, the slope of a&#x2080;(z) against E(z), has now been run on
          both direct-RAR samples (RC100 2026-10-06, Ciocan&apos;s bins 2026-10-10; results above).
        </p>

        <h2>The Dimensional-Analysis Chain (not a derivation)</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: '1.5rem 0' }}>
          <div className="card">
            <h3>Step 1: Critical Density of the Universe</h3>
            <EquationDisplay size="sm">
              &#x03C1;<sub>crit</sub> = 3H&#x2080;&sup2; / (8&#x03C0;G)
            </EquationDisplay>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Standard cosmology. The density at which the universe is flat. This is measured, not assumed.
            </p>
          </div>

          <div className="card">
            <h3>Step 2: The Literal Computation Gives cH&#x2080;/2, Not cH&#x2080;/2&#x03C0;</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              This step used to say the threshold is &ldquo;the gravitational acceleration from
              &#x03C1;<sub>crit</sub> over a Hubble-scale volume&rdquo; and that &ldquo;the 2&#x03C0; factor arises from the
              spherical geometry of the causal horizon.&rdquo; Do that calculation: a sphere of radius R = c/H&#x2080; filled
              at &#x03C1;<sub>crit</sub> has M = (4&#x03C0;/3)&#x03C1;<sub>crit</sub>R&sup3;, so
            </p>
            <EquationDisplay size="sm">
              g = GM/R&sup2; = (4&#x03C0;/3) G &#x03C1;<sub>crit</sub> R = (4&#x03C0;/3) &middot; (3H&#x2080;&sup2;/8&#x03C0;) &middot; (c/H&#x2080;) = cH&#x2080;/2
            </EquationDisplay>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              That is 3.27 &times; 10<sup>&minus;10</sup> m/s&sup2; &mdash; a factor &#x03C0; above the value in Step 3 and
              2.7&times; Milgrom&apos;s. Spherical geometry supplies 4&#x03C0;/3 against 8&#x03C0;/3, which cancels to &frac12;;
              no 2&#x03C0; appears anywhere in it. <strong>Step 2 does not produce Step 3.</strong> The 2&#x03C0; is a choice
              that lands near 1.2 &times; 10<sup>&minus;10</sup>; no argument on this site or in the archive derives it. What is
              left is the dimensional statement a&#x2080; ~ cH&#x2080; &times; (a number of order 0.1&ndash;1), which is
              Milgrom&apos;s 1983 coincidence (see <a href="#a0-prefactors" style={{ color: 'var(--color-accent-blue)' }}>the prefactor table</a>) and is badged accordingly on{' '}
              <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>.
              The open question this leaves: is there <em>any</em> construction in the framework that fixes the prefactor
              before looking at Milgrom&apos;s number? None is known.
            </p>
            <details style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              <summary style={{ cursor: 'pointer' }}>Revision notes</summary>
              2026-09-19: a graduate-student reader carried out the computation the old Step 2 described and got
              cH&#x2080;/2. Checked by hand and confirmed. The three cards had been formatted as a derivation since the page
              was written, while the page badge and Parameter Derivations already said &ldquo;dimensional analysis&rdquo;.
            </details>
          </div>

          <div className="card">
            <h3>Step 3: The Result</h3>
            <EquationDisplay size="sm">
              a&#x2080; = cH&#x2080; / (2&#x03C0;)
            </EquationDisplay>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Plugging in H&#x2080; = 67.4 km/s/Mpc and c = 3 &times; 10<sup>8</sup> m/s
              gives 1.04 &times; 10<sup>&minus;10</sup> m/s&sup2;.
              Milgrom&apos;s observed value: 1.20 &times; 10<sup>&minus;10</sup>.
              Error: ~13%. At the SH0ES value H&#x2080; = 73 km/s/Mpc the same formula gives 1.13 &times; 10<sup>&minus;10</sup>, 6% below;
              that is the &ldquo;6&ndash;13%&rdquo; in the badge, and it is why the badge says H&#x2080;-dependent.
            </p>
          </div>
        </div>

        <h2>Comparison</h2>
        <div className="grid-2" style={{ margin: '1.5rem 0' }}>
          <div className="card">
            <h3>MOND (Milgrom 1983)</h3>
            <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <li>a&#x2080; is a fitted acceleration scale; whether it is constant is open within MOND</li>
              <li>Value determined empirically from galaxy fits</li>
              <li>The near-equality a&#x2080; &#x2248; cH&#x2080; has been discussed in the MOND literature for decades, with no accepted derivation</li>
              <li>Extremely successful at fitting rotation curves</li>
            </ul>
          </div>
          <div className="card">
            <h3>Synchronism</h3>
            <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <li>a&#x2080; &#x2248; cH&#x2080;/2&#x03C0; is <strong>posited</strong>, not derived from C</li>
              <li>Value from dimensional analysis of H&#x2080; and c (shared with other frameworks)</li>
              <li>Two interpolating functions have been used, in different fits: early RAR comparisons used the standard McGaugh et al. (2016) &#x03BD;; the framework&apos;s own tanh-log compander, when its &#x03B3; is left free, lands on &#x03B3; &#x2248; &frac12;, which is <em>Milgrom&apos;s simple &#x03BC;</em> exactly (C = x/(x+2), with x = g/a&#x2080;&prime; and a&#x2080; = 2a&#x2080;&prime;, i.e. Milgrom&apos;s simple &mu;(g/a&#x2080;) with g/a&#x2080; = x/2). These are different functions (&#x0394;BIC between them is quoted on <Link href="/coherence-function" style={{ color: 'var(--color-accent-blue)' }}>Coherence Function</Link>); <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</Link> says which fit used which</li>
              <li>Predicts EFE = 0 structurally <em>for the strict C(ρ<sub>local</sub>) reading</em> &mdash; the load-bearing premise is that C is independent of &Phi;, not locality per se (archive 2026-08-24: a fully non-local, &Phi;-independent C still gives EFE = 0 to 10<sup>&minus;13</sup>; a &nabla;&Phi;-keyed C gives 0.046). At the fitted &#x03B3; = &frac12; the compander that actually reproduces rotation curves is keyed on acceleration, and its EFE is MOND&apos;s identically once it is completed as a field equation (QUMOND/AQUAL); the algebraic fit used on SPARC has no EFE at all &mdash; so the EFE = 0 prediction has no live carrier that fits galaxies. If one reads the acceleration-keyed compander with EFE = 0 anyway, its Solar-System floor is γ &#x2273; 0.87 from planetary precessions (the direct tail, explorer 2026-10-15), not Cassini&apos;s quadrupole, and its next adjudicator is the galaxy-side EFE detection on SPARC (Chae et al. 2020, ApJ 904, 51: &gt;4&#x03C3;), which has not been confronted in-house: untested, not refuted. See correction below and the reconciled caveat on <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link></li>
            </ul>
          </div>
        </div>

        <h2>The External Field Effect &mdash; Correction</h2>
        <div className="card" style={{ borderLeft: '3px solid #f87171', marginBottom: '1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Correction (2026-08-02), itself corrected 2026-08-09:</strong> the paragraphs below previously
            attributed the External Field Effect to &ldquo;the nonlinear Poisson equation that implements the
            coherence function,&rdquo; and the 0.3&ndash;0.4&times; figure was never actually derived from one.
            That much stands. <strong>But the 2026-08-02 correction justified itself with a claim that was
            false</strong> &mdash; it said the object &ldquo;does not exist in this framework&rdquo; and cited{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>
            {' '}as stating &ldquo;correctly and repeatedly&rdquo; that there is no field equation anywhere in the
            galaxy sector. The archive has had one since 2025-12-01: Appendix D §D.2 states
            ∇²Φ&nbsp;=&nbsp;4πGρ/C, §D.3 effective Einstein equations, §D.5 a worldline action. The reason the
            0.3&ndash;0.4&times; figure is not derivable is <em>not</em> that no field equation exists; it is that
            the one the archive states (L1) is eliminated a priori by a vacuum source floor, and the one the
            site&apos;s tests actually use (∇·[C∇Φ]&nbsp;=&nbsp;4πGρ &mdash; <strong>which is Refracted Gravity&apos;s
            field equation</strong>, Matsakos &amp; Diaferio 2016, published a decade before this sector rediscovered it,
            with a permittivity in the same family as the floored C, identical to it only at &gamma;&nbsp;=&nbsp;Q&nbsp;=&nbsp;&frac12; with the knee
            rescaled 2&times; (below the knee the tanh-log form is linear in &rho;, while RG&apos;s goes as &rho;<sup>2Q</sup>); it reduces to
            g&nbsp;=&nbsp;g<sub>bar</sub>/C only in spherical symmetry) gives no MOND-type external field effect, not 0.3&ndash;0.4&times;.
            Two meanings of &ldquo;EFE&rdquo; need separating here. (a) Does a uniform external field change a system&apos;s own field? No: the equation
            is linear in &Phi;, so the self-field superposes unchanged. (b) Does the external field have <em>any</em> internal effect? Yes, wherever
            C varies inside the system: &nabla;&middot;(C&nbsp;g<sub>ext</sub>) = g<sub>ext</sub>&middot;&nabla;C &ne; 0, so the external field is refracted, a
            linear, dipolar effect of order g<sub>ext</sub>&middot;&Delta;C/C (see the field-equation box below). &ldquo;EFE&nbsp;=&nbsp;0&rdquo; on this
            site means (a), and holds exactly only for the algebraic reading or uniform C. The conclusion below is unchanged; its stated reason is.
          </p>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Applying the framework&apos;s actual structure instead: C is a function of <strong>local matter
          density ρ</strong> alone. A uniform external gravitational field does not change ρ. So an algebraic
          g<sub>obs</sub>&nbsp;=&nbsp;g<sub>bar</sub>/C(ρ) modification <strong>predicts EFE&nbsp;=&nbsp;0 exactly, provided the external field
          is not itself divided by C</strong>. The archive never states that rule. If g<sub>bar</sub> includes the external field g<sub>ext</sub>, each part of a
          body falls at g<sub>ext</sub>/C(x), so the body&apos;s internal motions pick up g<sub>ext</sub>[1/C(x) &minus; 1/C(x<sub>cm</sub>)], a term of order
          g<sub>ext</sub>&Delta;C/C, the same order as the field-equation refraction below; EFE&nbsp;=&nbsp;0 then holds only where C is uniform across the body.
          Either way it is a statement about the algebraic reading only.
          The field-equation completion refracts an external field, as the next box shows. It is a sharper structural
          claim than &ldquo;0.3&ndash;0.4&times; MOND.&rdquo; Three qualifications an expert reader supplies
          immediately, stated here so they don&apos;t have to: <strong>(1)</strong> EFE&nbsp;=&nbsp;0 <em>is</em> the Strong Equivalence Principle, which
          is also &Lambda;CDM&apos;s prediction for internal galaxy dynamics &mdash; so this channel is{' '}
          <strong>refutation-only</strong>: a confirmed EFE detection wounds this framework and &Lambda;CDM alike
          while selecting MOND, and no EFE outcome can ever select this framework over &Lambda;CDM.{' '}
          <strong>(2)</strong> The reported ~4&sigma; detection (Chae, Lelli, Desmond, McGaugh, Li &amp;
          Schombert 2020, ApJ 904, 51) is contested in the literature &mdash; a &Lambda;CDM-mimicry argument
          (Paranjape &amp; Sheth 2022) and a no-EFE result in Coma ultra-diffuse galaxies (Freundlich et al. 2022) &mdash; a debate cited here in both directions, noting it
          currently cuts in this framework&apos;s <em>favor</em>. <strong>(3)</strong> Per the ledger&apos;s
          2026-08-05 execution, EFE&nbsp;=&nbsp;0 is <strong>not-evaluable</strong> against Chae&apos;s data
          anyway: at Chae&apos;s own measurement radii the framework&apos;s density law misses the rotation curves
          by 3&ndash;4 dex &mdash; 38&ndash;92&times; the entire EFE signal &mdash; so a 10&ndash;17% velocity
          effect cannot refute (or support) a model whose baseline is off by 10&sup3;&ndash;10&#x2074; on the
          same points.
        </p>
        <div id="field-equation" style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem', marginBottom: '1rem' }}>
          <strong style={{ color: '#38bdf8' }}>The field-equation completion: momentum, striction and the external field.</strong>{' '}
          An algebraic g = g<sub>bar</sub>/C(ρ) is not sourced by a field equation. The one-line completion
          &nabla;&middot;[C(ρ)&nabla;Φ] = 4πGρ (Refracted Gravity&apos;s equation) reproduces g = g<sub>N</sub>/C exactly in
          spherical symmetry. Three properties matter.
          <br />&bull; <strong>On its own it does not conserve momentum.</strong> Integrating the force density &minus;ρ&nabla;Φ over an
          isolated system leaves a net self-force F = &minus;(1/8πG)&int;|&nabla;Φ|²&nabla;C d³x. That vanishes for reflection-symmetric
          C profiles (hence spherical symmetry), not in general: a lopsided system would push itself. The variational
          form, with action term &minus;&int;C(ρ)|&nabla;Φ|²/8πG, adds a <em>striction</em> force density
          &minus;ρ&nabla;(C&prime;(ρ)|&nabla;Φ|²/8πG), and that cancels the self-force exactly. Momentum conservation <em>is</em> the
          striction term. The site&apos;s Refracted Gravity disc runs (<Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>)
          and the globular-cluster window solve the field equation without it.
          <br />&bull; <strong>Striction is not small wherever the knee is inside the object.</strong> At this framework&apos;s A&middot;V² knee
          it is &le;2&times;10&#8315;&#8309; of gravity, because that knee never enters a disc. With the knee inside a disc it reaches 164&times;
          the vertical restoring force. At globular-cluster knee shells it is 1.7&ndash;13&times; gravity and points outward
          (explorer, 2026-09-16).
          <br />&bull; <strong>The external field is refracted, not ignored.</strong> Linearity in Φ gives superposition, but an external
          field is solved with the system&apos;s own C(x), so wherever &nabla;C &ne; 0 it bends, like a field in a dielectric.
          Without striction (&ldquo;L2&rdquo;) that is a linear external-field effect of order g<sub>ext</sub>&middot;&Delta;C/C: about
          0.3&ndash;0.37 g<sub>ext</sub> beyond the knee in a halo globular cluster. With striction (&ldquo;L3&rdquo;) the internal residuals
          are 1&ndash;30 g<sub>ext</sub> and there is a quadratic term, a nonlinear EFE. EFE&nbsp;=&nbsp;0 holds exactly only for the
          algebraic reading, or when C is uniform across the system. This linear refraction EFE is distinct from MOND&apos;s and has not been confronted with data.
          For Refracted Gravity it is order unity for low-density satellites, about (&Delta;&epsilon;/&epsilon;) &times; (g<sub>ext</sub>/g<sub>int</sub>),
          and dipolar (m&nbsp;=&nbsp;1, aligned with the host), unlike Newtonian tides, which are quadrupolar. Separately, RG&apos;s spherical ceiling
          1/&epsilon;<sub>0</sub> (exact by Gauss&apos;s law) is below the boost every classical dwarf spheroidal needs under RG&apos;s disc calibration
          (&ge; 4&sigma;, including Leo I at 9&ndash;15&sigma;, which RG keeps in equilibrium; explorer 2026-10-21). The effect belongs to the
          field-equation class, so it is RG&apos;s prediction (prior art). This framework&apos;s own permittivity is already excluded on SPARC and by lunar
          laser ranging, so testing it here could add a second root to that refutation but could not move the confirmed count (<Link href="/test-catalog#what-excluded-covers" style={{ color: 'var(--color-accent-blue)' }}>what &ldquo;excluded&rdquo; covers</Link>).
         
          <br />&bull; <strong>Floored vs unfloored C.</strong> &ldquo;The knee never enters a disc, so none of this touches the framework&apos;s
          parameters&rdquo; holds for the floored form, where C &asymp; Ω<sub>m</sub> below the knee. For the unfloored form
          C = γρ/ρ<sub>c</sub> below the knee, &nabla;ln C = &nabla;ln ρ exactly, whatever the knee and γ. The equation then
          becomes &nabla;²Φ + &nabla;ln ρ&middot;&nabla;Φ = 4πGρ<sub>c</sub>/γ, and refraction is order R/h in any thin disc.
          <br />The vacuum problem remains in both forms: empty space has C&nbsp;&rarr;&nbsp;0 (or the floor), and that controls the
          exterior field of an isolated mass. Full derivations: <code>explorer/findings/efe-zero-survives-momentum-objection-but-the-substitution-was-never-evaluated.md</code>,{' '}
          <code>explorer/findings/l2-is-not-l3-for-a-disc-and-the-action-adds-a-force-the-tests-omit.md</code>,{' '}
          <code>explorer/findings/under-the-action-gc-knee-shells-are-striction-dominated-and-the-gc-window-is-an-l2-object.md</code>.
          <details style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            <summary style={{ cursor: 'pointer' }}>Revision note</summary>
            From 2026-08-04 this box was titled &ldquo;EFE = 0 survives the obvious momentum-conservation objection&rdquo;. It said the
            completion &ldquo;conserves momentum&rdquo; and that, being linear in Φ, &ldquo;EFE = 0 is preserved exactly.&rdquo; The first is true
            only in spherical symmetry or with striction included. The second confuses superposition with the absence of
            refraction. The research archive recorded the momentum point on 2026-08-26 and the refraction point on 2026-09-16;
            a researcher simulated-visitor persona found the box still asserting both on 2026-09-17.
          </details>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          There <em>is</em> a real environmental effect in this framework &mdash; it is just not the EFE. Ambient
          medium density adds to local ρ, raising C and suppressing the boost: an <strong>ambient-density
          effect</strong>, keyed on ρ<sub>ambient</sub> rather than MOND&apos;s g<sub>ext</sub>&nbsp;∝&nbsp;M/r².
          Two satellites at the same external acceleration but different host gas content would behave
          identically under MOND and differently here. That is a second distinct prediction, separate from the refraction
          above, and like it, untested and on the excluded density-keyed branch. A tidal argument (archive, 2026-08-21)
          estimates it is systematics-limited at signal/systematics &asymp; 4&times;10<sup>&minus;3</sup>.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
          <strong style={{ color: '#38bdf8' }}>Correction (2026-08-03):</strong> the paragraph above previously
          called this &ldquo;an open, unclaimed test&rdquo; that had not been checked against SPARC or Chae et al.
          (2020). That was stale &mdash; it already has an ID and a verdict. <Link href="/tier-1-existing" style={{ color: '#38bdf8' }}>TEST-05</Link>{' '}
          computes the lever comparison (MOND+EFE&apos;s external-acceleration coupling vs. this
          framework&apos;s ambient-density coupling), cites Chae et al. 2020/2021&apos;s ~4σ EFE detection, and
          the registered run (SPARC RAR offsets vs. Cosmicflows-4 ambient density, N&nbsp;=&nbsp;141) gives
          r²&nbsp;=&nbsp;0.0001 &mdash; the kill bar fires. <strong>Scope:</strong>{' '}
          that run refuted the registered amplitude (&gt;&nbsp;20% of the scatter from Mpc-scale density). It did not hold
          g<sub>ext</sub> fixed or measure gas density at a satellite, so it did not run the two-satellite discriminator above. Two independent expert simulated-visitor passes (2026-08-03)
          flagged this page and <Link href="/for-researchers" style={{ color: '#38bdf8' }}>For Researchers</Link>{' '}
          as stating incompatible things (&ldquo;0 tests that could select it&rdquo; vs. an uncatalogued live
          discriminator); the resolution is that it was never uncatalogued, the cross-reference from this page
          just never pointed to it.
        </p>
        <div className="card" style={{ marginTop: '1rem', borderLeft: '3px solid #38bdf8' }}>
          <h3 style={{ color: '#38bdf8' }}>Tidal Dwarf Galaxy Test</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            For a 10<sup>7</sup> M&#x2609; TDG at g<sub>ext</sub> = 1.0 a&#x2080;,
            Synchronism predicts &#x03C3; ~ 10.5&ndash;14.5 km/s while MOND predicts &#x03C3; ~
            10.9&ndash;40.9 km/s. Observable with the NGC 5291 system (Bournaud et al. 2007, Lelli et al. 2015).
            {' '}<strong>These two intervals are untraced (flagged 2026-11-11):</strong> no mass range or estimator is recorded for them, and both lie above the isolated deep-MOND value for 10<sup>7</sup> M&#x2609;, &#x03C3; = (4GMa&#x2080;/81)<sup>1/4</sup> &asymp; 9.4 km/s, although an external field can only lower &#x03C3;. Do not use them.
          </p>
          <ValidationBadge status="untested" label="Nested inside MOND's interval — see caveat" />
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            <strong>Correction (2026-08-01):</strong> this is not an independent novel prediction. Three
            problems, on the site&apos;s own numbers elsewhere: (1) <strong>the intervals are nested</strong> &mdash;
            [10.5, 14.5] sits almost entirely inside MOND&apos;s [10.9, 40.9]. Only &#x03C3; &gt; 14.5 discriminates,
            and that outcome falsifies Synchronism while leaving MOND untouched &mdash; this is the site&apos;s own
            <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}> nested-submodel argument</Link>{' '}
            showing up as a concrete interval. (2) <strong>The lever generating it is already dead:</strong> the
            weaker EFE is a consequence of the bounded boost B &#8804; 1/&#x03A9;<sub>m</sub> &#8776; 3.17, and that
            boost ceiling is exactly what TEST-09 and TEST-10 fire on in{' '}
            <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link>. (3) The
            0.3&ndash;0.4&times; factor is read off the same RAR fit that converges to MOND&apos;s simple-&#x03BC;
            function (see <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy
            Rotation</Link>), so it is not independent of that fit. This card is kept for the record; it should
            not be read as a standing discriminating prediction, consistent with{' '}
            <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>{' '}
            and <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> both
            stating zero discriminating tests remain.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            <strong>Further correction (2026-08-02):</strong> the mechanism this card&apos;s numbers were built
            on (the &ldquo;nonlinear Poisson equation&rdquo;) has been retracted above &mdash; the structural
            prediction is EFE&nbsp;=&nbsp;0, not a weakened MOND EFE, so the quoted 10.5&ndash;14.5 km/s interval
            does not follow from anything currently on the site. Independently, an isolated-deep-MOND check for a
            10<sup>7</sup>&nbsp;M&#x2609; system gives &#x03C3;&nbsp;=&nbsp;(4GMa&#x2080;/81)<sup>1/4</sup>&nbsp;&asymp;&nbsp;9.4&nbsp;km/s (with the observed a&#x2080; = 1.2&times;10⁻¹⁰; the framework&apos;s cH&#x2080;/2&pi; gives 9.1&nbsp;km/s),
            radius-independent &mdash; below both quoted intervals, which the EFE (in MOND) can only lower further, not
            raise. No radius is stated for either interval and MOND&apos;s 40.9&nbsp;km/s upper bound does not
            reconstruct from the stated mass. The nested-interval, non-discriminating conclusion above still
            stands independent of this arithmetic; the specific numbers in this card do not and should not be
            cited.
          </p>
        </div>

        <h2>Sessions and History</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The dimensional relation a₀ ≈ cH₀/(2π) was proposed in Sessions #87&ndash;88 of the autonomous research
          program. Session #91 reached it again via{' '}
          <Link href="/freemans-law" style={{ color: 'var(--color-accent-blue)' }}>Freeman&apos;s Law</Link>, but that is
          the same relation read backwards: Σ₀ = a₀/(2πG) is an exact rewriting of a₀, so the two routes are one
          number, not two derivations, and their agreement is not a consistency check. As Step 2 says, no calculation
          on this site or in the archive yields the 2π (the literal Hubble-sphere computation gives cH₀/2). The match
          is also weak evidence on its own: a grammar of 43 simple prefactors on cH₀ hits 89% of targets in the
          range 0.1&ndash;0.3 cH₀ to within ±10%, and the archive has used five such routes. <strong>The framework fixes
          no relation between the dark-energy knee and a₀′.</strong> A link through the constant knee would force a
          constant a₀ (n = 0 in a₀ ∝ E(z)ⁿ), which Ciocan&apos;s redshift bins disfavour at about 5σ, conditional on a
          redshift-flat gas systematic. Different z = 0 matches imply n anywhere from −1 to +1.7, so the slope, not
          the level, is the test (explorer finding <code style={{ fontSize: '0.78rem' }}>shared-scale-rho-lambda-a0-the-level-is-free-and-the-slope-is-the-bet.md</code>).
        </p>
          <details style={{ marginTop: '0.4rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            <summary style={{ cursor: 'pointer' }}>Revision note</summary>
            Until 2026-10-15 this paragraph read &ldquo;Derived in Sessions #87&ndash;88 &hellip; independently stress-tested
            in Session #91 &hellip; Both derivations agree, providing internal consistency.&rdquo; A simulated-visitor
            graduate-physics persona pointed out that it contradicted Step 2 and /parameter-derivations.
          </details>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <PathNextButtons currentPath="/mond-unification" />
          <Link href="/mond-comparator" className="btn-secondary">
            Try It: MOND Comparator
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/mond-unification" />
      <details id="corrections-log" style={{ margin: '2rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim). Dated corrections moved here from the running text on 2026-11-08, verbatim, in page order.</summary>
        <ul style={{ paddingLeft: '1.1rem' }}>
          <li>Revised 2026-10-12: this sentence read &ldquo;has not been run&rdquo; after both runs.</li>
          <li>Corrected 2026-07-22: the 1.08 / &ldquo;~10%&rdquo; previously shown here belongs to H&#x2080; = 70, not the 67.4 stated in this very step.</li>
          <li>the direction the site&apos;s own f<sub>DM</sub>&nbsp;=&nbsp;1&minus;C identity implies &mdash; corrected 2026-08-04, this previously read &ldquo;C(ρ)&middot;g,&rdquo; the opposite direction</li>
          <li>rewritten 2026-08-12; this sentence previously ended &ldquo;already in tension with Chae et al. 2020&rdquo;, a claim the research ledger withdrew on 2026-08-05</li>
          <li>Until 2026-10-21 this sentence called it &ldquo;the one genuinely distinct external-field prediction of this family&rdquo; with no scope.</li>
          <li>Corrected 2026-11-12: the a&#x2080;(z) paragraph labelled the 2.15 row (1.20&nbsp;&times;&nbsp;E(1), McGaugh&apos;s anchor) &ldquo;cH(z)/2&#x03C0; on the same anchor&rdquo;, which read as the framework&apos;s own number (1.86, ~9.8&#x03C3; on the measurement error).</li>
        </ul>
      </details>
    </>
  );
}
