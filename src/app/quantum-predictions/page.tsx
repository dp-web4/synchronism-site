'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function QuantumPredictions() {
  return (
    <>
      <Breadcrumbs currentPath="/quantum-predictions" />
      <PathNav currentPath="/quantum-predictions" />
      <h1>Quantum Predictions</h1>
      <ValidationBadge status="untested" label="2 formulas restate known physics; 6 protocols: 1 run, 1 closed without running, 4 never run" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          The quantum arc (Sessions #228-237) wrote down two formulas and compared them with published papers. Both are
          standard physics in new notation, and neither paper tests this framework. Six further protocols (Sessions
          #368-370) were proposed: one was run, one was closed without running, four were never run.
        </p>

        <blockquote style={{
          borderLeft: '3px solid var(--color-accent-violet)',
          paddingLeft: '1rem',
          margin: '1.5rem 0',
          color: 'var(--color-text-secondary)',
          fontStyle: 'italic',
        }}>
          Every prediction is meant to have a kill criterion: if the data says no, the theory dies on that point.
          Measured 2026-09-18, 2 of the 26 listed criteria are specific enough to do that.
        </blockquote>

        <h2>Two formulas compared with published papers</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          The formulas date from January 2026 and the papers from 2024&ndash;2025, so nothing here was predicted in advance.
          The adjustable numbers (&#x03BA;, c) were set after seeing the data. Standard open-quantum-systems theory
          (Breuer &amp; Petruccione 2002) already covers correlated noise.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <div className="card" style={{ borderLeft: '3px solid #f59e0b' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ color: '#f59e0b', margin: 0 }}>Shared-Environment Decoherence Protection</h3>
              <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: '1rem', background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>Reparametrization (standard open-systems result)</span>
            </div>
            <div className="equation" style={{ margin: '0.75rem 0 0.25rem', fontSize: '0.95rem' }}>
              &#x0393; = &#x03BA;&sup2;(1 &minus; c)
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textAlign: 'center', marginBottom: '0.75rem' }}>
              Decoherence rate, where c = environmental noise correlation. Here &#x03BA; is a system&ndash;bath coupling
              strength, not the &gamma; used elsewhere on this site.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
              For two qubits dephased by the same noise, this holds for the states |01&#x27E9; &plusmn; |10&#x27E9;, which respond to the
              <em> difference</em> of the two noises. The other two Bell states, |00&#x27E9; &plusmn; |11&#x27E9;, respond to the sum and
              go as &#x03BA;&sup2;(1 + c): shared noise makes them decohere <em>faster</em>, twice as fast at c = 1.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              <strong>The papers cited for it do not test it.</strong> Salhov et al. (PRL 132, 223601, 2024; arXiv:2312.02267) measured one
              nitrogen-vacancy spin, not an entangled pair. Their correlated noises are the amplitude errors of two control fields, and they
              report c &asymp; 1. The &ldquo;c &asymp; 0.90&rdquo; this site used to quote is not in the paper: it is the formula solved backwards
              from the tenfold improvement (c = 1 &minus; 1/10). Hall et al. (arXiv:2405.14685) is a theory paper on two coupled quantum dots
              sharing a phonon bath. It finds less dephasing at particular distances, and it has no measurement in it.
            </p>
            <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.85rem' }}>
              <strong>Prior art:</strong> Correlated-noise protection of entanglement is well-established in
              open quantum systems theory (Viola, Knill &amp; Lloyd 1999; Breuer &amp; Petruccione 2002).
              Collective dephasing and decoherence-free subspaces are the standard theory of exactly this effect (Zanardi &amp;
              Rasetti 1997, PRL 79, 3306; Lidar, Chuang &amp; Whaley 1998, PRL 81, 2594), so this card restates that result.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Kill criterion:</strong> If T&#x2082; does not scale as 1/(1&minus;c) across controlled
              noise correlations, the model fails. Source: Session #232.
            </p>
          </div>

          <div className="card" style={{ borderLeft: '3px solid #f59e0b' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ color: '#f59e0b', margin: 0 }}>Bell Nonlocality Freezing &amp; Revival</h3>
              <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: '1rem', background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>Reparametrization (standing-wave form taken from the literature)</span>
            </div>
            <div className="equation" style={{ margin: '0.75rem 0 0.25rem', fontSize: '0.95rem' }}>
              |S(t)| = S&#x2098;&#x2090;&#x2093; &times; e^(&minus;&#x0393;t), &emsp; c(d) = cos&sup2;(&pi;d/&lambda;&#x2080;)
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', textAlign: 'center', marginBottom: '0.75rem' }}>
              Bell violation decay with distance-dependent noise correlation
            </p>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
              CHSH Bell violation decays exponentially but revives at specific distances
              determined by environmental geometry. <strong>arXiv 2508.07046</strong> (&ldquo;Geometry-Controlled
              Freezing and Revival of Bell Nonlocality&rdquo;) matches this pattern directly. The oscillatory
              revival at distance nodes is confirmed by multiple sources.
            </p>
            <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.85rem' }}>
              <strong>Prior art:</strong> Non-monotonic Bell violation behavior in structured environments
              is predicted by standard quantum optics. The cos&sup2;(&pi;d/&lambda;&#x2080;) form is a
              standard standing-wave correlation function. Whether &lambda;&#x2080; is predicted from first
              principles or fitted post-hoc is the key question for evaluating novelty. Session #235 answers it: &lambda;&#x2080;
              is &ldquo;the characteristic wavelength of the environmental bath (phonons, photons, etc.)&rdquo;, an input
              taken from each platform, not a number the framework derives. So read this card as a standard-optics
              pattern with a platform input, not a prediction.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Kill criterion:</strong> If Bell violation decay is monotonic (no revival at distance
              nodes), the geometric correlation model fails. Source: Sessions #235-237.
            </p>
          </div>
        </div>

        <h2>The six protocols: one run, one closed, four never run</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Designed in Sessions #368&ndash;370. The two that could use existing data are both astrophysics, not quantum tests. This page&apos;s own
          rule was that if those two gave nothing, the four that need money are not worth funding. They gave nothing.
        </p>
        <div style={{ overflowX: 'auto', marginBottom: '1.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            <thead><tr style={{ textAlign: 'left', borderBottom: '2px solid var(--color-dark-border)' }}><th style={{ padding: '0.5rem' }}>Protocol</th><th style={{ padding: '0.5rem' }}>What happened</th></tr></thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>1. EEG phase locking under anesthesia</td><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>Never run. No rule turns an EEG reading into the equation&apos;s C.</td></tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>2. Wide binary stars (<Link href="/tier-1-existing#TEST-02" style={{ color: 'var(--color-accent-blue)' }}>TEST-02</Link>)</td><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>Closed without our running it: no Gaia result can select this framework. The density version predicts no signal, and the acceleration version predicts MOND&apos;s.</td></tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>3. SPARC galaxies and their surroundings (<Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>TEST-03s</Link>)</td><td style={{ padding: '0.5rem', verticalAlign: 'top' }}><strong>Run 2026-07-14; it failed.</strong> r&sup2; = 0.0001 where more than 20% was predicted.</td></tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>4. Circadian changes in neural coherence</td><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>Never run. Same missing rule as 1.</td></tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>5. Coherence in minimal synthetic cells</td><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>Never run. The &gamma; &asymp; 1 boundary it looks for has been retracted (<Link href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>why</Link>).</td></tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>6. Qubit coherence times across platforms</td><td style={{ padding: '0.5rem', verticalAlign: 'top' }}>Never run. The idea has no decoherence rate in it, so there is no number to compare.</td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          The protocols as designed, with their failure conditions and costs, are in{' '}
          <a href="https://github.com/dp-web4/Synchronism/tree/main/Research" style={{ color: 'var(--color-accent-blue)' }}>the research archive</a> (Sessions #368&ndash;370).
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/test-catalog" className="btn-primary">
            Full Test Roadmap &rarr;
          </Link>
          <Link href="/measurement-without-observers" className="btn-secondary">
            Back: Measurement Without Observers
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/quantum-predictions" />
    </>
  );
}
