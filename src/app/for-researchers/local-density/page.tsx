import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export const metadata: Metadata = {
  title: 'Why Local Density Can’t Replace Acceleration',
  description: 'Why a gravity law keyed on local density loses to one keyed on acceleration, and which threshold each kind of density needs.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function LocalDensity() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/local-density" />
      <h1>Why Local Density Can&rsquo;t Replace Acceleration</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>In short:</strong> gravity laws keyed on local density lose to one keyed on acceleration on the same SPARC points, by
              &#x0394;BIC +2,843 with the threshold fitted. The threshold MOND would need depends on which density is meant: it falls as V<sup>&minus;2</sup> for the
              mean density <em>enclosed</em> by an orbit, and does not depend on V for the proxy used in these fits, &#x03C1; = &#x03A3;/2h with one
              thickness for every galaxy (<Link href="/parameter-derivations#knee-which-density" style={{ color: 'var(--color-accent-blue)' }}>why</Link>).
              A Jeans-type knee measured on SPARC goes as V<sup>&minus;0.16 &plusmn; 0.19</sup>, consistent with flat. So the velocity exponent alone does
              not rule density out; the shape of the curves does. The archive&apos;s own law, &#x03C1;<sub>crit</sub> = 0.028&middot;V<sup>+0.5</sup>, is about 3.5&sigma; off either way.
              It covers laws that multiply the force by a function of local density; schemes that use the density <em>gradient</em> (symmetron class, Refracted
              Gravity) are outside it.
        </p>

        <div id="locality-no-go" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #8b5cf6', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>The local-density no-go — a worked instance of the RAR literature&apos;s acceleration (not density) organisation; cite the originals</h2>
            <ValidationBadge status="audited-negative" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Audited-Negative: closed by execution, for the algebraic-coupling class (scope below).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>Honest novelty statement:</strong> the core obstruction is <em>not</em> ours.
            Milgrom proved MOND-as-modified-inertia must be non-local <em>in time</em> (astro-ph/0510117,
            building on the Milgrom 1994 Galilei-invariance theorem); the <em>spatial</em> non-locality this
            no-go actually uses — the successful organizing variable is acceleration/enclosed mass, not any
            local column — is carried by the RAR/MDAR literature (McGaugh 2004; Lelli, McGaugh &amp;
            Schombert 2016; Lelli et al. 2017, scatter &#x2272;0.13 dex — who tested <em>surface</em>{' '}
            columns, never volumetric &#x03C1;; Stiskalek &amp; Desmond 2023 for the systematic
            variable sweep) and by the elliptic Bekenstein&ndash;Milgrom field equation.
            What this project adds is the <strong>quantified local-density instance</strong>: any
            gravity modification keyed on the <em>local volumetric density</em> &#x03C1;(r){' '}
            <strong>via algebraic coupling</strong> (C(&#x03C1;)&middot;g as a multiplicative scalar on
            the force — the class the framework&apos;s <em>algebraic</em> reading belongs to. <strong>Scope:</strong> the framework&apos;s field-equation form &nabla;&middot;[C&nabla;&Phi;] = 4&pi;G&rho;
            (Refracted Gravity&apos;s) carries a gradient coupling &nabla;C&middot;&nabla;&Phi; in discs and is outside this
            statement as written. For that form the SPARC evidence is the disc-geometry grid on <Link style={{ color: 'var(--color-accent-blue)' }} href="/for-researchers/boost-ceiling">the boost-ceiling page</Link> (floored
            switch at &gamma; &isin; {'{'}0.489, 2{'}'}, f &isin; {'{'}0.089, 0.315{'}'}, knee 3&times;10&#x207B;&#x2074;&ndash;0.16
            M<sub>&#x2609;</sub>/pc&sup3;, every point worse than MOND) plus RG at its published, unrefitted parameters: an
            executed grid, not a class theorem; gradient-based schemes such as symmetron
            screening and non-local state variables such as enclosed mass are <em>not</em> covered and
            are not claimed to fail here) fails in
            three independently executed ways — head-to-head on the same SPARC points against the acceleration-keyed
            form, density keying loses at <strong>&#x0394;BIC +2843 with &#x03B3; free</strong> (best-fit &#x03B3; &rarr; 0.046,
            with one global knee fitted at 4.4×10⁻⁶ M☉/pc³, below every disc, so the discs sit in the log regime C &#x2248; &#x03B3; ln(&#x03C1;/&#x03C1;<sub>c</sub>), where &#x03B3; and &#x03C1;<sub>c</sub> are separately identified; the fit&apos;s response is weak (boost &prop; &#x03C1;<sup>&minus;0.10</sup>) but not off (and it is g<sub>bar</sub>&apos;s: at fixed g<sub>bar</sub> the partial slope on log &#x03C1; is +0.003, 95% CI &minus;0.022 to +0.027, and a g<sub>bar</sub>-only model reproduces the data&apos;s density slope to 0.2%, explorer 2026-11-04), ΔBIC +945 against a constant boost; about +163 after deflating by the measured N_eff ≈ 140 (+142 by galaxy count; both are 2843 &times; N′/2438, since this comparison has 2,438 points in 122 galaxies and equal parameter counts, see{' '}<Link href="/dark-matter" style={{ color: 'var(--color-accent-blue)' }}>/dark-matter</Link>); see{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>); the
            cross-system &#x03C1;&#x2194;g<sub>bar</sub> offset is ~1.7 dex; and clusters require a &#x03C1;<sub>crit</sub> 10<sup>4</sup>–10<sup>6</sup>&times;
            off the galaxy calibration (Coma, four ansätze, one structurally bounded at velocity ratio &le;2 vs observed 4.6).
            The sign statement below (mean enclosed density at the transition &prop; V<sup>&minus;2</sup> by the BTFR, &#x03C1;<sub>crit</sub>{' '}
            &prop; V<sup>+0.5</sup> in the archive) is a separate argument, and it holds for enclosed density only. <em>Not</em> a route against density
            keying: the SPARC RAR &#x0394;BIC = +184 (removed from this list 2026-09-14; see revision notes). That fit keyed the compander on
            acceleration (C as an implicit &mu; on g<sub>obs</sub>, &#x03B3; pinned at 2), so it refutes the &#x03B3; = 2 pin in the
            acceleration-keyed realization, not density keying. Nor is the environment run (r&sup2; = 0.0001): Honest
            Assessment reclassified it on 2026-09-05 as refuting a registered amplitude that is consistent with the
            equation&apos;s own tiny ambient-density lever.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
            <strong style={{ color: '#ef4444' }}>Companion result, no data required:</strong> the framework&apos;s galaxy sector is not local either, so the
            no-go above is not a contest between a local theory and a non-local phenomenon.
            &#x03C1;<sub>crit</sub> = A&middot;V<sub>flat</sub><sup>n</sup> (archive n = 0.5; any n gives the same objection) keys the coherence threshold to an
            r &rarr; &infin; quantity (BTFR-fixed by total baryonic mass), and B<sub>max</sub> = 1/&#x03A9;<sub>m</sub>{' '}
            caps a per-galaxy boost with a cosmological parameter. Both are <em>Predictive Closure</em> violations
            under the framework&apos;s own MRH definition. The sector needs the one non-local variable it lacks
            (g<sub>bar</sub>) and uses two it should not have.
            Full statement on <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>MRH</Link>.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(56,189,248,0.08)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
            <strong style={{ color: '#38bdf8' }}>Why this is the whole difference, not one failure among six (added
            2026-08-02):</strong>{' '}
            <Link href="/tier-1-existing" style={{ color: '#38bdf8' }}>Tier 1</Link> defines
            f<sub>DM</sub>&nbsp;=&nbsp;1&minus;C, so C <em>is</em> the interpolating function &#956; by
            definition. And at &#947;=1/2 &mdash; SPARC&apos;s free fit lands at 0.489, 2.2% away &mdash;
            C(&#961;)&nbsp;=&nbsp;x/(x+2)&nbsp;=&nbsp;&#956;<sub>simple</sub>(x/2) <em>identically</em> (see{' '}
            <Link href="/coherence-function" style={{ color: '#38bdf8' }}>Coherence Function</Link>). <em>Prior art, cited 2026-10-10:</em> the simple &mu; is Famaey &amp; Binney 2005 (MNRAS 363, 603), who found that it fits rotation curves; its Solar-System trouble is Hees et al. 2016 (PRD 93, 064028) and Desmond, Hees &amp; Famaey 2024. &ldquo;SPARC prefers &gamma; = &frac12; and Cassini kills it&rdquo; is a rediscovery of that twenty-year-old pair, which is the &ldquo;inherited from MOND&rdquo; root stated with its citation. Put those
            together: the galaxy sector is MOND, with &#956;&apos;s argument swapped from acceleration to local
            density &#961;. (Precision, 2026-09-08, see revision notes: in MOND μ is keyed on g<sub>obs</sub>, and the SPARC fit that
            produced γ = 0.489 used C exactly that way &mdash; as an implicit μ(g<sub>obs</sub>/a₀′), solved for
            g<sub>obs</sub>; see <Link href="/coherence-function" style={{ color: '#38bdf8' }}>Coherence Function</Link>{' '}
            for the script line. The fit swapped
            nothing; the swap to ρ is the framework&apos;s <em>stated</em> law, which is what the no-go tests.)
            That single substitution &mdash; the one this
            no-go quantifies &mdash; is not one result among the site&apos;s six executed refutations. It is the
            entire content of what makes this framework different from MOND in the galaxy sector. Everything
            else downstream (BTFR slope, DM-fraction ceiling, RAR shape) is a consequence of that one swap
            failing.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Scope split — which half generalizes (2026-07-08):</strong> the three numbered
            results carry different generality. The <em>sign statement below</em> (&rho;<sub>crit</sub>{' '}
            must scale as V<sup>&minus;2</sup>) is BTFR-forced and profile-independent for the mean enclosed density; for the fixed-thickness proxy &#x03A3;/2h the required exponent is 0. It holds for local-&rho;
            schemes that modulate the force algebraically (C(&#x03C1;)&middot;g), not for every local-&rho; MOND mimic;
            see the counterexample paragraph below (scope corrected 2026-07-27, applied to this paragraph 2026-09-23). The <em>&#x0394;BIC +2843 ensemble rejection</em> is specific to the
            log-density compander family actually tested (C = tanh(&#x03B3;&nbsp;ln(1+&#x03C1;/&#x03C1;<sub>crit</sub>)));
            other local-density functional forms would need their own ensemble runs. The cluster/offset
            arguments sit in between: the ~1.7 dex &rho;&#x2194;g<sub>bar</sub> mismatch is a property of
            the data geometry, but its magnitude was computed for this framework&apos;s calibration.
            Cite the sign statement for enclosed density only; cite the &#x0394;BIC +2843 for this family (and the &#x03B3; = 2 row only as a choice among MOND&apos;s functions, about 2&sigma; with &Upsilon; free, not +184).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>One-line citable form: the exponent statement.</strong> A knee keyed on the mean density enclosed by an orbit must <em>fall</em> as
            V<sup>&minus;2</sup> to track an a&#x2080; acceleration threshold (the BTFR gives r<sub>t</sub> &prop; V&sup2; and M &prop; V&#x2074;, so
            &rho;<sub>t</sub> &prop; a&#x2080;&sup2;/GV&sup2;); a knee keyed on &Sigma;/2h at one thickness must have exponent 0. The archive&apos;s knee rises as V<sup>+0.5</sup>. On SPARC the Jeans-construction knee has exponent
            &minus;0.16 &plusmn; 0.19 (forward regression of disc surface density on V, one point per galaxy, N&nbsp;=&nbsp;129, galaxy bootstrap).
            So +0.5 is 3.5&sigma; off, and a &minus;2 law for this estimator is about 10&sigma; off: the Jeans construction has no velocity exponent and
            cannot be the a&#x2080; knee. MOND&apos;s own transition density (mean enclosed, where g<sub>bar</sub> = a&#x2080;) is a different object and is not tested.
            (An exponent of +2, which this page led with until 2026-12-16, is the Jeans formula at a fixed length scale. No archive fit uses it.){' '}
            <strong>Scope:</strong> the result does not hold for{' '}
            <em>any</em> local-&rho; MOND mimic — see the counterexample
            paragraph below. It holds for local-&rho; schemes that modulate the force{' '}
            <em>algebraically</em> (C(&#x03C1;)&middot;g), which is the class C(&#x03C1;) belongs to.
            Detail on <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link>.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The usable lemma is a locality triage:</strong> the discriminating axis for the
            contemporary emergent-gravity wave is the <em>locality of the modification&apos;s state
            variable</em>. Keyed on local &#x03C1;(r) (any &ldquo;coherence/information/entropy
            volumetric-density &rarr; gravity&rdquo; scheme): killed by the above. Keyed on non-local
            variables — Verlinde&apos;s enclosed M<sub>B</sub>(&lt;r), MOG&apos;s enclosed mass,
            MOND&apos;s acceleration or surface-density &Sigma; relations — <em>explicitly escapes</em>.
            This sorts proposals before fitting.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Positioning against the relativistic completions:</strong> the
            non-local escape route this no-go identifies is not hypothetical — it is the one the
            published relativistic MOND completions already take. AeST (Aether-Scalar-Tensor;
            Skordis &amp; Z&#x0142;o&#x015B;nik, PRL 127, 161302 (2021)) reproduces MOND phenomenology
            from non-local field structure <em>and</em> passes CMB and linear-LSS constraints — the
            existence proof that the escape class is viable, modulo ongoing stability/ghost analyses
            of that theory. Read together: the local-density shortcut is quantitatively dead (this
            result); the surviving program is the AeST-class completions (the field&apos;s current
            frontier). A referee evaluating any new &ldquo;density &rarr; gravity&rdquo; proposal can
            use the triage above to decide which side of that line it falls on before fitting anything.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Known escapes from this no-go:</strong> AeST is not the only
            published escape, and the second one is the more instructive because it <em>keeps a local
            density criterion</em>. Superfluid dark matter (Berezhiani &amp; Khoury, PRD 92, 103510
            (2015)) has dark matter Bose-condense in galaxies above a local density/temperature
            threshold — the same core intuition as this framework — but the MOND-like force is mediated
            by the condensate&apos;s <em>phonons</em>, so the force scale enters independently of the
            switching criterion. That separation is exactly what C(&#x03C1;) lacks: it conflates the
            switch and the force into one local function, and that conflation — not the density
            threshold per se — is what the data kill. (Whether the BTFR-forced V<sup>&minus;2</sup>{' '}
            argument constrains the superfluid&apos;s condensation threshold is an open check, queued —
            the expectation is no, because the phonon coupling carries the a&#x2080; scale separately.)
            Escape taxonomy: non-local theory (AeST-class), local-criterion-<em>gated medium</em>{' '}
            (superfluid-DM-class), or <em>differential</em> local-density coupling (symmetron-class,
            added 2026-07-27 — see below); <em>algebraic</em> local-density modulation, the class
            C(&#x03C1;) belongs to, remains excluded. (An unsourced attribution to the screening literature was
            withdrawn from this paragraph 2026-07-27; see revision notes.)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Counterexample found — the generality claim is withdrawn (2026-07-27):</strong>{' '}
            the screening-literature vein flagged as unwalked on 2026-07-23 has now been walked, and it
            contains not a precedent but a <em>counterexample</em>. Burrage, Copeland &amp; Millington,{' '}
            <em>Radial acceleration relation from symmetron fifth forces</em>, PRD 95, 064050 (2017)
            [erratum PRD 95, 129902, conclusions unaltered] reproduce the RAR for the 153-galaxy SPARC
            sample with no cold dark matter, using a scalar keyed on the <em>local volumetric density</em>{' '}
            &#x03C1;(r), with the Lagrangian parameters (&mu;, M, &lambda;) held universal across the
            sample. The mechanism is the distinction this page was missing: their extra force is the{' '}
            <em>gradient</em> of a function of &#x03C1; — g<sub>sym</sub>(r) = (c&sup2;/2)&thinsp;d/dr
            [(&phi;(r)/M)&sup2;] — not a multiplier on g, and differentiating a density profile is
            exactly what lets a density-keyed field track an acceleration-keyed relation. They obtain a
            closed form in acceleration variables: g<sub>sym</sub> = g<sub>bar</sub>/(exp&thinsp;&radic;
            (g<sub>bar</sub>/g&dagger;) &minus; 1), g&dagger; &asymp; 1.20&times;10<sup>&minus;10</sup>{' '}
            m&thinsp;s<sup>&minus;2</sup>. <strong>Corrected statement:</strong> local volumetric density
            is <em>not</em> excluded as an organizing variable for the RAR; what is excluded is{' '}
            <em>algebraic</em> local-density modulation of the force. Density-keyed schemes do run into
            trouble elsewhere — the symmetron cannot supply the lensing mass without extending the field
            content (Burrage, Copeland, K&auml;ding &amp; Millington, PRD 99, 043539 (2019)), and BCM
            2017&apos;s own caveat is Solar-System tension in the unscreened regime (partly retired by
            O&apos;Hare &amp; Burrage, PRD 98, 064019 (2018)) — but those are <em>different</em>{' '}
            refutations than the one this no-go asserts, so they do not rescue its generality. A no-go
            dies to one existence proof of the thing it forbids.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The live discriminator context — the External Field Effect:</strong>{' '}
            the sharpest currently-contested MOND-vs-&Lambda;CDM discriminator is the claimed detection of
            MOND&apos;s External Field Effect in SPARC (Chae et al. 2020, ApJ 904, 51; 2021 — ~4&sigma;,
            contested: Paranjape &amp; Sheth 2022 show an EFE-like signal is generically expected in &Lambda;CDM;
            Freundlich et al. 2022 find no EFE in Coma-cluster ultra-diffuse galaxies, a different sample). It bears on this no-go from the positive side: the EFE keys on external{' '}
            <em>acceleration</em> — a strictly non-local variable — while the framework&apos;s registered
            ambient-<em>density</em> environment effect, run as registered (2026-07-14), shows no trace
            (r&sup2;&nbsp;=&nbsp;0.0001). If environment enters galaxy dynamics at all, it enters through
            the non-local variable class this no-go predicts must win; if the EFE detection dissolves into
            &Lambda;CDM systematics, environment enters through neither variable and the no-go is untouched.
            No branch rescues a local-density coupling. (Whether Chae&apos;s estimators can in principle
            separate external-acceleration from ambient-density coupling is queued as a research check.)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>The field-equation completion, stated carefully:</strong> the algebraic
            g = g<sub>bar</sub>/C(ρ) has a field-equation completion, &nabla;&middot;[C(ρ)&nabla;Φ] = 4πGρ, which is linear in Φ.
            It conserves momentum only in spherical symmetry or with the variational striction force included. The net
            self-force is &minus;(1/8πG)&int;|&nabla;Φ|²&nabla;C d³x, and striction cancels it exactly. Linearity gives
            superposition, not EFE&nbsp;=&nbsp;0: an external field is refracted wherever &nabla;C &ne; 0, giving a linear EFE of
            order g<sub>ext</sub>&Delta;C/C without striction and a nonlinear one with it. EFE&nbsp;=&nbsp;0 exactly holds for the
            algebraic reading only, and there only if the external field is not divided by the local C (the archive does not say; if it is, the
            algebraic reading also gives a term of order g<sub>ext</sub>&Delta;C/C). Details and the floored/unfloored scope:{' '}
            <Link href="/mond-unification#field-equation" style={{ color: 'var(--color-accent-blue)' }}>Relation to MOND</Link>.
            (Two overstatements corrected; see revision notes.)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Prior-art audited (2026-07-23):</strong> the Milgrom surface-density and modified-inertia
            corpus (1983 trilogy; astro-ph/0510117 including its worked examples; the
            &Sigma;<sup>&dagger;</sup>/central-surface-density line through Milgrom 2016; Famaey &amp; McGaugh
            2012; Banik &amp; Zhao 2022) and the modern variable-comparison literature (McGaugh 2004; Lelli et
            al. 2017; Stiskalek &amp; Desmond 2023) were searched for a prior quantified instance of local
            volumetric density failing as the organizing variable. <strong>None exists in that corpus</strong>{' '}
            (scope added 2026-07-27; see revision notes. A prior-art null is bounded by its corpus and must be stated that way):
            every published discrimination <em>in the MOND variable-comparison literature</em> tests
            acceleration against radius, orbital frequency, size, or surface density —
            &#x03C1;(r) was never in any tested variable set (Stiskalek &amp; Desmond&apos;s 2023 feature sweep
            is the nearest miss: three surface densities, no volume density). The argument <em>template</em> of
            the sign statement is Milgrom&apos;s own — length-keyed modifications were excluded in 1983 for
            forcing Tully-Fisher slope 2 instead of 4 (1983b &sect;III; Sanders 1986 for the direction form) —
            and the volumetric-density instantiation quantified here appears to be the first{' '}
            <em>for the algebraic-coupling class</em>. Caveats: Milgrom 1983b was verified through
            secondary witnesses (the archival scan is image-only); the screening-literature vein was
            walked on 2026-07-27 and <strong>overturned the unqualified form of this null</strong> — see
            the counterexample paragraph above; and the <em>triage lemma</em> is prior art independently
            of the quantification — the screening literature has classified modified-gravity mechanisms
            by which derivative of &Phi; keys the modification (&Phi;: chameleon/symmetron/dilaton;
            &nabla;&Phi;, i.e. acceleration: k-mouflage; &nabla;&sup2;&Phi;, i.e. density by Poisson:
            Vainshtein) since Joyce, Jain, Khoury &amp; Trodden, Phys. Rep. 568, 1 (2015), a strictly
            finer split than this page&apos;s two-way local/non-local version, and one that files the
            viable Vainshtein/Galileon class under &ldquo;local density&rdquo; — including the working
            relativistic MOND of Babichev, Deffayet &amp; Esposito-Far&egrave;se, PRD 84, 061502(R) (2011).
          </p>
          <Link href="/honest-assessment" style={{ fontSize: '0.85rem' }}>Full closure documentation in Honest Assessment &rarr;</Link>
        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/local-density" />
    </>
  );
}
