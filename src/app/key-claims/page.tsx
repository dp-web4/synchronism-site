'use client';

import { badgeOneLiner } from '@/lib/statusLabels';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { GALAXIES_RUN, GALAXIES_RUN_BREAKDOWN, GALAXIES_MECHANISM, REFUTATIONS_EXECUTED, REFUTATIONS_ON_EXTERNAL_DATA } from '@/lib/ledger';

export default function KeyClaims() {
  return (
    <>
      <Breadcrumbs currentPath="/key-claims" />
      <h1>Key Claims</h1>
      <p className="hero-subtitle" style={{ marginBottom: '0.5rem' }}>
        Where Synchronism says something new &mdash; not restatements in different notation,
        but claims that would advance understanding if confirmed.
      </p>

      <section className="section content-width">
        <div style={{
          background: 'var(--color-bg-secondary)',
          borderRadius: '0.5rem',
          padding: '1rem 1.25rem',
          marginBottom: '2rem',
          border: '1px solid var(--color-border)',
        }}>
          <p style={{ color: 'var(--color-text-secondary)', margin: '0 0 0.5rem', fontSize: '0.9rem' }}>
            <strong>How to read this page.</strong> Each claim is presented with what&apos;s genuinely new,
            the current evidence, an honest caveat, and the experiment that would kill it. The first claim
            is the foundational one &mdash; the others follow from it. That is the logical order, top-down; the evidence order runs
            bottom-up (the most exciting-sounding claims are the least tested), which is why the landing page suggests reading the list from the bottom.
          </p>
          <p style={{ color: 'var(--color-text-muted)', margin: 0, fontSize: '0.8rem' }}>
            Status labels (Untested, Speculative, etc.) follow the site&apos;s{' '}
            <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>
              status badge taxonomy
            </Link>
            {' '}&mdash; canonical reference on the Honest Assessment page. Text after a dash inside a badge is a
            finding descriptor, not a separate badge; descriptors without a badge of their own appear in italics under
            it. The three badges on this page, in a few words each:{' '}
            <Link href="/glossary#reparametrization-badge" style={{ color: 'var(--color-accent-blue)' }}>Reparametrization</Link> = {badgeOneLiner('Reparametrization')};{' '}
            <Link href="/glossary#speculative-badge" style={{ color: 'var(--color-accent-blue)' }}>Speculative</Link> = {badgeOneLiner('Speculative')};{' '}
            <Link href="/glossary#failed-badge" style={{ color: 'var(--color-accent-blue)' }}>Failed</Link> = {badgeOneLiner('Failed')}. &ldquo;Unfalsifiable as stated&rdquo; or &ldquo;untestable as stated&rdquo; after a dash is a descriptor saying <em>why</em> the Speculative badge applies to that claim, not a stronger sub-status.
          </p>
        </div>

        <div style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: '0.5rem', padding: '0.9rem 1.25rem', marginBottom: '2rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#10b981' }}>In plain words: the three claims, one sentence each.</strong>
          <ol style={{ margin: '0.5rem 0 0.5rem', paddingLeft: '1.3rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            <li>Quantum strangeness might come from things falling into step with each other, with nothing special about observers. No number is attached to the idea yet, so it cannot be tested.</li>
            <li>Consciousness might be a level of &ldquo;acting as one&rdquo; that could in principle be measured. The formula given for it is a placeholder: nothing in it has been calibrated.</li>
            <li>The extra gravity usually blamed on dark matter might come from matter that has not fallen into step. This is the one claim that was tested, on galaxy data, and it failed.</li>
          </ol>
          <span style={{ fontSize: '0.85rem' }}>
            The rest of this page is written for readers with some physics. If the three sentences are enough, go on with the{' '}
            <Link href="/why-synchronism" style={{ color: 'var(--color-accent-blue)' }}>Beginner Path</Link> or read{' '}
            <Link href="/honest-assessment#plain-summary" style={{ color: 'var(--color-accent-blue)' }}>what failed, in one paragraph</Link>.
          </span>
        </div>

        {/* === CLAIM 1: THE QUANTUM REFRAME === */}
        <div className="card" style={{
          marginBottom: '1.5rem',
          borderLeft: '3px solid var(--color-accent-violet)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
              <span style={{ color: 'var(--color-text-muted)', marginRight: '0.5rem' }}>1.</span>
              Is Quantum Mechanics Synchronization Physics?
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                {/* Category tag, not a badge (restyled 2026-09-25: it was a badge-shaped pill outside the taxonomy). */}
                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>
                  Category: new ontology
                </span>
                <ValidationBadge status="speculative" />
              </div>
              <em style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                the badge scores the interpretation: untested, and it reproduces QM; the literal-scan reading is excluded (<a href="#mixture-objection" style={{ color: 'var(--color-accent-blue)' }}>see below</a>)
              </em>
            </div>
          </div>

          <p style={{ fontWeight: 500, marginBottom: '1rem' }}>
            <em>Proposed:</em> quantum &ldquo;mysteries&rdquo; &mdash; superposition, collapse, entanglement, the measurement
            problem &mdash; are synchronization phenomena in a phase field, and the observer plays no special role, just as
            the Earth plays no special role in planetary orbits. This is an interpretation, not a result: it has no rate
            parameter, and its substrate constructions stay at the classical Bell bound (S &le; 2).
          </p>

          <h3 style={{ fontSize: '0.9rem', color: 'var(--color-accent-violet)', marginBottom: '0.5rem' }}>The reframe</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div className="card" style={{ padding: '0.75rem', margin: 0 }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Standard QM (quantum mechanics)</div>
                <div style={{ fontSize: '0.9rem' }}>Superposition = being in many states at once</div>
              </div>
              <div className="card" style={{ padding: '0.75rem', margin: 0, borderLeft: '2px solid var(--color-accent-violet)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-accent-violet)', marginBottom: '0.25rem' }}>Synchronism</div>
                <div style={{ fontSize: '0.9rem' }}>Superposition = rapid temporal scanning through phase modes (<Link href="/two-reframes" style={{ color: 'var(--color-accent-blue)' }}>CRT (cathode-ray tube) analogy</Link>: one beam sweeping fast enough to look like a whole picture)</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div className="card" style={{ padding: '0.75rem', margin: 0 }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Standard QM</div>
                <div style={{ fontSize: '0.9rem' }}>Collapse = mysterious transition triggered by observation</div>
              </div>
              <div className="card" style={{ padding: '0.75rem', margin: 0, borderLeft: '2px solid var(--color-accent-violet)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-accent-violet)', marginBottom: '0.25rem' }}>Synchronism</div>
                <div style={{ fontSize: '0.9rem' }}>Collapse = resonant selection at an <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>MRH (Markov Relevancy Horizon)</Link> crossing (no observer needed)</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div className="card" style={{ padding: '0.75rem', margin: 0 }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Standard QM</div>
                <div style={{ fontSize: '0.9rem' }}>Entanglement = &ldquo;spooky action at a distance&rdquo;</div>
              </div>
              <div className="card" style={{ padding: '0.75rem', margin: 0, borderLeft: '2px solid var(--color-accent-violet)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-accent-violet)', marginBottom: '0.25rem' }}>Synchronism</div>
                <div style={{ fontSize: '0.9rem' }}>Entanglement = one extended phase pattern, not two correlated particles <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>(Speculative. The framework&apos;s own local construction stays at the classical Bell bound, S&nbsp;&le;&nbsp;2; reaching the quantum value needs a primitive the ontology does not yet contain. See <Link href="/measurement-without-observers" style={{ color: 'var(--color-accent-blue)' }}>Measurement Without Observers</Link>.)</span></div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <div className="card" style={{ padding: '0.75rem', margin: 0 }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '0.25rem' }}>Standard QM</div>
                <div style={{ fontSize: '0.9rem' }}>Decoherence = information lost to the environment</div>
              </div>
              <div className="card" style={{ padding: '0.75rem', margin: 0, borderLeft: '2px solid var(--color-accent-violet)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-accent-violet)', marginBottom: '0.25rem' }}>Synchronism</div>
                <div style={{ fontSize: '0.9rem' }}>Decoherence = phase desynchronization (only the static, inhomogeneous dephasing, the part that separates T<sub>2</sub>* from T<sub>2</sub>, is refocused by a spin echo; dynamical decoupling can go further for slow baths; Markovian loss to the environment cannot be reversed. Until 2026-12-03 this said T<sub>2</sub>* is the recoverable part, but T<sub>2</sub>* is the total free-decay time)</div>
              </div>
            </div>
          </div>

          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The motivating wager, not a proof:</strong> what if the quantum paradoxes are epicycles &mdash;
            artifacts of putting the observer at the center, the way Ptolemy put the Earth there &mdash; and
            removing that assumption makes them simpler? That is the bet the framework was built on (see{' '}
            <Link href="/two-reframes" style={{ color: 'var(--color-accent-blue)' }}>Two Reframes</Link>), and it
            earns its keep only if the observer-free frame eventually predicts something standard QM does not.
            It is <em>not</em> a description of the interpretations literature: observer-free interpretations
            already exist &mdash; Many-Worlds, Rovelli&apos;s relational QM, Bohmian mechanics, GRW/CSL
            objective-collapse models, and Zurek&apos;s decoherence program, which was built precisely to remove
            the observer &mdash; and the no-collapse ones make the same predictions as standard QM. (GRW/CSL differ
            only in tiny, still-unobserved collapse-noise effects.) Removing the observer is therefore not by
            itself new; what Synchronism would have to add is a prediction those interpretations do not make.
          </p>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0 0 0.75rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision note (2026-10-06)</summary>
            This paragraph used to read: &ldquo;Every QM interpretation &mdash; Copenhagen, Many-Worlds, QBism,
            relational &mdash; is an epicycle patching the same observer-privilege error. Remove the observer from the
            center and the interpretive machinery becomes unnecessary.&rdquo; As a description of the literature that
            was false: Many-Worlds, relational QM, Bohmian mechanics, GRW/CSL and the decoherence program do not
            privilege observers. It is now stated as what it is &mdash; the framework&apos;s motivating wager. In the same
            pass, the Kochen&ndash;Specker &ldquo;0 of 512&rdquo; line in the caveat below now says that 512 is every
            assignment (so the result is the theorem itself), and acronyms (MRH, CRT, PRL, CHSH, ALFALFA&ndash;SDSS,
            EEG/fMRI, AQUAL) are expanded at first use. Flagged by simulated-visitor personas, 2026-10-06.
          </details>

          <h3 style={{ fontSize: '0.9rem', color: 'var(--color-accent-violet)', marginBottom: '0.25rem', marginTop: '1rem' }}>Could the reframe generate different predictions?</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Standard interpretations of quantum mechanics all give the same predictions. The hope was that
            a different ontology would give different ones. If decoherence is desynchronization
            (not information loss), then the remedy would be resynchronization (not isolation).
            If entanglement is one pattern (not two correlated objects), then shared environments
            would protect it. <strong>So far, none of these differs from standard physics.</strong> Each candidate
            below maps onto known physics, and a differing prediction would need an MRH rate equation that
            does not exist yet (see{' '}
            <Link href="/measurement-without-observers" style={{ color: 'var(--color-accent-blue)' }}>Measurement Without Observers</Link>:
            &ldquo;No Differing Prediction&rdquo;). Proposed engineering consequences (current status per badge):
          </p>
          <details style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0.25rem 0 0.5rem' }}>
            <summary>Revision notes (history; not the current claim)</summary>
            Until 2026-10-16 this heading read &ldquo;Why this isn&apos;t just an interpretation&rdquo; and the lead said the
            reframe &ldquo;generates different [predictions]&rdquo;, while every sub-card below was badged Reparametrization.
            Flagged by a simulated-visitor researcher persona, 2026-10-16.
          </details>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '1rem 0' }}>
            <div className="card" style={{ padding: '0.75rem 1rem', margin: 0, borderLeft: '2px solid #f59e0b' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                <strong style={{ fontSize: '0.9rem' }}>Shared-environment decoherence protection</strong>
                <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '1rem', background: 'rgba(148, 163, 184, 0.15)', color: '#94a3b8' }}>Reparametrization — Post-hoc Fit to PRL 2024</span>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
                &#x0393; = &#x03BA;&sup2;(1 &minus; c). Entangled pairs in the same noise bath decohere slower.
                PRL (Physical Review Letters) 2024 (Salhov et al.): 10&times; T&#x2082; improvement at c &asymp; 0.90.
                <strong>Audit verdict (Session #581, 2026-02-08):</strong> &#x0393; = &#x03BA;&sup2;(1 &minus; c) is the
                special case (&#x03BA;<sub>A</sub> = &#x03BA;<sub>B</sub> = &#x03BA;) of the textbook
                correlated-differential-dephasing variance &#x0393; = (&#x03BA;<sub>A</sub>&sup2; + &#x03BA;<sub>B</sub>&sup2;
                &minus; 2c&#x03BA;<sub>A</sub>&#x03BA;<sub>B</sub>)/2 (Palma&ndash;Suominen&ndash;Ekert 1996,
                DFS literature 1998&ndash;2000). The &ldquo;10&times; T&#x2082;&rdquo; match is mechanical
                single-parameter inversion: c = 1 &minus; 1/R for any reported improvement factor R.
                Here &#x03BA; is a <em>noise coupling rate</em> [units 1/&radic;time], a different quantity from
                the regime parameter &#x03B3; = 2/&radic;N<sub>corr</sub> used everywhere else on this site.
                {' '}<strong>Citation discipline (2026-07-17):</strong> the PRL result is
                <em> consistent with, not predicted by</em> this framework — no advance prediction about
                that experiment was ever registered; the external citation lends no support to the reframe.
              </p>
              <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0' }}>
                <summary style={{ cursor: 'pointer' }}>Revision note</summary>
                This page used to write the formula as &#x0393; = &#x03B3;&sup2;(1 &minus; c), as the archive does, with a
                note that this &#x03B3; is not the regime parameter. The coupling rate is now written &#x03BA; so that one
                symbol does not name two quantities on the same page.
              </details>
            </div>
            <div className="card" style={{ padding: '0.75rem 1rem', margin: 0, borderLeft: '2px solid #f59e0b' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                <strong style={{ fontSize: '0.9rem' }}>Bell nonlocality freezing &amp; revival</strong>
                <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '1rem', background: 'rgba(148, 163, 184, 0.15)', color: '#94a3b8' }}>Reparametrization — c(d) imported from waveguide QED</span>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
                |S(t)| = S<sub>max</sub> &times; e<sup>(&minus;&#x0393;t)</sup>, with c(d) = cos&sup2;(&pi;d/&lambda;&#x2080;).
                Bell violations decay but revive at geometry-determined distance nodes (arXiv 2508.07046).
                <strong>Audit verdict:</strong> Session #235 explicitly notes c(d) = cos&sup2;(&pi;d/&lambda;&#x2080;)
                &ldquo;from the literature on waveguide QED.&rdquo; The functional form is imported, not
                derived from Synchronism&apos;s MRH machinery. Literature consistency is expected by construction.
              </p>
            </div>
            <div className="card" style={{ padding: '0.75rem 1rem', margin: 0, borderLeft: '2px solid rgba(148,163,184,0.4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
                <strong style={{ fontSize: '0.9rem' }}>Resynchronization outperforms isolation</strong>
                <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '1rem', background: 'rgba(148, 163, 184, 0.15)', color: '#94a3b8' }}>Reparametrization — maps to dynamical decoupling</span>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
                If decoherence is desynchronization, then periodic resync protocols should
                outperform continuous isolation for certain noise profiles. <strong>This is dynamical decoupling (DD):</strong>{' '}
                Viola–Lloyd 1998, CPMG (Carr–Purcell 1954 / Meiboom–Gill 1958), Uhrig 2007 — all demonstrate
                periodic pulse sequences beat passive isolation in non-Markovian baths. As stated, this is known
                physics relabeled. A novel prediction requires specifying a bath spectral density, pulse sequence,
                and T₂ ratio where the MRH-based protocol differs from standard DD. See specification gap below.
              </p>
            </div>
          </div>

          <div style={{
            background: 'rgba(245, 158, 11, 0.08)',
            borderRadius: '0.375rem',
            padding: '0.75rem 1rem',
            margin: '0.75rem 0',
          }}>
            <h3 style={{ fontSize: '0.9rem', color: '#f59e0b', marginBottom: '0.25rem', marginTop: 0 }}>Honest caveat</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0 0 0.5rem' }}>
              Both &ldquo;consistent with literature&rdquo; quantum results are post-hoc reparametrizations:
              &#x0393; = &#x03BA;&sup2;(1 &minus; c) is a textbook open-quantum-systems result;
              c(d) = cos&sup2;(&pi;d/&lambda;&#x2080;) is imported from waveguide QED.
              Session #581 (2026-02-08) audited 8 quantum claims and concluded: &ldquo;zero confirmed
              predictions, 4 reparametrizations, 1 refutation (&#x03B3;<sub>max</sub> = 3.17 violated
              by 579 SPARC (Spitzer Photometry &amp; Accurate Rotation Curves) points with &#x27E8;&#x03B3;&#x27E9; = 10.82), 1 post-hoc fit.&rdquo;
              (Symbol correction: the quoted session mislabels this quantity &#x03B3; &mdash; it is
              <strong> B</strong> = g<sub>obs</sub>/g<sub>bar</sub>, the gravitational boost ratio, not
              &#x03B3; = 2/&#x221A;N<sub>corr</sub>, which is bounded above by 2 site-wide and cannot equal
              10.82. See <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>,
              which states the same refutation correctly as B<sub>max</sub> = 3.17. The underlying
              ceiling belongs to one wiring: floored division, g<sub>obs</sub> = g<sub>bar</sub>/C<sub>f</sub> with C<sub>f</sub> &ge; &Omega;<sub>m</sub>, caps the boost at 3.17
              for any parameter choice. Under quadrature, v&sup2; = v<sub>b</sub>&sup2; + (V<sub>flat</sub>&middot;C)&sup2;, C &le; 1 bounds the added <em>velocity</em> by V<sub>flat</sub>,
              but the boost 1 + (V<sub>flat</sub>&middot;C/v<sub>b</sub>)&sup2; is unbounded as v<sub>b</sub> &rarr; 0; quadrature fails by circularity (V<sub>flat</sub> in, V<sub>flat</sub> out),
              not by a ceiling. (Corrected 2026-11-20; until then this sentence said C &le; 1 bounds the quadrature boost, which a graduate simulated-visitor persona showed is false.) Count currency: the &ldquo;1 refutation&rdquo; is the
              quoted 2026-02 audit&apos;s count for the quantum arc; the site-wide count is{' '}
              {REFUTATIONS_EXECUTED} executed refutations ({REFUTATIONS_ON_EXTERNAL_DATA} on external data) &mdash; the boost ceiling quoted here was
              subsequently cashed out as two of them, TEST-09 and TEST-10.)
              The CRT temporal-scanning model is not mathematically formalized to the level where
              it reproduces all of standard QM&apos;s quantitative predictions.
              What&apos;s needed: a prediction that differs from standard QM and hasn&apos;t been measured yet.{' '}
              <strong>Open question &mdash; has the scanning picture already been tested without anyone noticing?</strong>{' '}
              Partly, yes. Kochen&ndash;Specker has been set against it: on the framework&apos;s own construction, 0 of 512
              non-contextual value assignments satisfy the Peres&ndash;Mermin square (ledger row B1; see{' '}
              <Link href="/born-rule" style={{ color: 'var(--color-accent-blue)' }}>Born Rule</Link>), so a scan with
              definite, context-free values is excluded. Note what that number is: 512&nbsp;=&nbsp;2<sup>9</sup> is
              <em> every</em> &plusmn;1 assignment to the square&apos;s nine observables, so &ldquo;0 of 512&rdquo; is the
              Kochen&ndash;Specker / Peres&ndash;Mermin theorem itself, not a test of the construction &mdash; just as the
              local arm of the CHSH (Clauser&ndash;Horne&ndash;Shimony&ndash;Holt) Bell check is Bell&apos;s theorem. It
              excludes any context-free-value scan, ours included; it does not test anything specific to Synchronism. Leggett&ndash;Garg violations (observed in superconducting qubits,
              NMR, and neutron interferometry) rule out only the <em>non-invasive</em> reading of the scan. They cannot rule
              out &ldquo;measurement is synchronization&rdquo;, which is invasive by definition. The quantum Zeno effect is the
              sharper instrument: Itano et&nbsp;al. (1990) force the synchronization to be a full phase reset (reset strength
              s &ge; 0.975), and a full reset reproduces standard QM exactly &mdash; it is the Lüders projection rule. So the
              claim is &ldquo;untestable as stated&rdquo; <em>without a scan period</em>: it stays an interpretation until it
              names a finite scan period T<sub>scan</sub> whose effects could be looked for. See{' '}
              <Link href="/two-reframes" style={{ color: 'var(--color-accent-blue)' }}>Two Reframes</Link>.
            </p>
            <p id="mixture-objection" style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0 0 0.5rem' }}>
              <strong>The objection that comes before any scan period (added 2026-11-22).</strong> A system that visits its modes one after
              another is, averaged over any window longer than the scan, a classical <em>mixture</em>: probabilities for each mode and no
              relative phase between them (in density-matrix terms, zero off-diagonal elements). A mixture gives no interference fringes, and
              single particles do interfere. For the fringes to appear, the scan has to carry a definite relative phase between modes, and a
              set of modes with amplitudes and relative phases is the wavefunction. So the literal scanning picture fails on interference at
              every scan period (for slow scans this is now checked against data on{' '}
              <Link href="/two-reframes#t-scan-interference" style={{ color: 'var(--color-accent-blue)' }}>Two Reframes</Link>), and the version
              that keeps the phases is standard quantum mechanics in different words. That is why the badge stays Speculative rather than
              becoming a prediction: what is left is a way of talking about QM, not a rival to it. (Raised by a graduate-student simulated-visitor
              persona, 2026-11-22. Until then this card&apos;s caveat read &ldquo;untestable as stated without a scan period&rdquo;, which missed that the
              objection applies first.){' '}
              <strong>Status of the two readings:</strong> the literal sequential scan is excluded by single-photon interference; the
              interpretation that keeps the phases is untested (the Speculative badge above scores this reading only).
            </p>
            <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0 0 0.5rem' }}>
              <summary style={{ cursor: 'pointer' }}>Revision note</summary>
              The count sentence above used to read &ldquo;the site-wide count as of 2026-07-17 is 4 executed refutations on
              external data&rdquo;. The count is now read from the site ledger.
            </details>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
              <strong>Prior art:</strong> observer-free/no-special-frame interpretations of QM are an active
              literature. Cramer&apos;s <em>transactional interpretation</em> (1986) removes observer privilege via
              retarded/advanced wave transactions. Aharonov&apos;s <em>two-state-vector formalism</em> (time-symmetric QM,
              Aharonov, Bergmann &amp; Lebowitz 1964; Aharonov &amp; Vaidman 2007) introduces backward-in-time
              boundary conditions. Rovelli&apos;s <em>relational QM</em> (1996) makes state assignments
              observer-relative without a privileged observer. The Synchronism reframe (temporal scanning,
              MRH-crossing collapse) occupies the same conceptual space and needs to be distinguished from
              these — both in what it adds and what predictions (if any) differ from standard QM.
              If no prediction differs, this is classification as an interpretation, not as novel ontology.
            </p>
          </div>

          <h3 style={{ fontSize: '0.9rem', color: '#38bdf8', marginBottom: '0.25rem' }}>The test that kills it</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            The resynchronization prediction: design a noise environment where the synchronization model
            predicts resync outperforms isolation, but standard decoherence theory predicts it doesn&apos;t.
            Run both protocols on the same qubit platform. If isolation wins uniformly, the
            synchronization ontology adds nothing.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
            <strong>Specification gap:</strong> this kill criterion is not yet operationalized at the
            level required to run the experiment. Two established physics regimes already satisfy
            &ldquo;resynchronization outperforms isolation&rdquo; without any Synchronism machinery:
            (1) <strong>Dynamical decoupling (DD)</strong> — Viola-Knill-Lloyd 1999, UDD, CPMG —
            demonstrates that periodic pulse sequences beat passive isolation in non-Markovian baths;
            (2) <strong>Environment-assisted quantum transport (ENAQT)</strong> and engineered-bath
            resynchronization, where a structured environment restores coherence the system cannot
            hold in isolation (Plenio &amp; Huelga 2008; Mohseni et al. 2008).
            If &ldquo;resync&rdquo; reduces to either of these, the prediction is known physics, not a novel test.
            A discriminating criterion requires specifying a bath spectral density, pulse sequence,
            and T₂ ratio where the MRH-based protocol departs from the filter-function prediction —
            something none of the existing Synchronism claims specify.
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <Link href="/observer-problem" style={{ fontSize: '0.85rem' }}>
              The Copernican argument &rarr;
            </Link>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
              Source: Quantum Arc, Sessions #228&ndash;237
            </span>
          </div>
        </div>

        {/* === CLAIM 2: CONSCIOUSNESS === */}
        <div className="card" style={{
          marginBottom: '1.5rem',
          borderLeft: '3px solid #a78bfa',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
              <span style={{ color: 'var(--color-text-muted)', marginRight: '0.5rem' }}>2.</span>
              Could Consciousness Have an Equation?
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem', maxWidth: '26rem' }}>
              <span style={{
                fontSize: '0.75rem',
                padding: '0.2rem 0.6rem',
                borderRadius: '1rem',
                background: 'rgba(245, 158, 11, 0.15)',
                color: '#f59e0b',
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}>
                Speculative
              </span>
              <em style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textAlign: 'right' }}>
                parent claim unfalsifiable as stated; threshold untestable as stated (the one cited test measured a
                different variable; corrected 2026-07-17)
              </em>
            </div>
          </div>

          <div className="equation" style={{ marginBottom: '0.25rem', fontSize: '1rem' }}>
            C = f(&#x03B3;, D, S) &ge; 0.50
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textAlign: 'center', marginBottom: '0.5rem' }}>
            &#x03B3; = coherence parameter, D = dimensional embedding (representational richness), S = self-modeling depth
          </p>
          <p style={{ color: 'rgba(245,158,11,0.9)', fontSize: '0.78rem', textAlign: 'center', marginBottom: '1rem', fontStyle: 'italic' }}>
            ⚠ <strong>Plainly: this formula is a placeholder.</strong> f, D and S are defined nowhere, so it cannot be
            evaluated for any system. The letters C and &#x03B3; are reused from the physics, but they name a different,
            not-yet-defined construct. This C&nbsp;=&nbsp;f(&#x03B3;,&nbsp;D,&nbsp;S) is a distinct, undefined construct &mdash; not the same function as the physics C(&#x03C1;)&nbsp;=&nbsp;tanh(&#x03B3;&middot;ln(&#x03C1;/&#x03C1;<sub>crit</sub>+1)).
            In C(&#x03C1;), &#x03C1; is the input and &#x03B3; is a fixed parameter; here &#x03B3; becomes an input alongside two undefined quantities D and S, with &#x03C1; absent.
            Same symbol, different functional form.{' '}
            <strong>So does this claim depend on the density curve that failed?</strong> No. It shares the name
            &ldquo;C&rdquo; and the motto, not the function, so the galaxy failures neither refute nor support it. That
            is also the honest reason it is still on the site: it has never been put at risk, not because it passed
            something.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
            Note: &ldquo;coherence&rdquo; here means density-driven collective ordering (0=sparse/independent,
            1=dense/collective) &mdash; <em>not</em> quantum phase coherence or neural phase synchrony.
            BEC/BCS, which are maximally phase-coherent, sit at <em>low</em> C.
            See <a href="/glossary#Coherence" style={{ color: 'var(--color-accent-blue)' }}>Glossary</a>.
          </p>

          <p style={{ fontWeight: 500, marginBottom: '0.75rem' }}>
            Consciousness crosses a threshold near C &#x2248; 0.50 &mdash; the output-range midpoint of
            the coherence function, chosen by the framework&apos;s internal convergence across 7
            Synchronism-based approaches &mdash; rather than fading smoothly across all coherence values.{' '}
            <span style={{ color: '#ef4444' }}>
              The one empirical test ever cited for this value measured a different variable: the companion program{' '}
              <a href="https://github.com/dp-web4/gnosis-research" style={{ color: 'var(--color-accent-blue)' }}>gnosis-research</a>{' '}
              (Session 63) tested 0.50 against SNARC salience scores &mdash; a hand-coded heuristic
              with no calibration to C &mdash; not against C itself. The threshold is untestable as
              stated, and the 34 dependent neural predictions inherit that verdict.
            </span>
            Note: C&nbsp;&#x2248;&nbsp;0.50 is the arithmetic midpoint of [0,1), not the dynamically privileged
            point — the maximum rate of change occurs at C&nbsp;&#x2248;&nbsp;0.60 (vs log-density, γ=2)
            or at C&nbsp;=&nbsp;0 (vs linear density). This is a geometric threshold in the output range,
            not a mathematical phase transition (the function is smooth everywhere). It requires three
            conditions simultaneously &mdash; coherence,
            representational richness, and self-modeling &mdash; which is why thermostats, random number
            generators, and decoherent systems aren&apos;t conscious despite meeting some criteria.
          </p>

          <h3 style={{ fontSize: '0.9rem', color: 'var(--color-accent-violet)', marginBottom: '0.25rem' }}>What&apos;s new</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            IIT (Integrated Information Theory) proposes &#x03A6; but predicts no specific threshold. Global workspace theory has no
            quantitative threshold. This framework proposes a specific number, C&nbsp;&asymp;&nbsp;0.50, from 7 approaches
            (note: these share the same underlying framework, and 0.50 is the midpoint of a bounded output range, so the
            convergence is largely by construction; the empirical threshold that already exists is the perturbational
            complexity index cut-off PCI* = 0.31, Casarotto et&nbsp;al. 2016, and no mapping from C to PCI has been written).
            The framework also <em>proposes</em> a reframing of the hard problem: that phase patterns at
            &#x03B3; &laquo; 0.001 are experience, not correlates of it. That is a philosophical identity claim, not a
            finding. It likewise <em>proposes</em> that free will sits at the &#x03B3; &#x2248; 1 boundary as constrained
            indeterminacy, with the agent&apos;s coherence pattern shaping which of several possible futures is taken.
            Neither proposal has a test yet.
          </p>

          <h3 style={{ fontSize: '0.9rem', color: '#22c55e', marginBottom: '0.25rem' }}>Evidence</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>None yet.</strong> The framework&apos;s internal approaches (7 that exist; an eighth, &ldquo;phase transition
            analysis&rdquo;, has no critical point to analyse) land on C &#x2248; 0.50, but that is expected, not discovered:
            0.50 is the midpoint of the function&apos;s [0,1) output range, so any approach that picks the midpoint lands there (see the
            caveat below). It is a normalization artefact, listed here so it is not mistaken for support.
            <em> Also not evidence:</em> the Gnosis AI architecture also
            arrived at C &#x2248; 0.50 as its operating threshold through 4 different mathematical frameworks, but it was
            built with Synchronism access, so this is not an independent convergence.
            <Link href="/consciousness-predictions">34 candidate predictions</Link> enumerated, none tested
            (most bottleneck on the missing C-calibration protocol below).
          </p>

          <div style={{
            background: 'rgba(245, 158, 11, 0.08)',
            borderRadius: '0.375rem',
            padding: '0.75rem 1rem',
            margin: '0.75rem 0',
          }}>
            <h3 style={{ fontSize: '0.9rem', color: '#f59e0b', marginBottom: '0.25rem', marginTop: 0 }}>Honest caveat</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
              <strong>Convergence on 0.50 is expected, not discovered:</strong> C&nbsp;=&nbsp;0.50 is the
              arithmetic midpoint of tanh&apos;s output range [0,1). Any approach that picks the
              output-range midpoint of a [0,1)-bounded function will converge on 0.50 — it is a
              normalization artifact, not independent empirical evidence. The approaches share
              the same underlying framework and the same [0,1) normalization, making convergence
              geometrically forced. Gnosis was designed with Synchronism access, so its convergence
              is not independent. Converting real neural measurements to the C scale requires a
              calibration procedure not yet defined. The free will formulation may not be empirically
              distinguishable from sophisticated compatibilism.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.5rem 0 0' }}>
              <strong>What the one cited test actually measured (correction 2026-07-08):</strong> the companion
              program <a href="https://github.com/dp-web4/gnosis-research" style={{ color: 'var(--color-accent-blue)' }}>gnosis-research</a>{' '}
              (Session 63) did not measure C. It measured SNARC <code>salience_total</code> &mdash; a weighted
              mean of five hand-coded heuristics, one shared scoring function across 8 agent instances &mdash;
              whose operating mean of 0.640&nbsp;&plusmn;&nbsp;0.0196&nbsp;(SD) rejects 0.50 <em>for that variable</em>{' '}
              (one-sample t against a null mean of 0.500: t&nbsp;=&nbsp;(0.640&nbsp;&minus;&nbsp;0.500)/(0.0196/&radic;8)&nbsp;&asymp;&nbsp;20.2, p&nbsp;&#x2248;&nbsp;1.8&times;10<sup>&minus;7</sup>, n&nbsp;=&nbsp;8). With no
              mapping from salience to C, this is a wrong-variable test: it neither refutes nor confirms a
              C-threshold, which is consistent with the unrunnable verdict below (no contradiction &mdash; the
              claim was never actually run). An earlier version of this page also said C&nbsp;&#x2248;&nbsp;0.64
              was &ldquo;also rejected at p&nbsp;&lt;&nbsp;0.0001&rdquo;; a 2026-07-07 audit found that claim has
              no source in any repository and it has been removed. What Session 63&apos;s own data <em>do</em>{' '}
              exclude as the operating mean: &#x03C6;<sup>&minus;1</sup>&nbsp;=&nbsp;0.618 (p&nbsp;=&nbsp;0.0155)
              and 2/3 (p&nbsp;=&nbsp;0.0064) &mdash; the follow-up &ldquo;golden ratio&rdquo; reading fails on its
              own aggregate. The <Link href="/consciousness-predictions" style={{ color: 'var(--color-accent-blue)' }}>34 predictions</Link>{' '}
              keyed to 0.50 inherit the untestable-as-stated status.
            </p>
          </div>

          <h3 style={{ fontSize: '0.9rem', color: '#ef4444', marginBottom: '0.25rem' }}>Falsifiability status: currently unrunnable</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            An earlier version of this page proposed &ldquo;EEG phase coherence during anesthesia&rdquo;
            as the kill criterion. That test measures the <em>wrong observable</em>: the framework&apos;s C is
            density-driven collective ordering, explicitly not phase coherence (BCS, maximally
            phase-coherent, sits at C&nbsp;&#x2248;&nbsp;0) &mdash; so EEG phase synchrony can neither kill nor
            confirm this claim. Deeper: as the{' '}
            <Link href="/consciousness-demo" style={{ color: 'var(--color-accent-blue)' }}>threshold demo</Link>{' '}
            states, <strong>no calibration procedure exists to map any measurement (EEG/fMRI &mdash; electroencephalography / functional MRI brain imaging &mdash; or IIT-&#x03A6;) to the
            C-axis</strong>. Until such a protocol is defined, this claim is{' '}
            <strong>unfalsifiable as stated</strong> &mdash; not &ldquo;untested&rdquo; but unrunnable.
            For contrast, the anesthesia literature has an empirically calibrated threshold candidate
            (PCI* = 0.31, Casarotto et al. 2016); the framework has no map from C to it or any other measurable.
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <Link href="/hard-problem" style={{ fontSize: '0.85rem' }}>
                Hard problem: a proposed reframing &rarr;
              </Link>
              <Link href="/free-will" style={{ fontSize: '0.85rem' }}>
                Free will &rarr;
              </Link>
              <Link href="/consciousness-threshold" style={{ fontSize: '0.85rem' }}>
                Threshold convergence &rarr;
              </Link>
            </div>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
              Source: Sessions #280&ndash;282, #356&ndash;359, Gnosis #1&ndash;3
            </span>
          </div>
        </div>

        {/* === CLAIM 3: DARK MATTER === */}
        <div className="card" style={{
          marginBottom: '1.5rem',
          borderLeft: '3px solid #ef4444',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
              <span style={{ color: 'var(--color-text-muted)', marginRight: '0.5rem' }}>3.</span>
              Is Dark Matter Matter That Is Out of Step With Ours?
            </h2>
            <span style={{
              fontSize: '0.75rem',
              padding: '0.2rem 0.6rem',
              borderRadius: '1rem',
              background: 'rgba(239, 68, 68, 0.15)',
              color: '#ef4444',
              fontWeight: 500,
              whiteSpace: 'nowrap',
            }}>
              Failed
            </span>
          </div>

          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', margin: '0 0 0.5rem' }}>
            <em>Terminology:</em> the archive paper is titled &ldquo;Dark Matter as Incomplete Decoherence&rdquo;. Despite the word, its C is
            the framework&apos;s classical &ldquo;acts as one&rdquo; score, not quantum coherence; the claim is that dark matter is
            matter whose patterns are not phase-synchronized with ours.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
            <strong>What failed:</strong> the interpretation &mdash; that a local-density coherence function marks
            where &ldquo;dark matter&rdquo; effects switch on. Fitted to 122 SPARC galaxies at the archive&apos;s own knee
            (&#x03C1;<sub>crit</sub> = 0.028&middot;V<sup>0.5</sup>), the density law loses to the acceleration law by &Delta;BIC +8,404 and is
            worse in 115 of them; with one global knee, +2,843. At this knee 45 of 122 galaxies have points above it. <strong>And at
            cosmological scale (checked 2026-09-22):</strong> the framework&apos;s own dark-energy sector is calibrated on
            an &Omega;<sub>m</sub> that includes cold dark matter. Run with baryons only, no &gamma; gives both
            accelerating expansion today and enough dark matter at recombination (the best reaches 1.5&times; the
            baryons, and 5.4&times; is needed). So the cosmology needs ordinary dark matter put in by hand (see{' '}
            <Link href="/dark-energy">/dark-energy</Link>). <strong>Why the
            a&#x2080; relation still comes first:</strong> it is the scale any dark-matter reframe has to hit, and it
            is <em>not</em> the failed part &mdash; it is Milgrom&apos;s own 1983 coincidence, consistent with data
            and badged Reparametrization further down this page.
          </p>

          <div className="equation" style={{ marginBottom: '0.25rem', fontSize: '1rem' }}>
            a&#x2080; = cH&#x2080;/(2&#x03C0;) &#x2248; 1.04 &#x00D7; 10&#x207B;&#x00B9;&#x2070; m/s&#x00B2;
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textAlign: 'center', marginBottom: '1rem' }}>
            MOND (Modified Newtonian Dynamics) acceleration from dimensional analysis. Observed:
            g&#x2020; = 1.20 &plusmn; 0.02 (random) &plusmn; 0.24 (systematic) &#x00D7; 10&#x207B;&#x00B9;&#x2070; m/s&#x00B2;
            (McGaugh, Lelli &amp; Schombert 2016, PRL 117, 201101). The 0.16 offset is
            <strong> 0.7&#x03C3; against the systematic &mdash; consistent</strong>, and it is
            H&#x2080;-dependent: at SH0ES&apos; H&#x2080; = 73 the same relation gives
            1.13 &#x00D7; 10&#x207B;&#x00B9;&#x2070;, 6% low.{' '}
            <strong>Same error budget at both epochs:</strong> against the random error alone the offset is 8&#x03C3;.
            At z&nbsp;&asymp;&nbsp;1 the same anchor scaled by E(z) is 1.86 against Ciocan&apos;s measured 2.38: about
            10&#x03C3; on the measurement error alone (~12.5&#x03C3; if the 2.38 belongs at z &asymp; 0.87, where the paper&apos;s own line puts it) (the figure on{' '}
            <a href="/parameter-derivations" style={{ color: 'var(--color-accent)' }}>Parameter Derivations</a>), about
            1&#x03C3; with the same 20% systematic carried. So the relation is consistent at both epochs once systematics are
            carried and excluded at both without them. Quoting 0.7&#x03C3; here and ~10&#x03C3; there mixes the two budgets.
            <br />
            <em style={{ fontSize: '0.9em' }}>
              Lead rewritten 2026-08-10. It previously read &ldquo;a ~13% miss&hellip; not an exact
              hit,&rdquo; with the systematic-error resolution sitting in the box below it since
              2026-07-27 &mdash; so the page led with the refuted framing and corrected it underneath.
              The relation is not this framework&apos;s to score in either direction: it is Milgrom&apos;s
              own 1983 coincidence.
            </em>
          </p>
          <div style={{ background: 'rgba(245, 158, 11, 0.06)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '0.375rem', padding: '0.7rem 1rem', fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            <strong>&ldquo;~13%&rdquo; needs an error bar to mean anything (added 2026-07-27).</strong> A bare
            percentage is the one soft overclaim an external reviewer found on this page, because 13% reads
            very differently against three different denominators:
            <ul style={{ marginTop: '0.4rem', marginBottom: '0.4rem', paddingLeft: '1.1rem', lineHeight: 1.7 }}>
              <li>Against SPARC&apos;s <em>random</em> error alone (&plusmn;0.02), the 0.158 offset is <strong>~7.9&#x03C3;</strong> &mdash; this is the number that used to be quoted bare, and it is the wrong denominator.</li>
              <li>Against the <em>systematic</em> McGaugh, Lelli &amp; Schombert quote in the same sentence of the same paper (&plusmn;0.24), it is <strong>0.158/0.24 = 0.66&#x03C3; — consistent</strong>. (Sharpened 2026-08-10 from &ldquo;McGaugh&apos;s ~20% budget, under 1&#x03C3;&rdquo;; independently re-derived by a simulated-visitor Pass 4 that named the dropped term.)</li>
              <li>It is H&#x2080;-dependent: at the SH0ES H&#x2080; = 73 the relation gives 1.13 &#x00D7; 10&#x207B;&#x00B9;&#x2070;, only <strong>6% low</strong>.</li>
            </ul>
            The honest statement is therefore <strong>&ldquo;consistent within systematics; the residual is
            the size of the H&#x2080; tension&rdquo;</strong> — which is neither the win a bare &ldquo;matches
            within 13%&rdquo; implies nor the failure an 8&#x03C3; alone would imply. Note also that this
            relation is <em>Milgrom&apos;s own</em> 1983 coincidence, available equally to MOND, Verlinde and
            McCulloch; it is not the framework&apos;s to score either way.
          </div>
          <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '0.375rem', padding: '0.7rem 1rem', fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
            <strong>The framework does make an H&#x2080; statement — an unflattering one (added 2026-07-27).</strong>{' '}
            <a href="/honest-assessment#h0-tension" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</a>{' '}
            said &ldquo;Synchronism makes no statement on H&#x2080;&rdquo; until 2026-10-16 while this claim carries
            a&#x2080; = cH&#x2080;/(2&#x03C0;); its H&#x2080; card now says the relation ties a&#x2080; to H&#x2080; but offers no
            resolution of the tension. Invert the relation with the measured
            a&#x2080; = 1.2 &#x00D7; 10&#x207B;&#x00B9;&#x2070; and you get
            H&#x2080; = 2&#x03C0;a&#x2080;/c &#x2248; <strong>77.6 &plusmn; 15.5 km/s/Mpc</strong> once
            a&#x2080;&apos;s own systematic (1.20 &plusmn; 0.24 &times; 10&#x207B;&#xB9;&#x2070; m/s&sup2;, McGaugh et al. 2016)
            is carried through &mdash; 0.7&#x03C3; from Planck&apos;s 67.4 and 0.3&#x03C3; from SH0ES&apos; 73.0,
            consistent with both. A consequence was being booked as silence; it is <em>non-discriminating</em>,
            not failing, and becomes a constraint only when a&#x2080;&apos;s systematic budget shrinks ~5&times;.
            Read it as one more sign that a&#x2080; &#x2248; cH&#x2080;/2&#x03C0; is bookkeeping rather than a
            derivation — but not as &ldquo;no statement.&rdquo;{' '}
            <em style={{ color: 'var(--color-text-muted)' }}>(Softened 2026-09-06: from 2026-07-27 this box read
            &ldquo;above even SH0ES by several &#x03C3;&rdquo; &mdash; an error-bar deflation the explorer had
            flagged on 2026-07-26 and a researcher persona flagged again. An over-refutation, for once in the
            framework&apos;s disfavour.)</em>
          </div>

          <p style={{ fontWeight: 500, marginBottom: '0.75rem' }}>
            <em>The claim as proposed (it failed; see the badge):</em> dark matter effects would arise where density falls into
            the sparse/independent (low&nbsp;C) regime; the MOND acceleration scale a&#x2080; would come from the coherence
            transition (on audit, the relation is posited, not derived; see <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>); and the &ldquo;dark matter&rdquo; would be the coherence
            gradient at the transition from dense/collective to sparse/independent behavior, not missing matter. On test,
            the density-keyed version failed on SPARC, and the version that fits is MOND&apos;s simple &mu; in different notation. Why matching MOND still counts as <em>Failed</em>: fitting the same curves as an existing theory with a renamed formula adds nothing new. A match would only be news if the equation also predicted something MOND does not and that prediction held. It made three such predictions (a cap on how much gravity can be boosted, an effect of a galaxy&apos;s surroundings, and a density knee that grows with rotation speed), and each failed when tested. (The surroundings test that ran is the SPARC environment run, TEST-08; the registered Tully&ndash;Fisher environment test, TEST-03, never ran as registered.)
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85em', display: 'block', marginTop: '0.25rem' }}>
              Note: &ldquo;coherence&rdquo; here means density-driven collective ordering (0=sparse/independent,
              1=dense/collective) &mdash; not quantum phase coherence. BEC/BCS, which are maximally quantum-coherent,
              sit at <em>low</em> C. See <a href="/glossary#Coherence" style={{ color: 'var(--color-accent-blue)' }}>Glossary</a>.
            </span>
          </p>

          <h3 style={{ fontSize: '0.9rem', color: 'var(--color-accent-violet)', marginBottom: '0.25rem' }}>What&apos;s new</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            MOND treats a&#x2080; as an empirical constant. &#x039B;CDM (Lambda Cold Dark Matter) adds a new particle.
            Synchronism writes Milgrom&apos;s a&#x2080; ~ cH&#x2080; coincidence as cH&#x2080;/(2&#x03C0;), the form Milgrom himself and Famaey &amp; McGaugh
            print (others have different prefactors: <a href="/mond-unification#a0-prefactors" style={{ color: 'var(--color-accent-blue)' }}>table</a>) &mdash; it does not derive a&#x2080; from first
            principles; see <a href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>parameter
            derivations</a>, which calls this &ldquo;dimensional bookkeeping, not a Synchronism-specific derivation.&rdquo;
            <strong> a&#x2080; itself is badged Reparametrization, not Failed</strong> &mdash; the Failed badge above is on
            the <em>interpretation</em> layered on top of it (that a local-density function marks the transition),
            which fails on the data: at the archive&apos;s own knee (&#x03C1;<sub>crit</sub> = 0.028&middot;V<sup>0.5</sup>), 45 of 122 SPARC
            galaxies do cross the knee, and the law loses anyway (&Delta;BIC +8,404, worse in 115/122). <strong>Correction 2026-11-14:</strong> this
            sentence used to say &ldquo;no galaxy disk, of any mass, crosses the coherence knee at the published calibration&rdquo;, because with
            &#x03C1;<sub>crit</sub> &#x221D; V&sup2; mass cancels out of &#x03C1;/&#x03C1;<sub>crit</sub>. That holds only for 0.029&middot;V&sup2;, which puts the archive&apos;s
            V<sup>0.5</sup> coefficient on the Jeans exponent (a units slip; see{' '}
            <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>). Under V<sup>0.5</sup> mass does not cancel
            (log max x rises with log V<sub>flat</sub> at slope +2.42). The verdict stood; the reason given for it depended on the slip. Milgrom&apos;s
            locality no-go (a local-density function cannot reproduce an acceleration-space law) remains the general argument.{' '}
            <em>Scope narrowed 2026-09-08 (visitor graduate persona):</em> mass cancels from ρ/ρ<sub>crit</sub>;
            radius does not (ρ/ρ<sub>crit</sub> ∝ 1/(A·G·R²)), so &ldquo;no galaxy crosses&rdquo; is a statement about the
            calibration A = 0.029 (the units slip, which puts the knee 2.5×10⁴ above sampled disk densities; the archive&apos;s 0.028&middot;V<sup>0.5</sup> puts it about 13× above the median), not about all calibrations.
            Under the <em>measured</em> velocity-blind knee of 0.161 M<sub>☉</sub>/pc³ (2026-08-27) the densest 1% of SPARC
            midplane points do cross it &mdash; and <strong>globular clusters cross it wholesale</strong>, which is why they are
            the one place the density law has now been tested at its own knee: see the{' '}
            <Link href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>globular-cluster fork</Link>.
          </p>
          <div className="card" style={{ borderLeft: '3px solid #ef4444', margin: '0.75rem 0', padding: '0.75rem 1rem' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
              <strong>Correction (2026-08-05) &mdash; this claim was over-stated and is now narrowed.</strong> It
              previously read &ldquo;&hellip;crosses the coherence knee <em>for any value of the calibration
              constant</em>.&rdquo; That is false. Mass cancellation makes &#x03C1;/&#x03C1;<sub>crit</sub>{' '}
              independent of <em>M</em>; it does <em>not</em> make it independent of the calibration constant A,
              since &#x03C1;/&#x03C1;<sub>crit</sub> &#x221D; 1/A exactly &mdash; any x exceeds 1 for small
              enough A. <strong>The retraction stands; the reason first given for it does not.</strong> That
              reason (&ldquo;the 635&times; gap is an unstated coarse-graining length &#x2113;&rdquo;) was
              published here on 2026-08-05 and withdrawn the same day: a self-consistent &#x2113; smooths
              &#x03C1; and &#x03C1;<sub>crit</sub> alike and <em>cancels</em>. The 635&times; is a{' '}
              <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>law swap</Link>{' '}
              (universal A, &#x03C1;<sub>crit</sub> &#x221D; V&sup2; vs per-galaxy A, &#x03C1;<sub>crit</sub> &#x221D; V<sup>0.5</sup>).
              <strong> The scopes under which the claim is true:</strong> under the framework&apos;s own stated
              law (&#x03C1;<sub>crit</sub> = 0.029&middot;V&sup2;, universal A) no galaxy approaches the knee
              (NGC 3198: 9.45&times;10<sup>&minus;4</sup>); and under <em>self-consistent coarse-graining</em> no
              bound system in any sector can, at any &#x2113;, because{' '}
              <Link href="/critical-density" style={{ color: 'var(--color-accent-blue)' }}>&#x03C1;/&#x03C1;<sub>crit</sub>
              &#x2272; 0.019&#x03B2;<sub>J</sub>&sup2;</Link> is a virial ratio. What is <em>not</em> true is the
              unrestricted &ldquo;for any value of the calibration constant.&rdquo; Caught by an outside reader
              recomputing the ratio; the erroneous quantifier came from an internal summary that dropped it while
              carrying the formula that contradicts it.
            </p>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>What survives, and is genuinely parameter-free:</strong> (a) the <em>V-scaling inversion</em>
            &mdash; MOND requires &#x03C1;<sub>crit</sub> &#x221D; V<sup>&minus;2</sup>, while both archive forms rise with V (the archive&apos;s
            0.028&middot;V<sup>0.5</sup> and the Jeans form A&middot;V<sup>2</sup>), so the two diverge as V<sup>2.5</sup> or V<sup>4</sup>. How far apart they sit at any one
            V depends on the coefficients, so only the exponents are parameter-free (the measured exponent, &minus;0.16 &plusmn; 0.19, matches neither); and (b) the
            <em> radial shape mismatch</em> &mdash; C rises with &#x03C1; and &#x03C1; falls exponentially outward,
            so the boost runs exponentially in radius while a flat rotation curve needs it roughly linear. Both
            hold for every value of A. These, not the knee, are the durable galaxy-sector results.
          </p>
          <div className="card" style={{ borderLeft: '3px solid #8b5cf6', margin: '0.75rem 0', padding: '0.75rem 1rem' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
              <strong style={{ color: '#a78bfa' }}>Sharper than (b): under the ledger&apos;s coupling the theory is
              singular in vacuum &mdash; and that is why AQUAL (Bekenstein &amp; Milgrom&apos;s &ldquo;aquadratic Lagrangian&rdquo; formulation of MOND) rejected this substitution in 1984
              (stated here 2026-08-08).</strong>{' '}
              <Link href="/tier-1-existing" style={{ color: '#a78bfa' }}>Tier 1</Link> reads the coupling as
              g<sub>obs</sub>&nbsp;=&nbsp;g<sub>bar</sub>/C(&#x03C1;) with f<sub>DM</sub>&nbsp;=&nbsp;1&minus;C.
              But C(&#x03C1;&nbsp;&rarr;&nbsp;0)&nbsp;&rarr;&nbsp;&#x03B3;&#x03C1;/&#x03C1;<sub>crit</sub>&nbsp;&rarr;&nbsp;0
              and the coupling <em>divides</em> by it, so g<sub>obs</sub> diverges wherever matter runs out &mdash;
              which is everywhere outside a galaxy. For an exponential disc, midplane
              &#x03C1;&nbsp;&#x221D;&nbsp;e<sup>&minus;r/R<sub>d</sub></sup> while
              g<sub>bar</sub>&nbsp;&#x221D;&nbsp;r<sup>&minus;2</sup>, giving
              <strong> v&sup2;(r)&nbsp;&#x221D;&nbsp;e<sup>+r/R<sub>d</sub></sup>/r&nbsp;&rarr;&nbsp;&#8734;</strong>{' '}
              a few scale lengths out. Rotation curves under this reading do not fail to flatten &mdash; they blow up.
              This is not a new refutation and the count stays at 6: it is the same statement as (b) and as
              EFE&nbsp;=&nbsp;0, taken to its limit (&ldquo;a uniform external field does not change &#x03C1;&rdquo; and
              &ldquo;empty space has C&nbsp;=&nbsp;0 however strong the field&rdquo; are one property, not two &mdash;
              derived on <Link href="/mond-unification" style={{ color: '#a78bfa' }}>Relation to MOND</Link>). What it
              adds is the <em>attribution</em>: Bekenstein &amp; Milgrom&apos;s AQUAL (1984, ApJ 286, 7) keys its
              interpolating function on |&nabla;&#x03A6;|, which never vanishes near mass, rather than on &#x03C1;,
              which vanishes everywhere outside matter &mdash; for exactly this reason. The substitution{' '}
              <Link href="/for-researchers" style={{ color: '#a78bfa' }}>For Researchers</Link> calls &ldquo;the
              entire content of what makes this framework different from MOND&rdquo; is the substitution AQUAL was
              built to avoid, 42 years ago. Like the mass-cancellation no-go, this needs no data, no fit, no
              estimator choice &mdash; but unlike it, this one <em>is</em> conditional on the division reading of C
              (see the force-law fork on <Link href="/galaxy-plotter" style={{ color: '#a78bfa' }}>the plotter</Link>).
            </p>
          </div>

          <h3 style={{ fontSize: '0.9rem', color: '#22c55e', marginBottom: '0.25rem' }}>Evidence</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Tested against {GALAXIES_RUN} galaxies ({GALAXIES_RUN_BREAKDOWN}); the mechanism itself was
            tested on the {GALAXIES_MECHANISM} resolved SPARC rotation curves (123 for TEST-09, 153 for TEST-10) &mdash;
            the registered Tully&ndash;Fisher environment test (TEST-03, on the 14,585-galaxy cross-match) was never run as registered.
            Three counts, one sample: 14,585 is the
            ALFALFA&ndash;SDSS cross-match as registered, 14,435 is what remains after the quality cut and was actually run, and
            the homepage&apos;s 14,610 is those 14,435 plus the 175 SPARC galaxies. a&#x2080; = cH&#x2080;/2&#x03C0; sits 13% below 1.2&times;10&#x207B;&#xB9;&#x2070; m/s&sup2; at H&#x2080; = 67.4; that is Milgrom&apos;s 1983 cH&#x2080; coincidence, not a derivation (no calculation on file yields the 2&#x03C0;).
            Freeman&apos;s Law &#x03A3;&#x2080; = cH&#x2080;/(4&#x03C0;&sup2;G) &#8776; 119 M&#x2609;/pc&sup2; at the
            site-standard H&#x2080; = 67.4 km/s/Mpc &mdash; consistent with Freeman&apos;s observed normalization
            within the factor-of-~2 mass-to-light systematic, which is all the observable supports (sub-percent
            &ldquo;match&rdquo; percentages retired 2026-07-17; not independent of a&#x2080;&apos;s gap &mdash; see{' '}
            <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>).
          </p>

          <div style={{
            background: 'rgba(245, 158, 11, 0.08)',
            borderRadius: '0.375rem',
            padding: '0.75rem 1rem',
            margin: '0.75rem 0',
          }}>
            <h3 style={{ fontSize: '0.9rem', color: '#f59e0b', marginBottom: '0.25rem', marginTop: 0 }}>Honest caveat</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
              The quantitative predictions are MOND-equivalent &mdash; they match existing MOND results,
              not new data. Standard MOND + M/L corrections explain the rotation-curve variance this framework was tested on. MOND&apos;s own open problems (galaxy-cluster residual mass, the Solar-System Cassini quadrupole) apply here unchanged.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.5rem 0 0' }}>
              <strong style={{ color: '#f59e0b' }}>Sharpened 2026-09-07 (simulated-visitor graduate-physics persona):
              &ldquo;MOND-equivalent&rdquo; is an understatement, and this box used to end &ldquo;the mechanism is
              novel; the predictions are not.&rdquo;</strong> The equivalence is not a fit outcome or a tail
              approximation &mdash; it is an algebraic identity. Since e<sup>&#x03B3;ln(1+x)</sup> = (1+x)<sup>&#x03B3;</sup>,
              C = tanh(&#x03B3;&thinsp;ln(1+x)) = [(1+x)<sup>2&#x03B3;</sup>&minus;1]/[(1+x)<sup>2&#x03B3;</sup>+1] exactly, and at{' '}
              <strong>&#x03B3; = &frac12;</strong> this is <strong>C = x/(x+2) = &#x03BC;<sub>simple</sub>(x/2)</strong>{' '}
              &mdash; MOND&apos;s simple interpolating function for every x, not just asymptotically. The free-&#x03B3;
              SPARC fit lands at 0.489 at Υ = 0.5, 2% away (&#x03B3;&#x0302; runs 0.28&ndash;0.96 across Υ = 0.4&ndash;0.6, so that 2% is a statement about one M/L). The <em>same</em> cancellation gives (1&minus;C)/C = 2/x, hence
              &#x03C1;<sub>DE</sub> = 2&#x03C1;<sub>crit</sub> = constant &mdash; exactly &Lambda; &mdash; and a DESI DR2 fit lands at
              &#x03B3; = 0.487 +0.024/&minus;0.021 (SPARC&apos;s own uncertainty is &plusmn;0.11). These are not two measurements agreeing
              on a constant: γ = ½ is the one member of the family with no collective transition, and each dataset sends γ there. (And the 0.487 holds only on the mean-density reading: read as a local fluid, the same sector&apos;s P(k) pins |2&gamma;&minus;1| below about 10<sup>&minus;5</sup>, which 0.487 misses by a factor of thousands; see{' '}
              <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>.)
              So the mechanism is not novel where it works: at the parameter value both fits land near, the model <em>is</em> MOND in the galaxy sector and <em>is</em> &Lambda; in the
              cosmological sector, by one Möbius cancellation. See{' '}
              <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</Link> and{' '}
              <Link href="/coherence-function" style={{ color: 'var(--color-accent-blue)' }}>Coherence Function</Link>.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.5rem 0 0' }}>
              <strong>Corrected 2026-07-09:</strong> this box previously cited &ldquo;Session #616 found R&sup2; = 0.14&rdquo;
              as the environment-scatter refutation. Session 616 is the unrelated η/superconductivity audit and never
              measured RAR scatter; the R&sup2; = 0.14 figure is a SPARC-scale Hubble-type (morphology) effect, not an environment measurement.
              TEST-05&apos;s kill text reads &ldquo;independent of Hubble type / environment&rdquo;, so the type result rejects its type
              leg; the environment leg is null (r&sup2;&nbsp;=&nbsp;0.0001), and only the environment leg is a framework prediction. See{' '}
              <Link href="/tier-1-existing#TEST-05" style={{ color: 'var(--color-accent-blue)' }}>Tier 1: TEST-05</Link>.
              It also previously cited a CFD-viscosity sign error (dark matter predicted &ldquo;stickier&rdquo; than
              baryons, contradicted by the Bullet Cluster) as evidence against this claim&apos;s headline. That
              viscosity ansatz is a real, separately documented failure (see{' '}
              <Link href="/dark-matter-failure" style={{ color: '#f59e0b' }}>Dark Matter: The Sign Error</Link>) &mdash;
              but it assumes dark matter is a substance with a viscosity to get the sign of, which this claim&apos;s
              headline (&ldquo;not missing matter&rdquo;) does not assert. It is not evidence against the headline
              claim. The standard, stronger Bullet Cluster argument applies instead: lensing-mass peaks track the
              collisionless galaxies while the X-ray gas &mdash; most of the baryonic mass &mdash; lags behind
              (Clowe et al. 2006). Any gravity sourced by <em>local</em> baryon density must put the extra gravity
              where the baryons are; it isn&apos;t there. This is the same locality no-go as the mass-cancellation
              argument above, at cluster scale &mdash; one failure, not two.
            </p>
          </div>

          <h3 style={{ fontSize: '0.9rem', color: '#ef4444', marginBottom: '0.25rem' }}>The test — and its result</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Environment-dependent RAR (Radial Acceleration Relation) scatter: galaxies in different density environments should show
            different radial acceleration relations. Synchronism predicts this; so does standard MOND via its
            External Field Effect (Chae et al. 2020/2021) &mdash; so a detection would not discriminate the two.
            <strong> Corrected 2026-07-09:</strong> the claim that this was &ldquo;run (Session #616), R&sup2; = 0.14,
            kill criterion triggered&rdquo; conflated two different tests on two different samples (verified
            independently by the explorer track 2026-07-08 and two simulated-visitor personas 2026-07-09). The registered
            TEST-03 environment-density test on the 14,585-galaxy ALFALFA&ndash;SDSS (Arecibo Legacy Fast ALFA HI survey &times; Sloan Digital Sky Survey) sample has never actually been run.
          </p>
          <div style={{
            background: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '0.375rem',
            padding: '0.5rem 0.75rem',
            marginTop: '0.5rem',
            fontSize: '0.8rem',
            color: '#ef4444',
          }}>
            Status: <strong>Failed</strong> (unchanged) &mdash; not on the retracted R&sup2;=0.14/Session-616 claim, but
            on the SPARC fit at the archive&apos;s own knee (&Delta;BIC +8,404; the older &ldquo;no disc crosses the knee&rdquo; reason held only at the units-hybrid 0.029&middot;V&sup2;, corrected 2026-11-14) and the
            Clowe 2006 Bullet Cluster argument.
            See <Link href="/honest-assessment" style={{ color: '#ef4444' }}>honest assessment</Link> for the full failure catalog.
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <Link href="/dark-matter" style={{ fontSize: '0.85rem' }}>
              Dark matter reframed &rarr;
            </Link>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
              Source: Cosmology Arc, Sessions #1&ndash;227
            </span>
          </div>
        </div>

        {/* Footer */}
        <div style={{
          background: 'var(--color-bg-secondary)',
          borderRadius: '0.5rem',
          padding: '1rem 1.25rem',
          marginTop: '2rem',
          border: '1px solid var(--color-border)',
        }}>
          <h2 style={{ fontSize: '1rem', marginTop: 0 }}>What&apos;s not on this page — and why</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
            The three claims above are what the framework says that <em>might</em> be new.
            The largest single category of framework output is missing from this page intentionally:
          </p>
          <div style={{
            background: 'rgba(148, 163, 184, 0.08)',
            borderRadius: '0.375rem',
            padding: '0.75rem 1rem',
            marginBottom: '0.75rem',
          }}>
            <strong style={{ fontSize: '0.9rem' }}>5 Reparametrizations &mdash; and 1 former member now an executed refutation</strong>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
              Five results appeared novel at first but turned out to be equivalent to existing physics in
              different notation: Born rule (Gleason/Zurek), a&#x2080; = cH&#x2080;/(2&#x03C0;) (dimensional coincidence),
              Freeman&apos;s Law, &#x0393; = &#x03BA;&sup2;(1&minus;c) (Palma&ndash;Suominen&ndash;Ekert 1996),
              Bell-freezing c(d) (waveguide QED). These are documented on the{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link> page.
              Reparametrizations are not failures, and they are consistent with known physics by construction, so they earn no evidential credit and are not novel contributions.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.5rem 0 0' }}>
              <strong>The BTFR slope left this list on 2026-07-14</strong> &mdash; executed on real SPARC, it is
              the opposite of a reparametrization: the framework&apos;s bounded boost predicts a slope
              (n = 3.35) that genuinely <em>differs</em> from MOND&apos;s 3.81 (MOND run through the same finite-range pipeline; its asymptotic slope is exactly 4). The observed 3.75 &plusmn; 0.10 sits
              3.3&sigma; from the framework&apos;s 3.35 &plusmn; 0.07 (both uncertainties combined in quadrature from the unrounded values: 3.7527 &minus; 3.3465 = 0.406, &sigma; = 0.124, 3.27&sigma;; the rounded inputs give 0.40/0.122 = 3.28&sigma;, so both round to 3.3; a paired galaxy bootstrap, which keeps the two slopes&apos; shared sample, gives 3.6&sigma;), and the registered |&Delta;n| &gt; 0.3 criterion fired at the site&apos;s ceiling B<sub>max</sub> = 1/&Omega;<sub>m</sub>. It does not fire at the two baryon-budget ceilings, so this kill is convention-dependent (see <Link href="/tier-1-existing#TEST-09" style={{ color: 'var(--color-accent-blue)' }}>TEST-09</Link>). It is one of
              the framework&apos;s two discriminating tests, both run and both lost to MOND: 0 selected Synchronism over MOND
              (2 discriminated, both selected MOND). It is recorded as{' '}
              <Link href="/tier-1-existing#TEST-09" style={{ color: 'var(--color-accent-blue)' }}>TEST-09</Link>; the other,
              TEST-10, tests the same boost ceiling.
            </p>
            <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
              <summary style={{ cursor: 'pointer' }}>Revision note</summary>
              This paragraph used to call TEST-09 &ldquo;the framework&apos;s one genuinely discriminating test&rdquo; and to say
              the observed slope &ldquo;fired the registered kill criterion at 3.3&sigma;&rdquo;. TEST-10 also discriminated, and
              3.3&sigma; is the separation between prediction and data, not the kill margin.
            </details>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            Also absent: the <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW methodology</Link>,
            which is a process contribution; and the many failures in the{' '}
            <Link href="/honest-assessment">honest assessment</Link>.
          </p>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/test-catalog" className="btn-primary">
            Full Test Roadmap &rarr;
          </Link>
          <Link href="/honest-assessment" className="btn-secondary">
            Honest Assessment
          </Link>
          <Link href="/falsifiability" className="btn-secondary">
            Falsifiability
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/key-claims" />
      <details id="corrections-log" style={{ margin: '2rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim). Dated corrections moved here from the running text on 2026-11-08, verbatim, in page order.</summary>
        <ul style={{ paddingLeft: '1.1rem' }}>
          <li>Until 2026-10-07 this paragraph said the formula &ldquo;dissolves the hard problem&rdquo; and that free will &ldquo;emerges&rdquo;, unhedged; the target pages already called that an overclaim.</li>
          <li>Until 2026-10-22 this line read &ldquo;Theoretical: 8 approaches converge on 0.50&rdquo; under this heading, with the caveat only below it.</li>
          <li>&ldquo;14,760&rdquo; stood here until 2026-09-06; corrected to the ledger figure.</li>
          <li>Until 2026-11-07 this read &ldquo;explain all observed variance&rdquo;, an overclaim for MOND.</li>
          <li>Until 2026-10-21 this sentence said TEST-05 &ldquo;in fact met its own registered criterion&rdquo;, without the split.</li>
        </ul>
      </details>
    </>
  );
}
