'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function TwoReframes() {
  return (
    <>
      <Breadcrumbs currentPath="/two-reframes" />
      <h1>Two Reframes</h1>
      <ValidationBadge status="speculative" label="Conceptual Framework" />
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', marginTop: '0.6rem', maxWidth: '65ch' }}>
        <strong>Take-away first:</strong> use the two pictures for intuition. The literal version of the CRT picture (measurement
        as non-invasive sampling) was tested against existing data and failed; the pendulum picture has no discriminating test left
        (every clock mechanism dilates alike). The page explains both, which is why it spends more words on the failures than on
        the pictures. (Line added 2026-10-27; a first-time visitor could not tell whether to keep the pictures or drop them.)
      </p>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1rem', borderLeft: '2px solid rgba(148,163,184,0.3)', paddingLeft: '0.75rem' }}>
          <strong>Terminology note:</strong> this page uses <em>phase relationship</em>, <em>phase alignment</em>,
          and <em>pattern synchronization</em> for what the rest of the site calls &ldquo;coherence.&rdquo;
          These are the same quantity — the CRT framing emphasizes the oscillatory picture.
          See the <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>Glossary</Link> for the canonical definition.
        </div>
        <p>
          Synchronism proposes a shift analogous to heliocentrism. Anthropocentric physics places
          the observer at the center &mdash; measurement &ldquo;collapses&rdquo; quantum states,
          simultaneity is observer-dependent, consciousness is privileged. Like epicycles, the math
          works, but the framing creates mysteries that may not exist.
        </p>
        <p>
          Two analogies make this concrete. One addresses quantum mechanics. The other addresses relativity.
          Together they capture the core of how Synchronism sees physics differently.
        </p>

        {/* ===================== CRT ANALOGY ===================== */}
        <h2 style={{ marginTop: '2.5rem' }}>The CRT Analogy: Quantum Mechanics as Synchronization</h2>

        <p>
          A cathode ray tube (CRT) display works by an electron beam rapidly scanning across a phosphor
          screen. At human frame rates (~30 Hz), you see a stable picture. Speed up your observation and
          the picture flickers, breaks into bands. Observe at pixel-duration timing and you see a single
          moving dot at unpredictable locations.
        </p>

        <blockquote style={{
          borderLeft: '3px solid var(--color-accent-violet)',
          paddingLeft: '1rem',
          margin: '1.5rem 0',
          color: 'var(--color-text-secondary)',
          fontStyle: 'italic',
          fontSize: '1.05rem',
        }}>
          Measurement is synchronization &mdash; and synchronizing with the process resets its phase.
        </blockquote>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '-0.75rem' }}>
          The CRT picture is an intuition pump, not a mechanism. Read literally, it suggests that nothing about the
          screen changes and only your timing does. That reading is tested below, and it fails.
        </p>

        <h3>The Mapping</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem' }}>
            <div style={{ padding: '0.5rem 0.75rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>
              Sampling Rate
            </div>
            <div style={{ padding: '0.5rem 0.75rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>
              What You See (CRT)
            </div>
            <div style={{ padding: '0.5rem 0.75rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-accent-violet)' }}>
              QM Analog
            </div>
          </div>
          {[
            ['Slower than refresh', 'Stable image \u2014 beam appears "everywhere at once"', 'Superposition'],
            ['Near refresh rate', 'Flicker, bands, destabilization', 'Measurement disturbance'],
            ['At pixel rate', 'Single dot appears \u2014 image "collapses"', 'Wave function collapse'],
            ['Synchronized to dot', 'Reproducible location, but can\'t predict which', 'Uncertainty + reproducibility'],
          ].map(([rate, crt, qm], i) => (
            <div key={i} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', padding: '0.75rem', margin: 0 }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{rate}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>{crt}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-accent-violet)', fontWeight: 500 }}>{qm}</div>
            </div>
          ))}
        </div>

        <p>
          The proposed picture: superposition is temporal scanning &mdash; a system cycling through states
          so fast that any observation slower than the cycle rate sees all states &ldquo;at once.&rdquo; Can
          that be read literally? It depends on what measurement does to the scan.
        </p>
        <div className="card" style={{ padding: '0.85rem 1rem', margin: '0 0 1.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <p style={{ margin: '0 0 0.6rem' }}>
            <ValidationBadge status="failed" label="non-invasive reading (measurement is sampling)" />{' '}
            Read literally (&ldquo;nothing about the screen changed&rdquo;), the analogy is refuted. Sampling that
            doesn&apos;t disturb the system predicts no quantum Zeno effect, and Itano et&nbsp;al. (1990) observed one:
            transition probability 0.194 &plusmn; 0.02 at 8 measurement pulses, where non-invasive sampling predicts 1
            (Phys. Rev. A 41, 2295, Table I, 1&rarr;2 transition; their full-model prediction is 0.201 and the idealised
            &frac12;[1&minus;cos<sup>8</sup>(&pi;/8)] is 0.235. Checked against the table 2026-10-09 after a researcher visitor
            remembered a different value; the quoted number stands).
          </p>
          <p style={{ margin: '0 0 0.6rem' }}>
            <ValidationBadge status="reparametrization" label="phase-lock reading (measurement is synchronization)" />{' '}
            The version that survives is &ldquo;measurement is synchronization&rdquo;: syncing resets the system&apos;s
            phase. Itano&apos;s data force that reset to be essentially complete (reset strength s &ge; 0.975). Written out,
            a full reset is QM&apos;s projection (Lüders) rule, so this reading reproduces standard quantum mechanics and
            adds nothing it lacks. It is also not new as a reading of this experiment: Ballentine (Phys. Rev. A 43, 5165, 1991)
            argued that Itano&apos;s result is explained by the probe pulses&apos; dynamical effect on the ion, without collapse,
            which is the decoherence-literature view of the same data.
          </p>
          <p id="phase-lock-fork" style={{ margin: '0 0 0.6rem', scrollMarginTop: '5rem' }}>
            <strong>The reset loses information, which forces a choice.</strong> A phase-lock maps many starting phases onto
            one: the archive&apos;s lock rule takes 4,096 phase bins to 34 in 50 steps, about 7 bits erased (explorer 2026-11-25).
            If the lock is fundamental, the substrate is irreversible, and that puts it outside &apos;t Hooft&apos;s cellular-automaton
            interpretation, whose update must be a permutation. If the lock is <em>emergent</em>, with the phase locking while the
            information spreads into the rest of the lattice, it is decoherence. Standard QM and &apos;t Hooft already put
            measurement there. Only the emergent reading fits a reversible substrate, and it adds nothing to either
            (<Link href="/for-researchers#cai-differences" style={{ color: 'var(--color-accent-blue)' }}>how the substrate differs from CAI</Link>).
          </p>
          <p style={{ margin: 0 }}>
            <strong>What would make it a prediction?</strong> A finite scan period T<sub>scan</sub>. With one, measurement
            windows shorter than T<sub>scan</sub> could show Born-rule deviations that QM does not. No such period is
            stated anywhere in the framework yet. Until one is, the phase-lock reading is an interpretation, not a test.
            Source: <code style={{ fontSize: '0.78rem' }}>explorer/findings/crt-scanning-vs-leggett-garg-zeno-forces-the-phase-lock-and-the-phase-lock-is-lueders.md</code>.
          </p>
        </div>
        <div style={{ margin: '0.75rem 0 1.25rem', padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '0.375rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <ValidationBadge status="audited-negative" label="T_scan under the archive's own window rule: the Planck, Compton and Bohr clocks all predict classical splitting of single photons" />
          <p style={{ margin: '0.5rem 0 0' }}>
            <strong>The archive does name an observable (explorer 2026-10-09, pre-registered before the script).</strong> The
            Observer Synchronization Framework writes the detector as a window integral over the pattern and says long windows show
            &ldquo;multiple states&rdquo; and short ones a single state. Taken literally, a window that straddles a mode boundary reads
            mixed. The cleanest test is one photon on a 50:50 beam splitter, an exact p = &frac12; superposition. Every clock the
            archive names (the Planck tick, the electron Compton period, the optical and hyperfine Bohr periods) is shorter than a
            125 ps photon, so under any reading of a mixed window they predict g&sup2;(0) &asymp; 1, classical-wave splitting;
            Schweickert et al. 2018 measure 7.5 &times; 10<sup>&minus;5</sup>. That is Grangier, Roger &amp; Aspect 1986 turned
            against the framework&apos;s own detector rule. What that half leaves open is a scan period T<sub>scan</sub> &ge; 1.6&ndash;9.4 &micro;s
            (window = the photon&apos;s 125 ps lifetime), 10<sup>4</sup> times longer than the photon exists, which turns
            &ldquo;scanning&rdquo; into a random variable drawn once per particle. A global persistent clock fails at every T. The one
            escape, sampling instantaneously (R0), keeps T<sub>scan</sub> idle at every value and contradicts the archive&apos;s own
            integral. (This box used to end: R0 &ldquo;stays <em>untested</em>, not refuted&rdquo;, with g&sup2;(0) against photon duration as the one cheap
            discriminating measurement. Both the slow-scan survivor and R0 now face the interference check in the next paragraph.)
            Source: <code style={{ fontSize: '0.78rem' }}>explorer/findings/t-scan-under-the-archives-own-window-rule-every-candidate-clock-predicts-g2-of-one-and-the-survivor-is-slower-than-the-photon.md</code>.
          </p>
          <p id="t-scan-interference" style={{ margin: '0.6rem 0 0' }}>
            <ValidationBadge status="audited-negative" label="the slow-scan survivor, against single-photon interference" />{' '}
            <strong>The survivor fails the other half of the same experiment (maintainer 2026-11-22).</strong> A scan slower than the photon puts each
            photon in one arm of the beam splitter for its whole life. That is a which-path variable, and a photon with a definite path gives no
            fringes when the two arms are recombined: averaged over photons, the state is a mixture (a list of probabilities with no relative phase
            between the arms), and fringes come from exactly the relative phase a mixture lacks. Single photons do interfere. Grangier, Roger &amp; Aspect&apos;s
            paper is titled &ldquo;&hellip;a new light on single-photon interferences&rdquo; (Europhys. Lett. 1, 173, 1986), and with the same heralded source in a
            Mach&ndash;Zehnder they report visibility near 98% (that figure from recall; the publisher page refused retrieval). Any heralded single-photon
            interferometer makes the same point. So T<sub>scan</sub> &ge; 1.6&ndash;9.4 &micro;s is <em>excluded</em>, not merely untested: the two halves of one 1986
            experiment close the window from both sides (fast scans split the photon classically, slow scans kill its fringes). The R0 escape gets
            the same check. A pattern that visits modes one at a time produces fringes only if it carries a definite relative phase between them, and a
            list of modes with relative phases is the quantum amplitude vector under another name. Until 2026-11-22 this box called the slow-scan branch
            &ldquo;what survives&rdquo;; a researcher simulated-visitor persona pointed to the interference half, and a graduate-student persona raised the
            mixture objection on <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims</Link> the same day.
          </p>
        </div>

        <h3>Wave-Particle Duality</h3>
        <p>
          Long exposure of the CRT shows a wave-like distribution across the screen. Short exposure shows
          a particle-like single dot. Same screen, same beam, same process. The duality is in the
          observation, not the object.
        </p>

        <h3>The Uncertainty Principle via CRT</h3>
        <p>
          To see the full image (position distribution), sample slowly. To track the dot&apos;s motion
          (momentum), sample fast. You cannot do both with a single sampling rate. The tradeoff is
          structural, not mysterious.
        </p>

        <p style={{ color: '#10b981', fontSize: '0.85rem', margin: '1rem 0 0.25rem' }}>
          <strong>Physics detail, safe to skip:</strong> the entanglement section below uses Bell-test vocabulary (Tsirelson bound, PR box,
          Kochen&ndash;Specker). To stay with the analogies, jump to{' '}
          <a href="#pendulum" style={{ color: '#10b981' }}>the pendulum clock</a>.
        </p>
        <h3>Entanglement: Phase Alignment in a Common Substrate</h3>
        <p>
          The CRT analogy extends naturally to entanglement. Imagine two CRT screens driven by the same
          signal source. No matter how far apart you place them, they display identical behavior &mdash; not
          because information travels between them, but because both are phase-aligned oscillations in a
          common medium.
        </p>
        <p>
          This is the key: if pattern A is in phase with substrate S, and pattern B is in phase with
          substrate S, then A is in phase with B &mdash; because S is common to both. The correlation is not
          carried by the particles as hidden instructions. It is continuously maintained by the substrate itself.
          Distance is irrelevant as long as both oscillations maintain their phase relationship with the
          underlying field.
        </p>

        <h4>This Pays Bell&apos;s Theorem &mdash; It Does Not Avoid It</h4>
        <p>
          Bell&apos;s theorem (1964) is a <strong>trilemma</strong>, not a single constraint: any model
          reproducing the quantum correlations must be nonlocal, superdeterministic, or retrocausal.
          Declaring the substrate &ldquo;nonlocal by construction&rdquo; does not <em>evade</em> Bell &mdash;
          it <em>chooses the nonlocal horn</em>, the same horn Bohmian mechanics sits on. That is a legitimate
          position, but it is not a free one, and an earlier version of this page implied it was.
        </p>
        <p>
          The substrate model is structurally different from a local hidden-variable (LHV) theory. The
          particles do not carry anything. They are oscillations <em>in</em> the intent field, and the field
          maintains the phase relationship. The substrate is everywhere &mdash; nonlocal by construction. There
          are no separate things coordinating; there is one pattern spanning both locations, like a vibrating
          string with two ends. In the singlet state, the pattern phase at location A is &phi;<sub>0</sub> and
          at B is &phi;<sub>0</sub>&nbsp;+&nbsp;&pi; &mdash; not a correlation between separate things, but the
          structure of the pattern itself. That gets the substrate off the <em>local</em>-hidden-variable hook.
          It does not, by itself, explain why nature stops at the <strong>Tsirelson bound</strong>{' '}
          (|S|&nbsp;=&nbsp;2&radic;2&nbsp;&asymp;&nbsp;2.83) rather than the algebraic maximum of 4 that generic
          no-signaling nonlocal (PR-box) correlations allow. A substrate reframe of QM owes an account of
          <em> why 2&radic;2 and not 4</em> &mdash; and the 2026-07-06 triptych run below localizes exactly
          where that value lives: A&nbsp;(any real-valued local substrate)&nbsp;=&nbsp;2&nbsp;&lt;
          B&nbsp;(Born-rule cos&sup2; projection)&nbsp;=&nbsp;2&radic;2&nbsp;&lt;
          C&nbsp;(PR-box no-signaling maximum)&nbsp;=&nbsp;4. The Tsirelson value is a fixed point of the
          <em> projection law</em> &mdash; a property of interfering complex amplitudes &mdash; and the
          substrate reaches it only by importing that Hilbert-space structure wholesale. No derivation of
          2&radic;2 from substrate dynamics exists; it enters only by importing the answer.
        </p>

        <h4>Measurement as Resonant Interaction</h4>
        <p>
          Measurement is not passive readout of a pre-existing value. The detector couples to the field
          pattern. The combined system (field + detector) settles into a stable resonant configuration.
          What we record as &ldquo;spin up&rdquo; or &ldquo;spin down&rdquo; is which resonant well the
          system fell into. Setting the detector to angle &theta; establishes a phase offset in this coupling.
        </p>
        <p>
          Both detectors probe the <em>same</em> pattern. Measuring at A constrains &phi;<sub>0</sub>;
          B&apos;s outcome follows from the same constraint. The correlations are geometric &mdash;
          phase relationships in a single oscillatory structure &mdash; not hidden instructions carried
          by particles, not faster-than-light communication.
        </p>

        <h4>The Test Was Run &mdash; and the Substrate Model Failed It (So Far)</h4>
        <p>
          &ldquo;One pattern probed at two locations&rdquo; is the right intuition to test, so it was tested:
          the observer-relative CHSH experiment (<a href="https://github.com/dp-web4/Synchronism/tree/main/simulations/kuramoto-lattice-suite" target="_blank" rel="noopener noreferrer">kuramoto-lattice-suite</a>,
          research-ledger bet <strong>B1</strong>), first run 2026-06-21, extended to the framework&apos;s
          own density substrate 2026-07-06. Each construction was measured <em>only</em> through
          observer-pattern phase-lock, with freely chosen CHSH settings:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>Local construction</strong> (a shared preparation, no coupling between regions during
            measurement): S&nbsp;=&nbsp;1.98 &mdash; at the classical bound, as a local-realist model must be.</li>
          <li><strong>Nonlocal-grid construction</strong> (the shared substrate lets region B&apos;s state mix
            into region A&apos;s measurement, tunable coupling g): S&nbsp;&equiv;&nbsp;2.00 for <em>every</em>{' '}
            coupling strength tried, still with zero signaling. The reason is itself the finding: a uniform
            shared phase only adds a constant offset to one side&apos;s readout axis, which is
            <em> gauge-equivalent to relabeling the measurement angles</em> &mdash; smooth single-grid mediation
            stays local-realist and buys nothing.</li>
          <li>A third variant let the shared variable back-react on both probes (the &ldquo;global clock&rdquo;
            construction) and reached S&nbsp;up&nbsp;to&nbsp;2.67 &mdash; but only by also introducing
            signaling (Alice&apos;s outcome statistics came to depend on Bob&apos;s setting). None of the three
            constructions reached the Tsirelson bound (2.83) without it. <strong>Scope (added 2026-09-11):</strong> that
            covers the three constructions built, not every substrate. Toner &amp; Bacon (Phys. Rev. Lett. 91, 187904, 2003)
            showed that local hidden variables plus <em>one hidden bit</em> of communication per trial reproduce the singlet
            correlations exactly, with no signaling visible in anyone&apos;s statistics. That is an existence proof: the
            class <em>works</em>, so whether it could reproduce quantum correlations is not an open question. The open
            question is whether this substrate supplies that bit between two measurements too far apart for light to connect
            them. Doing that needs a preferred frame (a &ldquo;now&rdquo; shared across space), which is what the framework&apos;s
            absolute time already assumes, and a preferred frame carries a Lorentz-violation cost already priced on{' '}
            <Link href="/for-researchers#dim4-liv" style={{ color: 'var(--color-accent-blue)' }}>For Researchers (the dim-4 LIV row, Audited-Negative)</Link>.
            Building such a substrate would be exactly the &ldquo;conditional setting-dependence&rdquo; the verdict below says
            the ontology would have to supply. It would be nonlocal the way Bohmian mechanics is: a choice about the ontology,
            not a loophole in Bell. (Until 2026-10-24 this sentence called the class &ldquo;<em>untested</em>, not
            refuted&rdquo;; a researcher simulated-visitor persona pointed out that Toner &amp; Bacon already settle that it
            works, and that the real cost is the preferred frame.)</li>
          <li><strong>Substrate-independence check (run 2026-07-06):</strong> the earlier runs used a
            borrowed Kuramoto <em>phase</em> substrate, leaving one escape open &mdash; maybe the
            framework&apos;s own scalar Intent-<em>density</em> substrate behaves differently. It was
            built and run (construction 05): the saturation-gated density substrate, read out through
            C(&rho;)-style saturation dynamics, gives <strong>S&nbsp;=&nbsp;1.85&nbsp;&le;&nbsp;2 with no
            signaling</strong> &mdash; the same cap, in fact slightly worse than the phase substrate&apos;s
            1.98, because saturation loosens some locks. The S&nbsp;&le;&nbsp;2 cap is Bell&apos;s structure
            theorem for <em>any</em> real-valued local-realist model, not an artifact of the borrowed
            substrate. The escape is closed by execution, not assertion.</li>
        </ul>
        <p>
          <strong>Verdict (PREDICTIONS.md, bet B1): refuted, both no-signaling arms.</strong> As currently
          constructed, the single-observer substrate reproduces only classical (S&nbsp;&le;&nbsp;2) correlations
          &mdash; it does not yet reproduce the quantum correlation E(a,b)&nbsp;=&nbsp;&minus;cos(a&minus;b) that
          gives Tsirelson&apos;s bound. This is the same point made structurally above: getting off the
          local-hidden-variable hook (nonlocal by construction) is not the same as deriving <em>why</em> quantum
          correlations saturate at 2&radic;2. The gap is now precisely named &mdash; a genuine no-signaling
          violation needs a <em>non-relabelable, conditional</em> setting-dependence, a primitive this ontology
          does not currently contain and would have to derive, not assume.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <strong>Open problem:</strong> Deriving E(a,b)&nbsp;=&nbsp;&minus;cos(a&minus;b) rigorously from the
          substrate phase geometry requires the measurement probabilities to follow the Born rule. But
          the Born rule derivation itself is acknowledged as possibly circular (see{' '}
          <a href="/born-rule">Born Rule</a>). Breaking this circle &mdash; deriving measurement
          probabilities from substrate dynamics without assuming them &mdash; is the actual hard problem, and
          the B1 result above is the concrete evidence that it is unsolved, not just unformalized.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          Background: Research Sessions #228&ndash;231. An earlier version of this page claimed
          |S|&nbsp;&asymp;&nbsp;2.39 &mdash; this was a calculation error caught by the{' '}
          <a href="https://github.com/dp-web4/synchronism-site/tree/main/explorer/findings">
            explorer feedback loop
          </a>.
          See also: <em>Clarification: Bell Violations, Measurement, and Resonance</em> in the research archive.
        </p>

        <h3>The Deeper Implication: Simultaneity Is Constructed</h3>
        <p>
          The CRT goes further than explaining measurement. It makes a claim about how spatial configurations
          exist at all.
        </p>
        <p>
          A CRT phosphor grid updates sequentially &mdash; one cell per scan pass. The &ldquo;image&rdquo; as
          a simultaneous spatial configuration is never actually present anywhere. It is real, but real as a
          temporal average over the observer&apos;s integration window (human persistence of vision: ~40ms).
        </p>
        <div className="card" style={{ margin: '1rem 0', padding: '0.75rem 1rem' }}>
          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
            <strong>Precision:</strong> The Planck grid itself updates in <em>parallel</em> &mdash; all cells
            evaluate their neighbors&apos; Intent simultaneously and step forward together. The CRT&apos;s sequential
            scan is the analogy for how observers <em>sample</em> this parallel process through their integration
            window. The conclusion is the same either way: simultaneity is constructed by the observer, not given by the substrate.
          </p>
        </div>
        <blockquote style={{
          borderLeft: '3px solid var(--color-accent-violet)',
          paddingLeft: '1rem',
          margin: '1.5rem 0',
          color: 'var(--color-text-secondary)',
          fontStyle: 'italic',
          fontSize: '1.05rem',
        }}>
          The present moment as simultaneous spatial configuration is not a fact of the grid. It is a
          construction of the observer&apos;s temporal integration window.
        </blockquote>
        <p>
          In Synchronism, the same structure applies to the universe. The Planck grid ticks &mdash; all cells
          in parallel, the whole universe stepping forward at once. State propagates causally, at most one
          Planck length per Planck tick &mdash; the speed of light as tick-propagation limit. What any observer
          perceives as &ldquo;the universe right now&rdquo; is a
          construction of their Markov Relevancy Horizon (MRH) in time.
        </p>
        <p>
          The framework hopes this has a specific consequence for special relativity: that the Lorentz
          transformation describes how tick-averaged spatial configurations transform between observers with
          different velocities (different temporal integration windows over the same underlying tick sequence),
          so that length contraction and time dilation are the geometry of how different integration windows
          reconstruct the same ticks. That is a hope, not a result. On a grid where signals move one cell per
          tick, the reconstruction cannot be exactly Lorentzian: the grid&apos;s dispersion picks up a
          direction-dependent p<sup>4</sup> term (<Link href="/for-researchers#grid-anisotropy" style={{ color: 'var(--color-accent-blue)' }}>For
          Researchers</Link>), and generic lattice effects at the lowest order sit 15&ndash;27 orders of magnitude
          above the bounds (<Link href="/for-researchers#dim4-liv" style={{ color: 'var(--color-accent-blue)' }}>dim-4 row</Link>).
          Hiding the grid&apos;s rest frame from experiments at the 10<sup>&minus;18</sup>&ndash;10<sup>&minus;30</sup> level is
          an open problem the framework has not solved.
        </p>
        <p>
          The &ldquo;single observer model&rdquo; in Synchronism follows from this: there is one tick
          sequence. All phenomenal observers (humans, animals, AI systems) are regions within the grid that
          integrate partial projections of this sequence through their MRH. The single observer is not a
          reference frame &mdash; it is the tick process itself.
        </p>

        <div className="card" style={{ margin: '1.5rem 0', borderLeft: '3px solid #38bdf8' }}>
          <p style={{ fontStyle: 'italic', color: 'var(--color-text-secondary)', margin: 0 }}>
            &ldquo;The electron doesn&apos;t exist everywhere at once &mdash; it visits each location in turn,
            so fast we see them all. Perhaps the qubit does the same.&rdquo;
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem', marginBottom: 0 }}>
            &mdash; Session #228, Quantum Computing Through the CRT Analogy
          </p>
        </div>

        <div style={{
          background: 'rgba(245, 158, 11, 0.08)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: '0.5rem',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
        }}>
          <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.9rem' }}>
            <strong style={{ color: '#f59e0b' }}>Honest caveat (sharpened 2026-07-08):</strong> The CRT
            temporal-scanning model is not yet mathematically formalized, and the mapping table above is
            conceptual, not derived. But &ldquo;not yet formalized&rdquo; understates the obstruction: a fast
            deterministic cycle through definite states is a
            <strong> non-contextual hidden-variable model</strong>, and for that class Kochen&ndash;Specker is
            not an open problem — it is a <strong>theorem-level exclusion</strong> (no consistent
            non-contextual value assignment reproduces QM in Hilbert dimension ≥ 3), with PBR further
            constraining the epistemic reading. The scanning picture survives only if made explicitly
            contextual (the sampled value depending on the <em>global measurement context</em>, not just
            timing) — <strong>no contextual version exists</strong>, and building one would surrender the
            &ldquo;just sampling timing&rdquo; simplicity that makes the analogy compelling. This is the same
            non-contextual real-valued ontology that caps the B1 CHSH score at S ≤ 2 above — one
            obstruction, two corollaries, not two separate open questions.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.75rem', marginBottom: 0, fontSize: '0.85rem' }}>
            <strong>One quantitative foothold:</strong> the decoherence decay rate Γ = κ²(1−c) (κ is a coupling rate; the archive writes it γ, but it is not the regime parameter γ), where c(d) = cos²(πd/λ₀), is the Palma–Suominen–Ekert 1996 correlated-dephasing variance (spin-boson / collective-dephasing physics, <em>Proc. R. Soc. A</em> 452, 567–584). This equation and its attribution appear on the{' '}
            <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims page</Link>{' '}
            — not here — because the CRT framing is analogy-only and does not yet connect to this result quantitatively.
            A physicist arriving at this page sees only metaphors; the PSE-1996 connection is one level deeper.
          </p>
        </div>

        {/* ===================== PENDULUM CLOCK ===================== */}
        <h2 id="pendulum" style={{ marginTop: '3rem', scrollMarginTop: '5rem' }}>The Pendulum Clock Analogy: Relativity as Instrument Effects</h2>

        <p>
          Relativistic time dilation was confirmed by flying atomic clocks on airplanes in opposite
          directions. They diverged by the predicted amount, confirming Einstein&apos;s theory.
        </p>
        <p>
          Now try this: put a pendulum clock in a centrifuge and run it. Compare it to a stationary
          pendulum clock. They will diverge by a readily predictable amount based on centrifugal force
          affecting the pendulum&apos;s swing period.
        </p>

        <blockquote style={{
          borderLeft: '3px solid var(--color-accent-violet)',
          paddingLeft: '1rem',
          margin: '1.5rem 0',
          color: 'var(--color-text-secondary)',
          fontStyle: 'italic',
          fontSize: '1.05rem',
        }}>
          Would that prove &ldquo;centrifuge time dilation&rdquo;?
        </blockquote>

        <p>
          Of course not. It would prove that the variable we&apos;re controlling (centrifugal force) has a
          predictable effect on the instrument we&apos;re using to measure &ldquo;passage of time.&rdquo;
        </p>
        <p>
          If we were forced to rely exclusively on pendulum clocks in centrifuges, accounting for
          &ldquo;centrifuge time dilation&rdquo; would be essential for accurate timekeeping. We&apos;d
          build elaborate mathematical frameworks to predict and correct for it. We might even call it
          fundamental to reality.
        </p>
        <p style={{ fontWeight: 500 }}>
          But it&apos;s just an instrument effect.
        </p>

        <h3>The Question Synchronism Asks</h3>
        <p>
          Anthropocentric physics assumes atomic clocks measure &ldquo;time itself.&rdquo; Synchronism
          suggests they measure pattern synchronization &mdash; and like pendulum clocks affected by
          centrifugal force, atomic clocks are affected by velocity and gravity because these alter the
          fundamental pattern dynamics they synchronize with.
        </p>

        <div className="card" style={{ margin: '1.5rem 0' }}>
          <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.95rem' }}>
            The measurements are real. The predictions work. But what&apos;s being measured might not be
            what we think.
          </p>
        </div>

        <h3>Why All Clocks Agree</h3>
        <p>
          All measurement devices &mdash; atomic, mechanical, biological &mdash; show the same dilation.
          Standard physics says this proves time itself dilates. Synchronism offers an alternative: all
          clocks agree because all are patterns in the same substrate, and all face the same coherence
          maintenance overhead at velocity. What changes is not &ldquo;time&rdquo; as an abstract
          dimension, but the rate at which patterns can evolve within the substrate&apos;s constraints.
        </p>

        <div style={{
          background: 'rgba(245, 158, 11, 0.08)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: '0.5rem',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
        }}>
          <p style={{ color: 'var(--color-text-secondary)', margin: 0, fontSize: '0.9rem' }}>
            <strong style={{ color: '#f59e0b' }}>Honest caveat:</strong> This reframes existing predictions,
            it does not generate new ones. GR&apos;s time dilation predictions are unchanged. The question is
            interpretive: does time dilate, or does the rate of pattern evolution change? Both produce
            identical measurements &mdash; <strong>as a continuum theory, this is not distinguishable</strong>,
            and that much is now resolved rather than open: the framework&apos;s own inflow-gravity model
            advects every pattern by one universal rate (equivalent to
            d&#x03C4;/dt&nbsp;=&nbsp;&radic;(1&minus;2GM/r) for <em>any</em> mechanism), which <em>is</em> the
            equivalence principle &mdash; so it predicts clock universality, the opposite of the
            mechanism-dependence a real instrument-effect claim would need to show. This reframe is not free:
            it is the same absolute-time interpretation that produces the
            15&ndash;27 order-of-magnitude Lorentz-violation naturalness gap documented on{' '}
            <Link href="/honest-assessment#structural-tensions" style={{ color: 'var(--color-accent-blue)' }}>
              Honest Assessment
            </Link>. The only place mechanism-dependence could still show up is relocated, not open: a
            discrete substrate sampled slightly differently by different patterns, at the LIV order &mdash;
            which is exactly the channel under the heaviest observational pressure. Absolute time is
            simultaneously this framework&apos;s only source of potential novelty and its sharpest refutation
            exposure &mdash; the same commitment, priced on a different page.
          </p>
        </div>

        {/* ===================== WHAT THEY SHARE ===================== */}
        <h2 style={{ marginTop: '3rem' }}>What These Reframes Share</h2>

        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <h3 style={{ color: '#38bdf8' }}>CRT</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Quantum mysteries dissolve when you realize the pattern continues unchanged &mdash;
              what changes is your synchronization with it.
            </p>
          </div>
          <div className="card">
            <h3 style={{ color: '#22c55e' }}>Pendulum Clock</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Relativistic mysteries dissolve when you consider that all clocks are instruments
              affected by the same substrate dynamics.
            </p>
          </div>
        </div>

        <p>
          Both shift from &ldquo;reality is weird&rdquo; to &ldquo;our measurement relationship to
          reality creates the appearance of weirdness.&rdquo; The pattern continues unchanged. What
          changes is our synchronization with it.
        </p>
        <p>
          This is the Copernican move. Not refining epicycles, but removing the need for them by
          decentering the observer.
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/measurement-without-observers" className="btn-primary">
            Next: Measurement Without Observers &rarr;
          </Link>
          <Link href="/observer-problem" className="btn-secondary">
            The Observer Problem
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/two-reframes" />
    </>
  );
}
