import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';

export const metadata: Metadata = {
  title: 'Coherence and Emergence: Where the Question Stands',
  description: 'What the front-page hypothesis adds to Haken, Landau and the renormalization group (so far nothing), and what the toy runs showed.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function FrontPageQuestion() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/front-page-question" />
      <h1>Coherence and Emergence: Where the Question Stands</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>The question on the front page is open, and this framework has not yet added anything to it.</strong> Its hypothesis says what can happen and forbids nothing, so no test can separate it from existing theories of emergence. The toy runs so far returned known physics.
        </p>

        <div id="front-page-question" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #10b981', paddingLeft: '0.75rem', margin: '0 0 1.25rem', scrollMarginTop: '5rem' }}>
          <p style={{ margin: '0 0 0.4rem' }}>
            <strong>The front-page question is not what the galaxy and cosmology results test.</strong> The landing asks how coherence enables emergence
            across scales, with a feedback loop from the larger level back to its parts. The density equation tested on galaxies has no such
            loop: it is evaluated directly at the input density (<Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link>).
            The archive&apos;s one density equation that kept a loop, C&nbsp;=&nbsp;tanh(K(&#x03C1;)&middot;C&nbsp;+&nbsp;h), was fitted to the same SPARC points (explorer 2026-12-13). It fits
            better than the loop-free formula and fails the same kills, because C is still set by local density. So the missing loop is not why the density equation failed.
            The acceleration law that fits, g<sub>obs</sub>&middot;C(g<sub>obs</sub>/a&#x2080;) = g<sub>bar</sub>, is also a fixed point, and it is MOND&apos;s.
          </p>
          <p id="prior-art" style={{ margin: '0 0 0.4rem', scrollMarginTop: '5rem' }}>
            <strong>Isn&apos;t this just Landau, the renormalization group or Haken?</strong> So far, yes: the hypothesis is, for now, a vocabulary for
            synergetics. For condensed matter, symmetry breaking and the renormalization group answer the question in detail. That a collective pattern
            then steers the parts that made it is Haken&apos;s &ldquo;circular causality&rdquo; (the slaving principle). Two current programmes measure
            what this one only names: Hoel and colleagues&apos; causal emergence asks when a coarse description has more causal power
            than the fine one, and Rosas et al. 2024 (arXiv:2402.09090) define when a larger-scale process runs on its own terms. This
            hypothesis adds no quantity to any of them.
          </p>
          <p style={{ margin: '0 0 0.4rem' }}>
            Earlier work in the archive: <a href="https://github.com/dp-web4/Synchronism/blob/main/simulations/ENVIRONMENT_AND_EMERGENCE.md" style={{ color: 'var(--color-accent-blue)' }}>environment and emergence</a>,{' '}
            <a href="https://github.com/dp-web4/Synchronism/blob/main/whitepaper/sections/04-fundamental-concepts/10-coherence/coherence.md" style={{ color: 'var(--color-accent-blue)' }}>coherence and feedback</a>,{' '}
            <a href="https://github.com/dp-web4/Synchronism/blob/main/explorations/2026-08-17-markov-governance-arc-synthesis.md" style={{ color: 'var(--color-accent-blue)' }}>Markov and governance synthesis</a>.
          </p>
          <p style={{ margin: '0 0 0.4rem' }}>
            <strong>A standard variable for &ldquo;acting together&rdquo; exists:</strong> long-range mutual information (Gu, Yu &amp; Lin 2012;
            Jian, Kim &amp; Qi 2015). Run here 2026-12-22 on ice/water, flock/crowd and superconductor/metal, it orders all three; density does
            not. It can&apos;t tell interaction from a common driver, which needs an intervention. It is not a result of this framework.
          </p>
          <p id="snapshot-vs-memory" style={{ margin: '0 0 0.4rem', scrollMarginTop: '5rem' }}>
            <strong>That number can&apos;t settle the question either.</strong> Two driven groups can have identical snapshots while one remembers
            indefinitely and the other forgets in a step (explorer 2026-12-25). In heat-bath equilibrium the opposite holds: any shared information implies
            some memory longer than a part&apos;s. So the measure has to be memory: how long the group keeps something compared with a part
            alone. Standard mathematics, and no support for this framework.
          </p>
          <p id="reset-test" style={{ margin: '0 0 0.4rem', scrollMarginTop: '5rem' }}>
            <strong>A reset test</strong> separates what a group holds from what its surroundings force: erase the group-level state, nudge it another
            way, and see whether the old state returns by itself. In a 2D flow past a cylinder (explorer 2026-12-29), the shedding phase was lost when
            the near wake was erased and kept when everything beyond three diameters was. Known fluid mechanics, and no support for this framework.
          </p>
          <p style={{ margin: '0 0 0.4rem' }}>
            <strong>What it lacks is something it forbids.</strong> Its sentences say what <em>can</em> happen, so no observation can separate it from
            these rivals (checked 2026-12-08). What it should forbid, or whether it stays a framing, is with the project lead.
          </p>
          <p>
            <strong>Two experiments on lasting while the parts change</strong> (<Link href="/ai-group-experiment" style={{ color: 'var(--color-accent-blue)' }}>plain version</Link>).
            Members of 140 groups of one small language model were replaced one at a time (2026-12-26). A planted
            word showed no loss over three full turnovers in groups of four and six, a planted number faded, and 9 of 20 groups of six converged
            on 0, an answer none of 60 agents gave alone. A follow-up on a second model (2026-12-27) asked single agents first and named the group&apos;s final
            answer in advance in 8 of 10 questions; what an agent says alone named it in 3. It failed where groups kept finding new answers.
            Members here have no memory of their own, so a group of them can always be worked out from single replies, given enough of them.
            Neither run tests the hypothesis, which made no prediction here. Closest prior work: Ashery, Aiello &amp; Baronchelli 2025 (collective biases that single agents do not show)
            and arXiv:2510.22422 (group conventions derived from single-agent reply probabilities).
          </p>
          <details>
          <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>Three toy runs on the question returned standard synchronization physics</summary>
          <p style={{ margin: '0.4rem 0 0.4rem' }}>
            Three pre-registered toy runs aim at the question itself, on a two-level lattice of coupled oscillators (blocks of 16, grouped
            into super-blocks). R&#x2081; is how locked the oscillators in a block are (0 random, 1 in step). A level is <em>closed</em> when
            shuffling its parts while keeping its summary fixed moves its future by at most a quarter as much as a full reset does: an
            intervention form of informational closure (Bertschinger et al. 2006; Barnett &amp; Seth 2023). The observational forms, and
            Rosas et al. 2020&apos;s &Psi;, already pass for the average of independent noise, so they cannot be what the hypothesis forbids.
            With neighbour coupling only, the super-block level closed once the blocks were almost fully locked (R&#x2081; = 0.93; &asymp; 0.80
            with the two levels drawn closer in size), so &ldquo;no level closes without top-down coupling&rdquo; is already false on this lattice. With direct coupling between blocks it closed while they were still mostly disordered
            (R&#x2081; &asymp; 0.33&ndash;0.54), never while they were pure noise; by the registration&apos;s letter that stake failed, because R&#x2081; also counted the block phase locked from above. Both orders are standard synchronization physics (Haken&apos;s
            slaving principle; coupled-population Kuramoto models), so neither tests anything specific to this project.
          </p>
          <p style={{ margin: 0 }}>
            A cross-level reading of &ldquo;the ceiling becomes the next floor&rdquo; was
            tested and lost to the standard picture (one correlation length). One candidate for what the hypothesis forbids, the sign of the feedback, was set aside at the desk: it flips with the level and time window scored, and SPINE already declines it. Runs and registrations:{' '}
            <a href="https://github.com/dp-web4/synchronism-site/tree/main/explorer/findings" style={{ color: 'var(--color-accent-blue)' }}>findings</a> (2026-12-06 to 2026-12-09).
          </p>
          </details>
        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/front-page-question" />
    </>
  );
}
