'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

const failures = [
  { prediction: 'Hall Coefficient R_H vs γ', r: 'r = 0.001', session: '#102', lesson: 'Extensive ≠ intensive property' },
  { prediction: 'Magnetic Susceptibility', r: 'NONE', session: '#82', lesson: 'Spin coherence independent of phonon coherence' },
  { prediction: 'Coordination Number Z', r: 'r = 0.116', session: '#123', lesson: 'Topology ≠ coherence' },
  { prediction: 'Valence Electron Count', r: 'r = -0.161', session: '#125', lesson: 'Bonding capacity ≠ bonding quality' },
  { prediction: 'Melting Points', r: '53% error', session: 'multiple', lesson: 'Activated processes resist γ framework' },
  { prediction: 'Critical Exponents', r: 'none to compare', session: 'multiple', lesson: 'C(ρ) has no exponents; "2× off" was a category error' },
];

export default function HandlingFailure() {
  return (
    <>
      <Breadcrumbs currentPath="/handling-failure" />
      <PathNav currentPath="/handling-failure" />
      <h1>How We Handle Failure</h1>
      <ValidationBadge status="active-mrh" label="Methodology in use" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <blockquote style={{
          borderLeft: '3px solid #f59e0b',
          paddingLeft: '1rem',
          margin: '1.5rem 0',
          color: 'var(--color-text-secondary)',
          fontStyle: 'italic',
        }}>
          Documenting what doesn&apos;t work is as important as what does.
        </blockquote>
        <p>
          A well-documented failure teaches more than a vaguely confirmed success.
        </p>

        <h2>The Six That Count</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Six results count against the framework itself, and no prediction has been confirmed:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li>A galaxy&apos;s surroundings do not affect its rotation as claimed (TEST-03s).</li>
          <li>The cap on boosted gravity gives the wrong slope for galaxy mass against speed (TEST-09).</li>
          <li>The same cap is too low for dark-matter-dominated galaxies (TEST-10).</li>
          <li>The framework&apos;s own &#x03B3; = 2 fits galaxies worse than MOND, by about 2&sigma;.</li>
          <li>No &#x03B3; tested fits both galaxies and the Cassini tracking of Saturn (TEST-25).</li>
          <li>Every substrate built stays at or below the classical Bell limit, which experiments exceed. This is a construction check, not a data test.</li>
        </ul>
        <p>
          <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>The table with the evidence</Link>
          {' \u00B7 '}
          <Link href="/count-rules#count-rule" style={{ color: 'var(--color-accent-blue)' }}>how we count</Link>
        </p>

        <h2>Failures in Chemistry</h2>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-dark-border)' }}>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-text-primary)' }}>Prediction</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-text-primary)' }}>Result</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-text-primary)' }}>Session</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-text-primary)' }}>Lesson</th>
              </tr>
            </thead>
            <tbody>
              {failures.map(f => (
                <tr key={f.prediction} style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                  <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>{f.prediction}</td>
                  <td style={{ padding: '0.5rem', fontFamily: 'monospace', color: '#ef4444' }}>{f.r}</td>
                  <td style={{ padding: '0.5rem', color: 'var(--color-text-muted)' }}>{f.session}</td>
                  <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>{f.lesson}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>The Four Failure Regimes</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          Session #616&apos;s chemistry audit sorted the results into four regimes. The sorting was done with the results in
          hand, so it describes them; it did not predict them.
        </p>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <h3>Regime 0: Neutral</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              &#x03B3; is simply irrelevant. Counting properties (coordination number, valence
              electrons) don&apos;t respond to coherence. You can&apos;t predict how many neighbors
              an atom has from how well-correlated they are.
            </p>
          </div>
          <div className="card">
            <h3>Regime 1: Coherence Helps</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              P &#x221D; 1/&#x03B3;. Propagation properties (conductivity, bulk modulus, T_c).
              Some fits here are tight because &#x03B3; is built from the Debye temperature, which already sets sound speed and
              stiffness. Electrical conductivity came out with the wrong sign (r = &minus;0.414), and bulk modulus reaches
              only 0.712, or 0.37 without diamond.
            </p>
          </div>
          <div className="card">
            <h3>Regime 2: Incoherence Helps</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              P &#x221D; &#x03B3;. Response properties (piezoelectricity, thermal expansion).
              The framework assumed &ldquo;coherence always good&rdquo; &mdash; wrong.
              For piezoelectricity the direction stated in advance failed; the r = 0.940 with <em>incoherence</em> was fitted afterwards.
            </p>
          </div>
          <div className="card">
            <h3>Regime 3: Barrier-Dominated</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              P &#x221D; exp(&minus;E/kT). Activated processes (thermionic emission, melting).
              &#x03B3; is negligible compared to thermal activation energy. This is why melting
              points fail at 53%.
            </p>
          </div>
        </div>

        <h2>Failure Taxonomy: What Kind of Wrong?</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
          The regimes above classify by <em>physics mechanism</em>. But failures also differ by <em>type</em> &mdash;
          and the type matters more than the count. A{' '}
          <Link href="/glossary#reparametrization-badge" style={{ color: 'var(--color-text-secondary)' }}>
            reparametrization
          </Link>{' '}
          (&ldquo;we said something already known&rdquo;)
          is fundamentally different from a directional error (&ldquo;we predicted the wrong sign&rdquo;).
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
          Terms used below:{' '}
          <Link href="/glossary#kill-criterion" style={{ color: 'var(--color-text-muted)' }}>kill criterion</Link>
          {' · '}
          <Link href="/glossary#post-diction-descriptor-not-a-badge" style={{ color: 'var(--color-text-muted)' }}>post-diction</Link>
          {' · '}
          <Link href="/glossary#reparametrization-badge" style={{ color: 'var(--color-text-muted)' }}>reparametrization</Link>
          {' · '}
          <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-text-muted)' }}>full badge taxonomy</Link>
        </p>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-dark-border)' }}>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-text-primary)' }}>Category</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-text-primary)' }}>Count</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-text-primary)' }}>Implication</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-text-primary)' }}>Fixable?</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Refuted (the six above)</td>
                <td style={{ padding: '0.5rem', fontFamily: 'monospace' }}>6</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Count against the framework itself</td>
                <td style={{ padding: '0.5rem', color: '#ef4444' }}>No</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Process (reparametrization)</td>
                <td style={{ padding: '0.5rem', fontFamily: 'monospace' }}>~30+</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Methodology problem, not physics &mdash; &ldquo;predicted&rdquo; something already known</td>
                <td style={{ padding: '0.5rem', color: '#22c55e' }}>Yes</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>One-parameter limits</td>
                <td style={{ padding: '0.5rem', fontFamily: 'monospace' }}>a few</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Expected &mdash; one parameter can&apos;t capture crystal structure</td>
                <td style={{ padding: '0.5rem', color: '#f59e0b' }}>No (fundamental)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Directional errors</td>
                <td style={{ padding: '0.5rem', fontFamily: 'monospace' }}>2</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Fatal for those two claims &mdash; Bullet Cluster sign error, fractal bridge 0/7</td>
                <td style={{ padding: '0.5rem', color: '#ef4444' }}>No (conceptual)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Structural gaps</td>
                <td style={{ padding: '0.5rem', fontFamily: 'monospace' }}>several</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Open problems &mdash; Lorentz invariance, Born rule circularity. Bell is not here: it is one of the six</td>
                <td style={{ padding: '0.5rem', color: '#f59e0b' }}>In principle</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          The nature of the failures matters more than their count.
          The ~30 reparametrizations tell us the <em>research process</em> needs better literature checking, not that the physics is wrong.
          The one-parameter limits show <em>where</em> C(&#961;) breaks down.
          The 2 directional errors rule out two specific claims; the six at the top are what counts against the framework.
          The structural gaps are shared with most interpretations of quantum mechanics (Born rule circularity)
          or are open problems in quantum gravity (Lorentz invariance from discrete substrates).
        </p>

        <h2>The Anomalous Results</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Some results are more interesting than either success or failure:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>Piezoelectricity d&#x2083;&#x2083;</strong>: r = 0.940 with incoherence, the opposite of what was predicted.</li>
          <li><strong>Magnetic Anisotropy (RE)</strong>: r = &minus;0.434 &mdash; negative correlation. More coherence, less anisotropy.</li>
          <li><strong>Channel independence</strong>: &#x03B3;_phonon vs &#x03B3;_optical (r = 0.158), &#x03B3;_phonon vs &#x03B3;_spin (NONE). Different coherence channels are independent.</li>
        </ul>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/research-philosophy" className="btn-primary">
            Research Philosophy
          </Link>
          <Link href="/chemistry-limitations" className="btn-secondary">
            Chemistry Limitations
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/handling-failure" />
    </>
  );
}
