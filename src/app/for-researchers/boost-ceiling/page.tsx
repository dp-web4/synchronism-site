import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { THIRD_PARTY_CLAIM_LABEL, BOUNDED_BOOST_JOINT } from '@/lib/ledger';

export const metadata: Metadata = {
  title: 'The Boost Ceiling: What SPARC Rules Out',
  description: 'The framework caps how much gravity can be boosted at 3.17. Galaxies need more, and the same function fails on the planets.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function BoostCeiling() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/boost-ceiling" />
      <h1>The Boost Ceiling: What SPARC Rules Out</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>One version of the framework caps the gravity boost at 1/&Omega;<sub>m</sub> = 3.17, and galaxies need more.</strong> The cap is exceeded in 69% of the 153 discs tested. The same function also misses the orbits of the planets by at least four orders of magnitude.
        </p>

        <div id="c-a-planets" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #ef4444', paddingLeft: '0.75rem', margin: '0 0 1rem', scrollMarginTop: '5rem' }}>
          <strong>C<sub>a</sub> against the planets: excluded as a universal law</strong>{' '}
          <ValidationBadge status="audited-negative" label="Audited-Negative — excluded in the Solar System" />{' '}
          C<sub>a</sub>&apos;s exponent 0.618 sets how fast it returns to Newton: 1/C<sub>a</sub> &minus; 1 &asymp; 0.685&middot;(a<sub>0</sub>/g)<sup>0.618</sup>,
          against MOND&apos;s simple-&mu; a<sub>0</sub>/g. So its boost crosses MOND&apos;s exactly once, at g &asymp; 1.9a<sub>0</sub> (same a<sub>0</sub>; 2.8a<sub>0</sub>{' '}
          with MOND at 1.2&times;10<sup>&minus;10</sup>): smaller below, larger above (1.15 vs 1.09 at 10a<sub>0</sub>). At Saturn the extra pull is 1.8&times;10<sup>&minus;4</sup> of
          the Sun&apos;s, and the predicted supplementary perihelion precession is &minus;4.9&times;10<sup>5</sup> mas per century against EPM2011&apos;s
          &minus;0.32 &plusmn; 0.47 (Pitjeva &amp; Pitjev 2013). Every one of the six planets in that table excludes it, at |z| from 2&times;10<sup>4</sup> (Jupiter) to
          2&times;10<sup>7</sup> (Mars), at a<sub>0</sub> = 1.01, 1.05 or 1.2&times;10<sup>&minus;10</sup> m/s&sup2;. All six pass only below a<sub>0</sub> &asymp; 10<sup>&minus;21</sup> m/s&sup2;, eleven
          orders below the galaxy value, so no a<sub>0</sub> rescues it. The only escape is to restrict the law to galaxies, and no archive document states that
          restriction or a rule for where it stops. This is a second root under TEST-09/10&apos;s function, outside the count of 6, like the density-law
          exclusions. It is also expected: C<sub>a</sub>&apos;s tail has the compander&apos;s shape at &gamma; = 0.309, and perihelia already exclude the compander below
          &gamma; = 0.87. Run: <code>maintainer/scripts/c_a_planetary_perihelia.py</code> (registered before the script, 7/7 predictions held; instrument and
          bounds from the explorer&apos;s 2026-10-15 perihelion script, units mas per century).
        </div>

        <h2>What the ceiling tests settled</h2>

        <p style={{ color: 'var(--color-text-secondary)' }}>
          An arriving expert should not have to excavate the failure documentation to find what
          survives it. By the site&apos;s own scoreboard the framework has <strong>0 confirmed
          predictions, 0 independently-derived parameters, and &mdash; on the discrimination axis &mdash;
          2 executed tests that discriminated, both of which selected MOND, and 0 that
          selected Synchronism</strong> over MOND+EFE+&Lambda;CDM. Those are one sentence because they are
          one fact read two ways, and stating them apart has confused three expert readers: the framework&apos;s
          galaxy sector is a strict submodel of MOND <em>under the acceleration-keyed C(a) reading</em> (
          scope added 2026-09-05 &mdash; under the density-keyed C(&#x03C1;) reading that the local-density no-go, the
          plotter, and the environment test were run against, it is not a submodel but a distinct theory, and that one
          is refuted), so a discriminating test could at best tie on fit, and could select it only if its restriction held.
          The two that discriminated are TEST-09 (BTFR slope, 3.3σ) and TEST-10 (dwarf DM fractions), both at the
          boost ceiling B<sub>max</sub>&nbsp;=&nbsp;1/&Omega;<sub>m</sub>. <strong>TEST-09 is convention-dependent; TEST-10 is
          not.</strong> TEST-09 does not fire at the baryon-budget ceilings in the 2026-09-18 sweep (|&Delta;n| = 0.297 and 0.260
          against a strict &gt;&nbsp;0.3), so its convention-free content is that a bounded boost with
          B<sub>max</sub>&nbsp;&#8818;&nbsp;5.3 is excluded. TEST-10 exceeds every candidate ceiling at face value (as a bound, B<sub>max</sub>&nbsp;&#8818;&nbsp;7.5 at 3&sigma; from one disc, about 5.7 after correcting for 153 discs; the &ldquo;&#8818;&nbsp;14 excluded by SPARC dwarfs&rdquo; printed here until 2026-11-11 was one disc&apos;s maximum, not a bound),
          conditional on the gas census (<Link href="/honest-assessment#test10-one-statement" style={{ color: 'var(--color-accent-blue)' }}>TEST-10 in one statement</Link>). Whether TEST-09 stays in the count of 6 is pending
          the project lead; TEST-10 is in the rule-independent floor. {BOUNDED_BOOST_JOINT}
          What remains citable are <strong>replications,
          quantified instances of known results, and executed negative results</strong> — the six
          results listed on <Link style={{ color: 'var(--color-accent-blue)' }} href="/for-researchers">For Researchers</Link> survive the framework being wrong, precisely because they do not depend
          on it being right. Beside them sit one secondary, mechanism-class negative (DESI) and one{' '}
          <a href="/for-researchers/ai-review#a2acw-open-question" style={{ color: 'var(--color-accent-blue)' }}>open question</a> about the audit
          instrument (A2ACW), which is not a citable null.
        </p>

        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>What nesting settles and what it does not:</strong>{' '}
          <a href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest
          Assessment</a> names the bounded boost B &#8804; 1/&#x03A9;<sub>m</sub> &#8776; 3.17 as
          the framework&apos;s structural difference from MOND in the low-acceleration regime (its 0.618 exponent is a second one,
          above about 2a<sub>0</sub>; <a href="#c-a-planets" style={{ color: 'var(--color-accent-blue)' }}>details</a>). A ceiling is a
          <em> restriction</em>, so the galaxy sector is <strong>MOND &cap; {'{'}B &#8804; 3.17{'}'}</strong>
          &mdash; a nested submodel. A bounded-boost restriction of a MOND-class interpolating function cannot
          improve on its parent&apos;s <em>fit</em>; it can only tie with fewer degrees of freedom, or fail where the
          ceiling binds. The tie is not a consolation prize: B &#8804; 1/&#x03A9;<sub>m</sub> is fixed by cosmology, not
          fitted, so a ceiling that held across the data would be <em>selected</em> over its parent under any
          complexity-penalised comparison (as &Lambda;CDM is over wCDM). It was a risky restriction, and which branch
          obtains is an empirical question that only the data could answer. SPARC answered it: the ceiling binds
          (TEST-10: 69% of discs exceed the 1/&#x03A9;<sub>m</sub> cap; even the most permissive candidate normalisation,
          &#x03A9;<sub>m</sub>/&#x03A9;<sub>b</sub> &#8776; 6.4, is exceeded by 28 of 153; the count was computed at
          0.315/0.0493 = 6.39). Same verdict, reached through
          data rather than a priori. One dependency: the nesting holds only if the acceleration form&apos;s exponent
          &#966; is fixed; the archive&apos;s provenance audit found it fitted-then-named, and if it is free the law is not
          a pure restriction at all. Source: <code>Research/proposals/nested_submodel_fit_versus_selection.md</code>{' '}
          (2026-07-29). See item 8 on{' '}
          <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link>{' '}
          for the ceiling&apos;s own provenance, which is itself asserted rather than derived.
        </p>

        <div style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.35)', borderRadius: '0.375rem', padding: '0.85rem 1.1rem', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#f87171' }}>The complement of that bound, and it is arithmetic rather than a fit
          (explorer 2026-09-09, added here 2026-09-10).</strong>{' '}
          The ceiling bound above says what the framework <em>supplies</em>. The dual question &mdash; what SPARC
          <em> demands</em> &mdash; has a clean answer: at the standard &Upsilon;, <strong>90% of the 153 discs require a
          coherence floor f&nbsp;&le;&nbsp;0.100, and all 153 require f&nbsp;&le;&nbsp;0.016.</strong> The framework&apos;s
          own floor is f&nbsp;=&nbsp;&Omega;<sub>m</sub>&nbsp;=&nbsp;0.315, and its archive&apos;s enumerated candidate
          ratios stop at &Omega;<sub>b</sub>/&Omega;<sub>m</sub>&nbsp;=&nbsp;0.157 &mdash; while 1/&Omega;<sub>m</sub>{' '}
          itself is nowhere derived. <strong>There is no derivation route to a floor low enough</strong>, which closes a
          question this program self-seeded on 2026-09-08. Independent cross-check: the 77% of discs that need more
          boost than 1/&Omega;<sub>m</sub> supplies at some radius (field-equation route; TEST-10&apos;s 69% is a different measure, the outer-point dark-matter fraction, and Galaxy Rotation&apos;s ~42% counts RAR points, not discs) reproduces the 118/153 = 77.1% found by a separate 2026-07-30 route.
          <br /><br />
          And the trade is not escapable by lowering the floor, because the two failures are the same failure pointing
          opposite ways: at Refracted Gravity&apos;s f&nbsp;=&nbsp;0.089 the ceiling problem <em>is</em> solved (the
          can&apos;t-be-lifted fraction falls to 10&ndash;23%) and &chi;&sup2;/N rises to 195&ndash;2700 &mdash;
          <strong> 3 to 17&times; worse</strong>, because the boost then arrives in the inner disc where SPARC says
          nothing should happen. <strong>How those numbers were computed</strong>: by solving the full field equation
          &nabla;&middot;[C&nabla;&Phi;] = 4&pi;G&rho; for each disc on an axisymmetric (R, z) grid, refraction term
          &nabla;C&middot;&nabla;&Phi; included and the solver validated against exact Hankel-transform discs &mdash;{' '}
          <em>not</em> by g = g<sub>bar</sub>/C. The &ldquo;3 to 17&times;&rdquo; is relative to the same law at the
          &Omega;<sub>m</sub> floor; against MOND simple-&mu;&apos;s &chi;&sup2;/N = 21.2 it is 9&ndash;130&times;. Those runs put{' '}
          <em>this framework&apos;s</em> switch (&gamma; = 0.489 or 2) at RG&apos;s floor, so they are not a test of Refracted
          Gravity. RG at its <em>own</em> published parameters was also run with the same solver (2026-08-28, without refitting). Its numbers are
          not printed here: the parameters were fitted by their authors to the DiskMass Survey with their own mass models and mass-to-light ratios
          (Cesare et al. 2020) and were transplanted to SPARC discs at fixed M/L, and this site has not reproduced the published DiskMass fits with the
          authors&apos; setup. That positive control has to come first. {THIRD_PARTY_CLAIM_LABEL} Still open: a
          SPARC <em>refit</em> of RG&apos;s three parameters (its steepness exponent is written with ln in some papers and log
          in others, a 2.3&times; ambiguity), and the striction force a variational completion of the field equation adds,
          which neither RG as published nor these runs include. <em>Prior art worth knowing before anyone re-runs this:</em> Cesare et al. 2020
          (A&amp;A 637, A70), Refracted Gravity&apos;s founding disc paper, reports verbatim that the models
          &ldquo;underestimate the observed accelerations of 0.1&ndash;0.3 dex at low Newtonian accelerations&rdquo;
          &mdash; same model class, same failure mode, not attributed to the floor there, and never run on SPARC.
        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/boost-ceiling" />
    </>
  );
}
