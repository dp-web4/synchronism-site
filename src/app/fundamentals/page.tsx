import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import ValidationBadge from '@/components/ValidationBadge';

export default function Fundamentals() {
  return (
    <>
      <Breadcrumbs currentPath="/fundamentals" />

      <h1>Fundamentals</h1>
      <p className="hero-subtitle" style={{ marginBottom: '2rem' }}>
        The four foundations. Everything else flows from these.
      </p>

      <section className="section content-width">

        <div className="card" style={{ borderLeft: '4px solid var(--color-accent-violet)', marginBottom: '1.5rem' }}>
          <p style={{ fontStyle: 'italic', color: 'var(--color-text-secondary)', margin: 0 }}>
            This page states the framework&apos;s own definitions, from the whitepaper and FUNDAMENTALS.md.
            Where the project has tested one and it failed, the page says so beside it.
          </p>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--color-accent-blue)', marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', margin: '0 0 0.5rem', fontSize: '0.9rem' }}>
            The four foundations below cash out one move: Synchronism is a{' '}
            <strong>single-observer, CFD-like model</strong> &mdash; observers are recurring patterns
            <em> inside</em> the substrate, not a privileged frame outside it. As physics, the prediction
            ledger reads zero confirmed novel results, for two reasons that are both true: the discriminating
            tests borrowed data could run <strong>were run and lost</strong>, and confirming anything new{' '}
            <strong>first needs a prediction that differs from known physics, and no surviving version makes one</strong>.
            <em> The quantitative probes are refuted where testable. The ontology is partly tested: as a local grid it is
            excluded by Bell experiments (<Link href="/scoreboard#bell-and-clock" style={{ color: 'var(--color-accent-blue)' }}>details</Link>),
            and no non-local version has been built.</em>
          </p>
          <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.9rem' }}>
            On a separate axis, the same foundations are already load-bearing in running code &mdash;{' '}
            <Link href="/where-its-useful" style={{ color: 'var(--color-accent-blue)' }}>where Synchronism is already useful &rarr;</Link>
          </p>
        </div>

        <h2>Foundation 1: Discrete CFD Substrate</h2>

        <p>
          The universe is <strong>modeled as</strong> a discrete-time computational fluid dynamics grid on which Intent flows.
          That is a modeling commitment, not a claim about what reality ultimately is. It names what would break it: if local
          grid rules cannot produce stable, particle-like patterns, the idea fails.
        </p>

        <ul>
          <li><strong>Discrete time</strong>: Planck time (5.39 &times; 10<sup>&minus;44</sup> s) is the tick rate</li>
          <li><strong>Discrete space</strong>: Planck length (1.62 &times; 10<sup>&minus;35</sup> m) is the grid resolution</li>
          <li><strong>What flows</strong>: Intent (reified &ldquo;greater force&rdquo;), not particles or fields</li>
          <li><strong>Update rule</strong>: all cells simultaneously evaluate neighbor tensions and step forward together &mdash; massively parallel, not sequential</li>
          <li><strong>No &ldquo;background&rdquo;</strong>: Intent field IS spacetime, not &ldquo;in&rdquo; spacetime</li>
        </ul>

        <div className="card" style={{ marginTop: '1rem' }}>
          <p style={{ margin: 0 }}>
            <strong>Parallel update</strong>: all cells step at once, so no scan order picks out a direction. The grid itself still does:
            at one cell per tick, every stable rule found so far treats its axes and diagonals differently
            (<Link href="/for-researchers/what-differs#distinct-content" style={{ color: 'var(--color-accent-blue)' }}>register</Link>).
            The CRT analogy describes how observers <em>sample</em> a fast-cycling process &mdash; not how the substrate updates.
            Entanglement is a global tension pattern resolved simultaneously everywhere, not a signal transmitted between locations.
          </p>
        </div>

        <h2 style={{ marginTop: '2.5rem' }}>Foundation 2: Intent Is Reification, Not Ontology</h2>

        <p>
          Intent is a <strong>computational abstraction</strong> that makes an underlying &ldquo;greater force&rdquo;
          computable within the model.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div className="card">
            <h3 style={{ color: '#ef4444', fontSize: '1rem', marginBottom: '0.5rem' }}>Intent is NOT</h3>
            <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
              <li>A fundamental force</li>
              <li>Ontologically real</li>
              <li>A claim about what reality &ldquo;is&rdquo;</li>
              <li>Anthropocentric or philosophical &ldquo;intent&rdquo;</li>
            </ul>
          </div>
          <div className="card">
            <h3 style={{ color: '#22c55e', fontSize: '1rem', marginBottom: '0.5rem' }}>Intent IS</h3>
            <ul style={{ margin: 0, paddingLeft: '1.2rem' }}>
              <li>A variable we can quantify</li>
              <li>A framework enabling predictions</li>
              <li>A useful fiction for computation</li>
              <li>Like &pi; in mathematics &mdash; an abstraction</li>
            </ul>
          </div>
        </div>

        <p style={{ marginTop: '1rem' }}>
          The &ldquo;greater force&rdquo; that governs pattern transitions may be too complex to model directly,
          unknowable from our perspective, or incomputable without abstraction. Intent reifies this into something
          tractable. Demanding SI units for Intent is like demanding SI units for &pi; &mdash; a category error.
        </p>

        <h2 style={{ marginTop: '2.5rem' }}>Foundation 3: Saturation as Foundational Mechanism</h2>

        <p>
          Without saturation, Intent dissipates down gradients. No patterns form. No entities exist.
          The universe is uniform noise.
        </p>

        <div className="equation" style={{ fontSize: '1.3rem', margin: '1rem 0' }}>
          R(I) = [1 &minus; (I/I<sub>max</sub>)<sup>n</sup>]
        </div>

        <ul>
          <li>R(I) &asymp; 1 when I &laquo; I<sub>max</sub> (minimal resistance, free transfer)</li>
          <li>R(I) &rarr; 0 as I &rarr; I<sub>max</sub> (extreme resistance, transfer blocked)</li>
        </ul>

        <p>
          In the framework, saturation is the mechanism that lets patterns exist: every entity, from particles to galaxies,
          is meant to depend on it for stability.
        </p>

        <div id="rule-has-no-patterns" className="card" style={{ borderLeft: '4px solid #ef4444', margin: '1rem 0', scrollMarginTop: '5rem' }}>
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong style={{ color: '#ef4444' }}>Tested, and this rule does not do it.</strong>{' '}
            With the resistance above, Intent only spreads out. Started from a lump, it fades toward uniform. Apart from a
            two-step checkerboard at the edge of stability, the rule has no repeating states, so it has none of the recurring
            patterns that the definition of an entity below requires.
          </p>
          <p style={{ margin: 0 }}>
            Grid patterns that hold together do exist, but in a different rule: a wave equation, which has inertia, with a term that
            pulls a lump together. That is textbook physics, and it is not the saturation rule. Which rule the framework should adopt
            is undecided. Until one is chosen, there is no substrate theory to test (
            <Link href="/for-researchers/what-differs#distinct-content" style={{ color: 'var(--color-accent-blue)' }}>the runs</Link>).
          </p>
        </div>

        <p>
          The resistance function behaves like a viscosity. The framework once claimed that this yields the Navier-Stokes
          equations of fluid flow. It does not (<a href="#navier-stokes" style={{ color: 'var(--color-accent-blue)' }}>below</a>).
        </p>

        <h2 style={{ marginTop: '2.5rem' }}>Foundation 4: Paradigm Shift Over Epicycles</h2>

        <p>
          When facing mysteries: &ldquo;Am I adding epicycles to save the paradigm, or is nature telling me
          to change the paradigm?&rdquo;
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div className="card">
            <h3 style={{ color: '#ef4444', fontSize: '1rem', marginBottom: '0.5rem' }}>Bad paradigm</h3>
            <p style={{ margin: 0 }}>More parameters, more complexity, less explanatory power</p>
          </div>
          <div className="card">
            <h3 style={{ color: '#22c55e', fontSize: '1rem', marginBottom: '0.5rem' }}>Good paradigm</h3>
            <p style={{ margin: 0 }}>Simpler equations, fewer assumptions, broader applicability</p>
          </div>
        </div>

        <p style={{ marginTop: '1rem' }}>
          Synchronism is orthogonal to anthropocentric science, not a refinement of it. Like
          heliocentrism didn&apos;t refine epicycles but made them irrelevant.
        </p>

        <hr style={{ margin: '2.5rem 0', borderColor: 'var(--color-border)' }} />

        <h2>Core Definitions</h2>

        <h3>Entity</h3>
        <p>
          A single tick&apos;s output is not an entity. For anything to <em>exist</em>, its Intent distribution
          must <strong>recur</strong> across a sequence of ticks. Entity = recurring pattern of Intent distribution
          over tick sequences. Oscillation period &tau; gives characteristic frequency f = 1/&tau;.
          For quantum particles: f = E/h (de Broglie frequency). Energy is how fast the pattern oscillates.
          Mass is the base oscillation frequency at rest.
        </p>

        <h3>Interaction</h3>
        <p>When tension fields of two self-sustaining oscillations share the same region of the grid:</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', gap: '1rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <h4 style={{ color: '#22c55e' }}>Resonance</h4>
            <p style={{ fontSize: '0.9rem', margin: 0 }}>
              Constructive over many ticks. Patterns draw together, phases lock.
              Matter interacting with matter.
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <h4 style={{ color: '#ef4444' }}>Dissonance</h4>
            <p style={{ fontSize: '0.9rem', margin: 0 }}>
              Destructive over many ticks. Patterns repel.
              Antimatter annihilation, destructive interference.
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <h4 style={{ color: 'var(--color-text-secondary)' }}>Indifference</h4>
            <p style={{ fontSize: '0.9rem', margin: 0 }}>
              No consistent phase relationship. Patterns coexist without coupling.
              Dark matter, neutrinos through matter.
            </p>
          </div>
        </div>

        <h3 style={{ marginTop: '1.5rem' }}>Dark Matter</h3>
        <p>
          Patterns interacting <strong>indifferently</strong> with patterns we perceive as matter at our{' '}
          <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>MRH</Link>.
          Not mysterious, not exotic &mdash; patterns at different resonance scales. Like light through glass:
          acknowledges presence (gravitational effect) but doesn&apos;t engage structurally.
        </p>

        <h3>Witnessing</h3>
        <p>
          What anthropocentric models call &ldquo;observation,&rdquo; Synchronism calls witnessing &mdash;
          pattern synchronization. A witness is itself an intent pattern interacting with other patterns.
          Not separate from reality, but part of the same pattern dynamics.
        </p>

        <h3>Gravity</h3>
        <p>
          Stable patterns maintain saturated cores. These create saturation gradients &mdash; declining
          Intent concentration spreading spherically outward. Other patterns in these gradients experience
          transfer bias. This IS gravitational attraction: asymmetric Intent transfer probability, not a force pulling.
        </p>

        <hr style={{ margin: '2.5rem 0', borderColor: 'var(--color-border)' }} />

        <h2 id="navier-stokes" style={{ scrollMarginTop: '5rem' }}>The Navier-Stokes Claim, and Why It Failed</h2>
        <ValidationBadge status="failed" label="the stated rule is diffusion, not fluid flow" />
        <p style={{ marginTop: '1rem' }}>
          The whitepaper matched Intent to a fluid: I/I<sub>max</sub> as density, the flux divided by I as velocity,
          I<sub>max</sub>&nbsp;&minus;&nbsp;I as pressure, D&middot;R(I) as viscosity. The project&apos;s own audit refuted the match
          (archive sessions 617, 665 and 666). It fails in four places:
        </p>
        <ul>
          <li><strong>No inertia.</strong> The flux is set by the local slope of I, so nothing keeps moving. With no momentum equation, what is left is nonlinear diffusion.</li>
          <li><strong>No swirl.</strong> One number per cell cannot describe a vortex.</li>
          <li><strong>The pressure has the wrong sign.</strong> It falls as density rises. A fluid like that clumps and carries no sound.</li>
          <li><strong>Conservation is not incompressibility.</strong> Conserving Intent gives a continuity equation. &nabla;&middot;v&nbsp;=&nbsp;0 is a separate assumption, and it fails wherever density varies.</li>
        </ul>
        <p>
          &ldquo;CFD-like&rdquo; above therefore describes the kind of model intended, a grid stepped forward in time. It does not mean
          that fluid equations have been derived.
        </p>

        <hr style={{ margin: '2.5rem 0', borderColor: 'var(--color-border)' }} />

        <h2>What Synchronism Does Not Claim</h2>
        <ul>
          <li>Replace physics &mdash; GR and QM work beautifully in their domains</li>
          <li>Explain &ldquo;why&rdquo; teleologically &mdash; no purpose, just dynamics</li>
          <li>Have solved consciousness, gravity, or force unification &mdash; mechanisms proposed, validation required</li>
          <li>Describe ultimate reality &mdash; &ldquo;All models are wrong. Synchronism itself is wrong.&rdquo; The question is which model is less wrong</li>
        </ul>

        <div className="quote" style={{ marginTop: '2rem' }}>
          &ldquo;All models of reality are wrong. Science, religion, philosophy &mdash; each is a belief system
          built on unprovable axioms. Synchronism itself is wrong. The question is not &lsquo;which is true?&rsquo;
          but &lsquo;which is less wrong?&rsquo;&rdquo;
        </div>

      </section>
    </>
  );
}
