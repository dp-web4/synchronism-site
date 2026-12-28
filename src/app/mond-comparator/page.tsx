'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import { GAMMA2_VERDICT_SHORT } from '@/lib/ledger';

export default function MondComparator() {
  return (
    <>
      <Breadcrumbs currentPath="/mond-comparator" />
      <h1>MOND-Synchronism Comparator</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <div style={{ borderLeft: '3px solid #ef4444', background: 'rgba(239,68,68,0.06)', padding: '0.75rem 1rem', borderRadius: '0.375rem', marginBottom: '1.25rem', fontSize: '0.92rem' }}>
          <strong>Short answer: where the two can be compared, they are the same thing.</strong> At its best-fit
          &gamma;&nbsp;&asymp;&nbsp;&frac12;, Synchronism&apos;s coherence function <em>is</em> MOND&apos;s simple
          interpolating function, exactly (C&nbsp;=&nbsp;x/(x+2)&nbsp;=&nbsp;&mu;<sub>simple</sub>(x/2)). Every place the
          framework differs from MOND (the density keying, the bounded boost, &gamma;&nbsp;=&nbsp;2) has been tested and
          lost, or cannot be tested with current data. The open question is whether any version of the framework
          differs from MOND and survives. None is known.{' '}
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            (Until 2026-09-22 this page showed a comparison written in February 2026, before the audit. It called
            a&#x2080;&nbsp;=&nbsp;cH&#x2080;/(2&#x03C0;) &ldquo;derived from first principles&rdquo; and the &gamma;&nbsp;=&nbsp;2
            fit &ldquo;comparable&rdquo;. Both were wrong; the rows below are corrected.)
          </span>
        </div>

        <h2>The Acceleration Scale a&#x2080;</h2>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card" style={{ borderTop: '3px solid #f59e0b' }}>
            <h3>MOND (Milgrom 1983)</h3>
            <p style={{ fontFamily: 'monospace', color: '#f59e0b', margin: '0.5rem 0' }}>
              a&#x2080; &#x2248; 1.2 &times; 10&#x207B;&#xB9;&#x2070; m/s&sup2;
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>Status:</strong> Empirical constant, fitted to data. Milgrom noted in 1983 that a&#x2080; is close to cH&#x2080;
              (the prefactor varies by author).
            </p>
          </div>
          <div className="card" style={{ borderTop: '3px solid var(--color-accent-violet)' }}>
            <h3>Synchronism</h3>
            <p style={{ fontFamily: 'monospace', color: 'var(--color-accent-violet)', margin: '0.5rem 0' }}>
              a&#x2080; = cH&#x2080;/(2&#x03C0;) &asymp; 1.04 &times; 10&#x207B;&#xB9;&#x2070; m/s&sup2;
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>Status: Reparametrization.</strong> This is the same numerical coincidence Milgrom noted
              (1/2&#x03C0; = 0.159 vs 1/6 = 0.167), not a derivation. The Hubble-sphere calculation the archive
              describes gives cH&#x2080;/2, not cH&#x2080;/2&#x03C0;. It is 13% below the observed 1.2.
              See <Link href="/mond-unification">Relation to MOND</Link>.
            </p>
          </div>
        </div>

        <h2>Head-to-Head Comparison</h2>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-dark-border)' }}>
                <th style={{ textAlign: 'left', padding: '0.5rem' }}>Feature</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: '#f59e0b' }}>MOND</th>
                <th style={{ textAlign: 'left', padding: '0.5rem', color: 'var(--color-accent-violet)' }}>Synchronism (current status)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['a₀ origin', 'Empirical fit', 'Same coincidence restated (Reparametrization)'],
                ['Galaxy rotation curves (RAR)', 'Good fit', `Free γ lands on 0.489 ≈ ½, i.e. MOND's simple μ (Reparametrization). The framework's own γ = 2 is ${GAMMA2_VERDICT_SHORT}`],
                ['Stated variable', 'Acceleration', 'Local density ρ, but every quantitative galaxy fit used acceleration. Keyed on density, the best fit keeps only a weak response (γ → 0.046, boost ∝ ρ^−0.10, knee below every disc; that response is g_bar’s: at fixed g_bar, density adds nothing, partial slope +0.003, 95% CI −0.022 to +0.027) and loses by ΔBIC +2843'],
                ['Boost at low acceleration', 'Unbounded', 'Capped at 1/Ω_m = 3.17 in one reading. Excluded by the SPARC BTFR slope for caps ≲ 5.3 (Failed; the headline kill depends on the cap convention)'],
                ['RAR environment dependence', 'Via the external field effect', 'Predicted density dependence not seen: r² claimed more than 20%; would fail below 0.09; measured 0.0001 (Failed)'],
                ['Solar System (Cassini)', 'In modified-gravity MOND (AQUAL, QUMOND), simple μ and McGaugh\'s RAR function are both excluded; modified-inertia MOND is not covered by this test. On the footing calibrated against the published analyses (2026-11-28), MOND\'s RAR fit is at 13σ with bulge-dominated galaxies kept; with them removed, the sharper member δ = 3 passes at 1.3σ for a small SPARC cost, and Desmond, Hees & Famaey find 1.9σ with extra M/L freedom', 'At the SPARC-preferred γ it is simple μ, so it is excluded too (13.8σ fiducial on the same footing). Without bulges and with M/L free it is still at 5–7σ for γ = 2 and 4–5.5σ for γ = 3 (galaxy-level vs point-level errors), and no disc M/L up to six times stellar buys a pass (2026-11-30). It passes only at its γ → ∞ limit, μ = tanh, where γ has dropped out: the compander has no sharp-transition member inside its own γ range (Failed, inherited from MOND)'],
                ['Wide binaries', 'Disputed in the literature', 'Density-keyed ratio identically null (γ_g ≡ 1) and that branch already loses on SPARC; the acceleration-keyed reading inherits MOND\'s outcome (Self-Eliminating-or-Tie)'],
                ['Cosmology', 'Needs extra ingredients for the CMB', 'The dark-energy sector is ΛCDM at its best fit, and it needs cold dark matter put in by hand (checked 2026-09-22)'],
                ['Relativistic extension', 'TeVeS, AeST', 'None for the galaxy law. A separate model in the archive (inflow gravity: flat space plus a scalar) matches GR for static fields but predicts scalar gravitational waves, which is refuted (Failed)'],
                ['Chemistry / quantum', 'Not addressed', 'The chemistry γ ≈ 1 band (boundary reading retracted) mostly restates the Debye model; the Intent field equals |ψ|² wherever tested (Reparametrization)'],
                ['Freeman\'s Law', 'Σ₀ = a₀/(2πG)', 'The same relation, relabelled through ρ_crit (Reparametrization)'],
              ].map(([feature, mond, sync]) => (
                <tr key={feature} style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                  <td style={{ padding: '0.5rem', color: 'var(--color-text-primary)', fontWeight: 500 }}>{feature}</td>
                  <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>{mond}</td>
                  <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>{sync}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Is There Still a Discriminator?</h2>
        <div className="card card-highlight" style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            This page used to call wide-binary density dependence (TEST-02) &ldquo;the decisive discriminator&rdquo;. It
            isn&apos;t. The density-keyed ratio is exactly 1, so no survey can see it, and the acceleration-keyed reading is MOND.
            The framework&apos;s two genuinely non-MOND features were the density keying and the bounded boost. The
            density keying fails on data (the environment test, and the locality argument on{' '}
            <Link href="/key-claims">Key Claims</Link>). The bounded boost fails the BTFR slope for caps
            &#8818; 5.3. <strong>Open question:</strong> is there a version of C that differs from MOND anywhere data can reach
            and hasn&apos;t lost? If you can construct one, that is the most useful thing a reader could bring to this
            project. The scorecard is on <Link href="/honest-assessment">Honest Assessment</Link>.
          </p>
        </div>
      </section>

      <RelatedConcepts currentPath="/mond-comparator" />
    </>
  );
}
