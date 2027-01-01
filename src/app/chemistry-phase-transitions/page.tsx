'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function ChemistryPhaseTransitions() {
  return (
    <>
      <Breadcrumbs currentPath="/chemistry-phase-transitions" />
      <h1>Phase Transitions in Chemistry</h1>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <ValidationBadge status="reparametrization" label="Transition Location (mostly Debye θ_D restated)" />
        <ValidationBadge status="failed" label="Critical Exponents" />
      </div>

      <section className="section content-width">
        <p>
          Does coherence tell you <em>where</em> a material changes phase? The archive&apos;s answer was yes, at the
          &#x03B3;&nbsp;&#x2248;&nbsp;1 boundary. The audit found that about 86% of that &ldquo;89% validation&rdquo; restates the
          Debye temperature &theta;<sub>D</sub> (1912) in new notation. That makes it a reparametrization, not a
          prediction. The framework also says nothing about <em>how</em> transitions unfold (its curve has no critical point, so it
          gives no critical exponents), and melting points are 53% off on average. The per-material &#x03B3; values below come from
          &#x03B3;&nbsp;=&nbsp;2/&#x221A;N<sub>corr</sub>, a formula that is{' '}
          <Link href="/gamma-calculator">audited-negative</Link> (a guess that gives wrong results for superconductors). Read
          them as the archive&apos;s original picture, not current results.
        </p>

        <h2>What the Archive Claimed (February 2026)</h2>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <h3>Melting/Boiling</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Phase transitions happen at the &#x03B3; &#x2248; 1 boundary where coherence changes
              rapidly. The function correctly identifies which materials have higher/lower transition
              temperatures relative to each other.
            </p>
          </div>
          <div className="card">
            <h3>Superconductivity</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Cooper pairs represent 2-body correlations (N<sub>corr</sub> = 2, &#x03B3; = &#x221A;2). The γ Calculator uses 10&#x2077; for the same system, which changes &#x03B3; by a factor of about 2,200. N<sub>corr</sub> has no counting rule.
              The transition to superconductivity is a coherence phase transition.
            </p>
          </div>
          <div className="card">
            <h3>Superfluidity</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Bose-Einstein condensation = macroscopic quantum coherence. The entire fluid has
              N<sub>corr</sub> = N (all particles correlated), driving &#x03B3; &rarr; 0.
            </p>
          </div>
          <div className="card">
            <h3>Magnetic Transitions</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Curie/N&eacute;el temperatures mark coherence transitions in spin systems.
              Correctly located but spin-orbit coupling dominates, which C(&#x03C1;) ignores.
            </p>
          </div>
        </div>

        <h2>What It Gets Wrong</h2>
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--color-accent-warm)' }}>Critical Exponents: None to Compare</h3>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Real phase transitions belong to universality classes with specific critical exponents
            (&#x03B2;, &#x03B3;, &#x03B4;, etc.). C(&#x03C1;) is a smooth curve with no critical point, so it
            predicts no exponents at all. That is a bigger gap than a wrong value: the function cannot
            describe what happens at a phase transition. See{' '}
            <Link href="/coherence-function">Coherence Function</Link>.
          </p>
          <ValidationBadge status="failed" label="No Critical Point" />
        </div>

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--color-accent-warm)' }}>Melting Points: 53% Average Error</h3>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Crystal structure, defects, impurities, and multi-body effects dominate actual melting
            behavior. A single coherence parameter cannot capture this complexity.
          </p>
          <ValidationBadge status="failed" label="53% Error" />
        </div>

        <div style={{ marginTop: '2rem' }}>
          <Link href="/superconductivity" className="btn-primary">
            Next: Superconductivity &rarr;
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/chemistry-phase-transitions" />
    </>
  );
}
