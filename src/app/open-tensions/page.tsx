'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PlainTerms from '@/components/PlainTerms';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function OpenTensions() {
  return (
    <>
      <Breadcrumbs currentPath="/open-tensions" />
      <h1>Open Tensions</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.75rem', maxWidth: '65ch' }}>
        Where the framework strains against itself or against known physics, what nobody has tested yet, and where it sits
        among other theories. This is the detail behind <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>, which has the short version. It is written for physicists.
      </p>
      <nav style={{ marginBottom: '2rem', maxWidth: '65ch', fontSize: '0.85rem' }} aria-label="Page contents">
        <strong style={{ color: 'var(--color-text-secondary)' }}>On this page:</strong>{' '}
        <a href="#is-gamma-universal" style={{ color: 'var(--color-accent-blue)' }}>Is γ universal?</a> &middot;{' '}
        <a href="#structural-tensions" style={{ color: 'var(--color-accent-blue)' }}>Structural tensions</a> &middot;{' '}
        <a href="#whats-untested" style={{ color: 'var(--color-accent-blue)' }}>What&apos;s untested</a> &middot;{' '}
        <a href="#h0-tension" style={{ color: 'var(--color-accent-blue)' }}>The H&#x2080; tension</a> &middot;{' '}
        <a href="#research-outputs" style={{ color: 'var(--color-accent-blue)' }}>Research outputs</a> &middot;{' '}
        <a href="#landscape" style={{ color: 'var(--color-accent-blue)' }}>Modified-gravity landscape</a> &middot;{' '}
        <a href="#cosmological-tensions" style={{ color: 'var(--color-accent-blue)' }}>Cosmological tensions</a> &middot;{' '}
        <a href="#inherited-mond-problems" style={{ color: 'var(--color-accent-blue)' }}>Inherited MOND problems</a> &middot;{' '}
        <a href="#dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark energy</a> &middot;{' '}
        <a href="#a2acw-self-audit" style={{ color: 'var(--color-accent-blue)' }}>A2ACW self-audit</a>
      </nav>

      {/* Structural Tensions (Stress Tests) */}
      <section className="section">
        <div id="is-gamma-universal" className="card" style={{ scrollMarginTop: '5rem', marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-violet)', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <h2 style={{ fontSize: '1.1rem', marginTop: 0 }}>Is γ one universal number?</h2>
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>No, and the framework never said it was.</strong> Its own formula, γ = 2/√N<sub>corr</sub>, makes γ depend on
            how many parts of a system move together, so it changes from system to system by construction (galaxies are given
            N<sub>corr</sub> = 1, hence the registered γ = 2). What the site&apos;s numbers actually use is one curve shape,
            tanh(γ ln(1+x)), applied to three different inputs, each fitted separately:
          </p>
          <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.2rem' }}>
            <li><strong>Cosmology</strong>: x = mean matter density / ρ<sub>crit</sub> (C<sub>ρ</sub>). DESI DR2 fits γ = 0.487 (−0.021/+0.024)
              on the mean-density reading; read at local density as a fluid, matter clustering pins γ = ½ to about 5×10⁻⁶.</li>
            <li><strong>Galaxies, the fit that works</strong>: x = observed acceleration / a₀′ (C<sub>g</sub>). SPARC fits γ = 0.489 ± 0.11
              (statistical; the stellar mass-to-light choice moves it from 0.27 to 0.96). At γ = ½ this is MOND&apos;s simple μ exactly.</li>
            <li><strong>Galaxies, the framework&apos;s own variable</strong>: x = local density (C<sub>ρ</sub> again). SPARC drives γ to 0.046
              and rejects the law (ΔBIC +2843, algebraic reading g = g<sub>bar</sub>/C).</li>
          </ul>
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>Why this matters:</strong> if one γ ran every sector,
            cosmology (γ = ½ to 5×10⁻⁶) and the Cassini Solar-System bound (which, for the acceleration-keyed curve with a<sub>0</sub> taken from SPARC, passes at no γ up to 3; an earlier fixed-a<sub>0</sub> scan had it passing at
            γ ≳ 1.5) would kill the framework without touching SPARC. That kill does not go through, for a reason that is itself
            informative: the cosmology pin is on the density-keyed curve and the Cassini bound is on the acceleration-keyed one. They
            are different functions that share a symbol. Put density into both sectors and the galaxy law is already refuted by
            SPARC, so the joint test adds nothing. Put each sector&apos;s fitted variable in, and
            &ldquo;shared γ&rdquo; compares two different parameters.
          </p>
          <p style={{ margin: 0 }}>
            <strong>So what does &ldquo;one equation&rdquo; amount to?</strong> One functional form, not one parameter set. Counted
            honestly, each sector in use carries at least two fitted numbers (γ and a scale: ρ<sub>crit</sub> or a₀′), and the
            acceleration-keyed galaxy tests add a floor (Ω<sub>m</sub>) and a choice of how C enters gravity (dividing, or in
            quadrature). The site&apos;s earlier landing question, &ldquo;What if one equation described it all?&rdquo;, should be read with that count in
            mind. <strong>What the form itself forbids</strong> (explorer 2026-11-13, registered, 6/6 held): beyond what MOND forbids, three shapes; one is refuted
            (a boost above 1/floor) and galaxy data cannot resolve the other two, so the form&apos;s own content is the floor and the one locked knee on file,
            a&#x2080; = cH&#x2080;/2&pi; (<Link href="/coherence-function#what-the-template-forbids" style={{ color: 'var(--color-accent-blue)' }}>What the template forbids</Link>).{' '}
            <em>Open question:</em> is there any observable where the density keying, not the acceleration keying, is the claim
            and is not already excluded? The site has not found one (see{' '}
            <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>, &ldquo;three C&apos;s&rdquo;).
          </p>
        </div>

        <h2 id="structural-tensions">Structural Tensions</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          Eight adversarial stress-test sessions probed the CFD reframing for genuine novel predictions.
          Results: one candidate prediction, four forced choices, and several structural failures.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ borderLeft: '3px solid rgba(167,139,250,0.6)', background: 'rgba(167,139,250,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ color: 'var(--color-accent-violet)' }}>Structural No-go: Local Density vs Non-local Acceleration (Milgrom 2005 instance)</h3>
              <ValidationBadge status="failed" label="Wrong Variable (2026-06-01)" />
            </div>
            <PlainTerms>
              the framework computes its gravity boost from how dense matter is <em>right at each point</em>.
              But real galaxy data organize by the total pull of <em>everything enclosed within your orbit</em> —
              a fundamentally different quantity. No single density threshold can bridge the two across
              systems (it misses clusters by factors of thousands), which is why the galaxy fits can&apos;t
              extend anywhere else.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              C(&#x03C1;) is a function of <em>local density</em> &#x03C1;. The RAR/MOND relation it mimics
              in galaxies is a function of g<sub>bar</sub> — the <em>enclosed-mass acceleration</em>, a
              non-local, geometry-dependent quantity. A pointwise intensive variable cannot reproduce an
              acceleration-space relation across systems with different mass geometries except by
              per-system calibration.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The failure surfaces exactly where the two variables decouple:{' '}
              <strong>clusters require &#x03C1;<sub>crit,cluster</sub> 10<sup>4</sup>–10<sup>6</sup>&times;
              smaller than the galaxy value</strong> — destroying universality. Four natural ansätze tested
              on Coma: A1/A4 overshoot by 10<sup>4</sup>; A2 collapses to Newtonian; A3 is structurally
              impossible (C &#x2208; [0,1) bounds velocity at ≤2, observed dispersion requires ~4.6).
            </p>
            <div style={{ background: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.25)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginTop: '0.75rem', fontSize: '0.85rem' }}>
              <strong style={{ color: 'var(--color-accent-violet)' }}>Transferable finding
              &mdash; scope demoted 2026-07-27:</strong>{' '}
              This no-go applies to modified-gravity ansätze that key on <em>local volumetric density
              &#x03C1;(r)</em> and modulate the force <em>algebraically</em> (a C(&#x03C1;) multiplier on g),
              which is the class C(&#x03C1;) belongs to. <strong>It does not apply to all local-&#x03C1;
              schemes</strong>: the earlier wording said &ldquo;any,&rdquo; and a walk of the screening
              literature found a published counterexample — Burrage, Copeland &amp; Millington, PRD 95,
              064050 (2017) reproduce the RAR on 153 SPARC galaxies with a symmetron keyed on &#x03C1;(r)
              and universal Lagrangian parameters, because their extra force is the <em>gradient</em> of a
              function of &#x03C1; rather than a multiplier on it. Detail and the corrected citable form on{' '}
              <a href="/for-researchers">For Researchers</a>.
              It also does <strong>not</strong> apply to frameworks using non-local state variables — Verlinde (enclosed
              baryonic mass M<sub>B</sub>(&lt;r)), MOG/STVG (enclosed mass scalar), or MOND surface-density
              formulations (column-integrated &Sigma;) all escape it. The discriminating axis is the{' '}
              <em>locality</em> of the state variable, not whether the framework is &ldquo;density-based.&rdquo;{' '}
              The root obstruction is Milgrom&apos;s non-locality theorem (astro-ph/0510117): a MOND-type
              modification must be strongly non-local in space/trajectory to produce the acceleration-keyed
              RAR (Lelli et al. 2017). C(&#x03C1;) is the quantified <em>local-density instance</em> of
              that obstruction, not a new theorem.
              Note: MOND also has one acceleration scale (a<sub>0</sub>) and fails at clusters by a
              residual factor of ~2 — so scale-count alone is not the discriminator; the variable (local
              &#x03C1; vs non-local g<sub>bar</sub>) is.
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
              <strong>The no-go on the velocity axis (2026-07-02):</strong> the same obstruction as a
              sign statement — for the density knee to track MOND&apos;s acceleration threshold, the BTFR
              forces &rho;<sub>crit</sub> &prop; a&#x2080;&sup2;/(GV&sup2;) &prop; <strong>V<sup>&minus;2</sup></strong>{' '}
              for the mean enclosed density (profile-independent), and exponent 0 for the fixed-thickness proxy &Sigma;/2h used in the fits; the archive&apos;s law rises, &rho;<sub>crit</sub> = 0.028&middot;V<sup>+0.5</sup>. Measured on SPARC (one point per galaxy,
              N&nbsp;=&nbsp;129, galaxy bootstrap), this kind of knee has no velocity exponent: &minus;0.16 &plusmn; 0.19, median 0.161 M&#x2299;/pc&sup3;.
              So the archive&apos;s +0.5 is about 3.5&sigma; off, and a &minus;2 law for this estimator is about 10&sigma; off: it is a wrong
              exponent, and this construction cannot be the a&#x2080; knee. It does not test MOND, whose transition density is the mean <em>enclosed</em> density where
              g<sub>bar</sub> = a&#x2080;. Derivation on <a href="/parameter-derivations">Where the Parameters Come From</a>; earlier versions of this paragraph on the{' '}
              <Link href="/changelog" style={{ color: 'var(--color-accent-blue)' }}>changelog</Link>.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Dark Matter Viscosity Sign Error</h3>
              <ValidationBadge status="failed" label="Wrong Direction" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              CFD mapping: C = 1/&mu;<sub>eff</sub>. Dark matter (low C) should mean high viscosity = more sticky.
              But the Bullet Cluster shows dark matter passes through itself &mdash; LESS sticky than baryons.
              The viscosity interpretation predicts the wrong direction. The deeper structural failure (local &#x03C1; vs
              non-local g<sub>bar</sub> variable mismatch) is described in the box above.
            </p>
          </div>

          <div className="card" style={{ borderLeft: '3px solid var(--color-failed)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Lorentz Invariance: Preferred-Frame + Dim-4 Naturalness Gap</h3>
              <ValidationBadge status="audited-negative" label="Naturalness Gap: the audit (15–27 OOM) is closed; whether a custodial escape exists is open" />
            </div>
            <PlainTerms>
              the framework needs a universal &ldquo;absolute clock,&rdquo; which physics-wise means a preferred
              frame of reference. Coupling that to known particle physics generically produces effects that
              experiments have already excluded at 15–27 orders of magnitude below the expected size. Other
              theories have known escape mechanisms; this framework implements none of them. Not a data
              refutation — a severe &ldquo;why don&apos;t we see it?&rdquo; problem.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The framework&apos;s defining commitment — a discrete substrate with absolute time — generates a
              preferred rest frame. Two computed consequences: (1) no discrete 3D lattice has continuous
              rotational symmetry SO(3); &ldquo;no preferred scan-axis&rdquo; does not imply &ldquo;full Lorentz invariance,&rdquo;
              and grid geometry is unspecified. (2) The sharper result (2026-06-26 computation): the dim-4
              SME Lorentz-violating coefficient c<sub>μν</sub> is <strong>not</strong> Planck-suppressed here —
              tree-level c<sub>μν</sub>&nbsp;=&nbsp;0 by single-substrate universality, but the one-loop radiative
              correction is UV-dominated and Planck-cutoff-independent: c<sub>μν</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>−3</sup>.
              Existing cavity and nucleon-comagnetometer bounds reach 10<sup>−18</sup>–10<sup>−30</sup> — a
              <strong> 15–27 order-of-magnitude fine-tuning gap</strong> (a CPSU 2004 naturalness problem, not a
              data-driven refutation). Two standard perturbative escapes exist in the literature (SUSY —
              Groot Nibbelink &amp; Pospelov 2005; anisotropic scale-hierarchy — Pospelov &amp; Shang 2012, demonstrated
              for Hořava-class absolute-time gravity) but neither is exhibited in this framework; single-substrate
              universality is itself the obstacle to adopting the scale-hierarchy route. Status: open custodial-mechanism
              gap, not a closed refutation — this is the framework&apos;s most severe naturalness constraint and its
              only non-MOND, non-Zurek falsification channel.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              A separate, structurally protected LIV channel (time-of-flight dispersion, dim≥5) is <em>not</em>{' '}
              affected by this gap — even-k lattice symmetry forbids the linear term, and the surviving quadratic
              term sits ~10<sup>7</sup> below current LHAASO reach and is not unique to this framework (loop quantum gravity has contested precedents). Full three-lock argument and both LIV faces:{' '}
              <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers &rarr;</Link>.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>R(I) Correction Unobservable</h3>
              <ValidationBadge status="failed" label="~10⁻⁸⁰ at Neutron Stars" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The only genuine novel prediction path (R(I) viscosity correction to quantum pressure)
              gives corrections of ~10<sup>&minus;80</sup> at the densest accessible physics. Lives at
              Planck-scale densities. Not accessible to any foreseeable experiment.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Entity Criterion: &Gamma; &lt; m — Reclassified (2026-05-20)</h3>
              <ValidationBadge status="reparametrization" label="Ontological Reframe — Not a Novel Prediction" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Previously labeled the sole surviving novel prediction. The condition Γ&nbsp;&lt;&nbsp;m is
              the standard narrow-resonance / narrow-width condition from QFT — required for a Breit-Wigner pole
              to be well-defined. Synchronism&apos;s contribution is an ontological interpretation
              (&ldquo;coherence cycle completion&rdquo;), not the condition itself. QFT already classifies
              broad resonances as poor quasiparticles and narrow ones as well-defined particles.
              Novel-survivor count after audit: <strong>0 of 9</strong> (audit by LLM agents, not an outside domain expert; instrument uncalibrated, one small in-house post-cutoff pilot, 2026-12-20; full multi-vendor arm not run; 3,308 total sessions — see the{' '}
              <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW methodology</Link> for the full chain).
            </p>
          </div>
        </div>
      </section>

      {/* Untested */}
      <section className="section">
        <h2 id="whats-untested">What&apos;s Untested</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Consciousness Threshold (C &#x2248; 0.50)</h3>
              <ValidationBadge status="untested" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              34 predictions, <strong>contingent on a C-axis calibration protocol that does not yet exist</strong>.
              The EEG (electroencephalography) experiment sketch ($150K, 12 months) cannot run as stated:
              per <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims</Link>,
              no procedure maps any measurement (EEG phase coherence, fMRI, &#x03A6;) onto the C-axis — the
              claim is currently <em>unrunnable</em>, which is the stronger verdict. Calling these
              &ldquo;falsifiable&rdquo; without the calibration step would contradict that verdict.
              Consistent with that: the one internal test ever cited against the 0.50 value
              (gnosis-research Session 63) measured SNARC salience &mdash; a different variable with no
              mapping to C &mdash; so no threshold value has actually been tested.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Quantum Predictions</h3>
              <ValidationBadge status="untested" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Six kinds of experiment, not six ready protocols. One was run and gave no support, and one was closed without being run. The other four can&apos;t be run as written, because the measurement idea behind them (the MRH, or Markov Relevancy Horizon) gives no rate to look for.{' '}
              <Link href="/quantum-predictions" style={{ color: 'var(--color-accent-blue)' }}>What happened to each</Link>.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>BAO (Baryon Acoustic Oscillation) Modulation — Withdrawn</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', border: '1px dashed var(--color-dark-border)', borderRadius: '0.25rem', padding: '0.1rem 0.45rem' }}>Withdrawn 2026-05-04 (TEST-04), an operational state, not a badge</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Formerly listed here as &ldquo;testable with existing survey data.&rdquo; That was stale:
              TEST-04 (BAO peak-shift modulation) was <strong>withdrawn 2026-05-04</strong> by internal
              contradiction — the framework&apos;s own Session 107 forecasts BAO matching &#x039B;CDM at
              0.0% in all five DESI redshift bins (the sound horizon is set at z~1100 when C &#x2248; 1
              everywhere), so no modulation is predicted. The growth sector moved to RSD f&#x03C3;&#x2088;
              (TEST-04a, adjudicated on the <Link href="/test-record#test04a" style={{ color: 'var(--color-accent-blue)' }}>Test Record</Link>). See{' '}
              <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>test catalog</Link>.
            </p>
          </div>

          <div className="card" id="h0-tension" style={{ borderLeft: '3px solid #ef4444' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>H₀ Tension — Not Addressed</h3>
              <ValidationBadge status="speculative" label="No mechanism; a non-discriminating H₀ (77.6 ± 15.5) only" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The Hubble tension — a ~5σ discrepancy between early-universe (CMB) and late-universe
              (distance-ladder) measurements of H₀ — is the dominant open problem in cosmology (2018–2026).
              Synchronism&apos;s a₀ = cH₀/(2π) ties a₀ to H₀ (see the correction below), but the framework offers no
              resolution of the tension. If C(ρ) couples to expansion-rate physics via
              ρ_crit ↔ Λ, there should be a prediction about how coherence modifies recombination
              (early-time fix) or late-time acceleration (late-time fix). Neither has been worked out.
              A framework claiming cosmological scope that does not address H₀ tension is leaving
              the most-cited empirical opening in cosmology off the table.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(239,68,68,0.25)' }}>
              <strong>Correction (2026-07-27): &ldquo;makes no statement on H₀&rdquo; is too strong, and
              this page was the one over-claiming its own silence.</strong> The framework carries
              a₀ = cH₀/(2π) as Claim 3&apos;s key equation. That relation is invertible: with the
              measured a₀ = 1.2 × 10⁻¹⁰ m/s² it returns
              H₀ = 2πa₀/c ≈ <strong>77.6 ± 15.5 km/s/Mpc</strong> once a₀&apos;s ±0.24 systematic is carried
              (0.7σ from Planck&apos;s 67.4, 0.3σ from SH0ES&apos; 73.0 &mdash; consistent with both). So there{' '}
              <em>is</em> an H₀ consequence; it is currently <em>non-discriminating</em> rather than failing, and it
              was being booked as no statement at all. What remains true is the substantive point above:
              no <em>mechanism</em> for the tension has been worked out, neither an early-time nor a
              late-time fix. The correct label is a non-discriminating soft constraint, not silence — and it is one
              more reading on which a₀ ≈ cH₀/2π looks like numerology rather than a derivation.
            </p>
          </div>
        </div>
      </section>

      {/* 47 Contributions */}
      <section className="section content-width">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 id="research-outputs" style={{ marginBottom: 0 }}>Research Outputs (Not Discoveries)</h2>
          <ValidationBadge status="reparametrization" label="Top-3 Swept 2026-07-03 — 0/3 Novel" />
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Session #615 (final accounting) inventoried all outputs across ~3,308 sessions:
          47 research contributions at a 1.4% session yield.
          <strong> Novel-surviving yield after audit: 0.</strong>{' '}
          The auditors were LLM agents (the archive&apos;s AI research sessions and this site&apos;s AI tracks), not an outside
          domain expert. Every output they examined resolved as a reparametrization of known physics,
          an internal consistency finding, or a null result. The 47 outputs are genuine —
          well-posed questions, characterized failures, methodology results — but none constitutes a
          confirmed novel prediction.
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.25rem' }}>
          <li>14 chemistry contributions (0.52% rate across 2,671 sessions)</li>
          <li>18 SPARC cosmology contributions (8.5% rate across 211 sessions)</li>
          <li>5 ALFALFA-SDSS contributions (71.4% rate across 7 focused sessions)</li>
          <li>5 CDM discrimination contributions (71.4% rate across 7 sessions)</li>
          <li>4 robust statistics contributions</li>
          <li>1 fractal bridge negative result (clean closure, 36/36 tests)</li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Top results: 6-variable MOND offset model (LOO R&sup2;=0.938),
          TFR residual as complete M/L predictor (51.4% improvement on 14,437 galaxies — an
          analysis subset of the 14,585-galaxy ALFALFA-SDSS cross-match),
          &#963;<sub>int</sub>&nbsp;=&nbsp;0.086&nbsp;&plusmn;&nbsp;0.003&nbsp;dex (described then as BTFR intrinsic scatter; it is not a BTFR scatter: it is independent of V (shuffling V across galaxies gives 0.0870 vs 0.0864; explorer 2026-10-23), the residual of an in-sample photometric mass model, 2026-10-24).
          <strong> Status (updated 2026-07-04): these three were swept against prior art and the archive on 2026-07-03 — 0/3 survive.</strong>{' '}
          The offset model and the TFR-residual predictor are <em>the same fact</em> (the offset model is
          dominated by log-luminosity at t&nbsp;=&nbsp;&minus;36, i.e. it <em>is</em> the Tully-Fisher residual),
          and both reduce to published work: Kannappan et al. 2002 (TF residuals carry M/L information),
          Li et al. 2018 (RAR offsets are the error budget of a constant-M/L assumption), and
          Stiskalek &amp; Desmond 2023 (exhaustive regression null over galaxy features). The
          &#963;<sub>int</sub>&nbsp;=&nbsp;0.086 figure (not a BTFR scatter; independent of V) is addressed on the <Link href="/test-record#what-was-tested" style={{ color: 'var(--color-accent-blue)' }}>Test Record</Link> &mdash; it inverted the source
          session&apos;s own retracted verdict. Demotion base rate across the whole program: 9 of 9 audited
          claims (the 6 earlier demoted claims, of which only 2 are confirmed to have carried a &ldquo;Validated&rdquo; badge, plus these 3) failed to survive. Given that
          record, the honest prior on any not-yet-swept contribution is <strong>near-certain demotion</strong>,
          not residual upside — and the research archive&apos;s own later sessions (#631–#691) have in fact
          already demoted the remainder in-archive (cosmology: zero novel items; C(&#x03C1;)&nbsp;&rarr;&nbsp;MOND
          + Curie-paramagnet identities verified by computer algebra; chemistry claims reduce to the Debye
          model; the &ldquo;47&rdquo; count itself is a flagged ~57% overcount against a canonical list of ~30).
          The site&apos;s citation-walk of those in-archive demotions is ongoing. Full list in the{' '}
          <Link href="/publication-roadmap" style={{ color: 'var(--color-accent-blue)' }}>publication roadmap</Link>.
        </p>

        <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '0.5rem', padding: '0.75rem 1rem', margin: '1rem 0', fontSize: '0.9rem' }}>
          <strong style={{ color: '#ef4444' }}>Methodology caveat:</strong>{' '}
          <span style={{ color: 'var(--color-text-secondary)' }}>
            The 1.4% rate is an <em>internal-consistency-survival rate</em>, not a discovery rate.
            A2ACW adversarial agents share the same training distribution &mdash; they catch inconsistencies
            the corpus already knows, but cannot find errors systematic across the whole corpus, and cannot
            generate novelty that isn&apos;t already in the training distribution.
            The 47 contributions are exploration outputs and well-posed research questions, not confirmed results.
            Zero confirmed predictions means zero: no contribution in this list has been validated by
            independent experiment.
            See <Link href="/research-philosophy#validation-badge-taxonomy" style={{ color: 'var(--color-accent-blue)' }}>Research Philosophy</Link> for the badge taxonomy (&ldquo;Validated&rdquo; was retired on 2026-05-28; nothing is currently characterized as established).
          </span>
        </div>

        <h3>What the Program Demonstrates</h3>
        <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.25rem' }}>
          <li><strong>Wrong theories motivate right questions</strong> &mdash; 0 predictions confirmed, yet 47 internal-consistency survivors (results that held up inside the framework; none is a confirmed discovery)</li>
          <li><strong>Self-correction accelerates with experience</strong> &mdash; error recognition delay: 373 sessions (early) &rarr; 1 session (late)</li>
          <li><strong>Discovery rate increases with focus</strong> &mdash; chemistry 0.52% &rarr; ALFALFA/CDM 71.4%</li>
          <li><strong>Honest negative results are valuable</strong> &mdash; OQ007 fractal bridge: 36/36 tests, clean definitive closure</li>
          <li><strong>In-distribution self-critique has a ceiling</strong> &mdash; A2ACW filters errors the corpus already knows; 1.4% session yield / 0 novel survivors is the result. Out-of-distribution novelty requires out-of-distribution input (new data, different training set).</li>
        </ul>
      </section>

      {/* Landscape positioning — added 2026-05-24 per P4 researcher request */}
      <section className="section content-width">
        <h2 id="landscape">Where This Sits in the Modified-Gravity Landscape</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          Several frameworks occupy the same phenomenological territory as Synchronism in the low-acceleration galaxy regime. Several of them (MOND, Verlinde, this framework) note the coincidence a₀ ~ cH₀; MOG and Refracted Gravity are not built on it.
          <em> Rival lineup last refreshed: 2026-09-19 (previous: 2026-07-23) — this table is date-stamped the same way refutations are, because a &ldquo;0 discriminating tests&rdquo; verdict is only as current as the rivals it is scored against.</em>
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.88rem' }}>
          {[
            { name: 'Refracted Gravity (Matsakos & Diaferio 2016)', desc: 'The nearest neighbour, listed first for that reason. Its field equation ∇·[ε(ρ)∇Φ] = 4πGρ, with a density-keyed permittivity, IS the L2 equation this site\'s galaxy tests use — published a decade before this sector rediscovered it. Calibrated on DiskMass discs (Cesare et al. 2020) and on ellipticals (Cesare et al. 2022); its published covariant completion (Sanna, Matsakos & Diaferio 2023) was checked here on 2026-10-22 and, on that check, is not a usable dynamics: its scalar equation is exactly linear (ω = −1 Brans–Dicke with a 2.2 Gpc range, so nothing screens it), giving PPN γ = 0 against Cassini (~4×10⁴σ), Nordtvedt η = 1 against lunar ranging (~2×10³σ), and |Ġ/G| ≥ 0.99 H₀ from its own cosmology (≥ 900σ). Provenance: this is a site computation by the explorer track, not a published PPN analysis, and it contradicts the authors, who present the theory as viable in the Solar System; the weak-field reduction is in the finding (explorer/findings/covariant-refracted-gravity-is-omega-minus-one-brans-dicke-fails-cassini-llr-and-never-reproduces-rg.md in the site repository) and has not been checked by anyone outside this project. Its weak field varies the scalar by ≤ 10⁻⁴ across a galaxy, so it does not reproduce RG\'s permittivity either (explorer 2026-10-22). Until that date this row said the completion was "exactly what this framework lacks"; adopting RG\'s dynamics would import that record. RG\'s elliptical-calibrated knee (0.0083 M☉/pc³) passes the globular-cluster slope test that this framework\'s knees fail. It shares the smoothing-length problem: Matsakos & Diaferio themselves say a density-keyed ε needs a smoothing scale D and postpone it. (Row added 2026-09-19; the table had omitted the one theory the site elsewhere says it rediscovered.)' },
            { name: 'MOND (Milgrom 1983)', desc: 'Began as an empirical μ-function; has had governing equations since AQUAL (Bekenstein & Milgrom 1984, a Lagrangian modified-Poisson theory) and QUMOND (Milgrom 2010). Synchronism\'s compander collapses onto MOND\'s simple μ at free-γ (SPARC RAR, ΔBIC=+7 vs ΔBIC=+184 for γ=2). (Corrected 2026-09-19: this row said "No dynamics, no governing equation" — false for forty years, and contradicted by the correction paragraph directly beneath this table, which cites AQUAL and QUMOND.)' },
            { name: 'Verlinde Emergent Gravity (2016)', desc: 'Derives MOND-like rotation curves from entropy gradients in the Hubble volume. First lensing test: Brouwer et al. (2017), KiDS+GAMA — consistent. Superseded by Brouwer et al. (2021, KiDS-1000 lensing RAR, A&A 650, A113), which extends the RAR to much lower accelerations and finds a dependence on galaxy type that neither EG nor MOND predicts as formulated. Does C(ρ) reduce to Verlinde in the low-acceleration limit? No, by construction: EG keys on enclosed baryonic mass, a non-local variable, and the locality no-go (earlier on this page) rules out a local-density law reproducing it. The open comparison is only between curves: for a point mass EG gives g = g_B + √(a_M g_B) with a_M = cH₀/6 (form from recall, not re-read), a different interpolating function from the compander at γ = ½ (MOND\'s simple μ); they agree only in the deep limit.' },
            { name: 'Superfluid dark matter (Berezhiani & Khoury 2015)', desc: 'The other major program that reproduces MOND phenomenology: dark matter that condenses into a superfluid inside galaxies, whose phonons mediate a MOND-like force, while behaving as ordinary CDM on cluster and cosmological scales. A hybrid, not a modified-gravity theory — and so an existence proof that "MOND in galaxies, ΛCDM in cosmology" (which is where this framework\'s fitted γ = ½ lands in both sectors) can come from one physical mechanism. No comparison with the compander exists. (Added 2026-09-19.)' },
            { name: 'TeVeS (Bekenstein 2004)', desc: 'Lorentz-covariant scalar-vector-tensor extension of MOND. Has galaxy-rotation and lensing predictions. Failed: requires dark matter for the Bullet Cluster; GW170817 rules out the original TeVeS class as a dark-matter emulator (gravitational waves and light arrived together; e.g. Boran et al. 2018). No longer the benchmark relativistic completion — see AeST below.' },
            { name: 'AeST (Skordis & Złośnik 2021)', desc: 'Aether-scalar-tensor theory — the current benchmark relativistic MOND completion. Reproduces galaxy phenomenology, passes CMB power-spectrum tests where TeVeS failed, and GW speed equals c. Keyed on |∇Φ| — i.e. NON-local in density — which is exactly the escape class the locality no-go on this page identifies: the surviving relativistic MOND theory avoids the local-density trap that kills C(ρ). Caveat: post-2021 stability concerns are under active discussion; cite as "AeST-class," not AeST-final.' },
            { name: 'MOG / STVG (Moffat 2006)', desc: 'Running gravitational coupling with massive vector field. Makes post-Newtonian predictions beyond rotation curves. No direct comparison with Synchronism compander exists.' },
          ].map(f => (
            <div key={f.name} className="card" style={{ padding: '0.6rem 0.9rem' }}>
              <strong style={{ color: 'var(--color-accent-blue)' }}>{f.name}</strong>
              <span style={{ color: 'var(--color-text-secondary)', marginLeft: '0.5rem' }}>{f.desc}</span>
            </div>
          ))}
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          <strong>Current status:</strong> Synchronism&apos;s compander is <em>curve</em>-equivalent to MOND in the galaxy regime (free-γ = 0.49 ≡ MOND at SPARC precision) — not <em>theory</em>-equivalent (see caveat below). C(ρ) cannot be a sub-case of Verlinde&apos;s entropic gravity: EG&apos;s state variable is enclosed mass, which the locality no-go separates from any local-density law. Only the curve comparison is open (see the Verlinde row above). See <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</Link> for the SPARC result.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          <strong>CORRECTED 2026-08-09: this paragraph asserted &ldquo;there is no field equation anywhere in
          this framework&apos;s galaxy sector.&rdquo; That was false</strong> — Appendix D of the archive stated
          one on 2025-12-01, seven months before the assertion was written (L1, L2 and L3 are the archive&apos;s three ways of wiring C into gravity). Two further facts make the old wording
          untenable rather than merely imprecise. <strong>(1)</strong> The completion was never hard: substituting
          C for μ in AQUAL (Bekenstein &amp; Milgrom 1984) or QUMOND (Milgrom 2010) is mechanical, and AQUAL and
          QUMOND agree to &lt;0.1 dex on realistic disks — for rotation curves the choice of completion is nearly
          a formality. <strong>(2)</strong> The site had already crossed the bridge it said did not exist:
          TEST-25 computes a solar-system quadrupole moment <em>in QUMOND</em>, which is not possible without
          dynamics. What survives, and is the honest claim: the framework&apos;s field equation is
          <em> postulated, not derived</em>; the archive&apos;s own version (L1) is eliminated a priori; and
          writing the surviving one down <strong>changes none of the refutations</strong>, because all of them
          are driven by the shape of C and the B&nbsp;≤&nbsp;3.17 ceiling. That is a narrower claim than
          &ldquo;no dynamics exist&rdquo; and a stronger one — it says the missing Lagrangian was never what was
          wrong. The plotter&apos;s quadrature form
          v(r)&nbsp;=&nbsp;&radic;(v<sub>b</sub>&sup2;&nbsp;+&nbsp;[V<sub>flat</sub>&middot;C(&#x03C1;(r))]&sup2;)
          remains a plotting stand-in with no field equation behind it, and is labelled as such there.
        </p>
      </section>

      <section className="section content-width">
        <h2 id="cosmological-tensions">Cosmological Tensions We Don&apos;t Address</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
          A framework claiming cosmological scope should say explicitly where it is silent. The following are open problems in cosmology (2024–2026) where Synchronism makes no prediction:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.25rem', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <li><strong>H₀ tension (~5σ):</strong> CMB vs. distance-ladder Hubble constant disagreement. Synchronism does not address the <em>tension</em> (no mechanism for why CMB and distance-ladder measurements disagree) &mdash; but it is not silent on H₀ itself: inverting a&#8320;&nbsp;=&nbsp;cH&#8320;/(2π) gives H&#8320;&nbsp;&#8776;&nbsp;77.6&nbsp;&plusmn;&nbsp;15.5&nbsp;km/s/Mpc with a&#8320;&apos;s systematic carried &mdash; consistent with both the distance-ladder and CMB values. A non-discriminating prediction is not the same as no prediction. (See <Link href="/open-tensions#h0-tension" style={{ color: 'var(--color-accent-blue)' }}>What&apos;s Untested</Link> above.)</li>
          <li><strong>JWST early galaxies:</strong> JWST has found massive, evolved galaxies at z &gt; 10 that challenge standard structure formation. Several modified-gravity frameworks address this; Synchronism has no analysis.</li>
          <li><strong>S₈ tension (receding):</strong> KiDS/DES historically measured σ₈ lower than Planck CMB predicts. Synchronism&apos;s σ₈ prediction (0.76) was calibrated to this tension in Session 102. However, DES Y3 6×2pt and KiDS-Legacy (2024–2025) are pulling S₈ back toward Planck, weakening the tension. Synchronism&apos;s calibration anchor is a transient state, not a stable observational target — which makes TEST-04a post-hoc against a moving baseline.</li>
          <li><strong>Primordial non-Gaussianity (fNL):</strong> DESI and future surveys constrain non-Gaussianity from large-scale structure. No coherence-based prediction exists.</li>
        </ul>
        <p id="inherited-mond-problems" style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem', scrollMarginTop: '5rem' }}>
          <strong>MOND&apos;s known problems, inherited and made no better.</strong>{' '}
          In galaxies the framework is a MOND-like interpolating function with a cap on the boost. Below about 2a<sub>0</sub> (the deep and
          transition regimes, where clusters sit) the capped boost is never larger than MOND&apos;s, so the framework inherits MOND&apos;s
          standing problem in galaxy clusters (MOND still needs roughly twice the observed baryons there; Sanders 2003, Pointecouteau &amp;
          Silk 2005) and can only make it worse. Above about 2a<sub>0</sub> the order flips: C<sub>a</sub>&apos;s exponent 0.618 makes it
          return to Newton more slowly than MOND, so it boosts <em>more</em> (1.15 vs 1.09 at 10a<sub>0</sub>), and in the Solar System that
          slow return is excluded by planetary perihelia by 4&ndash;7 orders of magnitude (see{' '}
          <Link href="/for-researchers/boost-ceiling#c-a-planets" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>). The Bullet Cluster&apos;s
          lensing&ndash;gas offset and the CMB peak heights need something that behaves like cold dark matter. The framework&apos;s own
          dark-energy sector already needs cold dark matter put in by hand (2026-09-22), and adding a real halo on top of the galaxy
          boost counts it twice (+0.28 dex on SPARC, explorer 2026-09-22). Which dark-matter story the framework keeps is an open
          decision (see <a href="/honest-assessment#verdict" style={{ color: 'var(--color-accent-blue)' }}>the Verdict</a>). Until it is made, none of
          these three problems has an answer here.{' '}
          <strong>The cluster shortfall in numbers (estimate added 2026-10-04, not an execution; round literature inputs, not re-read):</strong>{' '}
          at r<sub>500</sub> of a Coma-class cluster g<sub>bar</sub> &asymp; 1.1&ndash;1.2&times;10⁻¹¹ m/s² and the needed boost is
          1/f<sub>b</sub> &asymp; 6.7&ndash;7.7. The registered C<sub>a</sub> (TEST-09/10 form) delivers 2.2 at the 1/&Omega;<sub>m</sub> floor and
          4.0&ndash;4.2 even at the no-CDM floor 1/&Omega;<sub>b</sub>: short by 1.7&ndash;3.5&times;, against MOND&apos;s 1.8&ndash;2.0&times;
          (<code style={{ fontSize: '0.78rem' }}>maintainer/scripts/cluster_r500_boost_vs_ceiling_estimate.py</code>). Inherited, not a new root.
          A g<sub>bar</sub>/a&#x2080; variant without the 1/&phi; power would meet the cluster at the no-CDM floor, but that is the explicit
          wiring that sits 0.5&ndash;1.5 dex above the galaxy RAR at the fitted a&#x2080;&prime; (0.8&ndash;1.8 at 1.2&times;10<sup>&minus;10</sup>) (Coherence Function). <strong>Gravitational-wave speed:</strong>{' '}
          GW170817 bounds |c<sub>T</sub>/c &minus; 1| below ~10⁻¹⁵. The one covariant equation on file (Appendix D) keeps general relativity&apos;s left-hand side, so
          it gives c<sub>T</sub> = c trivially, but it is already eliminated (no dark energy, and a weak-field limit that fails). The one radiative model,
          scalar inflow, is refuted for having no spin-2 waves. No viable completion exists, so this is not a test passed.
        </p>
        <div id="dark-energy" style={{
          background: 'rgba(139,92,246,0.07)',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '0.375rem',
          padding: '0.9rem 1.1rem',
          marginTop: '1rem',
          fontSize: '0.9rem',
          color: 'var(--color-text-secondary)',
        }}>
          <p style={{ marginTop: 0 }}>
            <strong style={{ color: 'var(--color-accent-violet)' }}>Evolving dark energy (DESI DR2 w&#x2080;w&#x2090;) — removed from the silence list:
            the framework has a dark-energy sector, and it misses the quadrant DESI prefers at the level of the
            whole model class, not just the model as specified.</strong>{' '}
            The research archive derived the sector on 2025-12-08 (<em>Session 100, Modified Friedmann</em>):
            H&sup2;&nbsp;=&nbsp;8&pi;G&rho;<sub>m</sub>/(3C) with &rho;<sub>DE</sub>&nbsp;=&nbsp;&rho;<sub>m</sub>(1&minus;C)/C.
            With the archive&apos;s arithmetic corrected, the sector is a strict one-parameter family:
            C&#x2080;&nbsp;=&nbsp;&Omega;<sub>m</sub> is forced, &gamma; is the only knob, and{' '}
            <strong>w(z) runs monotonically from &minus;2&gamma; in the far past to exactly &minus;1 in the far
            future, for every &gamma;</strong> &mdash; a &ldquo;sign lock&rdquo; sign(w&#x2080;&nbsp;+&nbsp;1)&nbsp;=&nbsp;sign(w&#x2090;)
            forbidding the w&nbsp;=&nbsp;&minus;1 crossing DESI DR2 (arXiv:2503.14738) prefers in all four of its
            data combinations (forcing w&#x2080; to match compels a wrong-sign w&#x2090;, offsets 3.4&ndash;5.4&sigma;).
          </p>
          <p>
            <strong>The covariant completion was then derived, and it sharpened the verdict in both directions
            (2026-08-11).</strong> The substituted model above is not a solution of any covariant theory: its two
            assumptions jointly violate the Bianchi identity of the archive&apos;s own field equation
            (Appendix D, G<sub>&mu;&nu;</sub>&nbsp;=&nbsp;8&pi;G&thinsp;T<sub>&mu;&nu;</sub>/C). The two minimal
            repairs bracket the completion space. <strong>Completion A</strong> (the field equation exactly as
            written): the Bianchi identity forces &rho;/C&nbsp;&prop;&nbsp;a&#x207B;&sup3;, so the background is{' '}
            <em>exactly</em> Einstein&ndash;de Sitter for every &gamma; &mdash; the dark-energy sector vanishes
            identically, and the FRW constraint has no solution past a&nbsp;&asymp;&nbsp;1.04.{' '}
            <strong>Completion B</strong> (C promoted to a Brans-Dicke-type scalar pinned to its algebraic
            trajectory): the &#x10A;-terms destroy the w&nbsp;=&nbsp;&minus;1 attractor, so the <em>literal</em> sign
            lock dies (mixed-sign pairs exist; no member of the completed family is &Lambda;CDM) &mdash; but{' '}
            <strong>0 of 192 &gamma; values reach the DESI quadrant at every Brans-Dicke &omega; tested</strong>{' '}
            (0, 1, 5, 50); forcing w&#x2080; to DESI&apos;s value forces w&#x2090;&nbsp;=&nbsp;+0.23&hellip;+0.60,
            wrong sign in all four combinations (3.4&ndash;6.3&sigma; on DESI&apos;s own &sigma;<sub>w&#x2090;</sub>,
            sign-and-scale only). The reason is one identity: for any dark energy algebraically slaved to matter
            density (&rho;<sub>DE</sub>&nbsp;=&nbsp;&rho;<sub>m</sub>&middot;F(x)), w<sub>DE</sub>&nbsp;=&nbsp;dlnF/dlnx,
            so DESI&apos;s crossing requires an <strong>interior maximum of &rho;<sub>DE</sub>(x)</strong> &mdash;
            and no completion of C&nbsp;=&nbsp;tanh(&gamma;&thinsp;ln(1+x)) produces one (the family yields monotone,
            zero, or minimum-type &rho;<sub>DE</sub>, never a maximum). That interior-maximum condition is the exact
            escape hatch, stated so it can be checked against any future functional commitment.
          </p>
          <p>
            Three honest bounds. <strong>(1)</strong> The &gamma;&nbsp;=&nbsp;1/2 branch of the <em>substituted</em>{' '}
            model is exactly &Lambda;CDM (C&nbsp;&equiv;&nbsp;&Omega;<sub>m</sub>(z) identically &mdash; the same
            algebraic degeneracy that makes &gamma;&nbsp;=&nbsp;1/2 MOND&apos;s simple &mu; in the galaxy sector), so
            that branch inherits &Lambda;CDM&apos;s 2.8&ndash;4.2&sigma; DESI tension and no more &mdash; but this
            degeneracy is a property of the substitution, not the framework: completion B has no &Lambda;CDM member,
            so the &ldquo;kill-or-tie&rdquo; framing of the proposed DR3 test is substitution-conditional.{' '}
            <strong>(2)</strong> The DESI comparison here is quadrant-level in CPL (w&#x2080;,&thinsp;w&#x2090;) space.
            Projecting a non-CPL w(z) onto that plane has known biases, and whether DESI&apos;s crossing preference
            is robust to the parameterization is actively debated in the literature (Shlivko&nbsp;&amp;&nbsp;Steinhardt
            2024; Cort&ecirc;s&nbsp;&amp;&nbsp;Liddle 2024; Wolf, Garc&iacute;a-Garc&iacute;a&nbsp;&amp;&nbsp;Ferreira
            2024&ndash;25) &mdash; a debate that currently cuts in the framework&apos;s <em>favor</em> and is cited
            here in both directions: the honest adjudication is a fit of the actual w(z;&thinsp;&gamma;) family to the
            data &mdash; <strong>which was done on 2026-08-12</strong>. Result: the substituted family is
            statistically identical to &Lambda;CDM (best &gamma; = 0.487 on the mean-density reading, &Delta;&chi;&sup2; = &minus;0.3) and sits +11.0
            behind w&#x2080;w&#x2090;CDM &mdash; exactly &Lambda;CDM&apos;s own ~2.9&sigma; cost, no more; the
            3.4&ndash;5.4&sigma; offsets above came from forcing w&#x2080; to DESI&apos;s central value, a point the
            likelihood never visits. Both covariant completions fail the fit outright (A: &chi;&sup2; &asymp; 9,900; B:
            &Delta;&chi;&sup2; &ge; +79 at every &omega;). So the sector is &Lambda;CDM where it lives and excluded where
            it would differ &mdash; a reparametrization (archive Bucket 3), not a live kill. <strong>(3)</strong> Completion B pins C to its algebraic
            trajectory (quasi-static ansatz); a dynamical enforcing sector with non-negligible stress is unconstrained
            by anything in the archive. The refutation count does <strong>not</strong> change: nothing here is a new
            executed kill. What stands is scope &mdash; the framework is not silent on the dominant live anomaly in
            cosmology; every consistent completion of it <em>misses</em> that anomaly, a falsifiable,
            currently-disfavoured position adjudicable at DESI DR3 (~2027&ndash;2028). A pre-registration
            (proposed TEST-26, adoption gating on the project lead: kill or tie for the framework as postulated; it can select
            only the mean-density reading, which the local-density postulate forbids) is drafted on{' '}
            <Link href="/top-5-tests" style={{ color: 'var(--color-accent-blue)' }}>Top Decisive Tests</Link>{' '}
            and the full sector now has its own page:{' '}
            <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy &amp; DESI</Link>.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginBottom: 0 }}>
            Provenance: this entry stated the opposite (&ldquo;C(&rho;) contains no dark-energy sector&rdquo;) from
            2026-07-22 to 2026-08-11. That was a negative existence claim verified against only the compilation
            layer (SPINE/FUNDAMENTALS/PREDICTIONS/STATUS) &mdash; the derivation had existed in{' '}
            <code>Research/</code> since December 2025. Standing rule adopted from the failure: negative existence
            claims must be verified against the primary derivation layer; compilation documents can establish
            presence, never absence. Full audit: explorer finding 2026-08-10; PREDICTIONS.md retraction 2026-08-10.
            The class-level hardening above replaced (2026-08-12) an earlier version of this entry whose load-bearing
            caveat &mdash; &ldquo;a covariant completion could in principle move the locus; that derivation is
            open&rdquo; &mdash; was resolved by execution on 2026-08-11: the completions were derived, and the locus
            moved <em>away</em> from DESI. Covariant work independently re-verified in the research repo
            (Publisher, 2026-08-12).
          </p>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          Explicit silence is more honest than tacit omission: these are open problems for Synchronism, not just unaddressed topics.
        </p>
      </section>

      <section className="section content-width">
        <h2 id="a2acw-self-audit">Self-Audit on the Self-Audit Protocol (A2ACW)</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
          The adversarial self-audit (A2ACW) produced the 47 contributions and maintained the honest
          assessment. Two retrospective tests of the protocol&apos;s own limits were run in May 2026:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ marginTop: 0 }}>Temporal-Asymmetry Test (2026-05-18)</h3>
              <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#f59e0b' }}>desk counterfactual &mdash; not run</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              6 claims later demoted (Born rule, wide-binary EFE [External Field Effect — MOND], galaxy rotation, decoherence formula, chemistry r=0.98, dual-C).
              The question asked: would the adversarial protocol have caught these? The answer recorded here as &ldquo;0 of 6&rdquo;
              was a <strong>desk counterfactual, not a run</strong>: nobody paired models with different training cutoffs and
              ran the claims through them (relabelled 2026-10-12; /a2acw already said so, this card did not). It is not a
              measured detection rate. The designed control-arm numbers are on <a href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW</a>:
              sensitivity 3/3, specificity 0/6, J &isin; [&minus;0.71, +0.46] at roughly 90% joint coverage, and the full post-cutoff
              arm that would separate the two readings is unrun (a small in-house pilot ran on 2026-12-20).
              Median prior-art year for the demoted claims: ~1996. Two models sharing the same training corpus
              share the same blind spots.
            </p>
          </div>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ marginTop: 0 }}>Vocabulary-Asymmetry Test (2026-05-19)</h3>
              <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#22c55e' }}>4 / 6 caught</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Pre-translating claims into modern vocabulary before adversarial review caught 4 of the 6
              demoted claims. The 6 demotions decompose into three failure-mode classes: (1) prior-art
              rediscovery — 4 claims (Born rule/Zurek 2003, wide-binary EFE/Bekenstein-Milgrom 1984,
              galaxy rotation/MOND 1983, Γ=κ²(1−c)/Palma-Suominen-Ekert 1996); (2) internal-consistency
              tension — 1 (dual-C); (3) null-baseline deficit — 1 (chemistry r=0.98).
              Vocabulary asymmetry catches <strong>4/4 on the prior-art sub-class</strong>; the 2 misses
              are different failure modes, not vocabulary failures.
            </p>
          </div>
        </div>
        <div style={{ background: 'rgba(245, 158, 11, 0.07)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '0.375rem', padding: '0.75rem 1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          <strong style={{ color: '#f59e0b' }}>A2ACW v2 implication:</strong>{' '}
          A complete adversarial protocol needs three axes: (1) vocabulary translation (catches prior-art
          rediscovery), (2) symbol audit (catches notation collisions — e.g., γ used as three incompatible
          quantities across the framework), (3) null-baseline computation (catches absence-of-evidence claims
          presented as positive evidence — e.g., r=0.98 where the proxy already contains the target). Combined: 6/6 theoretical
          catch rate (self-simulated upper bound). See{' '}
          <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW Protocol &rarr;</Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/open-tensions" />
    </>
  );
}
