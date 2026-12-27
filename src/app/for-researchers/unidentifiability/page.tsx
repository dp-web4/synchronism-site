import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export const metadata: Metadata = {
  title: 'When γ and the Knee Can’t Be Measured Separately',
  description: 'If a density law’s knee lies above every sampled density, only the ratio γ/ρ_crit can be measured.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function Unidentifiability() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/unidentifiability" />
      <h1>When γ and the Knee Can&rsquo;t Be Measured Separately</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>A warning about method, not a finding.</strong> If the knee of a density law lies above every density in the sample, then C &asymp; &gamma;x, and the data fix only the ratio &gamma;/&rho;<sub>crit</sub>.
        </p>

        <div id="unidentifiability" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #8b5cf6', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Density-keyed unidentifiability &mdash; when the knee sits above the sampled density, the interpolant is unmeasurable</h2>
            <ValidationBadge status="audited-negative" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Audited-Negative. A general caution about fitting density-keyed laws; not a result about the data.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>Statement.</strong> Take any algebraic modification of gravity keyed on local density,
            g<sub>obs</sub> = g<sub>bar</sub>/&#x03B5;(&#x03C1;), with a saturating &#x03B5;. <em>If</em> its knee &#x03C1;<sub>c</sub> sits above every density
            the data sample, &#x03B5; equals its own linearisation there, and the shape parameter and the knee enter only through one ratio. The data
            then measure that ratio and the floor, nothing else.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Where it does not apply: here.</strong> With one free global knee, &#x03B3; and &#x03C1;<sub>c</sub> are separately identified on SPARC
            (correlation +0.89, explorer 2026-11-02), and at the archive&apos;s own knee, 0.028&middot;V<sup>0.5</sup>, 45 of 122 galaxies have points above it.
            The Fisher numbers this page printed until 2026-12-16 came from a knee of about 10&sup3; M<sub>&#x2609;</sub>/pc&sup3;, a units slip no fit uses.
            Refracted Gravity is the other contrast case: same family, knee fitted <em>inside</em> the sampled range, shape parameters measured
            (Matsakos &amp; Diaferio 2016; Cesare et al. 2020).
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            <strong>Novelty:</strong> none. A linearised model cannot constrain its nonlinearity. It is kept as a check to run before fitting any
            density-keyed law.
          </p>

        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/unidentifiability" />
    </>
  );
}
