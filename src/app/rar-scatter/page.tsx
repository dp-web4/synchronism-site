'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import EquationDisplay from '@/components/EquationDisplay';

export default function RarScatter() {
  return (
    <>
      <Breadcrumbs currentPath="/rar-scatter" />
      <h1>RAR Scatter</h1>
      <ValidationBadge status="failed" label="Environment predicts neither the offset (r² = 0.0001) nor the spread (r² = 0.01), against a registered >20%" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          <strong>New Prediction #2 (NP2)</strong>: The scatter in the Radial Acceleration Relation
          depends on environment. <strong>Does it? On the one run that measured environment, no.</strong> SPARC galaxies
          placed in the Cosmicflows-4 density field give r&sup2;&nbsp;=&nbsp;0.0001 (N&nbsp;=&nbsp;141, p&nbsp;=&nbsp;0.89), against a
          registered prediction of more than 20% of the scatter, so the kill fired (TEST-03s on{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1: Existing Data</Link>). That run tested whether environment <em>shifts</em> a galaxy&apos;s average position on the relation. The prediction is about
          the <em>spread</em>, so that was tested separately on 2026-12-26, and it is null too (<a href="#spread-test" style={{ color: 'var(--color-accent-blue)' }}>below</a>).
          <strong> Correction (2026-07-04):</strong> this is <em>not</em> a prediction standard models
          avoid &mdash; MOND&apos;s External Field Effect (EFE) also predicts environment-dependent RAR
          scatter, so a detection here does not by itself discriminate Synchronism from MOND.
        </p>

        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong>Local density, point by point (the within-galaxy version):</strong> the boost each SPARC point requires scatters
          0.161&nbsp;dex conditioned on local baryonic density and 0.118&nbsp;dex conditioned on g<sub>bar</sub> (1.37&times; wider;
          1.34&ndash;1.77&times; across gas and scale-height treatments; 2,622 points). At fixed g<sub>bar</sub>, density adds nothing:
          partial correlation +0.0012 (explorer 2026-08-02), partial slope +0.003 with 95% CI &minus;0.022 to +0.027 on the 2,438
          points behind the density fit (explorer 2026-11-04). No &#x03B3;, &#x03C1;<sub>crit</sub> or compander enters. Details on{' '}
          <Link href="/test-record#density-form-free-null" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
        </p>

        <h2>What Is RAR Scatter?</h2>
        <p>
          The Radial Acceleration Relation plots observed gravitational acceleration (g<sub>obs</sub>)
          against the acceleration predicted from baryonic mass alone (g<sub>bar</sub>). Across
          thousands of galaxies, this relation is remarkably tight &mdash; but not perfectly tight.
          The scatter around the mean relation is measured as &#x03C3;<sub>int</sub> (intrinsic
          scatter in dex).
        </p>
        <p>
          Standard models &mdash; both CDM and basic MOND &mdash; predict that this scatter should be
          <strong> constant</strong> regardless of a galaxy&apos;s environment. A galaxy in a dense
          cluster should scatter the same amount as an isolated field galaxy.
        </p>

        <h2>Synchronism&apos;s Prediction</h2>
        <p>
          The archive predicted that galaxies in dense surroundings (clusters, groups) scatter <strong>less</strong> around the relation than
          isolated ones. Its argument was that higher ambient density makes C change more steeply, which &ldquo;stiffens&rdquo; the coherence profile.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>That sign does not follow from C(&#x03C1;).</strong> The slope dC/d&#x03C1; is largest at zero density and only falls. The response of
          the gravity boost, d&nbsp;ln&nbsp;C/d&nbsp;ln&nbsp;&#x03C1;, falls too: 0.95, 0.67 and 0.17 at 0.1, 1 and 10 times &#x03C1;<sub>crit</sub> (&#x03B3;&nbsp;=&nbsp;0.489).
          Only dC/d&nbsp;ln&nbsp;&#x03C1; rises with density, and only below the knee. So what the tests below score is the archive&apos;s stated prediction, not a
          consequence of its equation.
        </p>

        <h2 id="spread-test" style={{ scrollMarginTop: '5rem' }}>Does the spread depend on environment? (2026-12-26)</h2>
        <ValidationBadge status="failed" label="Spread vs environment: r² = 0.01, under the 0.09 kill bar" />
        <p style={{ marginTop: '0.6rem' }}>
          Same 141 galaxies, same Cosmicflows-4 densities, same bar as the July run; design committed before the script. Two measures of spread were used:
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
            <thead><tr style={{ textAlign: 'left' }}>
              <th style={{ padding: '0.35rem 0.5rem 0.35rem 0' }}>Spread</th><th style={{ padding: '0.35rem 0.5rem' }}>r (95% range)</th><th style={{ padding: '0.35rem 0.5rem' }}>r&sup2;</th><th style={{ padding: '0.35rem 0.5rem' }}>Densest third &divide; sparsest third</th>
            </tr></thead>
            <tbody>
              <tr style={{ borderTop: '1px solid var(--color-dark-border)' }}><td style={{ padding: '0.35rem 0.5rem 0.35rem 0' }}>Within each galaxy</td><td style={{ padding: '0.35rem 0.5rem' }}>&minus;0.10 (&minus;0.26 to +0.06)</td><td style={{ padding: '0.35rem 0.5rem' }}>0.011</td><td style={{ padding: '0.35rem 0.5rem' }}>0.91 (0.71 to 1.18)</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-dark-border)' }}><td style={{ padding: '0.35rem 0.5rem 0.35rem 0' }}>From galaxy to galaxy</td><td style={{ padding: '0.35rem 0.5rem' }}>&minus;0.09 (&minus;0.26 to +0.09)</td><td style={{ padding: '0.35rem 0.5rem' }}>0.007</td><td style={{ padding: '0.35rem 0.5rem' }}>0.84 (0.57 to 1.20)</td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>What it excludes, and what it does not.</strong> The prediction fails at its registered size. Both signs lean the predicted way, but
          neither differs from zero, and a spread up to about 30&ndash;40% smaller in the densest third is still allowed. Planted effects show that reaching the kill bar would take a
          ratio of about 0.70 (within) or 0.54 (between), only just outside those ranges. It is the same environment test, so it adds nothing to the count of refutations.
          (<code>maintainer/scripts/rar_spread_vs_environment.py</code>; one AI session, not reviewed.)
        </p>

        <h2>The Test</h2>
        <p>
          Using the ALFALFA-SDSS cross-matched sample, &#x03C3;<sub>int</sub> = 0.086 dex was measured on the
          <em> optimal quality cut (N = 677)</em> — the full cross-match (N = 14,435) gives 0.118 dex; pairing
          the headline N with the optimal-cut statistic was a sample splice, corrected 2026-07-10
          (2026-10-24: the number is not a BTFR scatter: it is independent of V (shuffling V across galaxies gives 0.0870 vs 0.0864; explorer 2026-10-23), the residual of an in-sample photometric mass model, so it has no CDM verdict; see{' '}
          <Link href="/cdm-discrimination" style={{ color: 'var(--color-accent-blue)' }}>CDM Discrimination</Link>).
          The p = 5&times;10<sup>&minus;6</sup>, R&sup2; = 0.14 environment-density statistics below are <strong>not</strong>{' '}
          from this sample: they trace to a SPARC-scale (N&asymp;171) Hubble-type/morphology regression
          (archive Session 377), mislabeled as this test&apos;s result since 2026-04. The result:
        </p>
        <div className="card" style={{ borderLeft: '3px solid #f59e0b', margin: '1rem 0', padding: '0.75rem 1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            <strong>Correction (2026-07-09):</strong> at N = 14,585, R² = 0.14 would imply p of order
            10<sup>&minus;500</sup>, not 5×10<sup>&minus;6</sup> — mathematically impossible together. The registered
            environment-density test on the 14,585-galaxy sample has never been run. Full trace on{' '}
            <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>Tier 1: TEST-03/TEST-05 →</Link>
          </p>
        </div>

        <div className="grid-3" style={{ margin: '1.5rem 0' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ef4444' }}>r&sup2; = 0.0001</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              Environment (Cosmicflows-4 density) vs RAR offset, N&nbsp;=&nbsp;141: null, kill fired
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-accent-violet)' }}>p = 5 &times; 10<sup>&minus;6</sup></div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              Hubble type vs RAR scatter (SPARC, R&sup2;&nbsp;=&nbsp;0.14): real, but morphology, not environment
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#f59e0b' }}>r = +0.003</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              Isolation proxy vs scatter within each Hubble type (p&nbsp;=&nbsp;0.97, Session 381)
            </div>
          </div>
        </div>

        <h2>What This Means</h2>
        <p>
          There are two results here, and only one is about environment. <strong>Hubble type</strong> does predict RAR scatter on
          SPARC (p&nbsp;=&nbsp;5&times;10<sup>&minus;6</sup>, R&sup2;&nbsp;=&nbsp;0.14, surviving five confound controls; Sessions 376&ndash;378).
          Session 381 asked whether type was standing in for environment, and found it was not. Within each type an isolation proxy
          predicts nothing (r&nbsp;=&nbsp;+0.003, p&nbsp;=&nbsp;0.97), and rotation-curve roughness absorbs the type signal (type is
          non-significant once roughness is controlled, p&nbsp;=&nbsp;0.61): late-type galaxies have rougher curves. <strong>Environment</strong>,
          measured directly with an external density catalogue, predicts neither the offset (r&sup2;&nbsp;=&nbsp;0.0001) nor the spread (r&sup2;&nbsp;=&nbsp;0.01). <strong>Basic MOND (no EFE) does not
          predict environment dependence, but MOND with the External Field Effect does</strong> &mdash;
          EFE is a standard part of MOND phenomenology, not an ad-hoc addition, so this result does not
          separate Synchronism from the MOND family. CDM simulations with baryonic feedback can also
          potentially produce environment-dependent scatter.
        </p>

        <h2>Honest Caveat</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The coherence model&apos;s environment prediction explains about 1% of the RAR scatter at most (r&sup2;&nbsp;=&nbsp;0.0001 for the offset, 0.01 for the spread, against a
          registered &gt;&nbsp;20%). By its own standard this test has <strong>failed</strong>, not merely under-delivered. Most of the scatter likely comes from
          observational systematics (distance errors, inclination corrections, mass-to-light ratio
          assumptions) rather than any physical model. MOND plus standard M/L corrections already
          accounts for essentially all of the variance. See{' '}
          <Link href="/cdm-discrimination" style={{ color: 'var(--color-accent-blue)' }}>CDM Discrimination</Link>{' '}
          for how this same measurement bears on the CDM comparison.
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/cdm-discrimination" className="btn-primary">
            Next: CDM Discrimination &rarr;
          </Link>
          <Link href="/galaxy-rotation" className="btn-secondary">
            &larr; Galaxy Rotation Curves
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/rar-scatter" />
    </>
  );
}
