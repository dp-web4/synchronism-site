'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import TermTooltip from '@/components/TermTooltip';
import { GALAXIES_RUN, GALAXIES_RUN_BREAKDOWN, GALAXIES_MECHANISM } from '@/lib/ledger';
import { CHEM_COUNTER_SHORT } from '@/lib/chemistryCounter';

export default function WhySynchronism() {
  return (
    <>
      <Breadcrumbs currentPath="/why-synchronism" />
      <PathNav currentPath="/why-synchronism" />

      <h1>Start Here: Why Synchronism?</h1>
      <section className="section content-width">
        <p>
          <strong>The larger hypothesis:</strong> local elements have differently favored
          behaviors within their environments. Sustained compatible interactions can form
          coherent higher-order organizations, which then reshape the environments and
          future possibilities of their constituents. Synchronism studies this recursive
          cross-scale relationship; the proposed density equation discussed below was
          one testable attempt to give part of it physical form, not the entire hypothesis.
          The mechanism remains exploratory, and the equation's negative results stand.
        </p>
      </section>

      <p className="hero-subtitle" style={{ marginBottom: '0.5rem' }}>
        Physics has a fragmentation problem: quantum rules for the very small, gravity for the very large, and no one equation for both. Synchronism asks whether one principle
        could connect what we currently treat as separate domains.
      </p>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '2rem' }}>
        Beginner Path &middot; step 1.
      </p>

      <section className="section content-width">
        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '0.5rem', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
            <strong>What changes if this works?</strong> If one density function really spans quantum to galactic scales, two things become possible that aren&apos;t now: (1) a single measurable quantity (density) predicts behavior in domains currently requiring separate frameworks — fewer free parameters (knobs tuned to make a model fit), more cross-domain predictions; (2) the boundary between &ldquo;quantum&rdquo; and &ldquo;classical&rdquo; becomes a calculable density threshold, not a philosophical category. Neither has been demonstrated yet. The site&apos;s self-audit has found zero confirmed predictions and the decisive galaxy test collapses to <TermTooltip term="MOND">MOND</TermTooltip> (Modified Newtonian Dynamics: a 1983 rival idea that gravity gets slightly stronger than Newton predicts where it is very weak, instead of adding invisible dark matter). As one density function spanning every scale, it did not hold; the broader question of the frame is still open.
          </p>
        </div>

        <div style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '0.5rem', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
          <p style={{ margin: '0 0 0.5rem 0' }}><strong>What happened, in three lines</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
            <li>The proposal: one equation for how &ldquo;crowding&rdquo; makes the parts of a system act as one, from atoms to galaxies.</li>
            <li>It was tested against real data, mostly galaxies. Where it could be told apart from existing physics, it lost: 0 confirmed predictions, 6 refutations. (A refutation here means a test with a failure condition written down in advance, which was run, and which the claim failed. Counting rules vary a little; the details are on Honest Assessment.)</li>
            <li>What remains open is the bigger question behind it: is reality best modelled as one grid ticking, with every observer a pattern inside it? Its simplest version is already ruled out by Bell experiments, and no other version has a test yet. This site shows the whole attempt, failures included.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0 0', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            <strong>Why does matching an existing theory count as losing?</strong> Where the equation fits galaxies, it turns into
            MOND, a formula published in 1983. Rediscovering it predicts nothing MOND doesn&apos;t already predict, and a new
            theory earns its place only by predicting something the old ones don&apos;t. New to the vocabulary?{' '}
            <Link href="/glossary#start-with-ten" style={{ color: 'var(--color-accent-blue)' }}>Ten terms in two minutes &rarr;</Link>
          </p>
          <p style={{ margin: '0.75rem 0 0 0', fontSize: '0.9rem' }}>
            <strong>Beginner path: that is all you need from this page.</strong> Continue to{' '}
            <Link href="/first-encounter" style={{ color: 'var(--color-accent-blue)' }}>Step 2: First Encounter &rarr;</Link>{' '}
            The rest of this page is folded below: its first two sections (the problem, and the approach with the crowd and marching-band picture) are plain English; the test details after them are technical.
          </p>
        </div>

      </section>

      <details className="content-width" style={{ margin: '0 auto 1.5rem auto', border: '1px solid var(--color-border)', borderRadius: '0.5rem', padding: '0.75rem 1rem' }}>
        <summary style={{ cursor: 'pointer', fontWeight: 600 }}>
          More detail (optional): the problem and the approach in plain words, with the crowd-vs-marching-band picture, then what was tested and what failed (gets technical toward the end; jargon is glossed where it first appears)
        </summary>

      <section className="section content-width">
        <h2>The Problem</h2>
        <p>
          Modern physics uses different equations for different scales.
          Quantum mechanics governs the small. General relativity governs the large.
          Chemistry sits in between with its own empirical rules.
          Consciousness has no physics at all.
        </p>
        <p>
          This isn&apos;t necessarily wrong &mdash; specialized models work brilliantly in their domains.
          But it raises a question:
        </p>
        <blockquote style={{
          borderLeft: '3px solid var(--color-accent-violet)',
          paddingLeft: '1rem',
          margin: '1.5rem 0',
          color: 'var(--color-text-secondary)',
          fontStyle: 'italic',
          fontSize: '1.1rem',
        }}>
          What if there&apos;s a single function that maps density to behavior across all scales?
        </blockquote>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The picture to hold onto (you&apos;ll see it again on{' '}
          <Link href="/first-encounter" style={{ color: 'var(--color-accent-blue)' }}>First Encounter</Link>,
          the next step): a crowd milling around a plaza behaves like independent individuals; a marching band
          behaves like one organism. Synchronism&apos;s bet is that <em>how densely packed</em> the
          parts are is what moves a system from crowd-like to band-like &mdash; and that one
          dimmer-switch curve describes that shift everywhere, from electrons to galaxies.
        </p>
      </section>

      <section className="section content-width">
        <h2>The Approach</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontStyle: 'italic', borderLeft: '3px solid var(--color-accent-violet)', paddingLeft: '0.75rem' }}>
          In plain English: Synchronism proposes one S-curve that smoothly goes from 0 (everything
          acting independently &mdash; the crowd) to 1 (everything locked together &mdash; the marching
          band) as density grows. There&apos;s a setting, &#x03B3;, for how wide that change is
          &mdash; turn it down and the change stretches out; turn it up and the switch happens at a lower density, though never as a sudden snap
          &mdash; and a reference density that sets where on the curve a given system sits.
        </p>
        <details style={{ margin: '0.75rem 0', border: '1px solid var(--color-border)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
          <summary style={{ cursor: 'pointer', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Show the equation (optional &mdash; the plain-English version above is the whole idea)
          </summary>
        <p style={{ marginTop: '0.75rem' }}>
          Synchronism proposes a coherence function: <span className="equation-inline">C(&#x03C1;) = tanh(&#x03B3; &middot; ln(&#x03C1;/&#x03C1;<sub>crit</sub> + 1))</span>.
          It takes one input (density) and returns one output (coherence: 0 = sparse/independent, 1 = dense/collective).{' '}
          <span style={{ fontSize: '0.9em', color: 'var(--color-text-muted)' }}>⚠ &ldquo;Coherence&rdquo; here is <em>not</em> quantum coherence — superconductors and ultra-cold atom clouds (Bose&ndash;Einstein condensates), the textbook quantum-coherent materials, score <em>low</em> on this scale. In plain words: the formula γ&nbsp;=&nbsp;2/√N<sub>corr</sub> gives a system with <em>more</em> parts moving together a <em>flatter</em> curve, so the most collective materials score lowest. Real superconductors switch on sharply, the opposite. So the low score is not a subtle definition; it is the formula getting collective systems backwards, and it is why that formula is marked audited-negative (<Link href="/gamma-regimes" style={{ color: 'var(--color-accent-blue)' }}>γ regimes</Link>).</span>
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>What &ldquo;density&rdquo; means, concretely.</strong> For a galaxy, ρ is the mass of stars and gas per cubic
          parsec at a given distance from the centre: about 0.6 M<sub>&#x2609;</sub>/pc&sup3; in the middle of a disc like NGC 3198,
          falling outward. For a liquid or solid it is the ordinary mass (or particle) density. These are the same kind of number
          but on wildly different scales, so each sector needs its own reference density ρ<sub>crit</sub> to compare against (see{' '}
          <Link href="/critical-density#one-symbol-several-knees" style={{ color: 'var(--color-accent-blue)' }}>one symbol, several knees</Link>).
          The consciousness pages do not compute C from a density at all.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>tanh</strong> is the hyperbolic tangent &mdash; an S-shaped saturation function; over
          all inputs it spans (&minus;1, +1), but the argument here is never negative, so C stays
          between 0 and 1. The &#x03B3; parameter is the crowd&#x2192;band dial from above; &#x03C1;<sub>crit</sub> is
          the reference density. The shape &mdash; tanh &mdash; is a{' '}
          <strong>phenomenological</strong> choice (plain words: picked because it matches the data,
          not because a deeper theory demands it), not a derived result:
          any S-curve with the same saturation properties would fit the same data equally well.
          (Full step-by-step breakdown: <Link href="/equation-walkthrough" style={{ color: 'var(--color-accent-blue)' }}>Equation Anatomy &rarr;</Link>)
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The parameter &#x03B3; = 2/&#x221A;N<sub>corr</sub> is meant to depend only on how many
          particles are moving as a correlated unit: many correlated particles &rarr; small &#x03B3;,
          few &rarr; large &#x03B3;. It was meant as a sharpness; it sets how wide the rise is, and no &#x03B3; makes the rise sudden. What
          makes a system sparse or dense is &#x03C1;, the other input. Two systems at the same density
          with different &#x03B3; sit at different points on the curve; &#x03B3; does not move them
          along the density axis.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', borderLeft: '3px solid rgba(245,158,11,0.6)', paddingLeft: '0.75rem' }}>
          <strong style={{ color: '#f59e0b' }}>And this mapping is the wrong way round.</strong>{' '}
          &#x03B3; = 2/&#x221A;N<sub>corr</sub> is badged{' '}
          <strong>audited-negative</strong>. Two things are wrong with it. First, real transitions get sharp or broad as
          <em>temperature</em> changes, and this formula has no temperature in it, only density. Second, where you can compare anyway, the
          systems with the most correlated particles (BCS superconductors, dilute Bose&ndash;Einstein condensates, which have very sharp
          transitions) come out at the <em>wrong end</em> of the relation; helium-4, whose transition is broad, is the one that fits. So read the paragraph above as the
          framework&apos;s stated intent, not as an established result. The relation is also arguably{' '}
          <em>empty</em> rather than merely inverted, since N<sub>corr</sub> is never measured
          independently &mdash; it is always back-solved from a fitted &#x03B3;, and the sign of a
          definition cannot be inverted. Details and a working calculator:{' '}
          <Link href="/gamma-calculator" style={{ color: '#f59e0b' }}>&#x03B3; Calculator &rarr;</Link>
        </p>
        </details>
        <details style={{ margin: '0.75rem 0', border: '1px solid var(--color-border)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
          <summary style={{ cursor: 'pointer', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            For physicists: the fine print on &#x03B3; and the S-curve (optional &mdash; skip freely on a first read)
          </summary>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', borderLeft: '2px solid rgba(245,158,11,0.4)', paddingLeft: '0.75rem', marginTop: '0.75rem' }}>
          <strong>Circularity caveat:</strong> The 1/&#x221A;N<sub>corr</sub> scaling is a dimensional{' '}
          <strong>ansatz</strong> (an educated starting guess, shaped so the units work out)
          inspired by fluctuation theory &mdash; not a derivation from first principles. No counting protocol exists to
          derive N<sub>corr</sub> from a system&apos;s Hamiltonian (the equation describing all its
          interactions and energies) without first fitting &#x03B3; to observed data.
          In practice, N<sub>corr</sub> is back-fit from &#x03B3; &mdash; so &#x03B3; has no independent predictive
          content beyond the calibration target. The &#x03B3; Calculator states this explicitly.
          See <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Calculator &rarr;</Link>
        </p>
        <p>
          The tanh shape is a phenomenological choice — a member of the <strong>compander</strong> family
          (short for compressor&ndash;expander: curves that squash a huge input range into a small
          output range, the way audio volume-levelling does; examples include μ-law audio companding,
          Hill/Naka–Rushton response functions, and Langevin/Curie–Weiss saturation).
          Any smooth S-curve with the same saturation properties would fit equally well; there is no
          variational principle or self-consistency equation that selects tanh specifically.
        </p>
        </details>
        <p>
          The log-density argument is chosen too, not derived (the +1 keeps C finite at zero density; see{' '}
          <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>). Then it was tested against data.
          Some fits to existing data held up, mostly because they reproduce known formulas; others failed. No new prediction has been confirmed.
        </p>
      </section>

      <section className="section content-width">
        <h2>What We Tested &mdash; and How It Went</h2>
        <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
          <summary style={{ cursor: 'pointer' }}>Edit history</summary>
          This section was titled &ldquo;What Worked&rdquo; until 2026-07-17. The verdicts below were updated in place as
          tests were executed, and several are now Failed; the heading caught up with its own cards.
        </details>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <h3>Galaxy Rotation Curves</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
              <strong>In plain words:</strong> the idea predicted that a galaxy&apos;s surroundings (crowded or empty space)
              would change how its outer stars move. It was checked on a public catalogue of 175 nearby galaxies whose spin
              speeds are measured carefully. The surroundings made no difference: the predicted effect was more than 20% of
              the scatter; the measured one was about 0.01%. One number did come out close, the acceleration scale where
              galaxies stop behaving like Newton&apos;s law (within 13%), but a 1983 rival idea,{' '}
              <TermTooltip term="MOND">MOND</TermTooltip>, already explains that number. (MOND tweaks gravity itself instead
              of adding invisible dark matter; it is the benchmark this framework keeps being compared to, and losing to.)
            </p>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
              <strong>Why &ldquo;it turned into MOND&rdquo; counts as a loss, not a win:</strong> MOND is a 40-year-old rival. When the
              galaxy formula is tuned to fit, it becomes MOND&apos;s own formula written in new symbols. Matching a rival exactly shows the
              new idea can reproduce the old one; it does not show the new idea adds anything. A theory earns its keep by predicting
              something the rival does not, and here it did not. (Added 2026-11-10 after a first-time reader asked why matching an
              existing theory was being called a failure.)
            </p>
            <details style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
              <summary style={{ cursor: 'pointer' }}>The detail, with survey names and statistics</summary>
              Tested against {GALAXIES_RUN} galaxies ({GALAXIES_RUN_BREAKDOWN}) &mdash; but the
              mechanism itself was tested on the {GALAXIES_MECHANISM} resolved SPARC rotation curves
              (<strong>SPARC</strong> is the catalogue above;{' '}
              <strong>ALFALFA&ndash;SDSS</strong> is a much larger sky survey with one rough spin speed per
              galaxy); the registered Tully&ndash;Fisher environment test (TEST-03, on the 14,585-galaxy cross-match) was
              never run as registered. a&#x2080; = cH&#x2080;/(2&#x03C0;) reproduced within 13%, shared with MOND and other
              frameworks. The environment-dependent scatter prediction (TEST-03/05) has a corrected verdict as of 2026-07-15:
              the one real pattern found is that the scatter depends on a galaxy&apos;s shape (Hubble type; R²=0.14, p=5&times;10⁻⁶), on the SPARC-scale
              sample. Galaxy shape is not what was predicted, and it does not rescue the idea. The brief &ldquo;MOND-shared&rdquo; verdict (07-09) dissolved on adjudication: the
              frameworks&apos; environment levers differ by orders of magnitude, so the axis discriminates, and the
              registered density-classified run now exists (research repo, 2026-07-14): r²=0.0001 against the
              framework&apos;s registered &gt;20% claim. Refuted by execution.
              <em style={{ color: 'var(--color-text-muted)' }}> (This card said &ldquo;14,760&rdquo; until 2026-09-06 while
              the landing page called that figure incorrect; now rendered from one source. Rewritten in plain words
              2026-10-19 after a simulated-visitor beginner persona met this run of survey names on Beginner step 1.)</em>
            </details>
            <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>
              Badges on this page: <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>Failed &middot; Reparametrization</Link>{' '}
              (definitions); text after the bar is a finding descriptor. An &ldquo;89%&rdquo; success figure that this card used to show (it is no longer on this page; older links still quote it) is explained in the <Link href="/glossary#boundary-consistent-89" style={{ color: 'var(--color-accent-blue)' }}>Glossary</Link>.
            </div>
            <span className="badge badge-failed" title="Registered environment-density run executed 2026-07-14 (SPARC RAR offsets vs Cosmicflows-4): r²=0.0001 vs registered >20% — refuted; the MOND+EFE tie dissolved on adjudication 2026-07-15 (levers differ ~50–5,000×), see /tier-1-existing#TEST-05">Failed | TEST-03/05 Environment Run — Refuted by Execution</span>
          </div>
          <div className="card">
            <h3>Chemistry: the matches turned out to be an old textbook formula</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
              The &#x03B3; &#x2248; 1 band&apos;s boundary reading is retracted, and its correlations are restatements of the Debye model (explained below).
              The archive&apos;s chemistry &ldquo;phenomenon type&rdquo; counter reads 1,703 ({CHEM_COUNTER_SHORT}; the chemistry corpus is 2,671 sessions), and most of those
              fits landed near the &#x03B3; &#x2248; 1 crossover band
              (sparse/independent &#x2194; dense/collective crossover).
              Sound velocity correlation: r = 0.982 &mdash; but each correlation is a fit, chosen after the data,
              against a quantity built from the material&apos;s Debye temperature, which already sets its sound speed.
              So they restate textbook solid-state physics (the Debye model, 1912), not this framework.
              <br /><small style={{ color: 'var(--color-text-muted)' }}>
                Note: C here measures collective ordering, not quantum phase coherence —
                quantum-coherent systems (superconductors, ultra-cold atom clouds) sit at <em>low</em> C due to their tiny &#x03B3;.
              </small>
            </p>
            <span className="badge badge-reparametrization" title="Descriptive rate, not a verdict — the correlations are post-hoc fits in a γ proxy that contains the Debye temperature, so they restate the Debye model">Reparametrization | Restates the textbook Debye model</span>
          </div>
        </div>
      </section>

      <section className="section content-width">
        <h2>What Failed</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <h3>Melting Point Predictions</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
              Why a galaxy equation cares about melting points: the bet was <em>one</em> density-to-coherence curve
              for every scale, so the same curve was tried on chemistry too. Average error: 53%. The coherence
              function doesn&apos;t capture enough crystal-specific physics for accurate melting points.
            </p>
            <span className="badge badge-failed" title="Prediction contradicted by data — kill criterion fired or claim demoted on audit">Failed</span>
          </div>
          <div className="card">
            <h3>Superconductor Temperature</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
              Superconductors are materials with zero electrical resistance below a certain temperature.
              For a well-studied one, the framework predicted that temperature at 607 K; the real value is
              93 K &mdash; about 6.5&times; too high. And the extra factor the framework added for
              superconductors turned out to be a textbook 1960 formula written in new notation, so that
              part was not new physics either.{' '}
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                (For experts: YBCO; the &#x03B7; &ldquo;reachability&rdquo; factor restates Abrikosov&ndash;Gor&apos;kov pair-breaking &mdash; in plain words, the standard 1960 theory of how impurities break up the electron pairs that carry a supercurrent.)
              </span>
            </p>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <strong>Why two badges:</strong> the specific temperature prediction failed (the prediction ledger files it
              as refuted), while the extra factor behind it is a reparametrization &mdash; 22 of its 23 results restate
              standard condensed-matter physics. One is a wrong number; the other is not new physics. Neither softens the other.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-failed" title="Prediction contradicted by data — YBCO predicted 607 K vs 93 K observed">Failed &mdash; T<sub>c</sub> Prediction 6.5&times; Too High</span>
              <span className="badge badge-reparametrization" title="Equivalent to existing physics in different notation — the η factor restates Abrikosov–Gor'kov pair-breaking">Reparametrization &mdash; &#x03B7; Factor</span>
            </div>
          </div>
        </div>
      </section>

      </details>

      <section className="section content-width">
        <h2>The Research</h2>
        <p>
          3,308 autonomous research sessions. 42 complete research arcs.
          Conducted by autonomous AI agents, with a human (dp) setting direction and overseeing the ledger.
          The rule is that every prediction gets a kill criterion; in practice, 2 of 26 listed criteria are
          fully specified (<Link href="/falsifiability" style={{ color: 'var(--color-accent-blue)' }}>the count</Link>).
          Every failure is documented.
        </p>
        <p>
          This site is the public window into that research. Explore at whatever depth interests you.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          <Link href="/first-encounter" className="btn-primary">
            First Encounter &rarr;
          </Link>
          <Link href="/honest-assessment" className="btn-secondary">
            Full Honest Assessment
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/why-synchronism" />
    </>
  );
}
