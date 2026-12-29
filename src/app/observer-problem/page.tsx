'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function ObserverProblem() {
  return (
    <>
      <Breadcrumbs currentPath="/observer-problem" />
      <h1>The Observer Problem</h1>
      <ValidationBadge status="speculative" label="Theoretical Framework" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Put a paddle wheel in a stream. Count its turns for a minute. You can tell
          someone exactly how many turns you counted. Could they reconstruct every
          ripple in the stream from that number?
        </p>
        <p>
          Look at the wake behind the wheel. The water turns the blades, and the
          blades push the water. The wheel participates in the very flow it measures.
          Your count tells you something real and leaves a great deal out.
        </p>

        <h2>One observer, many witnesses</h2>
        <p>
          Synchronism is a <strong>single-observer model</strong>. The one observer
          is the universe itself. Its single, all-encompassing{' '}
          <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>Markov Relevancy Horizon (MRH)</Link>{' '}
          includes every interaction at every scale. Nothing stands outside it to watch.
        </p>
        <p>
          Within the universe, each interacting pattern is a <strong>witness</strong>.
          A witness is itself an emergent pattern participating in the same dynamics
          it witnesses. Each witness has its own fractal MRH, the context
          of interactions that matter to it at its scale.
        </p>
        <p>
          The water pushes on a blade. The wheel turns. You count the turns.
          Each interaction carries forward some detail and leaves other detail behind.
          Why call these horizons <strong>fractal</strong>? A pattern at one scale can
          itself be a participant in a larger pattern, with a different horizon.
        </p>

        <h2>Can a subjective account be accurate?</h2>
        <p>
          Yes. Two people can agree exactly on the count. Neither has accounted
          for every movement of the water.
        </p>
        <p>
          Synchronism uses <strong>objective</strong> in a strict sense. It requires
          taking <em>everything</em> into account. Only the universe as a whole
          meets that condition. Every witness works through an abstraction.
          By leaving detail out, that abstraction makes the witness&rsquo;s
          perspective <strong>subjective</strong> by definition.
        </p>
        <p>
          The count is still constrained by what the wheel actually did.
          You can compare records, repeat the measurement and find a counting error.
          Even the combined record has a horizon.
        </p>

        <h2>Who witnesses a detector in an empty room?</h2>
        <p>
          A detector can register a photon while nobody is there to read it.
          In the model, the detector participates as a witness in that interaction.
          A person reading the record later participates in another.
          Neither interaction requires a conscious spectator.
        </p>
        <p>
          In physics, &ldquo;observer&rdquo; often means a local apparatus, person
          or reference frame. This page uses <em>witness</em> for the local
          participant. Calling the universe the one observer makes no assumption
          here about a universal mind.
        </p>

        <h2>What does this change for physics?</h2>
        <p>
          The Copernican analogy asks what happens when we give up a privileged
          viewpoint. In Synchronism, no local witness occupies the center of the
          universe or has access to the whole. The analogy motivates the question.
          It cannot settle the quantum measurement problem.
        </p>
        <p>
          Interactions with the environment can suppress observable interference.
          This is called{' '}
          <a href="https://plato.stanford.edu/entries/qm-decoherence/" style={{ color: 'var(--color-accent-blue)' }}>decoherence</a>.
          Explaining why one particular outcome is recorded is a further question.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Synchronism proposes describing measurement in terms of interactions
          across a witness&rsquo;s MRH. This interpretation supplies no new
          decoherence rate and no experimental prediction here that differs
          from standard decoherence theory.{' '}
          <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Check the research record &rarr;</Link>
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/entanglement-coherence" className="btn-primary">
            Next: Entanglement as Coherence &rarr;
          </Link>
          <Link href="/measurement-without-observers" className="btn-secondary">
            Back: Measurement Without Observers
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/observer-problem" />
    </>
  );
}
