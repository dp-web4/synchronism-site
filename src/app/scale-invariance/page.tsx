'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

const scales = [
  { name: 'Planck', size: '10⁻³⁵ m', gamma: '~2', regime: 'Quantum', color: '#38bdf8' },
  { name: 'Subatomic', size: '10⁻¹⁵ m', gamma: '~2', regime: 'Quantum', color: '#38bdf8' },
  { name: 'Atomic', size: '10⁻¹⁰ m', gamma: '1.5-2', regime: 'Quantum', color: '#38bdf8' },
  { name: 'Molecular', size: '10⁻⁹ m', gamma: '0.5-1.5', regime: 'Boundary', color: '#8b5cf6' },
  { name: 'Cellular', size: '10⁻⁵ m', gamma: '~0.1', regime: 'Classical', color: '#22c55e' },
  { name: 'Human', size: '10⁰ m', gamma: '~10⁻¹²', regime: 'Classical', color: '#22c55e' },
  { name: 'Planetary', size: '10⁷ m', gamma: '~10⁻²⁰', regime: 'Classical', color: '#22c55e' },
  { name: 'Stellar', size: '10⁹ m', gamma: '2 (N_corr=1)', regime: 'Special', color: '#f59e0b' },
  { name: 'Galactic', size: '10²¹ m', gamma: '2 (N_corr=1)', regime: 'Special', color: '#f59e0b' },
  { name: 'Cosmic', size: '10²⁶ m', gamma: '2 (N_corr=1)', regime: 'Macro-quantum?', color: '#f59e0b' },
];

export default function ScaleInvariance() {
  return (
    <>
      <Breadcrumbs currentPath="/scale-invariance" />
      <h1>Scale Invariance</h1>
      <ValidationBadge status="failed" label="Refuted as a Unification — One Switch Saturates Within ~2 Decades (archive S633)" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Synchronism claims that &#x03B3; = 2/&#x221A;N<sub>corr</sub> applies at every scale from
          Planck length (10<sup>&minus;35</sup> m) to the observable universe (10<sup>26</sup> m) &mdash;
          80 orders of magnitude.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.28)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
          <strong style={{ color: '#ef4444' }}>What became of the claim (badge corrected 2026-09-11 from &ldquo;speculative&rdquo;
          to match the research ledger).</strong> As a <em>unification</em> it is refuted, structurally: tanh(&#x03B3; ln(1 + x))
          does its whole switch within one to two decades of x (C from 0.1 to 0.9 spans 1.3 decades at &#x03B3; = 2, 1.9 at
          &#x03B3; = 0.49), so no single switch acts across 80 decades. Every scale needs its own &#x03C1;<sub>crit</sub>, and
          then the equation is a template re-fitted per scale, not one law. Separately, &#x03B3; is not one number either:
          galaxies select 0.49, the registration said 2, the BCS ladder puts superconductors near 6&times;10<sup>&minus;4</sup>,
          each from an N<sub>corr</sub> defined a different way. What the page below still shows is the <em>notation</em>{' '}
          written at each scale, which is real, and what it does not show is a result.
        </p>

        <h2>&#x03B3; Across Scales</h2>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          margin: '1.5rem 0',
        }}>
          {scales.map(scale => (
            <div
              key={scale.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.75rem 1rem',
                background: 'var(--color-dark-surface)',
                borderRadius: '8px',
                borderLeft: `3px solid ${scale.color}`,
              }}
            >
              <span style={{ width: '80px', fontWeight: 600, fontSize: '0.85rem' }}>{scale.name}</span>
              <span style={{ width: '80px', color: 'var(--color-text-muted)', fontSize: '0.8rem', fontFamily: 'monospace' }}>{scale.size}</span>
              <span style={{ width: '120px', color: scale.color, fontFamily: 'serif', fontStyle: 'italic', fontSize: '0.9rem' }}>&#x03B3; {scale.gamma}</span>
              <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>{scale.regime}</span>
            </div>
          ))}
        </div>

        <h2>The Interesting Part: Stars Have &#x03B3; = 2</h2>
        <p>
          Stars in a galaxy are uncorrelated classical particles (each star moves independently,
          N<sub>corr</sub> = 1). So &#x03B3; = 2. This is the same &#x03B3; as a single electron.
        </p>
        <p>
          This doesn&apos;t mean galaxies are quantum. It means the <em>statistical structure</em> of
          a galaxy (individual particles in a potential) resembles the statistical structure of
          quantum systems. Whether this is deep or coincidental is an open question.
        </p>

        <h2>The Navier-Stokes Claim Across Scales</h2>
        <p>
          <strong>Refuted at its base.</strong> The framework claimed that one set of fluid equations (Navier-Stokes) appears at every scale,
          starting from the Planck grid. The grid rule it starts from is diffusion, with no inertia, so it is not a fluid
          (<Link href="/fundamentals#navier-stokes" style={{ color: 'var(--color-accent-blue)' }}>why</Link>). Naming a
          &ldquo;density&rdquo; and a &ldquo;pressure&rdquo; for neurons or societies is an analogy, and nothing has been derived from it.
        </p>
        <p>
          One row of the old table is real, and it is not this framework&apos;s: the Schr&ouml;dinger equation can be rewritten as a
          frictionless fluid with an extra &ldquo;quantum pressure&rdquo; (Madelung, 1927). That is standard quantum mechanics.
        </p>

        <h2>Honest Limitation</h2>
        <div className="card" style={{ marginTop: '1rem' }}>
          <ValidationBadge status="failed" label="Cosmology Arc Verdict: Negative" />
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            The fractal coherence bridge hypothesis &mdash; that C(&#x03C1;) explains WHY scale hierarchy
            boundaries exist &mdash; was tested in 36 tests. Result: C(&#x03C1;) is a <em>classification
            tool</em> (what regime is this?), not an <em>explanation</em> (why this boundary here?).
            The tanh form is generic (Landau theory), and decoherence governs the quantum-classical
            boundary, which C(&#x03C1;) has no parameter for.
          </p>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/mrh" className="btn-primary">
            Next: Markov Relevancy Horizon &rarr;
          </Link>
          <Link href="/scale-navigator" className="btn-secondary">
            Interactive Scale Navigator
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/scale-invariance" />
    </>
  );
}
