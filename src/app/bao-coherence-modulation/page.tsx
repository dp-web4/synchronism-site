'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';

export default function BaoCoherenceModulation() {
  return (
    <>
      <Breadcrumbs currentPath="/bao-coherence-modulation" />
      <h1>BAO Coherence Modulation (TEST-04) — Withdrawn</h1>
      <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', border: '1px dashed var(--color-dark-border)', borderRadius: '0.25rem', padding: '0.1rem 0.45rem' }}>Withdrawn 2026-05-04, an operational state, not a badge: it was never run against data</span>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <div style={{
          background: 'rgba(239, 68, 68, 0.10)',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          borderRadius: '0.5rem',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
        }}>
          <h3 style={{ color: '#ef4444', marginBottom: '0.5rem', marginTop: 0 }}>TEST-04 Withdrawn (2026-05-04)</h3>
          <p style={{ color: 'var(--color-text-secondary)', margin: '0 0 0.75rem' }}>
            Three converging failures make this test indefensible as stated:
          </p>
          <ol style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.5rem', margin: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Contradicted by Session 107:</strong> The framework&apos;s own DESI forecast (Session 107,
              Dec 2025) explicitly states BAO matches &Lambda;CDM at 0.0% in all five DESI redshift bins.
              The sound horizon is set at z&nbsp;&#x223C;&nbsp;1100 when C&nbsp;&#x2248;&nbsp;1 everywhere &mdash; no
              modification is possible. &ldquo;BAO perfectly consistent with &Lambda;CDM&rdquo; is one of the
              framework&apos;s own predicted smoking-gun signatures.
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>No session-level derivation:</strong> The 10<sup>&minus;4</sup> number appears only in
              two compilation documents that drifted from the underlying sessions. No session derives it.
              The stated physical basis (&ldquo;BAO forms at recombination when &rho;/&rho;<sub>crit</sub> transitions
              rapidly&rdquo;) is contradicted by Session 225 and 204, which show C&nbsp;=&nbsp;0.9995 at recombination
              &mdash; essentially saturated, not transitioning.
            </li>
            <li>
              <strong>Buried under standard physics:</strong> Environment-dependent BAO shifts are an
              active subfield of standard cosmology. Achitouv et al. (2018) found ~6&times;10<sup>&minus;2</sup>{' '}
              shifts in SDSS &mdash; 600&times; larger than the proposed Synchronism signal. The kill criterion
              (10<sup>&minus;5</sup>) is 300&times; below DESI Y3&apos;s best precision (~0.3%).
            </li>
          </ol>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.75rem', marginBottom: 0 }}>
            It was replaced by <strong>TEST-04a</strong> (DESI growth rate), which is underpowered as registered and whose mechanism has since been
            withdrawn too. See <Link href="/tier-1-existing#TEST-04a" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link>.
          </p>
        </div>

        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>What was predicted, for the record:</strong> that the peak position of baryon acoustic oscillations (BAO, the
          ~150&nbsp;Mpc spacing sound waves left in the galaxy distribution) differs by about 10<sup>&minus;4</sup> between dense and empty
          regions. Nothing derived the number, and this site&apos;s own two pages gave it opposite signs. The full text is in
          the <a href="https://github.com/dp-web4/synchronism-site/commits/main/src/app/bao-coherence-modulation/page.tsx" style={{ color: 'var(--color-accent-blue)' }}>page history</a>.
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/tier-1-existing" className="btn-secondary">
            &larr; All Tier-1 Tests
          </Link>
          <Link href="/cosmic-interference" className="btn-secondary">
            TEST-07: Cosmic Interference
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/bao-coherence-modulation" />
    </>
  );
}
