'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function DecoherenceMRH() {
  return (
    <>
      <Breadcrumbs currentPath="/decoherence-mrh" />
      <h1>Decoherence at the MRH</h1>
      <ValidationBadge status="reparametrization" label="A vocabulary; the formula behind it failed" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Why does the everyday world look classical when its parts are quantum? Standard physics has a good answer:
          contact with the surroundings destroys interference. This is called decoherence (Zeh, Zurek, Joos), and its rates
          are calculated and measured.
        </p>
        <p>
          Synchronism adds a way of talking about it. The MRH (Markov Relevancy Horizon) is the boundary past which two
          things no longer affect each other in any way that matters. On this picture a superposition ends when its
          branches cross each other&apos;s MRH.
        </p>
        <p>
          <strong>The picture supplies no numbers.</strong> The timescales are the standard ones, and nothing in the idea
          gives a rate of its own. Decoherence is gradual, and standard theory needs no exact line between
          &ldquo;quantum&rdquo; and &ldquo;classical&rdquo;. Where to put the MRH is a choice of threshold, like any other cutoff.
        </p>

        <h2>The formula that was meant to supply them</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The archive proposed &#x03B3; = 2/&#x221A;N<sub>corr</sub>, where N<sub>corr</sub> is how many particles move
          together. Few would mean quantum, many would mean classical. That is audited-negative. Superconductors,
          superfluids and Bose&ndash;Einstein condensates have enormous numbers of particles moving together and are among the
          most visibly quantum systems known. What sets the rate of decoherence is how strongly a system couples to its
          surroundings, and the formula has no term for that. The{' '}
          <Link href="/crossover-regime-visualizer" style={{ color: 'var(--color-accent-blue)' }}>regime visualizer</Link> shows the original picture, and{' '}
          <Link href="/gamma-regimes" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; regimes</Link> has the audit.
        </p>

        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>Open question:</strong> can the MRH be computed from a system&apos;s coupling to its surroundings, so that
          it says something a standard decoherence calculation doesn&apos;t? Until it can, it is a name for the boundary and
          not an explanation of it.
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/quantum-predictions" className="btn-primary">
            Next: Quantum Predictions &rarr;
          </Link>
          <Link href="/gamma-regimes" className="btn-secondary">
            Phase Transitions
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/decoherence-mrh" />
    </>
  );
}
