'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

const failureCategories = [
  { category: 'Outright failures (r < 0.2)', count: '~50', examples: 'Hall coefficient, magnetic susceptibility' },
  { category: 'Very weak (r = 0.2-0.4)', count: '~150', examples: 'Thermionic emission, penetration depth' },
  { category: 'Anomalous (γ backward)', count: '~30', examples: 'Piezoelectricity, bond strength' },
  { category: 'Moderate only (r = 0.4-0.6)', count: '~120', examples: 'Diffusion, Grüneisen parameter' },
];

export default function ChemistryLimitations() {
  return (
    <>
      <Breadcrumbs currentPath="/chemistry-limitations" />
      <PathNav currentPath="/chemistry-limitations" />
      <h1>Chemistry Limitations</h1>
      <ValidationBadge status="failed" label="Documented Failures" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Of 1,703 logged chemistry sessions (a session counter, not a census of distinct phenomena), ~11% failed outright and many more showed only
          weak correlations. This page documents what doesn&apos;t work and why.
        </p>

        <h2>Failure Breakdown</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {failureCategories.map(f => (
            <div key={f.category} className="card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                <span style={{ fontWeight: 500 }}>{f.category}</span>
                <span style={{ color: 'var(--color-accent-warm)', fontFamily: 'monospace' }}>{f.count} types</span>
              </div>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>e.g., {f.examples}</span>
            </div>
          ))}
        </div>

        <h2>Why These Fail</h2>

        <h3>Channel Independence</h3>
        <p>
          &#x03B3;<sub>phonon</sub>, &#x03B3;<sub>electron</sub>, and &#x03B3;<sub>optical</sub>{' '}
          don&apos;t correlate with each other. A material can have high phonon coherence (fast sound)
          but low electronic coherence (poor conductor). A single &#x03B3; can&apos;t capture
          multi-channel behavior.
        </p>

        <h3>Electronic and Magnetic Properties</h3>
        <p>
          The Hall coefficient is set by the sign and density of the charge carriers and the shape of the Fermi surface. Magnetic
          susceptibility is set by band structure and local moments. C(&#x03C1;) contains none of these.
        </p>

        <h3>Boundary vs. Bulk</h3>
        <p>
          Surface phenomena (catalysis, adsorption, thermionic emission) depend on boundary conditions
          that differ from bulk properties. C(&#x03C1;) describes bulk coherence; boundary coherence
          follows different rules.
        </p>

        <h3>Critical Points</h3>
        <p>
          C(&#x03C1;) has no critical exponents, so it says nothing about behaviour near a critical point. Older text called its exponents
          &ldquo;2&times; off&rdquo;; a function with none cannot be off (<Link href="/gamma-regimes" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Regimes</Link>).
        </p>

        <h2>What This Teaches</h2>
        <p>
          The high correlations in this track come from properties tied to the Debye temperature, which the &#x03B3; used here is
          built from (&#x03B3; = 2T/&#x03B8;<sub>D</sub>). They restate the Debye model of 1912
          (<Link href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>The &#x03B3; &#x2248; 1 Band</Link>). Properties that depend on
          spin, orbital structure or crystal symmetry are where the single parameter fails.
        </p>

        <div style={{ marginTop: '2rem' }}>
          <Link href="/honest-assessment" className="btn-primary">
            Full Honest Assessment &rarr;
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/chemistry-limitations" />
    </>
  );
}
