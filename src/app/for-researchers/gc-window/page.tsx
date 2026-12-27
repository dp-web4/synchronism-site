import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export const metadata: Metadata = {
  title: 'What Globular Clusters Exclude',
  description: '42 clusters rule out a range of knees for density-keyed gravity, under one of the two candidate force laws.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function GcWindow() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/gc-window" />
      <h1>What Globular Clusters Exclude</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>In short:</strong> 42
              clusters exclude a knee &#x03C1;<sub>c</sub> &isin; 0.1&ndash;300 M<sub>&#x2609;</sub>/pc&sup3; at &#x03B3; = 0.489,
              narrowing to 0.5&ndash;100 at &#x03B3; = 2. Meaningless without its &#x03B3;, and conditional on L2 dynamics (under L3 no knee passes).
              The residual is the inverse-variance-weighted mean over clusters of (observed &minus; predicted) outer
              log-slope d&nbsp;log&nbsp;&sigma;<sub>los</sub>/d&nbsp;log&nbsp;R of the velocity-dispersion profile, each law run through the
              same isotropic Jeans solver and mass model (definition added 2026-10-09; code{' '}
              <code>explorer/findings/scripts/gc_slope_with_mond.py</code>). Quote residuals (density law at &#x03B3; = 0.489, knee 0.161: &minus;0.196 to &minus;0.199 &plusmn; 0.027 with the mass scale refitted under the law itself,
              &minus;0.211 on catalogue masses as in the Honest Assessment table; MOND+EFE &minus;0.093), not ratios. The registered &#x03B3; = 2 point is
              &minus;0.111 (marginal) under L2 and &minus;0.203 (excluded, narrowly) under L3 (2026-10-08, registered, retired residual statistic).
              With the Galactic field included in L3&apos;s striction term, every one of 28 clusters fits worse than Newton on the registered profile
              (explorer 2026-12-05); L2 is as good as Newton.
        </p>

        <div id="gc-window" className="card" style={{ marginBottom: '1.5rem', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Globular-cluster exclusion window on the knee of any density-keyed gravity law &mdash; a conditional (L2) null, quoted as residuals</h2>
            <ValidationBadge status="audited-negative" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Audited-Negative: executed 2026-09-07 on the Baumgardt &amp; Hilker 2018 catalogue. The bound does not depend on
            the framework.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>Exploratory, not citable as a bound</strong> (the criterion has no σ). <strong>Statement:</strong> for any theory of the form g = g<sub>N</sub>/C(ρ) with a floored tanh-in-log-density
            switch (the same family as Refracted Gravity&apos;s permittivity, but <em>identical</em> to it only at γ = Q = ½ with the
            knee rescaled 2×: below the knee the tanh-log form is linear in ρ at every γ, while RG goes as ρ<sup>2Q</sup>),{' '}
            <em>evaluated under L2 dynamics (algebraic, or the field equation without striction), on each cluster in isolation, with no smoothing (D ≲ 10 pc), without potential escapers, and on a post-hoc ratio criterion with no σ</em>,
            the outer velocity-dispersion slopes of 42 Galactic globular clusters exclude a knee density
            <strong> ρ<sub>c</sub> ∈ 0.1–300 M<sub>☉</sub>/pc³ (6.8×10⁻²⁴ – 2×10⁻²⁰ g/cm³)</strong> at a switch sharpness
            γ = 0.489 (Hill index 2γ ≈ 1 in (1+ρ/ρ<sub>c</sub>), not in ρ/ρ<sub>c</sub>), narrowing to 0.5–100 M<sub>☉</sub>/pc³ at γ = 2. &ldquo;Excluded&rdquo; = slope mismatch
            more than twice that of MOND with the external field effect, which these data admit (−0.093 vs Newtonian −0.057). Stated without a
            ratio, that is a mean outer-slope residual beyond ≈ 0.19 in magnitude; each mean carries ±0.027 (statistical only).
            <strong> Citable numbers, residual form (2026-09-24):</strong> density law −0.196 to −0.199 ± 0.027 after refitting the mass
            scale under the law itself (−0.211 on catalogue masses); MOND+EFE −0.093; MOND without EFE −0.245; Newton −0.057 (King-like) or
            +0.021 ± 0.027 (Plummer). There is no systematic budget. <strong>Under L3 (striction included) this band does not hold:</strong> it becomes 0.031–0.196 M<sub>☉</sub>/pc³ at γ = 0.489, with no passing knee, and the outer shells stop being bound (caveat iii below).
            <strong>Refracted Gravity is not excluded by this window</strong> (at globular-cluster densities only; its published covariant completion fails Cassini and lunar ranging, explorer 2026-10-22; its disc calibrations fail all 15
            Milky Way dwarf spheroidals by &ge; 3&sigma; and its elliptical calibration is in 2&ndash;4&sigma; tension on the equilibrium dwarfs,
            explorer 2026-10-21; see <Link href="/test-catalog#what-excluded-covers" style={{ color: 'var(--color-accent-blue)' }}>what &ldquo;excluded&rdquo; covers</Link>): its published ρ<sub>c</sub> = 10⁻²⁴·²⁵ g/cm³ = 0.0083
            M<sub>☉</sub>/pc³ lies below the excluded window, and every value in that set&apos;s 1σ range
            (0.0052–0.0158 M<sub>☉</sub>/pc³) scores within MOND+EFE&apos;s mismatch on the same statistic. <em>Provenance:</em> 0.0083 (with ε₀ = 0.089, Q = 0.47) is RG&apos;s <strong>elliptical-galaxy
            (E0) calibration</strong>, Cesare et al. 2022 (arXiv:2102.12499), not the disc one. RG&apos;s DiskMass disc calibrations
            are ρ<sub>c</sub> = 7.4×10⁻⁴ (mean; ε₀ = 0.56, Q = 0.92) and 4.3×10⁻³ M<sub>☉</sub>/pc³ (joint fit; ε₀ = 0.661, Q = 1.79).
            Both also sit below the excluded window, so no verdict changes.
            <em> Two open caveats on the window itself:</em> (i) the clusters were treated as isolated. Under the
            field equation ∇·[C∇Φ] = 4πGρ a cluster whose knee lies inside it refracts the Milky Way&apos;s field, a term these rows do
            not contain (see the next paragraph); (ii) the window assumes density is read pointwise or smoothed over ≲ 10 pc, and
            at that smoothing the same equation makes halo clusters orbit at ~0.6 of the field acceleration felt by diffuse tracers,
            which Milky Way cluster and star kinematics disfavour at ~2σ (post-hoc).
            <strong> (iii) The window is an L2 object.</strong> Under the action, with striction included (L3), the knee shell is 1.7&ndash;13&times; gravity
            in striction with net outward force. 18 of 27 verdicts on the γ&nbsp;=&nbsp;0.489 row change, the excluded band becomes 0.031&ndash;0.196&nbsp;M<sub>☉</sub>/pc³,
            no knee passes, and with Plummer tails up to 39 of 42 clusters have outward net gravity (explorer, 2026-09-16).
            <strong> (iv) Potential escapers</strong> (energetically unbound stars inside r<sub>t</sub>; Küpper et al. 2010; Claydon, Gieles &amp; Zocchi 2017)
            are the known Newtonian flattening of outer σ(r). They are not in the mock. <strong>(v) Not prospective:</strong> Session 611 registered
            γ only, and the knee, floor and dynamics were chosen after, and they span pass to excluded. The criterion is a post-hoc ratio with
            no σ. <strong>(vi) Newton-conditioning through the catalogue mass: checked 2026-09-19, small.</strong> A researcher
            reader objected that the Baumgardt &amp; Hilker masses are N-body fits to these same σ(r) profiles under Newton, so
            every alternative is graded against a Newton-tuned model. The mechanism is real: the outer slope is mass-independent
            under Newton only, and the published run used catalogue M with no free scale. Registered control (site{' '}
            <code>d9d7beb</code>, identity reproduces &minus;0.057 / &minus;0.093 / &minus;0.245 / &minus;0.211 first): refitting
            one mass scale per cluster <em>under each law</em> moves the density-law residual &minus;0.211 &rarr; &minus;0.195 and its
            ratio 3.73&times; &rarr; 3.45&times; (&minus;7%); MOND without EFE 4.33&times; &rarr; 4.26&times;; MOND+EFE 1.65&times; &rarr; 1.67&times;.
            The reason is visible in the fitted scales: the inner bins sit far above the knee where every law is Newtonian, and
            they pin the mass (density-law &lang;f&rang; = 1.28 against Newton&apos;s own 1.36). Swapping the N-body half-mass radius
            for the photometric half-light radius moves the density residual &minus;0.199 &rarr; &minus;0.196. Pre-fixed verdict:
            the &ldquo;manufactured exclusion&rdquo; reading is <strong>refuted at this level</strong>. Two of the maintainer&apos;s
            five registered predictions failed (the fitted scale is above 1, not 0.35&ndash;0.8; and under Plummer the{' '}
            <em>ratio</em> moved 46% because its Newtonian denominator, +0.021&nbsp;&plusmn;&nbsp;0.027, is consistent with zero).
            That second miss is the useful one: <strong>the ratio-to-Newton statistic is unstable wherever Newton fits well</strong>.
            The residuals carry a statistical error (&plusmn;0.027 on each mean; the density law is 7.8 stat-σ from zero, Newton 2.1);
            what has no number is the systematic budget. Still unaddressed by this control: escapers, anisotropy, L3, and the
            N-body-derived r<sub>c</sub> of the King-like model. Cite it as an L2 window, not as an exclusion.
            This sits beside the boost-cap bound from SPARC dwarfs (B<sub>max</sub> &asymp; 7.5 at 3&sigma; for one disc, &asymp; 5.7 after a 153-disc trials correction, nuisances propagated; the often-quoted 13.7 is a sample maximum) as the second class-level constraint this
            program has produced.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Why globular clusters, and why the EFE is the discriminating variable:</strong> read algebraically
            (g = g<sub>N</sub>/C(ρ), exact for an isolated spherical cluster), a density-keyed law has no external field to appeal
            to. <em>Scope:</em> under the field equation that is no longer true. The law is linear in Φ, so the
            Galactic field enters by superposition, refracted by the cluster&apos;s own C profile: a linear external-field
            dependence, not MOND&apos;s nonlinear one. Its size inside real clusters has not been computed on this data (the
            maintainer&apos;s order-of-magnitude check is in <code>maintainer/scripts/gc_external_field_refraction_estimate.py</code>). MOND with its EFE switched off scores −0.245 on the same statistic, statistically
            indistinguishable from the density law; MOND survives these clusters <em>because of</em> the EFE and for no other
            reason. So the clusters separate density-keyed from acceleration-keyed gravity on the profile <em>shape</em> even
            where the two predicted boost amplitudes are collinear (Pearson r = +0.87 across the population, because
            outer-halo clusters are also the diffuse ones). Prior-art screen: Cesare et al. 2022 used globular clusters as
            tracers of elliptical-galaxy potentials, not as self-gravitating systems crossing the knee. Honest scope: the ± is
            statistical only. Quote the residuals, not ratios to the Newtonian residual: under a Plummer profile Newton&apos;s own
            residual is +0.021 ± 0.027, consistent with zero, so ratios to it swing from 3.7× to 9× while the density residual stays
            put (corrected 2026-09-24; this line previously said the opposite, and{' '}
            <Link href="/test-record#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link> had the right form).{' '}
            <strong>Tides and the contested clusters:</strong> dispersion bins beyond 0.98 of the catalogue tidal radius (a model-computed column: Baumgardt &amp; Hilker tabulate Jacobi radii from Webb et al. 2013 eq. 8 using the N-body mass and a Newtonian Galactic potential, so the cut inherits Newtonian tides; source stated 2026-10-10) were
            cut, and constant anisotropy was scanned (β from −0.6 to +0.8). Tidal heating and unbound extra-tidal stars inside
            r<sub>t</sub> were <em>not</em> modelled. The ≥ 10-bin cut leaves 42 clusters at R<sub>GC</sub> ≤ 22 kpc. That
            removes the remote, isolated clusters where MOND is actually contested: NGC 2419 (Ibata et al. 2011; Sanders
            2012), Pal 14 and Pal 4, with 1–3 dispersion bins each in the catalogue. The window rests on inner-halo clusters.{' '}
            <strong>What this bound does not do (scope correction 2026-09-09):</strong> it does not combine with the
            solar-neighbourhood (Oort-limit) constraint into a joint no-go. Evaluated <em>at the same γ</em>, the two windows overlap everywhere from γ = 0.3 to 3: the clusters
            call the bottom of the solar window <em>ok</em> and its top <em>marginal</em>, leaving a joint window at
            ρ<sub>c</sub> ∈ 0.0039–0.0079 M<sub>☉</sub>/pc³ (γ = 0.489) and 0.0735–0.078 (γ = 2), sliding as
            e<sup>1/γ</sup> between them. <strong>Quote this window with its γ attached; it is meaningless without one.</strong> Full result,
            robustness table and the γ fork it opens for this framework specifically:{' '}
            <Link href="/test-record#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
          </p>

        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/gc-window" />
    </>
  );
}
