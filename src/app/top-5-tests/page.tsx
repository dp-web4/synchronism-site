'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function Top5Tests() {
  return (
    <>
      <Breadcrumbs currentPath="/top-5-tests" />
      <PathNav currentPath="/top-5-tests" />
      <h1>Decisive Tests: Status</h1>
      <ValidationBadge status="audited-negative" label="0 active discriminating tests" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          In May 2026 this page ranked the five tests most likely to tell Synchronism apart from existing physics.{' '}
          <strong>The list is now empty.</strong> Every test on it closed, was withdrawn, or turned out to have no result
          that could favour the framework. Two tests elsewhere in the registry could have favoured it, TEST-09 and TEST-10.
          Both ran, and both went against it.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Current status is on <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>. All 26 tests are on the{' '}
          <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>Test Roadmap</Link>.
        </p>

        <h2>Where each one went</h2>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', fontSize: '0.9rem', borderCollapse: 'collapse', color: 'var(--color-text-secondary)' }}>
            <thead>
              <tr style={{ textAlign: 'left' }}><th style={{ padding: '0.4rem 0.75rem 0.4rem 0', width: '38%' }}>Test</th><th style={{ padding: '0.4rem 0' }}>What happened</th></tr>
            </thead>
            <tbody>
              <tr style={{ borderTop: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem 0.75rem 0.5rem 0', verticalAlign: 'top' }}><Link href="/tier-1-existing#TEST-02" style={{ color: 'var(--color-accent-blue)' }}>TEST-02</Link><br />Wide binary stars</td>
                <td style={{ padding: '0.5rem 0', verticalAlign: 'top' }}>Closed. The density version predicts no effect at all and the acceleration version is MOND, so no result could favour the framework.</td>
              </tr>
              <tr style={{ borderTop: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem 0.75rem 0.5rem 0', verticalAlign: 'top' }}><Link href="/tier-1-existing#TEST-04" style={{ color: 'var(--color-accent-blue)' }}>TEST-04</Link><br />BAO modulation</td>
                <td style={{ padding: '0.5rem 0', verticalAlign: 'top' }}>Withdrawn. The framework&apos;s own forecast contradicted it.</td>
              </tr>
              <tr style={{ borderTop: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem 0.75rem 0.5rem 0', verticalAlign: 'top' }}><Link href="/tier-1-existing#TEST-04a" style={{ color: 'var(--color-accent-blue)' }}>TEST-04a</Link><br />Suppressed growth of structure (DESI)</td>
                <td style={{ padding: '0.5rem 0', verticalAlign: 'top' }}>Underpowered as registered, and not counted. The predicted value has lost its mechanism.</td>
              </tr>
              <tr style={{ borderTop: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem 0.75rem 0.5rem 0', verticalAlign: 'top' }}><Link href="/tier-1-existing#TEST-07" style={{ color: 'var(--color-accent-blue)' }}>TEST-07</Link><br />Cosmic interference at about 500 Mpc</td>
                <td style={{ padding: '0.5rem 0', verticalAlign: 'top' }}>Speculative. The scale was never derived; the one derivation failed on its units.</td>
              </tr>
              <tr style={{ borderTop: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem 0.75rem 0.5rem 0', verticalAlign: 'top' }}><Link href="/tier-2-pilots#TEST-11" style={{ color: 'var(--color-accent-blue)' }}>TEST-11</Link><br />EEG during anaesthesia</td>
                <td style={{ padding: '0.5rem 0', verticalAlign: 'top' }}>Cannot be scored. Two quantities in its equation have no definition.</td>
              </tr>
              <tr style={{ borderTop: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.5rem 0.75rem 0.5rem 0', verticalAlign: 'top' }}><Link href="/tier-3-major#TEST-15" style={{ color: 'var(--color-accent-blue)' }}>TEST-15</Link><br />Gravitational-wave speed and dark matter</td>
                <td style={{ padding: '0.5rem 0', verticalAlign: 'top' }}>GW170817 sets a tight bound. The framework has not passed that test; it has not taken it, because it has no gravitational-wave equation.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="test-26">Proposed since: TEST-26</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          TEST-26 would compare the framework&apos;s dark-energy equation with DESI&apos;s third data release, expected around
          2027&ndash;2028. It is drafted but not registered; adopting it is the project lead&apos;s decision.
        </p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>What would refute it:</strong> DESI excluding a cosmological constant in the thawing or crossing direction. That would refute &Lambda;CDM, the standard model of cosmology, just as much.</li>
          <li><strong>What would favour it:</strong> a small region of results that a simpler model (constant-w Cardassian) allows too.</li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          So it can test the framework but not single it out. Two fully worked-out versions of the equation have already been
          fitted to current data, and both lose badly. Details are on{' '}
          <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy &amp; DESI</Link> and{' '}
          <Link href="/tier-1-existing#TEST-26" style={{ color: 'var(--color-accent-blue)' }}>Tier 1: TEST-26</Link>.
        </p>

        <h2>What would refill the list</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          A test belongs here if the framework gives a number, worked out from its own equations, that differs from what
          MOND and &Lambda;CDM give. No test that was ranked here met both conditions. If you can see one that would, the{' '}
          <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>researcher page</Link> says what is still open.
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/publication-roadmap" className="btn-primary">
            Publication Roadmap &rarr;
          </Link>
          <Link href="/test-catalog" className="btn-secondary">
            Full Catalog
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/top-5-tests" />
    </>
  );
}
