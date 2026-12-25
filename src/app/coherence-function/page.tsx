'use client';

import Link from 'next/link';
import PathNextButtons from '@/components/PathNextButtons';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import EquationDisplay from '@/components/EquationDisplay';

export default function CoherenceFunction() {
  return (
    <>
      <Breadcrumbs currentPath="/coherence-function" />
      <PathNav currentPath="/coherence-function" />
      <h1>The Coherence Function</h1>
      <ValidationBadge status="failed" label="Failed as a density law on galaxies" />{' '}
      <ValidationBadge status="reparametrization" label="Keyed on acceleration: a MOND formula" />
      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.4rem 0 0' }}>
        <strong>What the two labels mean.</strong> Keyed on density, the curve fits the SPARC galaxy rotation curves far worse
        than the same curve keyed on acceleration: &Delta;BIC +2843 (&Delta;BIC is a fit score; positive means worse, and above 10
        is usually called very strong), or +8,404 at the archive&apos;s own knee law. Keyed on acceleration, it is one of MOND&apos;s
        interpolating functions at every &#x03B3; (the &ldquo;simple&rdquo; one at &#x03B3; = &frac12;). Keyed on the mean cosmic density, it
        reproduces a cosmological constant &Lambda; at &#x03B3; = &frac12;.
      </p>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Before the math: <strong>coherence</strong> measures how collectively particles behave.
          Steam has low coherence (random motion). In the intuition the framework started from, a crystal has high coherence (a
          rigid lattice). <strong>This function does not see order, only density.</strong> Ice floats, so it is less dense than liquid
          water, and on this formula C(ice) &lt; C(water). The same happens inside liquid water: its most ice-like patches are its least dense, so they
          score lowest. Order lies in how the molecules are arranged, not in the average density. The formula assigns a value along that spectrum from density alone.
        </p>

        <EquationDisplay size="lg" label="The Synchronism coherence function">
          C(&#x03C1;) = tanh(&#x03B3; &middot; ln(&#x03C1;/&#x03C1;<sub>crit</sub> + 1))
        </EquationDisplay>
        <p id="gamma-half-identity" style={{ scrollMarginTop: '5rem' }}>
          <strong>For physicists:</strong> with x = &#x03C1;/&#x03C1;<sub>crit</sub>, this is exactly
          [(1+x)<sup>2&#x03B3;</sup> &minus; 1] / [(1+x)<sup>2&#x03B3;</sup> + 1]. At &#x03B3; = &frac12; that is x/(x+2), the simple
          interpolating function of MOND (a 1983 rival to dark matter), with density in place of acceleration.
        </p>

        <div style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.25)', borderRadius: '0.375rem', padding: '0.6rem 1rem', marginBottom: '1rem', fontSize: '0.88rem' }}>
          <strong>Symbols in this equation.</strong>
          <ul style={{ margin: '0.3rem 0 0.4rem', paddingLeft: '1.2rem' }}>
            <li><strong>C</strong>: coherence, the output, between 0 (parts act independently) and 1 (parts act as one).</li>
            <li><strong>&#x03C1;</strong>: the system&apos;s density (for a galaxy, mass per cubic parsec at a given radius).</li>
            <li><strong>&#x03C1;<sub>crit</sub></strong>: a reference density where the curve bends into saturation, a knee rather than a critical point (<Link href="/critical-density" style={{ color: 'var(--color-accent-blue)' }}>reference density</Link>).</li>
            <li><strong>&#x03B3;</strong>: sets how fast C rises at low density (C &#x2248; &#x03B3;&#x03C1;/&#x03C1;<sub>crit</sub>) and how fast it saturates.</li>
            <li><strong>ln</strong>: natural logarithm, which compresses huge ranges (1,000&times; more input adds only about 7). <strong>tanh</strong>: the hyperbolic tangent, an S-shaped &ldquo;dimmer switch&rdquo; that keeps C below 1.</li>
            <li><strong>MOND</strong>: Modified Newtonian Dynamics (Milgrom 1983), the rival that changes gravity at low acceleration instead of adding dark matter. Its <em>interpolating function</em> &#x03BC; sets how gravity blends between the Newtonian and modified regimes.</li>
            <li><strong>Hill function</strong>: the saturating curve x<sup>n</sup>/(x<sup>n</sup> + K), familiar from biochemistry; &ldquo;Hill n = 1&rdquo; is x/(x + K).</li>
          </ul>
          <Link href="/equation-walkthrough" style={{ color: 'var(--color-accent-blue)' }}>
            Walk through it step by step &rarr;
          </Link>{' '}
          (an 8-step tour with the same symbols in plain language).
        </div>

        <h2 id="which-c" style={{ scrollMarginTop: '5rem' }}>Which C? Four functions share the symbol</h2>
        <p style={{ fontSize: '0.9rem' }}>Most galaxy numbers on this site did not use the equation above. This table says which result used which.
          The fourth is a floored copy of the first, C<sub>f</sub> = &Omega;<sub>m</sub> + (1 &minus; &Omega;<sub>m</sub>)&middot;C<sub>&#x03C1;</sub>, used by the
          Galaxy Plotter&apos;s violet line and the lunar-ranging item; it is not listed separately below. (A fifth C, on the consciousness pages, is never defined.)</p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ borderCollapse: 'collapse', fontSize: '0.82rem', width: '100%' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(56,189,248,0.3)', textAlign: 'left' }}>
                  <th style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>Name</th>
                  <th style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>Formula</th>
                  <th style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>Keyed on</th>
                  <th style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>&#x03B3; used</th>
                  <th style={{ padding: '0.25rem 0' }}>Results that used it</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', verticalAlign: 'top' }}>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}><strong>C<sub>&#x03C1;</sub></strong> (the headline)</td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>tanh(&#x03B3; ln(1 + &#x03C1;/&#x03C1;<sub>crit</sub>)), optionally floored at f</td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>local density &#x03C1;</td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>0.046 with a free knee on SPARC; 2 as asserted; 0.487 in the dark-energy fit (mean density)</td>
                  <td style={{ padding: '0.25rem 0' }}>&Delta;BIC +2843 (&#x03C1;<sub>crit</sub> free) and +3309 (&#x03C1;<sub>crit</sub> = A&middot;V<sub>flat</sub>&sup2;, A free) head-to-head on SPARC; TEST-03s environment null; SPARC knee grid (floored); globular clusters; Ġ/G from the Sun&apos;s motion vs lunar laser ranging (explorer 2026-09-23: at 1 pc smoothing, 68 of 74 grid laws excluded, 62 at 10 pc; survivors are locally Newtonian; holds under L2 and L3); under L3 only, at smoothing &le;&nbsp;0.3 pc, planetary perihelia via the striction force sourced by the Sun&apos;s self-energy (explorer 2026-10-19: closes that window for 21 of 32 &#x03B3; = 0.489 laws). In cosmology the same formula is read on the <em>mean</em> matter density: &#x03B3; = 0.487 &plusmn; 0.02 on DESI (that is &Lambda;); read on the local density as a fluid, P(k) pins &#x03B3; = &frac12; to 5&times;10<sup>&minus;6</sup></td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', verticalAlign: 'top' }}>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}><strong>C<sub>g</sub></strong></td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>tanh(&#x03B3; ln(1 + g<sub>obs</sub>/a&#x2080;&prime;)), solved implicitly</td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>observed acceleration (MOND&apos;s variable)</td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>0.489 fitted (&#x03A5; = 0.5); 2 as asserted</td>
                  <td style={{ padding: '0.25rem 0' }}>&#x03B3; = 0.489 fit; &Delta;BIC +184 at &#x03B3; = 2 (RAR shape, Υ frozen; with Υ free per law, +46 by point and +2.7 by galaxy); form-selection table; Cassini (TEST-25)</td>
                </tr>
                <tr style={{ verticalAlign: 'top' }}>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}><strong>C<sub>a</sub></strong> (the ceiling)</td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>&#x03A9;<sub>m</sub> + (1&minus;&#x03A9;<sub>m</sub>)&middot;x/(1+x), x = (g<sub>bar</sub>/a&#x2080;)<sup>1/&phi;</sup> (&phi; = 1.618, the golden ratio; exponent 0.618, fitted then named); no tanh, no &#x03B3;</td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>baryonic acceleration</td>
                  <td style={{ padding: '0.25rem 0.6rem 0.25rem 0' }}>none</td>
                  <td style={{ padding: '0.25rem 0' }}>TEST-09 (BTFR slope) and TEST-10 (dark-matter fraction), the boost-ceiling kills</td>
                </tr>
              </tbody>
            </table>
          </div>
        <h2>What the equation is, algebraically</h2>
        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>The most clarifying algebraic fact about this
          equation:</strong>{' '}
          the tanh&#x2218;ln composition is <em>exactly</em> a Hill-type rational function of (1+x)<sup>2&#x03B3;</sup>
          &mdash; a Hill function in x <em>itself</em> only at &#x03B3; = &frac12;, where it is x/(x+2). (That is why
          the form-selection table below lists &ldquo;Hill n=1&rdquo; and &ldquo;tanh-log&rdquo; as separate rows.) With x = &#x03C1;/&#x03C1;<sub>crit</sub>,
          tanh(&#x03B3;&middot;ln(1+x)) = [(1+x)<sup>2&#x03B3;</sup> &minus; 1] / [(1+x)<sup>2&#x03B3;</sup> + 1]
          — an algebraic identity, verified numerically (the ln is not an independent ingredient, but it is load-bearing: it
          gives the power-law tail 1&minus;C &asymp; 2x<sup>&minus;2&#x03B3;</sup> that makes &#x03B3;&nbsp;=&nbsp;&frac12; equal MOND&apos;s simple &mu;; tanh(&#x03B3;x) would have an exponential tail.). Slope behavior follows directly: dC/dx = &#x03B3;(1&minus;C&sup2;)/(1+x) is maximal at
          x = 0 (where it equals &#x03B3;) and decreases monotonically — the curve is concave in x everywhere on x &ge; 0, with no critical
          point and no inflection to serve as a &ldquo;transition.&rdquo; Asymptotics: C &asymp; &#x03B3;x for
          small x; C &rarr; 1 like 1 &minus; 2(1+x)<sup>&minus;2&#x03B3;</sup> for large x. This dissolves any
          residual mystique: the equation is a saturating rational function in the μ-law/Hill/Naka&ndash;Rushton
          lineage. Full six-piece decomposition on the{' '}
          <Link href="/equation-walkthrough" style={{ color: 'var(--color-accent-violet)' }}>walkthrough</Link>.
        </div>

        <div style={{ background: 'rgba(56,189,248,0.09)', border: '1px solid rgba(56,189,248,0.35)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#38bdf8' }}>At &#x03B3; = &frac12; it is MOND&apos;s simple function:</strong>{' '}
          set &#x03B3;&nbsp;=&nbsp;1/2 in the identity above. Then 2&#x03B3;&nbsp;=&nbsp;1 and it collapses to
          C&nbsp;=&nbsp;[(1+x)&minus;1]/[(1+x)+1]&nbsp;=&nbsp;x/(x+2)&nbsp;=&nbsp;&#x03BC;<sub>simple</sub>(x/2)
          &mdash; MOND&apos;s simple interpolating function &#x03BC;<sub>simple</sub>(u) = u/(1+u), <strong>identically,
          for all x</strong>, not asymptotically. &#x03B3;&nbsp;=&nbsp;1/2 is the exact algebraic MOND point of
          this function family. The free-&#x03B3; SPARC fit in the table below independently lands at
          &#x03B3;&nbsp;=&nbsp;0.489 &plusmn; 0.11 (statistical, at &Upsilon; = 0.5; 0.43&ndash;0.95 once the nuisances are refit) &mdash; consistent with that point. This is the executed form-selection table
          (below) finding the same curve twice: its independently fitted Hill exponent
          n&nbsp;=&nbsp;0.975 and this page&apos;s 2&#x03B3;&nbsp;=&nbsp;0.978 both land near 1 because both families contain
          MOND&apos;s simple &#x03BC; at 1. They are not the same parameter: Hill&apos;s n sets both ends of its curve, while
          &#x03B3; sets only the high end (the low end is always linear), and the two curves coincide only at n = 2&#x03B3; = 1.
          The table&apos;s best-scoring simple form is Hill with n&nbsp;=&nbsp;1 exactly &mdash; again, MOND. Combined with f<sub>DM</sub>&nbsp;=&nbsp;1&minus;C on{' '}
          <Link href="/tier-1-existing" style={{ color: '#38bdf8' }}>Tier 1</Link> (so C <em>is</em> the
          interpolating function μ by definition), the galaxy sector reduces to: <strong>MOND, with μ&apos;s
          argument swapped from the acceleration it is keyed on in MOND to local density ρ.</strong> That
          single substitution is the entire difference from MOND &mdash; and it is the same substitution behind
          the local-density no-go on{' '}
          <Link href="/for-researchers" style={{ color: '#38bdf8' }}>For Researchers</Link>.
          <span style={{ display: 'block', marginTop: '0.5rem', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            <strong style={{ color: '#38bdf8' }}>Which variable the fit actually used (verified in the script 2026-09-08; the two readings give different force laws):</strong> the SPARC fit
            that returns γ = 0.489 and the form-selection table use C as an <em>implicit</em> μ keyed on{' '}
            <strong>g<sub>obs</sub></strong> &mdash; it solves g<sub>bar</sub> = g<sub>obs</sub>·tanh(γ ln(1 + g<sub>obs</sub>/a₀′))
            for g<sub>obs</sub> (<code style={{ fontSize: '0.8rem' }}>simulations/sparc_tanhlog_profile.py</code>, line 85, research repo), with
            a₀′ profiled. At γ = ½ that is Milgrom&apos;s simple μ with a₀ = 2a₀′, which is why the profiled a₀′ = 5.33×10⁻¹¹
            sits 2.25× below McGaugh&apos;s reference 1.20×10⁻¹⁰; converted, a₀ = 2a₀′ = 1.066×10⁻¹⁰ is 11% below it. At the fitted &#x03B3; = 0.489 the exact deep-regime conversion is a₀′/&#x03B3; = 1.091×10⁻¹⁰. That combination stays within 1.6% across &Upsilon;<sub>disk</sub> = 0.4&ndash;0.6 while a₀′ moves 3.6×, so it, not a₀′, is what the fit measures (added 2026-10-04; <code style={{ fontSize: '0.78rem' }}>maintainer/scripts/a0_identified_scale_across_upsilon.py</code>). The 2026-08-14 &ldquo;factor-2 a₀ tension that dissolves at &Upsilon; = 0.6&rdquo; compared a₀′ with Milgrom&apos;s a₀; it dissolved there only because &#x03B3;&#x0302; &asymp; 0.96 &asymp; 1. The <em>explicit</em> reading &mdash; evaluating C on g<sub>bar</sub>/a₀′ and
            dividing &mdash; gives g<sub>obs</sub> → g<sub>bar</sub> + 2a₀′ at γ = ½, a constant additive floor. At the fitted a₀′ = 5.33×10⁻¹¹ that sits 0.47, 0.97 and 1.48 dex above the
            RAR curve at g<sub>bar</sub> = 10⁻¹¹, 10⁻¹² and 10⁻¹³ m/s². It has not been fitted to the data; with a₀′ free its best RMS distance from the RAR curve alone is about 0.12 dex (even grid in log g<sub>bar</sub>, 10⁻¹² to 3×10⁻⁹), before any scatter in the data, so it probably loses. This sentence previously read
            &ldquo;μ&apos;s argument swapped from g<sub>bar</sub> to ρ,&rdquo; which was wrong twice: μ&apos;s argument in MOND is
            g<sub>obs</sub>, and the fit swapped nothing &mdash; the swap to ρ is the framework&apos;s <em>stated</em> law, tested
            separately in the box below.
          </span>
        </div>

        <h2>How C enters gravity</h2>
        <div id="how-c-enters-dynamics" style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#38bdf8' }}>How C enters dynamics &mdash; in one place.</strong>{' '}
          C(&#x03C1;) on its own predicts nothing; it has to be coupled to gravity.
          Four things differ from the headline equation above:
          <ol style={{ margin: '0.5rem 0 0', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <li><strong>The floor.</strong> Some galaxy tests use a <em>floored</em> C, with a minimum value
              f = &#x03A9;<sub>m</sub> = 0.315. The unfloored headline form goes to 0 as &#x03C1; &rarr; 0, which makes any
              1/C boost unbounded; the floor is what creates the boost ceiling B &le; 1/f = 3.17. It is asserted, not derived.
              Which tests use which floored function is in <a href="#which-c" style={{ color: 'var(--color-accent-blue)' }}>the table above</a>. The two ceiling kills
              evaluated an acceleration-keyed C with no tanh and no &#x03C1;.</li>
            <li><strong>The coupling: two live forms.</strong> (a) Algebraic g<sub>obs</sub> = g<sub>bar</sub>/C, the reading
              behind f<sub>DM</sub> = 1 &minus; C and the ledger. (b) The field equation
              &nabla;&middot;[C(&#x03C1;)&nabla;&Phi;] = 4&pi;G&#x03C1;, which reduces to (a) <em>only in spherical, cylindrical or planar symmetry</em>.
              <strong>In empty space it is not yet a defined equation:</strong> the unfloored C is 0 where &#x03C1; = 0, so the
              operator vanishes and nothing constrains &Phi; there (equivalently g = g<sub>N</sub>/C &rarr; &infin;). A floor C<sub>min</sub>{' '}
              makes vacuum Newtonian with G/C<sub>min</sub>; a smoothing length makes C depend on matter within that length. The
              archive has written neither; the planets require a smoothing length of at least ~30 AU, and lunar laser ranging
              bounds it from above (see the{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>).
              Refracted Gravity&apos;s floor &#x03B5;<sub>0</sub> is its answer to the same question.
              In a thin disc the &nabla;C&middot;&nabla;&Phi; term refracts field lines and the two can differ by up to the ceiling,
              1/&Omega;<sub>m</sub> &asymp; 3.17 (Gauss&apos;s law averages C over the enclosing sphere; archive ledger, 2026-08-26), once the knee sits inside the disc. At the units-hybrid knee 0.029&middot;V², which never enters
              a disc, they coincide; at the archive&apos;s own 0.028&middot;V<sup>0.5</sup>, 45 of 122 SPARC galaxies have points above the knee (bright centres; <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link>, item 1), so there the two forms differ. Form (b) is <strong>Refracted Gravity&apos;s field equation</strong> (Matsakos &amp; Diaferio
              2016). RG&apos;s permittivity is a floored Hill switch, &#x03B5; = &#x03B5;<sub>0</sub> + (1&minus;&#x03B5;<sub>0</sub>)&middot;y<sup>p</sup>/(1+y<sup>p</sup>)
              with y = &#x03C1;/&#x03C1;<sub>c</sub>. That is identical in closed form to the archive&apos;s floored Hill form C<sub>&#x03A9;</sub>, but{' '}
              <em>not</em> to the headline tanh(&#x03B3;&middot;ln(1+x)) on this page. The two coincide only at &#x03B3; = &frac12; (Hill p = 1,
              knee doubled, &#x03C1;<sub>c</sub> = 2&#x03C1;<sub>crit</sub>). At &#x03B3; = 2 and x = 1 the headline form gives 0.88 and RG&apos;s
              shape gives 0.06 (p = 4) or 0.5 (knee not doubled); at small x one is linear and the other goes as x<sup>p</sup>.
              So &ldquo;same field equation&rdquo; holds, and &ldquo;same permittivity&rdquo; holds only at &#x03B3; = &frac12;. The Galaxy Curve Plotter&apos;s
              v&sup2; = v<sub>b</sub>&sup2; + (V<sub>flat</sub>&middot;C)&sup2; is a display branch with the opposite orientation
              (small C = no boost) and says so on its page.</li>
            <li><strong>The argument: two live forms.</strong> The stated law keys C on local density &#x03C1;. Several fits key
              the same compander on acceleration g/a&#x2080;, which is MOND&apos;s variable.</li>
            <li><strong>Which result used which.</strong> TEST-09 (BTFR slope) and TEST-10 (dark-matter fraction): floored,
              acceleration-keyed C(a) = &#x03A9;<sub>m</sub> + (1&minus;&#x03A9;<sub>m</sub>)x/(1+x) under (a). Both keyings carry
              the same ceiling, which is why the refutation transfers to C(&#x03C1;). That transfer is a galaxy-scale
              statement. In the Solar System the floored density-keyed form is a separate problem: read pointwise, the
              interplanetary medium (solar wind) makes GM&#x2609; inferred from different planets differ at O(1), so the law needs a
              declared smoothing length before it says anything there (PREDICTIONS.md, &ldquo;SCOPE CONDITION&rdquo; block;
              script <code style={{ fontSize: '0.78rem' }}>maintainer/scripts/density_keyed_law_vs_interplanetary_medium.py</code>). &Delta;BIC +184 (Υ frozen; +46 with Υ free per law): acceleration-keyed, &#x03B3; = 2 (2,807 points treated as independent; +2.7 by galaxy with Υ free per law, about 2&sigma;).
              &Delta;BIC +2843: density-keyed, &#x03B3; free. The 2026-09-08/09 SPARC knee grid: density-keyed, floored, form (b)
              solved in disc geometry. Globular clusters: density-keyed under (a) on spherical Jeans models, where (a) and (b)
              agree. Not in any of them: the striction force that a <em>variational</em> version of (b) adds (see{' '}
              <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>). At the framework&apos;s
              units-hybrid knee (0.029&nbsp;V&sup2;) the radial striction is ~10<sup>&minus;5</sup> of gravity, so these verdicts stand under that
              variational version too (first order, fixed disc; explorer 2026-10-13). At the archive&apos;s own 0.028&nbsp;V<sup>0.5</sup>, where 45 of 122 SPARC
              galaxies have points above the knee, the radial striction is 0.5&ndash;1.6% of gravity at the median (at most 26&ndash;51%) and never outward-dominant.
              First-order L3 improves &chi;&sup2; by 8&ndash;10% there, without approaching MOND (&chi;&sup2;/N 123&ndash;173 against 21).
              The vertical striction is not small: it is 9&ndash;27% of vertical gravity at the median, compressive, and above half of gravity somewhere in
              40&ndash;110 of 153 discs. These verdicts therefore hold at fixed disc thickness. A self-consistent vertical equilibrium has not been
              solved (explorer 2026-11-14).</li>
          </ol>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', margin: '0.5rem 0 0' }}>
            <strong>Which &#x03B3;.</strong> The symbol carries different numbers in different rows, and they are not one
            parameter measured several times. &#x03B3; &asymp; 0.489 is the <strong>C<sub>g</sub></strong> fit (acceleration-keyed; the deep-MOND regime identifies only a&#x2080;&prime;/&#x03B3;, and &#x03B3; itself is constrained only weakly, by the transition shape: &plusmn; 0.11, 0.43&ndash;0.95 with nuisances refit). The density-keyed <strong>C<sub>&#x03C1;</sub></strong> fitted on SPARC goes to
            &#x03B3; &rarr; 0.046, and &#x03B3; = 2 is its registered value. The cosmology&apos;s &#x03B3; &asymp; &frac12; is C<sub>&#x03C1;</sub> on the mean density.
            &#x03B3; = 2/&radic;N<sub>corr</sub> is the proposed derivation that failed (wrong-sign correlation), and &ldquo;&#x03B3; &asymp; 1&rdquo;
            is a regime name from the chemistry track. &#x03B3; = &frac12; turns up in both the galaxy and cosmology fits because it is
            the special point of the function family (MOND&apos;s simple &mu; in one variable, &Lambda; in the other). The variables differ, so
            that is a coincidence of notation, not a cross-sector measurement.
          </p>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', margin: '0.5rem 0 0' }}>
            <strong>The knees do not match either.</strong> At &#x03B3; = &frac12; the cosmology sector fixes
            &#x03C1;<sub>crit</sub> = &#x03C1;<sub>&Lambda;</sub>/2 &asymp; 4&times;10<sup>&minus;8</sup> M<sub>&#x2609;</sub>/pc&sup3;
            (&#x03C1;<sub>&Lambda;</sub> = 0.685 &times; 1.26&times;10<sup>&minus;7</sup> M<sub>&#x2609;</sub>/pc&sup3;), while the
            archive&apos;s galaxy knee for DDO&nbsp;154 is &#x03C1;<sub>crit</sub> = 0.028 &times; 47<sup>0.5</sup> &asymp; 0.19 M<sub>&#x2609;</sub>/pc&sup3;
            &mdash; about 5&times;10<sup>6</sup> apart (10<sup>9</sup> with the units-hybrid 0.029 &times; 47&sup2; &asymp; 64 the Galaxy Plotter drew until 2026-11-14). With the cosmic knee, every galaxy disc (&#x03C1; ~ 10<sup>&minus;2</sup>&ndash;1
            M<sub>&#x2609;</sub>/pc&sup3;) sits at x = &#x03C1;/&#x03C1;<sub>crit</sub> ~ 10<sup>5</sup>&ndash;10<sup>7</sup>, where
            C &asymp; 1: under the division wiring (g<sub>bar</sub>/C, the one the cosmology uses) that is plain Newtonian gravity, no missing mass explained. So the two sectors share the function&apos;s form
            only, not its knee. Can one &#x03C1;<sub>crit</sub> serve both? On these numbers, no.
          </p>
          <p style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            The wiring (how C enters gravity: division g<sub>bar</sub>/C, the field equation, or the plotter&apos;s quadrature
            display) is a separate choice on top of each row; see item 2. The headline equation at the top of this page is
            C<sub>&#x03C1;</sub>. Its own head-to-head result is the +2843 / +3309 pair, not the +184 (Υ frozen).
          </p>
        </div>

        <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.28)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#ef4444' }}>Most galaxy numbers on this site do not use the substitution above.</strong>{' '}
          <em>(The density-keyed form has been run head-to-head on SPARC:
          free γ goes to 0.046 and it loses to the acceleration-keyed form by ΔBIC +2843.)</em>{' '}
          The other headline galaxy numbers &mdash; γ = 0.489, the ΔBIC form-selection table, the
          Cassini/SPARC squeeze &mdash; were computed on acceleration (g<sub>obs</sub>, μ-form), not ρ (see the
          2026-09-08 &ldquo;Which variable the fit actually used&rdquo; note above; this sentence previously said
          &ldquo;g<sub>bar</sub>,&rdquo; which the fit did not use). Running the
          numbers the site then called the framework&apos;s own (γ = 2, ρ<sub>crit</sub> = 0.029 V<sub>flat</sub>², since traced to a units slip; the archive writes
          0.028&middot;V<sub>flat</sub><sup>0.5</sup>, at which the density law loses by &Delta;BIC +8,404) with ρ actually
          substituted in moves the predicted rotation velocity by <strong>2&ndash;5 orders of magnitude</strong> on
          the site&apos;s own five plotter galaxies, and three mutually exclusive galaxy force laws are live on
          the site depending on how <code>C(ρ)·g</code> vs <code>g/C(ρ)</code> is read (see the C-convention note
          on <Link href="/galaxy-rotation" style={{ color: '#ef4444' }}>Galaxy Rotation</Link>). Parameter-free
          &mdash; no calibration of A, γ, or ρ<sub>crit</sub> reconciles it. Full derivation:{' '}
          <code>explorer/findings/efe-zero-survives-momentum-objection-but-the-substitution-was-never-evaluated.md</code>.
        </div>

        <div style={{ marginBottom: '1rem' }}>
          One caveat: for
          &#x03C1;&nbsp;&#x226a;&nbsp;&#x03C1;<sub>crit</sub> (real galaxy outskirts), C&nbsp;&asymp;&nbsp;&#x03B3;x to first order (for &#x03B3;&nbsp;&ne;&nbsp;&frac12; it agrees with
          &#x03B3;x/(1+&#x03B3;x) only to first order; at &#x03B3;&nbsp;=&nbsp;&frac12; the two are the same function, x/(x+2)), and so
          to first order depends on &#x03B3; and &#x03C1;<sub>crit</sub> only through their ratio. The next term,
          C&nbsp;=&nbsp;&#x03B3;x&nbsp;&minus;&nbsp;&#x03B3;x&sup2;/2&nbsp;+&nbsp;&hellip;, separates them in principle at <em>any</em> &#x03B3;, but only where
          the data reach x of order 0.1 or more. Whether they do depends on the knee: at the retired units-hybrid 0.029&middot;V&sup2;,
          SPARC discs sit near x&nbsp;&asymp;&nbsp;10<sup>&minus;4</sup> and only the ratio is seen; at the archive&apos;s 0.028&middot;V<sup>0.5</sup> or
          with a free global knee, discs reach the curved part and the two separate (correlation +0.89,{' '}
          <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link> item 1).
          (&#x03B3;(2&#x03B3;&minus;1) is not the degeneracy-breaking term: &#x03B3;(2&#x03B3;&minus;1)x&sup2;/2
          is how far the shape departs from &#x03B3;x/(1+&#x03B3;x), MOND&apos;s simple form, and it vanishes at &#x03B3;&nbsp;=&nbsp;&frac12;.) Any fitted
          &#x03B3; should be quoted with the knee it was fit with. (The &#x03B3;&nbsp;&asymp;&nbsp;0.489 quoted elsewhere is from the acceleration-keyed fit,
          whose x&nbsp;=&nbsp;g<sub>obs</sub>/a&#x2080;&prime; runs from about 0.1 to 10 on discs, so it is quoted with its a&#x2080;&prime;.)
        </div>

        <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.28)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#ef4444' }}>The first question a physicist asks, answered where the equation
          is defined:</strong>{' '}
          &#x03C1; has no stated units and no measurement protocol, and <strong>no protocol maps any laboratory
          or astronomical observable to the coherence value C, in any domain</strong>. N<sub>corr</sub> (inside
          &#x03B3;) is asserted rather than counted on every scale where it is used. C is therefore doubly
          unanchored — inputs asserted, output unmeasurable — which is why several claims on this site are
          labeled <em>unrunnable as stated</em> rather than merely untested. Its main data contact is galaxy
          rotation, where the parameters are fit to the prediction target; lunar ranging, Cassini and wide binaries test the same functions as gravity laws. Details on{' '}
          <Link href="/for-researchers" style={{ color: '#ef4444' }}>For Researchers</Link>.
        </div>

        <p>
          This maps <strong>presence</strong> to <strong>C</strong>, a dimensionless number between 0 and 1.
          It was proposed as a measure of how collectively elements behave; what it scores is crowding,
          from sparse (C&nbsp;&asymp;&nbsp;0) to densely packed (C&nbsp;&asymp;&nbsp;1).
        </p>
        <details style={{ marginBottom: '0.5rem' }}>
          <summary style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>Expert note (physicist terminology)</summary>
          <div style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem', marginTop: '0.35rem', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
            &ldquo;Coherence&rdquo; here means density-driven <em>classicality/collectivity</em>, not quantum phase coherence.
            BCS superconductors and BECs land at C&nbsp;&asymp;&nbsp;0 at all physical densities because their large
            N<sub>corr</sub> → tiny γ → flat tanh curve &mdash; not because they lack macroscopic phase coherence.
            See the <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>glossary</Link> warning.
          </div>
        </details>

        <h2>Inputs and Outputs</h2>
        <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'serif', fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--color-accent-violet)' }}>&#x03C1;</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <strong>Input:</strong> presence &mdash; compatible structural elements within the system&apos;s{' '}
              <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>MRH</Link>.
              Physical density is one form of presence.
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'serif', fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--color-accent-violet)' }}>C</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <strong>Output:</strong> C, the crowding score (0 = sparse, 1 = densely packed), proposed as coherence
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'serif', fontStyle: 'italic', fontSize: '1.3rem', color: 'var(--color-accent-violet)' }}>&#x03B3;, &#x03C1;<sub>crit</sub></div>
            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <strong>Parameters:</strong> &#x03B3;, proposed as a transition sharpness; it sets the initial slope and the return exponent, and no value is sharp: the 10&ndash;90% width is 1.91 dex at &#x03B3; = &frac12;, 1.50 at 1, 1.33 at 2 and 1.20 at 10, and approaches 1.17 dex only as &#x03B3; &rarr; &infin;; above &#x03B3; &asymp; 1 raising &#x03B3; moves the knee (toward 0.77&nbsp;&#x03C1;<sub>crit</sub>/&#x03B3;, the large-&#x03B3; inflection on a log-density axis, where 2u&nbsp;tanh&nbsp;u = 1) much faster than it narrows the width, and a &#x03B3; = 2 vs &frac12; test is a 1.33 vs 1.91 dex width test (half the Hill exponent: n = 2&#x03B3;, since tanh(&#x03B3; ln u) = (u<sup>2&#x03B3;</sup>&minus;1)/(u<sup>2&#x03B3;</sup>+1); labelled &ldquo;Hill coefficient&rdquo; until 2026-09-11 and &ldquo;coupling strength&rdquo; before 2026-07-27), saturation knee (reference density — not a critical point; C(&#x03C1;<sub>crit</sub>,&#x03B3;=2)&#x2248;0.88)
            </div>
          </div>
        </div>

        <h2>Why This Specific Function?</h2>

        <h3>1. Why one bounded number?</h3>
        <p>
          The framework wanted one number between 0 and 1 to summarise a system&apos;s state. That is a choice. The archive
          called it a necessary compression (Session #67), but no theorem was given.
        </p>

        <h3>2. Why tanh?</h3>
        <p>The compression function must satisfy four properties:</p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>Bounded [0, 1]</strong>: Coherence can&apos;t exceed unity or go negative</li>
          <li><strong>Monotonic</strong>: Higher presence &rarr; higher coherence (no paradoxical inversions)</li>
          <li><strong>Smooth saturation</strong>: Gradual approach to limits (enables field equations)</li>
          <li><strong>Handles extremes</strong>: &#x03C1; &rarr; 0 gives C &rarr; 0, &#x03C1; &rarr; &infin; gives C &rarr; 1</li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: '0.375rem', padding: '0.6rem 0.9rem' }}>
          <strong style={{ color: '#ef4444' }}>Density alone does not order real materials this way.</strong> With one shared &#x03C1;<sub>crit</sub>, C(&#x03C1;) rises with density for any
          &#x03B3;, so its rank correlation with any property equals density&apos;s own. For the speed of sound that is
          &minus;0.32, the wrong sign: diamond is lighter than lead and carries sound far faster. With a separate
          &#x03C1;<sub>crit</sub> for each material, C can be given any order at all, so it predicts nothing. The strong correlation on{' '}
          <Link href="/sound-velocity" style={{ color: '#ef4444' }}>Sound Velocity</Link> is not a test of this function. It uses a different variable,
          which already contains the answer (<Link href="/chemistry-correlation-explorer" style={{ color: '#ef4444' }}>Chemistry Explorer</Link>).
        </p>
        <p>
          Several compander functions satisfy the four qualitative constraints — but as of 2026-07-22 the
          family has been put to data, and the constraints turn out to be incomplete. Fitting ten forms to
          the real SPARC radial-acceleration relation (2,807 points), <strong>SPARC refutes three members
          that pass all four qualitative constraints</strong> — arctan-log (&#x0394;BIC +46.7), algebraic-log
          (+23.8), Gompertz (+58.0) — on <em>asymptotic-rate</em> grounds the qualitative list never
          mentions. Among the survivors (tanh, erf-log, Hill, exponential-&#x03BD;) the data cannot
          distinguish (mutual &#x0394;BIC &le; 8.9). tanh with &#x03B3; free finishes last of the four, but the same curve at
          &#x03B3; = &frac12; <em>is</em> the table&apos;s &ldquo;Hill n = 1 pinned&rdquo; row, second best: the shape is not disfavoured, and
          freeing &#x03B3; adds a parameter the data do not use. <strong>Effective-N caveat:</strong> every
          &#x0394;BIC in this table treats the 2,807 points as independent. Elsewhere the site discounts the same SPARC points for
          correlation along each curve, by about 5.6&times; (/galaxy-rotation, +184 &rarr; 33) or 20&times; (/core-idea,
          +2843 &rarr; +142). Divided by either factor, all three &ldquo;refuted&rdquo; forms (+23.8, +46.7, +58.0) fall near or below
          the decisive line of 10, and the survivors&apos; ranking is noise. So the claim that asymptotic rate selects among
          forms is conditional on point independence. <strong>Measured 2026-09-29:</strong> a galaxy-block bootstrap of the +184 comparison has a spread 4.3&times; the point-independent expectation, i.e. an effective N of about 150, one per galaxy; at N = 150 the +184 becomes +9.8 (+10.9 at 166, the number of galaxies: either way about 10, not decisive) and this table&apos;s three &ldquo;refuted&rdquo; forms fall to about +6, +7 and +8 (the fit part shrinks; the penalty for their one extra parameter, ln N &asymp; 5, does not). The form-selection verdict does not survive the measured N_eff; only the +2843 density-vs-acceleration comparison does (+164).
          (&ldquo;Logistic&rdquo; is not a distinct member: the logistic sigmoid applied to the log-argument
          is identically tanh.) See the executed selection table below.
          tanh is the chosen form, motivated historically by its appearance in the Ising mean-field
          self-consistency equation m&nbsp;=&nbsp;tanh(&beta;Jzm) — the same shape. <strong>However, Synchronism&apos;s
          C(&#x03C1;) is not the Ising equation.</strong> The Ising result is a self-consistency loop where m
          appears on both sides. C(&#x03C1;) evaluates directly with no feedback loop — &#x03C1; goes in, C
          comes out. <ValidationBadge status="audited-negative" label="Loop version fitted 2026-12-13" />{' '}
          The archive&apos;s original equation kept the loop: C&nbsp;=&nbsp;tanh(K(&#x03C1;)&middot;C&nbsp;+&nbsp;h), a mean-field fixed point (Session #66).
          Fitted to the same SPARC points, it beats the loop-free formula but still loses to the acceleration law by &#x0394;BIC &asymp; +1,660 (points counted as independent). Its residuals
          still track density at fixed g<sub>bar</sub>, its boost caps near 5 where dwarf spheroidals need ~60, and it makes G vary locally, which lunar
          ranging excludes. With no external field (h&nbsp;=&nbsp;0) it fits only if every disc sits within 9% of its critical point.{' '}
          <a href="https://github.com/dp-web4/synchronism-site/blob/main/explorer/findings/self-consistent-c-restored-fits-better-than-the-site-formula-and-still-dies-on-the-density-no-go-the-loop-was-never-the-problem.md" style={{ color: 'var(--color-accent-blue)' }}>Finding</a>.
          The tanh shape is <em>motivated</em> by the Ising analogy, not derived from it;
          it is a phenomenological choice from the compander family, not the uniquely forced form — confirmed
          by execution: not uniquely forced, and not even the family&apos;s best member, though inside the
          indistinguishability band.
          <strong>Empirical caveat:</strong> mean-field (Landau) critical exponents miss the measured 3D ones (&#x03B2; 0.5 vs 0.326, &#x03BD; 0.5 vs 0.630, &#x03B4; 3 vs 4.79: factors of 1.3&ndash;1.6; mean-field &#x03B1; and &#x03B7; are zero, so no ratio applies), and C(&#x03C1;) has no exponents at all (until 2026-11-24 this read &ldquo;off by ~2&times;&rdquo;) — the Landau analogy
          is motivational, not an accurate prediction of universality class. See{' '}
          <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>. See{' '}
          <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link>{' '}
          for the complete derivation vs. motivation distinction.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          <strong>Saturation note:</strong> At &#x03B3; = 2, C(&#x03C1;) saturates within ~1 decade of &#x03C1;<sub>crit</sub>{' '}
          (C(10&#x00B7;&#x03C1;<sub>crit</sub>) &#x2248; 0.9999). It is a smooth saturation, at least 1.17 decades wide at any &#x03B3; (a companding curve) — analytic, with no non-analyticity or critical exponents, so
          &ldquo;phase transition&rdquo; is a loose description, not a literal one. Each system has its own
          &#x03C1;<sub>crit</sub>, so what is universal is the <em>form</em> of the crossover, not its location.
        </p>

        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1.5rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>Form selection, executed (2026-07-22).</strong>{' '}
          Ten compander forms fit to the real SPARC RAR (2,807 points, same pipeline that produced the
          &#x03B3;=2 kill, reproduced at +184.0 as a sanity check). Verdict rule pre-fixed before running
          (&ldquo;privileged&rdquo; = beat every same-parameter-count member by &#x0394;BIC &gt; 10).{' '}
          <strong style={{ color: '#f59e0b' }}>What x is in this table:</strong> for every compander row (tanh-log,
          erf-log, arctan-log, algebraic-log, Hill, Gompertz) x = g<sub>obs</sub>/a<sub>0</sub>&prime;, in &mu;-form:
          the fit solves g<sub>bar</sub>&nbsp;=&nbsp;g<sub>obs</sub>&middot;&mu;(g<sub>obs</sub>/a<sub>0</sub>&prime;) for
          g<sub>obs</sub> with a<sub>0</sub>&prime; profiled; only the McGaugh &nu; and &nu;-&delta; rows take
          g<sub>bar</sub>/a<sub>0</sub> (&nu;-form, their native form). The fit is keyed on <em>acceleration</em>,
          MOND&apos;s own variable, not on &#x03C1;/&#x03C1;<sub>crit</sub>. <em>The distinction is not cosmetic:</em> the same
          function keyed on g<sub>bar</sub> in the division wiring g<sub>obs</sub>&nbsp;=&nbsp;g<sub>bar</sub>/C at
          &gamma;&nbsp;=&nbsp;&frac12; gives g<sub>obs</sub>&nbsp;=&nbsp;g<sub>bar</sub>&nbsp;+&nbsp;2a<sub>0</sub> &mdash; a
          constant added acceleration with rising rotation curves, not MOND. The MOND equivalence below holds only in the
          g<sub>obs</sub> (&mu;-form) reading. (This box said x&nbsp;=&nbsp;g<sub>bar</sub>/a<sub>0</sub> from 2026-09-06 to
          2026-09-15, contradicting the solver line on this page. Checked against{' '}
          <code>explorer/scripts/compander_family_aic_bic_real_sparc.py</code>, which inverts g<sub>bar</sub>&nbsp;=&nbsp;g<sub>obs</sub>&middot;&mu;(g<sub>obs</sub>/a<sub>0</sub>).
          The TEST-09/10 ceiling scripts are a different realization again: floored C keyed on g<sub>bar</sub>, with a
          1/&phi; exponent.)
          The density-keyed form loses head-to-head at &#x0394;BIC +2843 (archive 2026-08-24). Which regime its discs sit in depends on the knee:
          at the retired units-hybrid 0.029&middot;V&sup2; none leaves the linear regime; at the archive&apos;s 0.028&middot;V<sup>0.5</sup>, 45 of 122
          galaxies have points above the knee; and the free fit behind +2843 puts the knee at 4.4&times;10<sup>&minus;6</sup> M<sub>&#x2609;</sub>/pc&sup3;,
          below every disc, so its discs sit in the log regime with C &asymp; 0.31&ndash;0.49 (see the{' '}
          <Link href="/coherence-explorer" style={{ color: 'var(--color-accent-blue)' }}>Coherence Explorer</Link> caption). Until 2026-11-30 this
          sentence said it &ldquo;never leaves its linear regime in any SPARC disk&rdquo;, which held only at the retired knee. Every number below is a statement about the acceleration-keyed
          branch, not the density law, so it need not match the straight line the Coherence Explorer shows: two models
          share one symbol.
          <table style={{ width: '100%', marginTop: '0.6rem', marginBottom: '0.6rem', borderCollapse: 'collapse', fontSize: '0.84rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(139,92,246,0.3)', textAlign: 'left' }}>
                <th style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Form</th>
                <th style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Best shape</th>
                <th style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>RMS (dex)</th>
                <th style={{ padding: '0.25rem 0' }}>&#x0394;BIC vs McGaugh &#x03BD;</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>generalized &#x03BD;-&#x03B4;</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>&#x03B4;=0.44</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1435</td><td style={{ padding: '0.2rem 0' }}>&minus;1.8</td></tr>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>Hill n=1 (MOND &ldquo;simple&rdquo; &#x03BC;)</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>pinned</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1437</td><td style={{ padding: '0.2rem 0' }}>&minus;0.7</td></tr>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>erf-log, free &#x03B3;</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>&#x03B3;=0.39</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1435</td><td style={{ padding: '0.2rem 0' }}>+1.5</td></tr>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>Hill, free n</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>n=0.975</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1437</td><td style={{ padding: '0.2rem 0' }}>+5.9</td></tr>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}><strong>tanh-log, free &#x03B3; (this site&apos;s form)</strong></td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>&#x03B3;=0.489</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1437</td><td style={{ padding: '0.2rem 0' }}>+7.1</td></tr>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>algebraic-log</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>&#x03B3;=0.66</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1441</td><td style={{ padding: '0.2rem 0' }}><strong style={{ color: '#f59e0b' }}>+23.8</strong> <span style={{ fontSize: '0.8em' }}>(points independent; about +6 at N_eff &asymp; 150: not refuted)</span></td></tr>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>arctan-log</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>&#x03B3;=2.15</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1447</td><td style={{ padding: '0.2rem 0' }}><strong style={{ color: '#f59e0b' }}>+46.7</strong> <span style={{ fontSize: '0.8em' }}>(points independent; about +7 at N_eff &asymp; 150: not refuted)</span></td></tr>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>Gompertz</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>n=0.61</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1450</td><td style={{ padding: '0.2rem 0' }}><strong style={{ color: '#f59e0b' }}>+58.0</strong> <span style={{ fontSize: '0.8em' }}>(points independent; about +8 at N_eff &asymp; 150: not refuted)</span></td></tr>
              <tr><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>tanh-log, &#x03B3;=2 pinned (the framework&apos;s asserted value)</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>pinned</td><td style={{ padding: '0.2rem 0.75rem 0.2rem 0' }}>0.1485</td><td style={{ padding: '0.2rem 0' }}><strong style={{ color: '#ef4444' }}>+184.0</strong> <span style={{ fontSize: '0.8em' }}>(Υ frozen and points independent, both superseded. Current: +46 by point and +2.7 by galaxy with each law&apos;s own Υ, about 2&sigma;; <Link href="/galaxy-rotation#gamma2-verdict-table" style={{ color: 'var(--color-accent-blue)' }}>all figures</Link>)</span></td></tr>
            </tbody>
          </table>
          <strong>A consistency check the table passes without saying so:</strong> free-&#x03B3;
          tanh-log (+7.1) and Hill n=1 (&minus;0.7) are the same curve at &#x03B3; &asymp; &frac12;, so their BIC gap
          should be exactly the one-parameter penalty ln&nbsp;N = ln&nbsp;2807 = 7.94. The gap is 7.8. That is the
          cleanest single demonstration on this page that &#x03B3; adds nothing to MOND&apos;s &#x03BC;.{' '}
          What the data actually selects is the pair of <em>asymptotic rates</em> — deep-MOND slope
          &#x03BC; &#x221D; y, and a return to Newton at least power-law fast — not any particular sigmoid.
          The three refuted members fail at the edges (Gompertz vanishes too fast at low y; arctan-log and
          algebraic-log return to Newton only as powers of 1/ln y). Between any two members with acceptable
          asymptotics, SPARC is silent. So the honest statement is two-sided: <strong>tanh carries no
          statistical content (form-selection null)</strong>, and <strong>the family is not degenerate
          either</strong> — the data discriminates, just not in tanh&apos;s favor. Read against the identity
          above: the top-scoring simple form is Hill n=1, which <em>is</em> &#x03B3;=1/2 &mdash; the data is not
          neutral about tanh, it prefers the point where tanh <em>becomes</em> MOND&apos;s &#x03BC;<sub>simple</sub>.
          Full table and scripts:{' '}
          <code style={{ fontSize: '0.8rem' }}>explorer/findings/compander-family-selection-executed-tanh-not-privileged.md</code>.
        </div>

        <h3>3. Why log?</h3>
        <p>
          Presence spans enormous ranges &mdash; in the astrophysical case, density alone covers about 38 orders
          of magnitude (interstellar gas at ~10<sup>&minus;24</sup> g/cm&sup3;
          to neutron stars at ~10<sup>14</sup> g/cm&sup3;). The logarithm was meant to let one curve cover that
          range. It does not. For &#x03B3; of about &frac12; or more, C climbs from 10% to 90% within one to two powers of ten, so nearly everything else reads 0 or 1,
          and each system needs its own &#x03C1;<sub>crit</sub>. The density law&apos;s own best fit to galaxies goes the other way: &#x03B3; = 0.046 spreads the rise
          over 13 powers of ten, where the curve is nearly a plain logarithm of density, and it still loses. The &ldquo;+1&rdquo; inside
          the log makes C = 0 at &#x03C1; = 0; without it C would go to &minus;1.
        </p>

        <h2>What C = 0 and C = 1 Mean</h2>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <h3 style={{ color: '#38bdf8' }}>C &rarr; 0: Sparse/Independent</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Low density or flat tanh (large N<sub>corr</sub>). Elements act independently — sparse gases,
              dilute quantum systems, quantum computing platforms.
              Note: BCS superconductors also land here due to tiny γ (≈6×10⁻⁴),
              not because they are incoherent — they are maximally quantum-phase-coherent,
              but C measures density-collectivity, not quantum phase coherence.
              <strong> Warning</strong>: do not read C≈0 as "quantum" or "wave-like" —
              C scores crowding, which is a different axis from quantum coherence: neither the same thing nor its opposite.
            </p>
          </div>
          <div className="card">
            <h3 style={{ color: '#22c55e' }}>C &rarr; 1: Dense/Collective</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              High density relative to ρ<sub>crit</sub>, moderate N<sub>corr</sub>.
              Elements act together as a collective — dense matter. (A crystal is a poor example: the <Link href="/gamma-parameter" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; rule</Link> gives it &#x03B3; &asymp; 10<sup>&minus;12</sup>, which makes C &asymp; 0 at any density. The two pages disagree, and neither is tested.)
              Newton&apos;s laws work reliably here.
              Where galaxies sit depends on the knee: at the archive&apos;s 0.028&middot;V<sup>0.5</sup> most disc points are below it
              (45 of 122 SPARC galaxies have any point above), while under the cosmic knee they sit at C&nbsp;&asymp;&nbsp;1, which is Newtonian gravity.
              (&gamma;&nbsp;=&nbsp;2 is the registered galaxy value, disfavoured at about 2&sigma; at galaxy level, not a measured fact.)
              Note: high C does not mean "classical particle" in the quantum-decoherence sense —
              it means dense/collective in the density axis this equation measures.
            </p>
          </div>
        </div>

        <h2>Relationship to C = f(&#x03B3;, D, S)</h2>
        <div style={{ padding: '0.75rem 1rem', background: 'rgba(245,158,11,0.07)', borderRadius: '6px', borderLeft: '3px solid #f59e0b', marginBottom: '1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
            The consciousness and measurement pages of this site use a second form of coherence:
            C = f(&#x03B3;, D, S), where S is self-modeling and D is undefined: the archive glosses it as decoherence in one place and as &ldquo;dimensional embedding&rdquo; in another. Both are called
            &ldquo;coherence&rdquo; (C) but they are not obviously the same observable. The
            relationship &mdash; whether there is a function &#x03C1; = g(&#x03B3;, D, S) that
            reduces the parametric form to the density-based form &mdash; has not been derived.
            If the reduction exists, the &ldquo;one equation&rdquo; framing is vindicated. If it
            does not, C(&#x03C1;) and C = f(&#x03B3;, D, S) are two different observables sharing
            a symbol. See research proposal <em>dual_C_symbol_ambiguity_and_bridge_derivation.md</em>.
          </p>
        </div>

        <h2>What Class of Function Is C(ρ)?</h2>
        <div style={{ padding: '0.75rem 1rem', background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.9rem' }}>
          <p style={{ margin: 0 }}>
            <strong>C(ρ) is a <em>compander</em> — a logarithmic companding function</strong>, not an order parameter.
            This is the settled self-identification used on the <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link> page
            and in the <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
          </p>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            The <strong>compander class</strong> includes: μ-law audio compression (telephone networks), Hill function (oxygen binding to hemoglobin),
            Naka-Rushton equation (retinal response), the Langevin/Brillouin magnetization curve (a saturating, non-critical paramagnet). All map a wide dynamic range onto a
            bounded output using a sigmoidal curve. C(ρ) does the same: density in,
            a number in [0, 1] out, with most of its rise inside one to two powers of ten when &#x03B3; is about &frac12; or more.
          </p>
          <p style={{ margin: '0.5rem 0 0', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <strong>Key implication:</strong> Companders are purely evaluative (input → output). They cannot encode
            universality classes, critical exponents, or spontaneous symmetry breaking — those require a self-consistency loop.
            The Ising mean-field equation m = tanh(βJzm) is in a different structural class: it is implicit (m appears on both sides)
            and supports a phase transition. C(ρ) evaluates C from ρ directly with no feedback. These are different objects.
            The Landau analogy is motivational, not a claim of class membership.
          </p>
        </div>

        <h2 id="what-the-template-forbids" style={{ scrollMarginTop: '5rem' }}>What the Template Forbids</h2>
        <div style={{ padding: '0.75rem 1rem', background: 'rgba(167,139,250,0.07)', border: '1px solid rgba(167,139,250,0.3)', borderRadius: '6px', marginBottom: '1.5rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <p style={{ margin: 0 }}>
            <strong>In plain words:</strong> a curve that can be bent to fit anything says nothing. So what shapes can tanh(&gamma; ln(1+x)) <em>not</em> make,
            when the input variable, knee and &gamma; are chosen per sector, as the archive uses it? Almost everything it rules out, MOND rules out too.
            <strong> As a template it forbids three things MOND&apos;s general interpolating function allows: a boost above 1/floor (refuted), a transition
            sharper than 1.17 dex (SPARC galaxies sit at 1.6&ndash;1.9 dex; a second sample prefers a curve just below the limit, not decisively), and a fixed tie between transition width and the approach to Newton
            (galaxies prefer MOND&apos;s RAR function by 1&sigma;). Across sectors its only content is a locked relation between knees, and the one on file is
            a&#x2080; = cH&#x2080;/2&pi;.</strong>
          </p>
          <div style={{ overflowX: 'auto', margin: '0.6rem 0 0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
            <thead><tr><th style={{ textAlign: 'left', padding: '0.3rem 0.5rem' }}>Part of the form</th><th style={{ textAlign: 'left', padding: '0.3rem 0.5rem' }}>What it forbids</th><th style={{ textAlign: 'left', padding: '0.3rem 0.5rem' }}>Does MOND forbid it too?</th><th style={{ textAlign: 'left', padding: '0.3rem 0.5rem' }}>Outcome</th></tr></thead>
            <tbody>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>tanh of a monotone argument</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>a response that rises and falls back in the keyed variable</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>yes</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>consistent with the RAR</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>one keyed variable (algebraic reading)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>dependence on a second variable at fixed keyed variable (an external-field effect)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>no for field-equation MOND (QUMOND/AQUAL); yes for the algebraic RAR reading</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>the &ldquo;EFE-free corner&rdquo;; not a defined model (see For Researchers)</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>onset C &asymp; &gamma;x</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>a deep-MOND slope other than &frac12; (per wiring: holds keyed on g<sub>obs</sub> in &mu;-form, not across wirings)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>yes</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>consistent (regulator exponent 0.76 &plusmn; 0.16)</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>floor &Omega;<sub>m</sub></strong></td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>a boost above 1/&Omega;<sub>m</sub> = 3.17</strong></td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>no</strong> (MOND&apos;s boost is unbounded)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>refuted</strong> (TEST-10, Oort limit; lensing conditionally)</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>the +1 in ln(1 + x)</strong> (tanh sets the value)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>a transition sharper than 1.17 dex</strong> (10&ndash;90% width)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>no</strong> (MOND members with &delta; &ge; 3 or n &ge; 3 go below)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>not decided by galaxies</strong>: SPARC sits at 1.6&ndash;1.9 dex. The 130 galaxies of V&#x103;r&#x103;&#x15F;teanu et al. 2026 prefer &delta; = 4.1 (+1.4/&minus;0.7), a width of 1.06 dex (1.09 at the 1&sigma; end), below the limit. But the template&apos;s sharpest curve lies only 0.012 dex from theirs, so this is not a refutation, and nobody here has fitted their data (<Link href="/galaxy-rotation#second-sample" style={{ color: 'var(--color-accent-blue)' }}>second sample</Link>). It also bears on the Cassini result, where MOND&apos;s sharper curves pass. <strong>Off the galaxy axis, a textbook resident:</strong> an ideal Bose gas at fixed temperature condenses as density rises, with condensate fraction 1 &minus; n<sub>c</sub>/n: a 10&ndash;90% width of log&#x2081;&#x2080;9 = 0.95 dex and a kink at n<sub>c</sub>. If C is read as that fraction (the site gives C no condensed-matter definition, so this is conditional), no &gamma; reaches it.</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>one shape parameter</strong></td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>a transition width and an approach to Newton that do not lie on the template&apos;s curve</strong></td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>no</strong></td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}><strong>unresolved</strong>: MOND&apos;s RAR family preferred by &Delta;BIC +8.9 by point, 1.0&sigma; by galaxy</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>knee per sector</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>nothing across sectors unless knees are locked</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>n/a</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>the one lock on file is a&#x2080; = cH&#x2080;/2&pi; (survives; differs from constant-a&#x2080; MOND but not from &Lambda;CDM with ordinary matter, so it does not discriminate; Milgrom&apos;s 1983 coincidence)</td></tr>
            </tbody>
          </table>
          </div>
          <p style={{ margin: '0.5rem 0 0' }}>
            The one textbook density-axis transition compared here (the ideal Bose gas, condensate fraction width 0.95 dex) is
            sharper than the template&apos;s 1.17-dex floor allows at any &gamma;, if C is read as that fraction (C has no
            condensed-matter definition, so this is conditional).
          </p>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            Source: site explorer 2026-11-13, registered at commit <code>d5e38a3</code> before the run (not blind), all six predictions held;
            <code> explorer/findings/scripts/template_forbidden_shapes.py</code>. SPARC width W = 1.85 dex (galaxy bootstrap 95% 1.61&ndash;2.12) with &Upsilon; frozen,
            1.64 (1.38&ndash;1.96) with one global &Upsilon; scale floating; per-galaxy &Upsilon; was not floated. Positive control: if the truth were MOND &delta; = 6 (width 1.01 dex),
            the template&apos;s best member would cost only +12.3 by point, about 1&sigma; at galaxy level, so the width restriction is real in shape space and nearly
            invisible in rotation curves. The template&apos;s own content is therefore the floor (refuted) and the cross-sector lock (unresolved); neither is a shape.
          </p>
        </div>

        <h3 id="incumbent-map" style={{ scrollMarginTop: '5rem' }}>Where known functions sit on the &gamma; axis</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          Fit the template to a known theory&apos;s curve, with no data at all, and you get a &gamma;. Where a known function fits
          a sector&apos;s data, the fitted &gamma; lands on that function&apos;s &gamma;. The first sector tested blind is the liquid-helium
          superfluid fraction (Donnelly &amp; Barenghi 1998). There no textbook function fits, and the fitted &gamma; lands on none of them:
          it moves from 0.44 to 4.8 with the knee convention and the loss, and two experiments on the same liquid give 0.60 and 0.95.
          Either way, a fitted &gamma; carries nothing the data&apos;s own curve did not already supply (explorer 2026-11-16,{' '}
          <code>explorer/scripts/blind_sector_he4/</code>, PREREG 9ad8437, registered before the fit but not blind).
        </p>
        <div style={{ overflowX: 'auto', marginBottom: '0.5rem' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
            <thead><tr><th style={{ textAlign: 'left', padding: '0.3rem 0.5rem' }}>Known function (over SPARC&apos;s acceleration range)</th><th style={{ textAlign: 'left', padding: '0.3rem 0.5rem' }}>&gamma; that matches it</th><th style={{ textAlign: 'left', padding: '0.3rem 0.5rem' }}>rms of the match / what data give</th></tr></thead>
            <tbody>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>MOND simple &mu; (also &Lambda; in cosmology, in its density ratio)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>0.500</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>identity: exact, a&#x2080;&prime; = a&#x2080;/2</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>McGaugh et al. 2016 empirical galaxy relation (RAR, &delta; = 1)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>0.595</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>4 mdex; careful SPARC fits return 0.58&ndash;0.62</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>MOND &delta;-family, &delta; = 0.5</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>0.21</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>14 mdex</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>MOND &delta;-family, &delta; = 2</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>3.5</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>1.5 mdex</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>MOND standard &mu; (n = 2)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>2.55</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>3.7 mdex</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>MOND &delta; &ge; 4 (n &ge; 3): the sharp end. Cassini passes only sharp functions: &delta; = 3 passes at 1.3&sigma; with a&#x2080; refit, bulges removed and M/L free (<Link href="/tier-1-existing#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link>, calibrated footing)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>none: the fit runs to the edge of the scan</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>5&ndash;19 mdex; outside the template&apos;s span</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>BCS gap curve (superconductors, knee pinned at &beta; = 2)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>2.64</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>the archive&apos;s 2.31&ndash;2.65 fits; &gamma; unidentified once &beta; is free</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>Liquid helium superfluid fraction (London ideal Bose gas 1 &minus; t<sup>1.5</sup>; Andronikashvili 1 &minus; t<sup>5.6</sup>)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>0.64 / 1.32 (&beta; free); 0.71 / 2.24 (&beta; = 2)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>data give 0.75 (&beta; free) and 2.60 (&beta; = 2): neither function; the template&apos;s rms is 4&times; that of a rival with the same number of parameters (explorer 2026-11-16)</td></tr>
              <tr><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>Newton (Solar System)</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>&rarr; &infin;</td><td style={{ padding: '0.3rem 0.5rem', borderTop: '1px solid rgba(148,163,184,0.2)', verticalAlign: 'top' }}>the data return only a floor, &gamma; &ge; 0.87</td></tr>
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          Source: site explorer 2026-11-15, <code>explorer/scripts/gamma_incumbent_map/</code> (<code>dict.py</code>, <code>nest.py</code>,{' '}
          <code>sc2.py</code>; identity controls exact, not registered, run after the data fits were known). The template is fitted as
          g<sub>bar</sub> = g&middot;tanh(&gamma; ln(1 + g/a&#x2080;&prime;)) with &gamma; and a&#x2080;&prime; free. <strong>Why Cassini fails at every &gamma;
          (TEST-25):</strong> the only MOND functions that can pass Cassini are sharp ones (&delta; = 3 passes at 1.3&sigma; with bulges removed and M/L free; <Link href="/tier-1-existing#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link>), and the template cannot reach that end,
          because its transition is never narrower than 1.17 dex (row &ldquo;the +1 in ln(1 + x)&rdquo; above). The width floor that rotation curves
          barely see is what the Solar System sees. <strong>Where the floor comes from (2026-12-05):</strong>{' '}
          not from tanh. At large &gamma; the whole rise happens at x &laquo; 1, where ln(1 + x) &asymp; x, so C &rarr; tanh(&gamma;x), and a function of a linear
          variable has a fixed width on a log axis: log&#x2081;&#x2080;(atanh 0.9 / atanh 0.1) = 1.166 dex. Replace the +1 by a threshold (C = tanh(&gamma; ln(x)) above x = 1,
          zero below) and the width is 0.60/&gamma; dex, going to zero. The +1 has no derivation (it is a regulator), yet it is the term the gravity
          sector needs: it gives the finite low-density limit and the C &asymp; &gamma;x onset behind the deep-MOND slope. The same term forbids the sharpest
          density-driven transition in textbook physics (the ideal-Bose-gas row above). That is a fit-free tension on &ldquo;one equation, every scale&rdquo;,
          open until C has an operational meaning in condensed matter. See <Link href="/tier-1-existing#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link>.
          SPARC alone cannot tell &gamma; = &frac12; (simple &mu;) from 0.595 (the RAR function): they are 0.1 apart, against a galaxy-level
          uncertainty of about 0.11.
        </p>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          <strong>Why SPARC&apos;s own fit sits at 0.489 rather than the RAR function&apos;s 0.59 (explorer 2026-11-16).</strong> The cause is neither the grid, nor the loss, nor the 10% error cut.
          Replacing every measured g<sub>obs</sub> in the frozen 2,807-row fit by McGaugh&apos;s relation at its own g<sub>bar</sub> returns &gamma; = 0.587.
          Dropping the error cut moves &gamma; to 0.434, away from 0.59. What is left is the data&apos;s own &plusmn;0.015&ndash;0.02 dex structured residual about the RAR,
          which the template absorbs by moving &gamma; down by 0.1. The template and the RAR fit the points to the same rms (0.1437 dex; &Delta;&chi;&sup2; = 0.83 at
          point level, about 0.6 at galaxy level). So the fitted &gamma; is a high-gain readout of a 0.02 dex wiggle, and the data cannot distinguish 0.49 from 0.59.
        </p>

        <h2>Scope Limit: Universality Classes</h2>
        <div style={{ padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.06)', borderRadius: '6px', borderLeft: '3px solid #ef4444', marginBottom: '1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
            <strong>C(&#x03C1;) cannot encode universality-class structure.</strong> Real phase transitions are
            classified by (spatial dimension <em>d</em>, order-parameter dimension <em>n</em>, symmetry group) —
            these determine whether a system belongs to the 3D-Ising universality class (&#x03B1;&nbsp;=&nbsp;0.110),
            3D-XY (&#x03B1;&nbsp;=&nbsp;&minus;0.015), or mean-field (&#x03B1;&nbsp;=&nbsp;0). C(&#x03C1;) has no
            inputs encoding <em>d</em>, <em>n</em>, or symmetry. It therefore cannot reproduce critical exponents
            or distinguish universality classes — a one-parameter scalar coherence function is structurally
            blind to this information. It has been tested on data once. Near the transition the template is linear in
            (1 &minus; T/T<sub>c</sub>) for every &gamma;, while liquid helium&apos;s superfluid fraction goes as (1 &minus; T/T<sub>c</sub>)<sup>0.67</sup>, and the
            template misfits it at 12&times; the measurement scatter (explorer 2026-11-16).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.5rem 0 0' }}>
            This is a <strong>scope limit</strong>, not a parameter-tuning failure. C(&#x03C1;) describes
            sigmoidal interpolation between coherent and decoherent regimes. It does not claim to predict
            critical exponents, universality-class membership, or quantitative crossover structure.
            The failures documented in <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
            (critical exponents: the category does not apply, since C(&#x03C1;) has no exponents, and the mean-field ones it would inherit miss by factors of 1.3&ndash;1.6;
            T<sub>c</sub> 6.5&times; wrong) fall outside this scope. That scope was drawn after those tests came in, so it describes where the function has not failed yet;
            it is not evidence that the function is right inside it.
          </p>
        </div>

        <h2>Derivation History</h2>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>Session #64-65</strong>: &#x03B3; = 2.0 <em>motivated</em> by 6D phase space degrees of freedom &mdash; see <a href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</a> for why &ldquo;motivated, not derived&rdquo; is the correct framing</li>
          <li><strong>Session #66</strong>: tanh form <em>motivated</em> by the Ising self-consistency equation (tanh appears in the fixed-point, not as a derivation from it)</li>
          <li><strong>Session #67</strong>: Information-theoretic compression argument</li>
          <li><strong>Session #87-91</strong>: Connected to cosmological parameters (a&#x2080;, &#x03A3;&#x2080;)</li>
        </ul>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <PathNextButtons currentPath="/coherence-function" />
          <Link href="/coherence-explorer" className="btn-secondary">
            Try It: Coherence Explorer
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/coherence-function" />
    </>
  );
}
