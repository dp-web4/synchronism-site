'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function EntanglementCoherence() {
  return (
    <>
      <Breadcrumbs currentPath="/entanglement-coherence" />
      <h1>Entanglement as Coherence</h1>
      <ValidationBadge status="audited-negative" label="Mechanism excluded by Bell experiments" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          The archive&apos;s idea was that two entangled particles share a phase pattern set when they were created, and
          that measuring them reads that shared pattern. No signal passes between them; they agree because they started
          out the same.
        </p>
        <p>
          <strong>Experiments rule this out.</strong> A pattern fixed at creation is what physicists call a common cause,
          and Bell showed in 1964 that common causes have a ceiling. In the usual test, a number called S can be at most 2
          if the particles only carry shared instructions, nothing travels faster than light, and the measurement
          settings are chosen independently of the pair.
        </p>
        <p>
          Quantum mechanics allows S up to 2.83. The first loophole-free experiment measured S = 2.42 &plusmn; 0.20{' '}
          (<a href="https://arxiv.org/abs/1508.05949" style={{ color: 'var(--color-accent-blue)' }}>Hensen et al. 2015</a>), and later ones agree with far better
          statistics. So the shared pattern, on its own, cannot be how entanglement works.
        </p>

        <h2>What would get around it</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          A local account has to drop one of Bell&apos;s assumptions. The one usually named is that the settings are
          independent of the particles; dropping it is called superdeterminism. The archive has no model that does this and
          gets the quantum correlations out. Calling the shared pattern &ldquo;non-local&rdquo; does not help either, unless
          something says how it produces S above 2, and nothing here does.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The idea also has a single clock that updates the whole grid, which raises its own Bell question. That one is
          discussed under <Link href="/scoreboard#bell-and-clock" style={{ color: 'var(--color-accent-blue)' }}>Bell and the clock</Link>.
        </p>

        <h2>What is left</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          A vocabulary. Entanglement swapping, distillation and entropy can all be redescribed as moving or concentrating
          &ldquo;shared coherence&rdquo;, but the descriptions predict nothing that standard quantum information theory
          doesn&apos;t already predict.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>Open question:</strong> is there a rule on a local grid, with its assumption about settings stated, that
          reaches S = 2.83 and stops there? A rule that did would be worth testing. None has been written.
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/born-rule" className="btn-primary">
            Next: Born Rule: An Equivalent Formulation &rarr;
          </Link>
          <Link href="/quantum-predictions" className="btn-secondary">
            Quantum Predictions
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/entanglement-coherence" />
    </>
  );
}
