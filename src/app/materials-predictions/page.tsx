'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function MaterialsPredictions() {
  return (
    <>
      <Breadcrumbs currentPath="/materials-predictions" />
      <h1>Materials Predictions</h1>
      <ValidationBadge status="failed" label="Both proposed design rules withdrawn" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          None survives. The archive proposed two design rules for materials, and the site has withdrawn both.
        </p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>&ldquo;Optimize at &#x03B3; &#x2248; 1.&rdquo;</strong> Nothing in the equation singles out &#x03B3; = 1, and the values near 1 were fitted
            against a quantity built from the Debye temperature (<Link href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>The &#x03B3; &#x2248; 1 Band</Link>).</li>
          <li><strong>&ldquo;Minimise &#x03B7; to raise T<sub>c</sub>.&rdquo;</strong> The formula behind it is 6.5&times; wrong for YBCO and has no upper
            limit (<Link href="/superconductivity" style={{ color: 'var(--color-accent-blue)' }}>Superconductivity</Link>).</li>
        </ul>

        <h2>Honest Limitations</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The coherence function cannot predict:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li>Transition temperatures (melting points are off by 53% on average)</li>
          <li>Crystal structure stability (no lattice parameter)</li>
          <li>Electronic band structure effects</li>
          <li>Magnetic properties and the Hall coefficient</li>
          <li>Multi-channel &#x03B3; interactions (&#x03B3;<sub>phonon</sub>, &#x03B3;<sub>electron</sub>, &#x03B3;<sub>optical</sub> don&apos;t correlate)</li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          For quantitative materials prediction, you still need DFT, molecular dynamics, and
          domain-specific models.
        </p>

        <div style={{ marginTop: '2rem' }}>
          <Link href="/chemistry-limitations" className="btn-primary">
            Next: Chemistry Limitations &rarr;
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/materials-predictions" />
    </>
  );
}
