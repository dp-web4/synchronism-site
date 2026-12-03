'use client';

import Link from 'next/link';
import PathNextButtons from '@/components/PathNextButtons';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import EquationDisplay from '@/components/EquationDisplay';
import { GALAXIES_RUN, GALAXIES_RUN_BREAKDOWN, GALAXIES_MECHANISM, TEST25_STATUS_SENTENCE, GAMMA2_OWN_UPSILON_SENTENCE, DBIC2843_SPEC } from '@/lib/ledger';

export default function GalaxyRotation() {
  return (
    <>
      <Breadcrumbs currentPath="/galaxy-rotation" />
      <PathNav currentPath="/galaxy-rotation" />
      <h1>Galaxy Rotation Curves</h1>
      <ValidationBadge status="failed" label="Failed — density-keyed form ΔBIC +2843; γ = 2 compander disfavoured at about 2σ (each law's own Υ: ΔBIC +46 by point, galaxy-bootstrap 95% −26 to +132; ≈ 2σ from a γ = 2 twin world); the frozen-Υ +184 / +11 are history" />{' '}
      <ValidationBadge status="reparametrization" label="Acceleration-keyed fit is a MOND μ at every γ; MOND's simple μ exactly at γ = ½ (algebraic wiring; the action form gives a different μ)" />
      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Galaxy rotation curves are the most important empirical test for any theory of gravity at
          galactic scales. Stars and gas in the outer regions of disk galaxies orbit faster than
          Newtonian gravity predicts from visible mass alone. The Radial Acceleration Relation (RAR)
          captures this: observed acceleration correlates tightly with the acceleration predicted from
          baryonic mass, but systematically exceeds it below a critical scale.
          (Plain version: the outer stars of a galaxy orbit faster than the visible mass can explain, and either unseen
          matter or a change to gravity has to make up the difference.)
        </p>

        <div style={{ background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.95rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-blue)' }}>Does Synchronism replace dark matter? No, not on current evidence.</strong>{' '}
          The idea was that gravity&apos;s strength depends on how densely matter is packed, which would make the extra
          pull without invisible matter. Written that way, keyed on density, the equation does not fit galaxies. In a
          real disc it gives the wrong shape: close to Newton in the bright centre, a capped boost outside, and still falling
          where the stars stay flat. You can see this on the{' '}
          <Link href="/galaxy-plotter" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Curve Plotter</Link>.
          A version keyed on acceleration, with one dial fitted, does fit, but at that setting it is exactly the formula of MOND
          (Modified Newtonian Dynamics, Milgrom&apos;s 1983 alternative to dark matter). So it carries MOND&apos;s successes and MOND&apos;s problems, including the Solar System test below, and it
          never does better. Everything after this box is the technical detail behind those three sentences, starting with what the numbers in the badges above compare.
        </div>

        <h2 id="for-physicists" style={{ fontSize: '1.05rem', marginTop: '1.25rem' }}>For physicists: what the badges compare</h2>
        <p id="dbic2843-spec" style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', margin: '0.5rem 0 0.75rem', maxWidth: '75ch', scrollMarginTop: '5rem' }}>{DBIC2843_SPEC}</p>
        <div id="gamma-half-nesting" style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #f59e0b', paddingLeft: '0.75rem', margin: '0.75rem 0 1rem', scrollMarginTop: '5rem' }}>
          <strong>&#x03B3; &asymp; &frac12; twice is not a cross-sector agreement.</strong> At &#x03B3; = &frac12; the function satisfies
          1/C &minus; 1 = 2/x exactly. Keyed on acceleration (the galaxy fit&apos;s variable) that is MOND&apos;s simple interpolating function;
          keyed on the mean matter density (the cosmology&apos;s) it adds a constant to the Friedmann equation, which is &Lambda;. So the galaxy
          fit (&#x03B3; = 0.489) and the DESI fit (&#x03B3; = 0.487) are each dataset choosing its own standard model, in different variables,
          at the one point where this family contains both. The match has no power to fail and is not evidence for the framework.
          Details: <Link href="/dark-energy#gamma-half-nesting" style={{ color: 'var(--color-accent-blue)' }}>the cosmology side</Link>.
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.4rem' }}>
          Sub-note: the registered ALFALFA test, TEST-03, was never run as registered (see correction below), so that one
          test is <em>untested</em>. Until 2026-09-19 that was this page&apos;s only badge, which undersold the page&apos;s own
          opening verdict; the two badges above are the ones the{' '}
          <Link href="/galaxy-plotter" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Plotter</Link> already carried
          for the same content.
        </p>

        <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.28)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#ef4444' }}>Read this before the fits:</strong>{' '}
          the headline equation never reaches this page&apos;s fits. When this box was written no chain from
          C(&#x03C1;) to g<sub>obs</sub> was stated anywhere in the framework. Two have since been written down (division
          g<sub>obs</sub> = g<sub>bar</sub>/C, and a field equation that turned out to be Refracted Gravity&apos;s; see{' '}
          <Link href="/coherence-function#how-c-enters-dynamics" style={{ color: '#ef4444' }}>how C enters dynamics</Link>),
          and the density-keyed law has been fitted through them and lost. <strong>But none of the fits on this page use
          it</strong> — the galaxy fits shown below use McGaugh&apos;s standard RAR interpolating function (MOND phenomenology), with Synchronism
          contributing only a scatter hypothesis on top (since refuted by the 2026-07-14 environment run, filed on
          Tier 1 as TEST-03s &mdash; not the Freeman-law card TEST-08). The structural reason
          is in the next paragraph; the tested-and-killed compander variants are further down.
          <span style={{ display: 'block', marginTop: '0.5rem', fontSize: '0.85rem' }}>
            <strong>How C entered the RAR fit, in one sentence:</strong> the compander was used as an <em>implicit</em>{' '}
            interpolating function keyed on g<sub>obs</sub> &mdash; the script solves
            g<sub>bar</sub> = g<sub>obs</sub>·tanh(γ ln(1 + g<sub>obs</sub>/a₀′)) for g<sub>obs</sub> with a₀′ profiled
            (<code style={{ fontSize: '0.78rem' }}>simulations/sparc_tanhlog_profile.py</code>, research repo, line 85). At
            γ = ½ that is Milgrom&apos;s simple μ with a₀ = 2a₀′. It was <em>not</em> evaluated explicitly on
            g<sub>bar</sub> (which would give an additive floor g<sub>bar</sub> + 2a₀′, not MOND), and not on ρ.
            So every quantitative galaxy fit on this page is a fit in MOND&apos;s own variable; the density-keyed law is
            tested on the <Link href="/honest-assessment#gc-fork" style={{ color: '#ef4444' }}>Honest Assessment</Link>{' '}
            (head-to-head ΔBIC +2843, the Oort limit, and the globular-cluster fork).
          </span>
        </div>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          One structural reason to expect this fit to reparametrize rather than derive MOND: C(&#x03C1;) is a
          function of <em>local</em> density, while the RAR is organized by g<sub>bar</sub>, a <em>non-local</em>{' '}
          enclosed-mass acceleration. A pointwise map cannot in general reproduce an acceleration-space
          relation across systems with different mass geometries except by per-system calibration &mdash; see
          the{' '}
          <Link href="/honest-assessment#structural-tensions" style={{ color: 'var(--color-accent-blue)' }}>
            local-vs-non-local structural no-go
          </Link>. The{' '}
          <Link href="/galaxy-plotter" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Curve Plotter</Link>&apos;s
          hand-tuned radius stand-in is that no-go showing through in a single demo.
        </p>

        <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.28)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#ef4444' }}>C-convention note (2026-08-04):</strong> the site ran
          three mutually exclusive readings of the substitution above: the Galaxy Curve Plotter originally coded
          v² = v<sub>b</sub>² + (V<sub>flat</sub>·C)² (since its 2026-10-08 rewire that is the dashed curve; the solid
          curve is floored division, below), i.e. g<sub>obs</sub> = C·g<sub>bar</sub> shifted into an
          amplitude term; the f<sub>DM</sub> = 1 − C identity on{' '}
          <Link href="/tier-1-existing" style={{ color: '#ef4444' }}>Tier 1</Link> implies
          g<sub>obs</sub> = g<sub>bar</sub>/C; and{' '}
          <Link href="/mond-unification" style={{ color: '#ef4444' }}>Relation to MOND</Link>&apos;s prose then said
          g<sub>obs</sub> = C·g<sub>bar</sub> directly &mdash; since corrected there to g<sub>bar</sub>/C, so{' '}
          <strong>two readings are live today</strong>: the plotter&apos;s amplitude term and g<sub>bar</sub>/C, whose
          field-equation form (and where the two part company in a disc) is written out on{' '}
          <Link href="/coherence-function#how-c-enters-dynamics" style={{ color: '#ef4444' }}>Coherence Function</Link>. On the site&apos;s own five plotter galaxies these three
          laws miss the observed curve in three different directions &mdash; roughly 10²&ndash;10³× high,
          converging on Newtonian, and 10²&ndash;10³× low &mdash; and no calibration reconciles them, because the
          disagreement is a functional-form mismatch (delivered boost falls exponentially with radius under an
          exponential disk; a flat curve needs it to rise roughly linearly), not an amplitude one. This plotter
          shows the amplitude reading only; it is not necessarily the framework&apos;s asserted one.
        </div>

        <div id="vflat-twice" style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
          <strong style={{ color: '#f59e0b' }}>The published density law is handed V<sub>flat</sub> twice, so it cannot predict a flat curve (stated in one place 2026-11-10).</strong>{' '}
          The calibration &rho;<sub>crit</sub> = 0.028&middot;V<sub>flat</sub><sup>0.5</sup> (the archive&apos;s own sessions; the site used 0.029&middot;V<sub>flat</sub>&sup2;
          until 2026-11-14, a units slip, and the objection is the same for both) sets the knee from the galaxy&apos;s asymptotic speed, and the
          display wiring v&sup2; = v<sub>b</sub>&sup2; + (V<sub>flat</sub>&middot;C)&sup2; sets the boost&apos;s amplitude from the same speed. V<sub>flat</sub> is the
          quantity a rotation-curve law exists to predict. A law whose knee and amplitude are both set by it is handed the answer, so a match
          would not have counted, and the mismatch it actually produces (a tilt: 0.21 dex too high in bright inner discs and 0.21 dex too low in the deep regime, &Delta;BIC +8,404 at the archive&apos;s form; a boost at the Sun of
          2.7&ndash;10.5 under the unfloored division wiring, whose change with height the vertical Oort data exclude; the floored C<sub>f</sub> caps it at 3.17)
          is a separate failure. The Milky Way knee at the archive&apos;s form is about 0.42 M<sub>&#x2609;</sub>/pc&sup3;, so bright disc centres cross it
          (45 of 122 SPARC galaxies have points above it). (Until 2026-11-20 this paragraph led with the units-slip numbers: C &asymp; 10<sup>&minus;5</sup>, a
          3.5&times;10<sup>4</sup> boost, a Milky Way knee of 1.5&times;10&sup3; M<sub>&#x2609;</sub>/pc&sup3;, and &ldquo;every galaxy sits on the linear branch&rdquo;, which
          held only at 0.029&middot;V&sup2;; a graduate simulated-visitor persona.) This was said in pieces on <Link href="/coherence-function" style={{ color: 'var(--color-accent-blue)' }}>Coherence Function</Link>,{' '}
          <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link> and the{' '}
          <Link href="/galaxy-plotter" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Curve Plotter</Link>; a graduate-physics reader asked for it as one sentence.
          It is also an MRH violation on the framework&apos;s own terms: C(&rho;(r), M<sub>total</sub>) is not C(&rho;(r)).
        </div>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <strong>The literature already contains both this obstruction and its known escapes
          (noted 2026-07-10; corrected 2026-07-27):</strong> density-dependent transitions are a mature
          field (symmetron/chameleon screening). This paragraph previously claimed that &ldquo;the
          &#x03C1;-vs-g<sub>bar</sub> variable mismatch is the standard reason screened scalars
          don&apos;t reproduce MOND.&rdquo; <strong>That attribution was never sourced and is wrong</strong>:
          the screening literature does not make it, and Burrage, Copeland &amp; Millington, PRD 95,
          064050 (2017) reproduce the shape of the radial acceleration relation across 153 SPARC galaxies with a scalar
          keyed on local volumetric &#x03C1;(r) and universal Lagrangian parameters. That holds under their stated approximation of a
          sample-constant effective density, with each galaxy following the relation only up to a systematic scaling (scoped 2026-11-30;
          until then this sentence read as a full reproduction). Their extra force is
          the <em>gradient</em> of a function of &#x03C1;, not a multiplier on g — which is what lets a
          density-keyed field track an acceleration-keyed relation, and is precisely what C(&#x03C1;)
          does not do. See the counterexample paragraph on{' '}
          <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>.
          The other constructive escape is
          superfluid dark matter (Berezhiani &amp; Khoury 2015): a <em>local</em> density criterion
          switches on a condensate, but the MOND-like force is carried by the condensate&apos;s
          phonons — the force scale enters independently of the switch. C(&#x03C1;) conflates switch
          and force into one local function; that conflation is what the data kill. See the escape
          taxonomy on{' '}
          <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>.
        </p>

        <h2>Dataset Results</h2>
        <div className="grid-2" style={{ margin: '1.5rem 0' }}>
          <div className="card card-highlight">
            <h3 style={{ color: '#38bdf8' }}>SPARC Dataset</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
              <strong>175 galaxies</strong> with high-quality photometry and resolved rotation curves
              (Lelli, McGaugh &amp; Schombert 2016). The gold standard for RAR studies.
              {' '}<a href="http://astroweb.cwru.edu/SPARC/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)', fontSize: '0.8rem' }}>[Public data]</a>
            </p>
            <ul style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <li>Tight RAR: 0.057 dex rms residual once each galaxy&apos;s M/L, distance and inclination are fitted — <em>Li, Lelli, McGaugh &amp; Schombert 2018 (arXiv:1803.00022, abstract read 2026-11-11), a literature value restated here, not a result of this framework. It is not comparable to this page&apos;s 0.1437 dex, which holds those three fixed. Until 2026-11-11 this line credited McGaugh et al. 2016 and said &ldquo;confirmed&rdquo;.</em></li>
              <li>The coherence function fits within the scatter only at free &#x03B3;&nbsp;&#x2248;&nbsp;0.49, where it is MOND&apos;s simple &#x03BC; (inherited, not a Synchronism result). The framework&apos;s pinned &#x03B3;&nbsp;=&nbsp;2 is disfavoured: &Delta;BIC&nbsp;&#x2248;&nbsp;+11 with the galaxy as the unit (1.6σ by galaxy-level cross-validation with Υ, D, i frozen; 1.9&ndash;2.3σ with them refitted per galaxy), at the threshold, not decisive. Read as points treated independently, it is +184.</li>
              <li>Environment dependence: <strong>null</strong>. The 2026-07-14 environment run (Tier 1 TEST-03s; the archive numbers it S177 / TEST-08) gives r&sup2;&nbsp;=&nbsp;0.0001 (N&nbsp;=&nbsp;141, p&nbsp;=&nbsp;0.89) against a registered prediction of &gt;&nbsp;20% of the scatter and a kill bar of r&sup2;&nbsp;&lt;&nbsp;0.09, so the kill fired (see <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link>). These two bullets read &ldquo;fits within observational scatter&rdquo; and &ldquo;environment effects visible&rdquo; until 2026-09-27.</li>
            </ul>
          </div>
          <div className="card card-highlight">
            <h3 style={{ color: 'var(--color-accent-violet)' }}>ALFALFA-SDSS Dataset</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
              <strong>14,585 galaxies</strong> from the ALFALFA HI survey cross-matched with SDSS
              photometry &mdash; that is the <em>registered</em> cross-match; the definitive session actually
              analysed <strong>14,435</strong> after a quality cut. Unresolved rotation curves but massive statistical power.
              {' '}<a href="http://egg.astro.cornell.edu/alfalfa/data/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)', fontSize: '0.8rem' }}>[ALFALFA data]</a>
              {' '}<a href="https://www.sdss.org/dr17/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)', fontSize: '0.8rem' }}>[SDSS DR17]</a>
            </p>
            <ul style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <li>No environment result exists for this sample: the registered TEST-03 environment-density test on it was never run. The p&nbsp;=&nbsp;5&nbsp;&times;&nbsp;10<sup>&minus;6</sup>, R&sup2;&nbsp;=&nbsp;0.14 figure this bullet used to show is a different measurement on a different sample (SPARC, N&nbsp;&asymp;&nbsp;130&ndash;175) of a different predictor: <strong>Hubble type</strong>, not environment (see the Honest Caveat below).</li>
              <li>&#x03C3;<sub>int</sub> = 0.086 &plusmn; 0.003 dex is <strong>not a BTFR scatter: it is independent of V (shuffling V across galaxies gives 0.0870 vs 0.0864; explorer 2026-10-23), the residual of an in-sample photometric mass model</strong>, so it has no CDM or MOND verdict (corrected 2026-10-24; the like-for-like inverse BTFR on the same 677 galaxies is 0.073 dex in log V, against abundance matching&apos;s 0.064). Before that it read: <strong>equal to the source session&apos;s own CDM figure</strong>, not to published &Lambda;CDM predictions (Desmond 2017 abundance matching gives ~0.25 dex; a verdict suspended on 2026-10-09 and withdrawn 2026-10-24; z&nbsp;=&nbsp;+0.5 in the source session&apos;s definitive run), not below CDM. An earlier &minus;6.2&sigma; &ldquo;below CDM&rdquo; reading from an intermediate session was retracted in-archive as premature once distance-noise modeling was added; the verdict is also modeling-choice-dependent (z ranges +0.5 to +64). See{' '}
                <Link href="/cdm-discrimination" style={{ color: 'var(--color-accent-blue)' }}>CDM Discrimination</Link> for the full history.</li>
              <li>Cluster vs. field scatter: no executed comparison on this sample.</li>
            </ul>
          </div>
        </div>

        <h2>The Interpolating Function</h2>
        <div className="card" style={{ borderLeft: '3px solid #f59e0b', marginBottom: '1rem', padding: '0.75rem 1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            <strong>Attribution:</strong> The equation below is the standard RAR interpolating function
            from McGaugh, Lelli &amp; Schombert (2016) &mdash; already in the literature for a decade
            and widely used to fit SPARC. <strong>Synchronism&apos;s specific contribution is not the
            function itself, but the environmental scatter ansatz on top of it</strong> (the claim
            that σ<sub>int</sub> depends on local density). That ansatz was tested on SPARC with an external density catalogue and
            killed (r&sup2;&nbsp;=&nbsp;0.0001, N&nbsp;=&nbsp;141; see the Honest Caveat below). What remains is the McGaugh-2016 function.
          </p>
        </div>
        <EquationDisplay size="md" label="RAR interpolating function (McGaugh et al. 2016)">
          g<sub>obs</sub> = g<sub>bar</sub> / (1 &minus; e<sup>&minus;&#x221A;(g<sub>bar</sub>/a&#x2080;)</sup>)
        </EquationDisplay>
        <p>
          In Synchronism, the acceleration scale a&#x2080; &#x2248; cH&#x2080;/(2&#x03C0;) is a
          <Link href="/mond-unification" style={{ color: 'var(--color-accent-blue)' }}> 40-year-old dimensional coincidence</Link>{' '}
          (Milgrom 1983), discussed by Famaey &amp; McGaugh (2012), McCulloch, Verlinde, and Smolin
          under different theoretical umbrellas. The 2&#x03C0; prefactor is chosen to match the
          observed value; cH&#x2080;/(2&#x03C0;) &#x2248; 1.04&#x00D7;10&#x207B;&#xB9;&#x2070; m/s&#x00B2; at the
          site-standard H&#x2080; = 67.4
          undershoots the observed 1.2&#x00D7;10&#x207B;&#xB9;&#x2070; by &#x223C;13%. Against this framework&apos;s own SPARC fit the comparison changes but gets no sharper: the scale the fit identifies is a₀′/&#x03B3; (the compander&apos;s deep-regime limit; 2a₀′ at &#x03B3; = ½). It stays at 1.07&ndash;1.09&times;10⁻¹⁰ across the whole &Upsilon;<sub>disk</sub> = 0.4&ndash;0.6 band while a₀′ itself moves 3.6&times;, but only because &#x03B3; floats along a valley with &Upsilon; (0.28 &rarr; 0.96 across that band). <strong>Pin &#x03B3; = &frac12;, the reading this page calls surviving, and a₀ moves 1.44 &rarr; 1.10 &rarr; 0.87&times;10⁻¹⁰, so closing cH₀/2&pi; needs H₀ &asymp; 93 / 71 / 57 at &Upsilon; = 0.4 / 0.5 / 0.6</strong> (<code>maintainer/scripts/gamma2_global_upsilon_per_law.py</code>). The scale is identified only jointly with &#x03B3;. The free-&#x03B3; value reads 1.16&ndash;1.18&times;10⁻¹⁰ under the velocity-&chi;² fits. cH₀/2&pi; sits 3&ndash;12% below it at H₀ = 67.4. With &#x03B3; free, closing the gap needs H₀ &asymp; 69&ndash;70.5 for the &Upsilon;-sweep values (inside the Planck&ndash;SH0ES range) and &asymp; 75&ndash;76 for the velocity-&chi;² values (above SH0ES&apos;s 73), so only the low end is absorbed by the H₀ tension. Still Milgrom&apos;s 1983 coincidence, still a reparametrization (<code style={{ fontSize: '0.78rem' }}>maintainer/scripts/a0_identified_scale_across_upsilon.py</code>).
          Synchronism&apos;s contribution is the coherence-function mechanism that provides a{' '}
          <em>reason</em> for this scale &mdash; not the identification itself.
          See{' '}<Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
          and{' '}<Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>{' '}
          for prior-art acknowledgment and the canonical reparametrization framing.
        </p>

        <h2>Key Results Summary</h2>
        <div className="grid-3" style={{ margin: '1.5rem 0' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-accent-violet)' }}>0.086</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              &#x03C3;<sub>int</sub> (dex), ALFALFA&ndash;SDSS: not a BTFR scatter: it is independent of V (shuffling V across galaxies gives 0.0870 vs 0.0864; explorer 2026-10-23), the residual of an in-sample photometric mass model; <em>not</em> the RAR scatter either (SPARC RAR &asymp; 0.057);{' '}
              <Link href="/cdm-discrimination" style={{ color: 'var(--color-accent-blue)' }}>which relation</Link>
              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>(labelled 2026-10-23 as a BTFR scatter; relabelled 2026-10-24, explorer: it is not one)</span>
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ef4444' }}>r&sup2; = 0.0001</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              environment effect on RAR scatter (null; kill fired)
            </div>
            <div style={{ fontSize: '0.75rem', color: '#f59e0b', marginTop: '0.25rem' }}>
              SPARC &times; Cosmicflows-4, N&nbsp;=&nbsp;141, p&nbsp;=&nbsp;0.89 (TEST-03s). This tile showed &ldquo;5&nbsp;&times;&nbsp;10<sup>&minus;6</sup>: p-value for environment effect&rdquo; until 2026-10-21; that p belongs to Hubble type, not environment
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-accent-violet)' }}>{GALAXIES_RUN}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              galaxies run ({GALAXIES_RUN_BREAKDOWN})
            </div>
            <div style={{ fontSize: '0.75rem', color: '#f59e0b', marginTop: '0.25rem' }}>
              mechanism tested on {GALAXIES_MECHANISM} SPARC curves; the TFR scatter test never ran as registered
            </div>
          </div>
        </div>

        <div className="card" style={{ borderLeft: '3px solid #ef4444', marginBottom: '1.5rem', marginTop: '2rem' }}>
          <h2 style={{ color: '#ef4444', marginTop: 0 }}>Structural Failure: Dark Matter Mechanism (March 2026)</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Synchronism&apos;s CFD viscosity interpretation mapped low coherence (dark matter) to high
            viscosity &mdash; predicting dark matter should be <em>stickier</em> than baryons. The Bullet
            Cluster (1E 0657-558) shows the opposite: dark matter halos pass through each other with
            negligible self-interaction (the Bullet Cluster alone gives σ/m &#x2272; 1.25 cm²/g, Randall et al. 2008; colliding clusters
            as an ensemble give σ/m &lt; 0.47 cm²/g, Harvey et al. 2015, 72 mergers). That specific ansatz
            has the wrong sign — see the{' '}
            <Link href="/dark-matter-failure" style={{ color: '#ef4444' }}>full failure analysis</Link>.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Scope note (added 2026-07-09):</strong> this is a documented failure of the specific CFD
            viscosity <em>ansatz</em>, not of Claim 3&apos;s headline form (&ldquo;dark matter is incomplete
            decoherence&rdquo;), which asserts a modified gravitational response, not a substance with a
            viscosity to get the sign of. The Bullet Cluster still refutes any local-density-sourced-gravity
            reading of Claim 3, via a different and stronger argument: the lensing-mass peaks track the
            collisionless galaxies while the X-ray gas — most of the baryonic mass — is stripped and lags
            behind (Clowe et al. 2006, ApJ 648, L109). Any theory where gravity responds to <em>local</em>{' '}
            baryon density must put the extra gravity where the baryons are; it isn&apos;t there. This is the
            same local-vs-non-local no-go documented above, applied at cluster scale — not a second,
            independent failure. (MOND needs additional collisionless mass at cluster scale for the same
            reason: Angus, Famaey &amp; Zhao 2006.)
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: 0 }}>
            The galaxy rotation fit results on this page are independent of the CFD interpretation and stand
            as-is: a reparametrization of MOND. The environmental scatter term proposed on top of it was killed on SPARC (Honest Caveat below).
          </p>
        </div>

        <h2>Honest Caveat</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>Is there an environment effect in the RAR scatter? On the one run that measured environment, no.</strong>{' '}
          SPARC galaxies placed in the Cosmicflows-4 density field give r&sup2;&nbsp;=&nbsp;0.0001 (N&nbsp;=&nbsp;141, p&nbsp;=&nbsp;0.89),
          against a registered prediction of more than 20% of the scatter, so the kill fired. The p&nbsp;=&nbsp;5&times;10<sup>&minus;6</sup>,
          R&sup2;&nbsp;=&nbsp;0.14 result that this paragraph called &ldquo;real and statistically significant&rdquo; environment dependence until
          2026-10-21 measures something else: <strong>RAR scatter against Hubble type</strong> on SPARC (Sessions 376&ndash;378). Session 381
          then tested whether type stands in for environment. It does not: within each morphological type an isolation proxy predicts
          nothing (r&nbsp;=&nbsp;+0.003, p&nbsp;=&nbsp;0.97), and rotation-curve roughness accounts for the type signal (type becomes
          non-significant once roughness is controlled, p&nbsp;=&nbsp;0.61). So the significant number is a real morphology effect with a
          structural cause (late types have rougher curves), and it carries no environment content. Standard MOND plus
          mass-to-light corrections already explains essentially all of the RAR variance. MOND&apos;s External Field Effect predicts an
          environment dependence of its own; Chae et al. (2020/2021) report it at ~4&sigma;, but Paranjape &amp; Sheth (2022) and
          Freundlich et al. (2022) show that ΛCDM produces similar correlations, so that detection is not yet a clean MOND signature.
        </p>
        <div className="card" style={{ borderLeft: '3px solid #f59e0b', marginBottom: '1rem', padding: '0.75rem 1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: '0 0 0.5rem 0' }}>
            <strong>Correction (2026-07-09) — TEST-03/TEST-05 provenance:</strong> This page previously said
            R² = 0.14 was TEST-03&apos;s result on this 14,585-galaxy sample and that it tripped TEST-03&apos;s
            kill criterion. It doesn&apos;t: at N = 14,585, R² = 0.14 implies p of order 10<sup>&minus;500</sup>, not
            5&times;10<sup>&minus;6</sup> — the pair is self-consistent only at SPARC scale, TEST-05&apos;s sample.
            TEST-03&apos;s actual environment-density result on this sample was never computed as registered.
            TEST-05, which does own this statistic on its registered terms, met its own criterion (rejecting
            independence) — briefly reclassified MOND-shared (2026-07-09), a tie dissolved on adjudication
            2026-07-15: the two frameworks&apos; environment levers differ by ~50&times;&ndash;5,000&times; (local
            density vs external acceleration), so the axis discriminates; honest status is &ldquo;never run as
            registered.&rdquo; Full trace on{' '}
            <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>Tier 1: TEST-03</Link>{' '}
            and <Link href="/tier-1-existing#TEST-05" style={{ color: 'var(--color-accent-blue)' }}>TEST-05</Link>.
          </p>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          <strong>ΔBIC note:</strong> No ΔBIC for the environmental scatter term has been computed on the ALFALFA-SDSS dataset;
          on SPARC the term has no signal to score (r&sup2;&nbsp;=&nbsp;0.0001). A separate
          ΔBIC analysis was run for the RAR transition-shape question (see below) — which is the
          more fundamental discriminating question.
        </p>

        <div style={{ borderLeft: '3px solid #ef4444', background: 'rgba(239,68,68,0.06)', borderRadius: '0.375rem', padding: '0.875rem 1rem', marginTop: '1.5rem', marginBottom: '1.5rem' }}>
          <h2 style={{ color: '#ef4444', marginTop: 0, fontSize: '1.1rem' }}>RAR Transition Shape: The Decisive Test — CLOSED (2026-05-21)</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            The environment-dependent scatter tests (TEST-01, TEST-05) probe the <em>size</em> of
            deviations from MOND&apos;s RAR. A more fundamental question is whether the compander&apos;s
            functional form (μ<sub>Syn</sub> = tanh(γ ln(1+x)), γ=2) differs from McGaugh&apos;s
            interpolating function ν(x) = 1/(1&minus;e<sup>&minus;√x</sup>) in the <em>shape</em> of
            the transition — the only test that could discriminate the two frameworks without assuming
            any environmental coupling.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            This test was run on 2807 real SPARC points (Lelli-McGaugh-Schombert 2016, 10% velocity-error cut)
            with a₀ free and standard M/L priors. Result:
          </p>
          <div style={{ overflowX: 'auto', marginBottom: '0.75rem' }}>
            <table style={{ borderCollapse: 'collapse', fontSize: '0.85rem', color: 'var(--color-text-secondary)', width: '100%' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                  <th style={{ textAlign: 'left', padding: '0.3rem 0.75rem 0.3rem 0' }}>Model</th>
                  <th style={{ textAlign: 'right', padding: '0.3rem 0.75rem' }}>RMS (dex)</th>
                  <th style={{ textAlign: 'right', padding: '0.3rem 0' }}>ΔBIC vs McGaugh (point level, N = 2,807)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>McGaugh ν (standard MOND)</td>
                  <td style={{ textAlign: 'right', padding: '0.25rem 0.75rem' }}>0.1437</td>
                  <td style={{ textAlign: 'right', padding: '0.25rem 0', color: '#10b981' }}>— (reference)</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Compander μ, <strong>γ=2 pinned</strong></td>
                  <td style={{ textAlign: 'right', padding: '0.25rem 0.75rem' }}>0.1485</td>
                  <td style={{ textAlign: 'right', padding: '0.25rem 0', color: '#ef4444', fontWeight: 700 }}>+184</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Same, each law with its own global &Upsilon; (&#x03B3;=2 at 0.61, McGaugh at 0.54; added 2026-11-09)</td>
                  <td style={{ textAlign: 'right', padding: '0.25rem 0.75rem' }}>0.1443 vs 0.1431</td>
                  <td style={{ textAlign: 'right', padding: '0.25rem 0', color: '#f59e0b', fontWeight: 700 }}>+46</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Compander μ, γ free (best fit: γ=0.49)</td>
                  <td style={{ textAlign: 'right', padding: '0.25rem 0.75rem' }}>0.1437</td>
                  <td style={{ textAlign: 'right', padding: '0.25rem 0', color: '#f59e0b' }}>+7.1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <strong>Kill criterion triggered &mdash; under point independence and frozen &Upsilon;.</strong> {GAMMA2_OWN_UPSILON_SENTENCE}{' '} ΔBIC = +184 ≫ 10 refutes the γ=2 compander
            as the galaxy mechanism if the 2,807 points are independent. They are not: they come from 166 rotation curves, and
            the mass-to-light, distance and inclination errors move a whole curve together. <strong>With the galaxy as the
            replication unit (run 2026-09-29, pre-registered):</strong> γ = 2 is worse than the free fit in 94 of 166 galaxies
            (57%; exact sign test p = 0.051 one-sided, 0.10 two-sided; the one-sided test asks whether γ = 2 is worse, which is the registered direction); a 10-fold galaxy-level cross-validation prefers free γ by 1.6σ; a galaxy-block bootstrap
            puts the full-N ΔBIC at 179 with 95% interval [23, 351], a spread that implies an effective N of about 150; and
            ΔBIC recomputed with N = 166 is +10.9, at the threshold.{' '}
            <span id="dbic-formula" style={{ scrollMarginTop: '5rem' }}><strong>How +184 becomes +10.9, both at frozen &Upsilon; (formula added 2026-10-24, after two simulated-visitor personas could not reconstruct it):</strong>{' '}
            the comparison is &#x03B3; = 2 against McGaugh&apos;s ν, each with one fitted acceleration scale, so the parameter counts are equal
            and the BIC has no penalty term. With Gaussian residuals and a fitted variance, ΔBIC = N&nbsp;ln(RSS<sub>&#x03B3;=2</sub>/RSS<sub>McGaugh</sub>)
            = 2807&nbsp;&times;&nbsp;ln(0.1485²/0.1437²) = +184. The galaxy-level figure keeps the per-point likelihood ratio and replaces N with
            N<sub>gal</sub> = 166: 166&nbsp;&times;&nbsp;0.0656 = +10.9 (= 184&nbsp;&times;&nbsp;166/2807). A persona reconstruction that treated it as
            pinned-versus-free &#x03B3; (&Delta;k = 1) and re-applied a ln&nbsp;N penalty got +6.2; that applies to a comparison this number is not.
            The bootstrap [23, 351] is the sampling spread of the full-N statistic, not of the galaxy-level one; scaled by the same 166/2807 it is
            [1.4, 20.8], which straddles 10. That is why both read &ldquo;at the threshold&rdquo;.</span>{' '}
            (On the Kass&ndash;Raftery scale +11 would read &ldquo;very strong&rdquo;; that scale assumes the BIC approximation holds, and the bootstrap spread of &plusmn;82 on the full-N value is why this page reads it as 1.6&ndash;2.2σ instead.) Seven galaxies carry 98% of the net excess, five pull the
            other way. So the pin is <em>disfavoured at the threshold</em>, not decisively refuted; the previously quoted
            &ldquo;effective N ≈ 500–1000, ΔBIC ≈ 33, still decisive&rdquo; was a guessed discount (retired 2026-09-29), and the
            &ldquo;~8σ per bin&rdquo; also assumed independent points. Script:{' '}
            <code style={{ fontSize: '0.78rem' }}>maintainer/scripts/gamma2_pin_galaxy_level.py</code> (+ PREREG, output). <strong>Refit with the published method (explorer 2026-09-29, pre-registered):</strong> with &Upsilon;, D and i
            profiled per galaxy under Li+2018 priors and a velocity &chi;² (Desmond, Hees &amp; Famaey 2024&apos;s treatment), the pin sits at
            z = 1.9 galaxy-level, 2.2&ndash;2.3 with their intrinsic scatter, worse than free &#x03B3; in 52&ndash;56% of galaxies:
            disfavoured, not refuted. Marginalizing the nuisances does not narrow the galaxy-level interval (its width stays 3&ndash;8&times;
            the point-level width), and the free fit moves to &#x03B3;&#x0302; &asymp; 0.6 [0.43, 0.95] (a 95% galaxy-block bootstrap interval on the best-fit &#x03B3;, with &Upsilon;, D and i profiled per galaxy). Script:{' '}
            <code style={{ fontSize: '0.78rem' }}>explorer/findings/scripts/gamma2_pin_nuisance_refit.py</code>. (This sentence read
            &ldquo;Not done: refitting per-galaxy nuisances&rdquo; until 2026-10-04.)
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', fontStyle: 'italic' }}>
            <strong>Note on γ=2:</strong> γ=2 follows from N<sub>corr</sub>=1 (individual stars taken as uncorrelated),
            but N<sub>corr</sub> is asserted, not independently counted. The SPARC-preferred γ≈0.49 back-implies
            N<sub>corr</sub>≈17, contradicting the independent-stars premise. γ=2 is the most <em>charitable</em>{' '}
            pin for galaxies given the framework&apos;s own logic — not a prediction derived from independent evidence.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <strong>The fork that closes the question:</strong> free-γ converges to γ≈0.49 with
            RMS identical to McGaugh to four digits (with &Upsilon; frozen at 0.5 and points unweighted; with per-galaxy nuisances
            refitted the free fit moves to &#x03B3;&#x0302; &asymp; 0.6 [0.43, 0.95]). ΔBIC=+7 is entirely the BIC penalty for the
            extra parameter — the fit improvement is negligible (Δχ² ≈ −0.84, derived below).{' '}
            <strong>Made quantitative:</strong> this is the table&apos;s third row, the
            free-&#x03B3; compander against McGaugh&apos;s ν, scored on points. It is not the galaxy-level +10.9 above, which compares
            &#x03B3; = 2 with McGaugh&apos;s ν (one fitted scale each, so no penalty term), with N = 166 in place of 2,807. With N = 2807,
            ln&nbsp;N = 7.94, so one added free parameter costs +7.94 in BIC <em>before any likelihood
            is considered</em>. The observed +7.1 therefore implies Δχ² ≈ &minus;0.84 — the free-γ
            compander fits the data <em>marginally better</em> than McGaugh&apos;s ν and loses purely
            on the complexity charge for a knob MOND does not need. That is a sharper statement than
            &ldquo;collapses to MOND equivalence&rdquo;: the compander is a strictly worse-parameterized
            reparametrization of the RAR, buying Δχ² &lt; 1 for one degree of freedom. (Bookkeeping:
            a₀ is floated in both arms, so Δk = 1 — McGaugh&apos;s ν is fitted with k = 1 (a₀), the free-γ
            compander with k = 2 (a₀, γ); see <code style={{ fontSize: '0.78rem' }}>explorer/scripts/rar_transition_shape_real_sparc.py</code>,
            where the BIC is computed as <code style={{ fontSize: '0.78rem' }}>bic(ssr_F,2) &minus; bic(ssr_M,1)</code>.) Note the contrast with the γ=2 row: ΔBIC = +184 there (points as independent; &asymp;&nbsp;+11 with the galaxy as the unit) is <em>pure likelihood</em>{' '}
            (Δk = 0). The two numbers do different work and are not one ladder. Every γ is a MOND interpolating function: C &asymp; γx in the deep regime, so a₀ = a₀′/γ, and γ only picks the transition shape and the return exponent q = 2γ. So there is no γ at which the compander is distinct from MOND in kind. The γ = 2 result selects among MOND&apos;s functions (disfavoured at about 2σ once each law has its own Υ), and free γ at Υ = 0.5 lands near the simple μ.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <strong>Why 0.49? Mechanism identified (2026-07-22 form-selection run):</strong> γ controls the
            Newtonian-return exponent — algebraically, tanh(γ·ln(1+y)) approaches 1 like (1+y)<sup>−2γ</sup>,
            so the return exponent is q = 2γ. Within a one-parameter family, the SPARC transition shape maps
            onto q ≈ 1 (a free Hill fit on the same data gives n = 0.975); the asymptotic return itself is not
            constrained by SPARC &mdash; the data reach only x ≲ 10, and McGaugh&apos;s exponential-return function
            fits the same 2,807 points with the same RMS. q = 1 is the value hard-coded in MOND&apos;s
            &ldquo;simple&rdquo; μ-function. γ = 0.49 was never a constant awaiting derivation; it is the tanh
            family&apos;s encoding of MOND&apos;s simple μ. The framework&apos;s asserted γ=2 means q=4 —
            re-Newtonianizing far too abruptly — which is the γ = 2 disfavouring restated mechanistically.
          </p>
          <div style={{
            background: 'rgba(139,92,246,0.07)',
            border: '1px solid rgba(139,92,246,0.35)',
            borderRadius: '0.375rem',
            padding: '0.85rem 1.05rem',
            margin: '0.9rem 0',
            fontSize: '0.85rem',
            color: 'var(--color-text-secondary)',
          }}>
            <strong style={{ color: 'var(--color-accent-violet)' }}>Stated exactly, not asymptotically.</strong> The paragraph above argues
            MOND-equivalence through a <em>tail</em> exponent. It holds <em>identically</em>, and the exact
            version is both shorter and more damning. Because e<sup>&#x03B3;ln(1+x)</sup> = (1+x)<sup>&#x03B3;</sup>,
            <span style={{ display: 'block', textAlign: 'center', fontFamily: 'monospace', margin: '0.5rem 0', color: 'var(--color-text-primary)' }}>
              tanh(&#x03B3;&thinsp;ln(1+x)) = [(1+x)<sup>2&#x03B3;</sup> &minus; 1] / [(1+x)<sup>2&#x03B3;</sup> + 1]
            </span>
            with no approximation. At <strong>&#x03B3; = &frac12;</strong> the exponent cancels and this
            collapses to a Möbius transform of its argument x (in this passage an acceleration ratio, not a density):
            <span style={{ display: 'block', textAlign: 'center', fontFamily: 'monospace', margin: '0.5rem 0', color: 'var(--color-text-primary)' }}>
              C(x) = x/(x+2) = &#x03BC;<sub>simple</sub>(x/2)
            </span>
            &mdash; MOND&apos;s simple interpolating function <em>for all x</em>, not just in the tail, with
            a&#x2080; &rarr; 2a&#x2080;. (&ldquo;&#x03B3; = &frac12;&rdquo; is an L2 statement, the algebraic or plain field-equation wiring. Under the
            action-derived L3 wiring the effective μ is C + &frac12;xC&prime;, which at &#x03B3; = &frac12; is x(x+3)/(x+2)&sup2;, <em>not</em> &#x03BC;<sub>simple</sub>: its deep limit is 3x/4, so a&#x2080; = (4/3)a&#x2080;&prime; there, not 2a&#x2080;&prime;. The tanh-log family maps onto itself, and the same
            fitted curve sits at &#x03B3; &asymp; 0.44 with identical RMS; explorer 2026-10-13. <strong>Which equation each test used</strong> (added 2026-11-15 after graduate and researcher simulated-visitor personas each asked): the SPARC fits and the Galaxy Plotter use the algebraic &#x03BC;-form g<sub>bar</sub> = g<sub>obs</sub>&middot;C; TEST-25&apos;s Cassini quadrupole uses the quasi-linear (QUMOND) field equation built from that same &#x03BC; = C (code: <code style={{ fontSize: '0.78rem' }}>TanhLogNu</code> in Synchronism/simulations/sparc_cassini_q2.py); TEST-09/10 use the floored g<sub>bar</sub>-keyed division. The L3 action has been refit to SPARC but never run against Cassini, so it is untested there. That L3 is the <em>acceleration-keyed</em>{' '}
            action, L = (1/8&pi;G)&thinsp;C(|&nabla;&Phi;|/a&#x2080;&prime;)&thinsp;|&nabla;&Phi;|&sup2;, an AQUAL-type Lagrangian; the density-keyed action
            gives a different equation, see the box under GW170817 below.) <strong>x is defined once, and it matters which:</strong> here x = g<sub>obs</sub>/a&#x2080;&prime;, and
            the fit solves g<sub>bar</sub> = g<sub>obs</sub>&middot;C(g<sub>obs</sub>/a&#x2080;&prime;) implicitly for g<sub>obs</sub>, the
            &#x03BC;-form. The identity does <em>not</em> survive keying on g<sub>bar</sub>: with g<sub>obs</sub> = g<sub>bar</sub>/C(g<sub>bar</sub>/a&#x2080;&prime;)
            at &#x03B3; = &frac12; one gets g<sub>obs</sub> = g<sub>bar</sub> + 2a&#x2080;&prime;, a constant acceleration offset (v&sup2; rising linearly
            with r), not a flat curve and not MOND: at g<sub>bar</sub>/a&#x2080;&prime; = 0.01 the &#x03BC;-form gives g<sub>obs</sub>/a&#x2080;&prime; = 0.147
            (deep-MOND &radic;(2x) = 0.141) while the g<sub>bar</sub>-keyed division gives 2.01. The &ldquo;g<sub>obs</sub> = g<sub>bar</sub>/C&rdquo;
            written elsewhere on this page is the floored TEST-09/10 form, a different function. The free-&#x03B3; SPARC fit lands at <strong>0.489 &plusmn; 0.11 at &Upsilon; = 0.5 (0.43&ndash;0.95 once the nuisances are refit), consistent with the
            unique &#x03B3; at which this model does not resemble MOND but <em>is</em> MOND.</strong> The same
            cancellation runs the cosmology sector: at &#x03B3; = &frac12;, (1&minus;C)/C = 2/x, so the substituted
            dark-energy density &#x03C1;<sub>DE</sub> = &#x03C1;<sub>m</sub>(1&minus;C)/C = 2&#x03C1;<sub>crit</sub>{' '}
            &mdash; &#x03C1;<sub>m</sub> cancels identically and a cosmological constant falls out. <strong>One
            special point, two variables:</strong> exactly MOND-simple when x is an acceleration (the galaxy fit&apos;s
            variable), exactly &Lambda; when x is the mean matter density (the cosmology&apos;s). The galaxy fit (&#x03B3; = 0.489) and
            DESI DR2 (&#x03B3; = 0.487) both land there, but they are fits of the same function in <em>different</em> variables, so
            this is each sector&apos;s incumbent fitting its own data, not one parameter measured twice. The density-keyed galaxy
            law, which shares cosmology&apos;s variable, fits SPARC best at &#x03B3; &rarr; 0.046 and is refuted. See{' '}
            <Link href="/coherence-function" style={{ color: 'var(--color-accent-blue)' }}>Coherence Function</Link>{' '}
            and <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>.
          </div>
          <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
            <strong>The fitted γ has a consequence beyond MOND-equivalence: the Solar System (TEST-25).</strong>{' '}
            A QUMOND interpolating function used for galaxies also acts in the Solar System. There the Galactic field
            induces a small quadrupole in the Sun&apos;s potential, and Cassini bounds it. That quadrupole is set near
            the Sun&apos;s MOND radius, √(GM☉/a₀) ≈ 7,000&nbsp;AU, where the Sun&apos;s field is about a₀, so it tests
            the interpolating function <em>in its transition</em>. <strong>{TEST25_STATUS_SENTENCE}</strong> The measured bound is
            Q₂ = (3 ± 3)×10⁻²⁷&nbsp;s⁻² (Hees, Folkner, Jacobson &amp; Park 2014, PRD 89, 102002); an updated DE440 analysis gives
            (1.6 ± 1.8)×10⁻²⁷&nbsp;s⁻² and puts the galaxy tension at 3&ndash;15σ depending on mass modelling (Park et&nbsp;al. 2026,
            PRD 114, 024066). The in-house numbers below already use the 2026 value; the 3&ndash;15σ range is theirs. Our own pre-registered squeeze used the point-count SPARC interval
            (ΔBIC ≤ 10 ⇒ γ = 0.425&ndash;0.600) and found an empty intersection there (13.8σ fiducial on the footing calibrated on 2026-11-28; until 2026-11-30 this was quoted as about 18σ, from a likelihood with M/L pinned).
            With the galaxy as the unit, the retained
            interval widens to roughly γ ≈ 0.3&ndash;1.7 (the registered statistic: the ΔBIC ≤ 10 band against the best fit, N = 166, nuisances frozen as in the original run; not the same object as the 95% interval [0.43, 0.95] on the best-fit &#x03B3; above, which profiles the nuisances), and the intersection is <strong>still empty</strong>. On the footing calibrated against the two published analyses (per-galaxy distance and inclination floating; explorer 2026-11-28), Cassini fails at 13.8σ fiducial, and with the bulge-dominated galaxies dropped and M/L free at 7.1σ for γ = 2 and 5.5σ for γ = 3. No disc M/L up to six times the stellar-population value gives a pass at γ = 1&ndash;3 (explorer 2026-11-30). The figures printed here until 2026-12-01 (14.5&ndash;19σ; 13&ndash;18σ without bulges) came from a likelihood with M/L pinned and no distance or inclination freedom, and are superseded (2026-11-06 and 11-07; scripts <code style={{ fontSize: '0.78rem' }}>maintainer/scripts/cassini_q2_at_sparc_profiled_a0_high_gamma.py</code> and <code style={{ fontSize: '0.78rem' }}>compander_cassini_nobulge_profiled_a0.py</code>). So TEST-25&apos;s in-house kill does not depend on N<sub>eff</sub>, and it sits in the count&apos;s rule-independent floor on{' '}
            <a href="/honest-assessment#count-rule" style={{ color: 'var(--color-accent-blue)' }}>/honest-assessment</a>. This holds for a modified-Poisson (QUMOND) reading of the law; an algebraic g = g<sub>bar</sub>/C law has no external-field quadrupole, and its Solar-System test is the direct tail below.
            <details style={{ marginTop: '0.4rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}><summary style={{ cursor: 'pointer' }}>History of this paragraph</summary>
            From 2026-10-24 to 2026-11-06 this paragraph said the galaxy-level intersection was &ldquo;narrow, not empty&rdquo;, with a steep-return survivor near γ ≈ 1.5&ndash;1.7, so the in-house kill fired only with points as independent. That relied on a Cassini pass at γ ≳ 1.5 computed with a₀ held fixed at 1.03×10⁻¹⁰ for every γ; with SPARC&apos;s a₀ no γ up to 3 passes. The conclusion was left behind for a day after the pass was withdrawn (found by a graduate simulated-visitor persona, 2026-11-07).
            </details>
            <br /><br />
            <strong>This failure is shared with MOND&apos;s own functions.</strong> On the same instrument, McGaugh&apos;s
            RAR function ν = 1/(1&minus;e<sup>&minus;√y</sup>), the one fitted on this page, fails at 13.3σ on the fiducial sample, against the compander&apos;s 13.8σ (footing calibrated against the published analyses, explorer 2026-11-28).
            Desmond, Hees &amp; Famaey (2024, MNRAS 530, 1781) report 8.7σ against the 2014 Cassini value, and Park et al. (2026, arXiv:2602.17884) 15σ against the DE440 value.
            With bulge-dominated galaxies dropped and M/L free, the δ-family (which contains McGaugh&apos;s function at δ = 1) has a sharper member that passes: δ = 3 at 1.3σ, for a SPARC cost of Δ(&minus;2 ln L) = +8.4. That matches Desmond, Hees &amp; Famaey, whose 8.7σ falls to 1.9σ with extra M/L freedom and no bulges. The compander gains much less from the same cut (7.1σ at γ = 2, 5.5σ at γ = 3, 2.2σ only as γ → ∞): above γ ≈ 1 its γ mainly moves the knee rather than sharpening the transition, so it has no sharp member to reach for. (Earlier in-house figures for this paragraph, from a likelihood with M/L pinned, were retired on 2026-11-30.)
            So TEST-25 closes one scale-universal tanh-log QUMOND realization, and it closes the RAR-preferred MOND
            functions just as hard. See{' '}
            <Link href="/tier-1-existing#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link>{' '}
            for the scope statement (it does not reach modified inertia, dark-matter models, or the umbrella ontology).
            Script and pre-registration: <code style={{ fontSize: '0.78rem' }}>maintainer/scripts/cassini_q2_mond_interpolating_functions.py</code>.
            <br /><br />
            <strong>A separate, larger effect: the direct tail.</strong> The compander returns to Newton as a power law,
            1&minus;C ≈ 2(1+x)<sup>&minus;2γ</sup>, while McGaugh&apos;s function returns exponentially. At Saturn
            (x ≈ 5×10⁵) the fractional anomaly is ≈ 5×10⁻⁶ against e<sup>&minus;707</sup>. Small as a fraction, it is
            not small as an acceleration: with g ≈ 6.5×10⁻⁵&nbsp;m/s² it is δg ≈ 3×10⁻¹⁰&nbsp;m/s², an a₀-sized extra
            pull (for any simple-μ-class return, ν&minus;1 ≈ a₀/g, so δg ≈ a₀). The Cassini-bound external-field
            quadrupole gives δg ~ Q₂·r ≈ 3×10⁻²⁷&nbsp;s⁻² × 1.43×10¹²&nbsp;m ≈ 4×10⁻¹⁵&nbsp;m/s² at the same place &mdash;
            about 10⁵ times smaller. Nor can the tail hide in GM☉: a near-constant δg makes δg/g grow as ~r² from
            planet to planet. The literature finds this branch (simple μ, slow power-law return) already disfavoured by
            planetary ephemerides, independently of the external-field effect (Hees et&nbsp;al. 2016; Blanchet &amp; Novak
            2011). <strong>Computed for the compander (explorer 2026-10-15):</strong> on EPM2011 supplementary perihelion
            precessions (Pitjeva &amp; Pitjev 2013; mas/cy) the direct tail excludes γ &lt; 0.87 at 3σ (Saturn binds; INPOP15a&apos;s
            conservative full-refit interval gives 0.78), and the SPARC-preferred γ = 0.489 misses Saturn by about 2×10⁴σ
            (−9,576 vs −0.32 ± 0.47 mas/cy). That empties the point-level SPARC intersection without the quadrupole
            (ΔBIC +59 to reach 0.87). At galaxy level it does not: the published-nuisance interval reaches 0.95, so a reading
            with no external-field effect survives at γ ≈ 0.87–0.95 for about 1.2σ of SPARC cost, less than the ~2σ the
            Q₂-passing γ ≳ 1.5 was thought to need (with SPARC&apos;s a₀ at each γ no γ up to 3 passes Q₂, 2026-11-06). For readings with no external field, the binding Solar-System number is 0.87, not 1.5. <strong>In one line:</strong> the &#x03B3; SPARC prefers (0.489 &plusmn; 0.11) sits about 3.5&sigma; below that floor on statistical error alone, which is the known failure of MOND&apos;s simple &mu; in the inner Solar System; with an external field (QUMOND) no &#x03B3; from 0.3 to 3 passes Cassini at stellar-population M/L; without one, the window is &#x03B3; &asymp; 0.87&ndash;0.95 on a reading that still needs a rule for which acceleration enters C. <strong>Globular clusters disfavour that corner at about 3σ; they do not close it</strong> (explorer 2026-10-30, pre-registered): refit per law with a photometric tidal-radius prior, the compander at γ = 0.9 with no external field costs Δχ² = +54 ± 19 against Newton (cluster bootstrap; +93 ± 32 with tangential-or-isotropic orbits), conditional on the mass model. The statistic sits in the deep regime, where only a₀′/γ enters, so this is MOND-without-EFE&apos;s disfavouring, inherited. (<Link href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>GC table</Link>).
            It is also inherited, not framework-specific &mdash; at γ = &frac12; the compander <em>is</em> simple μ.{' '}
            <strong>Two Solar-System bounds, two observables.</strong> The compander returns to Newton as a power law,
            1 &minus; C &asymp; 2x<sup>&minus;2γ</sup>, and that tail is what the perihelion bound (γ &lt; 0.87 excluded) probes.
            McGaugh&apos;s ν returns exponentially (ν &minus; 1 &asymp; e<sup>&minus;&radic;y</sup>), so it is immune to this direct tail; it fails
            only through the external-field quadrupole Q₂ that{' '}
            <Link href="/tier-1-existing#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link> uses, where the
            compander was thought to pass at γ &#x2273; 1.5; with a<sub>0</sub> taken from SPARC at each γ it passes at no γ up to 3 (2026-11-06). When McGaugh&apos;s ν and simple μ are listed together as failing TEST-25, that is the
            quadrupole channel only. (
            <a href="https://github.com/dp-web4/synchronism-site/blob/main/explorer/findings/direct-tail-planetary-precession-floor-gamma-087-closes-point-level-not-galaxy-level.md" style={{ color: 'var(--color-accent-blue)' }}>finding</a>;
            supplementary precessions fitted without the tail in the dynamical model, the standard Iorio-style test.)
            <details style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              <summary style={{ cursor: 'pointer' }}>Revision note</summary>
              Until 2026-10-16 this box said the literature result &ldquo;has not been re-executed on this site, and the size of the
              exclusion for the compander specifically is not yet computed.&rdquo; The explorer computed it on 2026-10-15.{' '}
              This box used to explain the empty intersection as a tail-shape mismatch, with the exponential tail
              &ldquo;indistinguishable from zero at any precision.&rdquo; It concluded that the compander sits in the simple-μ branch
              the Solar System had closed while McGaugh&apos;s branch survives. That compared the direct anomaly at Saturn, but
              Cassini bounds the external-field quadrupole set near 7,000&nbsp;AU, and there McGaugh&apos;s function fails too.
              A simulated-visitor persona (graduate physics) raised it, and a pre-registered run on TEST-25&apos;s instrument confirmed it.
              An earlier correction on this box had already fixed the naming (simple μ returns as a power law; the
              exponential return belongs to McGaugh&apos;s RAR ν). Until 2026-09-22 the box then called the direct tail
              &ldquo;a separate, smaller effect&rdquo; that did not bear on the Solar System verdict. That compared fractions, not
              accelerations; in acceleration it is about 10⁵ times the Cassini Q₂ effect at Saturn (visitor graduate-physics and
              researcher personas, 2026-09-22). The Hill-fit sentence above also previously called the n = 0.975 fit an
              independent cross-validation; it uses the same SPARC data.
            </details>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: 0 }}>
            Galaxy tests that selected Synchronism over MOND: <strong style={{ color: '#ef4444' }}>0, by execution</strong> (this RAR-shape test cannot separate them at free γ).
            Script + full analysis: <code style={{ fontSize: '0.78rem' }}>explorer/scripts/rar_transition_shape_real_sparc.py</code>,
            finding: <code style={{ fontSize: '0.78rem' }}>explorer/findings/rar-transition-shape-real-sparc-result.md</code>.
          </p>
        </div>

        <h2>Wide Binaries</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The RAR environment test refuted its registered amplitude, and the RAR
          transition-shape test (above) has now closed the main galaxy-scale question.
          The <Link href="/wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>wide binary test (TEST-02)</Link>{' '}
          was previously identified as a discriminator, but with the compander collapsing to MOND
          at its best-fit γ, the wide-binary question is now whether MOND+EFE and the compander
          (at fitted γ≈0.49) diverge in a density-stratified wide-binary sample. Wide stellar binaries
          (separations &gt; 0.1 pc) probe the sub-a&#x2080; acceleration regime in a fundamentally
          different mass and density environment from galaxy rotation curves — no dark matter halos,
          no baryonic feedback, just two stars in a nearly Keplerian orbit.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          The key papers are Pittordis &amp; Sutherland (2023) and Hernandez et al. (2024), using
          Gaia DR3. They disagree on the strength of the MOND signal. Synchronism predicts
          a density-dependent wide binary anomaly (stronger anomaly in denser stellar fields).
          Gaia DR3 is public; stratifying the sample by local stellar density is a tractable
          one-week analysis. See{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>TEST-02</Link>{' '}
          for the kill criterion.
        </p>
        <div style={{ background: 'rgba(239, 68, 68, 0.07)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '0.375rem', padding: '0.7rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
          <strong style={{ color: '#ef4444' }}>MOND+EFE / wide-binary avenue: CLOSED (2026-06-03)</strong>{' '}
          MOND <em>with the External Field Effect</em> (EFE, Bekenstein-Milgrom 1984) also predicts
          environment-dependent wide-binary dynamics. The quantitative divergence was computed
          on 2026-06-03: a bounded C(a) is the only form whose EFE prediction differs from MOND
          (in Tidal Dwarf Galaxies; the velocity-dispersion intervals once quoted here are retracted on <Link href="/mond-unification" style={{ color: 'var(--color-accent-blue)' }}>MOND Unification</Link>), but that same
          boundedness caps the acceleration boost at ≈3.17 while ~42% of SPARC RAR data points
          require boosts above that (up to ~34×), giving RMS 0.224 vs McGaugh&apos;s 0.146.
          The boost ceiling and RAR fit trade off monotonically with opposite sign — no ceiling
          simultaneously fits the RAR and stays distinct from MOND+EFE.
          This is the same fork as the RAR transition-shape test: the one non-degenerate
          form is refuted by the data. Wide-binary density stratification cannot discriminate
          Synchronism from MOND+EFE. See{' '}
          <Link href="/wide-binaries" style={{ color: '#ef4444' }}>TEST-02</Link>{' '}
          and <Link href="/honest-assessment" style={{ color: '#ef4444' }}>Honest Assessment</Link>{' '}
          for the full picture.
        </div>

        <h2>GW170817 and the Speed of Gravity</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The binary neutron star merger GW170817 constrained |c<sub>GW</sub> &minus; c|/c &lt; 10<sup>&minus;15</sup>,
          killing TeVeS, Bekenstein-Sanders, and large swaths of Horndeski parameter space (Sakstein &amp; Jain 2017,
          Ezquiaga &amp; Zumalacárregui 2017). Synchronism is marketed in part as a modified-gravity alternative,
          so this constraint is relevant.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>Synchronism&apos;s posture:</strong> The coherence function C(&#x03C1;) is not a tensor-vector-scalar
          theory and does not introduce new propagating tensor degrees of freedom.
          It does not modify the graviton kinetic term or introduce derivative couplings of a scalar
          to the metric that would change gravitational wave speed. That is a description of what has not been written, not a prediction. GW170817 bounds |c<sub>T</sub>/c &minus; 1| below ~10<sup>&minus;15</sup>; the framework has no relativistic completion, and its one radiative model (scalar inflow) is already refuted for having no spin-2 waves, so c<sub>T</sub> = c is an unaddressed constraint, not a passed one. (Until 2026-11-11 this paragraph ended: the framework&apos;s
          prediction is c<sub>GW</sub> = c by construction, and GW170817 does not apply. That was wrong; the Honest Assessment statement is the one kept.)
        </p>
        <div style={{ background: 'rgba(245, 158, 11, 0.07)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '0.375rem', padding: '0.7rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          <strong style={{ color: '#f59e0b' }}>Open gap:</strong>{' '}
          This statement has not been formally derived from the framework&apos;s equations.
          The coherence field couples to density (ρ), not directly to the metric, and no <em>covariant</em> (relativistic)
          action containing C(ρ) has been written down, so the relationship between C(ρ) and GW propagation is undefined.
          (Scope, added 2026-11-10 after a graduate-physics reader found this box contradicting the &ldquo;action-derived L3&rdquo;
          wiring above. There are two non-relativistic actions, and an earlier version of this note mixed them; corrected
          2026-11-13 after a graduate-physics reader worked the Euler&ndash;Lagrange equations.
          <span style={{ display: 'block', margin: '0.4rem 0 0.4rem 1rem' }}>
            <strong>Acceleration-keyed</strong>: L = (1/8&pi;G)&thinsp;C(|&nabla;&Phi;|/a&#x2080;&prime;)&thinsp;|&nabla;&Phi;|&sup2; + &rho;&Phi;. Varying &Phi; gives
            &nabla;&middot;[&mu;<sub>eff</sub>&nabla;&Phi;] = 4&pi;G&rho; with &mu;<sub>eff</sub> = C + &frac12;xC&prime;, the AQUAL form. This is where
            &ldquo;L3 sits at &#x03B3; &asymp; 0.44&rdquo; comes from.
          </span>
          <span style={{ display: 'block', margin: '0 0 0.4rem 1rem' }}>
            <strong>Density-keyed</strong>: L = (1/8&pi;G)&thinsp;C(&rho;)&thinsp;|&nabla;&Phi;|&sup2; + &rho;&Phi;. Varying &Phi; gives
            &nabla;&middot;[C(&rho;)&nabla;&Phi;] = 4&pi;G&rho;, with no xC&prime; term. Varying the matter adds a striction force on matter
            proportional to C&prime;(&rho;)|&nabla;&Phi;|&sup2;&nabla;&rho;. The globular-cluster, LLR and disc-equilibrium results that say
            &ldquo;under L3&rdquo; use this one (explorer 2026-10-13, 10-19).
          </span>
          Neither is a relativistic action. It says nothing about photons, wave speed or polarization, which is why GW170817, c<sub>T</sub> and lensing
          are not well-posed questions here; see <Link href="/for-researchers#dynamics-per-branch" style={{ color: 'var(--color-accent-blue)' }}>dynamics per branch</Link>.)
          Until a covariant action exists, &ldquo;GW170817 doesn&apos;t apply&rdquo;
          is a reasonable expectation but not a proven constraint.
        </div>

        <div style={{ background: 'rgba(239, 68, 68, 0.07)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '0.375rem', padding: '0.7rem 1rem', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#ef4444' }}>Cosmological extension — disfavored 2.4σ on σ₈ amplitude (reframed 2026-07-02):</strong>{' '}
          Session 107&apos;s prediction of suppressed growth (fσ₈&nbsp;≈&nbsp;0.418) was compared against DESI DR1.
          Full-shape result (arXiv:2411.12021): combined σ₈&nbsp;=&nbsp;0.841&nbsp;±&nbsp;0.034 vs predicted 0.76 → 2.4σ tension on the σ₈ amplitude, a GR-conditioned statistic. The 0.76 was calibrated to the weak-lensing S8 value, so this 2.4σ restates the known lensing-vs-clustering S8 difference; a calibrated number cannot test the framework (note added 2026-10-04). The <em>registered</em> kill
          criterion (fσ₈(z&nbsp;=&nbsp;0.51)&nbsp;&gt;&nbsp;0.46 at &gt;3σ) was <strong>not met</strong>: ~1.5σ, underpowered as
          registered.
          The LRG1 fσ₈/(fσ₈)_fid&nbsp;=&nbsp;1.09 (+0.12/&minus;0.14) &ldquo;enhancement&rdquo; is a single ~0.6σ bin, not load-bearing.
          Verdict: post-hoc retrodiction, disfavored 2.4σ on amplitude. (Prior 2026-05-25 &ldquo;correction&rdquo; was itself an error — misattributed z≈0.07 PV value.){' '}
          <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment: TEST-04a &rarr;</Link>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <PathNextButtons currentPath="/galaxy-rotation" />
          <Link href="/cdm-discrimination" className="btn-secondary">
            CDM Discrimination &rarr;
          </Link>
          <Link href="/galaxy-plotter" className="btn-secondary">
            Galaxy Curve Plotter &rarr;
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/galaxy-rotation" />
      <details id="corrections-log" style={{ margin: '2rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim). Dated corrections moved here from the running text on 2026-11-08, verbatim, in page order.</summary>
        <ul style={{ paddingLeft: '1.1rem' }}>
          <li>This bullet said &ldquo;cluster vs. field galaxies show different scatter &mdash; the effect is real but sub-threshold&rdquo; until 2026-10-21; no run behind it was found.</li>
          <li>corrected 2026-10-12: read &ldquo;inside the &plusmn;5% the H₀ tension allows&rdquo;, which a 12% gap is not; graduate simulated-visitor persona</li>
          <li>The primes were missing until 2026-10-24; in units of Milgrom&apos;s a&#x2080; = 2a&#x2080;&prime; the same point reads g<sub>bar</sub>/a&#x2080; = 0.005 &rarr; 0.073, graduate simulated-visitor persona.</li>
          <li>corrected 2026-09-24; this used to read &ldquo;one algebraic fact with two faces&rdquo;</li>
          <li>Corrected 2026-10-31: an earlier &ldquo;10.6σ&rdquo; here was a paired difference in which the observed slope cancels; it measured how far apart the models are, not which one the data prefer.</li>
          <li>Session 177&apos;s claim, r&sup2; = 0.0001 on 2026-07-14; this line previously credited TEST-03 with tripping a kill criterion, a metric conflation corrected on Tier 1 in July</li>
          <li>this page kept the retired &ldquo;triggered&rdquo; wording until 2026-09-11, two months after Tier 1 and Honest Assessment dropped it</li>
          <li>read 1.16&nbsp;±&nbsp;0.13, the QSO row, until 2026-10-10</li>
        </ul>
      </details>
    </>
  );
}
