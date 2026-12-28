'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { TEST04A_SIGMA_SENTENCE } from '@/lib/ledger';

export default function CosmologyPredictions() {
  return (
    <>
      <Breadcrumbs currentPath="/cosmology-predictions" />
      <h1>Cosmology Predictions</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          <strong>Nothing on this page can still select this framework.</strong> Five cosmology and survey predictions were made. One was run on a
          substitute sample and failed, one is too weak to decide anything, one was withdrawn, one was never a test, and one can only
          inform MOND. The dark-energy sector has its own page: <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy &amp; DESI</Link>.
        </p>
        <div style={{ overflowX: 'auto', margin: '1.5rem 0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-dark-border)', textAlign: 'left', color: 'var(--color-text-secondary)' }}>
                <th style={{ padding: '0.6rem' }}>Prediction</th>
                <th style={{ padding: '0.6rem' }}>Status</th>
                <th style={{ padding: '0.6rem' }}>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><a href="#test-04a" style={{ color: 'var(--color-accent-blue)' }}>TEST-04a</a>: galaxies cluster more slowly than &Lambda;CDM says (DESI)</td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><ValidationBadge status="untested" label="underpowered as registered; not counted" /></td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}>The data sit past the failure threshold by only ~0.9&sigma;, against a demand of 3&sigma;, and the mechanism was withdrawn.</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><a href="#rar-environment" style={{ color: 'var(--color-accent-blue)' }}>TEST-03 / TEST-05</a>: scatter in galaxy rotation depends on surroundings</td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><ValidationBadge status="failed" label="on the substitute run, TEST-03s; the registered ALFALFA&ndash;SDSS run was never done" /></td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}>141 SPARC galaxies, r&sup2;: claimed more than 20%; would fail below 0.09; measured 0.0001.</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><Link href="/bao-coherence-modulation" style={{ color: 'var(--color-accent-blue)' }}>TEST-04</Link>: the BAO ruler changes length with density</td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', border: '1px dashed var(--color-dark-border)', borderRadius: '0.25rem', padding: '0.1rem 0.45rem' }}>Withdrawn, no badge</span></td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}>The framework&apos;s own forecast says it does not, and nothing derived the size. Never run.</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}>Gravitational-wave mergers track dark-matter halo mass (no test number)</td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', border: '1px dashed var(--color-dark-border)', borderRadius: '0.25rem', padding: '0.1rem 0.45rem' }}>Closed, no badge</span></td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}>Never a test: merger rates depend on halo mass in ordinary astrophysics, so finding the correlation would show nothing. The registered gravitational-wave test is <Link href="/tier-3-major#TEST-15" style={{ color: 'var(--color-accent-blue)' }}>TEST-15</Link>, and <a href="#gw-speed" style={{ color: 'var(--color-accent-blue)' }}>others have already answered it</a>.</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><Link href="/wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>TEST-02</Link>: widely separated star pairs (Gaia)</td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}><ValidationBadge status="untested" label="can only inform MOND" /></td>
                <td style={{ padding: '0.6rem', verticalAlign: 'top' }}>The density version predicts no signal and is excluded by other data; the acceleration version predicts MOND&apos;s.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="test-04a" style={{ scrollMarginTop: '5rem' }}>TEST-04a: the growth rate in DESI</h2>
        <p>{TEST04A_SIGMA_SENTENCE}</p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>Predicted:</strong> f&sigma;&#8328;(z = 0.51) &asymp; 0.418, 12% below &Lambda;CDM, with &sigma;&#8328; &asymp; 0.76.</li>
          <li><strong>Measured</strong> (DESI DR1 full-shape, arXiv:2411.12021, posted November 2024): the LRG1 bin is 1.09 (+0.12/&minus;0.14) times the
            fiducial 0.4733 (Table 9), so f&sigma;&#8328; = 0.516 (+0.057/&minus;0.066). &sigma;&#8328; = 0.841 &plusmn; 0.034.</li>
          <li><strong>Post-hoc.</strong> The prediction was committed in December 2025, a year after those data, and its &sigma;&#8328; was
            set to match weak-lensing surveys, so the &sigma;&#8328; miss does not test the framework.</li>
          <li><strong>No suppression is seen,</strong> and the mechanism that predicted it was withdrawn in August 2026.</li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <strong>Is the test overdue?</strong> No. Its next data are the DESI DR2 <em>full-shape</em> parameter papers (expected about spring 2027). The DR2
          results already out (arXiv:2503.14738, March 2025) are BAO: they measure expansion, not growth, and cannot decide
          an f&sigma;&#8328; criterion. Full record:{' '}
          <Link href="/tier-1-existing#TEST-04a" style={{ color: 'var(--color-accent-blue)' }}>Tier 1, TEST-04a</Link>.
        </p>

        <h2 id="rar-environment" style={{ scrollMarginTop: '5rem' }}>TEST-03 / TEST-05: does the neighbourhood matter?</h2>
        <p>
          The framework said a galaxy&apos;s surroundings should explain more than 20% of the scatter in the radial acceleration relation. Run on 141
          SPARC galaxies against measured ambient density, the answer is none: r&sup2; = 0.0001 (p = 0.89). The larger ALFALFA&ndash;SDSS
          test as registered was never run. An older figure, R&sup2; = 0.14, is a galaxy-type effect, not an environment
          one. Details: <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>Tier 1, TEST-03</Link>.
        </p>

        <h2 id="gw-speed" style={{ scrollMarginTop: '5rem' }}>Gravitational waves: a constraint, not a prediction</h2>
        <p>
          The merger GW170817 showed that gravitational waves and light arrive together to about one part in 10<sup>15</sup>. This framework has no
          working covariant form and no rule for the speed of either, so it has not passed that test; it has not taken it. Boran, Desai, Kahya &amp;
          Woodard (2018, Phys. Rev. D 97, 041501) used the same event to rule out theories without dark matter in which only light and ordinary
          matter feel the boosted gravity. Any completion of this framework has to avoid that.
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/honest-assessment" className="btn-primary">
            Full Honest Assessment →
          </Link>
          <Link href="/tier-1-existing" className="btn-secondary">
            Tier 1: Existing Data →
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/cosmology-predictions" />
    </>
  );
}
