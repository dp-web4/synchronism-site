'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function SoundVelocity() {
  return (
    <>
      <Breadcrumbs currentPath="/sound-velocity" />
      <PathNav currentPath="/sound-velocity" />
      <h1>Sound Velocity</h1>
      <ValidationBadge status="reparametrization" label="r = 0.982 — circular, and the equation gives the opposite sign" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          The strongest correlation in the chemistry work is sound speed against the coherence parameter, r = 0.982, for elemental
          solids. It is not evidence for the framework, for two separate reasons.
        </p>

        <h2>It is circular</h2>
        <p>
          The archive defines &#x03B3; for these solids as 2T/&#x03B8;<sub>D</sub>, where &#x03B8;<sub>D</sub> is the Debye temperature. At a fixed
          temperature, 1/&#x03B3; is then just &#x03B8;<sub>D</sub> rescaled, so &ldquo;sound speed against 1/&#x03B3;&rdquo; and &ldquo;sound speed against
          &#x03B8;<sub>D</sub>&rdquo; are the same correlation to every digit. And the Debye temperature is itself set by the sound speed and the
          atomic spacing (Debye, 1912). The 0.982 is that textbook relation.
        </p>

        <h2>The equation itself gets the sign wrong</h2>
        <p>
          C(&#x03C1;) rises with density at every setting. Sound speed is &#x221A;(K/&#x03C1;), with K the stiffness, and denser elements are often slower:
          diamond (3.51 g/cm&sup3;) carries sound at about 12,000 m/s, lead (11.34 g/cm&sup3;) at about 1,190. Computed from real densities for
          22 elemental solids, the rank correlation between C(&#x03C1;) and sound speed is &minus;0.32 at every &#x03B3; and &#x03C1;<sub>crit</sub> tried.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          The same two problems for the other correlations:{' '}
          <Link href="/chemistry-correlation-explorer" style={{ color: 'var(--color-accent-blue)' }}>Chemistry Correlation Explorer</Link>.
        </p>

        <div style={{ marginTop: '2rem' }}>
          <Link href="/electronegativity" className="btn-primary">
            Next: Electronegativity &rarr;
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/sound-velocity" />
    </>
  );
}
