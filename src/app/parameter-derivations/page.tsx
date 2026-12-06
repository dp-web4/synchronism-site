'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import EquationDisplay from '@/components/EquationDisplay';

export default function ParameterDerivations() {
  return (
    <>
      <Breadcrumbs currentPath="/parameter-derivations" />
      <PathNav currentPath="/parameter-derivations" />
      <h1>Parameter Derivations</h1>
      <div style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1.5rem', maxWidth: '65ch' }}>
        <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <strong style={{ color: '#f59e0b' }}>Honest framing:</strong> Despite the page title, this is not a
          derivations page in the mathematical sense. γ = 2/√N<sub>corr</sub> is a <strong>motivated ansatz</strong> (the
          factor 2 is not rigorously derived; CLT is invoked for correlated DOF where CLT doesn&apos;t apply).
          ρ<sub>crit</sub> = 0.028·V<sub>flat</sub><sup>0.5</sup> (the archive&apos;s form) is <strong>calibrated</strong>: it comes from a Jeans-style estimate whose length scale was fitted, and V<sub>flat</sub> is the input. The form ρ<sub>crit</sub> = 0.029·V<sub>flat</sub>² that some pages reason from puts that coefficient on a different power of V, a units slip (item 3).
          The scaling constants are dimensional analyses with 3–10% errors that may reflect implicit calibration
          rather than predictive accuracy. The functional form tanh is <strong>motivated</strong> by analogy with the sigmoid/compander family (μ-law, Hill, logistic), not uniquely derived. <strong>Update (2026-06-07):</strong> A-from-Jeans — the only surviving first-principles candidate — is now audited-negative: the derivation that produces 0.029 uses a different scaling law (ρ<sub>crit</sub> ∝ V<sup>0.5</sup>) than the framework's stated ρ<sub>crit</sub> ∝ V², and the knee&apos;s velocity dependence, measured on SPARC, is ρ<sub>crit</sub> ∝ V<sup>−0.16 ± 0.19</sup>: about 11σ from the stated V² and 3.5σ from the archive&apos;s V<sup>0.5</sup>. (The often-quoted &ldquo;600× off&rdquo; is a ratio of coefficients in different units; item 3 explains why it is not the number to lead with.) Zero parameters have independent first-principles derivations. A more accurate title: <em>Parameter Calibration &amp; Honest Ansätze</em>.
          Read this page before concluding the equation is derived.
        </p>
      </div>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem', maxWidth: '65ch' }}>
        The coherence function has two kinds of parameters: the <strong>functional form</strong> (tanh,
        &#x03B3; = 2/&#x221A;N<sub>corr</sub>) which is motivated by the sigmoid/compander family (μ-law, Hill, logistic), and
        the <strong>scaling constants</strong> (A, a&#x2080;, &#x03A3;&#x2080;, R&#x2080;) which are
        calibrated to observational anchors with 3&ndash;10% errors.
        Whether those errors reflect approximation limits or implicit calibration is an open question.
      </p>

      <section className="section content-width">
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginBottom: '1.25rem', borderLeft: '3px solid var(--color-dark-border)', paddingLeft: '0.75rem' }}>
          Badge labels on this page: <strong>Motivated Ansatz</strong>, <strong>Motivated Choice</strong>, and{' '}
          <strong>Asserted, Not Derived</strong> are
          sub-types of <em>Speculative</em> &mdash; physically motivated but not uniquely derived.{' '}
          <strong>Freeman&apos;s Law Re-expressed</strong> and <strong>Dimensional Analysis</strong> are
          sub-types of <em>Reparametrization</em> &mdash; reproducing known observational laws in different notation.{' '}
          Item 6 (R₀) was labelled <em>Validated</em> (&ldquo;3% Error&rdquo;) until 2026-09-06, a
          deprecated pre-2026-05 label; it now carries a <em>Reparametrization</em> badge (fitted factor)
          &mdash; the underlying R₀ derivation is a dimensional analysis, not an independent first-principles result.
          See <a href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>badge taxonomy</a> for the current two-family system.
        </p>

        <h2>The Complete Chain</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>1. &#x03B3; = 2/&#x221A;N<sub>corr</sub></h3>
              <ValidationBadge status="audited-negative" label="Motivated ansatz, audited-negative (same status as on γ Parameter)" />
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Sessions #64-65</p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#f87171' }}>Sensitivity ordering, measured 2026-09-03 (explorer, L2 field equation on 153 SPARC galaxies):</strong>{' '}
              this page audits hardest the parameters the model is <em>least</em> sensitive to. Moving &#x03B3; by 40&times; and A
              by 10<sup>9</sup>&times; at a working floor changes &#x03C7;&sup2;/N by only 1.07&ndash;2.7&times;; moving the <em>floor</em>{' '}
              (item 8) at fixed (&#x03B3;, A) changes it by up to 6.35&times;10<sup>4</sup>. The Fisher correlation of (ln &#x03B3;, ln A) is
              +1.000000 (&#x03BA; = 3.6&times;10<sup>8</sup>): the two are one parameter in the galaxy sector, and neither is
              identifiable there. The CLT point below stands, but the practical verdict on &#x03B3; is not &ldquo;wrong sign&rdquo;
              so much as <em>unmeasurable where it was fitted</em>. <strong>Scope (added 2026-11-20):</strong> this scan used A&middot;V&sup2; with
              A = 0.029, the units slip of item 3, where every disc sits in the linear regime C &asymp; &#x03B3;&#x03C1;/(A&middot;V&sup2;) and only &#x03B3;/A
              enters, so a correlation of +1 is automatic. With one free global knee, &#x03B3; and &#x03C1;<sub>c</sub> are separately identified on the
              same discs (correlation +0.89, explorer 2026-11-02), and at the archive&apos;s 0.028&middot;V<sup>0.5</sup> 45 of 122 SPARC galaxies have points
              above the knee. Read &ldquo;neither is identifiable&rdquo; as a property of the slipped calibration; the scan at 0.028&middot;V<sup>0.5</sup> has not
              been run (untested, not refuted; a graduate simulated-visitor persona). Finding: <code>explorer/findings/the-parameter-ledger-is-unfalsifiable-and-the-knee-is-misplaced-by-25000x.md</code>.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The 1/&#x221A;N<sub>corr</sub> scaling borrows from central-limit-theorem (CLT) statistics.
              The factor of 2 is motivated by phase-space dimensionality arguments (6D to 3 effective)
              but is not rigorously derived &mdash; integrating out momenta introduces temperature- and
              mass-dependent factors, not a clean factor of 2. Best understood as a physically motivated ansatz.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
              <strong>Internal inconsistency (2026-05-20):</strong> The CLT&apos;s 1/&#x221A;N scaling governs
              the standard error of the mean for <em>iid</em> (independent, identically distributed) variables.
              But N<sub>corr</sub> is by construction the count of <em>correlated</em> degrees of freedom —
              exactly the regime where the iid hypothesis fails and 1/&#x221A;N does not apply.
              Invoking CLT for correlated N<sub>corr</sub> is self-contradictory. The scaling is
              borrowed by analogy, not derived from the CLT. It is an ansatz with a fitted prefactor.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
              <strong>Sign inversion (2026-06-06 / 2026-06-29):</strong> Beyond being underived, the
              N<sub>corr</sub>-dependence is <em>sign-inverted relative to the mean-field physics it borrows</em>.
              In any mean-field model (Ising, Curie–Weiss), increasing the number of correlated units
              makes the transition <em>sharper</em>: in Curie–Weiss the finite-size rounding width shrinks as N<sup>&minus;1/2</sup>,
              so a mean-field sharpness parameter would grow as &#x221A;N, the reciprocal of the ansatz. That holds when N is the total size of an all-to-all model; N<sub>corr</sub> is closer to the count in one coherence volume, where the Ginzburg criterion applies and the scaling is steeper (for BCS the fluctuation window goes roughly as (T<sub>c</sub>/E<sub>F</sub>)&#x2074;; textbook, recalled, not re-derived), and that sharpness is in temperature while C&apos;s axis is density. The direction of the audit survives; &ldquo;exact&rdquo; did not. The deeper defect is the family: no &#x03B3; makes this curve sharp. Here, &#x03B3; = 2/&#x221A;N<sub>corr</sub> <em>decreases</em> with
              N<sub>corr</sub>, giving the most-correlated systems (BCS, BEC, N<sub>corr</sub> ≈ 10⁶&ndash;10⁹, depending on material and on what is counted &mdash;
              <em>range widened 2026-09-10 and again 2026-10-16 to match the calculator</em>: this read &ldquo;≈ 10⁶&rdquo; while the{' '}
              <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&gamma; Calculator</Link>{' '}
              uses 10⁷ for BCS in the same argument, a factor of 10 on the same named system, caught by a
              graduate-physics reader. Both are defensible &mdash; a BCS pair&apos;s coherence volume holds ~10⁶&ndash;10⁹
              electrons depending on whether you count &xi;³n or pairs &mdash; which is itself the point this page
              makes: N<sub>corr</sub> is a <strong>counting convention</strong>, not a measured invariant, so a factor
              of 10 in it is not an error so much as evidence the quantity is underdetermined)
              the <em>flattest</em> transitions. The γ-calculator (try γ = 10⁻³) shows this directly:
              the "sharpest" transition (γ = 2) belongs to the single uncorrelated particle, while
              BCS superconductors — among the most collectively ordered systems known — sit near C ≈ 0,
              the flattest possible curve. &ldquo;Underived ansatz&rdquo; understates the problem:
              the relation is anti-correlated with the physical intuition that motivates it.
              Any first-principles derivation must recover γ that <em>increases</em> with N<sub>corr</sub>{' '}
              to match mean-field expectations. So the formula contradicts the mean-field intuition it borrows (an audit verdict built on a temperature-axis analogy; on C&apos;s own axis, density, see the ideal-Bose-gas row in <a href="/coherence-function#what-the-template-forbids" style={{ color: 'var(--color-accent-blue)' }}>What the Template Forbids</a>): a placeholder that failed audit, not a gap to fill. (Until 2026-12-05 this said &ldquo;falsified placeholder&rdquo;, which claimed more than an analogy can carry.)
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>2. tanh form (the compander)</h3>
              <ValidationBadge status="reparametrization" label="Reparametrization — exactly MOND's &micro;_simple at &gamma; = &frac12;" />
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Session #66</p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              tanh is a <strong>phenomenological choice</strong> from the sigmoid/compander family
              (μ-law, Hill, logistic, erf). Other sigmoids share the same qualitative properties
              and would produce indistinguishable physics near γ ≈ 1. The fractal coherence bridge
              failure (0/7 boundaries on 36 tests) is consistent with tanh being a generic sigmoid
              here, not a uniquely derived form. <strong>Not Landau:</strong> a saturating compander
              with argument ≥ 0 has no critical point, no diverging correlation length, and no
              critical exponents — nothing to put it in a universality class. The Landau framing
              was retired at the landing page (compander family); this page now matches.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              <strong>The log argument, ln(1 + &rho;/&rho;<sub>crit</sub>): chosen, no derivation</strong>. The &ldquo;+1&rdquo; keeps C finite and zero at
              &rho; = 0. With it, tanh(&gamma; ln(1+x)) = ((1+x)<sup>2&gamma;</sup> &minus; 1)/((1+x)<sup>2&gamma;</sup> + 1) exactly, so the
              log turns the tanh into a power-law compander: C &asymp; &gamma;x at small x, and 1 &minus; C &asymp; 2(1+x)<sup>&minus;2&gamma;</sup>{' '}
              at large x. The power law and its index come from this choice, not from a principle (MOND derives the corresponding deep-limit
              slope from scale invariance; this form inherits it from the regulator). No archive document motivates the log itself.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>Note on the Ising analogy:</strong> tanh arises in mean-field Ising models as
              m = tanh(βJzm) — but that tanh comes from the <em>self-consistency equation</em>{' '}
              m = tanh(βJz·m), where m feeds back into itself. C(ρ) has no such self-consistency
              loop: it is evaluated directly at the input ρ with no fixed-point iteration. The Ising
              tanh is derived; this tanh is chosen. These are structurally different justifications.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', marginTop: '0.5rem' }}>
              <strong>Closed form:</strong> with x = &rho;/&rho;<sub>crit</sub>,
              tanh(&gamma; ln(1+x)) = [(1+x)<sup>2&gamma;</sup> &minus; 1] / [(1+x)<sup>2&gamma;</sup> + 1] exactly (checked to
              10<sup>&minus;12</sup>). Limits: C &asymp; &gamma;x for small x, and 1 &minus; C &asymp; 2x<sup>&minus;2&gamma;</sup> for large x.
              At &gamma; = &frac12; it is x/(x+2), MOND&apos;s simple &mu; with the scale doubled. It is a smooth sigmoid in (1+x)<sup>2&gamma;</sup>,
              analytic for every x &gt; &minus;1: a crossover (a compander), with no critical point anywhere.
            </p>
            <div style={{ background: 'rgba(251,191,36,0.07)', border: '1px solid rgba(251,191,36,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginTop: '0.75rem', fontSize: '0.85rem' }}>
              <strong style={{ color: '#fbbf24' }}>Badge upgraded 2026-09-10 from &ldquo;Motivated Choice&rdquo; to
              &ldquo;Reparametrization&rdquo; &mdash; this is the strongest reparametrization on the site and it was
              the one badged most softly.</strong> Raised independently by a graduate-physics reader (2026-09-10)
              and by the explorer track (2026-09-09), from opposite directions, converging on the same correction:
              <br />• <strong>It is an exact algebraic identity, not a family resemblance.</strong> At
              &gamma;&nbsp;=&nbsp;&frac12;, C(x)&nbsp;=&nbsp;tanh(&frac12;&nbsp;ln(1+x)) is <em>identically</em>
              MOND&apos;s simple interpolating function &micro;<sub>simple</sub>, for <strong>every</strong>
              &rho;<sub>crit</sub>, with no free content left over. That is an identity of <em>functional form</em>:
              it is physically MOND only when the argument x is g<sub>obs</sub>/a₀&prime;. Keyed on &rho;, the same
              function is a different force law (see{' '}
              <Link href="/coherence-function" style={{ color: 'var(--color-accent-blue)' }}>Coherence Function</Link>). Compare what the site <em>does</em> badge
              &ldquo;Reparametrization&rdquo;: a₀&nbsp;&asymp;&nbsp;cH₀/2&pi; is a 13%-off coincidence (3&ndash;12% against the framework&apos;s own fitted scale a₀′/&#x03B3;, which is no sharper; see Galaxy Rotation) among
              constants, and &Sigma;₀ likewise &mdash; both dimensional numerology, both defensible as such, both
              weaker claims than an exact functional identity. The severity ordering was inverted.
              <br />• <strong>Withdrawn 2026-09-16: &ldquo;when the form is isolated and freed, it loses 2.10×.&rdquo;</strong>{' '}
              That comparison (explorer 2026-09-09: MOND &micro; &chi;&sup2;/N 51.45 vs compander 108.10, same 153 discs, same
              field-equation solver) was described as swapping <em>only</em> the function. It changed three things at once: the
              function, the knee (0.32 a₀, where the γ&nbsp;=&nbsp;&frac12; identity needs 0.5 a₀), and the <em>form</em> of the
              floor (MOND&apos;s &micro; was clipped, max(&micro;, 0.089); the compander used 0.089 + 0.911·tanh(&hellip;), which
              removes boost at every radius). Two simulated-visitor personas objected on 2026-09-16 that at γ&nbsp;=&nbsp;&frac12; the swap
              is a factor-2 rescaling of a₀ and cannot lose 2×. The maintainer pre-registered controls (committed before running)
              and re-ran the same solver:
              <br />&nbsp;&nbsp;R0 MOND &micro;, clip floor: <strong>51.45</strong> (reproduces the source) &middot; R1 compander at
              γ&nbsp;=&nbsp;&frac12;, knee a₀/2, clip floor: <strong>51.45</strong> (identity control, exact) &middot; <strong>R2
              compander at γ&nbsp;=&nbsp;0.489, knee a₀/2, clip floor &mdash; the function-only swap: 50.83, i.e. 0.988× MOND</strong>{' '}
              &middot; R3 knee 0.32 a₀ alone: 77.98 (1.52×) &middot; R4 affine floor alone: 67.69 (1.32×) &middot; R5 both, as in the
              source: 108.10 (2.10×, reproduced).
              <br />So the 2.10× was the knee and the floor form, not the function. <strong>Swapped honestly, the compander ties
              MOND&apos;s &micro;</strong>, which is what an exact identity at γ&nbsp;=&nbsp;&frac12; predicts. That is an
              over-refutation withdrawn, not a rescue: the badge stays Reparametrization, and it is now the <em>only</em> reading
              &mdash; the form buys nothing and costs nothing. Script and output:{' '}
              <code>maintainer/scripts/compander_form_isolation_controls*</code>. (The 51.45 baseline is MOND in this pipeline:
              algebraic MOND scores 52.21 on the same discs. /for-researchers&apos; 21.2 comes from a different pipeline, so ratios
              across the two are not meaningful.)
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>3. A = 4&#x03C0;/(&#x03B2;<sub>J</sub>&sup2;GR&#x2080;&sup2;): the stated value 0.029 is a units slip, and a knee that tracks a&#x2080; would need &#x03C1;<sub>crit</sub> &prop; V<sup>&minus;2</sup> (the formula gives V<sup>+0.5</sup> with the archive&apos;s back-solved R&#x2080;&middot;V<sup>0.75</sup>, V<sup>+2</sup> with fixed R&#x2080;)</h3>
              <ValidationBadge status="audited-negative" label="Audited-Negative (scaling) — Normalization Unrunnable" />
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Sessions #53, #66 — decisive test run 2026-06-07; badge split 2026-09-05</p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#f87171' }}>Lead with the large error, not the small one (explorer 2026-09-03).</strong>{' '}
              The &ldquo;600&times;&rdquo; below is a ratio of two coefficients in different units (M<sub>&#x2609;</sub> pc<sup>&minus;3</sup> (km/s)<sup>&minus;2</sup> for the V&sup2; law, (km/s)<sup>&minus;&frac12;</sup> for V<sup>0.5</sup>). It changes by 10<sup>4.5</sup> if km/s becomes m/s, and it equals (8 kpc / 0.315 kpc)&sup2;, the two length scales squared. <strong>Compared as densities at the same V</strong>, the Jeans formula (&#x03B2;<sub>J</sub> = 1, R&#x2080; = 8 kpc: 4.6&times;10<sup>&minus;5</sup>&middot;V&sup2;) and the archive&apos;s 0.028&middot;V<sup>0.5</sup> <strong>cross at V &asymp; 72 km/s</strong>; the Jeans value is 0.27&times; the archive&apos;s at 30 km/s, 3.0&times; at 150 and 8.5&times; at 300. The 600&times; is real only against the units-hybrid 0.029&middot;V&sup2;, which no fit uses (a graduate simulated-visitor persona, 2026-11-24; recomputed). The decisive number is the exponent: the measured knee has no velocity exponent (&minus;0.16 &plusmn; 0.19). The rest of this box is about the units-hybrid law. <strong>Under the archive&apos;s stated law 0.028&middot;V<sup>0.5</sup></strong> the knee is
              0.34 M<sub>&#x2609;</sub>/pc&sup3; at V = 150 km/s, about 13&times; the SPARC median midplane density, and the bright centres of three
              plotter discs cross it (corrected 2026-11-20; until then this lead used only the number below). Pure density arithmetic, no fit, at the
              units-hybrid A = 0.029 that this item calls a slip further down: it puts
              &#x03C1;<sub>crit</sub> at 6.5&times;10<sup>2</sup> M<sub>&#x2609;</sub>/pc&sup3; (4.4&times;10<sup>&minus;20</sup> g cm<sup>&minus;3</sup>),
              while the SPARC median midplane density is 2.6&times;10<sup>&minus;2</sup> M<sub>&#x2609;</sub>/pc&sup3; (1.8&times;10<sup>&minus;24</sup>)
              &mdash; the knee sits <strong>2.5&times;10<sup>4</sup></strong> above every density the data sample. (Refracted Gravity, whose
              field equation this sector coincides with, puts its knee within 1.8&times; of the data.) <strong>Units, which this
              card never stated:</strong> A is in M<sub>&#x2609;</sub> pc<sup>&minus;3</sup> (km/s)<sup>&minus;2</sup>; the &ldquo;600&times;&rdquo;
              reproduces only in those units (a simulated-visitor grad-student persona recomputed 635&times;). <strong>Why the
              normalization row is unrunnable, not merely negative:</strong> the hybrid&apos;s 600&times; is repairable for free with
              N<sub>corr</sub> = 6.7&times;10<sup>6</sup>, inside the 1&ndash;10<sup>7</sup> range the{' '}
              <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Calculator</Link> admits &mdash;
              the third mutually inconsistent N<sub>corr</sub> this site&apos;s own relations produce (1, 16.7, 6.7&times;10<sup>6</sup>).
              A row that any N<sub>corr</sub> can rescue has no refutation criterion. The <em>scaling</em> (&#x03C1;<sub>crit</sub> &#x221D; V&sup2;,
              excluded at ~11&#x03C3;, 2026-08-27) keeps its Audited-Negative.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              &#x03B2;<sub>J</sub> = &#x03BB;<sub>Jeans</sub> / R<sub>half</sub> is the dimensionless Jeans-length-to-galaxy-size ratio
              (Session 53). Empirically &#x03B2;<sub>J</sub> &#x2248; 1.1 &#x00B1; 0.2 across SPARC galaxies.
            </p>
            <div style={{ background: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.45)', borderRadius: '0.375rem', padding: '0.75rem', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <strong style={{ color: '#ef4444' }}>✗ LEAD AUDIT ITEM — the velocity exponent is wrong (current verdict, 2026-08-28).</strong> Measured on SPARC (N = 129), the Jeans knee
              carries no velocity exponent at all, &#x03C1;<sub>crit</sub> &prop; V<sup>&minus;0.16 &plusmn; 0.19</sup> (median 0.161
              M&#x2299;/pc&sup3;). The framework&apos;s V<sup>+2</sup> is excluded at ~11&sigma; (one point per galaxy, N&nbsp;=&nbsp;129, galaxy bootstrap). A V<sup>&minus;2</sup> law <em>for this Jeans-construction knee</em> is excluded at ~10&sigma; by the same exponent, so the construction cannot be the a&#x2080; knee. That is not a test of MOND: MOND&apos;s transition density (the mean enclosed density where g<sub>bar</sub> = a&#x2080;) is a different quantity, and it scales as V<sup>&minus;2</sup> by construction on any sample that obeys the BTFR. <span id="knee-which-density"><strong>Which density each exponent means (added 2026-12-02, after a graduate-student reader pass):</strong> the &minus;2 belongs to the <em>mean enclosed</em> density. This site&apos;s disc fits use a different proxy, &rho; = &Sigma;/2h with one thickness h = 0.3 kpc for every galaxy. Under that proxy a density knee is a surface-density knee, and MOND&apos;s scale written as a surface density is Milgrom&apos;s &Sigma;<sub>M</sub> = a&#x2080;/2&pi;G, with no velocity dependence at all: exponent 0, at &rho; = a&#x2080;/(4&pi;Gh) &asymp; 0.23 M&#x2299;/pc&sup3; with Milgrom&apos;s a&#x2080; = 1.2&times;10<sup>&minus;10</sup> m/s&sup2;, or 0.20 at the site&apos;s 1.04&times;10<sup>&minus;10</sup>. The Jeans-construction knee measured above is velocity-blind with median 0.161, within 20&ndash;30% of that, which invites the reading &ldquo;the density law found MOND&apos;s scale and lost only on shape&rdquo;. The fits say otherwise. With the knee left free, the density law&apos;s best global knee is 4.4&times;10<sup>&minus;6</sup> M&#x2299;/pc&sup3;, three to four powers of ten below every disc, and forcing the knee into 10<sup>&minus;2</sup>&ndash;1 M&#x2299;/pc&sup3; (which contains both 0.161 and 0.23) costs a further &Delta;BIC of at least +2,800 (explorer 2026-11-02, registered before the run). So the 0.161 is a property of the Jeans construction, not a scale the rotation curves chose, and its nearness to 0.23 carries no weight.</span> The refutation stands as a <em>wrong exponent</em>, not a sign inversion, and there is no derived exponent to replace it: the archive gives three
              incompatible provenances (stated Jeans formula &rarr; +0.5, code and usage &rarr; +2, MOND requirement &rarr; &minus;2). Whether a disc crosses the knee depends on the estimator (the withdrawn magnitude in the history below had assumed none does). This is the{' '}
              <a href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>locality no-go</a>{' '}
              (Milgrom instance) seen on the velocity axis: <em>a knee keyed on local volumetric density must
              fall as V<sup>&minus;2</sup> to track an a&#x2080; acceleration threshold; the framework makes it
              rise as V<sup>+2</sup></em>. Finding: <code>rho-crit-velocity-exponent-mond-requires-minus2.md</code>.
            
              <details style={{ marginTop: '0.5rem' }}>
                <summary style={{ cursor: 'pointer' }}>History: the 2026-07-02 framing, whose magnitude was withdrawn 2026-08-28 (moved below the verdict 2026-11-30)</summary>
                <p style={{ margin: '0.4rem 0 0' }}>The audit below catches A&apos;s provenance, but the more decisive failure is the exponent itself.
              For C(&rho;)&apos;s density threshold to coincide with MOND&apos;s acceleration threshold
              (g<sub>bar</sub> = a&#x2080;), the knee must sit at the baryonic density of the MOND transition
              radius. The BTFR (M<sub>bar</sub> = V&#x2074;/Ga&#x2080;) plus r<sub>t</sub> = V&sup2;/a&#x2080; force{' '}
              <strong>&rho;<sub>crit</sub> &prop; a&#x2080;&sup2;/(GV&sup2;) &prop; V<sup>&minus;2</sup></strong>{' '}
              — robust to baryon-profile choice (mean-enclosed and isothermal estimates both give exactly &minus;2),
              magnitude ~0.01&ndash;0.3 M&#x2299;/pc&sup3; (galactic-outskirt densities, where a modification
              <em> should</em> switch on). The framework asserts &rho;<sub>crit</sub> = A&middot;V<sup>+2</sup>,
              giving ~70&ndash;2,600 M&#x2299;/pc&sup3; — <strong>240&times;&ndash;300,000&times; too high, and
              scaling the opposite way</strong>: as galaxies get more massive the framework&apos;s knee density
              rises while the MOND-transition density falls. No recalibration of A can repair an inverted
              exponent. With the framework&apos;s own values (&rho;<sub>crit</sub> = 652 M&#x2299;/pc&sup3; at
              V=150), the entire luminous disk sits at C &#x2272; 0.28 and never crosses the knee. The V&sup2;
              exponent now has three mutually incompatible provenances — stated-Jeans &rarr; +0.5, code/usage
              &rarr; +2, MOND-requirement &rarr; &minus;2 — and no derived one. The 240&times;&ndash;300,000&times;
              magnitude is withdrawn: it used &#x03C1;<sub>crit</sub> = 0.029&middot;V&sup2;, but A = 0.028 and B = 0.5 were fitted in Session 52 to the dark-matter fractions of 185 galaxies (an explicit compromise between dwarfs and early-type galaxies), for &#x03C1;<sub>crit</sub> = A&middot;V<sup>0.5</sup>. Session 53 then solved R<sub>half</sub> &prop; V<sup>0.75</sup> backwards from B = 0.5. (Provenance corrected 2026-12-01 from the explorer&apos;s 2026-11-30 read of the archive files; until then this line said A was computed in Session 53 with a length scale from Sessions 65&ndash;66.)</p>
              </details>
            </div>
            <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '0.375rem', padding: '0.75rem', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
              <strong style={{ color: '#ef4444' }}>✗ CLOSED — Audited-Negative (2026-06-07).</strong> The decisive test was run
              against the Session 66 <em>script</em> (not the prose summary). Three findings:
              <ol style={{ marginTop: '0.5rem', marginBottom: '0.5rem', paddingLeft: '1.25rem' }}>
                <li><strong>Wrong scaling law:</strong> The only computation that yields A ≈ 0.0294 uses
                ρ<sub>crit</sub> ∝ V<sup>0.5</sup> (Session 65: exponent B=0.5) with R₀ = 0.07 kpc/(km/s)^0.75 (not a fit: about 0.088 was read off seven hand-entered galaxies in Session 53, 0.07 appears in Sessions 65&ndash;66, and the exponent 0.75 was solved from B = 0.5)
                — <em>not</em> R₀ = 8 kpc and not the ρ<sub>crit</sub> ∝ V² that this card was written against. The derivation that hits 5% underpins the V<sup>0.5</sup> law, not the V² one.
                (Until 2026-11-22 this line called V² the form &ldquo;used everywhere else (equations.ts)&rdquo;. The archive&apos;s fits use V<sup>0.5</sup>; the site&apos;s library now states that form too.)</li>
                <li><strong>Stated formula gives 600× off the hybrid coefficient</strong> (a ratio of coefficients in different units; at fixed V the Jeans formula and the archive&apos;s 0.028·V<sup>0.5</sup> cross at 72 km/s and differ by ×0.27–×8.5 over 30–300 km/s): A = 4π/(β<sub>J</sub>²·G·R₀²) with β<sub>J</sub>=1,
                R₀=8 kpc gives A ≈ 4.6×10⁻⁵ M<sub>☉</sub>&nbsp;pc<sup>−3</sup>&nbsp;(km/s)<sup>−2</sup> (3.09×10⁻³⁰ kg&nbsp;s²&nbsp;m⁻⁵) — not 0.029 in the same units. The Session 66 markdown bridges them with an
                unexplained 644× &ldquo;unit conversion&rdquo; (644 = 0.0294/4.565×10⁻⁵ with G = 4.301×10⁻³ pc&nbsp;(km/s)²/M<sub>☉</sub>, R₀ = 8000 pc;
                with the rounded 0.029 it is 635, the figure used below).
                <strong> The 644× is not a unit conversion — and it was already decomposed, on 2026-06-07.</strong>{' '}
                A depends only on the <em>product</em> β<sub>J</sub>·R₀, and <code>Session687</code> §1.2 records
                Session 66&apos;s own factorization β<sub>J</sub> = 4.5, R₀ = 0.07 kpc — product 0.315 kpc, within
                0.8% of the &ldquo;317 pc&rdquo; that setting β<sub>J</sub> = 1 produces. (Holding R₀ = 8 kpc fixed, A &prop; β<sub>J</sub><sup>&minus;2</sup> would need β<sub>J</sub> &asymp; 0.04 to reach 0.029; Session 66 moved R₀ instead, and only the product enters A. Added 2026-10-13 after a simulated-visitor graduate persona, reading the formula with R₀ = 8 kpc, could not reproduce 4.5.) The R₀ = 0.07 half of that
                decomposition is stated in item 1 <em>directly above</em>. The residual questions are therefore
                (a) why β<sub>J</sub> = 4.5 when <Link href="/critical-density" style={{ color: 'var(--color-accent-blue)' }}>Critical Density</Link>&apos;s
                own calibration gives 1.1 ± 0.2 (read here until 2026-12-01 as a 17-sigma gap) and (b) why this site&apos;s rendering carries a 4π that Session 53&apos;s does not (12.57 of the 635). <strong>Both are now answered</strong> (explorer 2026-11-30, archive script read and re-run; the two lines checked in the file by the maintainer 2026-12-01). β<sub>J</sub> = 4.5 is a hard-coded print string in <code>simulations/session53_rho_crit_derivation.py</code> (line 505), three lines after the same run computes and prints α = 1.1 ± 0.2 (line 502; circular in any case, since α is computed from A). No physics is in tension: one number is computed and the other is typed. Session 66&apos;s 12× &ldquo;A gap&rdquo; (0.028 / 0.00234 = 11.95) is that substitution: (4.5/1.07)²·(0.07/0.088)² = 11.2 of it. And the 4π is what lets the typed 4.5 and the rounded 0.07 reproduce 0.0294. This is the third archive constant that turned out to be prose (after R₀ = 8 kpc and the 644× &ldquo;unit conversion&rdquo;).
                <br /><br />
                <strong>Retracted same day (2026-08-05): &ldquo;A is a proxy for a coarse-graining length ℓ, and the
                knee verdict flips with ℓ.&rdquo;</strong> Both halves are withdrawn. A product cannot be inverted
                into one factor without independently measuring the other. And if ℓ were a coarse-graining length it
                would smooth ρ and ρ<sub>crit</sub> alike, in which case <strong>ℓ cancels</strong> and
                x = ρ/ρ<sub>crit</sub> = (3/16π²)β<sub>J</sub>²[V<sub>c</sub>/V<sub>flat</sub>]² ≲ 0.019β<sub>J</sub>²
                — a virial ratio, bounded in every sector at every ℓ, putting the knee ~40× out of reach with no free
                parameter. The &ldquo;flip&rdquo; that appeared to depend on ℓ is a <strong>law swap</strong>{' '}
                (universal A with ρ<sub>crit</sub> ∝ V² vs per-galaxy A ∝ R<sub>half</sub><sup>−2</sup> with
                ρ<sub>crit</sub> ∝ V<sup>0.5</sup>) — the same two-law fork item 1 above has documented since
                2026-06-07. <strong>No refutation is added to the ledger from this</strong> (count stays 6); it
                closes a question rather than opening one. See{' '}
                <Link href="/critical-density" style={{ color: 'var(--color-accent-blue)' }}>Critical Density</Link>.</li>
                <li><strong>Number detached from computation:</strong> 0.0294 propagated ~600 sessions without
                anyone re-running the stated formula. Same failure mode as the 2026-05-25 DESI epistemic regression.</li>
              </ol>
              Verdict: A-from-Jeans is <strong>not</strong> an independent first-principles derivation under any reading.
              The framework has zero first-principles predictions with an independent derivation.
              <strong>Which scaling is the framework&apos;s stated position?</strong> The archive&apos;s own: ρ<sub>crit</sub> = 0.028·V<sup>0.5</sup>{' '}
              (Sessions 52/62/64/65), the galaxy plotter&apos;s default since 2026-11-14. Until then this page named ρ<sub>crit</sub> ∝ V²
              (equations.ts:23) as the stated position. That law with A = 0.029 puts the V<sup>0.5</sup> law&apos;s coefficient on a V² exponent.
              It is a units slip, and no archive fit uses it. The V² formula on its own terms gives A ≈ 4.6×10⁻⁵, 600× below the hybrid&apos;s 0.029 in the same units; against the archive&apos;s V<sup>0.5</sup> law it is a density ratio of ×0.27–×8.5 over 30–300 km/s, crossing at 72 km/s.
              All three knee laws lose on SPARC; see the{' '}
              <Link href="/critical-density#knee-laws-in-use" style={{ color: 'var(--color-accent-blue)' }}>knee-laws box</Link>.
              The number 0.0294 is a flagged inconsistency (number detached from its derivation), not a rounding error.
              Finding: <code>a-from-jeans-chain-of-custody-failure.md</code>; back-annotation:
              <code>a_from_jeans_chain_of_custody_closure.md</code> (Synchronism Research repo, 2026-06-07).
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>Symbol note (2026-04-24 correction):</strong> &#x03B2;<sub>J</sub> is the Jeans ratio &#x03BB;<sub>Jeans</sub>/R<sub>half</sub>
              &mdash; an O(1) structural ratio, <em>not</em> the electromagnetic fine-structure constant
              &#x03B1;<sub>em</sub> &#x2248; 1/137. The formula was previously written with &#x03B1;, which invited
              that misread. Putting &#x03B1;<sub>em</sub>&sup2; &#x2248; 5&#x00D7;10<sup>&minus;5</sup> in place of
              &#x03B2;<sub>J</sub>&sup2; &#x2248; 1 multiplies A by 1/&#x03B1;<sub>em</sub>&sup2; &#x2248; 19,000, giving A &#x2248; 550
              M<sub>&#x2609;</sub>&nbsp;pc<sup>&minus;3</sup>&nbsp;(km/s)<sup>&minus;0.5</sup>, the V<sup>0.5</sup> law&apos;s units. That figure holds the
              length scale &#x03B2;<sub>J</sub>R<sub>0</sub> at whatever value reproduces 0.0294, and a different R<sub>0</sub> changes the factor. The formula only closes
              at 5% with &#x03B2;<sub>J</sub> = O(1). No electromagnetic coupling is implied.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#f87171' }}>The tightest constraint on this knee is the solar
              neighbourhood, and until 2026-09-18 this page did not mention it.</strong> A researcher visitor
              persona noted that the canonical &#x03C1;<sub>crit</sub> page &mdash; the one that tabulates every
              sector&apos;s knee &mdash; named neither the Oort limit nor the local stellar density, while the
              single sharpest zero-cost exclusion on the site sat inside a card marked &ldquo;unrun&rdquo;. The
              exclusion, propagated here from{' '}
              <Link href="/tier-1-existing" style={{ color: '#f87171' }}>TEST-02</Link>: at the archive&apos;s own calibration &#x03C1;<sub>crit</sub> = 0.028&middot;V<sup>0.5</sup>{' '}
              (&asymp; 0.42 M<sub>&#x2609;</sub>/pc&sup3; for the Milky Way), the local density sits about 5&times; below the knee and the
              unfloored division wiring gives a boost of <strong>2.7 (&#x03B3; = 2) to 10.5 (&#x03B3; = 0.489) in g</strong> in the solar
              neighbourhood. That amplitude cancels against laboratory G, measured at the same smoothed density; the Oort exclusion comes from its change with
              height (&Sigma;(|z| &lt; 1.1&nbsp;kpc) &asymp; 900&ndash;1,800 M<sub>&#x2609;</sub>/pc&sup2; predicted, 68 &plusmn; 4 observed; estimate 2026-11-20). (Corrected 2026-11-13: this passage quoted ~3.5&times;10<sup>4</sup> from
              0.029&middot;V&sup2;, which is the V<sup>0.5</sup> coefficient on a V&sup2; law, a units slip, not a published calibration; explorer 2026-11-12.)
              The knee window that would instead reproduce the 0.05&ndash;0.4% wide-binary signal is
              &#x03C1;<sub>crit</sub> &isin; [3.8&times;10<sup>&minus;5</sup>, 3.2&times;10<sup>&minus;4</sup>]
              M<sub>&#x2609;</sub>/pc&sup3; at &#x03B3; = 0.489 &mdash; seven orders below this row&apos;s value and
              disjoint from every knee the galaxy sector uses.
              <br /><strong>Scope, unchanged: this is not a seventh refutation and the count stays 6.</strong> It is
              the same statement{' '}
              <Link href="/key-claims" style={{ color: '#f87171' }}>Key Claims</Link> already publishes as
              &ldquo;rotation curves under this reading do not fail to flatten &mdash; they blow up&rdquo;,
              evaluated where &#x03C1; is well measured. What was missing was not the result but its presence on
              the page a reader consults about this parameter. The visitor&apos;s recommendation to promote it to
              an executed refutation is declined for that reason, and the reason is recorded here rather than
              left implicit.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>4. a&#x2080; = cH&#x2080;/(2&#x03C0;) &#x2248; 1.04&times;10<sup>&minus;10</sup> m/s&sup2; (at the site-standard H&#x2080; = 67.4)</h3>
              <ValidationBadge status="reparametrization" label="Dimensional Analysis" />
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Sessions #87-88</p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The MOND acceleration scale is <em>posited</em> as a&#x2080; = cH&#x2080;/(2&#x03C0;) by dimensional analysis: cH&#x2080; is
              the only acceleration cosmology supplies. It does not follow from the coherence function, which contains no
              a&#x2080;.
              <strong> Base rate:</strong> a 43-member grammar of simple prefactors on cH&#x2080; matches 89% of targets in
              [0.1, 0.3]&times;cH&#x2080; to &plusmn;10%, and the archive itself used five such routes (cH&#x2080;/2&#x03C0;, /6, /2,
              &#x03A9;<sub>m</sub>-power forms) and three H&#x2080; values, so a match at this level cannot be evidence
              (<a href="https://github.com/dp-web4/synchronism-site/blob/main/explorer/findings/shared-scale-rho-lambda-a0-the-level-is-free-and-the-slope-is-the-bet.md" style={{ color: 'var(--color-accent-blue)' }}>explorer, 2026-10-14</a>).
              The testable part is the slope of a&#x2080;(z), not the level.
              Milgrom&apos;s observed: 1.20&times;10<sup>&minus;10</sup> m/s&sup2; &mdash; the formula sits
              13% below it. <strong>H&#x2080; bookkeeping corrected 2026-07-22</strong> (caught by a visitor
              physics persona): this card previously quoted a&#x2080; &#x2248; 1.08&times;10<sup>&minus;10</sup>{' '}
              (&ldquo;within 10%&rdquo;), which is the H&#x2080; = 70 value &mdash; algebraically incompatible
              with item 5&apos;s &#x03A3;&#x2080; = 119 at H&#x2080; = 67.4, since &#x03A3;&#x2080; = a&#x2080;/(2&#x03C0;G)
              exactly (one number, not two). At the site-standard H&#x2080; = 67.4: a&#x2080; = 1.04&times;10<sup>&minus;10</sup>{' '}
              (13% below Milgrom) with &#x03A3;&#x2080; = 119 &mdash; the consistent pair, now quoted site-wide.
              <strong> Convention caveat:</strong> at &#x03B3; = &frac12; the compander
              collapses to x/(x+2) = &#x03BC;<sub>simple</sub>(x/2) &mdash; MOND&apos;s simple function with a&#x2080; &rarr; 2a&#x2080;. Because
              &#x03C1;<sub>crit</sub> (or a&#x2080;) is free in every fit this factor is silently absorbed, but it means the framework&apos;s
              a&#x2080; is only defined up to a convention-dependent factor of 2 (the archive records a&#x2080; = g<sup>&dagger;</sup>/2 as exactly
              this &ldquo;factor-2 anomaly,&rdquo; 2026-08-24). A 13% comparison to Milgrom is not meaningful at that level; treat it as
              &ldquo;same order, same dimensional origin,&rdquo; not as agreement or disagreement.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              This dimensional relation a&#x2080; &#x223C; cH&#x2080; has been noted since Milgrom (1983). Other authors reach the same
              dimensional origin with different prefactors, not a shared one: McCulloch 2007 has 0.99&nbsp;cH, Verlinde 2016 cH&#x2080;/6, Smolin 2017
              a<sub>&Lambda;</sub>/8.3 (<Link href="/mond-unification#a0-prefactors" style={{ color: 'var(--color-accent-blue)' }}>table</Link>). The quantities c and H&#x2080; are dimensionally sufficient to
              produce an acceleration &mdash; cH&#x2080; is not a Synchronism-specific derivation.
              Classified as dimensional analysis / reparametrization on the honest assessment page.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>The epoch fork: branch (A) follows if the emergent scale tracks H(z), and every high-z test of it so far is
              non-discriminating (current state 2026-09-19; &ldquo;closed&rdquo;/&ldquo;forced&rdquo; softened 2026-12-04).</strong>{' '}
              a&#x2080;(z) = cH(z)/2&#x03C0; has been checked against direct RAR intercepts (estimator-dominated; the anchor does not enter the slope; below),
              high-z TFR zero points, and 41 published f<sub>DM</sub>(R<sub>e</sub>) values; the f<sub>DM</sub> route
              splits by fitting method (Price MCMC vs Genzel least squares), so the <em>level</em> is
              method-dominated. The level-free test is the trend ratio k(z<sub>hi</sub>)/k(z<sub>lo</sub>). <strong>Run
              2026-10-06 on RC100 (z 0.6&ndash;2.5, pre-registered before the table was read): non-discriminating</strong>,
              with ratio 1.11 (galaxy-bootstrap error &plusmn;0.36 on ln of the ratio) against branch (A)&apos;s 1.74 and constant-a&#x2080; MOND&apos;s 1; all three are plain ratios. Post-hoc
              only: fitting a&#x2080; &prop; E(z)<sup>n</sup> gives n = 0.0, with branch (A) at the ~2&sigma; edge of the
              galaxy-bootstrap 95% interval (&plusmn;1.0; the formal &plusmn;0.2 understates it). Deciding the row needs
              N &#8819; 170 galaxies and a measured method floor. Del Popolo &amp; Chan 2024 (arXiv:2405.01841) used the
              same table, with a cruder estimator, and also saw no growth. So the three direct datasets now read three ways:
              Ciocan rising, Del Popolo flat-to-falling, RC100 flat (explorer finding 2026-10-06). TFR zero points cannot constrain a&#x2080;(z) at all (Milgrom 2017 &sect;4): the
              modelled branch-(A) lever is &minus;0.125 dex at z &#8776; 0.9 and &minus;0.243 dex at z &#8776; 2.3,
              against a 0.25&ndash;0.35 dex spread between two surveys measuring the same relation at z &#8776; 0.9.
              <em> Revision trail:</em> this block opened 2026-08-01 as &ldquo;tested and disfavored&rdquo; after a
              2026-07-30 explorer execution; revised to non-discriminating 2026-08-04 (anchor dependence, below)
              and re-confirmed 2026-09-19 on the TFR and f<sub>DM</sub> handles.{' '}
              This relation is written in H&#x2080; (today&apos;s expansion rate); the site previously said
              nothing about H(z), and two prior citations were doing the wrong job. <strong>Citation
              correction:</strong> arXiv:1703.06110 is not Milgrom proposing a&#x2080; ~ cH/2&#x03C0; &mdash; it is
              the paper that constrains a&#x2080;(z) from six high-z discs (&#8776; 4a&#x2080; at z ~ 2 is in tension;
              H(z) scaling, 3.0&ndash;3.5&times;, is said to be something the data &ldquo;may help constrain,&rdquo; not
              claimed excluded); on 41 discs the same test splits by fitting method (explorer 2026-09-19).
              Milgrom&apos;s actual proposals are arXiv:0801.3133 and ApJ 698, 1630 (2009), both cited{' '}
              <em>inside</em> 1703.06110 as references. <strong>Branch (B) (&ldquo;present-epoch
              coincidence, no H(z) statement&rdquo;) is not actually available:</strong> it requires a&#x2080; to
              be fundamental, which is the MOND position this framework explicitly rejects elsewhere
              (a&#x2080; is described as an <em>emergent</em> scale on this page and on{' '}
              <Link href="/mond-unification" style={{ color: 'var(--color-accent-blue)' }}>Relation to MOND</Link>).
              An emergent a&#x2080; tied to H gives branch (A): a&#x2080;(z) = cH(z)/2&#x03C0;. Tied to &Lambda; instead (the face discussed below), it is constant, n&nbsp;=&nbsp;0,
              which is branch (B) without a fundamental a&#x2080;. The framework has not said which; that is one of the project lead&apos;s open decisions.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>Branch (A), tested against direct RAR data:</strong> Ciocan et al. 2026
              (MUSE-DARK III, A&amp;A 709, L16; arXiv:2604.22613) fit the RAR directly in 79
              star-forming galaxies, 0.33 &lt; z &lt; 1.44, and report a&#x2080;(z) = a&#x2080;(0) + a&#8321;z with
              a&#8321; = 1.59 (+0.11/&minus;0.10, a 95% CI; 1&#x03C3; &plusmn;0.05) &times;10<sup>&minus;10</sup>, stating plainly:
              <em>&ldquo;our measured a&#x2080;(z) is faster than that of H(z).&rdquo;</em> Branch (A) is a
              zero-parameter prediction, a&#x2080;(z)/a&#x2080;(0) = E(z).
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>Correction (2026-08-04): the <em>level</em> deviation depends on the anchor, and the sign flips
              with the anchor.</strong> Branch (A) is a <em>ratio</em> prediction &mdash; converting it to a
              number at z~1 requires picking a₀(0), and four published values disagree by 69%.
              <em> Revised 2026-10-12: the 2026-08-04 wording named the anchor as the row&apos;s limiting
              systematic. That is true of this level table only; the prediction&apos;s own statistic is the
              slope (table after this one), and the anchor does not enter the slope.</em> Ciocan&apos;s z~1 value is
              2.38 (+0.12/&minus;0.10), a 95% CI (1&#x03C3; &asymp; 0.06). <strong>Which z?</strong> The paper&apos;s 2.38 is one fit to the whole
              sample, 0.33 &lt; z &lt; 1.44, labelled &ldquo;z &sim; 1&rdquo;, with no median z given; its own line, a&#x2080;(z) = 1.00 + 1.59z, reaches 2.38 at
              z &asymp; 0.87, where E = 1.66 rather than E(1) = 1.79. The table gives both (a simulated-visitor graduate persona raised it 2026-11-28;
              checked against the paper and recomputed, <code>maintainer/scripts/ciocan_a0_effective_z_rows.py</code>). Neither verdict moves:
            </p>
            <div style={{ overflowX: 'auto', margin: '0.5rem 0' }}>
              <table style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <th style={{ textAlign: 'left', padding: '0.25rem 0.75rem 0.25rem 0' }}>a&#x2080;(0) anchor</th>
                    <th style={{ textAlign: 'left', padding: '0.25rem 0.75rem' }}>value (10&#x207B;&#xB9;&#x2070;)</th>
                    <th style={{ textAlign: 'left', padding: '0.25rem 0.75rem' }}>Branch (A) at z~1</th>
                    <th style={{ textAlign: 'left', padding: '0.25rem 0' }}>vs Ciocan 2.38</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Ciocan&apos;s own fitted intercept</td><td style={{ padding: '0.25rem 0.75rem' }}>1.00 &plusmn; 0.02 (1&#x03C3;) = &plusmn; 0.04 (95%)</td><td style={{ padding: '0.25rem 0.75rem' }}>1.79</td><td style={{ padding: '0.25rem 0' }}>~9.4&#x03C3; low (z &asymp; 0.87: ~11.9&#x03C3;)</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>framework&apos;s own, cH&#x2080;/2&#x03C0;</td><td style={{ padding: '0.25rem 0.75rem' }}>1.04 &plusmn; 0.008 (from H&#x2080; = 67.4 &plusmn; 0.5; without it the row would read ~10.2&#x03C3;)</td><td style={{ padding: '0.25rem 0.75rem' }}>1.86</td><td style={{ padding: '0.25rem 0' }}>~9.8&#x03C3; low (z &asymp; 0.87: ~12.5&#x03C3;)</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>McGaugh+2016 SPARC (canonical)</td><td style={{ padding: '0.25rem 0.75rem' }}>1.20 &plusmn; 0.26</td><td style={{ padding: '0.25rem 0.75rem' }}>2.15</td><td style={{ padding: '0.25rem 0', color: '#38bdf8' }}>+0.5&#x03C3; &mdash; CONSISTENT (z &asymp; 0.87: +0.9&#x03C3;)</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>V&#x103;r&#x103;&#x15F;teanu+2025 MIGHTEE-HI</td><td style={{ padding: '0.25rem 0.75rem' }}>1.69 &plusmn; 0.13 (at z &asymp; 0.08)</td><td style={{ padding: '0.25rem 0.75rem' }}>2.91 (= 1.69 &times; E(1)/E(0.08))</td><td style={{ padding: '0.25rem 0', color: '#38bdf8' }}>&minus;2.3&#x03C3; &mdash; branch (A) HIGH (z &asymp; 0.87: &minus;1.4&#x03C3;)</td></tr>
                </tbody>
              </table>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              The 2026-08-01 shipped figure (2.3&ndash;5.9&sigma; low) used only the three low-side anchors;
              the fourth &mdash; the same McGaugh+2016 value the site uses as canonical a&#x2080; elsewhere
              &mdash; is one sentence away in Ciocan&apos;s own paper and reverses the verdict to consistent.
              Signal (79% predicted growth to z~1) vs. systematic (69% spread among a&#x2080;(0)
              determinations) is signal/systematic &#8776; 1.15 &mdash; this places the <em>level</em> comparison
              in the &ldquo;untestable with foreseeable data&rdquo; category, not &ldquo;disfavoured.&rdquo;{' '}
              <em>(Corrected 2026-10-12: Ciocan&apos;s errors are 95% CIs; earlier &#x03C3;&apos;s divided them as
              1&#x03C3;. That was true of the sentences below; it was not true of this table, which the explorer&apos;s script had
              already computed with 1&#x03C3; = 0.051 (low side) / 0.061 (high side). The 10-12 edit doubled the first two rows to
              &ldquo;~19&#x03C3;&rdquo; and &ldquo;~18&#x03C3;&rdquo;, converting twice; restored 2026-10-19 to 9.4&#x03C3; (anchor &plusmn;0.02
              carried) and 9.8&#x03C3;, after a simulated-visitor graduate persona recomputed them. The rows&apos; branch (A) column
              de-evolves each anchor from its own sample redshift before multiplying by E(1) = 1.79, which is why the
              MIGHTEE-HI row reads 2.91, not 1.69 &times; 1.79 = 3.03. The anchor-carried rows (+0.5&#x03C3;, &minus;2.3&#x03C3;)
              barely move. The signal/systematic sentence is a level statement; on the slope, below, the limit is
              the paper&apos;s own estimator spread, a methods question per-galaxy data would settle.)</em>
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>The slope, level-free (added 2026-10-12; explorer 2026-10-10, pre-registered):</strong>{' '}
              fit a&#x2080; &prop; E(z)<sup>n</sup> with the level free. Branch (A) is n = 1; constant a&#x2080; is
              n = 0. The anchor does not enter this statistic (adding the SPARC anchor moves n by 0.05).
            </p>
            <div style={{ overflowX: 'auto', margin: '0.5rem 0' }}>
              <table style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <th style={{ textAlign: 'left', padding: '0.25rem 0.75rem 0.25rem 0' }}>estimator / model</th>
                    <th style={{ textAlign: 'left', padding: '0.25rem 0' }}>n in a&#x2080; &prop; E(z)<sup>n</sup></th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Ciocan, four quantile bins (Fig. 3, pixel-read; bars as 1&#x03C3;)</td><td style={{ padding: '0.25rem 0' }}>0.71 &plusmn; 0.13 (n = 1 at 2.2&#x03C3;; about 4.4&#x03C3; if the bars are 95%)</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Ciocan, global linear fit (Eq. 4) over 0.33&ndash;1.44</td><td style={{ padding: '0.25rem 0' }}>1.15</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Ciocan, MOND-track refit (App. E)</td><td style={{ padding: '0.25rem 0' }}>0.99</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Ciocan, per-galaxy regression (App. E)</td><td style={{ padding: '0.25rem 0' }}>1.04 &plusmn; 0.6</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>RC100 (explorer 2026-10-06, post-hoc)</td><td style={{ padding: '0.25rem 0' }}>0.0 &plusmn; 0.5</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Mayer+2023 &Lambda;CDM+baryons (factor &asymp;3 over z = 0&ndash;2)</td><td style={{ padding: '0.25rem 0' }}>0.99</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>Branch (A), cH(z)/2&#x03C0;</td><td style={{ padding: '0.25rem 0' }}>1</td></tr>
                  <tr><td style={{ padding: '0.25rem 0.75rem 0.25rem 0' }}>constant a&#x2080; (MOND; the &#x039B; face)</td><td style={{ padding: '0.25rem 0' }}>0</td></tr>
                </tbody>
              </table>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              With the normalisation free, constant a&#x2080; (n = 0) is excluded by the bins at about 5&#x03C3; (bars pixel-read from Ciocan&apos;s Fig. 3, which prints no CI level, and read as 1&#x03C3;; about 10&#x03C3; if they are 95%). That is Ciocan&apos;s own headline, an <em>apparent</em> a&#x2080; rising with z. It is not an in-house test of MOND, and it shares the degeneracy with a redshift drift in stellar M/L, gas fraction or pressure-support correction. n = 1 lies between the
              paper&apos;s two estimators, which disagree with each other at 3&#x03C3; (the bins exclude n = 1 at
              2.2&#x03C3;; the global line sits above it). &Lambda;CDM+baryons sits at n &asymp; 1 too, so nothing here
              selects the framework. The row is <strong>estimator-dominated; the anchor does not enter the
              slope</strong>. RC100&apos;s slope error (&plusmn;0.5) is too wide to test either; it is 1.4&#x03C3; from
              Ciocan&apos;s bins. One degeneracy sits under every number on this row: at high z, &ldquo;a&#x2080;(z)
              rises&rdquo; and &ldquo;the stellar M/L (&Upsilon;), gas fraction or pressure-support correction drifts with
              z&rdquo; predict the same shift in the RAR intercept. &ldquo;Faster than H(z)&rdquo; is a statement
              about the global line&apos;s extrapolated z=0 intercept; within the data the line is n = 1.15, and the
              bins are slower than H(z).
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>ΛCDM predicts the same evolution, and the functional form is prior art.</strong>{' '}
              Mayer, Teklu, Dolag &amp; Remus 2023 (Magneticum simulations, ΛCDM+baryons, no MOND, no
              fundamental a&#x2080;; MNRAS 518, 257, arXiv:2206.04333) fit a&#x2080; growing by a factor
              &#8776;3 from z=0 to z=2 &mdash; branch (A) predicts E(2) = 3.03; in the slope convention above that
              factor is n &asymp; 0.99, so on the slope the degeneracy is exact, not approximate. Their eq. (13) <em>is</em>{' '}
              branch (A), written down and tested inside a ΛCDM paper in 2022, where it is reported to
              fail to describe the simulated trend precisely. No outcome of the Ciocan measurement
              selects Synchronism over ΛCDM+baryons: both predict the RAR-fitted a&#x2080; grows with
              epoch, by a similar factor, for unrelated reasons (galaxy-assembly physics vs. an
              emergent coherence scale).
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>Milgrom&apos;s coincidence has a second, unstated face:</strong> 2&#x03C0;a&#x2080; &#8776;
              cH&#x2080; &#8776; c&sup2;(&#x039B;/3)<sup>1/2</sup> &mdash; the site has cited only the H&#x2080; half. The
              &#x039B; half predicts <em>zero</em> epoch evolution, since &#x039B; is constant, and fares worse
              against Ciocan than branch (A): at the Milgrom-local normalization, a constant a&#x2080; = 1.20
              against the observed 2.38 (+0.12/&minus;0.10, 95% CI) is <strong>4.4&#x03C3;</strong> away carrying the anchor&apos;s
              &plusmn;0.26, the same convention the table above uses for branch (A), against branch (A)&apos;s 0.5&#x03C3; (its ~4&#x03C3; is the measurement-only figure). That is the comparison
              to read, because the anchor spread is what made the level &ldquo;untestable&rdquo; for branch (A), and it cannot be dropped for one side only.
              (Until 2026-11-22 this sentence led with &ldquo;roughly 23&#x03C3;&rdquo;, 21&#x03C3; and 19.7&#x03C3; on the measurement error alone, the paper&apos;s
              own figure being 19&#x03C3;; on that convention branch (A) sits at 0.5&#x03C3;. A graduate-student simulated-visitor persona pointed out that
              the level was treated as a statistic for one side and not the other.) Like for like, the evolving a&#x2080; is the closer of the
              two on this sample (stated plainly 2026-10-10, with the RC100 counter-sample on Relation to MOND), and the
              level-free slope says the same thing without an anchor: constant a&#x2080; is n = 0, excluded by
              Ciocan&apos;s bins at 5&#x03C3;. If the paper&apos;s global slope (n = 1.15) holds, an a&#x2080; evolving
              faster than H(z) embarrasses both halves of the 1983 coincidence, not this framework specifically.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>Verdict &mdash; non-discriminating (revised 2026-08-04), and the count stays at 6:</strong>{' '}
              this row joins every other row in the ledger, reached the same way &mdash; a priori, from
              already-published numbers, with no new data or computation. It is not a live tension with a
              date on it; it is a forced, outstanding, <em>prospective</em> commitment (a rival with a
              fundamental a&#x2080; only makes this bet optionally) whose power to discriminate was removed
              by the ΛCDM+baryons degeneracy above (exact on the slope, n &asymp; 0.99) &mdash; the anchor dependence
              cited here since 2026-08-04 limits only the level comparison, and the slope does not see it (revised
              2026-10-12) &mdash; not evidence against
              Synchronism specifically, and not evidence for it either. Consistency with a
              non-discriminating prediction (the McGaugh-anchor 0.5&sigma; row) is not evidence for the
              framework. This does not join the refutation tally on{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
              One further note on the 13% figure two cards
              above: Ciocan&apos;s fitted z=0 intercept is 1.00 &plusmn; 0.02 (1&#x03C3;) = &plusmn; 0.04 (95% CI), about
              2&#x03C3; from this framework&apos;s 1.04 &mdash; but that intercept is the extrapolated endpoint of a linear fit over 0.33 &lt; z &lt; 1.44
              that the authors themselves call &ldquo;phenomenological&hellip;rather than physically motivated,&rdquo;
              not a local measurement, so this is a reason to stop treating the 13% gap as settled, not a claim
              of agreement.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
              Source: Ciocan et al. 2026, MUSE-DARK III, A&amp;A 709, L16 (arXiv:2604.22613). See also{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
              for the general pattern this row is an instance of: stated conclusions get read, buried ones get
              re-derived wrong &mdash; two prior simulated-visitor personas (2026-07-29, 2026-07-30) independently re-derived
              the pre-Ciocan version of this fork before it was closed.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>5. &#x03A3;&#x2080; = cH&#x2080;/(4&#x03C0;&sup2;G) &#x2248; 119 M&#x2609;/pc&sup2; (at the site-standard H&#x2080; = 67.4)</h3>
              <ValidationBadge status="reparametrization" label="Milgrom&apos;s &#x03A3;_M Re-derived (was: Freeman&apos;s Law Re-expressed)" />
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Session #89</p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              <strong>Arithmetic corrected 2026-07-09</strong> (independently caught by two visitor
              personas the same day): using the a&#x2080; &#x2248; 1.08&times;10<sup>&minus;10</sup> m/s&sup2; item 4
              quoted at the time (the H&#x2080; = 70 value; corrected to 1.04 at H&#x2080; = 67.4 on 2026-07-22,
              since &#x03A3;&#x2080; = a&#x2080;/(2&#x03C0;G) algebraically), &#x03A3;&#x2080; &#x2248; 123.3 M&#x2609;/pc&sup2;
              &mdash; a 4% miss at the site-standard H&#x2080; = 67.4 (119.0 vs Freeman&apos;s observed 124 M&#x2609;/pc&sup2;, Freeman 1970; the often-quoted &ldquo;0.5% match&rdquo; needs H&#x2080; &asymp; 70, and the target itself is uncertain by ~2&times; through M/L, so no percentage is meaningful),
              not the previously stated &ldquo;&#x2248;110, 12% error&rdquo; (that 110 required H&#x2080; &#x2248; 62 km/s/Mpc,
              inconsistent with the a&#x2080; row directly above it). At the site-standard
              H&#x2080; = 67.4 km/s/Mpc (adopted 2026-07-17, resolution note below) the same formula gives
              &#x03A3;&#x2080; &#x2248; 119.0.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              The combination cH&#x2080;/G has dimensions of surface density, so this is dimensional
              bookkeeping &mdash; expressing Freeman&apos;s empirical value via cosmological constants, not
              deriving it from physics. <strong>&#x03A3;&#x2080; is not independent evidence from a&#x2080;:</strong> since
              &#x03A3;&#x2080; = a&#x2080;/(2&#x03C0;G) exactly, this is the a&#x2080; row propagated through a linear relation, not
              a second derivation. Which &#x03A3;<sub>M</sub>: Milgrom&apos;s critical surface density is often defined as
              a&#x2080;/G, which is &#x2248; 861 M&#x2609;/pc&sup2; for a&#x2080; = 1.2&times;10<sup>&minus;10</sup> m/s&sup2;; this page
              uses the a&#x2080;/(2&#x03C0;G) normalization throughout, which is 2&#x03C0; smaller. Under that convention
              Milgrom&apos;s &#x03A3;<sub>M</sub> = a&#x2080;<sub>,obs</sub>/(2&#x03C0;G) &#x2248; 137 M&#x2609;/pc&sup2;
              sits 10% above Freeman&apos;s 124, and this page&apos;s a&#x2080; (1.04 at H&#x2080; = 67.4) sits 13% below Milgrom&apos;s observed
              a&#x2080; &mdash; equivalently, &#x03A3;&#x2080; = 119 sits the same 13% below Milgrom&apos;s &#x03A3;<sub>M</sub> = 137: one gap, one number, not two rows of independent support.
              The comparison to Freeman&apos;s 124 is itself convention-laden: that figure is a B-band central surface
              brightness converted with an assumed mass-to-light ratio &Upsilon;, so a different band or &Upsilon; moves it (see
              the caveat below). With the a&#x2080;/G normalization the same comparison would be off by 2&#x03C0;.
              (Definition note added 2026-10-06, graduate-physics simulated-visitor persona.)
              Re-badged from &ldquo;Validated&rdquo; (2026-04-28): a tight numeric match is not sufficient to claim
              derivation of what is, in origin, an observational law.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              <strong>H&#x2080; inconsistency RESOLVED (2026-07-17</strong>, root cause identified by a visitor
              physics persona 2026-07-17): the 119-vs-123.3 split across pages was exactly an undisclosed
              Hubble-constant switch &mdash; &#x03A3;&#x2080; = cH&#x2080;/(4&#x03C0;&sup2;G) gives 119.0 M&#x2609;/pc&sup2;
              at H&#x2080; = 67.4 km/s/Mpc (Planck 2018) and 123.6 at H&#x2080; = 70. <strong>Site standard is
              now H&#x2080; = 67.4 km/s/Mpc</strong> (matching /freemans-law and Honest Assessment), giving
              &#x03A3;&#x2080; &#8776; 119. Given the caveat below, no sub-percent &ldquo;match&rdquo; claim
              survives either H&#x2080; choice, so the choice changes bookkeeping, not verdicts. (2) Neither error bar is meaningful on its
              own terms: Freeman (1970) reports a central surface <em>brightness</em>{' '}
              (21.65&plusmn;0.30 B-mag/arcsec&sup2;), and converting to a surface <em>density</em> requires a
              mass-to-light ratio M/L<sub>B</sub> that for disk galaxies spans roughly 1&ndash;3 &mdash; the
              target itself is uncertain by a factor of &#x223C;2. Quoting agreement to 0.5% (or 4%) against a
              quantity known to a factor of two is precision theater; the honest statement is
              &ldquo;consistent with Freeman&apos;s law within the M/L systematic,&rdquo; not a specific
              percentage.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.35)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
              <strong style={{ color: '#a78bfa' }}>Attribution corrected 2026-08-08 &mdash; the badge said the wrong
              prior art.</strong> This row was labelled &ldquo;Freeman&apos;s Law Re-expressed,&rdquo; but
              a&#x2080;/(2&#x03C0;G) is not a re-expression of Freeman &mdash; it <em>is</em>{' '}
              <strong>Milgrom&apos;s critical surface density &#x03A3;<sub>M</sub></strong>, a standard MOND quantity,
              and <em>&ldquo;Freeman&apos;s law follows from &#x03A3;<sub>M</sub>&rdquo; is Milgrom&apos;s own 1983
              result</em> (the observation that disc galaxies cluster near the MOND transition surface density).
              So this row re-derives &#x03A3;<sub>M</sub> and rediscovers Milgrom&apos;s explanation of Freeman&apos;s
              law &mdash; same demotion, correct lineage. The a&#x2080; row above already credits
              McCulloch/Verlinde/Smolin for exactly this reason; the same standard now applies one row down. Caught
              by a visitor physics persona, 2026-08-08.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>6. R&#x2080; = V&sup2;/(3a&#x2080;)</h3>
              <ValidationBadge status="reparametrization" label="Fitted factor — 3% residual on an unstated comparison set" />
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Session #91</p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Characteristic radius from velocity and acceleration. The natural MOND transition radius is V&sup2;/a&#x2080;;
              the factor 3 is <em>fitted</em>, not derived, and the archive&apos;s &ldquo;97% accuracy&rdquo; was quoted against
              a comparison set the session does not state &mdash; so the 3% is a one-parameter fit&apos;s residual, not a
              validation of anything. <em style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>(Label
              rewritten 2026-09-06: it still carried the word &ldquo;Validated&rdquo; inside a parenthetical, and a
              graduate-physics persona read it as current.)</em>
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>7. &#x03C6; (golden ratio) &mdash; the exponent 1/&#x03C6; in C(&rho;)/C(a), and &#x03A9;<sub>m</sub><sup>&#x03C6;</sup> in a&#x2080;</h3>
              <ValidationBadge status="audited-negative" label="Fitted-Then-Named — Provenance Audit 2026-07-17" />
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Sessions #44&ndash;45, #170, #185&ndash;186, #218&ndash;219 — provenance audit executed 2026-07-17</p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              This page&apos;s bottom line is &ldquo;zero parameters with first-principles derivations,&rdquo; and
              &#x03C6; is its strongest exhibit — previously missing from this page entirely. The golden ratio
              entered as an empirical fit (S44: virial exponent B = 1.62, noted &ldquo;&asymp; &#x03C6;&rdquo;), was
              adjudicated the next day by the archive&apos;s own audit (S45: &ldquo;<strong>intriguing coincidence
              but not significant</strong> — don&apos;t claim &#x03C6; is fundamental&rdquo;; 0/8 comparator scalings
              have &#x03C6; exponents), then reappeared fully formed inside C(&rho;) at S170 <em>with no derivation
              and no citation of the S45 ruling</em>.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
              <strong>The claimed derivations do not survive their own text:</strong> S186&apos;s
              &ldquo;information conservation x + x&sup2; = 1&rdquo; is the golden ratio&apos;s <em>defining
              identity</em> postulated as physics (circular); S219&apos;s &ldquo;scale recursion theorem&rdquo;
              inserts &#x03BB; = 1 + 1/&#x03BB; without anything forcing it; S218 concedes its own Boltzmann route
              &ldquo;gives exponent 1, not 1/&#x03C6;.&rdquo; The three retro-justifications do not cite each other —
              derivations that get re-invented rather than accumulate are the signature of fitted-then-named.
              <strong> And at every measured slot the data preferred a different constant:</strong> the anchor fit was
              0.66 (1.0% from 2/3, 6.8% from 1/&#x03C6;); the a&#x2080; slot prefers 3/2 (S217); Gaia gives
              0.688 &plusmn; 0.10 (2/3 at center). Consequence for the ledger: TEST-09&apos;s BTFR kill gets{' '}
              <em>stronger</em> — the honest accounting is one imported cosmological input (&#x03A9;<sub>m</sub>, a Planck measurement, not derived) plus one free
              exponent dressed as a constant, and the parameter scan shows no exponent value rescues the slope.
              Full chain: <code>explorer/findings/2026-07-17-phi-exponent-provenance-fitted-then-named.md</code>.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>8. B<sub>max</sub> = 1/&#x03A9;<sub>m</sub> &#x2248; 3.17 (the bounded boost ceiling)</h3>
              <ValidationBadge status="audited-negative" label="Audited-Negative — the one load-bearing parameter, refuted (was: Speculative — Asserted, Not Derived)" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#f87171' }}>Re-badged 2026-09-05 on the explorer&apos;s 2026-09-03 sensitivity scan.</strong>{' '}
              This row carried &ldquo;Speculative &mdash; asserted, not derived&rdquo; while items 1 and 3 carried Audited-Negative,
              which inverts the measured ordering: the floor C<sub>min</sub> = &#x03A9;<sub>m</sub> (equivalently B<sub>max</sub> = 1/&#x03A9;<sub>m</sub>)
              is the <em>only</em> parameter the galaxy sector is sensitive to (&#x03C7;&sup2;/N moves up to 6.35&times;10<sup>4</sup> with
              the floor, 1.07&ndash;2.7&times; with &#x03B3; and A together), it is <em>measurable</em> (best-fit &#x03B5;<sub>0</sub> = 0.220,
              B<sub>max</sub> = 4.55, 2026-08-30), and its asserted value is excluded (TEST-09/TEST-10; RG&apos;s own fits demand
              4&ndash;22; the weak-lensing RAR of Brouwer+2021 demands &#x03BD; = 110&ndash;347 against any ceiling &le; 18). So TEST-09/10
              refute the chain&apos;s load-bearing parameter, not an optional closure. The 08-26 derivation-from-disc-geometry
              (Gauss averaging gives 1/C<sub>min</sub> as the L2/L3 maximum) explains where the ceiling <em>comes from</em>; it
              does not make the value right.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.35)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#f59e0b' }}>The floor is not what fails in globular clusters; the knee is (explorer 2026-09-07,
              added 2026-09-08).</strong> On 42 Galactic globular clusters (Baumgardt &amp; Hilker database) the outer
              velocity-dispersion slope is insensitive to the floor value &mdash; substituting this framework&apos;s
              &#x03A9;<sub>m</sub> = 0.315 into Refracted Gravity&apos;s permittivity at RG&apos;s own knee
              (0.0083 M<sub>&#x2609;</sub>/pc&sup3;, RG&apos;s elliptical-galaxy calibration from Cesare et al. 2022; its disc knees are lower) changes nothing and passes &mdash; while every knee this framework uses
              (0.11–1,400 M<sub>&#x2609;</sub>/pc&sup3;) is excluded or marginal <em>at &#x03B3; = 0.489</em>; at the registered
              &#x03B3; = 2 the excluded band narrows to 0.5–100 and the framework&apos;s measured 0.161 becomes marginal rather
              than excluded (the fork). The one placement that escapes the shape test
              (host V = 220 km/s ⇒ knee at ~1 pc, whole cluster at the floor) is a pure G → G/&#x03A9;<sub>m</sub> rescaling,
              which divides every cluster&apos;s stellar M/L<sub>V</sub> by 3.175 and pushes 96% of 167 clusters below
              M/L<sub>V</sub> = 1.2, beneath any 12 Gyr metal-poor population. So this row&apos;s parameter is refuted on
              SPARC by its <em>value</em> and on clusters by its <em>mass budget</em>; item 3&apos;s A is refuted on clusters by
              its <em>location</em>. Full result: <Link href="/honest-assessment#gc-fork" style={{ color: '#f59e0b' }}>Honest Assessment</Link>.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.35)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#f59e0b' }}>And freeing this parameter does not repair the galaxy sector &mdash; it makes it
              worse (measured 2026-09-08, read 2026-09-09).</strong> The obvious repair, given that 77&ndash;88 % of SPARC discs
              demand a boost above 1/Ω<sub>m</sub> = 3.17, is to lower the floor and raise the ceiling. Run on 153 SPARC discs at
              Refracted Gravity&apos;s E0 floor f = 0.089 (ceiling 11.2), the diagnosis is confirmed and the cure fails: the
              fraction of discs that cannot be lifted falls from ~80 % to 10&ndash;23 %, and χ²/N rises from 69&ndash;85 to
              195&ndash;2700 &mdash; <strong>3 to 17× worse</strong> (computed by solving the field equation in disc
              geometry, not by the algebraic g<sub>bar</sub>/C shortcut, and with this framework&apos;s switch at RG&apos;s floor
              &mdash; Refracted Gravity at its own published parameters was run separately and is reported on For Researchers). The extra boost arrives in the inner disc, where SPARC wants
              none. So this row&apos;s number is refuted, but replacing it with a better number does not rescue anything: the
              failure is that a switch keyed to <em>local density</em> turns on inside the baryonic disc. The ceiling is a symptom;
              the argument of C is the disease. See{' '}
              <Link href="/honest-assessment#gc-fork" style={{ color: '#f59e0b' }}>Honest Assessment</Link> for the table.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Added 2026-07-28 &mdash; flagged missing from this page by a simulated-visitor persona (grad student + researcher)</p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              <a href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</a> calls
              the bounded acceleration boost B &#8804; 1/&#x03A9;<sub>m</sub> &#8776; 3.17 the framework&apos;s
              structural difference from MOND in the low-acceleration regime (C<sub>a</sub>&apos;s 0.618 exponent is a second
              one, above about 2a<sub>0</sub>, excluded by planetary perihelia), and both executed discriminating tests (TEST-09&apos;s
              BTFR slope, TEST-10&apos;s dwarf DM fractions) are corollaries of this one number. It carries the
              site&apos;s entire discriminating weight and, until today, appeared nowhere in this chain &mdash;
              a parameter-inventory gap, not a derivation.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
              <strong>No archive document derives 1/&#x03A9;<sub>m</sub> from the galaxy compander.</strong> It is not unmotivated,
              though: it is the cosmological calibration C<sub>0</sub> = &#x03A9;<sub>m</sub> (on{' '}
              <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>, C read on the mean
              cosmic density equals &#x03A9;<sub>m</sub>(a) by construction) carried into galaxies as a floor. With one rising C and
              one shared knee, every region denser than the cosmic mean has C &gt; &#x03A9;<sub>m</sub>, so the boost stays below
              1/&#x03A9;<sub>m</sub>. That argument needs the knee to be shared, and it is not: the cosmological knee
              (&#x03C1;<sub>&Lambda;</sub>/2 &asymp; 4&times;10<sup>&minus;8</sup> M<sub>&#x2609;</sub>/pc&sup3;) sits 6.6&ndash;10.4 orders of
              magnitude below the galactic knees (explorer 2026-10-24), and with the cosmological knee every galaxy would sit at
              C &asymp; 1, with no boost at all. So the ceiling&apos;s origin and the framework&apos;s need for a second density
              scale in galaxies are one problem, not two (connection raised by a graduate-level reader, 2026-11-16; until then this
              sentence read &ldquo;it is asserted&rdquo;). A proposal (its sweep has since run: TEST-10 2026-07-29, TEST-09 2026-09-18)
              (<code>Research/proposals/boost_ceiling_provenance_and_class_exclusion.md</code>) flags that the
              cosmic ratio a <em>dynamical-to-baryonic</em> boost should reference is arguably
              &#x03A9;<sub>m</sub>/&#x03A9;<sub>b</sub> &#8776; 6.40 (the baryon budget), not 1/&#x03A9;<sub>m</sub>{' '}
              (a matter-to-critical-density ratio). Under that convention the f<sub>DM</sub> ceiling is 0.844, against
              0.685 under 1/&Omega;<sub>m</sub>. TEST-10&apos;s reported <em>median</em> f<sub>DM</sub> is 0.755, so the
              median passes the 0.844 ceiling. Separately, the &ldquo;69% of SPARC exceeds the ceiling&rdquo; headline
              counts all 153 galaxies against the 0.685 ceiling (106/153), so it holds only under the 1/&Omega;<sub>m</sub>{' '}
              convention. The kill does not depend on the convention
              choice at the tail: SPARC&apos;s maximum observed f<sub>DM</sub> = 0.927 requires B &#8805; 13.7,
              which no ratio built from &Omega;<sub>m</sub> supplies (1/&Omega;<sub>b</sub> = 20.3 does; the weak-lensing RAR excludes it only under a light-deflection rule and a baryon census the framework has not fixed, and
              the dwarf spheroidals no longer close it once Wolf&apos;s coefficient is used correctly, explorer 2026-11-19) &mdash; so the convention-free statement is a
              class exclusion, not the median-based percentage. Its size: 13.7 is a sample maximum, not a bound. One disc excludes B<sub>max</sub> up to about 7.5 at 3&sigma;,
              about 5.7 after a 153-disc trials correction (2026-11-08), and Draco alone excludes up to about 7&ndash;11 depending on the mass estimator (2026-11-19). (Until
              2026-11-20 this sentence said SPARC dwarfs exclude caps up to about 14.)
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.35)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#f59e0b' }}>The sweep is now executed &mdash; TEST-09&apos;s half, run
              2026-09-18, and it comes out the same way as TEST-10&apos;s.</strong> The paragraph above said this
              sweep &ldquo;has not yet been executed against the full per-galaxy dataset.&rdquo; That was true from
              2026-07-27 to today for the BTFR-slope limb (TEST-10&apos;s exceedance limb was run 2026-07-29). The
              ceiling enters TEST-09 as the floor of C(a) = C<sub>min</sub> + (1&minus;C<sub>min</sub>)&middot;x/(1+x),
              so the sweep is a one-parameter change with everything else &mdash; sample cuts, V<sub>flat</sub>{' '}
              estimator, bootstrap &mdash; held at TEST-09&apos;s own values. The identity control reproduces the
              published n = 3.35 &plusmn; 0.07 exactly before any new number is read.
              <br />&bull; B<sub>max</sub> = 3.175 (1/&#x03A9;<sub>m</sub>): n = 3.347, |&#x0394;n| = 0.406 &mdash; <strong>fires</strong>
              <br />&bull; B<sub>max</sub> = 5.389 ((&#x03A9;<sub>m</sub>&minus;&#x03A9;<sub>b</sub>)/&#x03A9;<sub>b</sub>): n = 3.456, |&#x0394;n| = 0.297 &mdash; <strong>does not fire</strong> (the registered threshold is a strict &gt; 0.3; this misses it by 0.003, about 0.03&sigma; of the slope error, so the verdict is decided at the third decimal)
              <br />&bull; B<sub>max</sub> = 6.389 (&#x03A9;<sub>m</sub>/&#x03A9;<sub>b</sub>): n = 3.492, |&#x0394;n| = 0.260 &mdash; <strong>does not fire</strong> (data slope n<sub>obs</sub> = 3.753 &plusmn; 0.100 throughout; the |&#x0394;n| = 0.300 edge falls at B<sub>max</sub> &asymp; 5.31, re-run 2026-10-30)
              <br />What each ceiling presupposes (added 2026-10-27): 1/&#x03A9;<sub>m</sub> is the framework as written (C floored at the cosmic C<sub>0</sub> = &#x03A9;<sub>m</sub>, which contains cold dark matter); &#x03A9;<sub>m</sub>/&#x03A9;<sub>b</sub> is a galaxy sector that replaces dark matter, a premise the dark-energy sector cannot carry (2026-09-22). The non-firing branch is a variant whose cosmology fails.
              <br />
              Pre-fixed rule: the kill stands iff it fires under every candidate. It does not. <strong>Both
              discriminating galaxy-sector kills now rest on the same undefended choice of cosmic ratio</strong>, and
              the convention-free form of TEST-09 is the class exclusion <em>B<sub>max</sub> &#8818; 5.3 is excluded
              by the SPARC BTFR slope</em> &mdash; the slope analogue of TEST-10&apos;s B<sub>max</sub> &#8818; 7.5 (3&sigma;, one disc; &asymp; 5.7 after a 153-disc trials correction; the &ldquo;&#8818; 14&rdquo; printed here until 2026-12-03 was one disc&apos;s maximum, retired 2026-11-08).
              A free scan shows why the sweep bites at all: the predicted slope moves monotonically from 3.26 at
              B<sub>max</sub> = 2 to 3.89 at B<sub>max</sub> = 100, a range of 0.62, so the ceiling is a real lever on
              this observable rather than a labelling choice. Count unchanged; the recount gates on the project lead (proposal open
              question 4). Pre-registered at site commit <code style={{ fontSize: '0.78rem' }}>89e0467</code>;{' '}
              <code style={{ fontSize: '0.78rem' }}>maintainer/scripts/which_C_carries_the_floor.py</code> (+{' '}
              <code style={{ fontSize: '0.78rem' }}>_PREREG.md</code>, <code style={{ fontSize: '0.78rem' }}>_output.txt</code>).
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#38bdf8' }}>And the floor is not pinned: the C this parameter floors is not the
              C the plotter draws (measured 2026-09-18).</strong> A simulated-visitor researcher pass read
              <Link href="/galaxy-plotter" style={{ color: '#38bdf8' }}> the plotter</Link>&apos;s &ldquo;max C on
              this disk: 0.001&rdquo; against this floor of 0.315 and concluded the floor binds at every radius, so
              the galaxy sector applies the constant 3.17 and TEST-09/TEST-10 are algebra. The premise conflates two
              functions. The plotter&apos;s &ldquo;max C&rdquo; readout reports the <em>density</em>-keyed C<sub>&#x03C1;</sub> (unfloored; since 2026-10-08 its solid curve then applies the &#x03A9;<sub>m</sub> floor by division, its dashed curve adds C<sub>&#x03C1;</sub> in quadrature; its per-disc
              maximum over 123 real SPARC discs has median 1.2&times;10<sup>&minus;3</sup> at &#x03B3; = 2, and 0 of
              123 reach &#x03A9;<sub>m</sub> &mdash; so the plotter&apos;s number does generalise). TEST-09/TEST-10
              evaluate the <em>acceleration</em>-keyed C<sub>a</sub>, whose floor is built into the functional form:
              over the same 2,856 radii it runs 0.329&ndash;0.954 (median 0.515), with <strong>0.00%</strong> within
              1% of the floor and a boost of 1.05&ndash;3.04&times; that never reaches the ceiling. The reading is
              refuted, and so are its two corollaries (predicted f<sub>DM</sub> has s.d. 0.062 about a median of
              0.585, not a delta at 0.685; the slope is not ceiling-independent). Recorded here at the same
              prominence a confirmed finding would get.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
              <strong style={{ color: '#38bdf8' }}>At which epoch? The evolving ceiling was tested on published
              high-z disc kinematics and failed as a reading (explorer 2026-09-11; corrected here 2026-09-14). Until
              then this box said the fork closed without data.</strong> An expert simulated-visitor pass noticed that this page
              evolves a&#x2080; to a&#x2080;(z) = cH(z)/2&#x03C0; but freezes &#x03A9;<sub>m</sub>. It proposed an
              evolving ceiling, <strong>f<sub>DM,max</sub>(z) = 1 &minus; &#x03A9;<sub>m</sub>(z)</strong>, which is
              &#8776; 0.21 at z = 1 and &#8776; 0.075 at z = 2. (This box said &ldquo;&#8776; 0.05&rdquo; for z = 2,
              but that is the value at z &#8776; 2.4.) <strong>Branch (i), the
              &#x03A9;<sub>m</sub>/&#x03A9;<sub>b</sub> reading, still stands.</strong> Baryons and total matter are
              both dust, so &#x03A9;<sub>b</sub>(z)/&#x03A9;<sub>m</sub>(z) = 0.1565 at every z. The ceiling is 6.39 at
              all epochs, and there is nothing to measure.{' '}
              <strong>Branch (ii), the 1/&#x03A9;<sub>m</sub>(z) reading.</strong> Under &#x039B;CDM,
              B<sub>max</sub>(z) = E(z)&sup2;/[&#x03A9;<sub>m,0</sub>(1+z)&sup3;] falls from 3.17 to 1.27 at z = 1 and
              1.08 at z = 2. Under the framework&apos;s own dark-energy sector the z = 2 value depends on &#x03B3;: it
              runs from 1.002 to 1.201 across &#x03B3; &isin; [0.3, 2], and is &#8776; 1.08 near &#x03B3; = &frac12;.
              A single z = 2 value that holds at every &#x03B3; does not exist.{' '}
              <strong>The 2026-08-08 closure was void.</strong> It called branch (ii) an internal contradiction, because
              the ceiling falls while a&#x2080;(z) rises 3.03&times;, and it concluded that the fork could be settled without data. There are
              three problems with that argument:
              <br />&bull; It needs the evolving a&#x2080;(z) that this page&apos;s a&#x2080; item marked disfavored on 2026-08-01.
              <br />&bull; A density-keyed floor has no a&#x2080; to collide with.
              <br />&bull; The same ceiling at z = 0 is TEST-09/10, which the site treats as a test.
              <br />
              <strong>What was run instead.</strong> Session 100&apos;s closure,
              &#x03C1;<sub>DE</sub> = &#x03C1;<sub>m</sub>(1&minus;C)/C, makes C at the mean matter density
              <em> identically</em> the model&apos;s own &#x03A9;<sub>m</sub>(z) (maximum deviation 1.1&times;10<sup>&minus;16</sup>).
              That is the literal reading of the floor as &ldquo;the cosmic average coherence&rdquo;. The rule was
              pre-registered before any table was fetched. It covers z &ge; 1.5 and refutes if at least max(5, 10%) of
              the discs sit more than 2&sigma; above the cap, or if the median exceeds the median cap by more than
              3 s.e. It was run across &#x03B3;<sub>DE</sub> &isin; [0.428, 0.560], the DESI DR2 wCDM 2&sigma; envelope,
              mapped crudely at single pivot redshifts. On the N = 21 published discs:
              <br />&bull; <strong>Price+2021 MCMC:</strong> 10&ndash;13 discs above the cap at &gt; 2&sigma;, median excess
              6.7&ndash;7.4 s.e. Refuted.
              <br />&bull; <strong>Genzel+2020 least-squares, same galaxies:</strong> 6 above (5 needed), 2.3&ndash;2.9 s.e.
              Refuted at every &#x03B3; in the band.
              <br />&bull; <strong>RC100 shape</strong> (N = 67 at z = 1.2&ndash;2.5): the data give
              f<sub>DM</sub> &prop; (1+z)<sup>&minus;b</sup> with b = 1.07 &plusmn; 0.33. The cap needs b = 2.23&ndash;2.91,
              which is 3.5&ndash;5.6&sigma; away.
              <br />
              A Salpeter IMF stacked on the least-squares fits removes the refutation (4 of 21 above the cap for Price,
              3 for Genzel). But it leaves 2 (Price) or 5 (Genzel) of the 21 discs super-maximal at &gt; 2&sigma;, with
              baryons alone exceeding the measured rotation. The reading does get the sign and today&apos;s level right:
              RC100&apos;s z = 0 normalization is 0.75, against a cap of 0.685. It fails on steepness. No epoch or memory
              variant of the floor can loosen the z = 0 ceiling, because C<sub>DE</sub>(&#x03C1;&#x0304;<sub>m</sub>(z))
              &ge; &#x03A9;<sub>m</sub> on the past light cone. <strong>Branch (ii) is eliminated as a reading, and the
              floor is left as a fit constant set equal to &#x03A9;<sub>m</sub>. It was never a registered prediction,
              so the refutation count stays 6.</strong> This candidate died on a measurement, not on a definitional
              choice. Script:{' '}
              <code style={{ fontSize: '0.78rem' }}>explorer/findings/scripts/evolving_floor_highz_and_ambient_z0.py</code>{' '}
              (+ <code style={{ fontSize: '0.78rem' }}>_output.txt</code>). The void closure is in{' '}
              <code style={{ fontSize: '0.78rem' }}>Research/proposals/boost_ceiling_epoch_fork_closes_the_last_candidate_discriminator_20260808.md</code>.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>
              <strong>Which force law this ceiling is a statement about (2026-08-04):</strong> B<sub>max</sub> =
              3.17 is a statement about which of the site&apos;s live galaxy-sector formalisms is meant. Under
              g<sub>obs</sub> = g<sub>bar</sub>/C(ρ) &mdash; the reading the f<sub>DM</sub> = 1&minus;C identity
              implies &mdash; the boost B = 1/C is unbounded by construction and exceeds 3.17 by 2&ndash;5 orders
              of magnitude at <em>every</em> radius, including the disk centre, on the site&apos;s own five
              plotter galaxies. Nor is the ceiling a property of the quadrature amplitude law (the{' '}
              <Link href="/galaxy-plotter" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Curve
              Plotter</Link>&apos;s dashed curve since 2026-10-08; its solid curve is floored division) v² = v<sub>b</sub>² + (V<sub>flat</sub>·C)², where the extra{' '}
              <em>velocity</em> is bounded by V<sub>flat</sub> but the boost B = 1 + (V<sub>flat</sub>&middot;C/v<sub>b</sub>)&sup2; is unbounded as v<sub>b</sub> &rarr; 0 in the
              outskirts. The 3.17 cap exists only in floored division, C<sub>f</sub> = &Omega;<sub>m</sub> + (1&minus;&Omega;<sub>m</sub>)C; quadrature&apos;s failure is
              circularity (V<sub>flat</sub> in, V<sub>flat</sub> out), not a ceiling. (Corrected 2026-11-20: until then this sentence said the ceiling is consistent only with
              quadrature, &ldquo;where the extra term is bounded by V<sub>flat</sub> irrespective of C&rdquo;; a graduate simulated-visitor persona showed the ratio is unbounded
              there.) No physical density floor rescues the unfloored division
              reading: capping B at 3.17 there requires ρ &#8805; 0.177 ρ<sub>crit</sub>, a floor
              10²&ndash;10⁴× the densest point of the model disk. See the C-convention note on{' '}
              <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section content-width">
        <h2>What&apos;s Notable</h2>
        <p>
          The chain uses fundamental constants (c, G, H&#x2080;) plus one structural ratio
          (&#x03B2;<sub>J</sub> &#x2248; 1 from the Jeans criterion) and one observable (V<sub>flat</sub>).
          The scaling constants (a&#x2080;, &#x03A3;&#x2080;, R&#x2080;) show 3&ndash;10%
          agreement with observations &mdash; as dimensional restatements of known observational laws.
        </p>
        <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.9rem' }}>
          <strong>Honest bottom line (updated 2026-07-18; the previous version of this paragraph was a
          fossil):</strong> zero parameters in this chain have independent first-principles derivations.
          A &mdash; formerly presented here as &ldquo;the effective novel parameter&rdquo; with an independent
          derivation path &mdash; is audited-negative (item 3: the stated formula gives a coefficient 600&times; below the units-hybrid 0.029, and a density within &times;0.27&ndash;&times;8.5 of the archive&apos;s own V<sup>0.5</sup> law over 30&ndash;300 km/s;
          the computation that hits 5% uses a scaling law the framework does not use). The exponent &#x03C6; is
          fitted-then-named (item 7). &#x03B3; = 2/&#x221A;N<sub>corr</sub> is a sign-inverted ansatz (item 1).
          a&#x2080; and &#x03A3;&#x2080; reproduce known observational relations (Milgrom 1983; Freeman 1970)
          via dimensional bookkeeping &mdash; Reparametrization, not derivation &mdash; and are one number, not
          two (&#x03A3;&#x2080; = a&#x2080;/(2&#x03C0;G) exactly). The 3&ndash;10% agreements could reflect
          approximation limits or implicit calibration through V<sub>flat</sub>; distinguishing these would
          require the independent derivations that do not exist. B<sub>max</sub> = 1/&#x03A9;<sub>m</sub>{' '}
          (item 8) is the parameter carrying the most discriminating weight of all of them &mdash; and, as of the
          2026-09-03 sensitivity scan, the only one the galaxy data can actually measure. Its asserted value is
          excluded; &#x03B3; and A, the two this page audits hardest, are unidentifiable in that sector (Fisher
          correlation +1.000000, measured at the units-hybrid A = 0.029; see item 1&apos;s scope note). <strong>One citable negative falls out of this (explorer 2026-09-03), and it
          transfers to the whole density-keyed &#x03B5;(&#x03C1;) class:</strong> <em>for a density-keyed algebraic
          modification whose knee is calibrated above galactic midplane densities, the interpolating function is
          unidentifiable &mdash; the model equals its own linearisation to better than observational precision.
          Testability requires the knee inside the sampled density range, where Refracted Gravity puts it.</em> It is a statement about
          knee placement. The archive&apos;s own 0.028&middot;V<sup>0.5</sup> knee sits inside the range bright disc centres reach, so it does not apply
          there (scope added 2026-11-20).
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/compression-action" className="btn-primary">
            Next: Compression Action &rarr;
          </Link>
          <Link href="/equation-walkthrough" className="btn-secondary">
            Interactive Walkthrough
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/parameter-derivations" />
      <details id="corrections-log" style={{ margin: '2rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim). Dated corrections moved here from the running text on 2026-11-08, verbatim, in page order.</summary>
        <ul style={{ paddingLeft: '1.1rem' }}>
          <li>mechanism restated 2026-10-16; this used to say &ldquo;fluctuations stop self-averaging near criticality&rdquo;, which is a different phenomenon</li>
          <li>Disambiguated 2026-10-14; the sentence used to read &ldquo;MOND&apos;s required V<sup>&minus;2</sup> at ~10&sigma; too&rdquo;, which a simulated-visitor researcher persona read as a 10&sigma; anti-MOND result.</li>
          <li>until 2026-10-16 this sentence said it did; flagged by a simulated-visitor graduate persona</li>
          <li>Corrected 2026-10-12: Ciocan&apos;s errors are 95% CIs; earlier &#x03C3;&apos;s divided them as 1&#x03C3;. This sentence read 12&#x03C3; / 4.2&#x03C3; and 2.3&#x03C3; / 0.5&#x03C3;.</li>
          <li>corrected 2026-10-12: read as 1.0&#x03C3; until today, dividing the 95% CI as 1&#x03C3;</li>
          <li>the value implicit in the a&#x2080; &#8776; 1.08&times;10<sup>&minus;10</sup> m/s&sup2; this page quoted until 2026-07-22</li>
        </ul>
      </details>
    </>
  );
}
